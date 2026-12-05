import type { DialogueContext,DialogueState } from './types';
export const initialDialogue:DialogueContext={state:'greeting',knownFacts:[],greeted:false,consented:false};
export function nextDialogue(ctx:DialogueContext,event:'START'|'CONSENT'|'MESSAGE'|'SCREEN'|'ADVICE'|'REFER'|'END',facts:string[]=[]):DialogueContext{
 const transitions:Record<typeof event,DialogueState>={START:'consent',CONSENT:'free_talk',MESSAGE:'free_talk',SCREEN:'screening',ADVICE:'advice',REFER:'referral',END:'wrap_up'};
 const state=transitions[event];return {...ctx,state,greeted:ctx.greeted||event==='START',consented:ctx.consented||event==='CONSENT',knownFacts:[...new Set([...ctx.knownFacts,...facts])]};
}
