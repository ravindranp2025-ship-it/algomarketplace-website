# AlgoMarketplace.in release checklist and rollback

## Production status on 2 January 2027

- **Incoming email forwarding completed.** The owner verified delivery from a separate Gmail account through Cloudflare Email Routing for dev@algomarketplace.in to the existing private Gmail destination at 09:35 IST. This verification covers incoming mail only. The three Cloudflare MX records, routing SPF and Google verification TXT were visible in public DNS.
- **Production baseline** remains `ac61e7d1baf2d275e3458985aa100d2bd7e7f2ac`. All 23 sitemap URLs returned HTTP 200 directly with matching canonical URLs and no detected noindex directives. The contact form, email and WhatsApp links were present. The enquiry API returned only its public site key and rejected an empty submission with HTTP 400. All 12 local CRM tests passed. No new end-to-end lead was created.
- **Search engines.** The owner confirmed Google Search Console verification, submission of the updated 23-URL sitemap, successful live tests for Services and Portfolio, and indexing requests. Bing Webmaster Tools is connected and the submitted sitemap is processing. Actual indexing counts remain to be checked in the respective dashboards.
- **IndexNow.** See [local verification and production procedure](INDEXNOW.md). The first approved production release will make the public verification key available.
- Animated AlgoBot development remains deferred.

## Historical release checklist

Local review • 1 January 2027 • Baseline Git revision 2aada90846dc60983a00260f3ee2f567c5402fb4

## Approval gates

- [ ] Owner approves the complete Privacy Policy, Terms of Service and Cancellation and Refund Policy in src/content.js. Preview /privacy-policy, /terms-of-service and /refund-policy on http://127.0.0.1:4187.
- [ ] Owner explicitly approves the deployment checklist, commit, push to main and production deployment. Do not commit before both approvals.
- [x] GA4 is intentionally deferred and disabled. This is not a deployment blocker. No GA4 or GTM installation in this release. Cloudflare zone settings and trading subdomains are outside this release.
- [ ] Preserve the approved prices, contact details and eight demos. Keep audit_reports, StrikeDock, raw backups, credentials, dist and .wrangler outside the commit.

### Proposed commit

Implement prerendered SEO, service guides and project-specific customer policies

Include the reviewed SEO candidate, policy copy, minimized enquiry form and release documentation. Use explicit file paths. Review git diff --cached --stat and git diff --cached --check before committing.

### Commercial decisions reflected in the candidate

The quotation defines pricing, payment milestones, source code ownership, revisions, support duration and delivery. NDAs are available by mutual agreement. Third-party costs are separate unless included. Additional scope may need a separate quote. Refunds depend on agreed terms, work, costs and applicable law. The WhatsApp form asks for service and project overview with optional broker name. The link transfers entries to WhatsApp before Send.

## Separate Cloudflare zone runbook — no zone changes authorized by website deployment

Use the existing algomarketplace.in zone. Record the current Worker deployment ID, Worker custom domains, DNS records, certificate state, SSL mode, rule priorities, bot preferences and overrides. Keep original values in a private administrator record. Do not edit the live trading subdomain. The public apex currently serves HTTP 200 over plain HTTP. HTTPS www returned 522. A timeout alone does not identify the exact bad origin or DNS setting.

