# Changelog

## 0.17.3

### Patch Changes

- ebcaa5c: Resolve `css-select@^5.1.0` to 7.0.0. `react-native-svg@15.16.1` requests that range, and it pulled the copies Vanta reports: `domutils@3.2.2`, `dom-serializer@2.0.0`, and `css-what@6.1.0`. css-select 7.0.0 uses `domutils@4.1.2`, `dom-serializer@3.2.0`, and `css-what@8.1.0`. Resolve `minimatch@^10.2.6` to 11.0.10. `@expo/fingerprint` requests that range, and 10.2.6 is the copy Vanta reports for CVE-2026-140006. The patched minimatch is the same 11.0.10 already used for the `^9` and `^11` ranges.
- 078cf3e: Resolve `js-yaml@^4` to 4.3.3 and `js-yaml@^3` to 3.15.3. eslint and changesets request those ranges, and 4.3.2 is the copy Vanta reports for GHSA-2xrw-5p2q-h55j. Resolve `glob@^14.0.3` to 14.0.8. `rimraf@6.1.4` requests that range, and 14.0.6 is the copy Vanta reports for GHSA-hp5p-9wvv-f553. The new glob still uses minimatch 11.0.10.
- 03ee438: Resolve `node-forge@^1.4.0` to 1.4.5. `@expo/cli` and `@expo/code-signing-certificates` request that range, and 1.4.3 is the copy Vanta reports for GHSA-hvfg-x766-5wj9 and related advisories. Resolve `rimraf@^3.0.2` and `rimraf@^6.1.4` to 6.1.5, and `glob@^15.0.3` to 15.0.5. 14.0.8 is the glob copy Vanta reports for GHSA-ph72-6qx5-m2gq, and rimraf 6.1.5 requests the `^15.0.3` range.
- 9caceb2: Resolve `parse5@^8.0.1` to 8.1.1. `jsdom@30.1.3` requests that range, and 8.0.1 is the copy Vanta reports for CVE-2026-133245. 8.1.1 uses `entities@^9.0.0`.
- 972a971: Resolve semver to the CVE-2026-137201 patches: 7.8.6, 6.3.2, and 5.7.3. `sharp@0.35.5` requests `semver@^7.8.5`, and 7.8.5 is the copy Vanta reports. Upgrade Next.js from 15.5.29 to 15.5.31, the December 2026 maintenance security release, in the example apps and the `@knocklabs/react` devDependency. 15.5.31 fixes GHSA-4f2j-f7g9-g3gf, GHSA-rq6j-fh97-5944, GHSA-88fg-wmqf-r2vf, GHSA-8887-pcm3-cj28, GHSA-7v27-pfr2-q832, GHSA-v7pf-f7p7-pj9g, GHSA-v3w4-h9c5-whmh, and GHSA-ccxq-p9j9-rxm5.
- Updated dependencies [ebcaa5c]
- Updated dependencies [078cf3e]
- Updated dependencies [03ee438]
- Updated dependencies [24411fc]
- Updated dependencies [972a971]
- Updated dependencies [0a530ae]
  - @knocklabs/client@0.23.3

## 0.17.2

### Patch Changes

- f7d477f: chore(deps): bump @tanstack/store from 0.7.2 to 0.11.2 and @tanstack/react-store from 0.7.3 to 0.11.2

  `knock.authStore`, `knockGuideClient.store`, and `feedClient.store` keep their existing API: `subscribe()` returns an unsubscribe function, and listeners receive `{ prevVal, currentVal }`.

- dcb80b7: Patch the minimatch 9.0.9 copy flagged by Vanta. `minimatch@^9.0.0`, `^9.0.3`, and `^9.0.4` now resolve to 11.0.8, and `node-gyp@latest` now resolves to 13.1.0, which drops `glob@10`.
- 07c61ac: Patch dependencies flagged by Vanta. `undici@^8.12.1` now resolves to 8.12.4, Expo 58.0.24 drops `glob@13`, and `rimraf@^6.1.4` uses the patched `glob@14` line.
- Updated dependencies [f7d477f]
- Updated dependencies [dcb80b7]
- Updated dependencies [07c61ac]
  - @knocklabs/client@0.23.2

## 0.17.1

### Patch Changes

- 8968d01: Publish from GitHub Actions through npm trusted publishing (OIDC) with signed provenance, and point each package's `repository` field at its directory in this repo.
- Updated dependencies [8968d01]
  - @knocklabs/client@0.23.1

## 0.17.0

### Minor Changes

