---
"@knocklabs/client": patch
"@knocklabs/expo": patch
"@knocklabs/react": patch
"@knocklabs/react-core": patch
"@knocklabs/react-native": patch
---

Resolve `node-forge@^1.4.0` to 1.4.5. `@expo/cli` and `@expo/code-signing-certificates` request that range, and 1.4.3 is the copy Vanta reports for GHSA-hvfg-x766-5wj9 and related advisories. Resolve `rimraf@^3.0.2` and `rimraf@^6.1.4` to 6.1.5, and `glob@^15.0.3` to 15.0.5. 14.0.8 is the glob copy Vanta reports for GHSA-ph72-6qx5-m2gq, and rimraf 6.1.5 requests the `^15.0.3` range.
