# Desktop responsive layer

## Boundaries

The approved mobile UI remains the base. `src/styles/desktop.css` contains only desktop screen rules starting at 1024px and a print rule for the new header. Existing phone and tablet styles, assets, content, component order, pricing, validation and motion presets are unchanged.

`DesktopNavigation` subscribes to the 1024px media query and renders nothing below it. It lives outside the animated route frames, so its position remains stable during navigation. Home, Invest, Craft and Gift use the existing routes and motion navigation. Search, notifications and profile reuse `MobileHeader`; its optional search ID prevents collisions with hidden page headers. The mobile header keeps its original default ID.

The desktop content boundary is 1280px. The original bottom navigation is hidden only on desktop. Authentication forms retain their original layout.

## Presentation

- Home: hero and portfolio beside one another, four discovery cards, then two editorial promotions.
- Invest: metal information and an expanded illustrative chart beside the existing calculator.
- Craft: occasion row, larger preview beside editing controls, then purity/weight beside the price summary.
- Preview/cart: coin information beside estimate and checkout actions.
- Profile: full-width portfolio and action row, holdings/activity and stories/orders in columns, account navigation below. Previously removed performance/savings sections remain absent.
- Account lists: wider rows with amounts aligned right. The existing filtering and sorting remain shared.
- Checkout: order information and total on the left; payment method and action on the right. The receipt stays narrow enough to read.

No new investment products, addresses, pricing rules, payment integrations or duplicate business logic were added.

## Verification

Chromium checks use an isolated Playwright CLI session, not the user's browser data.

- Compared Home, Invest, Craft, Profile, empty checkout and empty cart against captured baselines at 360, 375, 390 and 414px: 24 combinations, no differences in visible node geometry, fonts, spacing, colors, border radii, aspect ratios, image paths or navigation. The existing clock greeting changed from morning to afternoon during the session; only that time-dependent text is normalized for comparison.
- Checked the same six pages at 768, 1024, 1280, 1366, 1440, 1536 and 1920px: no horizontal overflow, missing images or runtime errors. Tablet retains its prior presentation.
- Checked populated checkout columns at all six desktop widths.
- Checked 14 secondary routes at 1024 and 1920px, including portfolio, transactions, orders, addresses, settings, savings, prices, cart and help.
- Exercised gold/silver switching, amount/weight calculations, demo purchase/payment/receipt, search, notifications, Gift route state, engraving, preview, cart and personalized checkout.
- Checked keyboard focus, Enter navigation, sticky header position, header persistence during normal motion, and scroll reset on primary navigation.
- Existing verification scripts: 201 Craft, 399 dashboard, 48 motion, 87 payment and 58 receipt checks passed (793 total).
- `npm run build` passed. `npm run lint` passed with the existing AppContext fast-refresh and OTP hook-dependency warnings.

Browser viewport checks do not establish physical-device or cross-browser performance. Full-page PNGs contain existing animated/image paint differences, so mobile equality above refers to the recorded layout and computed-style comparisons, not a claim of identical raw screenshot pixels.

QA scripts and screenshots are in `output/playwright/`. Main scripts: `capture-mobile-lock.js`, `compare-mobile-lock.js`, `check-desktop-layout.js`, `check-desktop-flows.js`, and `check-desktop-secondary.js`. Baselines are captured before implementation; do not overwrite them before comparing.
