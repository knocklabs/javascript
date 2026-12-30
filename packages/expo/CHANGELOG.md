# @knocklabs/expo

## 0.10.3

### Patch Changes

- ebcaa5c: Resolve `css-select@^5.1.0` to 7.0.0. `react-native-svg@15.16.1` requests that range, and it pulled the copies Vanta reports: `domutils@3.2.2`, `dom-serializer@2.0.0`, and `css-what@6.1.0`. css-select 7.0.0 uses `domutils@4.1.2`, `dom-serializer@3.2.0`, and `css-what@8.1.0`. Resolve `minimatch@^10.2.6` to 11.0.10. `@expo/fingerprint` requests that range, and 10.2.6 is the copy Vanta reports for CVE-2026-140006. The patched minimatch is the same 11.0.10 already used for the `^9` and `^11` ranges.
- 8e9ae03: chore(deps): bump the expo group across 1 directory with 17 updates
- 078cf3e: Resolve `js-yaml@^4` to 4.3.3 and `js-yaml@^3` to 3.15.3. eslint and changesets request those ranges, and 4.3.2 is the copy Vanta reports for GHSA-2xrw-5p2q-h55j. Resolve `glob@^14.0.3` to 14.0.8. `rimraf@6.1.4` requests that range, and 14.0.6 is the copy Vanta reports for GHSA-hp5p-9wvv-f553. The new glob still uses minimatch 11.0.10.
- 03ee438: Resolve `node-forge@^1.4.0` to 1.4.5. `@expo/cli` and `@expo/code-signing-certificates` request that range, and 1.4.3 is the copy Vanta reports for GHSA-hvfg-x766-5wj9 and related advisories. Resolve `rimraf@^3.0.2` and `rimraf@^6.1.4` to 6.1.5, and `glob@^15.0.3` to 15.0.5. 14.0.8 is the glob copy Vanta reports for GHSA-ph72-6qx5-m2gq, and rimraf 6.1.5 requests the `^15.0.3` range.
- 9caceb2: Resolve `parse5@^8.0.1` to 8.1.1. `jsdom@30.1.3` requests that range, and 8.0.1 is the copy Vanta reports for CVE-2026-133245. 8.1.1 uses `entities@^9.0.0`.
- 24411fc: Remove unused dependencies. `@knocklabs/client` no longer depends on `@babel/runtime` (the Vite build never imports it) and drops its unused Babel, `cross-env`, and `crypto` dev dependencies. `@knocklabs/react-native` and `@knocklabs/expo` drop `@types/react-native-htmlview`, which nothing imports and which pulled `react-native@0.79.2` into the lockfile. Together with resolving `rimraf@^3.0.2` to 6.1.4, this removes `glob@7.2.3` from the lockfile.
- 972a971: Resolve semver to the CVE-2026-137201 patches: 7.8.6, 6.3.2, and 5.7.3. `sharp@0.35.5` requests `semver@^7.8.5`, and 7.8.5 is the copy Vanta reports. Upgrade Next.js from 15.5.29 to 15.5.31, the December 2026 maintenance security release, in the example apps and the `@knocklabs/react` devDependency. 15.5.31 fixes GHSA-4f2j-f7g9-g3gf, GHSA-rq6j-fh97-5944, GHSA-88fg-wmqf-r2vf, GHSA-8887-pcm3-cj28, GHSA-7v27-pfr2-q832, GHSA-v7pf-f7p7-pj9g, GHSA-v3w4-h9c5-whmh, and GHSA-ccxq-p9j9-rxm5.
- 32c7a03: Resolve `ws@^7` and `ws@^7.5.10` to 7.5.14. React Native, Metro, and React DevTools request those ranges, and 7.5.10 is the copy Vanta reports for AIKIDO-2026-844803.
- Updated dependencies [ebcaa5c]
- Updated dependencies [8e9ae03]
- Updated dependencies [078cf3e]
- Updated dependencies [03ee438]
- Updated dependencies [9caceb2]
- Updated dependencies [24411fc]
- Updated dependencies [972a971]
- Updated dependencies [0a530ae]
- Updated dependencies [32c7a03]
  - @knocklabs/client@0.23.3
  - @knocklabs/react-core@0.17.3
  - @knocklabs/react-native@0.13.3

## 0.10.2