1. **DNS → Records.** Verify the working apex is served by the existing Worker or proxied hostname. Leave the working apex binding intact. Inspect www for existing A, AAAA, CNAME, Worker custom domain and route entries. If proxied already, try the redirect rule first. If www is exclusively a redirect hostname and has no valid record, create a proxied A record with name www, IPv4 address 192.0.2.1 and TTL Auto. This is a placeholder for a redirect-only name. Set up the redirect before relying on this address. Do not add it alongside a conflicting CNAME or replace an active service. Resolve any conflicting binding with the owner first. [Cloudflare redirect-only DNS](https://developers.cloudflare.com/fundamentals/manage-domains/redirect-domain/) · [522 troubleshooting](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-522/)
2. **SSL/TLS → Edge Certificates.** Confirm an active edge certificate covers algomarketplace.in and www.algomarketplace.in. A redirect cannot repair a failed TLS handshake. If there is a real origin, check its TLS support before changing SSL mode. Do not downgrade it.
3. **Rules → Overview → Create rule → Redirect Rule** under Single Redirects. Name it Canonical website. Choose Custom filter expression and Edit expression. Use the following host-specific match to cover HTTP www, HTTPS www and HTTP apex in one rule.

```text
(http.host eq "www.algomarketplace.in") or ((http.host eq "algomarketplace.in") and (not ssl))
```

4. Under URL redirect choose Dynamic. Use this target expression, status **301**, and **Preserve query string** checked. Place the rule ahead of conflicting redirects. Never redirect the HTTPS apex back to www. Check Bulk Redirects, legacy Page Rules, redirecting Workers and origin redirects too.

```text
concat("https://algomarketplace.in", http.request.uri.path)
```

5. Deploy only after approval. Test all three variants with /pricing?ref=canonical-test. Each must land on https://algomarketplace.in/pricing?ref=canonical-test without looping. The apex HTTPS URL should return 200. A temporary 302 is an option for initial testing before switching to 301. [Single redirects](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/settings/) · [WWW example](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/)
6. **Always Use HTTPS** under SSL/TLS → Edge Certificates is zone-wide. The host-specific rule already addresses the website. Only enable the zone-wide alternative after checking every subdomain and approving that scope. If selected, retain the www rule, test for extra hops and avoid duplicate origin redirects. [Cloudflare HTTPS scope](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/)
7. **Security → Settings → filter by Bot traffic → AI Crawler and Agent access policies.** Inspect Search, Agent and Training separately. Set Search to Allow for the approved public pages. Preserve the intended training restrictions. Inspect the live /robots.txt before and after any change. Cloudflare may prepend managed groups when Enable Bot Preference Sync is on. Two permissive wildcard groups alone are not a conflict. A blocking group for a training bot does not prove a search bot is blocked.
8. If managed and repository rules actually disagree, first correct the managed search preference. If you want the repository as the sole source, transfer approved restrictions into the repository and review their edge enforcement before turning off Enable Bot Preference Sync or the equivalent managed robots setting. Disabling sync without that review could change training restrictions. Avoid overlapping contradictory groups. Verify the response has the intended effective groups and sitemap. [Managed robots](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/)
9. **AI Crawl Control → Crawlers.** Locate OAI-SearchBot, choose Allow if listed and blocked, and confirm no broader AI rule still blocks it. GPTBot is a separate preference. For Googlebot and bingbot check Security → Events and the zone's security rules for challenges or blocks affecting verified search crawlers. Review custom WAF rules, rate limiting and bot settings. Restrict any exception to the specific conflicting rule, verified identity, relevant hosts and public paths. Do not grant access based on a user-agent string alone or globally disable the firewall. [Cloudflare crawler management](https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/) · [Interaction with WAF](https://developers.cloudflare.com/ai-crawl-control/configuration/ai-crawl-control-with-waf/) · [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots)
10. Check robots, sitemap and pages using normal requests and the named agents. Then check actual crawler activity in Cloudflare, Search Console live inspection and Bing URL Inspection. A spoofed user-agent returning 200 cannot prove verified bot access.

## Webmaster accounts

### Google Search Console

1. Sign in to [Search Console](https://search.google.com/search-console/) with the business account. Open the property selector. Check for the existing domain property and request access from its owner before creating anything.
2. If absent, choose Add property → Domain. Enter algomarketplace.in without scheme or path. Select TXT and copy Google's exact value. A Google TXT record was previously visible. Keep existing verification records.
3. Cloudflare → DNS → Records → Add record → TXT. Set name @, content to the exact verification string, TTL Auto. Save, wait for DNS propagation and select Verify. Keep the verification record after success. [Google ownership verification](https://support.google.com/webmasters/answer/9008080)
4. After the new site is public, open Indexing → Sitemaps. Check for an existing submission. Submit https://algomarketplace.in/sitemap.xml once, or resubmit the updated version if needed. Confirm Success and check discovery over time. [Sitemap submission](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
5. Use URL Inspection → Test live URL on the homepage, a new service, pricing and a demo. Check accessible HTML, indexing permission and canonical selection when indexed. Request indexing for important new URLs. Review Page indexing, Core Web Vitals and Performance by query and landing page.

### Bing Webmaster Tools

1. Sign in to [Bing Webmaster Tools](https://www.bing.com/webmasters/). Check the site selector and existing permissions.
2. Choose Add a site → Import from Google Search Console if authorized. Select only the verified property and confirm the requested access. Otherwise add https://algomarketplace.in/ manually.
3. For manual DNS verification, use the exact CNAME host and target Bing supplies. Add it in Cloudflare DNS with Proxy status DNS only. Avoid appending the domain twice. Select Verify after propagation. Keep the record. [Bing verification options](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b)
4. After release, check Sitemaps for the imported URL before adding it. Submit the same sitemap if missing. Use URL Inspection for the homepage, /services, a demo and a new guide. Check crawl errors and index reports.

## GA4 and verification of real delivery

**Deferred by owner.** After separate account and privacy approval, update the privacy text and review the disabled analyticsEnabled switch in src/tracking.js before testing any new tag. Clean-browser testing found Cloudflare's beacon and a /cdn-cgi/rum request in production. No Google tag, GTM container or GA4 collection hit was observed. The unconfigured candidate generated no GA collection request for a test AI landing and WhatsApp click. The existing event hooks drop events when no tag or queue is present. Cloudflare performance telemetry does not establish receipt of these two events.

1. Open [Analytics](https://analytics.google.com/) → Admin. Check the account and property picker, Data streams and existing Tag Manager workspaces. Request appropriate access first. Do not install a second tag or create another property for an existing site.
2. Only if absent, create a GA4 property within the approved account. Pick the agreed reporting time zone and currency, such as India and INR. In Admin → Data streams → Add stream → Web, enter https://algomarketplace.in and the site name. Record the actual G- measurement ID privately. [GA4 setup](https://support.google.com/analytics/answer/14183469)
3. Approve the analytics disclosure, consent handling and data settings before enabling collection. Use one installation path. If there is an existing Google tag, use its gtag function. Otherwise reuse an approved GTM web container if available. If neither exists, obtain owner approval for one installation. Place the approved Google tag bootstrap in index.html before the application module, or install the GTM head and body snippets as instructed by Google. Do not add both routes. Do not embed credentials or API secrets. The queue must exist before trackEnquiries runs or the initial referral may be missed. Confirm consent behavior on first arrival.
4. For GTM only, configure the Google tag for the approved ID. Create Data Layer Variables for source, page_path, engine and landing_page. Create Custom Event triggers with exact names whatsapp_click and ai_referral. Create one GA4 Event tag per trigger. Map source and page_path for clicks, engine and landing_page for referrals. With direct gtag the app sends these commands itself. Do not duplicate them with another GA4 click tag. Confirm which branch fires if both gtag and dataLayer already exist. [Tag Manager events](https://support.google.com/tagmanager/answer/13034206)
5. In the web stream's Enhanced measurement settings, review automatic outbound links and form interactions. Avoid sending WhatsApp URLs, draft text, names, email addresses, phone numbers, tokens or private query parameters. Avoid duplicate pageviews on SPA navigation. Configure data redaction and event-scoped custom dimensions where appropriate. Do not use customer details for tests.
6. Use Tag Assistant or GTM Preview with an authorized test device, analytics consent granted and debug mode enabled. Visit /?utm_source=chatgpt.com in a fresh tab. This tests the source handling, not a genuine ChatGPT referral. Click one project enquiry button without sending a message. Repeat with a real referral when available. Test the contact handoff too because same-tab navigation can interrupt delivery.
7. Keep Network logs across navigation. Inspect GA4 g/collect or configured first-party collector requests. Verify the correct stream ID, event name, parameters, absence of sensitive URLs and one accepted request per action. Requests can be batched. A successful HTTP response alone is insufficient.
8. In the correct GA4 property open Admin → DebugView and Reports → Realtime. Verify both event names and expected values. Check for duplicates, denied consent behavior and accidental personal data. Capture redacted evidence of property, time, event and parameter values. If only a local push or network response is visible, record collection as unverified. [DebugView](https://support.google.com/analytics/answer/7201382)
9. Once verified, mark whatsapp_click as a key event if desired. It measures intent, not a sent message, qualified lead or sale. Keep ai_referral as acquisition context. Direct traffic and apps withholding referral information may not be attributable. Publish an approved GTM version only after review.

## Final deployment checklist

- [ ] Record approvals above, the currently active Cloudflare version and current production build command. Verify which Worker serves the domain. Do not assume Git HEAD is the live version.
- [ ] Review git status, git diff and the exact staged file list. Stage selected paths only. Check that the original eight terminal scripts and approved screenshots remain intact.
- [ ] Build from a clean checkout using the lockfile and a supported Node version. Local testing used Node 24. Run npm ci, npm run build, npm test, npm run lint and git diff --check. The build command must run the prerender step. Plain vite build is insufficient.
- [ ] Verify the Cloudflare build uses npm run build with development dependencies available, dist as the assets directory and the checked-in wrangler.toml with 404-page and drop-trailing-slash. No catch-all SPA rewrite. Check public/_headers and the actual resulting headers.
- [ ] On a preview version, verify the original package prices, contacts, navigation, policy text and 23 paths. The eight terminal scripts must match the reviewed originals. Check redirects for missing or conflicting routes. Verify GA4 remains disabled.
- [ ] Only after explicit approval commit, push to main and confirm the Cloudflare deployment status. Record the new commit and deployment version.

### Production acceptance after deployment

- [ ] Fetch the public sitemap and compare its URL set exactly against public/sitemap.xml. Check each of the 23 URLs with a direct GET and JavaScript disabled, then in a browser. Require HTTP 200, correct MIME type, substantive visible content, unique title and description, exact HTTPS canonical, indexable robots, working preview image, coherent JSON-LD and no unexpected challenge. Check eight simulation notices and rendered H1s.
- [ ] Confirm all four public crawler policies, sitemap discovery, redirects and query preservation. Confirm a random missing URL at the root and below /demos returns HTTP 404 with noindex. Verify HTTPS www, HTTP www and HTTP apex. Check that the trading subdomain was unaffected.
- [ ] Test navigation, service preselection, pricing, eight demo tabs, representative controls, screenshot loading, responsive layouts and WhatsApp destinations without sending a message. Inspect markup with [Schema.org Validator](https://validator.schema.org/) and applicable [Google Rich Results Test](https://search.google.com/test/rich-results) cases. Lack of a supported rich result is not a schema failure.
- [ ] Complete webmaster checks when account access permits. Keep GA4 deferred until separate approval. Record failures and actions separately. Monitor traffic, crawl errors and 404s after release.

## Rollback

1. Pause further releases if valid URLs fail, the homepage replaces missing pages, demos break, a redirect loops, sensitive information escapes or analytics sends personal data. Disable a problematic tag or redirect rule immediately when that is the isolated fault.
2. For a Worker regression use Cloudflare → Workers & Pages → algomarketplace-website → Deployments → previous known-good version → three dots → Rollback. Verify its deployment ID before confirming. See [Cloudflare rollback guidance](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/). If unavailable, rebuild the confirmed last-good Git revision with its own original build settings in a clean checkout.
3. Restore DNS, rules, managed robots policies, tag versions and build settings separately from the private change record when necessary. A Worker rollback does not restore zone settings. Cached 301s and HSTS may persist. Keep HTTPS available. Purge affected URLs only if stale.
4. Check the restored homepage, original six pages, eight demos, contacts and pricing. The earlier release had a six-URL sitemap and SPA fallback, so expect the older SEO behavior. Record the incident and obtain approval before any corrective Git revert or redeployment. Do not force-push or discard local work.
