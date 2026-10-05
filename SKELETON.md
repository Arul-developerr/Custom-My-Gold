# Loading system audit and integration

## Audit before implementation

Inspected the complete source tree, `App.tsx` route definitions, all 40 page source files (including shared instrument discovery/detail/investment implementations), existing page layouts, breakpoint CSS, motion orchestration, image slots, local account persistence, and OTP/payment services.

| Current route family | Actual implemented UI | Loading integration |
| --- | --- | --- |
| `/welcome`, `/onboarding` | Brand welcome and swipe onboarding | Eager critical code; individual image loading |
| `/signup`, `/signin`, `/otp` | Account forms and six-digit verification | Eager critical code; existing submission/error states; image loading |
| `/home` | Ticker, hero, four worlds, wallet, coin promotion, savings banner | Home route skeleton and image loading |
| `/buy`, `/invest/buy-gold` | Metal hero, ticker, reference chart, amount/weight calculator, options, trust | Buy route skeleton and image loading |
| `/prices` | Purity tabs, price chart, purity cards, alerts and banner | Price route skeleton and image loading |
| `/save`, `/sell` | Existing savings-plan selector and selling calculator | Distinct commerce skeleton compositions; synchronous local actions have no artificial wait |
| `/invest` | Featured digital gold card, four product cards, explanatory note, optional confirmations | Product grid skeleton; image loading |
| `/invest/sip`, `/invest/fd` | Hero and plan/deposit calculator; benefit/how-it-works panels | Frequency/amount/tenure/result skeletons in existing workspace grid |
| `/invest/mutual-funds`, `/invest/etf` | Fictional catalog banner, filters/search/sort, instrument cards | Catalog-specific skeleton composition |
| Instrument `/:id`, `/:id/invest` | Performance/detail panels and amount/unit forms | Detail and investment skeleton compositions |
| SIP/FD/instrument `/review` | Saved configuration summary, assumptions, confirmation action | Review-grid skeleton; missing configuration remains the existing state |
| `/personalized-coin` | Ticker, craft hero, occasions, designer/preview, weight/purity, estimate | Designer skeleton; original SVG artwork and imagery |
| `/craft/preview`, `/craft/cart` | Two coin faces and saved details; cart item list and estimate | Preview/cart-specific compositions; empty cart remains empty |
| `/checkout/payment` | Order summary, method selector, payment form, action | Checkout skeleton; existing payment processing/failure/retry preserved |
| `/order/success`, `/buy/success` | Receipt and legacy purchase success | Receipt/success skeleton; original receipt reveal and download state |
| `/orders`, `/orders/:orderId` | Legacy order filters/cards and detail summary | Order list/detail skeleton; existing not-found state |
| `/profile` | Greeting, portfolio, actions, holdings, recent activity/orders, stories, shortcuts | Dashboard skeleton without removed performance/savings cards |
| `/profile/portfolio` | Portfolio summary, illustrative chart, holdings, reference notes, history | Two-column portfolio skeleton; chart belongs here |
| `/profile/transactions`, `/profile/orders`, `/notifications` | Filters, rows/cards, statuses and existing empty states | Transaction/order/notification compositions |
| Account transaction/order detail routes | Saved purchase facts, optional customization/receipt, timeline | Detail composition; existing not-found states |
| `/profile/edit`, `/help/contact` | Profile fields/photo and support request form | Form-specific skeletons; existing validation preserved |
| `/profile/savings` | Empty-plan state or editable saved plan and pause action | Savings composition; resolved missing plan remains empty |
| `/profile/addresses`, `/profile/payment-methods`, `/profile/saved-designs` | Account records, add/edit/delete actions and empty states | Record compositions; synchronous mutations remain immediate |
| `/profile/settings` | Preference controls, notifications, support and logout | Settings detail-grid skeleton |
| `/help`, `/policies` | Search/categories/FAQ and policy accordion | Search/FAQ and policy row compositions |

Aliases `/gift`, `/coin`, `/craft`, `/terms`, `/privacy` redirect to existing pages. There is no standalone Gift page; no fake Gift page or skeleton was created. `/` and unknown paths redirect. Silver purchases, live market feeds, remote account APIs and automatic investment execution are future capabilities, not implemented routes.

## Existing layout and motion decisions