### Patch Changes

- a67e897: chore(deps): bump the expo group across 1 directory with 6 updates
- f3d845e: fix: upgrade node-forge from 1.4.2 to 1.4.3
- dcb80b7: Patch the minimatch 9.0.9 copy flagged by Vanta. `minimatch@^9.0.0`, `^9.0.3`, and `^9.0.4` now resolve to 11.0.8, and `node-gyp@latest` now resolves to 13.1.0, which drops `glob@10`.
- 07c61ac: Patch dependencies flagged by Vanta. `undici@^8.12.1` now resolves to 8.12.4, Expo 58.0.24 drops `glob@13`, and `rimraf@^6.1.4` uses the patched `glob@14` line.
- 7089685: Resolve `ws@^8.12.1` to 8.23.0. `@expo/cli` requests that range, and 8.22.0 is the copy Vanta reports for AIKIDO-2026-844803.
- Updated dependencies [f7d477f]
- Updated dependencies [a67e897]
- Updated dependencies [dcb80b7]
- Updated dependencies [07c61ac]
  - @knocklabs/client@0.23.2
  - @knocklabs/react-core@0.17.2
  - @knocklabs/react-native@0.13.2

## 0.10.1

### Patch Changes

- 8968d01: Publish from GitHub Actions through npm trusted publishing (OIDC) with signed provenance, and point each package's `repository` field at its directory in this repo.
- Updated dependencies [8968d01]
  - @knocklabs/client@0.23.1
  - @knocklabs/react-core@0.17.1
  - @knocklabs/react-native@0.13.1

## 0.10.0

### Minor Changes

- f1f215a: Make request to `POST /v1/sockets/connect` before connecting WebSocket

  The Knock API client now makes a request to the `POST /v1/sockets/connect` endpoint of the Knock API before establishing a WebSocket connection. This applies to both feeds and guides, which rely on WebSockets for real-time messages.

### Patch Changes

- 609269a: Patch the ajv 6.12.6 copy flagged by Vanta. `ajv@~6.12.6` and `ajv@^6.12.4` now resolve to 6.15.0.
- Updated dependencies [da1b51e]
- Updated dependencies [f1f215a]
- Updated dependencies [609269a]
  - @knocklabs/client@0.23.0
  - @knocklabs/react-core@0.17.0
  - @knocklabs/react-native@0.13.0

## 0.9.0

### Minor Changes

- 1c4a422: Move the `react-native-svg` dependency to `~15.16.0`, the version Expo SDK 58 ships. The `react-native` and `expo` peer ranges are unchanged. Apps on an older Expo SDK that also depend on `react-native-svg` can end up with two copies of it, so align `react-native-svg` to `~15.16.0` or upgrade to Expo SDK 58 alongside this release.

### Patch Changes

- 5159df1: Patch build dependencies flagged by Vanta. `ajv@~8.12.0` now resolves to 8.20.0 and `minimatch@~3.0.3` now resolves to 3.1.5.
- a33857b: Upgrade dependencies flagged by Vanta. Direct pins move Next.js to 15.5.28 and jsdom to 30.1.3.
- Updated dependencies [1c4a422]
- Updated dependencies [b429cf0]
- Updated dependencies [5159df1]
- Updated dependencies [a33857b]
  - @knocklabs/react-native@0.12.0
  - @knocklabs/client@0.22.3
  - @knocklabs/react-core@0.16.1

## 0.8.3

### Patch Changes

- Updated dependencies [1bbf12e]
- Updated dependencies [33f3365]
  - @knocklabs/react-core@0.16.0
  - @knocklabs/react-native@0.11.3

## 0.8.2

### Patch Changes

- Updated dependencies [e7f7a4f]
- Updated dependencies [696cbac]
- Updated dependencies [90a95d1]
  - @knocklabs/client@0.22.2
  - @knocklabs/react-core@0.15.2
  - @knocklabs/react-native@0.11.2

## 0.8.1

### Patch Changes

- Updated dependencies [9b5f244]
  - @knocklabs/client@0.22.1
  - @knocklabs/react-core@0.15.1
  - @knocklabs/react-native@0.11.1

## 0.8.0

### Minor Changes

