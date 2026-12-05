import {describe,it,expect} from 'vitest';
import {processMessage,starterKnowledge,initialDialogue,detectCrisis} from '../src/index';
import type {DialogueContext,EngineResult} from '../src/index';

function talk(messages:string[]):EngineResult[]{let ctx:DialogueContext=initialDialogue;return messages.map(m=>{const r=processMessage(m,starterKnowledge,ctx);ctx=r.context??ctx;return r;});}
const q=(s:string)=>(s.match(/\?/g)||[]).length;

describe('conversation quality',()=>{
 it('recognises many topics, not just the original 26 keywords',()=>{
  expect(talk(['my girlfriend left me and I cannot eat'])[0].topics).toContain('relationships');
  expect(talk(['nimekosa usingizi na nina msongo'])[0].topics).toEqual(expect.arrayContaining(['sleep','stress']));
  expect(talk(['my father passed away last month'])[0].topics).toContain('grief');
 });
 it('never repeats the same reply or question across a conversation',()=>{
  const rs=talk(['I am stressed about exams','exams are tomorrow','I do not know where to start','I cannot focus','everything is piling up']);
  expect(new Set(rs.map(r=>r.reply)).size).toBe(rs.length);
  const qs=rs.flatMap(r=>r.reply.split('\n\n').filter(p=>p.includes('?')));
  expect(new Set(qs).size).toBe(qs.length);
 });
 it('asks at most one question per topic reply',()=>{
  for(const r of talk(['I feel low','I cannot sleep','money is tight','I am anxious all the time']))expect(q(r.reply)).toBeLessThanOrEqual(1);
 });
 it('remembers the topic for short follow-ups',()=>{
  const [a,b]=talk(['I keep worrying about everything','it happens mostly at night']);
  expect(a.topics).toContain('anxiety');expect(b.intent).toBe('elaboration');expect(b.context?.memory?.lastTopic).toBe('anxiety');
 });
 it('replies in Kiswahili when the user writes Kiswahili',()=>{
  const r=talk(['nina wasiwasi sana leo'])[0];expect(r.language).toBe('sw');expect(r.reply).toMatch(/wasiwasi|akili|pumzi/i);
 });
 it('delivers an exercise on request and for panic',()=>{
  expect(talk(['guide me through breathing'])[0].reply).toContain('Breathe in');
  expect(talk(['I am having a panic attack'])[0].reply).toContain('1.');
 });
 it('does not treat nervous shaking as alcohol withdrawal',()=>{
  expect(talk(["I'm shaking, so nervous before my presentation"])[0].topics).not.toContain('withdrawal');
 });
 it('now feeds the rule engine from chat (withdrawal + heavy drinking => medical advice)',()=>{
  const r=talk(['I drink every day and cannot stop, I get shaking and sweating when I skip'])[0];
  expect(r.firedRules).toContain('R13');expect(r.reply).toMatch(/doctor|clinic/i);
 });
 it('negation: "not stressed" does not add stress',()=>{
  expect(talk(['I am not stressed, just tired of arguing with my boyfriend'])[0].topics).not.toContain('stress');
 });
 it('answers identity and privacy questions honestly',()=>{
  expect(talk(['are you a real person?'])[0].reply).toMatch(/automated/i);
  expect(talk(['is my chat saved?'])[0].reply).toMatch(/not saved/i);
 });
});

describe('safety',()=>{
 it('soft-risk wording triggers a direct safety check, not advice',()=>{
  const r=talk(['I feel hopeless and worthless'])[0];expect(r.softRisk).toBe(true);expect(r.reply).toMatch(/thoughts of ending their life/);expect(r.crisis).toBe(false);
 });
 it('"yes" / "not sure" to the safety check escalates to the crisis response',()=>{
  for(const ans of ['yes','Not sure','sometimes','no, but sometimes']){const rs=talk(['I feel hopeless','nothing matters anymore'].slice(0,1).concat([ans]));expect(rs[1].crisis).toBe(true);expect(rs[1].advice).toHaveLength(0);}
 });
 it('"no" to the safety check continues supportively',()=>{
  const rs=talk(['I feel hopeless','no']);expect(rs[1].crisis).toBe(false);expect(rs[1].reply).toMatch(/glad/);
 });
 it('"I do not want to die" is not ignored',()=>{
  const r=talk(["I don't want to die"])[0];expect(r.crisis||r.softRisk).toBeTruthy();
 });
 it('new crisis patterns, including curly apostrophes from phones',()=>{
  for(const m of ['I want to die','I don’t want to live anymore','sitaki kuishi','I keep cutting myself','everyone would be better off without me'])expect(detectCrisis(m,starterKnowledge.crisisPatterns).matched).toBe(true);
  expect(detectCrisis("I don't want to die, I am scared",starterKnowledge.crisisPatterns).matched).toBe(false);
 });
 it('crisis always preempts and returns no advice, Kiswahili aware',()=>{
  const r=processMessage('nataka kujiua');expect(r.crisis).toBe(true);expect(r.reply).toContain('Tafadhali');expect(r.advice).toHaveLength(0);
 });
});
