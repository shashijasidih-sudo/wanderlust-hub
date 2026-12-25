# Project Architecture Rules

- Keep the admin combined-booking modal separate from the shared customer modal, join item data by booking_id, and isolate authenticated item cancellation in its own helper; this preserves customer and legacy handlers while verifying targeted writes and all-item parent cancellation. Do not call whole-booking email notifications for individual admin cancellation before approved item-email support is deployed.
- Admin display classification uses saved product_type, never title words; pickup fields prefer item data and use parent fallback only for a single associated item or legacy record to avoid cross-item hotel attribution.
- Admin product-name links resolve saved cart page paths through existing redirects or catalog ID routes; unknown IDs remain plain text to avoid invented product URLs.

- Share the Dubai booking guide's uploaded image URL across article and discovery cards, resolving it against its verified Lovable asset-serving origin because the external custom-domain host returns HTML for relative asset paths.
- Share the international holiday planning guide's uploaded thumbnail through one image resolver across its article and Bangkok listing, using the verified asset-serving origin to avoid blank custom-domain images.

- Catch lazy-module failures at the app and homepage deferred-section boundaries; reload stale documents at most once per minute per tab and offer manual retry afterward so missing deployment chunks never blank the whole page or create reload loops.

- Keep the homepage root empty before React mounts; preload its LCP image without injecting an image-first static shell to prevent a mismatched loading flash.
- Keep non-article prerendered roots empty and loading placeholders invisible while reserving their layout space, so temporary skeletons never flash before the real interface.
- Use SafeImage for activity and curriculum cards inside fixed-size or aspect-ratio frames; decode lazy images before revealing them and reset loading state when their source changes to prevent image flashes.
- Keep each course as a dedicated page with its own curriculum content so distinct courses remain independently maintainable.
- Dubai activity listing and quick-book prices must read from toursData so cards and booking calculators stay synchronized.
- Prerender every indexable sitemap page with its own data-rh canonical (https://yellodae.com, trailing slash), title and description from src/data/seoFallbackMeta.json (wins, also used for per-path overrides of shared components), blog props or scripts/seo-meta.json; private account pages stay out of the sitemap and get only a static noindex, so crawlers get per-page head tags and Helmet replaces rather than duplicates them; CanonicalUrl renders through Helmet for the same reason.
- Normalize sitemap paths before deduplicating, exclude redirect aliases, and omit lastmod unless backed by page-specific content timestamps to avoid duplicate URLs and artificial freshness.
- Keep the blog root as a guide-directory page and redirect the Japan root to its existing destination-guide hub, so nested static output never masks useful content with directory access errors.
- Use optional exact article metadata overrides for supplied SEO titles and descriptions, preserving existing articles' defaults without truncating requested metadata.
- Treat a tour's child rate as optional in the booking calculator and keep price formatting tolerant of missing amounts, so a tour record without a child price never blanks the widget with a crash.
- Activity calculator Book Now must await the existing cart insertion before navigating to Customer Information, preserving selections without a second booking modal; share insertion with Add to Cart so both actions retain identical booking details.
- Keep checkout pricing/fingerprint helpers byte-identical in browser and Edge Function bundles; item prices are extended line totals, so aggregate rounding must not multiply quantity or guests again.
- Active payment callers use the existing production auth client, retain per-checkout snapshots and send session, reference and signature to RPC-only booking saving; this binds each callback to its originating checkout without a guest bypass.
- Keep unexecuted booking SQL review scripts outside automatic migrations; deploying requires separately approved SQL, compatible frontend/functions and verified service-role-only RPC privileges.
- Refunds are owner-only and manual in Razorpay: the Admin Panel shows no refund actions and refund-payment always returns 403, so admins cannot initiate refunds via UI or API.
- Write every .htaccess redirect target as the absolute canonical URL of a live sitemap page and keep path clean-up rules (index.html, repeated slashes, uppercase) strictly reducing and scoped away from files, assets and booking references, so old addresses resolve in one hop and can never loop.
- Keep the 20 moved guides' old and new addresses, titles and hub in src/data/migratedGuides.ts and build the /destination-guides/ directory from the hub data lists, skipping retired or non-guide links, so breadcrumbs, the directory and later redirects share one map and never list a dead page.
- No page is served under /blog/: every old /blog/ address is a Navigate route plus a one-hop .htaccess 301 to its destination-guide page, and internal links use the destination-guide address, so the old and new addresses never compete as duplicates.
- The server answers 200 only for a prerendered page file or an app screen on the .htaccess allow-list; any other address gets a real 404 with the prerendered 404.html shell (410 for retired destinations), so a new non-prerendered route must be added to that allow-list and a dead address is redirected only when an equivalent live page exists.
