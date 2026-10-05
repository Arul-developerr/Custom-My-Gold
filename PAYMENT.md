# Demo payment and receipt

## Connected flow

Craft → Preview → Cart → Review Demo Checkout → Confirm Demo Order → `/checkout/payment` → Payment Successful → View Gold Receipt → `/order/success?transaction=...`.

Invest's Buy Gold Now opens the same payment page. Silver's existing availability flow is unchanged.

Confirm Demo Order captures the cart and reference rates; it **does not create an order or clear the cart**. Successful simulated payment commits the existing `Order` model, preserves full front/back customization and pricing, and removes only purchased cart items. Digital gold increases the demo gold wallet once; physical coins do not.

The receipt reads those same persisted orders by transaction ID. Order Details links back to the receipt. Refresh retains the exact transaction, purchase rates, amount and configuration; receipts do not recompute market prices or fall back to an unrelated latest order.

## Implementation

- `src/pages/CheckoutPayment.tsx`: method selection, ephemeral form inputs, validation, processing, failure/retry and saved success.
- `src/pages/OrderReceipt.tsx`: persisted receipt, both coin faces, fulfillment details and Print / Save Receipt.
- `src/components/payment/`: focused branded header, summary, method selector, forms, processing/success views and responsive styling. Normal browsing navigation is hidden on these pages.
- `src/types/payment.ts`: checkout, immutable pricing snapshot and non-sensitive payment result types.
- `src/services/demoPaymentService.ts`: format validation and a 1.7-second local payment simulation. Repeated attempt IDs share one promise.
- `src/utils/checkout.ts`: cart/digital snapshots and pure settlement calculation; repeated transaction or checkout IDs return the existing orders.
- `src/context/AppContext.tsx`: checkout persistence, fake wallet balance and payment completion. It reconciles persisted commerce state before committing to avoid duplicate settlement from another tab. The exact completed orders are journaled under `mmg:completedDemoOrders`; hydration recovers missing purchases and their wallet effects from stale app-state snapshots. Storage events synchronize commerce state across tabs.
- `src/types/index.ts`, `src/App.tsx`: payment metadata and protected payment/receipt routes.
- `src/pages/CraftCart.tsx`, `BuyGold.tsx`, `OrderDetail.tsx`: minimal flow connections.
- `src/components/craft/CoinPreview.tsx`: read-only receipt mode omits placeholder text on artwork-only faces and labels the saved design.

## Demo-only boundaries

No gateway, bank redirect, network payment request or real money is involved. Inputs explicitly ask for fictional values and offer demo fixtures. Card number, expiry, CVV, cardholder and UPI values exist only in the page's temporary React state. They are cleared when a payment starts and never passed to the simulation service, logged or persisted.

UPI defaults to the selected method. `demo@demo` succeeds; `fail@demo` simulates failure and leaves the cart unchanged. Card validates 16 digits, MM/YY, a 3-digit fictional CVV and a fictional name. Net Banking requires a listed bank. Demo Wallet starts at ₹1,00,000, rejects insufficient funds and deducts its fake balance once on success.

Prices are the existing metal-value estimates, not production totals. Customization, making charges, certification, delivery and taxes are explicitly marked **Not included**; no fees are invented. Physical delivery/address collection and real payment infrastructure remain future production work.

## Checks

- `npm run build`: passed.
- `npm run lint`: no errors; two existing warnings in AppContext (fast-refresh export) and OTP verification (callback dependency).
- `node scripts/verify-payment.cjs`: 87 checks for all methods, validation, simulated failure/retry, transaction IDs, price snapshots, cart clearing, wallet balances, idempotent settlement, stale-state recovery and persisted receipt metadata.
- `node scripts/verify-craft.cjs`: all 201 existing Craft checks passed.
- Browser: Craft confirmation opened payment; invalid UPI disabled Pay and displayed an inline error. Card demo fixtures and bank selection enabled Pay. Wallet displayed the correct remaining balance. `fail@demo` showed failure and cleared input fields for retry.
- Browser: verified the saved wedding coin Net Banking payment and receipt, including both faces, captured ₹14,923/g quote, ₹74,615 total and cleared cart. Verified receipt → order detail → receipt connection and refresh persistence.
- Browser: ₹1,000 digital gold → UPI demo → success → receipt. The final persistence verification used a ₹1,000 Demo Wallet payment: its receipt and transaction ID remained unchanged after refresh and are retained in local demo history. No real charge was made.
- Payment and receipt checked at 375, 390, 412, 768, 1024 and 1440 px without page-level horizontal overflow; mobile layouts visually inspected.

To run: `npm run dev` and open the project on port 5173. Start payment from Cart or Invest; opening `/checkout/payment` without a checkout shows a useful empty state.
