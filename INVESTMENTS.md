# Investment product experiences

## Routes

| Route | Experience |
| --- | --- |
| `/invest` | Product gateway: Digital Gold, Gold SIP, Mutual Funds, ETF, FD |
| `/invest/buy-gold` | Existing Buy Gold page, also available at `/buy` |
| `/invest/sip` | Contribution frequency, amount, tenure and gold illustration |
| `/invest/sip/review` | SIP review and saved demo confirmation |
| `/invest/mutual-funds` | Fictional fund discovery, category filter, search and sort |
| `/invest/mutual-funds/:fundId` | Fund overview, minimum, NAV, AUM, risk and illustrative chart |
| `/invest/mutual-funds/:fundId/invest` | One-time demo investment amount |
| `/invest/mutual-funds/:fundId/review` | Fund review and saved demo confirmation |
| `/invest/etf` | Fictional ETF discovery, filter, search and sort |
| `/invest/etf/:etfId` | Symbol, static price, risk, illustrative chart and holdings |
| `/invest/etf/:etfId/invest` | Whole-unit quantity and amount calculation |
| `/invest/etf/:etfId/review` | ETF review and saved demo confirmation |
| `/invest/fd` | Amount, tenure and simple-interest illustration |
| `/invest/fd/review` | FD review and saved demo confirmation |

New pages load lazily. Existing product cards on Buy Gold lead to these dedicated pages. The mobile and desktop Invest links open `/invest` and remain active throughout its subroutes, as well as existing Buy/Save/Sell/Prices routes. Clicking the active Invest tab on a subpage returns to the gateway. Existing navigation visuals and animation remain intact.

## Implementation

- `src/data/investmentProducts.ts`: catalog destinations, SIP/FD options, minimums, static demo interest and fictional fund/ETF fixtures. Existing Buy card copy is retained in `investmentData.ts`, using destinations from the catalog.
- `src/types/investments.ts`: typed drafts, product selection, review and confirmation records.
- `src/utils/investments.ts`: pure calculations, validation, summary generation, defensive restoration and idempotent confirmation.
- `AppContext`: additive `investments` state persisted with the existing `mmg:appState` storage; no new state dependency.
- `InvestmentPage.tsx`: existing PageLayout/MobileHeader integration, links using global route motion, choice groups, labeled inputs, summaries, animated values and education sections.
- `InstrumentExperience.tsx`: shared discovery/detail/form presentation, with separate Mutual Funds and ETF page components.
- `src/styles/investment-products.css`: scoped to the new pages; mobile base and desktop adaptations at 1024px. Uses existing brand/font tokens.

## Demo assumptions and boundaries

These four new flows are frontend previews. Confirmations persist configuration only. They do not debit the wallet, credit gold, create orders, buy/allot units, open deposits, create mandates or execute recurring purchases. Existing Buy Gold checkout is unchanged.

SIP uses the existing static 24K reference quote, currently ₹14,923/g. Minimum contributions are ₹50 daily, ₹350 weekly and ₹1,000 monthly. Tenures are 6/12/24/36/60 months. Installments use 30 days per month, 52 weeks per year rounded up, or one per month. Total contributions divided by the constant quote produce estimated grams. Taxes, charges and price changes are excluded; this is not a return forecast.

FD uses a static **7% annual simple-interest** example: principal × 0.07 × months / 12. ₹50,000 for one year produces ₹3,500 interest and ₹53,500 maturity. The ₹1,000 minimum is a frontend demo constraint, not a bank term. Compounding, tax and early withdrawal costs are excluded.

Fund/ETF names, symbols, NAV/prices, AUM, risk labels, returns and holdings are fictional. Charts are illustrative curves, not market history. Funds estimate fractional units from amount/static NAV; ETFs accept whole units only. Costs are not modeled. No provider, brokerage or exchange is connected.

Invalid amounts cannot advance. Unknown instruments, absent reviews and reviews for a different product show recovery links. Drafts and current reviews survive reloads. Confirming an already confirmed review does not add another record. Up to 50 confirmations are kept, with the latest five shown at the gateway. These records are local demo state, not an authoritative financial ledger.

## Motion and accessibility

New product links use the existing horizontal primary transition; explicit Back links reverse direction. Choice indicators use the existing shared Framer Motion indicator. Numeric updates interpolate from the displayed value using shared timing, clamped to 200–350ms, with cleanup on interruption. Reduced motion removes interpolation and uses the existing reduced-motion route presets.

Inputs have labels, linked hints/errors and invalid state. Choice buttons announce pressed state. Failed submissions retain errors and focus the amount/units field. Native links preserve modified clicks. Results expose the final amount to screen readers while visual interpolation is hidden. Keyboard focus indicators, navigation clearance and recovery states are included.

## Verification

- `npm run build`: passed.
- `npm run lint`: no errors; two existing warnings in AppContext (Fast Refresh exports) and OtpVerification (hook dependency).
- `node scripts/verify-investments.cjs`: 139 calculation, validation, restoration, confirmation and route checks passed.
- Existing suites: Craft 201, dashboard 399, motion 48, payment 87, receipt 58 checks passed.
- Browser flow script: 41 assertions covering gateway navigation, all four product flows, filters/search/sort, errors, reviews, reload persistence, unknown/mismatched products and Buy Gold alias. Confirms gold, wallet, orders and existing savings remain unchanged after all four demo confirmations.
- Responsive script: 140 checks across all 14 route patterns at 360/375/390/414/1024/1280/1366/1440/1536/1920px. No document overflow, missing loaded images or runtime errors; Invest active and appropriate navigation visible. Intentionally clipped items inside the existing horizontal quote ticker are excluded from element-overflow detection.
- Existing mobile layout comparison: 24 route/viewport combinations match captured geometry and computed styles. Normalizes only the intended Invest navigation destination and time-dependent Profile greeting. This is not a claim of identical screenshot pixels.
- Normal-motion script: 8 checks for forward/reverse direction, route cleanup, numeric interpolation/correct final values, reduced motion and landscape reachability. Not a frame-rate benchmark.

Browser scripts and screenshots are in `output/playwright/investment-*`. They use an isolated Playwright browser and demo fixtures; the flow and comparison scripts reset `mmg:` storage in that browser. Do not run them in a real customer session.