- Home/craft/buy use a 480px container and container-relative units. Auth uses its existing 560px intermediate and 1024px desktop composition. Dashboard uses its existing 768px grid and 1024px refinements. The global desktop layout begins at 1024px, with a 1280px content boundary and 1024–1279px refinements.
- Skeletons reuse existing layout classes/grids and headers. Approved content CSS is preserved. Skeleton-only styling is scoped to skeleton elements.
- Navigation stays above Suspense in `RouteTransition`. A loading page can update the existing navigation visibility while the shared navbar remains mounted. Payment and receipt continue to omit the bottom navbar.
- Authentication and account hydration are synchronous local state. Empty balances and arrays are not loading. Static catalogs have no invented API delay.
- Existing Framer Motion presence/reveal, startup intro, payment progress, and receipt choreography are retained. Route skeleton crossfade is 280ms, with 8px content movement; reduced motion uses opacity only.

## Architecture

- `Skeleton.tsx`: used block, text, circle, image, card, button and list primitives.
- `pages/RouteSkeleton.tsx`: compositions selected from the actual current pathname; shares page families where their structures are genuinely shared.
- `RouteLoadingBoundary.tsx`: real `React.lazy` suspension, page-specific fallback, content crossfade and route error boundary. Retry reloads the current document to retry a failed/stale module request.
- `LoadingRegion.tsx`: `idle | loading | success | error | empty` region for future real requests. It is integrated into the route error boundary; request owners supply a real retry callback and an existing empty-state component. No artificial service waits are introduced.
- `LoadingImage.tsx`: retains original `img` nodes and CSS relationships, reserves existing intrinsic sizes, handles cached/load/error states, keeps hero images eager, and exposes a real retry request. Error retry controls use a portal to avoid nesting buttons inside product-card buttons.
- `preloadRoute.ts` and `lazyPage.tsx`: one shared module cache for actual route imports. Warm imports render synchronously without a React.lazy microtask flash. Navigation retains the current screen for at most 180ms while an import is unresolved, opens immediately on success, and shows the destination skeleton for longer waits. No minimum content delay. Navigation request IDs prevent a stale slower destination from overriding newer navigation.
- CSS shimmer is restrained warm cream or green-neutral, 1.8 seconds, disabled under reduced motion.

## Future API usage

Keep the existing layout mounted and pass real service state to `LoadingRegion`, with the matching skeleton composition, existing empty state and retry function. Do not add timers to simulate data loading. A success response with an empty array must use `empty`, not `loading`. Background refetch should retain already-resolved content and announce local fetching rather than replacing the whole page.

## Verification

Executable browser checks and screenshots are kept under `output/playwright`. Network delays and failures exist only in those isolated test sessions, never in application code. Tests use separate browser storage and preserve the user's account.

### Completed checks

- Development: 42 delayed implemented-route cases, including valid fund/ETF detail routes and existing missing-record/configuration states. No runtime errors in the baseline sweep.
- Production preview: 42 delayed chunk cases (1.3 seconds), warm navigation with zero observed skeleton insertions, reduced-motion static placeholders, resolved empty transactions, and a separate 3-second in-app navigation test with the same bottom-navigation DOM node retained.
- Responsive: all four locked mobile widths (360/375/390/414) and desktop 1280/1440. A 19-page production sweep checked horizontal overflow and route errors at every width, including populated checkout. Four populated investment reviews survived reload.
- Images: delayed hero placeholder, eager critical hero, 1.8-second shimmer, identical image bounds before/after load, failed-image retry issuing a fresh successful request, and delayed SVG coin-base reveal.
- Recovery: failed development/production route imports, offline-to-online recovery, actual document retry, initial runtime-download failure and recovery. Expected aborted-request console errors occurred only in deliberately failed-network tests.
- Reusable region: loading -> error -> retry -> success -> empty; empty state has no remaining shimmer. Test-only React fixtures are isolated under `output/playwright`.
- Buttons: primary/secondary, with/without icons, preserve exact measured width and height while loading and prevent duplicate clicks.
- `npm run build`: passes TypeScript and Vite production compilation. `npm run lint`: no errors; one existing AppContext Fast Refresh warning remains.

No API was invented for synchronous local account/catalog data. Those pages immediately show their current content or existing empty state. Skeletons respond to actual module/image loading; future asynchronous request owners can use the documented region API. Image bounds were measured; this is not a claim of a zero aggregate browser CLS score.

## Subsequent route and profile integration

The full-width route frame now owns its exit lifecycle; lazy content reveal is scoped to that frame. See ROUTE-TRANSITIONS.md. The implemented `/onboarding/profile` route is eager and uses actual synchronous local-save state and FileReader progress/errors, so it introduces no artificial page loading delay or unused skeleton. Profile's route skeleton includes its new canonical account information card. Physical checkout's saved-address selection resolves from the existing local account record. See PROFILE-ONBOARDING.md.
