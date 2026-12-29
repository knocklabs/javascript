import { Channel, Socket } from "phoenix";

import { Store } from "../../store";

import Feed from "./feed";
import type { FeedClientOptions, FeedMetadata } from "./interfaces";

export const SocketEventType = {
  NewMessage: "new-message",
} as const;

const SOCKET_EVENT_TYPES = [SocketEventType.NewMessage];

type ClientQueryParams = FeedClientOptions;

// e.g. feeds:<channel_id>:<user_id>
type ChannelTopic = string;

// Unique reference id of a feed client
type ClientReferenceId = string;

type NewMessageEventPayload = {
  event: typeof SocketEventType.NewMessage;
  /**
   * @deprecated Top-level feed metadata. Exists for legacy reasons.
   */
  metadata: FeedMetadata;
  /** Feed metadata, keyed by client reference id. */
  data: Record<ClientReferenceId, { metadata: FeedMetadata }>;
};

export type SocketEventPayload = NewMessageEventPayload;

// "attn" field contains a list of client reference ids that should be notified
// of a socket event.
type WithAttn<P> = P & { attn: ClientReferenceId[] };

type FeedSocketInbox = Record<ClientReferenceId, SocketEventPayload>;

/*
 * Manages socket subscriptions for feeds, allowing multiple feed clients
 * to listen for real time updates from the socket API via a single socket
 * connection.
 */
export class FeedSocketManager {
  // Mapping of live channels by topic. Note, there can be one or more feed
  // client(s) that can subscribe.
  private channels: Record<ChannelTopic, Channel>;

  // Mapping of query params for each feeds client, partitioned by reference id,
  // and grouped by channel topic. It's a double nested object that looks like:
  //  {
  //    "feeds:<channel_1>:<user_1>": {
  //      "ref-1": {
  //        "tenant": "foo",
  //      },
  //      "ref-2": {
  //        "tenant": "bar",
  //      },
  //    },
  //    "feeds:<channel_2>:<user_1>": {
  //      "ref-3": {
  //        "tenant": "baz",
  //      },
  //    }
  //  }
  //
  // Each time a new feed client joins a channel, we send all cumulated
  // params such that the socket API can apply filtering rules and figure out
  // which feed clients should be notified based on reference ids in
  // "attn" field of the event payload when sending out an event.
  private params: Record<
    ChannelTopic,
    Record<ClientReferenceId, ClientQueryParams>
  >;

  // A reactive store that captures a new socket event, that notifies any feed
  // clients that have subscribed.
  private inbox: Store<FeedSocketInbox>;

  constructor(readonly socket: Socket) {
    this.channels = {};
    this.params = {};
    this.inbox = new Store<FeedSocketInbox>({});
  }

  join(feed: Feed) {
    const topic = feed.socketChannelTopic;
    const referenceId = feed.referenceId;
    const params = feed.defaultOptions;

    // Ensure a live socket connection if not yet connected.
    if (!this.socket.isConnected()) {
      this.socket.connect();
    }

    // If a new feed client joins, or has updated query params, then
    // track the updated params and (re)join with the latest query params.
    // Note, each time we send combined params of all feed clients that
    // have subscribed for a given feed channel and user, grouped by
    // client's reference id.
    if (!this.params[topic]) {
      this.params[topic] = {};
    }

    const maybeParams = this.params[topic][referenceId];
    const hasNewOrUpdatedParams =
      !maybeParams || JSON.stringify(maybeParams) !== JSON.stringify(params);

    if (hasNewOrUpdatedParams) {
      // Tracks all subscribed clients' params by reference id and by topic.
      this.params[topic] = { ...this.params[topic], [referenceId]: params };
    }

    if (hasNewOrUpdatedParams || this.channels[topic]?.state === "closed") {
      this.joinChannel(topic);
    }

    // Let the feed client subscribe to the "inbox", so it can be notified
    // when there's a new socket event that is relevant to it
    const unsub = this.inbox.subscribe(() => {
      const payload = this.inbox.state[referenceId];
      if (!payload) return;

      feed.handleSocketEvent(payload);
    });

    return unsub;
  }

  leave(feed: Feed) {
    feed.unsubscribeFromSocketEvents?.();

    const topic = feed.socketChannelTopic;
    const referenceId = feed.referenceId;

    if (!this.params[topic]?.[referenceId]) return;

    const params = { ...this.params[topic] };
    delete params[referenceId];
    this.params[topic] = params;
    if (Object.keys(params).length === 0) {
      this.leaveChannel(topic);
    } else if (!this.channels[topic]) {
      // A smaller subscription may be valid. Let synchronous teardown finish first.
      queueMicrotask(() => {
        if (this.params[topic] === params && !this.channels[topic]) {
          this.joinChannel(topic);
        }
      });
    }
  }

  private joinChannel(topic: ChannelTopic) {
    // Phoenix only replaces joined/joining channels, not errored ones with pending retries.
    this.leaveChannel(topic);
    // Phoenix asks for params on each attempt, including automatic rejoins.
    let sentParams = this.params[topic];
    const channel = this.socket.channel(topic, () => {
      sentParams = this.params[topic];
      return sentParams;
    });
    this.channels[topic] = channel;
    for (const eventType of SOCKET_EVENT_TYPES) {
      channel.on(eventType, (payload) => this.setInbox(payload));
    }

    channel.join().receive("error", (error) => {
      if (error?.code !== "explicit_grants_error") return;
      if (this.channels[topic] !== channel) return;

      // Cancel Phoenix's retry. Only try again if a subscriber left mid-join.
      this.leaveChannel(topic);
      if (sentParams !== this.params[topic]) this.joinChannel(topic);
    });
  }

  private leaveChannel(topic: ChannelTopic) {
    const channel = this.channels[topic];
    if (!channel) return;

    delete this.channels[topic];
    for (const eventType of SOCKET_EVENT_TYPES) {
      channel.off(eventType);
    }
    channel.leave();
  }

  private setInbox(payload: WithAttn<SocketEventPayload>) {
    const { attn, ...rest } = payload;

    // Set the incoming socket event into the inbox, keyed by relevant client
    // reference ids provided by the server (via attn field), so we can notify
    // only the clients that need to be notified.
    this.inbox.setState(() =>
      attn.reduce((acc, referenceId) => {
        return { ...acc, [referenceId]: rest };
      }, {}),
    );
  }
}
