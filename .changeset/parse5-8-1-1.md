---
"@knocklabs/expo": patch
"@knocklabs/react": patch
"@knocklabs/react-core": patch
"@knocklabs/react-native": patch
---

Resolve `parse5@^8.0.1` to 8.1.1. `jsdom@30.1.3` requests that range, and 8.0.1 is the copy Vanta reports for CVE-2026-133245. 8.1.1 uses `entities@^9.0.0`.
