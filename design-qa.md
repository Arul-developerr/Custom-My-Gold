# Home redesign visual QA

## Reference

- Source: user-provided CUSTOM MY GOLD Home reference image (853 x 1852 px).
- Implemented page: `/home`.
- Target layout: mobile-first, existing app shell capped at 480 CSS px.

## Latest reference revision

- Reference: `E:/a051ad41-d6b6-416e-a89f-29db9da2f3c9.png`.
- Home now scales typography and spacing against its 480 px app container using container units, so desktop viewport breakpoints no longer enlarge narrow Home cards.
- Added hero editorial badge and pagination decoration, aligned the four-world captions to the latest reference, and rebuilt the portfolio with account balance, valuation, illustrative trend, and monthly performance in a single row.
- Existing generated/local photography is reused; artwork and the existing company emblem differ from the supplied screenshot. The official tagline is retained.
- Build passes; lint exits successfully with five existing unrelated warnings.
- Latest browser screenshot verification is blocked because the browser tool fails to initialize with a missing local path, including after resetting its session. Visual fidelity is not signed off.

## Previous review status

- Static review completed against the reference hierarchy, brand palette, section content, image treatment, and five-item bottom navigation.
- Browser comparison is blocked by the existing authentication guard: opening `/home` redirects to `/welcome` and then `/signin` unless an account is verified.
- No account was created and no Terms of Service were accepted for this visual review. A Home screenshot and viewport-by-viewport comparison could not be captured.
- Production build passes. Lint exits successfully with five existing warnings in unrelated files.

## Implemented reference details

- Header, four-metal price strip, photo-led hero, four photographic world tiles, gold portfolio, personalized coin promotion, savings banner, and five fixed navigation items.
- Palette and typography use the existing brand CSS variables and Playfair Display / Inter setup.
- Hero, ring, and savings imagery are local optimized assets in `public/home/`.

## Known data and route limits

- Price strip and monthly return are static visual demo values; there is no live-price feed in this frontend.
- The current router has no separate Gift or Portfolio route. Gift opens the existing Buy flow, Craft/Personalize opens the personalized coin flow, and View Portfolio opens the existing Profile page.

## Required follow-up for full visual sign-off

- Open `/home` in a verified local demo session and compare full-page screenshots at 390 x 844 CSS px and one wider viewport. Check text wrapping, image focal points, safe-area spacing, and fixed bottom navigation clearance.