- e52c4ef: chore(deps): bump react-native-get-random-values from 1.11.0 to 2.0.0

  v2 of the polyfill is new architecture only and requires React Native >= 0.81
  (Expo SDK >= 54). `@knocklabs/react-native` imports it for its side effects from
  `src/index.ts`, so that floor now applies to every consumer of the package, and
  to `@knocklabs/expo` by way of its dependency on `@knocklabs/react-native`.

  The `react-native` peer range on both packages has been narrowed from `*` to
  `>=0.81`, so installs on unsupported versions surface a peer warning instead of
  failing at runtime when the native module is missing. Expo SDK 54 is the release
  that ships React Native 0.81, so the `expo` peer stays at `*` and the
  `react-native` constraint covers both.

### Patch Changes

- Updated dependencies [e52c4ef]
- Updated dependencies [7e3ee26]
  - @knocklabs/react-native@0.11.0
  - @knocklabs/react-core@0.15.0

## 0.7.0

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

- e8567eb: Fix Expo push auto-registration not re-running when the signed-in user changes in place. The auto-register effect now depends on the authenticated `userId`, so switching users on the same `KnockProvider` (where `isAuthenticated` never flips) re-registers the device token against the new user's channel data.
- Updated dependencies [e8567eb]
- Updated dependencies [e8567eb]
- Updated dependencies [e8567eb]
  - @knocklabs/client@0.22.0
  - @knocklabs/react-core@0.14.0
  - @knocklabs/react-native@0.10.0

## 0.7.0-rc.1

### Patch Changes

- 6414414: Fix Expo push auto-registration not re-running when the signed-in user changes in place. The auto-register effect now depends on the authenticated `userId`, so switching users on the same `KnockProvider` (where `isAuthenticated` never flips) re-registers the device token against the new user's channel data.

## 0.7.0-rc.0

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
- Updated dependencies [d2f7948]
- Updated dependencies [d2f7948]
  - @knocklabs/client@0.22.0-rc.0
  - @knocklabs/react-core@0.14.0-rc.0
  - @knocklabs/react-native@0.10.0-rc.0

## 0.6.9

### Patch Changes

- Updated dependencies [3d7a041]
  - @knocklabs/client@0.21.15
  - @knocklabs/react-core@0.13.16
  - @knocklabs/react-native@0.9.9

## 0.6.8

### Patch Changes

- dd1b724: Expose `./package.json` in each package's `exports` map. This restores the ability for tooling (bundlers, test mockers such as Storybook/Vitest, and version checks) to resolve the package manifest, which the `exports` field otherwise blocks.
- Updated dependencies [dd1b724]
- Updated dependencies [70e7669]
- Updated dependencies [3dd0aa8]
- Updated dependencies [3dd0aa8]
- Updated dependencies [b6c9be4]
- Updated dependencies [b6c9be4]
  - @knocklabs/client@0.21.14
  - @knocklabs/react-core@0.13.15
  - @knocklabs/react-native@0.9.8

## 0.6.7

### Patch Changes

- Updated dependencies [e6ac8cc]
- Updated dependencies [454f947]
- Updated dependencies [abac967]
  - @knocklabs/react-core@0.13.14
  - @knocklabs/client@0.21.13
  - @knocklabs/react-native@0.9.7

## 0.6.6

### Patch Changes

- Updated dependencies [ffa7bd2]
  - @knocklabs/react-core@0.13.13
  - @knocklabs/client@0.21.12
  - @knocklabs/react-native@0.9.6

## 0.6.5

### Patch Changes

- Updated dependencies [a04781b]
  - @knocklabs/client@0.21.11
  - @knocklabs/react-core@0.13.12
  - @knocklabs/react-native@0.9.5

## 0.6.4

### Patch Changes

- Updated dependencies [ee35de2]
  - @knocklabs/react-core@0.13.11
  - @knocklabs/client@0.21.10
  - @knocklabs/react-native@0.9.4

## 0.6.3

### Patch Changes

- Updated dependencies [e4fe593]
  - @knocklabs/client@0.21.9
  - @knocklabs/react-core@0.13.10
  - @knocklabs/react-native@0.9.3

## 0.6.2

### Patch Changes

- Updated dependencies [4863fe5]
  - @knocklabs/react-core@0.13.9
  - @knocklabs/react-native@0.9.2

## 0.6.1

### Patch Changes

