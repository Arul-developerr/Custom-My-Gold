# CUSTOM MY GOLD motion system

## Scope

The approved layouts, imagery, four navigation items and demo business flows are preserved. Motion is shared across Home, Invest, Craft, the account dashboard, checkout and payment. The ZIP-based receipt timeline remains the receipt's animation owner.

## Ownership

- `src/styles/motion.css` owns timing, easing and distance tokens. `src/components/motion/motionConfig.ts` reads these through the existing motion utility.
- `MotionProvider` loads Framer Motion features lazily and provides shared configuration.
- `RouteTransition` keeps a synchronized Framer AnimatePresence boundary above the route tree. Each retained route receives its frozen router location. `PageTransition` transforms only main content; headers and navigation remain untransformed. The former native View Transition path is removed to prevent competing page animations.
- Primary tab content enters from the right by 20px over 380ms and exits left over 260ms, using separate entry/exit easing. Secondary navigation uses a small forward reveal and history POP uses reverse movement. Reduced motion settles immediately.
- The approved footer is mounted outside route presence. Its unchanged capsule uses `layoutId="active-nav"` and a controlled spring (380 stiffness, 36 damping, .8 mass). Icons settle from .96 to 1; labels stay in place. Canonical tab destinations avoid intermediate redirect frames. Profile is prefetched on pointer hover or keyboard focus, and React transitions retain the current screen while lazy content prepares.
- This follows Framer's [AnimatePresence custom data](https://motion.dev/docs/react-animate-presence) and [shared layout indicator](https://motion.dev/docs/react-layout-animations) patterns; the existing visual design is retained. The 21st.dev Animated Navigation Tabs component was consulted as a reference for the shared active indicator.
- `Reveal`, `Swap`, `Collapse`, `AnimatedNumber`, `AnimatedCount` and `SharedTabIndicator` provide reusable behavior without introducing a new application architecture.
- The existing MotionSystem excludes Framer-managed content to avoid duplicate animations.

## Interaction and accessibility

- Reduced-motion preference updates are subscribed live, with a shared listener that is removed when unused. Content settles immediately when motion is reduced.
- Exiting panels are inert and hidden from assistive technology. Outgoing duplicate IDs are removed and restored if an interrupted exit becomes active again.
- FAQ/policy controls retain stable targets while closed.
- Engraving text and investment calculations update immediately while typing. Only the dashboard's primary portfolio total counts on reveal; masked totals stay masked.
- New PUSH/REPLACE page navigation starts at the top. POP navigation is left unchanged.
- Payment success uses a restrained staged reveal and drawn checkmark. Financial amounts remain static.
- Existing native dialogs retain their controls and focus behavior. Timers, observers, subscriptions and animations have cleanup paths.

## Verification — 3 October 2026

- Production build passed.
- Lint passed with no errors. Existing warnings remain in AppContext (Fast Refresh export) and OtpVerification (callback dependency).
- Latest regression run: 793 checks passed — motion 48, dashboard 399, Craft 201, payment 87, receipt 58. Dashboard coverage reflects the previously requested removal of Profile's performance and savings sections.
- Latest navigation browser run: 28 transitions across 360, 375, 390, 414, 768, 1024 and 1440px. All 28 showed rightward entry origins and left exits, one persistent fixed footer, zero horizontal overflow, no duplicate IDs and a capsule settled at the approved item size. Three rapid four-tab loops and reduced-motion navigation also passed with zero page errors.
- Browser Back restored the recorded 221px scroll offset; primary navigation reset it to zero.
- Earlier browser layout checks covered Home, Invest, Craft, Profile, checkout, payment success and receipt at these same widths: 49 combinations, without horizontal page overflow or duplicate IDs.
- Browser flows checked Gold/Silver switching, chart periods, immediate amount input, payment method switching, demo payment, receipt completion, rapid occasion changes, front/back engraving preservation and gift cart feedback.
- Final browser checks confirmed FAQ expansion/collapse under live reduced-motion changes, rapid four-tab navigation, one active footer, untransformed footer ancestors and navigation scroll reset.
- Browser verification used an isolated demo account. This is Chromium verification, not physical-device FPS benchmarking or Safari coverage.

Local preview: http://localhost:5174/home
