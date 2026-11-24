# Security Specification — Betara Muhammad Enterprises

## 1. Data Invariants
1. **Admin Authority**: Only an authenticated user with a verified Google account matching `inuwa619@gmail.com` (`request.auth.token.email_verified == true`) may create, edit, publish, unpublish, or delete `blog_posts`, or read, list, update, or delete `newsletter_subscribers`.
2. **Draft Confidentiality**: Unpublished `blog_posts` (`published == false`) must never be readable or listable by public visitors or non-admin users.
3. **Newsletter PII Isolation**: Visitor emails and names in `newsletter_subscribers` must never be readable, listable, or enumerable by anyone other than the verified admin.
4. **Schema & Volumetric Integrity**: Every document write must strictly match the exact allowed keys, types, regex patterns, enums, and `maxLength` bounds declared in `firebase-blueprint.json`, with server-enforced `request.time` timestamps.

## 2. Adversarial "Dirty Dozen" Payloads
1. **Unauthenticated Blog Creation**: Anonymous client attempts `create` on `/blog_posts/post1` -> `PERMISSION_DENIED`.
2. **Non-Admin Blog Creation**: Signed-in user with `other@gmail.com` attempts `create` on `/blog_posts/post1` -> `PERMISSION_DENIED`.
3. **Unverified Admin Email Spoof**: Signed-in user with `email == 'inuwa619@gmail.com'` and `email_verified == false` attempts write -> `PERMISSION_DENIED`.
4. **Shadow Field Injection on Blog**: Admin sends extra `featuredRank: 1` key in `blog_posts` create/update -> `PERMISSION_DENIED`.
5. **Oversized Content Poisoning**: Admin sends `content` > 15,000 chars or `title` > 140 chars -> `PERMISSION_DENIED`.
6. **ID Poisoning**: Client attempts `create` on `/blog_posts/invalid id with spaces!` -> `PERMISSION_DENIED`.
7. **Draft Leak via Get/List**: Unauthenticated visitor queries `/blog_posts` without `where('published', '==', true)` or reads a draft doc -> `PERMISSION_DENIED`.
8. **Immutable Timestamp Tampering**: Admin attempts to forge `createdAt` on create or alter `createdAt` on update -> `PERMISSION_DENIED`.
9. **Newsletter PII Scraping**: Unauthenticated or non-admin user calls `get` or `list` on `/newsletter_subscribers` -> `PERMISSION_DENIED`.
10. **Newsletter Shadow Field / Oversized Payload**: Public visitor submits `{ email: 'a@b.com', source: 'footer', isAdmin: true, subscribedAt: request.time }` -> `PERMISSION_DENIED`.
11. **Invalid Email / Source Enum**: Public visitor submits `{ email: 'not-an-email', source: 'popup', subscribedAt: request.time }` -> `PERMISSION_DENIED`.
12. **Client-Forged Subscription Timestamp**: Public visitor submits `subscribedAt` set to a past client date instead of `serverTimestamp()` -> `PERMISSION_DENIED`.
