import { normalize } from './normalize';
import { runRules } from './rules';
import { bm25Best } from './retrieval';
import { PACK_FAQ, mergeById } from './packs';
import { exercises, phrases, topicContent } from './content';
import { durationMentioned, findTopics, intensity, looksSwahili, softRisk, whoMentioned } from './lexicon';
import type { DialogueContext, EngineKnowledge, EngineResult, Lang, Memory, Pending } from './types';
import { nextDialogue } from './dialogue';

export const CRISIS_REPLY_EN = 'Please talk to a person now. You do not have to manage this alone. Contact emergency services or one of the support services below. If you are in immediate danger, call 999 or 112.';
export const CRISIS_REPLY_SW = 'Tafadhali ongea na mtu sasa hivi. Huhitaji kubeba haya peke yako. Wasiliana na huduma za dharura au mojawapo ya huduma za msaada hapa chini. Ukiwa hatarini sasa hivi, piga 999 au 112.';

export const freshMemory = (): Memory => ({ turns: 0, topicCounts: {}, usedLines: [], askedQuestions: [], exercisesGiven: [], lang: 'en', checkOffered: 0, safetyAsked: 0, distress: 0 });

const hash = (s: string) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h; };

/** Deterministic variety: prefers lines not used recently, never random so tests are stable. */
function pick(list: string[], seed: number, mem: Memory): string {
  const fresh = list.filter((x) => !mem.usedLines.includes(x));
  const pool = fresh.length ? fresh : list;
  const line = pool[seed % pool.length];
  mem.usedLines.push(line);
  if (mem.usedLines.length > 60) mem.usedLines.splice(0, mem.usedLines.length - 60);
  return line;
}

