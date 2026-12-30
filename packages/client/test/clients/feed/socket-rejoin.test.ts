import { Socket } from "phoenix";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import type Feed from "../../../src/clients/feed/feed";
import { FeedSocketManager } from "../../../src/clients/feed/socket-manager";

const denied = { status: 403, code: "explicit_grants_error" };
const feed = (tenant: string) =>
  ({
    socketChannelTopic: "feeds:channel:user",
    referenceId: `client_${tenant}`,
    defaultOptions: { tenant },
  }) as Feed;

// Use real Phoenix channels and timers; only replace the wire transport.
function setup() {
  const joins: object[] = [];
  let reply: (error?: object) => void;
  class Transport {
    readyState = 1;
    onmessage!: (event: { data: string }) => void;

    send(data: string) {
      const [joinRef, ref, topic, event, params] = JSON.parse(data);
      if (event !== "phx_join") return;
      joins.push(params);
      reply = (error) => {
        const payload = {
          status: error ? "error" : "ok",
          response: error ?? {},
        };
        this.onmessage({
          data: JSON.stringify([joinRef, ref, topic, "phx_reply", payload]),
        });
      };
    }
  }

  const socket = new Socket("wss://example.invalid", {
    transport: Transport,
    rejoinAfterMs: () => 100,
  });
  const manager = new FeedSocketManager(socket);
  return { manager, joins, reply: (error?: object) => reply(error) };
}

describe("feed channel rejoins", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("stops after a grant denial but retries transient errors", () => {
    const { manager, joins, reply } = setup();
    manager.join(feed("a"));
    reply({ code: "unavailable" });
    vi.advanceTimersByTime(100);
    expect(joins).toHaveLength(2);

    reply(denied);
    vi.advanceTimersByTime(1000);
    expect(joins).toHaveLength(2);
  });

  test("a superseded errored channel cannot retry after teardown", () => {
    const { manager, joins, reply } = setup();
    const a = feed("a");
    const b = feed("b");
    manager.join(a);
    reply({ code: "unavailable" });
    manager.join(b);
    reply();
    manager.leave(a);
    manager.leave(b);
    vi.advanceTimersByTime(1000);
    expect(joins).toHaveLength(2);
  });

  test("only changed options can restart the same denied subscription", () => {
    const { manager, joins, reply } = setup();
    const a = feed("a");
    manager.join(a);
    reply(denied);
    manager.join(a);
    vi.advanceTimersByTime(1000);
    expect(joins).toHaveLength(1);

    manager.join({ ...a, defaultOptions: { tenant: "new" } } as Feed);
    reply();
    expect(joins).toHaveLength(2);
    expect(joins[1]).toEqual({ client_a: { tenant: "new" } });
  });

  test.each(["before", "after"])(
    "recovers when one subscriber leaves %s a shared denial",
    (order) => {
      const { manager, joins, reply } = setup();
      const a = feed("a");
      const b = feed("b");
      manager.join(a);
      reply();
      manager.join(b);
      if (order === "before") manager.leave(b);
      reply(denied);
      if (order === "after") manager.leave(b);
      expect(joins).toHaveLength(3);
      expect(joins[2]).toEqual({ client_a: { tenant: "a" } });
      reply(denied);
      vi.advanceTimersByTime(1000);
      expect(joins).toHaveLength(3);
    },
  );

  test("stops joining once every denied subscriber has left", () => {
    const { manager, joins, reply } = setup();
    const a = feed("a");
    const b = feed("b");
    manager.join(a);
    reply(denied);
    manager.join(b);
    reply(denied);
    manager.leave(a);
    // The remaining subscriber gets one attempt without the departed one.
    expect(joins).toHaveLength(3);
    manager.leave(b);
    vi.advanceTimersByTime(1000);
    expect(joins).toHaveLength(3);
  });
});
