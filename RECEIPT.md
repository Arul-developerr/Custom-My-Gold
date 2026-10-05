# Animated gold receipts

Payment Success and paid Order Details open the existing `/order/success?transaction=...` route. The receipt reads the same persisted orders and their purchase-time pricing snapshots. Opening a receipt does not create an order or change its price.

## Animation and layout

The uploaded `receipt-pricing-v1.0.0.zip` supplied the measured row registry, paper-feed reveal and single-job cancellation pattern. These are adapted in `src/hooks/useReceiptReveal.ts` with the existing native motion utilities; no Framer Motion dependency was added. The source license is retained in `third-party/receipt-pricing/LICENSE.md`.

The paper reveals through clipping, followed by small opacity/transform reveals for registered rows. The sequence lasts at most 1.53 seconds. Paper layout dimensions stay reserved. Actions become available after the reveal. Unrelated rerenders and scrolling do not restart it. Leaving cancels animations and removes the preference listener. Reduced motion displays the completed receipt immediately.

The receipt fits the existing mobile shell and centers at a maximum paper width of 440px. Long messages and identifiers wrap. Digital and personalized orders use their saved product details; transactions with multiple orders show each product and sum their saved amounts. Unquoted demo fees remain explicitly Not included.

## Saving

Download Receipt produces a real self-contained HTML document with the logo embedded and the completed receipt content. Print / Save as PDF uses the browser print dialog. The interface does not claim to download a generated PDF.

## Verification

- Production build passed; lint passed with the two existing AppContext and OTP warnings.
- 58 receipt checks passed, covering historical prices, personalization, multiple products, escaped text, download document, timeline, reduced motion and cleanup.
- 87 payment checks and 201 Craft checks passed.
- Browser checked the payment-success receipt connection, order-details return, refresh persistence and widths 375, 390, 412, 768, 1024 and 1440 without horizontal overflow.
- A downloaded HTML receipt was verified to contain its matching order and transaction, embedded logo and no scripts.

The app remains a demo checkout with no real charge. Existing persistence is reused.