const YES = /^(yes|yeah|yep|yup|ndio|ndiyo|eh|sawa|ok|okay|sure|please|go ahead|why not)\b/;
const NO = /^(no|nope|nah|hapana|la|not now|not really|no thanks|sio|sitaki|later)\b/;
const UNSURE = /^(not sure|maybe|sometimes|a little|kidogo|sijui|i dont know|i don't know|perhaps|kind of)\b/;
const HEDGE = /\b(sometimes|a little|kidogo|maybe|but|lakini|ila)\b/;

const URGENT = ['abuse', 'withdrawal', 'panic', 'dependence', 'psychosis', 'mania', 'eating', 'helping_friend'];
const SHOW_CONTACTS = ['abuse', 'withdrawal', 'dependence', 'psychosis', 'mania', 'eating', 'helping_friend', 'postpartum'];
const EXPLICIT_WITHDRAWAL = ['withdrawal', 'detox', 'when i stop', 'when i dont drink', "when i don't drink", 'seizure*', 'nikiacha', 'dalili za kuacha'];

const R = {
  greeting: /^(hi|hello|hey|hallo|hujambo|habari|mambo|niaje|sasa|vipi|jambo|good (morning|afternoon|evening))\b/,
  thanks: /\b(thanks|thank you|thx|asante|shukran)\b/,
  bye: /\b(bye|goodbye|see you|kwaheri|tutaonana|good night|nimeenda)\b/,
  about: /\b(what is this( app)?|what do you do|what can you do|how does this work|who are you|are you (a |an )?(bot|robot|human|real|person|ai|machine)|wewe ni nani|uko nani)\b/,
  privacy: /\b(privacy|private|confidential|anonymous|saved|store[sd]?|recorded|who can see|faragha|siri)\b/,
  contacts: /\b(contacts?|hotline|helpline|numbers?|who can i call|where can i get help|support options|nambari|naweza kupata msaada)\b/,
  check: /\b(wellbeing check|assessment|screening|questionnaire|quiz|uchunguzi|test me)\b/,
  listen: /\b(just (need|want) to (talk|vent|be heard)|need to vent|i just need to vent|nataka kuongea( tu)?|nataka kusema tu)\b/,
  exercise: /\b(breath(e|ing)|grounding|ground me|calm me|calm down|relax|tuliza|kutuliza|kupumua|pumua|wind.?down|brain dump|sort my list|help me plan|plan (my|today)|nisaidie kupanga|worry time|small thing|tiny|one small|jambo dogo|say it to|message someone|help me message|kumwambia|kumtumia|reach out to)\b/,
  info: /\b(what is|what are|what does|what's|whats|how do i know|is it normal|is it ok|why do i|why am i|difference between|signs of|symptoms of|how can i help|how do i help|nini maana|ni nini|nitajuaje|je,? )\b/,
  usesToCope: /\b(to cope|to relax|to forget|to numb|to sleep|ili kusahau|kupunguza mawazo)\b/,
};

function exerciseFor(text: string): string {
  if (/wind/.test(text)) return 'wind_down';
  if (/worry time/.test(text)) return 'worry_time';
  if (/ground|tuliza/.test(text)) return 'grounding';
  if (/breath|pumua|calm|relax/.test(text)) return 'breathing';
  if (/sort|plan|panga|brain/.test(text)) return 'brain_dump';
  if (/say it|message|kumwambia|kumtumia|reach/.test(text)) return 'reach_out';
  return 'tiny_step';
}

function deliverExercise(id: string, lang: Lang, mem: Memory) {
  const P = phrases[lang]; const ex = exercises[lang][id] ?? exercises[lang].tiny_step;
  if (!mem.exercisesGiven.includes(id)) mem.exercisesGiven.push(id);
  return `${P.exLead(ex.title)}\n\n${ex.lines.map((l, i) => `${i + 1}. ${l}`).join('\n')}\n\n${P.exTail}`;
}

const base = (mem: Memory, ctx: DialogueContext, facts: string[], over: Partial<EngineResult>): EngineResult => ({
  crisis: false, topics: [], intent: 'vent', facts, firedRules: [], advice: [], explanation: [], reply: '', confidence: 0.5,
  state: nextDialogue(ctx, 'MESSAGE', facts).state, language: mem.lang,
  context: { ...nextDialogue(ctx, 'MESSAGE', facts), memory: mem }, ...over,
});

export function crisisResult(ctx: DialogueContext, severity: 'critical' | 'high' | 'medium' | undefined, lang: Lang): EngineResult {
  const mem = { ...(ctx.memory ?? freshMemory()), pending: undefined, lang };
  return {
    crisis: true, severity, topics: [], intent: 'help_now', facts: ['crisis'], firedRules: [], advice: [], explanation: [],
    reply: lang === 'sw' ? CRISIS_REPLY_SW : CRISIS_REPLY_EN, confidence: 1, state: 'referral', language: lang, action: 'show_resources',
    context: { ...ctx, state: 'referral', memory: mem },
  };
}

export function converse(message: string, knowledge: EngineKnowledge, ctx: DialogueContext): EngineResult {
  const mem: Memory = JSON.parse(JSON.stringify(ctx.memory ?? freshMemory()));
  mem.turns += 1;
  const raw = message.trim(), text = normalize(raw), words = text.split(' ').filter(Boolean);
  if (looksSwahili(raw)) mem.lang = 'sw'; else if (words.length >= 4) mem.lang = 'en';
  const L = mem.lang, P = phrases[L], T = topicContent[L];
  const seed = hash(text) + mem.turns * 7;
  const pending: Pending | undefined = mem.pending; mem.pending = undefined;
  const yesNo = (re: RegExp) => re.test(text);

  // ---- 1. Answers to something we asked last turn ----
  if (pending?.kind === 'safety_check') {
    if (yesNo(UNSURE) || (yesNo(YES) && !yesNo(NO)) || (yesNo(NO) && HEDGE.test(text))) return crisisResult({ ...ctx, memory: mem }, 'high', L);
    if (yesNo(NO)) {
      const c = T[pending.topic || mem.lastTopic || 'general'] ?? T.general;
      const q = c.questions.find((x) => !mem.askedQuestions.includes(x)) ?? P.fallbackQ;
      mem.askedQuestions.push(q); mem.pending = { kind: 'topic_q', topic: pending.topic || mem.lastTopic };
      return base(mem, ctx, [], { intent: 'safety_check_answer', reply: `${P.safetyNo}\n\n${q}`, suggestions: c.chips?.slice(0, 3), confidence: 0.8 });
    }
  }
  if (pending?.kind === 'offer_exercise' && pending.exercise) {
    if (yesNo(YES)) return base(mem, ctx, [], { intent: 'exercise', reply: deliverExercise(pending.exercise, L, mem), suggestions: L === 'sw' ? ['Kidogo nafuu', 'Bado nina wasiwasi'] : ['A bit better', 'Still tense'], confidence: 0.9 });
    if (yesNo(NO)) { mem.pending = { kind: 'topic_q', topic: pending.topic }; return base(mem, ctx, [], { intent: 'declined', reply: `${P.declined} ${P.fallbackQ}`, confidence: 0.8 }); }
  }
  if (pending?.kind === 'offer_check') {
    if (yesNo(YES)) return base(mem, ctx, [], { intent: 'screening', reply: P.openCheck, action: 'open_check', confidence: 0.9 });
    if (yesNo(NO)) { mem.pending = { kind: 'topic_q', topic: mem.lastTopic }; return base(mem, ctx, [], { intent: 'declined', reply: `${P.declined} ${P.fallbackQ}`, confidence: 0.8 }); }
  }

  // ---- 2. Topics, slots, signals ----
  let hits = findTopics(raw, knowledge.lexicon);
  const names = hits.map((h) => h.topic);
  const substance = names.some((n) => ['alcohol', 'drugs', 'dependence'].includes(n));
  const wh = hits.find((h) => h.topic === 'withdrawal');
  if (wh && !substance && !wh.phrases.some((p) => EXPLICIT_WITHDRAWAL.includes(p))) hits = hits.filter((h) => h.topic !== 'withdrawal'); // "I'm shaking, so nervous" is not alcohol withdrawal
  const found = hits.map((h) => h.topic);
  const level = intensity(raw);
  const noTopic = found.length === 0;

  // ---- 3. Conversational intents (only when no emotional topic is present, or message is a request) ----
  const quick = (intent: string, reply: string, extra: Partial<EngineResult> = {}) => base(mem, ctx, [], { intent, reply, confidence: 0.9, ...extra });
  if (R.contacts.test(text)) return quick('contacts', P.resources, { action: 'show_resources', suggestions: [P.checkChip] });
  if (R.check.test(text)) { mem.checkOffered += 1; return quick('screening', P.openCheck, { action: 'open_check' }); }
  if (R.exercise.test(text)) { mem.lastTopic = mem.lastTopic ?? 'general'; return quick('exercise', deliverExercise(exerciseFor(text), L, mem), { suggestions: L === 'sw' ? ['Kidogo nafuu', 'Bado nina wasiwasi'] : ['A bit better', 'Still tense', P.checkChip] }); }
  if (noTopic && words.length <= 14) {
    if (R.about.test(text)) return quick('about', P.about, { suggestions: ['Stress or workload', 'Low mood', 'I just need to vent'] });
    if (R.privacy.test(text) && (/\?/.test(raw) || /^(is|are|do|does|will|can|who)\b/.test(text))) return quick('factual_question', P.privacy);
    if (R.bye.test(text)) return quick('goodbye', pick(P.bye, seed, mem));
    if (R.thanks.test(text) && words.length <= 6) { mem.pending = { kind: 'topic_q', topic: mem.lastTopic }; return quick('thanks', pick(P.thanks, seed, mem)); }
    if (R.greeting.test(text) && words.length <= 4) return quick('greeting', pick(P.greet, seed, mem), { suggestions: topicContent[L].general.chips });
    if (R.listen.test(text)) { mem.pending = { kind: 'topic_q', topic: mem.lastTopic }; return quick('listen', pick(mem.turns > 2 ? P.listenFollow : P.listen, seed, mem)); }
  }
  // Psychoeducation: "what is depression?", "how do I know if I need a counsellor?" -> sourced FAQ first, then a gentle bridge back to the person.
  if (/\?/.test(raw) || R.info.test(text)) {
    const faq = bm25Best(raw, mergeById(knowledge.faq, PACK_FAQ));
    if (faq && (noTopic || R.info.test(text))) {
      mem.lastTopic = found[0] ?? mem.lastTopic; mem.pending = { kind: 'topic_q', topic: mem.lastTopic };
      return quick('factual_question', `${faq.answer}\n\n${L === 'sw' ? 'Je, ungependa kuzungumzia jinsi hili linavyohusiana na unachopitia?' : 'Would you like to talk about how this fits with what you are going through?'}`, { suggestions: L === 'sw' ? ['Ndiyo', 'Hapana'] : [P.yesChip, P.noChip, P.contactsChip] });
    }
  }

  // ---- 4. Choose primary topic ----
  const elaboration = noTopic && !!mem.lastTopic && words.length <= 12;
  let primary = found.find((t) => URGENT.includes(t)) ?? found.find((t) => t === mem.lastTopic && hits.find((h) => h.topic === t)!.score >= hits[0].score) ?? found[0];
  if (!primary) primary = elaboration ? mem.lastTopic! : 'general';
  const c = T[primary] ?? T.general;

  // ---- 5. Rule engine over everything learned so far (chat now feeds the rules) ----
  const f = new Set<string>(ctx.knownFacts.filter((x) => !x.startsWith('crisis')));
  for (const t of found) f.add(`topic_${t}`);
  if (found.includes('low_mood') || found.includes('self_worth')) f.add('low_mood');
  if (found.includes('anxiety') || found.includes('panic')) f.add('anxiety');
  if (found.includes('sleep')) f.add('poor_sleep');
  if (found.includes('stress') || ((found.includes('exams') || found.includes('money') || found.includes('work')) && level >= 1)) f.add(level >= 2 ? 'stress_high' : 'stress_moderate');
  if (found.includes('withdrawal')) { f.add('withdrawal'); f.add('alcohol_high'); }
  if (found.includes('dependence')) { f.add('cant_cut_down'); f.add('cravings'); f.add('alcohol_hazardous'); }
  if (R.usesToCope.test(text) && substance) f.add('uses_to_cope');
  const out = runRules([...f], knowledge.rules);
  const advicePool = knowledge.advice.filter((a) => out.facts.includes(a.id) && a.priority <= 1 && !mem.usedLines.includes(`advice:${a.id}`)).sort((a, b) => a.priority - b.priority);
  const lead = advicePool[0];

  // ---- 6. Memory update ----
  for (const t of found) mem.topicCounts[t] = (mem.topicCounts[t] ?? 0) + 1;
  const firstMention = !(mem.topicCounts[primary] > 1) && !elaboration;
  if (primary !== 'general') mem.lastTopic = primary;
  const lowish = ['low_mood', 'self_worth', 'loneliness'].includes(primary);
  mem.distress = Math.max(0, mem.distress + (lowish ? 1 : 0) + (level === 2 ? 1 : 0) - (found.length === 0 ? 1 : 0));
  const risky = softRisk(raw) || (mem.distress >= 3 && mem.safetyAsked === 0);

  const result = (reply: string, extra: Partial<EngineResult> = {}) => {
    const rank = (a: { priority: number }) => a.priority;
    const advice = knowledge.advice.filter((a) => out.facts.includes(a.id)).sort((a, b) => rank(a) - rank(b));
    return base(mem, ctx, [...f], {
      topics: found, intent: /\b(what should i|advice|help me|nisaidie)\b/.test(text) ? 'advice' : elaboration ? 'elaboration' : 'vent',
      firedRules: out.fired, explanation: out.explanation, advice, reply, softRisk: risky || undefined,
      confidence: found.length ? Math.min(0.95, 0.55 + found.length * 0.12) : elaboration ? 0.5 : 0.25, ...extra,
    });
  };

  // ---- 7. Compose reply: acknowledge -> (safety check | exercise/step) -> exactly one question ----
  const extraAck = L === 'en' ? knowledge.responses.filter((r) => r.topic === primary && r.intent === 'vent').flatMap((r) => r.variants) : [];
  const ackLines = [...c.reflect, ...extraAck];
  let ack = elaboration ? pick(P.elaborate, seed, mem) : pick(ackLines, seed, mem);
  if (!elaboration && level === 2 && !['grief', 'abuse', 'panic'].includes(primary)) ack += ' ' + pick(P.highIntensity, seed + 1, mem);
  else if (firstMention && c.validate.length) ack += ' ' + pick(c.validate, seed + 2, mem);
  const who = whoMentioned(raw, L), dur = durationMentioned(raw);
  if (who && !mem.usedLines.includes(`who:${who}`) && ['relationships', 'family', 'stress', 'anger', 'loneliness', 'low_mood', 'work', 'exams'].includes(primary)) { ack += ' ' + P.who(who); mem.usedLines.push(`who:${who}`); }
  if (dur && !elaboration && !mem.usedLines.includes(`dur:${primary}`)) { ack += ' ' + P.duration(dur); mem.usedLines.push(`dur:${primary}`); }

  if (risky && mem.safetyAsked < 2) {
    mem.safetyAsked += 1; mem.pending = { kind: 'safety_check', topic: primary };
    return result(`${ack}\n\n${P.safetyAsk}`, { suggestions: [P.yesChip, P.noChip, P.notSure], action: 'show_resources', intent: 'safety_check' });
  }

  const parts: string[] = [ack];
  const needsImmediateExercise = primary === 'panic' || (level === 2 && !!c.exercise && ['anxiety', 'anger', 'stress'].includes(primary));
  const exerciseNew = !!c.exercise && !mem.exercisesGiven.includes(c.exercise);
  if (needsImmediateExercise && exerciseNew) {
    return result(`${ack}\n\n${deliverExercise(c.exercise!, L, mem)}`, { suggestions: L === 'sw' ? ['Kidogo nafuu', 'Bado nina wasiwasi'] : ['A bit better', 'Still tense', P.contactsChip] });
  }

  if (lead && L === 'en' && !(primary === 'withdrawal' && lead.id === 'advice_medical_supervision')) {
    parts.push(`${P.rule} ${lead.body}`); mem.usedLines.push(`advice:${lead.id}`);
  } else {
    const adviceReq = /\b(how (do|can) i|what should i|nifanyeje)\b/.test(text);
    const step = c.steps.find((s) => !mem.usedLines.includes(s)) ?? (adviceReq ? c.steps[0] : undefined);
    if (step) { parts.push(step); mem.usedLines.push(step); }
  }

  const unaskedQ = c.questions.find((q) => !mem.askedQuestions.includes(q));
  const mayOfferCheck = mem.turns >= 4 && mem.checkOffered === 0 && primary !== 'general' && !URGENT.includes(primary);
  const mayOfferEx = exerciseNew && (mem.topicCounts[primary] ?? 0) >= 2 && !URGENT.includes(primary) && !mem.usedLines.includes(`offered:${c.exercise}`);
  let chips = c.chips?.slice(0, 4);
  if (mayOfferCheck) {
    mem.checkOffered += 1; mem.pending = { kind: 'offer_check' }; parts.push(P.offerCheck); chips = [P.yesChip, P.noChip];
  } else if (mayOfferEx) {
    const ex = exercises[L][c.exercise!]; mem.usedLines.push(`offered:${c.exercise}`); mem.pending = { kind: 'offer_exercise', exercise: c.exercise, topic: primary }; parts.push(P.offerEx(ex.title)); chips = [P.yesChip, P.noChip];
  } else {
    const q = unaskedQ ?? (primary === 'general' ? P.fallbackQ : P.wrapQ);
    mem.askedQuestions.push(q); mem.pending = { kind: primary === 'general' ? 'choose_topic' : 'topic_q', topic: primary }; parts.push(q);
    if (primary === 'general' && !elaboration) chips = T.general.chips;
  }
  if (SHOW_CONTACTS.includes(primary)) return result(parts.join('\n\n'), { action: 'show_resources', suggestions: chips });
  return result(parts.join('\n\n'), { suggestions: chips });
}