- Updated dependencies [af81cf2]
- Updated dependencies [31dffc1]
- Updated dependencies [2798bbb]
  - @knocklabs/client@0.21.8
  - @knocklabs/react-core@0.13.8
  - @knocklabs/react-native@0.9.1

## 0.6.0

### Minor Changes

- ecbfed1: chore: upgrade expo and react native packages to their latest version, ensure expo go builds on android get the proper warning about deprecated notification support from expo, ensure expo-example app works as expected.

### Patch Changes

- b932f46: Move `react-native-gesture-handler` from dependencies to peer dependencies so consumer apps do not install duplicate native module copies.
- Updated dependencies [b932f46]
- Updated dependencies [ecbfed1]
  - @knocklabs/react-native@0.9.0

## 0.5.7

### Patch Changes

- Updated dependencies [6d3c9e2]
  - @knocklabs/client@0.21.7
  - @knocklabs/react-core@0.13.7
  - @knocklabs/react-native@0.8.7

## 0.5.6

### Patch Changes

- Updated dependencies [afae7ce]
  - @knocklabs/client@0.21.6
  - @knocklabs/react-core@0.13.6
  - @knocklabs/react-native@0.8.6

## 0.5.5

### Patch Changes

- Updated dependencies [c5babb3]
  - @knocklabs/client@0.21.5
  - @knocklabs/react-core@0.13.5
  - @knocklabs/react-native@0.8.5

## 0.5.4

### Patch Changes

- Updated dependencies [c134f53]
  - @knocklabs/client@0.21.4
  - @knocklabs/react-core@0.13.4
  - @knocklabs/react-native@0.8.4

## 0.5.3

### Patch Changes

- Updated dependencies [1ed4f75]
  - @knocklabs/client@0.21.3
  - @knocklabs/react-core@0.13.3
  - @knocklabs/react-native@0.8.3

## 0.5.2

### Patch Changes

- Updated dependencies [cb7148b]
- Updated dependencies [04a8f16]
- Updated dependencies [b7b3708]
  - @knocklabs/client@0.21.2
  - @knocklabs/react-core@0.13.2
  - @knocklabs/react-native@0.8.2

## 0.5.1

### Patch Changes

- Updated dependencies [ddd7981]
- Updated dependencies [7f8bdfe]
  - @knocklabs/client@0.21.1
  - @knocklabs/react-core@0.13.1
  - @knocklabs/react-native@0.8.1

## 0.5.0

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
  - @knocklabs/react-core@0.13.0
  - @knocklabs/react-native@0.8.0

## 0.4.8

### Patch Changes

- Updated dependencies [1c486d3]
  - @knocklabs/client@0.20.4
  - @knocklabs/react-core@0.12.5
  - @knocklabs/react-native@0.7.7

## 0.4.7

### Patch Changes

- Updated dependencies [f9aca69]
  - @knocklabs/react-core@0.12.4
  - @knocklabs/react-native@0.7.6

## 0.4.6

### Patch Changes

- Updated dependencies [cf04e5f]
  - @knocklabs/client@0.20.3
  - @knocklabs/react-core@0.12.3
  - @knocklabs/react-native@0.7.5

## 0.4.5

### Patch Changes

- 73ff1e7: feat: rework the expo push provider to better support android

## 0.4.4

### Patch Changes

- Updated dependencies [09c11a3]
  - @knocklabs/client@0.20.2
  - @knocklabs/react-core@0.12.2
  - @knocklabs/react-native@0.7.4

## 0.4.3

### Patch Changes

- e154ed9: Fix Android push notification channel registration issue and add customization options. The `KnockExpoPushNotificationProvider` had a race condition where the push token was not being properly registered with Knock's channel data on Android (and potentially iOS). This was caused by checking the state value immediately after setting it, before React had a chance to update the state. Additionally, added proper Android notification channel setup using `setNotificationChannelAsync`, which is required for Android push notifications to work correctly. Apps can now customize the Android notification channel setup by providing a `setupAndroidNotificationChannel` prop.
- Updated dependencies [01d07af]
  - @knocklabs/client@0.20.1
  - @knocklabs/react-core@0.12.1
  - @knocklabs/react-native@0.7.3

## 0.4.2

### Patch Changes