- f1f215a: Make request to `POST /v1/sockets/connect` before connecting WebSocket

  The Knock API client now makes a request to the `POST /v1/sockets/connect` endpoint of the Knock API before establishing a WebSocket connection. This applies to both feeds and guides, which rely on WebSockets for real-time messages.

### Patch Changes

- 609269a: Patch the ajv 6.12.6 copy flagged by Vanta. `ajv@~6.12.6` and `ajv@^6.12.4` now resolve to 6.15.0.
- Updated dependencies [da1b51e]
- Updated dependencies [f1f215a]
- Updated dependencies [609269a]
  - @knocklabs/client@0.23.0

## 0.16.1

### Patch Changes

- 5159df1: Patch build dependencies flagged by Vanta. `ajv@~8.12.0` now resolves to 8.20.0 and `minimatch@~3.0.3` now resolves to 3.1.5.
- a33857b: Upgrade dependencies flagged by Vanta. Direct pins move Next.js to 15.5.28 and jsdom to 30.1.3.
- Updated dependencies [b429cf0]
  - @knocklabs/client@0.22.3

## 0.16.0

### Minor Changes

- 33f3365: Skip quarters in feed timestamp formatting: timestamps for dates 3-12 months old now show "X months ago" instead of "X quarters ago". Added optional `formatTimestamp` prop to `NotificationCell` and `NotificationFeed` for custom timestamp formatting.

### Patch Changes

- 1bbf12e: chore(deps): bump swr from 2.4.1 to 2.5.1

## 0.15.2

### Patch Changes

- Updated dependencies [e7f7a4f]
- Updated dependencies [696cbac]
- Updated dependencies [90a95d1]
  - @knocklabs/client@0.22.2

## 0.15.1

### Patch Changes

- Updated dependencies [9b5f244]
  - @knocklabs/client@0.22.1

## 0.15.0

### Minor Changes

- 7e3ee26: Drop React 16 support

  `@knocklabs/react` and `@knocklabs/react-core` now compile with React's
  automatic JSX runtime, so their published output imports `react/jsx-runtime`.
  That entry point only exists in React 17 and later, so the `react` and
  `react-dom` peer ranges narrow from `^16.11.0 || ^17.0.0 || ^18.0.0 || ^19.0.0`
  to `^17.0.0 || ^18.0.0 || ^19.0.0`.

  If you are on React 16, stay on the previous release. Everyone on React 17+ can
  upgrade with no code changes.

  This comes out of the move to Vite 8, which compiles JSX with oxc before Babel
  runs, making the previous classic-runtime setup (`jsxRuntime: "classic"` plus
  `babel-plugin-react-require`) unworkable.

## 0.14.0

### Minor Changes

- e8567eb: Add an `enabled` prop to `KnockProvider` (and an `enabled` option to `useAuthenticatedKnockClient`).

  When `enabled` is `false`, the provider still renders its children but the Knock client sits idle: no identify call, no API requests, no websocket. Set it to `true` and it connects like a login; set it back to `false` and it disconnects and clears its data like a logout. It defaults to `true`, so existing code is unaffected.

  Use this instead of conditionally mounting `KnockProvider`, for example to wait for a user token that loads asynchronously:

  ```tsx
  <KnockProvider
    apiKey={apiKey}
    user={{ id: userId }}
    userToken={userToken}
    enabled={Boolean(userId && userToken)}
  />
  ```

  Also fixed:

  - `useFeedSettings` no longer calls `GET /v1/users/undefined/feeds/.../settings` when there's no user.
  - `KnockProvider` now disconnects its client (websocket, token-refresh timer, listener) when it unmounts, instead of leaving them running.

- e8567eb: Add `useKnockAuthState()` and make Slack, MS Teams, and Expo respond to sign-in changes.

  - New `useKnockAuthState(knock)` hook re-renders when the user signs in, signs out, or switches.
  - Slack and MS Teams connection status now re-checks when the user changes, instead of checking once and sticking with that result.
  - Expo waits for a signed-in user before registering for push notifications, so logged-out users don't see the OS permission prompt. A notification tapped while logged out no longer tries to update its status.

### Patch Changes

- Updated dependencies [e8567eb]
  - @knocklabs/client@0.22.0

## 0.14.0-rc.0

### Minor Changes

