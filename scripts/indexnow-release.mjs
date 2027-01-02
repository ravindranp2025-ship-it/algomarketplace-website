import { execFileSync } from 'node:child_process';
import { liveSnapshot, submit } from './indexnow.mjs';

const repo = 'ravindranp2025-ship-it/algomarketplace-website';
const checkName = 'Workers Builds: algomarketplace-website';
const ref = 'refs/notes/indexnow';
const git = (args,input) => execFileSync('git',args,{input,encoding:'utf8'}).trim();

export function successful(check, sha) {
  return check?.app?.id === 85455 && check.name === checkName &&
    check.head_sha === sha && check.status === 'completed' && check.conclusion === 'success';
}

async function verifyDeployment(sha) {
  const head = git(['ls-remote','--exit-code','origin','refs/heads/main']).split(/\s/)[0];
  if (head !== sha || git(['rev-parse','HEAD']) !== sha) throw Error('Stale release');
  const r = await fetch('https://api.github.com/repos/' + repo + '/commits/' + sha +
    '/check-runs?check_name=' + encodeURIComponent(checkName),{
    headers:{Authorization:'Bearer ' + process.env.GITHUB_TOKEN},redirect:'error',
    signal:AbortSignal.timeout(15000)});
  if (!r.ok) throw Error('Cannot verify Cloudflare check: ' + r.status);
  const runs = (await r.json()).check_runs.filter(c=>c.app?.id===85455).sort((a,b)=>b.id-a.id);
  if (!successful(runs[0],sha)) throw Error('No successful production check for this revision');
}

// Git notes have their own history. Updating them does not change main or create a preview branch.
export function ledger(sha) {
  const anchor = git(['hash-object','-w','--stdin'],'algomarketplace.in/indexnow/v1');
  const note = ['notes','--ref=indexnow'];
  let state = {pages:{}};
  if (git(['ls-remote','--refs','origin',ref])) {
    git(['fetch','--no-tags','origin',ref+':'+ref]);
    state = JSON.parse(git([...note,'show',anchor]));
    if (state.schema !== 1 || !state.pages || Array.isArray(state.pages) ||
        typeof state.pages !== 'object' || Object.values(state.pages).some(h=>!/^[a-f0-9]{64}$/.test(h))) {
      throw Error('Invalid IndexNow state');
    }
  }
  async function save(next) {
    git(['-c','user.name=IndexNow','-c','user.email=github-actions[bot]@users.noreply.github.com',
      ...note,'add','-f','-F','-',anchor],JSON.stringify({schema:1,sha,...next}));
    git(['push','origin',ref+':'+ref]);
  }
  return {state,save};
}

async function run() {
  const {GITHUB_REPOSITORY,GITHUB_SHA,GITHUB_REF,GITHUB_TOKEN,GITHUB_ACTIONS,GITHUB_EVENT_NAME} = process.env;
  if (GITHUB_ACTIONS !== 'true' || GITHUB_REPOSITORY !== repo || GITHUB_REF !== 'refs/heads/main' ||
    !GITHUB_TOKEN || !['check_run','workflow_dispatch'].includes(GITHUB_EVENT_NAME)) {
    throw Error('Only the production GitHub workflow can submit');
  }
  await verifyDeployment(GITHUB_SHA);
  const {state,save} = ledger(GITHUB_SHA);
  const after = await liveSnapshot(state.pages);
  await verifyDeployment(GITHUB_SHA);
  const result = await submit({state,after,save,
    resume:GITHUB_EVENT_NAME==='workflow_dispatch' && process.env.RETRY_UNCERTAIN==='true',
  });
  console.log(JSON.stringify(result));
}

if (import.meta.main) await run();