- Updated dependencies [2d29ebf]
  - @knocklabs/react-core@0.12.0
  - @knocklabs/client@0.20.0
  - @knocklabs/react-native@0.7.2

## 0.4.1

### Patch Changes

- Updated dependencies [a56bf70]
  - @knocklabs/client@0.19.4
  - @knocklabs/react-core@0.11.4
  - @knocklabs/react-native@0.7.1

## 0.4.0

### Minor Changes

- bac8ced: Migrate push notifications from tokens array to devices array with locale and timezone

### Patch Changes

- Updated dependencies [571abb1]
- Updated dependencies [bac8ced]
- Updated dependencies [f4529cc]
- Updated dependencies [f278892]
- Updated dependencies [571abb1]
- Updated dependencies [571abb1]
  - @knocklabs/react-core@0.11.3
  - @knocklabs/react-native@0.7.0
  - @knocklabs/client@0.19.3

## 0.3.53

### Patch Changes

- Updated dependencies [1e538b9]
  - @knocklabs/client@0.19.2
  - @knocklabs/react-core@0.11.2
  - @knocklabs/react-native@0.6.50

## 0.3.52

### Patch Changes

- Updated dependencies [c4e67da]
  - @knocklabs/client@0.19.1
  - @knocklabs/react-core@0.11.1
  - @knocklabs/react-native@0.6.49

## 0.3.51

### Patch Changes

- Updated dependencies [be65601]
- Updated dependencies [4b888c4]
  - @knocklabs/react-core@0.11.0
  - @knocklabs/client@0.19.0
  - @knocklabs/react-native@0.6.48

## 0.3.50

### Patch Changes

- d48e3b6: fix: update KnockExpoPushNotificationProvider to use updated unsubscribe method

## 0.3.49

### Patch Changes

- Updated dependencies [56ab8c0]
  - @knocklabs/client@0.18.7
  - @knocklabs/react-core@0.10.7
  - @knocklabs/react-native@0.6.47

## 0.3.48

### Patch Changes

- Updated dependencies [49df373]
  - @knocklabs/client@0.18.6
  - @knocklabs/react-core@0.10.6
  - @knocklabs/react-native@0.6.46

## 0.3.47

### Patch Changes

- Updated dependencies [bf7677a]
- Updated dependencies [9eba682]
  - @knocklabs/client@0.18.5
  - @knocklabs/react-core@0.10.5
  - @knocklabs/react-native@0.6.45

## 0.3.46

### Patch Changes

- Updated dependencies [c64098e]
  - @knocklabs/client@0.18.4
  - @knocklabs/react-core@0.10.4
  - @knocklabs/react-native@0.6.44

## 0.3.45

### Patch Changes

- Updated dependencies [9f0d317]
  - @knocklabs/client@0.18.3
  - @knocklabs/react-core@0.10.3
  - @knocklabs/react-native@0.6.43

## 0.3.44

### Patch Changes

- Updated dependencies [1fc802b]
  - @knocklabs/client@0.18.2
  - @knocklabs/react-core@0.10.2
  - @knocklabs/react-native@0.6.42

## 0.3.43

### Patch Changes

- 02ba8e7: chore: update expo to ~53.0.22

## 0.3.42

### Patch Changes

- Updated dependencies [74366b3]
  - @knocklabs/react-core@0.10.1
  - @knocklabs/client@0.18.1
  - @knocklabs/react-native@0.6.41

## 0.3.41

### Patch Changes

- Updated dependencies [5fc0af9]
  - @knocklabs/react-core@0.10.0
  - @knocklabs/client@0.18.0
  - @knocklabs/react-native@0.6.40

## 0.3.40

### Patch Changes

- Updated dependencies [23b7057]
- Updated dependencies [1c24f68]
  - @knocklabs/client@0.17.2
  - @knocklabs/react-core@0.9.2
  - @knocklabs/react-native@0.6.39

## 0.3.39

### Patch Changes

- Updated dependencies [5b77f18]
  - @knocklabs/client@0.17.1
  - @knocklabs/react-core@0.9.1
  - @knocklabs/react-native@0.6.38

## 0.3.38

### Patch Changes

- Updated dependencies [c761e7c]
- Updated dependencies [3558784]
- Updated dependencies [b8b64e4]
  - @knocklabs/client@0.17.0
  - @knocklabs/react-core@0.9.0
  - @knocklabs/react-native@0.6.37