- d2f7948: Add an `enabled` prop to `KnockProvider` (and an `enabled` option to `useAuthenticatedKnockClient`).

  When `enabled` is `false`, the provider still renders its children but the Knock client sits idle: no identify call, no API requests, no websocket. Set it to `true` and it connects like a login; set it back to `false` and it disconnects and clears its data like a logout. It defaults to `true`, so existing code is unaffected.

  Use this instead of conditionally mounting `KnockProvider`, for example to wait for a user token that loads asynchronously:

  ```tsx
  <KnockProvider
    apiKey={apiKey}
    user={{ id: userId }}
    userToken={userToken}
    enabled={Boolean(userId && userToken)}
  />
  ```

  Also fixed:

  - `useFeedSettings` no longer calls `GET /v1/users/undefined/feeds/.../settings` when there's no user.
  - `KnockProvider` now disconnects its client (websocket, token-refresh timer, listener) when it unmounts, instead of leaving them running.

- d2f7948: Add `useKnockAuthState()` and make Slack, MS Teams, and Expo respond to sign-in changes.

  - New `useKnockAuthState(knock)` hook re-renders when the user signs in, signs out, or switches.
  - Slack and MS Teams connection status now re-checks when the user changes, instead of checking once and sticking with that result.
  - Expo waits for a signed-in user before registering for push notifications, so logged-out users don't see the OS permission prompt. A notification tapped while logged out no longer tries to update its status.

### Patch Changes

- Updated dependencies [d2f7948]
  - @knocklabs/client@0.22.0-rc.0

## 0.13.16

### Patch Changes

- Updated dependencies [3d7a041]
  - @knocklabs/client@0.21.15

## 0.13.15

### Patch Changes

- dd1b724: Expose `./package.json` in each package's `exports` map. This restores the ability for tooling (bundlers, test mockers such as Storybook/Vitest, and version checks) to resolve the package manifest, which the `exports` field otherwise blocks.
- 70e7669: Handle missing `features` in feed settings responses to prevent crashes on partial API responses.
- 3dd0aa8: Remove the `fast-deep-equal` dependency in favor of an internal `deepEqual` util.
- b6c9be4: Keep Slack and MS Teams connection-status detection working with the new fetch-based `@knocklabs/client` transport by reading the HTTP response status instead of the previous axios-specific error `code`. The exported `AuthCheckResult` type no longer includes `code` and now exposes `response.status`.
- Updated dependencies [dd1b724]
- Updated dependencies [3dd0aa8]
- Updated dependencies [b6c9be4]
  - @knocklabs/client@0.21.14

## 0.13.14

### Patch Changes

- e6ac8cc: chore(deps): bump swr from 2.4.0 to 2.4.1
- abac967: Fix auth button cross-contamination when SlackKit and TeamsKit are rendered simultaneously. The shared `useAuthPostMessageListener` hook now checks whether its own popup is open before processing `authComplete` messages, preventing one integration's OAuth completion from incorrectly updating the other's connection state.
- Updated dependencies [454f947]
  - @knocklabs/client@0.21.13

## 0.13.13

### Patch Changes

- ffa7bd2: [Guide] Remove guide toolbar v1 support
- Updated dependencies [ffa7bd2]
  - @knocklabs/client@0.21.12

## 0.13.12

### Patch Changes

- Updated dependencies [a04781b]
  - @knocklabs/client@0.21.11

## 0.13.11

### Patch Changes

- ee35de2: [Guides] Only re-subscribe per listenForUpdates when exiting debugging in guide toolbar v2
- Updated dependencies [ee35de2]
  - @knocklabs/client@0.21.10

## 0.13.10

### Patch Changes

- Updated dependencies [e4fe593]
  - @knocklabs/client@0.21.9

## 0.13.9

### Patch Changes

- 4863fe5: [Slack] Add support for nonce verification in slack auth

## 0.13.8

### Patch Changes

- 31dffc1: [Guides] Use `readyToTarget` to coordinate fetching guides in guide toolbar v2
- Updated dependencies [af81cf2]
- Updated dependencies [31dffc1]
- Updated dependencies [2798bbb]
  - @knocklabs/client@0.21.8

## 0.13.7

### Patch Changes

- Updated dependencies [6d3c9e2]
  - @knocklabs/client@0.21.7

## 0.13.6

### Patch Changes

- Updated dependencies [afae7ce]
  - @knocklabs/client@0.21.6

## 0.13.5

### Patch Changes

- Updated dependencies [c5babb3]
  - @knocklabs/client@0.21.5

## 0.13.4

### Patch Changes

- Updated dependencies [c134f53]
  - @knocklabs/client@0.21.4

## 0.13.3

### Patch Changes

- Updated dependencies [1ed4f75]
  - @knocklabs/client@0.21.3

## 0.13.2

### Patch Changes

- b7b3708: [guides] add guide toolbar v2 poc
- Updated dependencies [cb7148b]
- Updated dependencies [04a8f16]
- Updated dependencies [b7b3708]
  - @knocklabs/client@0.21.2

