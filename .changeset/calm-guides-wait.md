---
"@knocklabs/client": patch
---

Fix guides coming back empty on a user's first visit. Guides are now fetched after the inline identify finishes, or after 3 seconds if it's slow.
