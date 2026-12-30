---
"@knocklabs/client": patch
---

Stop automatically retrying feed subscriptions rejected with `explicit_grants_error`. Replacing a feed channel now cancels its pending retries, and changing subscriptions or credentials allows a fresh join.