## 0.13.1

### Patch Changes

- 7f8bdfe: Add accessible labels to `UnseenBadge` so screen readers announce the count with context (e.g. "3 unseen notifications") instead of just the bare number
- Updated dependencies [ddd7981]
  - @knocklabs/client@0.21.1

## 0.13.0

### Minor Changes

- 2af3f5e: Initialize feeds in `"compact"` mode by default

  The feed client can now be initialized with a `mode` option, set to either `"compact"` or `"rich"`. When `mode` is `"compact"`, the following restrictions will apply when the feed is fetched:

  - The `activities` and `total_activities` fields will _not_ be present on feed items
  - The `data` field will _not_ include nested arrays and objects
  - The `actors` field will only have up to one actor

  **By default, feeds are initialized in `"compact"` mode. If you need to access `activities`, `total_activities`, the complete `data`, or the complete array of `actors`, you must initialize your feed in `"rich"` mode.**

  If you are using the feed client via `@knocklabs/client` directly:

  ```js
  const knockFeed = knockClient.feeds.initialize(
    process.env.KNOCK_FEED_CHANNEL_ID,
    { mode: "rich" },
  );
  ```

  If you are using `<KnockFeedProvider>` via `@knocklabs/react`, `@knocklabs/react-native`, or `@knocklabs/expo`:

  ```tsx
  <KnockFeedProvider
    feedId={process.env.KNOCK_FEED_CHANNEL_ID}
    defaultFeedOptions={{ mode: "rich" }}
  />
  ```

  If you are using the `useNotifications` hook via `@knocklabs/react-core`:

  ```js
  const feedClient = useNotifications(
    knockClient,
    process.env.KNOCK_FEED_CHANNEL_ID,
    { mode: "rich" },
  );
  ```

### Patch Changes

- Updated dependencies [2af3f5e]
  - @knocklabs/client@0.21.0

## 0.12.5

### Patch Changes

- Updated dependencies [1c486d3]
  - @knocklabs/client@0.20.4

## 0.12.4

### Patch Changes

- f9aca69: fix: poll to check if OAuth connection succeeded in case popup communication fails during Slack and Microsoft Teams auth flows

## 0.12.3

### Patch Changes

- Updated dependencies [cf04e5f]
  - @knocklabs/client@0.20.3

## 0.12.2

### Patch Changes

- Updated dependencies [09c11a3]
  - @knocklabs/client@0.20.2

## 0.12.1

### Patch Changes

- Updated dependencies [01d07af]
  - @knocklabs/client@0.20.1

## 0.12.0

### Minor Changes

- 2d29ebf: [guides] update selectGuides and useGuides to be subject to throttling by default

### Patch Changes

- Updated dependencies [2d29ebf]
  - @knocklabs/client@0.20.0

## 0.11.5

### Patch Changes

- 98a9464: Fix cache issues in `useMsTeamsChannels`, `useMsTeamsTeams`, and `useSlackChannels` hooks

  The cache keys for these hooks now include `tenantId` and `knockChannelId` to ensure that different tenants and Knock channels have separate cache entries. Additionally, the hooks now clear their SWR cache when:

  - The tenant ID changes
  - The Knock channel ID changes
  - The access token is revoked
  - The connection status transitions from disconnected/error to connected

  This prevents stale data from being displayed when switching between different workspaces, revoking access tokens, or reconnecting.

## 0.11.4

### Patch Changes

- Updated dependencies [a56bf70]
  - @knocklabs/client@0.19.4

## 0.11.3

### Patch Changes

- 571abb1: Add `branch` option to `useAuthenticatedKnockClient` hook

  The `useAuthenticatedKnockClient` hook now accepts a `branch` option. To use
  `useAuthenticatedKnockClient` with a branch, set the `apiKey` param to your
  development environment's API key and set the `branch` option to the slug of an
  existing branch.

  ```tsx
  import { useAuthenticatedKnockClient } from "@knocklabs/react-core";

  const knock = useAuthenticatedKnockClient(
    process.env.KNOCK_PUBLIC_API_KEY,
    { id: user.id },
    undefined, // userToken when needed
    { branch: "my-branch-slug" },
  );
  ```

- f4529cc: Enable use of SlackKit with branches

  The `useSlackAuth` hook exported by `@knocklabs/react-core` has been updated so
  that it works with branches. You can now use either this hook or the
  `<SlackAuthButton>` component exported by `@knocklabs/react` to test connecting
  Slack workspaces to Knock tenants while working on a branch.

