import {describe,it,expect} from 'vitest';
import {processMessage,starterKnowledge,initialDialogue,PACK_TOPICS,topicContent,PACK_FAQ,bm25Best,detectCrisis} from '../src/index';
import type {DialogueContext} from '../src/index';
const one=(m:string,ctx:DialogueContext=initialDialogue)=>processMessage(m,starterKnowledge,ctx);
const q=(s:string)=>(s.match(/\?/g)||[]).length;

describe('knowledge pack 1',()=>{
 it('every pack topic has English and Kiswahili content with reply, step and question',()=>{
  for(const t of PACK_TOPICS)for(const l of ['en','sw'] as const){const c=topicContent[l][t.id];expect(!!c).toBe(true);expect(c.reflect.length).toBeGreaterThanOrEqual(1);expect(c.steps.length).toBeGreaterThanOrEqual(1);expect(c.questions.length).toBeGreaterThanOrEqual(1);}
 });
 it('recognises the new topics from natural messages',()=>{
  const cases:[string,string][]=[
   ['I get so nervous speaking in class and people judge me','social_anxiety'],['I keep having flashbacks since the accident','trauma'],
   ['I keep getting intrusive thoughts and checking the door again and again','ocd'],['I have to be perfect or I feel like a failure','perfectionism'],
   ['I have been hearing voices in my head','psychosis'],['I have not slept in days and I feel invincible','mania'],
   ['I am making myself vomit after meals','eating'],['I hate my body','body_image'],['I think I might be gay and I am scared to tell my family','identity'],
   ['I lost all my money on sportpesa','gambling'],['I cannot put my phone down, tiktok all night','screen_use'],['I am pregnant and so sad','postpartum'],
   ['I was diagnosed with diabetes last week','chronic_illness'],['I feel so guilty and ashamed before God','spiritual'],['my friend is depressed and I do not know how to help','helping_friend'],
   ['nina aibu kuongea darasani','social_anxiety'],['nasikia sauti kichwani','psychosis'],['nimeweka bet na nimepoteza','gambling']];
  for(const [m,t] of cases)expect(one(m).topics).toContain(t);
 });
 it('serious topics give a careful referral and show contacts, with no diet or clinical detail',()=>{
  for(const m of ['I have been hearing voices in my head','I am making myself vomit after meals','I have not slept in days and I feel invincible']){
   const r=one(m);expect(r.action).toBe('show_resources');expect(r.reply).toMatch(/doctor|clinic|counsellor/i);expect(r.reply).not.toMatch(/\d+\s?(kg|kcal|calories)/i);}
 });
 it('answers psychoeducation questions from the FAQ, then bridges back to the person',()=>{
  const r=one('what is depression?');expect(r.intent).toBe('factual_question');expect(r.reply).toMatch(/two weeks/);expect(r.reply).toMatch(/Would you like to talk/);
  expect(one('how do I know if I need a counsellor?').reply).toMatch(/two weeks/);
  expect(one('what is a panic attack').reply).toMatch(/peaks within minutes/);
  expect(one('Je, matatizo ya akili ni laana?').reply).toMatch(/Hapana/);
 });
 it('does not hijack ordinary messages or unrelated questions with the FAQ',()=>{
  expect(one('what is this app').intent).toBe('about');
  expect(one('I am stressed about exams').intent).not.toBe('factual_question');
  expect(bm25Best('what is the weather like today',PACK_FAQ)).toBe(undefined);
 });
 it('friend support gives safe guidance and contacts',()=>{
  const r=one('my friend is depressed and I do not know how to help');expect(r.reply).toMatch(/999 or 112|ask directly/i);expect(r.action).toBe('show_resources');
 });
 it('keeps one question per reply and never repeats across a conversation',()=>{
  let ctx:DialogueContext=initialDialogue;const seen=new Set<string>();
  for(const m of ['I am so nervous speaking in class','it is worse when people are watching','I avoid going to lectures','I cannot sleep before presentations']){const r=one(m,ctx);ctx=r.context!;expect(q(r.reply)).toBeLessThanOrEqual(1);expect(seen.has(r.reply)).toBe(false);seen.add(r.reply);}
 });
 it('postpartum harm-to-baby wording is treated as a crisis',()=>{
  expect(detectCrisis('I keep thinking I might hurt my baby',starterKnowledge.crisisPatterns).matched).toBe(true);
 });
});
