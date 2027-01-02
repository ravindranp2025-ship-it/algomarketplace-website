# AlgoMarketplace optional Google Analytics 4

## Approval and account setup

The owner approved the 180-day preference period, privacy wording, consent controls and production release. The standard AlgoMarketplace Web stream (16671640350) uses Measurement ID `G-DPH8D2Q2HR`. Enhanced measurement is off and `generate_lead` is already a key event. Do not create another event, property, stream or tag.

1. On the stream, disable Enhanced measurement, including automatic history changes, form interactions, outbound links and site search. Disable automatic user-provided data collection, ads features and Google signals. Enable email redaction as defense in depth. Review geographic data settings and retention. Two months for user-level and event-level exploration data is a suggested starting point, separate from the CRM policy. The owner must confirm these settings. If the property also serves other sites, assess effects before changing shared settings.
2. Use the existing key event. Optionally register event-scoped custom dimensions for `demo_name` and `engine`. Keep advertising features off.
3. The versioned public production defaults live in scripts/ga4-config.mjs. Only the exact production origin is eligible and visitor opt-in is required. An ignored local .env.local keeps QA off by default. The GA4_APPROVED build variable can override the default. No Worker secrets, DNS or additional Google tags are needed.
4. For rollback set GA4_APPROVED=false and rebuild, or restore the pre-GA4 Worker 95645b4e-d541-4da6-8079-8f2144ae85a9 (Git ee4e74b87b5f2e90a9380d373c884e4f5dccf540). Keep CRM, email routing and IndexNow notes intact.

## Event contract

| Event | Trigger |
|---|---|
| page_view | Initial consented canonical page and distinct client-side route changes. No hash or query-only repeats. |
| pricing_view | Entry to /pricing |
| demo_view | A standalone demo page actually loads. The public demo title is demo_name. |
| free_consultation_click | Homepage free consultation and pricing consultation buttons |
| form_start | First trusted edit of a visible enquiry detail per form |
| generate_lead | Valid confirmed CRM receipt. Never an attempted submit, Turnstile result, click or uncertain response. |
| whatsapp_click | Click opening a wa.me link. A pricing consultation also records its distinct free consultation intent. |
| email_click | Click on the business email link |
| ai_referral | Recognised ChatGPT, Gemini, Copilot or Perplexity source on landing |

Use GA4 acquisition reports for source and medium, Tech for device category and Demographic details for approximate geography. No GPS or custom device fingerprint is requested. Only predefined referrer domains and approved source, medium, campaign, content and term labels from src/tracking.js are used. Unknown values are discarded. Review new public campaign labels before adding them. Example: /?utm_source=chatgpt.com&utm_medium=referral&utm_campaign=pricing. Campaign IDs, raw queries, link destinations, fragments, form data and receipt IDs are excluded.

Analytics consent is optional and separate from CRM consent. The preference lasts 180 days. An opted-in browser keeps up to 20 local receipt digests for deduplication. They never enter the event queue. Deduplication does not span devices or cleared storage. The Google tag runs in a clean first-party frame after consent, with automatic page views off and ad consent denied. The frame is excluded from search and the sitemap. The original demo scripts and default network restrictions remain in place. In enabled builds the demo policy allows the exact first-party controller and frame paths.

Use a separate browser profile with analytics declined for QA. Opening /contact?analytics=off before testing suppresses tracking for the tab, as do trial URLs and synthetic, test or qa UTM sources. New independent tabs may have different session storage. Nonproduction origins, Global Privacy Control, Do Not Track and an existing tag installation suppress initialization.

## Verification

Build and run `npm test`, `npm run lint` and `node --test scripts/analytics.test.mjs crm/test.mjs scripts/indexnow.test.mjs`. For isolated Chrome testing install the optional test dependency under the ignored project folder with `npm install --prefix ./node_modules/.ga4-qa --cache ./node_modules/.ga4-qa/cache --ignore-scripts --no-save --no-audit --no-fund playwright-core`. In a temporary shell set GA4_MEASUREMENT_ID to G-LOCALQA0001 and GA4_APPROVED to true. Build, run the tests and `node scripts/analytics-browser.mjs`, then return to a clean shell and rebuild disabled. Never publish that fixture. Browser tests intercept the Google script, block external requests and inspect the local queue. Receipt tests use offline markup without submitting to the CRM.

After approval, verify a clean browser makes no Google Analytics requests before consent or after declining. With consent, inspect actual Google collection requests and GA4 Realtime on the correct stream. Check the page URL, source, event names and absence of sensitive data. Test a single authorised synthetic confirmation in an isolated test stream or with validated developer traffic filtering. Verify a single key event, then revoke in Analytics settings and repeat the no-collection check. A local queue or HTTP status alone cannot establish GA4 receipt.

[Google setup](https://support.google.com/analytics/answer/9304153) · [Consent controls](https://developers.google.com/tag-platform/security/guides/consent) · [Manual page views](https://developers.google.com/analytics/devguides/collection/ga4/views) · [Mark key events](https://support.google.com/analytics/answer/13128484)
