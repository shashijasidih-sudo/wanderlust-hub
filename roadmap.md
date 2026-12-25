# Admin booking classification and pickup display
- [x] Correct admin-only type classification and hotel/pickup display; action handlers and backend unchanged. Automated build OK; 16 display, 16 cancellation and 5 payment-ID tests pass; 6/7 refund-ledger tests pass with a pre-existing refund_status/refund_state mismatch left untouched under the refund-workflow safeguard. Desktop/mobile isolated modal checks pass; live production booking verification remains unavailable without a production admin session.
- [x] Keep the classification fix admin-only: customer Booking Details keeps its existing title-based grouping, confirmed by the user.
- [x] Close the refund-ledger mismatch: the fully-refunded guard now reads bookings.refund_status (the approved migration's column) as well as refund_state, so a fully refunded booking offers no Refund button. Strictly narrowing — it only blocks, never enables. 99 tests pass.

# Nested transfer detail URLs

## Transfer URL nesting (all cities)
- [x] Nest all 53 transfer detail pages under their own transfers listing (e.g. /thailand/bangkok-airport-transfers/don-mueang-airport-to-bangkok-hotel-transfer/): routes, listing cards, canonicals, related links, blogs, prerender head tags and in-app aliases updated; old flat URLs 301 to the nested URL in .htaccess, _redirects and a <Navigate replace> route. Sitemap holds 424 canonical URLs with zero old transfer URLs; 6 new nesting tests plus 90 total tests pass and automated build OK. Bangkok/Singapore/Dubai card clicks, six cross-city old-URL redirects and the nested canonical verified in the browser. Hourly car-hire routes pinned by url-audit stay unchanged. Chiang Mai transfer cards still point at the legacy things-to-do redirect because no Chiang Mai transfer detail page exists.

# Approved URL audit fixes

## Admin full-size modal and individual cancellation
- [x] Enlarge the admin View Booking window to 94% desktop / 96% mobile dimensions, retain all information and separate payment section; automated build OK and all 60 tests pass. Desktop/mobile sample checks verify five sections, internal scrolling, no horizontal overflow and accessible close control. Live authenticated production display remains unverified.
- [x] Implement approved individual admin cancellation using the user-supplied production SELECT/UPDATE policies and grants; targeted writes and all-item parent cancellation verified by 12 new regression tests (72 total pass), automated build OK, desktop/mobile sample modal controls checked. Refund, status-update and historical cancellation handlers are byte-identical. Live production writes remain untested; no backend changes or deployment. Separate frontend requests cannot guarantee atomicity against simultaneous cross-client status changes.
- [ ] Compare deployed production send-confirmation with local source and present exact item-email change for separate approval; blocked on production source export, unavailable through the excluded Cloud connection. Do not edit/deploy the function or send misleading whole-booking cancellation emails for individual items.

## Admin combined booking display
- [x] Show associated saved item names in the admin list and separate activity/transfer details in a dedicated admin View modal; preserve all action handlers and customer UI. All 60 tests pass, cancellation 4/4, automated build OK; desktop/mobile sample-record checks pass. Live production admin data and effective item-read permissions remain unverified because no production admin session is available; no backend changes or deployment.

## Production booking investigation (no deployment approved)
- [x] Prepare coordinated v6/v6.1 repository implementation: unchanged review-only atomic SQL, authenticated/fingerprinted create-order and signature/API-verified RPC-only save-booking, active cart/Quick Pay contract, 48 frontend and 29 offline backend tests passing; report in docs/booking-fix/implementation-review.md. No SQL, deployment, publication, credential changes or payments.
- [x] Prepare v6.1 clarification report only: production comparison checklist, pricing/authentication limits, rerun Deno checks and 25 mocked tests, successful temporary-copy frontend type-check, SQL dependency and payment-pause sequence; no production access or deployment.
- [x] Prepare SQL Pack v6 and review-only source ZIP with authenticated order ownership, exact checkout pricing reconciliation, proposed browser log removal, 25 passing isolated tests and coordinated rollback; application and production unchanged. Live deployed create-order/frontend comparison and authenticated end-to-end checks remain blocked by unavailable production read access and implementation approval.
- [x] Inspect local booking, payment verification and confirmation code; prepare a SQL correction and verification proposal without changing application code or either database.
- [x] Inspect the supplied production column schema, complete create_booking_with_items definition and deployed save-booking source; revise the minimum correction and paid-booking reconciliation proposal.
- [ ] Complete production evidence review and effective-permission verification: user reports the nine prior inspection results were supplied; their complete outputs are not available in the current evidence set, so reuse the existing results without requesting a repeat. Fresh deployed exports and authorised live production access remain unavailable.
- [ ] Apply and verify an approved correction: blocked pending production inspection and explicit implementation approval; no deployment or publishing authorised.

## Direct activity booking
- [x] Activity Book Now adds selected dates, guests, options and add-ons to the cart and opens Customer Information without a second form; seven regression tests pass and the guest preview flow preserves the ₹9,000 two-adult booking through reload.

## International holiday packages guide
- [x] Add the supplied Word article under Bangkok Destination Guides with the attached thumbnail, exact SEO metadata and contextual travel links; verified document completeness, discovery thumbnail, article image, metadata, canonical, sitemap and transfer CTA in preview. Publication remains pending.

## Dubai activities booking guide
- [x] Add the supplied document as a Dubai destination guide with exact SEO details, relevant imagery and booking links; verified document completeness, guide discovery, metadata, sitemap, booking CTA and mobile layout in preview.

## Airport transfers article
- [x] Add the supplied article unchanged, both images, exact metadata, Thailand guide links and sitemap entry; verify the preview.
- [x] Move the article to the requested Thailand destination-guide URL, retain its old redirect, add five contextual transfer booking links and verify in preview.

- [x] Add self-referencing canonicals to eight destination listings; verified rendered production tags.
- [x] Restore intended blog and Japan destinations without deleting content; production blog 200 and Japan direct 301 to its existing guides.
- [x] Flatten existing redirects and correct affected links and breadcrumbs; 370 production permanent redirects match final targets.
- [x] Deduplicate sitemap and consolidate the preferred business course URL; 430 unique production URLs, no generation-time lastmod.
- [x] Check production page HTTP status, rendered canonicals, crawl directives, homepage and signed-out booking selection; seven safeguard tests pass.
- [x] Leave issue 7, pricing, checkout, payments, and booking backend unchanged.
- [ ] Verify authenticated checkout and payment completion: production booking requires sign-in; no usable production session available and no charge attempted.
- [ ] Verify initial-HTML canonical enhancement after the next production deployment: rendered canonicals pass, but current live initial HTML does not yet contain the added prerender tags.
## Blog to destination-guide migration
- [x] Phase A: 20 guides served at their destination-guide addresses, /destination-guides/ directory (incl. Netherlands), hub breadcrumbs; old /blog/ addresses untouched.
- [x] Phase B (approved 16 Dec 2026): 23 old /blog/ addresses 301 in one hop, internal links and hub cards retargeted, moved guides listed on their hubs, /blog/ out of the sitemap (424 URLs), blog listing page removed; local Apache, browser and 124 tests pass.
- [x] Blog migration already live; prior live audit confirmed its redirects.

## Internal-link clean-up (76 dead addresses)
- [x] Prepared and tested (17 Dec 2026): 44 addresses repointed with one-hop 301s, 5 related-only links repointed without redirects, links to 12 unpublished Phuket drafts and 11 addresses with no replacement removed, Netherlands retired (410), Chiang Mai Book Now buttons removed, unknown addresses answer a real 404.
- [x] Apply the approved cleanup to the project (25 Dec 2026).
- [ ] Verify live LiteSpeed 301/404/410 and protected app screens after the saved commit reaches Hostinger; external release happens after this turn.

## New-user registration notification
- [ ] Install the approved v2 package in the actual production project: waits on owner-supplied read-only precheck results, production deployment access and the shared secret configured privately. Do not install in the separate connected Lovable Cloud project.
- [ ] Verify new confirmed email and Google accounts notify support exactly once; waits on production installation and real inbox checks.