- f278892: Enable use of TeamsKit with branches

  The `useMsTeamsAuth` hook exported by `@knocklabs/react-core` has been updated
  so that it works with branches. You can now use either this hook or the
  `<MsTeamsAuthButton>` component exported by `@knocklabs/react` to test
  connecting Microsoft Teams organizations to Knock tenants while working on a
  branch.

- 571abb1: Add `branch` prop to `<KnockProvider>`

  The `<KnockProvider>` context provider now accepts an optional `branch` prop.
  To use `<KnockProvider>` with a branch, set the `apiKey` prop to your
  development environment's API key and set `branch` to the slug of an existing
  branch.

  ```tsx
  import { KnockProvider } from "@knocklabs/react";

  const YourAppLayout = () => {
    return (
      <KnockProvider
        apiKey={process.env.KNOCK_PUBLIC_API_KEY}
        user={{ id: user.id }}
        branch="my-branch-slug"
      >
        {/** the rest of your app */}
      </KnockProvider>
    );
  };
  ```

- Updated dependencies [571abb1]
  - @knocklabs/client@0.19.3

## 0.11.2

### Patch Changes

- Updated dependencies [1e538b9]
  - @knocklabs/client@0.19.2

## 0.11.1

### Patch Changes

- Updated dependencies [c4e67da]
  - @knocklabs/client@0.19.1

## 0.11.0

### Minor Changes

- be65601: - **Added channel-level notification preferences** to client interfaces, types, tests, and the Next.js example.
  - Update your code to handle the new channels property in `PreferenceSet`, `SetPreferencesProperties`, and `WorkflowPreferenceSetting` if using `@knock/client`.

### Patch Changes

- Updated dependencies [be65601]
- Updated dependencies [4b888c4]
  - @knocklabs/client@0.19.0

## 0.10.7

### Patch Changes

- Updated dependencies [56ab8c0]
  - @knocklabs/client@0.18.7

## 0.10.6

### Patch Changes

- Updated dependencies [49df373]
  - @knocklabs/client@0.18.6

## 0.10.5

### Patch Changes

- Updated dependencies [bf7677a]
- Updated dependencies [9eba682]
  - @knocklabs/client@0.18.5

## 0.10.4

### Patch Changes

- Updated dependencies [c64098e]
  - @knocklabs/client@0.18.4

## 0.10.3

### Patch Changes

- Updated dependencies [9f0d317]
  - @knocklabs/client@0.18.3

## 0.10.2

### Patch Changes

- Updated dependencies [1fc802b]
  - @knocklabs/client@0.18.2

## 0.10.1

### Patch Changes

- 74366b3: export useStore from react-core to include in use client directive
- Updated dependencies [74366b3]
  - @knocklabs/client@0.18.1

## 0.10.0

### Minor Changes

- 5fc0af9: feat: adds `identificationStrategy` option for user identification control

### Patch Changes

- Updated dependencies [5fc0af9]
  - @knocklabs/client@0.18.0

## 0.9.2

### Patch Changes

- Updated dependencies [23b7057]
- Updated dependencies [1c24f68]
  - @knocklabs/client@0.17.2

## 0.9.1

### Patch Changes

- Updated dependencies [5b77f18]
  - @knocklabs/client@0.17.1

## 0.9.0

### Minor Changes

- b8b64e4: feat(beta): add support for basic guide debugging

### Patch Changes

- Updated dependencies [c761e7c]
- Updated dependencies [3558784]
- Updated dependencies [b8b64e4]
  - @knocklabs/client@0.17.0

## 0.8.5

### Patch Changes

- Updated dependencies [dc84f25]
  - @knocklabs/client@0.16.5

## 0.8.4

### Patch Changes

- Updated dependencies [49f791b]
  - @knocklabs/client@0.16.4

## 0.8.3

### Patch Changes

- 79204f0: fix: export useGuides hook to react package
- Updated dependencies [79204f0]
  - @knocklabs/client@0.16.3

## 0.8.2

### Patch Changes

- Updated dependencies [5a19d82]
  - @knocklabs/client@0.16.2

## 0.8.1

### Patch Changes

- Updated dependencies [35b5445]
- Updated dependencies [5d758d7]
- Updated dependencies [d2fd092]
  - @knocklabs/client@0.16.1

## 0.8.0

### Minor Changes

- 48e9c77: - Support guides ordering and throttle settings
  - Add `useGuides` hook

### Patch Changes

- Updated dependencies [48e9c77]
  - @knocklabs/client@0.16.0

## 0.7.5

### Patch Changes

