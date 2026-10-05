# Account profile setup

## Flow

`/signup` or `/signin` → existing OTP verification → `/onboarding/profile` for new/incomplete accounts, or `/home` for completed accounts. Root redirects follow the same completion check. Setup is authenticated, with Personal, Address and Complete steps; completed accounts visiting the bare setup URL return to Home.

Verified email/mobile is reused, and only the contact verified by OTP receives a verified flag. Setup does not ask for a second authentication identifier. Required fields are full name, valid non-future DOB, address line 1, city, state/region, country and postal code. Gender, photo, line 2 and financial/KYC data are excluded from completion. Profile pictures reuse the current PNG/JPEG/WebP, 200KB local-file limit.

## Single account record

Stable UUID account identity and existing `mmg:account:<id>:state` persistence are reused. Setup saves `user` and `dashboardAccount.addresses`; it does not introduce another profile/address store. A draft address uses the canonical address ID with `isDraft`, and is excluded from delivery selection until setup is completed. Step and fields survive refresh and subsequent OTP login. Save errors retain local form values and offer an actual retry. Strict saves persist before committing React state.

Profile greetings, Account profile summary, Personal information editor and Addresses read the same record. Shared validation supports Indian PINs, US ZIPs, UK postcodes and other country postal formats. Existing legacy users are evaluated using their actual saved fields; no arbitrary portfolio data is added.

## Delivery integration

The actual physical coin cart initializes checkout with the default valid saved address. Checkout can select any valid saved address or open the existing address manager. Physical payment requires a valid address, checked again on settlement. Orders receive an immutable snapshot of the selected address and both order-detail screens display it. Later address edits do not rewrite historical orders. Digital gold checkout does not request delivery information or count physical coins as digital holdings.

## Verified behavior

- Real signup/OTP creates an empty account and opens setup.
- Email and mobile OTP onboarding under normal/reduced motion; future DOB and invalid PIN rejected; optional gender saved.
- Required DOB validation; optional image type validation, preview and removal.
- Personal/address drafts persist across refresh.
- Injected storage quota failure preserves fields; retry completes after storage recovers.
- All three steps fit 360/375/390/414/768/1024/1280/1366/1440/1536px with no horizontal overflow.
- Completed signup → Home/Profile; real returning sign-in/OTP bypasses setup.
- Incomplete real sign-in/OTP resumes the address step and saved draft.
- Two real QA accounts keep profiles, addresses and orders isolated.
- Existing profile editing updates canonical data and allows an absent optional contact.
- Actual cart → checkout → demo payment captures the saved address on the order; digital checkout remains unchanged.
- Normal and reduced motion, production route smoke checks, TypeScript/Vite build and lint.

Evidence: `output/playwright/profile-setup-check.js`, `profile-integration-check.js`, `profile-phone-check.js`, `profile-production-check.js`, and setup mobile/desktop screenshots.

## Current application boundary

Account/profile persistence, OTP and payment remain the existing frontend browser demo architecture. This work does not add server authentication, cross-device persistence, real shipping/payment, or KYC verification. No fake delays were added to profile saving.
