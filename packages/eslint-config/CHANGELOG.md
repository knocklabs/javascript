# Changelog

## 0.0.11

### Patch Changes

- ebcaa5c: Resolve `css-select@^5.1.0` to 7.0.0. `react-native-svg@15.16.1` requests that range, and it pulled the copies Vanta reports: `domutils@3.2.2`, `dom-serializer@2.0.0`, and `css-what@6.1.0`. css-select 7.0.0 uses `domutils@4.1.2`, `dom-serializer@3.2.0`, and `css-what@8.1.0`. Resolve `minimatch@^10.2.6` to 11.0.10. `@expo/fingerprint` requests that range, and 10.2.6 is the copy Vanta reports for CVE-2026-140006. The patched minimatch is the same 11.0.10 already used for the `^9` and `^11` ranges.
- 078cf3e: Resolve `js-yaml@^4` to 4.3.3 and `js-yaml@^3` to 3.15.3. eslint and changesets request those ranges, and 4.3.2 is the copy Vanta reports for GHSA-2xrw-5p2q-h55j. Resolve `glob@^14.0.3` to 14.0.8. `rimraf@6.1.4` requests that range, and 14.0.6 is the copy Vanta reports for GHSA-hp5p-9wvv-f553. The new glob still uses minimatch 11.0.10.
- 972a971: Resolve semver to the CVE-2026-137201 patches: 7.8.6, 6.3.2, and 5.7.3. `sharp@0.35.5` requests `semver@^7.8.5`, and 7.8.5 is the copy Vanta reports. Upgrade Next.js from 15.5.29 to 15.5.31, the December 2026 maintenance security release, in the example apps and the `@knocklabs/react` devDependency. 15.5.31 fixes GHSA-4f2j-f7g9-g3gf, GHSA-rq6j-fh97-5944, GHSA-88fg-wmqf-r2vf, GHSA-8887-pcm3-cj28, GHSA-7v27-pfr2-q832, GHSA-v7pf-f7p7-pj9g, GHSA-v3w4-h9c5-whmh, and GHSA-ccxq-p9j9-rxm5.

## 0.0.10

### Patch Changes

- dcb80b7: Patch the minimatch 9.0.9 copy flagged by Vanta. `minimatch@^9.0.0`, `^9.0.3`, and `^9.0.4` now resolve to 11.0.8, and `node-gyp@latest` now resolves to 13.1.0, which drops `glob@10`.

## 0.0.9

### Patch Changes

- 8968d01: Publish from GitHub Actions through npm trusted publishing (OIDC) with signed provenance, and point each package's `repository` field at its directory in this repo.

## 0.0.8

### Patch Changes

- 609269a: Patch the ajv 6.12.6 copy flagged by Vanta. `ajv@~6.12.6` and `ajv@^6.12.4` now resolve to 6.15.0.

## 0.0.7

### Patch Changes

- f62d7b9: chore(deps): bump eslint-config-turbo from 2.5.4 to 2.10.4

## 0.0.6

### Patch Changes

- 6c8c477: chore(deps): bump @typescript-eslint/eslint-plugin from 8.32.1 to 8.59.4 and @typescript-eslint/parser to ^8.59.4

## 0.0.5

### Patch Changes

- 5de6b57: chore(deps): bump eslint-config-turbo from 2.3.3 to 2.5.4

## 0.0.4

### Patch Changes

- a4d520c: chore: update generic types

## 0.0.3

### Patch Changes

- 092b8f5: fix: move eslint-config devDeps to deps so they're accessible when installed

## 0.0.2

### Patch Changes

- 7ff6081: chore: make config packages public

## 0.0.1

### Patch Changes

- bcdbc86: Initialize monorepo
