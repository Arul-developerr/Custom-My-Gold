# Route transition diagnosis and fix

## Reproduced cause

At 768px, Profile → Home left two `.motion-route-frame` elements in the document even 1.8 seconds after navigation. The outgoing Profile frame still had opacity 1. The root frame supplied empty initial/visible/exit variants while its nested page owned the animation. Framer presence therefore did not reliably complete the frame's exit lifecycle.

## Architecture

- `RouteFrame` owns one opacity/translate animation and an explicit 320ms exit. Framer Motion removes the outgoing frame after that exit.
- The route stack and each frame occupy 100% of the available document width, with no route-level maximum width. Incoming frames retain natural document height; outgoing frames are absolute and preserve their captured scroll offset.
- Managed `PageTransition` mains no longer add a second page exit. Component reveals remain local.
- Existing editorial content widths remain: for example, the approved Home composition uses a centered 480px content shell below the desktop breakpoint. That content shell does not constrain the full-width route viewport. Existing Home/Profile/nav designs were preserved; the newer onboarding request adds an account information card to Profile.
- Bottom navigation is outside route presence. Craft uses the existing `/craft` alias. A click on the current tab cancels a pending cold destination without adding a history entry.
- All path changes reset scroll, including browser history navigation. Per-route scroll restoration is not used.
- Skeleton reveal targets its own frame ref, avoiding global selectors that could animate an outgoing route.
- OTP success redirects once; later profile updates cannot cause a second OTP redirect.

## Verification

Playwright CLI scripts under `output/playwright/`:

- `route-transition-check.js`: normal motion at 360, 375, 390, 414, 768, 1024, 1280, 1366, 1440 and 1536px. Repeated Home/Profile/Invest/Craft, direct URLs, refresh, Back/Forward, scroll reset and rapid interrupted switches. One frame after every exit, no residual transform, duplicated nav or horizontal overflow; no runtime errors.
- `route-transition-slow-check.js`: actual module request delayed 2.2 seconds, destination skeleton, outgoing frame cleanup, crossfade cleanup, cancelled cold navigation and reduced motion.
- `profile-production-check.js`: production route coverage and Profile → Home width/lifecycle assertions.

`npm run build` succeeds. `npm run lint` retains the existing AppContext fast-refresh export warning; no lint errors.