- d7e5371: chore(deps): bump @tanstack/react-store from 0.7.1 to 0.7.3
- Updated dependencies [fb68ce1]
  - @knocklabs/client@0.15.2

## 0.7.4

### Patch Changes

- 001690a: Rename `msTeamsBotId` param of `useMsTeamsAuth` hook to `graphApiClientId`

## 0.7.3

### Patch Changes

- c3efcf9: Resolve logic error in Slack connection status
- Updated dependencies [befd7b9]
  - @knocklabs/client@0.15.1

## 0.7.2

### Patch Changes

- 3703cf6: feat: adds `usePreferences` hook for fetching and updating user preferences in react apps.
- fdc6d82: chore(deps): bump the telegraph-packages group across 1 directory with 9 updates

## 0.7.1

### Patch Changes

- aa16c97: fix: make the user prop to KnockProvider stable by comparing equality, and prevent re-instantiating the knock client unnecessarily

## 0.7.0

### Minor Changes

- 2a0b3e2: Adds support for inline user `identify` calls when authenticating a user via the Knock client.
  You can now pass a `user` object, for example `{ id: "123" }`, directly to the `authenticate` function.
  Additional properties can also be included to update the user record, such as `{ id: "123", name: "Knock" }`.

  This update also applies to `KnockProvider`, where you can now pass a `user` prop instead of a `userId` prop to achieve the same behavior.

### Patch Changes

- Updated dependencies [2a0b3e2]
  - @knocklabs/client@0.15.0

## 0.6.15

### Patch Changes

- 6539c97: patch fix package contents being built properly
- Updated dependencies [6539c97]
  - @knocklabs/client@0.14.11

## 0.6.14

### Patch Changes

- e05ad61: feat: Migrates the internal store library from zustand to @tanstack/store. This is a non-breaking change that maintains backwards compatibility with the @knocklabs/client and @knocklabs/react-core packages.
- e05ad61: feat: Migrates the internal store library from zustand to @tanstack/store. This is a non-breaking change that maintains backwards compatibility with the @knocklabs/client and @knocklabs/react-core packages.
- e05ad61: feat: Migrates the internal store library from zustand to @tanstack/store. This is a non-breaking change that maintains backwards compatibility with the @knocklabs/client and @knocklabs/react-core packages.
- Updated dependencies [e05ad61]
- Updated dependencies [e05ad61]
- Updated dependencies [e05ad61]
  - @knocklabs/client@0.14.10

## 0.6.14-canary.2

### Patch Changes

- e69da7b: feat: Migrates the internal store library from zustand to @tanstack/store. This is a non-breaking change that maintains backwards compatibility with the @knocklabs/client and @knocklabs/react-core packages.
- Updated dependencies [e69da7b]
  - @knocklabs/client@0.14.10-canary.2

## 0.6.14-canary.1

### Patch Changes

- c76b2d9: feat: Migrates the internal store library from zustand to @tanstack/store. This is a non-breaking change that maintains backwards compatibility with the @knocklabs/client and @knocklabs/react-core packages.
- Updated dependencies [c76b2d9]
  - @knocklabs/client@0.14.10-canary.1

## 0.6.14-canary.0

### Patch Changes

- 86a72cc: feat: Migrates the internal store library from zustand to @tanstack/store. This is a non-breaking change that maintains backwards compatibility with the @knocklabs/client and @knocklabs/react-core packages.
- Updated dependencies [86a72cc]
  - @knocklabs/client@0.14.10-canary.0

## 0.6.13

### Patch Changes

- bea5604: update @knocklabs/react & @knocklabs/react-core to use named exports instead of barrel exports

## 0.6.12

### Patch Changes

- Updated dependencies [4e73f12]
  - @knocklabs/client@0.14.9

## 0.6.11

### Patch Changes

- dbbbaf7: Dispose of feed on unmount in `useNotifications` hook

  Previously, the `useNotifications` hook did not clean up old instances of `Feed`
  on unmount. This has been fixed.

## 0.6.10

### Patch Changes

- 337bade: feat: introduce ability to override slack scopes

## 0.6.9

### Patch Changes

- 329ee05: downgrade tanstack store deps to 0.6.x to work in older TS version
- Updated dependencies [329ee05]
  - @knocklabs/client@0.14.8

## 0.6.8

### Patch Changes

- Updated dependencies [efd1005]
  - @knocklabs/client@0.14.7

## 0.6.7

### Patch Changes

- Updated dependencies [a5c615e]
  - @knocklabs/client@0.14.6

## 0.6.6

### Patch Changes

- 8f00623: activation location rules support for guides
- Updated dependencies [8f00623]
  - @knocklabs/client@0.14.5

