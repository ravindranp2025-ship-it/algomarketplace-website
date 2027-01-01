# AlgoMarketplace.in search implementation review

Local candidate, 1 January 2027. Base commit 2aada90. No production changes or search-engine submissions.

## Evidence and keyword choices

The starting point was the 30 December Antigravity report, its priority list and keyword CSV. The old scorecard predates the eight live demos, tablet navigation repair and removal of the scrolling performance claims and live trading link. Those fixes remain in place. No new ranking scores, volume estimates or difficulty ratings have been assigned.

The following are qualitative buying-intent hypotheses drawn from free public search results, competitor service pages and the actual packages. They do not represent Search Console query data.

| Audience and commercial query | More specific query | Primary destination | Buyer action |
| --- | --- | --- | --- |
| India, custom algo trading software development | hire a custom algo developer in India | / | Compare services |
| India and international, algo trading developer | TradingView Pine Script webhook developer for a broker API | /services | Choose a platform |
| India and international, Python algo trading development | custom Python trading scanner with broker integration | /python-algo-development | Specify data and handover |
| India, NIFTY options automation | compare Tradetron, Python and custom dashboards for NIFTY | /services | Choose a workflow |
| India, platform automation | Tradetron developer for NIFTY options automation | /tradetron-strategy-development | Check scope and price |
| India, custom automation | Python NIFTY options scanner with broker integration | /python-algo-development | Define data and integrations |
| India, interface development | custom NIFTY options monitoring dashboard | /trading-dashboard-development | Separate monitoring from execution |
| India, Tradetron strategy development | cost to code my Tradetron strategy | /tradetron-strategy-development | Confirm platform costs |
| International, MT5 EA development | hire an MQL5 developer for a custom Expert Advisor | /mt5-ea-development | Identify the platform and test environment |
| India, broker API integration | OpenAlgo integration for TradingView alerts | /broker-api-integration | Compare direct and shared integrations |
| India and international, backtesting software | custom Python historical replay and backtesting software | /python-algo-development | Define reproducible tests |
| India and international, custom trading dashboards | options scanner and order flow terminal developer | /trading-dashboard-development | Review prototype requirements |
| Mobile, algo trading dashboard | responsive trading dashboard vs dedicated Android or iOS app | /trading-dashboard-development | Separate web and mobile scope |
| Buying comparison, algo development pricing | Tradetron vs MT5 EA cost in rupees | /pricing | Compare fixed and custom packages |
| Evaluation, trading terminal demos | simulated options scanner and footprint chart demo | /portfolio | Try a demo and request similar software |
| Educational, request for quotation | what to include in an algo software project brief | /project-brief | Prepare anonymized acceptance examples |
| Contact, hire a developer | algo software development consultation WhatsApp | /contact | Review a draft or send email |
| Due diligence, development process | how trading software is tested before handover | /about | Review delivery steps |

### Competitive positioning

- [Tradetron](https://tradetron.tech/services/strategy-coded) describes platform-specific coding, testing and quotation. Our page pairs a scoped package with what to inspect during a paper run and what to price separately.
- [GreyStyle](https://greystyletrading.com/custom-development) and [TradexCodez](https://tradexcodez.com/mt5-ea-development/) distinguish platform work and custom coding. The MT5 page gives international buyers a concise checklist for symbols, server time and handover in addition to an INR price.
- [FNOTrader Labs](https://www.fnotrader.com/custom-development) covers terminals and multi-broker integrations. A useful distinction here is the direct path from a simulated, browser-only screen to an enquiry naming that exact interface. The dashboard guide separates mobile browser scope from a dedicated app.
- [Zerodha](https://zerodha.com/z-connect/kite/kite-connect-apis-for-programmatic-access) gives examples of API use beyond orders. The broker guide asks customers to distinguish read-only data from execution before discussing implementation.

These are opportunities relative to the pages sampled, not claims about every competitor. Backtesting, NIFTY options and mobile are covered in the closest buying guides to avoid repetitive near-identical pages. Check real queries and conversions before splitting these topics further.

## Search and answer discovery

| Before at 2aada90 | Local candidate |
| --- | --- |
| Six URL sitemap, generic HTML shell and a client-side pricing override | 23 canonical URLs, including 15 rendered React pages and eight standalone terminals |
| No JSON-LD, missing share image | Linked Organization and page graphs, breadcrumbs, service and fixed-price offers, item list, article and demo software descriptions, real social image |
| Every unknown route could return the homepage | Cloudflare local runtime returns HTTP 404 and a noindex page |
| Site claims included unverified speed, volume and retention figures | Factual scope and pricing, simulated chart labels, worked brief and testing questions |
| Form simulated success before opening a delayed popup | Explicit WhatsApp draft handoff with an email alternative |
| Single initial application bundle | Split route chunks, HTML before hydration, nonblocking font loading, lazy lower screenshots, long-lived hashed asset caching |

The eight demos use extensionless canonical addresses. Original .html addresses redirect in the local Cloudflare runtime. The build enhances titles, descriptions, schema and visible portfolio links without changing the embedded executable scripts. Source backups are outside the repository.

[OpenAI crawler guidance](https://developers.openai.com/api/docs/bots) distinguishes search from training. Keep training preferences independent of OAI-SearchBot access. [Google guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) emphasizes crawlable pages. The build generates an experimental /llms.txt directory. It is optional, with no ranking or citation guarantee.

## Checks and release handoff

Run npm ci, npm run build, npm test and npm run lint. Use the full npm build command in Cloudflare because plain vite build omits the prerender step. Publish dist using the repository Wrangler configuration. [Cloudflare static routing](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/) supports the generated .html files and 404 page.

Local checks passed on the candidate for all 23 paths, 41 distinct internal destinations, static metadata and graph consistency, XML parsing, four crawler user-agent simulations, and Chrome at 390, 768 and 1440 px. Mobile navigation, FAQ, package preselection, eight separate demo tabs, representative controls and enquiry drafts were checked. No messages were sent. The dependency audit reported zero known findings after compatible lockfile updates.

### Owner actions

1. Approve the final project-specific privacy, terms and cancellation text. No refund guarantee, tax rate or support promise has been added.
2. Check the Cloudflare zone. The public www hostname returned 522 and plain HTTP returned 200. Configure a permanent redirect to the HTTPS apex retaining path and query, with proxied DNS and valid TLS for www. Check Always Use HTTPS. Keep the live trading subdomain outside the redirect rule. Review managed robots and firewall rules for genuine crawlers.
3. Verify the domain in Google Search Console. A public Google verification TXT record exists but does not establish account access. Verify or import the site in Bing Webmaster Tools. Submit the production sitemap only after release and inspect representative URLs and crawl reports.
4. The live page showed Cloudflare Insights. No GA4 or GTM tag was detected. Check existing properties, containers and consent settings first. Use one collection path. The hooks are explicitly disabled pending separate account and privacy approval. No GA4 installation is part of this release. For GTM, map whatsapp_click with source and page_path, and ai_referral with engine and landing_page. Check that automatic outbound tracking does not send message URLs or count clicks twice. Configure the approved event as a key event if desired. A click is not proof of a sent enquiry.
5. Test analytics in preview or DebugView before relying on reports. Missing referrers cannot be recovered. Review referrals, landing pages, clicks and actual qualified leads separately.
6. After deployment check the public redirects, cache headers, robots response, sitemap, social previews and structured data with the Schema.org validator and applicable Google tests. Review real-user LCP, INP and CLS when sufficient traffic is available. Local Chrome observations do not establish field Core Web Vitals or rankings.
