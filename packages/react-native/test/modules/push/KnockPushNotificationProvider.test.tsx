import Knock from "@knocklabs/client";
import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";

import {
  KnockPushNotificationProvider,
  usePushNotifications,
} from "../../../src/modules/push/KnockPushNotificationProvider";

const { clientRef } = vi.hoisted(() => ({
  clientRef: { current: undefined as unknown },
}));

vi.mock("@knocklabs/react-core", () => ({
  useKnockClient: () => clientRef.current,
}));

const CHANNEL_ID = "channel_123";

const makeRequest = vi.fn();

const renderPushNotifications = () =>
  renderHook(() => usePushNotifications(), {
    wrapper: ({ children }) => (
      <KnockPushNotificationProvider>
        <>{children}</>
      </KnockPushNotificationProvider>
    ),
  }).result.current;

const ok = (devices: { token: string }[]) => ({
  statusCode: "ok",
  status: 200,
  body: { channel_id: CHANNEL_ID, data: { devices } },
});

const failure = (status: number) => ({
  statusCode: "error",
  status,
  error: new Error(`Request failed with status code ${status}`),
});

const savedTokens = () =>
  makeRequest.mock.calls
    .filter(([req]) => req.method === "PUT")
    .map(([req]) =>
      req.data.data.devices.map((device: { token: string }) => device.token),
    );

describe("KnockPushNotificationProvider", () => {
  beforeEach(() => {
    makeRequest.mockReset();

    const knock = new Knock("pk_test_12345");
    knock.authenticate("user_123");
    vi.spyOn(knock, "client").mockReturnValue({
      makeRequest,
    } as unknown as ReturnType<typeof knock.client>);
    clientRef.current = knock;
  });

  describe("registerPushTokenToChannel", () => {
    test("adds the device to the user's existing devices", async () => {
      makeRequest.mockResolvedValue(ok([{ token: "tablet" }]));

      await renderPushNotifications().registerPushTokenToChannel(
        "phone",
        CHANNEL_ID,
      );

      expect(savedTokens()).toEqual([["tablet", "phone"]]);
    });

    test("saves the first device when the user has no channel data", async () => {
      makeRequest
        .mockResolvedValueOnce(failure(404))
        .mockResolvedValueOnce(ok([{ token: "phone" }]));

      await renderPushNotifications().registerPushTokenToChannel(
        "phone",
        CHANNEL_ID,
      );

      expect(savedTokens()).toEqual([["phone"]]);
    });

    test.each([429, 500, 403])(
      "keeps the user's existing devices when reading them fails with a %i",
      async (status) => {
        makeRequest
          .mockResolvedValueOnce(failure(status))
          .mockResolvedValue(ok([]));

        await expect(
          renderPushNotifications().registerPushTokenToChannel(
            "phone",
            CHANNEL_ID,
          ),
        ).rejects.toThrow(`status code ${status}`);

        expect(savedTokens()).toEqual([]);
      },
    );

    test("keeps the user's existing devices when saving fails", async () => {
      makeRequest
        .mockResolvedValueOnce(ok([{ token: "tablet" }]))
        .mockResolvedValueOnce(failure(500))
        .mockResolvedValue(ok([]));

      await expect(
        renderPushNotifications().registerPushTokenToChannel(
          "phone",
          CHANNEL_ID,
        ),
      ).rejects.toThrow("status code 500");

      expect(savedTokens()).toEqual([["tablet", "phone"]]);
    });
  });
});
