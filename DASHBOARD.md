# CUSTOM MY GOLD — account dashboard

## 1. Dashboard UI

`/profile` now presents a solid cream and deep green wealth dashboard with the existing brand tokens, official logo, Playfair Display and Inter. The portfolio value leads the page; performance, investment actions, holdings, savings, activity and orders follow. Gold stories and account links form the desktop sidebar. On mobile, they follow the primary account information.

The page uses thin borders, restrained corner radii and editorial lists. The approved Home / Invest / Craft / Profile glass bottom navigation remains the shared navigation component. Dashboard panels do not use glass surfaces.

## 2. Pages and routes

| Route                                  | Implementation            | Purpose                                                                      |
| -------------------------------------- | ------------------------- | ---------------------------------------------------------------------------- |
| `/profile`                             | Existing page redesigned  | Main wealth dashboard                                                        |
| `/profile/edit`                        | Existing page rebuilt     | Profile fields, optional local photograph, validation and save feedback      |
| `/profile/portfolio`                   | Added                     | Portfolio, period chart, holdings and purchase history                       |
| `/profile/transactions`                | Added                     | Category filters, sorting and saved transaction history                      |
| `/profile/transactions/:transactionId` | Added                     | Original purchase snapshots, payment method and order/receipt references     |
| `/profile/orders`                      | Added                     | All / Active / Completed / Cancelled account order views                     |
| `/profile/orders/:orderId`             | Added                     | Saved product, personalization, price and recorded timeline                  |
| `/profile/saved-designs`               | Added                     | Save current Craft draft, preview/edit, delete and undo                      |
| `/profile/payment-methods`             | Added                     | Fictional masked UPI/card preferences with default and delete actions        |
| `/profile/addresses`                   | Added                     | Add, edit, remove and choose a default address                               |
| `/profile/settings`                    | Added                     | Portfolio display, language and notification preferences; session logout     |
| `/profile/savings`                     | Added                     | Existing plan preferences, contribution, goal, pause and resume              |
| `/invest/sip`                          | Added redirect            | Opens `/profile/savings`; its empty state links to the existing `/save` flow |
| `/notifications`                       | Added                     | Order/payment/account updates, categories and read state                     |
| `/help`                                | Existing route updated    | Searchable, expandable Gold / Craft / Orders / Payments / Account FAQs       |
| `/help/contact`                        | Existing page rebuilt     | Local demo enquiries and saved request references                            |
| `/policies`                            | Existing accordion reused | Accurate frontend demonstration policy information                           |
| `/terms`                               | Added redirect            | Opens the terms section of `/policies`                                       |
| `/privacy`                             | Added redirect            | Opens the privacy section of `/policies`                                     |

Account pages use the existing `RequireAuth` boundary. Terms/privacy redirect to that protected policy page. Missing transaction/order references have a working return link and an empty state.

## 3. Existing features reused

- `AppContext`, profile updates, savings plan, browser storage and the existing demo payment journal.
- `PageLayout`, official `TreeMark` asset, brand tokens and fonts.
- Shared four-tab `BottomNavigation`; Profile stays selected on account, notification, support and policy routes.
- Buy Gold (`/buy`), savings setup (`/save`), Craft (`/personalized-coin` and `/craft/preview`) and Gift (`/gift`).
- Existing receipt at `/order/success?transaction=…`, including its animation, download and print actions. No second receipt system was created.
- Legacy `/orders` and `/orders/:orderId` stay available. Account order views read the same order records.
- Existing native motion utilities and route transitions.

Home, Invest, Craft, Gift, checkout, demo payment and receipt page implementations were preserved.

## 4. Action connections

