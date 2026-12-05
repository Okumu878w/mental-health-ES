import type { Rule } from './types';
export function runRules(initial:string[],rules:Rule[]):{facts:string[];fired:string[];explanation:{ruleId:string;reason:string}[]} {
 const facts=new Set(initial),fired:string[]=[],explanation:{ruleId:string;reason:string}[]=[];let changed=true,passes=0;
 const matches=(c:Rule['conditions'][number])=>'fact'in c?facts.has(c.fact):'any'in c?c.any.some(x=>facts.has(x)):c.all.every(x=>facts.has(x));
 while(changed&&passes++<rules.length+2){changed=false;for(const r of rules){if(fired.includes(r.id)||!r.conditions.every(matches))continue;const before=[...facts];facts.add(r.conclusion);fired.push(r.id);const triggered=before.filter(f=>r.conditions.some(c=>'fact'in c?c.fact===f:'any'in c?c.any.includes(f):c.all.includes(f)));explanation.push({ruleId:r.id,reason:`${triggered.join(', ')||'matching screening facts'} led to ${r.conclusion.replaceAll('_',' ')}.`});changed=true;}}
 return {facts:[...facts],fired,explanation};
}