## 0.6.5

### Patch Changes

- e800896: feat: typescript fixes + quality of life improvements
- Updated dependencies [e800896]
  - @knocklabs/client@0.14.4

## 0.6.4

### Patch Changes

- 96d70bc: fixes memory leak when unmounting the useNotifications hook

## 0.6.3

### Patch Changes

- c97a1d9: Update TanStack Store
- Updated dependencies [c97a1d9]
  - @knocklabs/client@0.14.3

## 0.6.2

### Patch Changes

- Updated dependencies [00439a2]
  - @knocklabs/client@0.14.2

## 0.6.1

### Patch Changes

- Updated dependencies [4c41841]
  - @knocklabs/client@0.14.1

## 0.6.0

### Minor Changes

- 711948c: feat: add guide client, hooks, provider, and components

### Patch Changes

- Updated dependencies [711948c]
  - @knocklabs/client@0.14.0

## 0.5.2

### Patch Changes

- Updated dependencies [187abc1]
  - @knocklabs/client@0.13.1

## 0.5.1

### Patch Changes

- Updated dependencies [4cd1b1e]
  - @knocklabs/client@0.13.0

## 0.5.0

### Minor Changes

- 8ba5dcb: [JS] Support React 19 in React SDKs

### Patch Changes

- Updated dependencies [8ba5dcb]
  - @knocklabs/client@0.12.0

## 0.4.2

### Patch Changes

- 226e319: Fix unnecessary refetches of first page by `useSlackChannels` and `useMsTeamsTeams` hooks

  Previously, both the `useSlackChannels` and `useMsTeamsTeams` hooks would unnecessarily refetch the first page of data whenever multiple pages of data were loaded. This has been fixed.

## 0.4.1

### Patch Changes

- 1b86a0c: fix: correct pagination logic in useSlackChannels hook (KNO-7995)

## 0.4.0

### Minor Changes

- 7904b65: Remove `slackSearchbarMultipleChannels` from translations strings

## 0.3.4

### Patch Changes

- Updated dependencies [8ea25f4]
  - @knocklabs/client@0.11.4

## 0.3.3

### Patch Changes