| Action                                              | Result                                                                                         |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Brand, notifications, avatar, edit profile          | Real home/inbox/edit routes                                                                    |
| View portfolio / holdings / transactions / orders   | Real account list/detail routes                                                                |
| 1D / 1W / 1M / 3M / 1Y / ALL                        | Changes chart points and period change values                                                  |
| Buy gold / Start savings / Craft a coin / Gift gold | Existing product routes                                                                        |
| Transaction categories and sorting                  | Filters/sorts saved records; Refund is an honest empty state without a confirmed refund record |
| Order status tabs                                   | Filters actual saved order status                                                              |
| View gold receipt                                   | Opens the existing receipt for the saved transaction reference                                 |
| Profile save / cancel / photograph removal          | Updates local profile, validates inputs, returns without saving, or removes the image          |
| Save current draft                                  | Validates and persists both coin faces and gold choices; duplicate drafts are rejected         |
| View / edit saved design                            | Restores the exact configuration into the existing Craft flow                                  |
| Delete / undo design                                | Removes/restores the saved configuration                                                       |
| Address actions                                     | Actual local add/edit/remove/default updates                                                   |
| Payment method actions                              | Actual local add/remove/default updates using fixed fictional labels                           |
| Notification category / read / unread / mark all    | Filters inbox or persists read state                                                           |
| Preferences                                         | Masks portfolio currency totals, stores language preference, filters inbox categories          |
| Savings controls                                    | Updates existing contribution/frequency/auto-save preference, monthly goal, pause/resume state |
| FAQ categories, search and accordion                | Filters answers and expands/collapses content                                                  |
| Support form                                        | Saves a local request/reference and displays it in request history                             |
| Sign out / stay signed in                           | Uses the existing logout action or dismisses confirmation                                      |

Language selection stores a preference; it does not claim to translate the interface. Auto-save is a preference without scheduled execution. Saved payment methods do not change checkout's existing method selector.

## 5. State and data

`src/data/dashboardData.ts` centralizes links, demo chart shapes, filters, FAQs, safe payment labels, account restoration and portfolio/transaction/notification selectors. `src/types/dashboard.ts` defines the account models. `useDashboardData` derives views from the existing context.

`dashboardAccount` is an additive field in the existing `mmg:appState` browser record. It holds addresses, safe payment preferences, saved designs, notification read IDs, savings goal, support requests and display preferences. No Redux, backend, database or authentication provider was introduced.

Historical transaction and order details use their original `amount`, `pricePerGram`, `pricingSnapshot`, customization and payment metadata. Current demo quotes never reprice these records. Transaction grouping preserves multi-item payment references.

Current holdings use shared static Craft/Home reference quotes. Recorded delivered digital purchases and sales supply a demo cost basis; sales reduce it proportionally. The unrecorded opening balance uses a clearly identified illustrative ₹6,932/g basis. Legacy records are capped to the existing balance if inconsistent. Delivered coins are included separately; processing coins are excluded from owned holdings. This is a demonstration ledger, not a verified financial account.

The period chart and today's change use deterministic illustrative shapes. They are explicitly labelled as sample trends, not recorded market history or live prices. Masked portfolio values remain masked in the chart-data disclosure.

## 6. Responsive implementation

- Mobile: one column with compact gutters, four quick actions, wrapping controls and readable financial totals.
- At 768px: a two-column composition with wider portfolio/chart content and a secondary account column.
- At 1024px: a wider 2:1 composition, larger gutters and a maximum 1180px shell.
- Form layouts become two columns where useful. Long account names, IDs and amounts can wrap. Inputs use 16px text.
- Existing bottom-navigation content clearance and safe-area padding remain in use.
- Buttons and icon links use approximately 44px or larger touch targets and visible keyboard focus. Filters expose pressed states; accordions expose expanded states; fields have labels and validation feedback.

**Browser viewport verification is pending** for 360, 375, 390, 414, 768, 1024 and 1440px, landscape, zoom/larger text and reduced motion. These are implemented layout intentions, not screenshot-verified claims.

## 7. Skill, dependencies and animation

UI/UX Pro Max was already installed at the user skill path and its absolute-path search script was used. Two design-system searches did not produce a suitable verified wealth-dashboard match, so their palettes/type recommendations were not adopted or persisted. Applicable general hierarchy, form and accessibility guidance was used as a fallback under the user's supplied brand direction.

