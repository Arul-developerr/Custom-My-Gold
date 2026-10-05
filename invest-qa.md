# Invest / Buy Gold implementation checks

Reference: user-supplied Buy Gold screenshot and premium UI brief.

## Implemented

- Existing `/buy` page refreshed; `/invest` redirects to `/buy`.
- Reused Home's header, static quote ticker, PageLayout, PriceChart, and shared five-item navigation.
- Quotes come from `HOME_METAL_QUOTES`; no extra market price source or dynamic simulation was introduced.
- Gold/Silver selection, amount/weight modes, quick selections, custom input, input validation, and payable/weight summaries.
- Native dialogs for unsupported investment options and silver checkout. SIP uses `/save`.
- Existing gold purchase callback and `/buy/success` routing preserved; checkout and order pages unchanged.
- Generated gold-bar hero optimized to a 164 KB JPEG; existing investment card imagery reused.

## Browser checks

- `/invest` resolves to `/buy`; Invest navigation item is active.
- At ₹1,000: gold ≈ 0.0670 g and silver ≈ 4.0816 g.
- 2 g silver = ₹490. Custom 0.5 g gold = ₹7,461.50.
- Negative input rejected by primary CTA with visible validation error.
- Silver CTA opens its estimate and availability dialog, without modifying the gold wallet.
- Mutual Funds, ETF, and FD each open their details. SIP navigates to `/save`.
- Widths tested: 375, 390, 412, 768, 1024, and 1440 CSS px; page scroll width matched viewport client width in each case. The existing 480 px app shell is retained on desktop.
- Full-page mobile screenshot inspected. No missing images or console errors observed.
- Gold order submission was not executed during browser checks; the retained callback/success integration was checked in source.

## Limits

- Market rates remain user-supplied static reference values. Price chart is illustrative and labeled as demo data.
- Silver purchasing, mutual funds, ETFs, and fixed deposits have no backend support. Their controls explain availability and provide a support destination.
- Generated/reused imagery is an interpretation of the reference, rather than the exact artwork in the screenshot.
