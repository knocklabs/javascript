---
"@knocklabs/client": patch
"@knocklabs/eslint-config": patch
"@knocklabs/expo": patch
"@knocklabs/react": patch
"@knocklabs/react-core": patch
"@knocklabs/react-native": patch
"@knocklabs/types": patch
---

Resolve semver to the CVE-2026-137201 patches: 7.8.6, 6.3.2, and 5.7.3. `sharp@0.35.5` requests `semver@^7.8.5`, and 7.8.5 is the copy Vanta reports. Upgrade Next.js from 15.5.29 to 15.5.31, the December 2026 maintenance security release, in the example apps and the `@knocklabs/react` devDependency. 15.5.31 fixes GHSA-4f2j-f7g9-g3gf, GHSA-rq6j-fh97-5944, GHSA-88fg-wmqf-r2vf, GHSA-8887-pcm3-cj28, GHSA-7v27-pfr2-q832, GHSA-v7pf-f7p7-pj9g, GHSA-v3w4-h9c5-whmh, and GHSA-ccxq-p9j9-rxm5.