## 0.3.37

### Patch Changes

- Updated dependencies [dc84f25]
  - @knocklabs/client@0.16.5
  - @knocklabs/react-core@0.8.5
  - @knocklabs/react-native@0.6.36

## 0.3.36

### Patch Changes

- Updated dependencies [49f791b]
  - @knocklabs/client@0.16.4
  - @knocklabs/react-core@0.8.4
  - @knocklabs/react-native@0.6.35

## 0.3.35

### Patch Changes

- Updated dependencies [79204f0]
  - @knocklabs/react-core@0.8.3
  - @knocklabs/client@0.16.3
  - @knocklabs/react-native@0.6.34

## 0.3.34

### Patch Changes

- Updated dependencies [5a19d82]
  - @knocklabs/client@0.16.2
  - @knocklabs/react-core@0.8.2
  - @knocklabs/react-native@0.6.33

## 0.3.33

### Patch Changes

- Updated dependencies [35b5445]
- Updated dependencies [5d758d7]
- Updated dependencies [d2fd092]
  - @knocklabs/client@0.16.1
  - @knocklabs/react-core@0.8.1
  - @knocklabs/react-native@0.6.32

## 0.3.32

### Patch Changes

- Updated dependencies [48e9c77]
  - @knocklabs/react-core@0.8.0
  - @knocklabs/client@0.16.0
  - @knocklabs/react-native@0.6.31

## 0.3.31

### Patch Changes

- Updated dependencies [fb68ce1]
- Updated dependencies [d7e5371]
  - @knocklabs/client@0.15.2
  - @knocklabs/react-core@0.7.5
  - @knocklabs/react-native@0.6.30

## 0.3.30

### Patch Changes

- Updated dependencies [001690a]
  - @knocklabs/react-core@0.7.4
  - @knocklabs/react-native@0.6.29

## 0.3.29

### Patch Changes

- Updated dependencies [c3efcf9]
- Updated dependencies [befd7b9]
  - @knocklabs/react-core@0.7.3
  - @knocklabs/client@0.15.1
  - @knocklabs/react-native@0.6.28

## 0.3.28

### Patch Changes

- fdc6d82: chore(deps): bump the telegraph-packages group across 1 directory with 9 updates
- Updated dependencies [3703cf6]
- Updated dependencies [fdc6d82]
  - @knocklabs/react-core@0.7.2
  - @knocklabs/react-native@0.6.27

## 0.3.27

### Patch Changes

- Updated dependencies [aa16c97]
  - @knocklabs/react-core@0.7.1
  - @knocklabs/react-native@0.6.26

## 0.3.26

### Patch Changes

- Updated dependencies [d0b85b3]
  - @knocklabs/react-native@0.6.25

## 0.3.25

### Patch Changes

- f1b129c: updates KnockExpoPushNotificationProvider to ignore messages that do not come from knock

## 0.3.24

### Patch Changes

- Updated dependencies [2a0b3e2]
  - @knocklabs/react-core@0.7.0
  - @knocklabs/client@0.15.0
  - @knocklabs/react-native@0.6.24

## 0.3.23

### Patch Changes

- Updated dependencies [6539c97]
  - @knocklabs/client@0.14.11
  - @knocklabs/react-core@0.6.15
  - @knocklabs/react-native@0.6.23

## 0.3.22

### Patch Changes

- Updated dependencies [e05ad61]
- Updated dependencies [e05ad61]
- Updated dependencies [e05ad61]
  - @knocklabs/react-core@0.6.14
  - @knocklabs/client@0.14.10
  - @knocklabs/react-native@0.6.22

## 0.3.22-canary.2

### Patch Changes

- Updated dependencies [e69da7b]
  - @knocklabs/react-core@0.6.14-canary.2
  - @knocklabs/client@0.14.10-canary.2
  - @knocklabs/react-native@0.6.22-canary.2

## 0.3.22-canary.1

### Patch Changes

- Updated dependencies [c76b2d9]
  - @knocklabs/react-core@0.6.14-canary.1
  - @knocklabs/client@0.14.10-canary.1
  - @knocklabs/react-native@0.6.22-canary.1

## 0.3.22-canary.0

### Patch Changes

