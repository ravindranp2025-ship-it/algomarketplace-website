# IndexNow for AlgoMarketplace.in

## What runs

The public verification file is `public/41b50c8072661bab81372705b4b20f61.txt`. Its only content is the 32-character key. The expected live address is https://algomarketplace.in/41b50c8072661bab81372705b4b20f61.txt. It is a public ownership proof, independent of the CRM, Google, Turnstile and Cloudflare credentials.

The GitHub workflow `IndexNow after Cloudflare` listens for completed external checks. It accepts only a successful `Workers Builds: algomarketplace-website` check from Cloudflare app 85455 on the current GitHub main SHA. It rechecks the latest result and head before recording a submission. An old build, preview on a different SHA or failed build cannot qualify. Direct Wrangler deployments or dashboard rollbacks without a matching GitHub check do not automatically trigger this workflow.

This runs separately from deployment on a standard GitHub-hosted Linux runner in the public repository. No paid service, application dependency, long-lived token, Worker change or DNS change is required. Leave the workflow out of branch protection required checks. Its failures appear in Actions and do not roll back or block the website.

## Before the first approved release

1. In the project folder with Node 24.2+ and project dependencies installed, run `npm run build`, `npm test`, `npm run lint` and `node --test scripts/indexnow.test.mjs`. Tests use simulated HTTP responses and an isolated temporary local Git store. Run them outside the build job that publishes dist.
2. Run `node scripts/indexnow.mjs` to print the initial JSON batch offline. It reads dist only. At introduction it contains the 15 main pages and eight standalone demos from the canonical sitemap. Do not submit the JSON separately.
3. Ensure GitHub Actions allows checkout, setup-node and the standard GITHUB_TOKEN with checks read and contents write for the notes reference. Avoid running a second independent IndexNow sender. No repository secret is required.
4. After approval, release on main through the existing Cloudflare build. Check the public key URL returns HTTP 200 and only the exact key. Open GitHub Actions and confirm the first run. If no event arrives, verify the successful Cloudflare check, then use Run workflow on main once with the retry box unchecked.

## How changes are selected

The workflow verifies the deployed sitemap against public/sitemap.xml and checks every live canonical URL directly. A wrong key, incomplete response, redirect on a current page, unexpected host, noncanonical page or noindex directive stops the batch. The first run queues all URLs. Subsequent runs compare SHA-256 hashes of public HTML with the last acknowledged state. Line endings and Vite shared index bundle filenames are normalised. A script-only or stylesheet-only update that leaves indexed HTML unchanged does not trigger resubmission. Changes to metadata or prerendered markup count. A removed URL must also return 301, 308, 404 or 410. If a removed path still returns HTTP 200, resolve that separately before retrying.

One HTTPS POST goes to https://api.indexnow.org/indexnow for a nonempty batch. Only canonical public URLs and the public verification data are sent. The workflow serializes runs. An unchanged deployment sends nothing. IndexNow receipt does not guarantee crawling or indexing and does not replace Google Search Console.

## State, response history and recovery

Git notes at `refs/notes/indexnow` store the submission intent before the network request and the receipt afterwards. The history includes SHA, timestamp in Unix milliseconds, page hashes, public URLs, status and any cooldown. The notes do not update main or create a deployment branch. Preserve them across key rotations and repository migrations. Deleting the reference would make the next run look like the first deployment.

Review Actions logs or inspect a fetched copy with `git fetch origin refs/notes/indexnow` followed by `git log -p FETCH_HEAD`. Do not force-push or clear notes to retry.

- HTTP 200 means received. HTTP 202 means received pending key validation. Both advance the snapshot. Check Bing Webmaster Tools for processing.
- HTTP 429 retains the prior snapshot and enforces at least one hour of cooldown. A longer Retry-After value takes precedence, including an HTTP date. Other unsuccessful responses wait at least 15 minutes. Check the response, public key and sitemap. A later successful build or a manual run after the cooldown retries the outstanding changes. No automatic retry loop runs.
- A timeout or interrupted write can leave a pending intent. Check the previous Actions receipt and Bing before selecting the optional retry box. Only use it when the earlier submission was not received. The workflow will not automatically resend uncertain batches.
- If Cloudflare renames its check or changes its application ID, verify the new identity independently and update both the workflow gate and release script before resuming.
- To pause URL notifications, disable this workflow in GitHub Actions. No website rollback is needed.

[Protocol and key verification](https://www.indexnow.org/documentation) · [Bing setup](https://www.bing.com/indexnow/getstarted) · [GitHub check events](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#check_run)
