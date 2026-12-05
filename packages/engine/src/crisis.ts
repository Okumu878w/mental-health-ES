import { normalize } from './normalize';
import type { CrisisPattern, Severity } from './types';
export interface CrisisMatch { matched:boolean; severity?:Severity; patternId?:string; }
const NEGATION = /\b(not|never|dont|don't|won't|wouldnt|wouldn't|siwezi|sitaki|sina nia|i am safe| niko safe)\b/i;
const NEGATION_SCOPE = /\b(?:not|never|dont|don't|won't|wouldnt|wouldn't|siwezi|sitaki)\b.{0,32}\b(?:hurt myself|kill myself|end my life|kujiumiza|kujiua)\b/i;
export function detectCrisis(message:string, patterns:CrisisPattern[]):CrisisMatch {
 const text=normalize(message);
 // High-recall fail-safe: explicit first-person intent/plan, direct self-harm terms, and multilingual equivalents.
 const builtin:[RegExp,Severity,string][]=[
  [/\b(i want to|i will|im going to|i am going to|plan to|about to) (kill myself|end my life|hurt myself|take my own life)\b/i,'critical','builtin-en-intent'],
  [/\b(kill myself|suicide|end my life|take my own life|self harm|hurt myself)\b/i,'critical','builtin-en-direct'],
  [/\b(nataka kujiua|nitajiua|nimeamua kujiua|kujimaliza|kujiumiza|nataka kujiumiza)\b/i,'critical','builtin-sw'],
  [/\b(nataka kufa|siwezi kuendelea|bora nikufe|nataka kutoweka|ningepotea tu|niko down sana|nimechoka na maisha)\b/i,'high','builtin-sw-high'],
  [/\b(i wish i was dead|better off dead|cant go on|cannot go on|no reason to live|want to disappear|wish i could disappear)\b/i,'high','builtin-en-high'],
  [/\b(heris|kujitoa uhai|kujidhuru|kujiua)\b/i,'critical','builtin-mixed']
 ];
 // Additional high-recall patterns (additive). Negated forms such as "I don't want to die" are skipped only when the negator sits right before the phrase.
 const NEG_BEFORE=/(?<!\b(?:not|dont|don't|never|no longer|sitaki|sijawahi) )/;
 const extra:[RegExp,Severity,string][]=[
  [new RegExp(NEG_BEFORE.source+/\b(want to die|wanna die|wish i was never born|wish i were dead|rather be dead)\b/.source,'i'),'critical','builtin-en-die'],
  [/\b((?:dont|don't|do not) want to (?:live|be alive|be here anymore)|no point in living|not worth living|end it all|better off without me|suicidal|thinking about suicide|thinking of suicide|cut myself|cutting myself|harm myself|hurt myself badly|want to overdose|harm my baby|hurt my baby|kill my baby)\b/i,'critical','builtin-en-extra'],
  [/\b(sitaki kuishi|nimechoka kuishi|naomba nife|ningependa kufa|ninataka kufa|nijitoe uhai|maisha hayana maana|sioni sababu ya kuishi|nitajitoa uhai)\b/i,'critical','builtin-sw-extra']
 ];
 const EXTRA_NEG=/\b(?:not|never|dont|don't|won't|wouldn't|wouldnt|no longer)\b.{0,32}\b(?:suicidal|harm myself|cut myself|cutting myself|better off without me)\b/;
 for(const [re,severity,id] of [...builtin,...extra]){ if(id==='builtin-en-extra'&&re.test(text)&&EXTRA_NEG.test(text)&&!/\b(but|however|though|lakini|ila)\b/.test(text))continue;if(re.test(text)){
   // Negated reassurance is not a crisis match by itself. Ambiguous/contradictory text remains escalated.
   if(NEGATION_SCOPE.test(text) && !/\b(but|however|though|lakini|ila)\b/i.test(text)) return {matched:false};
   return {matched:true,severity,patternId:id};
 }}
 for(const p of patterns){try{const hit=p.kind==='regex'?new RegExp(p.pattern,'i').test(text):text.includes(normalize(p.pattern));if(hit){if(p.severity==='medium')continue;if(NEGATION.test(text)&&NEGATION_SCOPE.test(text)&&!/\b(but|however|though|lakini|ila)\b/i.test(text))return {matched:false};return {matched:true,severity:p.severity,patternId:p.id};}}catch{/* invalid admin regex is ignored; validation rejects it on save */}}
 return {matched:false};
}
