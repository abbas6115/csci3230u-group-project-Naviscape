# CSCI3230U Group Project - Naviscape

Naviscape is an online interactive web app about incorporating navigation planning and collaboration into one service.

To get started, view our [Project Proposal](PROPOSAL.md).

Check out our prototype source code in `src/`.

### Team Members
Abbas Syed - Technical Manager

Hasan Nawaz - Data Manager

Ethan Jallim - Frontend Developer

Shan Jeofry - Backend Developer


### MILESTONE 4 - Independent Activity

### Search Result Caching (`searchPlaces`) — [Hasan Nawaz]

**INTRODUCTION**:
For Milestone 4, I worked on client-side search caching for Naviscape's location lookup flow (`naviscape/src/locations.js`).To reduce API costs, and make the searching aspect more efficient, I researched online, and found out about TTL caching.

**DESCRIPTION AND IMPLEMENTATION**:
I implemented an in-memory time-to-live(TTL) cache for `searchPlaces` using a JavaScript Map. With this any repeated searches made within the cache window can be served directly from memory.

- **5-Minute TTL with Lazy Expiration:** Any Cached entries will remain valid for 5 minutes, and are checked for expiration when read, this allowed the implementation to stay lightweight without extra background timers or redundant helper functions.
- **Query Normalization:** Search strings are normalized (trimming extra whitespace and standardizing casing) so when inputs that are essentially the same: like `"  Cafe "` and `"cafe"` they will resolve to the same cache key.
- **Cancellation Handling (`AbortController`):** Integrated `AbortController` support so requests can be cancelled cleanly if a search is cut short or replaced, keeping aborted requests from leaving bad or stale results behind.

[![Watch the video](https://youtu.be/Cz_AhOp1KbU)](https://youtu.be/Cz_AhOp1KbU)

**SOURCES**
1. https://www.cloudflare.com/learning/cdn/glossary/time-to-live-ttl/
2. https://developer.mozilla.org/en-US/docs/Glossary/TTL