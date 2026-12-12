# FOUNDERS MARKET — first mobile MVP

## What this package is
A mobile-first, installable Progressive Web App (PWA) storefront prototype.
It includes sample Ugandan-shilling products, search, category filters, sorting,
a working local cart and an installable app shell.

## Important limitations
This is a FRONT-END DEMO, not a live marketplace yet:
- Sample products only; cart is stored on this device.
- No customer accounts, seller portal, admin portal or shared database yet.
- No mobile-money/card payment processing.
- No live order, stock, refund or delivery management.
- Do not accept customer payments through this demo.

## Publish the demo using a phone
1. On your Samsung Galaxy A16, open Chrome and sign in to GitHub.
2. Create a new repository named `founders-market`.
3. Choose Public, then create the repository.
4. Open the repository, choose Add file → Upload files.
5. Upload every file in this folder, keeping the filenames unchanged.
6. Commit the upload.
7. Open repository Settings → Pages.
8. Under Build and deployment, choose Deploy from a branch.
9. Select `main` and `/ (root)`, then Save.
10. Wait for GitHub Pages to publish. The site address will appear in Settings → Pages.
11. Open that address in Chrome on your phone. Use Chrome menu → Add to Home screen
    (or Install app, if offered).

## Production upgrade sequence
1. Create a Supabase project and configure authentication and database.
2. Review and apply `supabase_schema.sql`.
3. Add strict Row Level Security (RLS) policies and server-side order functions.
4. Build seller registration, verification, product management and admin screens.
5. Integrate a Uganda-supported payment provider after merchant onboarding and
   payment-provider approval.
6. Add delivery zones, delivery quotations, order tracking, refunds and support.
7. Test with a small invited group before public launch.

## Starting business rules (proposed, not yet activated)
- Uganda-only launch; display prices in UGX.
- Founders-owned products and approved third-party sellers.
- Suggested marketplace commission: 7% per completed sale, subject to seller agreement.
- No payout until delivery/completion and refund/dispute checks are complete.
- Seller verification required before products can go public.
- Show delivery charges separately before payment.
- Clear returns, privacy, terms and customer-support information required before launch.

## Suggested first categories
Electronics, Fashion, Home & Living, Beauty, Food & Groceries, Tools & Business Supplies.

## Contact details
Before publishing publicly, replace placeholder seller contact details and add
the official customer-support email, business phone, registered business details,
privacy policy, terms and returns policy.