Framer Motion 14.0.0 was already a project dependency. It is now used through `LazyMotion`, `m` and `MotionConfig` on account pages. Section entrances use opacity and 8px vertical movement; chart lines draw without bounce. Timing/easing comes from existing `motionTokens()` (normal 240ms and the established cubic-bezier). Native route and navigation animation remains intact.

`reducedMotion="user"` and `useReducedMotion` skip section/chart entrance motion. The generic native section scanner excludes the dashboard to avoid animating those sections twice. Account pages and their Framer runtime are lazy-loaded so opening Home does not load the dashboard motion bundle.

No new production dependency was added.

## 8. Files

Added:

- `src/types/dashboard.ts`
- `src/data/dashboardData.ts`
- `src/hooks/useDashboardData.ts`
- `src/components/dashboard/DashboardLayout.tsx`
- `src/components/dashboard/DashboardSections.tsx`
- `src/components/dashboard/GoldPerformanceChart.tsx`
- `src/components/dashboard/dashboard.css`
- The eleven pages under `src/pages/profile/` listed in the route table.
- `scripts/verify-dashboard.cjs`
- This implementation report.

Modified:

- `src/App.tsx`: additive protected routes, aliases and lazy account imports.
- `src/context/AppContext.tsx`: additive account state/restoration/update action.
- `src/types/index.ts`: optional profile photograph/member date.
- `src/pages/Profile.tsx`, `EditProfile.tsx`, `HelpSupport.tsx`, `ContactSupport.tsx`, `TermsPolicies.tsx`.
- `src/components/navigation/BottomNavigation.tsx`: account/support active-route matching.
- `src/components/ui/MotionSystem.tsx`: dashboard section animation exclusion.

Existing commerce, receipt, authentication and shared pricing business logic were not rewritten.

## 9. Verification

Commands:

```text
npm run build
npm run lint
node scripts/verify-dashboard.cjs
node scripts/verify-craft.cjs
node scripts/verify-payment.cjs
node scripts/verify-receipt.cjs
```

Results:

- Build: passes, including TypeScript and production bundling.
- Lint: zero errors; two pre-existing warnings remain (AppContext Fast Refresh export and OtpVerification callback dependency).
- Dashboard: 406 checks pass. These cover registered links, button handlers, forms, filter/sort changes, defaults, saved configurations, restoration, notifications, original transaction values, reduced-motion props and missing-record states.
- The dashboard suite also renders all sixteen account/support page components with real React, Router, Framer Motion and Lucide, using a fixture account context.
- Existing Craft: 201 checks pass.
- Existing demo payment: 87 checks pass.
- Existing receipt: 58 checks pass.

**752 checks total.** Handler tests use local component fixtures; real-framework render checks are server rendering. Neither provides browser layout, keyboard, animation smoothness or end-to-end navigation verification. The preview/Node browser runtimes failed before initialization with `failed to write kernel assets: The system cannot find the path specified`. No successful browser screenshots or viewport measurements were captured for this task.

## 10. Remaining limitations

- A browser pass is still required on every account route, each requested width, landscape, larger text and reduced motion. Check focus clearance, transitions, console errors and persisted state after a real reload.
- This remains a frontend demonstration: no live quotes, real investment execution, gateway charges, shipping, automatic SIP, push/email delivery, KYC or production security.
- Profile and account data are browser-local and subject to the existing storage utility's availability/quota behavior. There is no server synchronization. Existing cross-tab payment reconciliation remains; account preference synchronization across tabs was not added.
- Legacy pricing pages/flows retain their prior mock price models. The dashboard uses the existing newer Craft/Home quotes; unifying all pricing views is separate work.
- Saved support requests are local only; interface translation and real payment-method storage are not implemented.
- Production legal content, authenticated account data and a verified cost-basis ledger still need to be supplied before a real financial launch.
