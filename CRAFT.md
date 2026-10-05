# Craft / Personalized Coin

## Flow

`/personalized-coin` (also `/coin` and `/craft`) → `/craft/preview` → `/craft/cart` → `/checkout/payment` → saved demo receipt and order details. See `PAYMENT.md` for the connected payment flow.

Home's Craft, Personalize and Create Your Coin entries open the builder. Gift opens it with gift presentation enabled. Profile's Your Coin Designs entry resumes the saved builder. Authentication and the existing page shell remain in place.

## Implementation

- `src/pages/PersonalizedCoin.tsx`, `CraftPreview.tsx`, `CraftCart.tsx`: builder, two-sided review and editable cart.
- `src/components/craft/`: hero, occasion selector, shared designer controls, round SVG coin preview, dialogs, price summary, purity/weight controls and configuration details.
- `src/components/craft/occasion-designs/`: five separate modules for Birthday, Anniversary, Festive, Wedding and Corporate. Only the selected module renders.
- `src/hooks/useCoinCustomization.ts`: one immutable customization engine, separate front/back faces and per-occasion drafts.
- `src/data/coinData.ts`, `coinDesignData.ts`, `occasionData.ts`: typed configuration, artwork/font/symbol catalog, validation, occasion recommendations and defaults.
- `src/context/AppContext.tsx`: extends the existing provider with draft/cart persistence and physical coin demo orders.
- `src/utils/coinPersistence.ts`: restores saved drafts and migrates legacy cart entries without discarding the existing cart.
- `src/utils/coinOrders.ts`: validates and snapshots complete physical coin configurations into orders. Physical orders do not increase the digital wallet.
- `src/types/index.ts`, `src/pages/Orders.tsx`, `OrderDetail.tsx`: identify physical personalized coins and display their stored configuration.
- `src/App.tsx`, `src/components/navigation/BottomNavigation.tsx`, `src/data/homeData.ts`, `src/pages/Profile.tsx`: route and entry-point integration.
- `src/index.css`: adds the Allura engraving font to the existing font import.
- `src/components/ui/MotionSystem.tsx`: includes Craft in the existing hero entrance system.
- `src/components/craft/craft.css`: responsive styling using existing brand tokens and global motion settings.
- `public/craft/blank-coin.jpg`, `occasions.jpg`: compressed round coin and five-occasion photography. The hero reuses existing emerald coin photography.

Each face stores design, message, font and optional symbol. Weight and purity remain shared across occasions. Messages are limited to 30 Unicode code points. Manual engraving survives switching occasions; suggested text replaces it only through the explicit suggestion button. The SVG preview changes engraving, artwork, font and symbol without changing the physical coin shape.

## Rates and checkout limits

24K ₹14,923/g, 22K ₹13,679/g and 18K ₹11,192/g come from the same reference quote source as Home and Invest. 14K is an explicitly indicated estimate derived from 24K × 14/24. Price is rounded metal value only, excluding making charges, taxes and delivery.

Checkout is clearly labeled **demo**. It persists full customization into local orders, without collecting payment. Production needs server validation, authoritative pricing and fees, payment integration, order creation and fulfillment. Drafts/cart/orders currently remain browser-local.

## Verification

- `npm run build`: passed.
- `npm run lint`: passed with two existing warnings (AppContext fast-refresh export and OTP callback dependency).
- `node scripts/verify-craft.cjs`: 201 checks passed for all occasions, all purity/weight combinations, Unicode limits, SVG output, persistence, legacy cart migration and complete checkout metadata.
- Browser: changed and recovered all five occasion drafts; changed live design/font/symbol; checked front/back text persistence and 30-character input; checked price changes; opened design/symbol libraries and purity guide.
- Browser: preview → add to cart → edit → update existing item preserved both faces. Opened checkout review without confirming an order; removed only the temporary test item and restored original drafts and selections.
- Browser: Gift context, Home Create Your Coin, Profile resume and reload persistence worked. Keyboard arrow navigation changes the active occasion.
- Builder, review and cart checked at 375, 390, 412, 768, 1024 and 1440 px without page-level horizontal overflow. Mobile and wider layouts were visually inspected.
- Fresh page load and review navigation produced no console warnings or errors. An earlier development-only context error during provider hot replacement disappeared on fresh load.

No dependency installation or application architecture migration was required.