- Updated dependencies [86a72cc]
  - @knocklabs/react-core@0.6.14-canary.0
  - @knocklabs/client@0.14.10-canary.0
  - @knocklabs/react-native@0.6.22-canary.0

## 0.3.21

### Patch Changes

- Updated dependencies [bea5604]
  - @knocklabs/react-core@0.6.13
  - @knocklabs/react-native@0.6.21

## 0.3.20

### Patch Changes

- b317a4e: bump @types/react-native-htmlview from 0.16.5 to 0.16.6
- Updated dependencies [b317a4e]
  - @knocklabs/react-native@0.6.20

## 0.3.19

### Patch Changes

- Updated dependencies [4e73f12]
  - @knocklabs/client@0.14.9
  - @knocklabs/react-core@0.6.12
  - @knocklabs/react-native@0.6.19

## 0.3.18

### Patch Changes

- Updated dependencies [dbbbaf7]
  - @knocklabs/react-core@0.6.11
  - @knocklabs/react-native@0.6.18

## 0.3.17

### Patch Changes

- Updated dependencies [337bade]
  - @knocklabs/react-core@0.6.10
  - @knocklabs/react-native@0.6.17

## 0.3.16

### Patch Changes

- e367c6f: Fix `ReferenceError` raised on feed initialization

  @knocklabs/react-native@0.6.13 and @knocklabs/expo@0.3.13 contained a bug in which the error
  `ReferenceError: Property 'crypto' doesn't exist` would occur when initializing a feed via any of
  the following methods:

  - The `KnockFeedProvider` context provider
  - The `useNotifications` hook
  - A call to `knock.feeds.initialize()`

  This has been fixed by adding
  [react-native-get-random-values](https://github.com/LinusU/react-native-get-random-values) as a
  dependency of our React Native and Expo SDKs.

- Updated dependencies [e367c6f]
  - @knocklabs/react-native@0.6.16

## 0.3.15

### Patch Changes

- Updated dependencies [329ee05]
  - @knocklabs/react-core@0.6.9
  - @knocklabs/client@0.14.8
  - @knocklabs/react-native@0.6.15

## 0.3.14

### Patch Changes

- Updated dependencies [efd1005]
  - @knocklabs/client@0.14.7
  - @knocklabs/react-core@0.6.8
  - @knocklabs/react-native@0.6.14

## 0.3.13

### Patch Changes

- Updated dependencies [a5c615e]
  - @knocklabs/client@0.14.6
  - @knocklabs/react-core@0.6.7
  - @knocklabs/react-native@0.6.13

## 0.3.12

### Patch Changes

- Updated dependencies [8f00623]
  - @knocklabs/client@0.14.5
  - @knocklabs/react-core@0.6.6
  - @knocklabs/react-native@0.6.12

## 0.3.11

### Patch Changes

- Updated dependencies [e800896]
  - @knocklabs/react-core@0.6.5
  - @knocklabs/client@0.14.4
  - @knocklabs/react-native@0.6.11

## 0.3.10

### Patch Changes

- Updated dependencies [96d70bc]
  - @knocklabs/react-core@0.6.4
  - @knocklabs/react-native@0.6.10

## 0.3.9

### Patch Changes

- 1fb7094: Allow styling stroke width of the bell icon
- Updated dependencies [1fb7094]
  - @knocklabs/react-native@0.6.9

## 0.3.8

### Patch Changes

- 43f9724: Allow styling bell icon and badge using `styleOverride` prop of `<NotificationIconButton>`
- Updated dependencies [43f9724]
  - @knocklabs/react-native@0.6.8

## 0.3.7

### Patch Changes

- Updated dependencies [c97a1d9]
  - @knocklabs/react-core@0.6.3
  - @knocklabs/client@0.14.3
  - @knocklabs/react-native@0.6.7

## 0.3.6

### Patch Changes

- Updated dependencies [b80a656]
  - @knocklabs/react-native@0.6.6

## 0.3.5

### Patch Changes

- Updated dependencies [00439a2]
  - @knocklabs/client@0.14.2
  - @knocklabs/react-core@0.6.2
  - @knocklabs/react-native@0.6.5

## 0.3.4

### Patch Changes

- Updated dependencies [4c41841]
  - @knocklabs/client@0.14.1
  - @knocklabs/react-core@0.6.1
  - @knocklabs/react-native@0.6.4

## 0.3.3

### Patch Changes

- Updated dependencies [711948c]
  - @knocklabs/react-core@0.6.0
  - @knocklabs/client@0.14.0
  - @knocklabs/react-native@0.6.3

## 0.3.2

### Patch Changes

- Updated dependencies [187abc1]
  - @knocklabs/client@0.13.1
  - @knocklabs/react-core@0.5.2
  - @knocklabs/react-native@0.6.2

## 0.3.1

### Patch Changes

- Updated dependencies [4cd1b1e]
  - @knocklabs/client@0.13.0
  - @knocklabs/react-core@0.5.1
  - @knocklabs/react-native@0.6.1

## 0.3.0

### Minor Changes

- 8ba5dcb: [JS] Support React 19 in React SDKs

### Patch Changes

- Updated dependencies [8ba5dcb]
  - @knocklabs/client@0.12.0
  - @knocklabs/react-core@0.5.0
  - @knocklabs/react-native@0.6.0

## 0.2.12

### Patch Changes

- Updated dependencies [226e319]
  - @knocklabs/react-core@0.4.2
  - @knocklabs/react-native@0.5.12

## 0.2.11

### Patch Changes

- Updated dependencies [1b86a0c]
  - @knocklabs/react-core@0.4.1
  - @knocklabs/react-native@0.5.11

## 0.2.10

### Patch Changes

- Updated dependencies [7904b65]
  - @knocklabs/react-core@0.4.0
  - @knocklabs/react-native@0.5.10

## 0.2.9

### Patch Changes

- Updated dependencies [8ea25f4]
  - @knocklabs/client@0.11.4
  - @knocklabs/react-core@0.3.4
  - @knocklabs/react-native@0.5.9

## 0.2.8

### Patch Changes

- Updated dependencies [12bc993]
- Updated dependencies [4f76cd6]
  - @knocklabs/react-core@0.3.3
  - @knocklabs/client@0.11.3
  - @knocklabs/react-native@0.5.8

## 0.2.7

### Patch Changes

- Updated dependencies [85418a0]
- Updated dependencies [2161d3f]
- Updated dependencies [8cc9338]
- Updated dependencies [da84a75]
- Updated dependencies [2161d3f]
- Updated dependencies [2161d3f]
- Updated dependencies [1ba1393]
- Updated dependencies [b4b5c02]
  - @knocklabs/react-core@0.3.2
  - @knocklabs/client@0.11.2
  - @knocklabs/react-native@0.5.7

## 0.2.6

### Patch Changes

- Updated dependencies [b9f6712]
  - @knocklabs/react-core@0.3.1
  - @knocklabs/client@0.11.1
  - @knocklabs/react-native@0.5.6

## 0.2.5

### Patch Changes

- Updated dependencies [013ad8d]
  - @knocklabs/react-core@0.3.0
  - @knocklabs/client@0.11.0
  - @knocklabs/react-native@0.5.5

## 0.2.4

### Patch Changes

- Updated dependencies [26db496]
- Updated dependencies [988aaf9]
  - @knocklabs/client@0.10.17
  - @knocklabs/react-core@0.2.29
  - @knocklabs/react-native@0.5.4

## 0.2.3

### Patch Changes

- Updated dependencies [bc99374]
  - @knocklabs/client@0.10.16
  - @knocklabs/react-core@0.2.28
  - @knocklabs/react-native@0.5.3

## 0.2.2

### Patch Changes

- Updated dependencies [26166e3]
  - @knocklabs/client@0.10.15
  - @knocklabs/react-core@0.2.27
  - @knocklabs/react-native@0.5.2

## 0.2.1

### Patch Changes

- Updated dependencies [7510909]
  - @knocklabs/client@0.10.14
  - @knocklabs/react-core@0.2.26
  - @knocklabs/react-native@0.5.1

## 0.2.0

### Minor Changes

- 4ac1e67: Add KnockPushNotificationProvider

### Patch Changes

- Updated dependencies [4ac1e67]
  - @knocklabs/react-native@0.5.0

## 0.1.0

### Minor Changes

- a82e897: Move KnockExpoPushNotificationProvider to @knocklabs/expo

### Patch Changes

- Updated dependencies [a82e897]
  - @knocklabs/react-native@0.4.0
