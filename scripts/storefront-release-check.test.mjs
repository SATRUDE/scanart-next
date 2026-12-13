import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync,readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { inspectRelease } from './storefront-release-check.mjs';

const head='a'.repeat(40), base='b'.repeat(40), pr=17;
const proposed=JSON.parse(readFileSync(new URL('../docs/github-release/ruleset.example.json',import.meta.url)));
const owners=readFileSync(new URL('../docs/github-release/CODEOWNERS.example',import.meta.url));
function fixture(){
  const pull={number:pr,state:'open',draft:false,user:{id:27},head:{sha:head},base:{ref:'main',sha:base,repo:{id:1210795334,full_name:'SATRUDE/scanart-next'}},mergeable:true,mergeable_state:'clean'};
  const review={user:{type:'User',id:210424902},id:98,state:'APPROVED',commit_id:head};
  const run={app:{id:15368},name:'check',head_sha:head,status:'completed',conclusion:'success'};
  const rules=structuredClone(proposed.rules);
  const preview={id:12,sha:head,environment:'Preview',creator:{id:35613825}};
  const status={state:'success',environment:'Preview',creator:{id:35613825}};
  const data={
    'pulls/17':pull,'rules/branches/main':rules,
    ['contents/.github/CODEOWNERS?ref='+base]:{content:owners.toString('base64')},
    'pulls/17/reviews?per_page=100':[review],
    ['commits/'+head+'/check-runs?check_name=check&filter=latest&per_page=100']:{total_count:1,check_runs:[run]},
    ['deployments?sha='+head+'&environment=Preview&per_page=1']:[preview],
    'deployments/12/statuses?per_page=1':[status]
  };
  return {pull,review,run,rules,preview,status,data};
}
describe('cloud storefront release preflight',()=>{
  for (const [reason,change] of Object.entries({
    ownerAuthor:f=>f.pull.user.id=210424902,wrongPR:f=>f.pull.number++,wrongRepo:f=>f.pull.base.repo.id++,
    draft:f=>f.pull.draft=true,newHead:f=>f.pull.head.sha=base,otherBranch:f=>f.pull.base.ref='other',
    noReview:f=>f.data['pulls/17/reviews?per_page=100']=[],dismissed:f=>f.review.state='DISMISSED',
    stale:f=>f.review.commit_id=base,wrongReviewer:f=>f.review.user.id++,rejected:f=>f.review.state='CHANGES_REQUESTED',
    missingRules:f=>f.rules.length=0,wallActive:f=>f.rules.at(-1).parameters.required_status_checks.push({context:'wall/go-live'}),
    wrongCheckIssuer:f=>f.rules.at(-1).parameters.required_status_checks[1].integration_id++,
    ownerOverride:f=>f.data['contents/.github/CODEOWNERS?ref='+base].content=Buffer.from('* @SATRUDE\n/scripts @other').toString('base64'),
    skippedCI:f=>f.run.conclusion='skipped',failedCI:f=>f.run.conclusion='failure',wrongCIhead:f=>f.run.head_sha=base,
    missingPreview:f=>f.preview.sha=base,failedPreview:f=>f.status.state='failure',wrongPreviewIssuer:f=>f.status.creator.id++,
    unknownGate:f=>f.pull.mergeable=null,conflict:f=>f.pull.mergeable_state='dirty'
  })) it('blocks '+reason,()=>{const f=fixture();change(f);expect(()=>inspectRelease(pr,head,r=>f.data[r])).toThrow();});
  it('fails if the head moves on the final read',()=>{
    const f=fixture();let reads=0;
    expect(()=>inspectRelease(pr,head,r=>r==='pulls/17' && ++reads===2?{...f.pull,head:{sha:base}}:f.data[r])).toThrow();
  });
  it('runs the CLI using only GitHub reads, with no local Wall or deploy service',()=>{
    const dir=mkdtempSync(path.join(tmpdir(),'scanart-native-'));
    try {
      writeFileSync(path.join(dir,'gh'),`#!/usr/bin/env node
const args=process.argv.slice(2),route=args.pop(),prefix='repos/SATRUDE/scanart-next/';
if(!route.startsWith(prefix)||!['api','api --paginate --slurp'].includes(args.join(' ')))process.exit(1);
const value=JSON.parse(process.env.FIXTURE)[route.slice(prefix.length)];
if(value===undefined)process.exit(1);
console.log(JSON.stringify(args.length===3?[[],value]:value));
`,{mode:0o700});
      const output=execFileSync(process.execPath,[path.resolve('scripts/storefront-release-check.mjs'),'17',head],{
        cwd:dir,env:{PATH:dir+':'+process.env.PATH,FIXTURE:JSON.stringify(fixture().data)},encoding:'utf8'});
      expect(JSON.parse(output)).toMatchObject({pr:17,head,reviewId:98,previewDeployment:12});
    } finally {rmSync(dir,{recursive:true,force:true});}
  });
});
