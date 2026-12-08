---
"@knocklabs/client": patch
"@knocklabs/eslint-config": patch
"@knocklabs/expo": patch
"@knocklabs/react": patch
"@knocklabs/react-core": patch
"@knocklabs/react-native": patch
"@knocklabs/types": patch
---

Resolve `js-yaml@^4` to 4.3.3 and `js-yaml@^3` to 3.15.3. eslint and changesets request those ranges, and 4.3.2 is the copy Vanta reports for GHSA-2xrw-5p2q-h55j. Resolve `glob@^14.0.3` to 14.0.8. `rimraf@6.1.4` requests that range, and 14.0.6 is the copy Vanta reports for GHSA-hp5p-9wvv-f553. The new glob still uses minimatch 11.0.10.
