---
"@knocklabs/client": patch
"@knocklabs/react-native": patch
"@knocklabs/expo": patch
---

Fix `registerPushTokenToChannel` removing a user's other push devices when their channel data can't be read or saved. It now only treats a 404 as "no devices yet" and rejects on any other error, without changing the saved devices. Errors thrown by `knock.user` methods now include the response `status`.
