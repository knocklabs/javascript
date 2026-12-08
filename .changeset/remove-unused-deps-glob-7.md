---
"@knocklabs/client": patch
"@knocklabs/expo": patch
"@knocklabs/react-native": patch
---

Remove unused dependencies. `@knocklabs/client` no longer depends on `@babel/runtime` (the Vite build never imports it) and drops its unused Babel, `cross-env`, and `crypto` dev dependencies. `@knocklabs/react-native` and `@knocklabs/expo` drop `@types/react-native-htmlview`, which nothing imports and which pulled `react-native@0.79.2` into the lockfile. Together with resolving `rimraf@^3.0.2` to 6.1.4, this removes `glob@7.2.3` from the lockfile.
