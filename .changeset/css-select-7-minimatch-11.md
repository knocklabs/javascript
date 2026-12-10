---
"@knocklabs/client": patch
"@knocklabs/eslint-config": patch
"@knocklabs/expo": patch
"@knocklabs/react": patch
"@knocklabs/react-core": patch
"@knocklabs/react-native": patch
"@knocklabs/types": patch
---

Resolve `css-select@^5.1.0` to 7.0.0. `react-native-svg@15.16.1` requests that range, and it pulled the copies Vanta reports: `domutils@3.2.2`, `dom-serializer@2.0.0`, and `css-what@6.1.0`. css-select 7.0.0 uses `domutils@4.1.2`, `dom-serializer@3.2.0`, and `css-what@8.1.0`. Resolve `minimatch@^10.2.6` to 11.0.10. `@expo/fingerprint` requests that range, and 10.2.6 is the copy Vanta reports for CVE-2026-140006. The patched minimatch is the same 11.0.10 already used for the `^9` and `^11` ranges.
