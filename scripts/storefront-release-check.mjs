// Advisory, read-only preflight. Run trusted base-branch code; GitHub enforces the merge on the server.
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const repo = 'SATRUDE/scanart-next';
const mark = 210424902;
function insist(ok, message) { if (!ok) throw new Error(message); }

export function inspectRelease(number, head, api) {
  insist(/^[1-9]\d{0,7}$/.test(String(number)) && /^[a-f0-9]{40}$/.test(head), 'Supply PR number and full lowercase head SHA.');
  const pr = api(`pulls/${number}`);
  insist(pr.number === Number(number) && pr.base.repo.id === 1210795334 && pr.base.repo.full_name === repo &&
    pr.base.ref === 'main' && pr.head.sha === head && pr.state === 'open' && pr.draft === false, 'Wrong repository, base, head or PR state.');
  insist(Number.isSafeInteger(pr.user?.id) && pr.user.id !== mark, 'An independent PR author is required.');
  const rules = api('rules/branches/main', true);
  const reviewRule = rules.find(r => r.type === 'pull_request' && r.parameters.require_code_owner_review &&
    r.parameters.dismiss_stale_reviews_on_push && r.parameters.require_last_push_approval && r.parameters.required_approving_review_count >= 1);
  insist(reviewRule, 'Native owner review and stale-review protection are not active.');
  const required = rules.filter(r => r.type === 'required_status_checks').flatMap(r => r.parameters.required_status_checks);
  insist(!required.some(c=>c.context==='wall/go-live'), 'The existing Wall rule is still active.');
  for (const [context,id] of [['check',15368],['Vercel',8329]]) {
    insist(required.some(c=>c.context===context && c.integration_id===id), 'Missing source-bound required check: '+context);
  }
  const owners = api(`contents/.github/CODEOWNERS?ref=${pr.base.sha}`);
  const lines = Buffer.from(owners.content,'base64').toString('utf8').split(/\r?\n/).map(s=>s.trim()).filter(s=>s && !s.startsWith('#'));
  insist(lines.length===1 && /^\*\s+@SATRUDE$/i.test(lines[0]), 'Base ownership must cover every path exclusively for Mark.');
  const reviews = api(`pulls/${number}/reviews?per_page=100`,true);
  const last = reviews.filter(r => r.user?.id === mark && r.user.type === 'User' &&
    ['DISMISSED','APPROVED','CHANGES_REQUESTED'].includes(r.state)).at(-1);
  insist(last?.state==='APPROVED' && last.commit_id===head, 'Mark’s current approval must name this exact head.');
  const runs = api(`commits/${head}/check-runs?check_name=check&filter=latest&per_page=100`);
  const ci = runs.check_runs.filter(r=>r.app?.id===15368 && r.name==='check' && r.head_sha===head);
  insist(runs.total_count===runs.check_runs.length && ci.length===1 && ci[0].status==='completed' && ci[0].conclusion==='success', 'Exact-head CI is missing, ambiguous or unsuccessful.');
  const [preview] = api(`deployments?sha=${head}&environment=Preview&per_page=1`);
  insist(preview?.sha===head && preview.environment==='Preview' && preview.creator?.id===35613825, 'Missing trusted Vercel preview for this head.');
  const [status] = api(`deployments/${preview.id}/statuses?per_page=1`);
  insist(status?.state==='success' && status.creator?.id===35613825 && status.environment==='Preview', 'Latest preview has not succeeded.');
  const fresh = api(`pulls/${number}`);
  insist(fresh.head.sha===head && fresh.base.sha===pr.base.sha && fresh.state==='open' && fresh.draft===false &&
    fresh.mergeable===true && fresh.mergeable_state==='clean', 'GitHub merge gate is blocked, changed or unknown.');
  return {repository:repo,pr:Number(number),head,reviewId:last.id,previewDeployment:preview.id};
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  try {
    const [number,head]=process.argv.slice(2);
    const result=inspectRelease(number,head,(route,paginate=false)=>{
      const args=['api',...(paginate?['--paginate','--slurp']:[]),`repos/${repo}/${route}`];
      const data=JSON.parse(execFileSync('gh',args,{encoding:'utf8',maxBuffer:8e6}));
      return paginate?data.flat():data;
    });
    console.log(JSON.stringify(result));
  } catch(e) { console.error(e.message); process.exitCode=1; }
}
