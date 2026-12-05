export * from './types'; export * from './normalize'; export * from './crisis'; export * from './retrieval'; export * from './rules'; export * from './screening'; export * from './dialogue'; export * from './templates'; export * from './knowledge'; export * from './lexicon'; export * from './content'; export * from './packs';
export { freshMemory, CRISIS_REPLY_EN, CRISIS_REPLY_SW } from './converse';
import {detectCrisis} from './crisis';import {converse,crisisResult} from './converse';import {looksSwahili} from './lexicon';import {starterKnowledge} from './knowledge';import type {EngineKnowledge,EngineResult,DialogueContext} from './types';import {initialDialogue} from './dialogue';
/**
 * Entry point. Crisis detection ALWAYS runs first and short-circuits everything else.
 * Pass the returned `context` back in on the next call so the engine remembers the conversation.
 */
export function processMessage(message:string,knowledge:EngineKnowledge=starterKnowledge,context:DialogueContext=initialDialogue):EngineResult {
 const crisis=detectCrisis(message,knowledge.crisisPatterns);
 if(crisis.matched)return crisisResult(context,crisis.severity,looksSwahili(message)?'sw':(context.memory?.lang??'en'));
 return converse(message,knowledge,context);
}