- 12bc993: Use SWR in `useConnectedSlackChannels` hook

  `useConnectedSlackChannels` now uses [SWR](https://swr.vercel.app/) under the hood. The returned array of connections (`data`) will now update optimistically when `updateConnectedChannels` is called.

- Updated dependencies [4f76cd6]
  - @knocklabs/client@0.11.3

## 0.3.2

### Patch Changes

- 85418a0: rename constants.ts to interfaces.ts
- 8cc9338: Fix types in useConnectedSlackChannels.ts
- da84a75: deprecate tenant in favor of tenantId in KnockSlackProvider and useKnockSlackClient
- 2161d3f: Use SWR for data fetching in useConnectedMsTeamsChannels hook
- 1ba1393: add TeamsKit hooks for teams and channels
- Updated dependencies [2161d3f]
- Updated dependencies [2161d3f]
- Updated dependencies [1ba1393]
- Updated dependencies [b4b5c02]
  - @knocklabs/client@0.11.2

## 0.3.1

### Patch Changes

- b9f6712: fix: types for userId should handle undefined and null
- Updated dependencies [b9f6712]
  - @knocklabs/client@0.11.1

## 0.3.0

### Minor Changes

- 013ad8d: feat: add MsTeamsAuthButton

### Patch Changes

- Updated dependencies [013ad8d]
  - @knocklabs/client@0.11.0

## 0.2.29

### Patch Changes

- Updated dependencies [26db496]
- Updated dependencies [988aaf9]
  - @knocklabs/client@0.10.17

## 0.2.28

### Patch Changes

- Updated dependencies [bc99374]
  - @knocklabs/client@0.10.16

## 0.2.27

### Patch Changes

- Updated dependencies [26166e3]
  - @knocklabs/client@0.10.15

## 0.2.26

### Patch Changes

- Updated dependencies [7510909]
  - @knocklabs/client@0.10.14

## 0.2.25

### Patch Changes

- 47a88da: feature: allow passing additional OAuth scope to SlackAuthButton

## 0.2.24

### Patch Changes

- 1d440f7: feat: add prebuilt In App Feed Components for React Native
- Updated dependencies [1d440f7]
  - @knocklabs/client@0.10.13

## 0.2.23

### Patch Changes

- Updated dependencies [5545f9e]
  - @knocklabs/client@0.10.12

## 0.2.22

### Patch Changes

- Updated dependencies [395f0ca]
  - @knocklabs/client@0.10.11

## 0.2.21

### Patch Changes

- a4d520c: chore: update generic types
- Updated dependencies [a4d520c]
  - @knocklabs/client@0.10.10

## 0.2.20

### Patch Changes

- Updated dependencies [d0adb14]
  - @knocklabs/client@0.10.9

## 0.2.19

### Patch Changes

- 1e60c19: fix: re-introduce subscribe/setstate call for useNotifications

## 0.2.18

### Patch Changes

- 29e3942: fix: introduce new useNotificationStore hook to prevent issues that prevent state updates
- Updated dependencies [29e3942]
  - @knocklabs/client@0.10.8

## 0.2.17

### Patch Changes

- f25b112: fix: ensure feed store reference re-renders after changes to user
- Updated dependencies [f25b112]
  - @knocklabs/client@0.10.7

## 0.2.16

### Patch Changes

- 5d2ddab: fix: ensure options are memoized in useAuthenticatedKnockClient

## 0.2.15

### Patch Changes

- b29a47a: Add KnockExpoPushNotificationProvider to react-native sdk
- Updated dependencies [b29a47a]
  - @knocklabs/client@0.10.6

## 0.2.14

### Patch Changes

- 5fe3063: Fixes issue where notification data was not updating in react strict mode

## 0.2.13

### Patch Changes

- Updated dependencies [044eb0f]
  - @knocklabs/client@0.10.5

## 0.2.12

### Patch Changes

- Updated dependencies [5a7c56e]
  - @knocklabs/client@0.10.4

## 0.2.11

### Patch Changes

- Updated dependencies [a71ce51]
  - @knocklabs/client@0.10.3

## 0.2.10

### Patch Changes

- 42ba22c: fix: improve typing for react < 18
- Updated dependencies [42ba22c]
  - @knocklabs/client@0.10.2

## 0.2.9

### Patch Changes

- 354dd1a: fix: move away from jsx runtime to support react 16 + 17

## 0.2.8

### Patch Changes

- 3c277cb: fix: remove react-query and replace with swr for react 16+ support
- Updated dependencies [3c277cb]
- Updated dependencies [567e24f]
  - @knocklabs/client@0.10.1

## 0.2.7

### Patch Changes

- Updated dependencies [8bdc75b]
  - @knocklabs/client@0.10.0

## 0.2.6

### Patch Changes

- Updated dependencies [f58371c]
  - @knocklabs/client@0.9.4

## 0.2.5

### Patch Changes

- 10b5646: Include src files for react-core

## 0.2.4

### Patch Changes

- bc69618: Add react-native to package.json files to fix a bug in our React Native SDK
- Updated dependencies [bc69618]
  - @knocklabs/client@0.9.3

## 0.2.3

### Patch Changes

- Updated dependencies [fed0f8c]
  - @knocklabs/client@0.9.2

## 0.2.2

### Patch Changes

- 282d005: Handle auth disconnected status.

## 0.2.1

### Patch Changes

- Updated dependencies [f37d680]
  - @knocklabs/client@0.9.1

## 0.2.0

### Minor Changes

- 627e643: Add SlackKit components, hooks, client JS functions, and example apps.

### Patch Changes

- e076109: Fix hover state for connect button.
- Updated dependencies [627e643]
  - @knocklabs/client@0.9.0

## 0.1.6

### Patch Changes

- c9faba5: fix esm build issues with mjs files
- Updated dependencies [c9faba5]
  - @knocklabs/client@0.8.21

## 0.1.5

### Patch Changes

- Re-releasing packages
- Updated dependencies
  - @knocklabs/client@0.8.20

## 0.1.4

### Patch Changes

- 7786ec5: chore: upgrade to yarn modern and update local package references
- 9dd0d15: feat: add onUserTokenExpiring callback option to client
- Updated dependencies [7786ec5]
- Updated dependencies [9dd0d15]
  - @knocklabs/client@0.8.19

## 0.1.3

### Patch Changes

- 1050660: feat: switch timestamp formatting to date-fns intlFormatDistance
- Updated dependencies [e53c200]
- Updated dependencies [d4ba1f2]
  - @knocklabs/client@0.8.18

## 0.1.2

### Patch Changes

- 8988230: Fix esm exports and date-fns/locale imports
- 8315372: Fix cjs build output for React components

## 0.1.1

### Patch Changes

- d8a216e: fix: react-core build process
  fix: remove headless prop from KnockFeedProvider
  fix: move KnockFeedContainer from react-core to react and rename to NotificationFeedContainer

## 0.1.0

### Patch Changes

- bcdbc86: Initialize monorepo
