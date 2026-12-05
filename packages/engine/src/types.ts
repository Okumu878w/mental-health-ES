export type Severity = 'critical'|'high'|'medium';
export type Language = 'en'|'sw'|'sheng'|'mixed';
export interface CrisisPattern { id:string; pattern:string; language:Language; severity:Severity; kind:'phrase'|'regex'; reviewed_by:string; reviewed_at:string|null; needs_review:boolean; }
export interface Advice { id:string; title:string; body:string; topic:string; priority:number; source:string; reviewer:string; reviewed_at:string|null; active:boolean; needs_review:boolean; }
export interface Rule { id:string; conditions:Condition[]; conclusion:string; priority:number; citation:string; }
export type Condition = { fact:string } | { any:string[] } | { all:string[] };
export interface EngineKnowledge { crisisPatterns:CrisisPattern[]; lexicon:LexiconEntry[]; advice:Advice[]; rules:Rule[]; responses:ResponseEntry[]; faq:FAQEntry[]; }
export interface LexiconEntry { topic:string; phrase:string; language:Language; weight:number; }
export interface ResponseEntry { intent:string; topic:string; variants:string[]; tone:string; }
export interface FAQEntry { id:string; question:string; answer:string; keywords:string[]; }
export type Lang='en'|'sw';
export interface Pending { kind:'safety_check'|'offer_exercise'|'offer_check'|'topic_q'|'choose_topic'; exercise?:string; topic?:string }
export interface Memory { turns:number; topicCounts:Record<string,number>; lastTopic?:string; usedLines:string[]; askedQuestions:string[]; exercisesGiven:string[]; pending?:Pending; lang:Lang; checkOffered:number; safetyAsked:number; distress:number }
export interface EngineResult { suggestions?:string[]; action?:'open_check'|'show_resources'; context?:DialogueContext; language?:Lang; softRisk?:boolean; crisis:boolean; severity?:Severity; topics:string[]; intent:string; facts:string[]; firedRules:string[]; advice:Advice[]; explanation:{ruleId:string;reason:string}[]; reply:string; confidence:number; state:DialogueState; }
export type DialogueState='greeting'|'consent'|'free_talk'|'screening'|'advice'|'referral'|'wrap_up';
export interface DialogueContext { state:DialogueState; knownFacts:string[]; greeted:boolean; consented:boolean; memory?:Memory; }
