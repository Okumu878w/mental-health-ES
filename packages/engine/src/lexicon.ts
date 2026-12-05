import { normalize } from './normalize';
import type { LexiconEntry, Language } from './types';
import { PACK_ROWS } from './packs';

/**
 * Built-in lexicon. A trailing "*" means "prefix match" (stress* matches stressed, stressful...).
 * Entries are merged with whatever is stored in Supabase `lexicon`, so admins can still add phrases.
 * All phrases are starter content and need counsellor / community review (Sheng changes fast).
 */
type Row = [topic: string, lang: Language, weight: number, phrases: string[]];

const ROWS: Row[] = [
  // ---- English ----
  ['stress', 'en', 2, ['stress*', 'overwhelm*', 'too much', 'pressure', 'burnt out', 'burned out', 'burnout', 'swamped', 'drowning', 'cant cope', "can't cope", 'struggling', 'snowed under', 'under pressure', 'piling up', 'too many things']],
  ['sleep', 'en', 3, ['sleep*', 'insomnia', 'cant sleep', "can't sleep", 'awake all night', 'up all night', 'nightmare*', 'tossing and turning', 'oversleep*', 'exhausted', 'fatigue', 'tired all the time']],
  ['exams', 'en', 3, ['exam*', 'finals', 'deadline*', 'assignment*', 'thesis', 'dissertation', 'grades', 'marks', 'failing', 'retake', 'supplementary', 'revision', 'revise', 'lecturer*', 'coursework', 'gpa', 'semester', 'cat', 'cats', 'my studies', 'studying']],
  ['money', 'en', 3, ['money', 'rent', 'fees', 'broke', 'loan*', 'helb', 'debt*', 'bills', 'afford', 'hungry', 'no food', 'bus fare', 'fare', 'budget', 'upkeep', 'unemployed', 'jobless', 'financial', 'cant pay', "can't pay", 'owe', 'skip meals', 'skipping meals', 'skip lunch']],
  ['relationships', 'en', 3, ['breakup', 'break up', 'broke up', 'girlfriend', 'boyfriend', 'partner', 'dating', 'crush', 'cheat*', 'relationship*', 'heartbreak', 'heartbroken', 'divorce', 'wife', 'husband', 'situationship', 'rejected', 'my ex']],
  ['family', 'en', 3, ['family', 'mum', 'mom', 'mother', 'dad', 'father', 'parents', 'sibling*', 'brother', 'sister', 'guardian', 'at home', 'relatives', 'in laws', 'need space']],
  ['loneliness', 'en', 3, ['lonely', 'loneliness', 'alone', 'no friends', 'isolated', 'nobody', 'no one to talk', 'left out', 'homesick', 'miss home', 'no one understands']],
  ['low_mood', 'en', 3, ['sad', 'hopeless', 'depress*', 'feel down', 'feeling down', 'am down', 'im down', 'empty', 'numb', 'cry', 'crying', 'cried', 'no motivation', 'unmotivated', 'nothing matters', 'miserable', 'dont enjoy', "don't enjoy", 'no energy', 'lost interest', 'unhappy', 'low mood']],
  ['anxiety', 'en', 3, ['anxious', 'anxiety', 'worry', 'worried', 'worrying', 'nervous', 'on edge', 'scared', 'afraid', 'fear*', 'overthink*', 'racing thoughts', 'mind races', 'mind is racing', 'restless', 'dread', 'uneasy']],
  ['panic', 'en', 4, ['panic*', 'cant breathe', "can't breathe", 'heart racing', 'racing heart', 'heart is racing', 'chest tight', 'tight chest', 'hyperventilat*']],
  ['anger', 'en', 3, ['angry', 'anger', 'furious', 'rage', 'irritable', 'irritated', 'snapping', 'snapped', 'frustrated', 'fed up', 'annoyed', 'resent*', 'short temper']],
  ['grief', 'en', 4, ['died', 'death', 'passed away', 'funeral', 'grief', 'grieving', 'mourning', 'bereaved', 'lost my', 'late father', 'late mother']],
  ['self_worth', 'en', 3, ['failure', 'not good enough', 'stupid', 'ugly', 'hate myself', 'impostor', 'imposter', 'compare*', 'inferior', 'self esteem', 'confidence', 'useless', 'worthless']],
  ['alcohol', 'en', 3, ['alcohol*', 'drink', 'drinking', 'drunk', 'beer', 'wine', 'whisky', 'vodka', 'hangover', 'binge*', 'booze', 'busaa', 'changaa', "chang'aa", 'keg', 'sober', 'tipsy']],
  ['drugs', 'en', 3, ['bhang', 'weed', 'marijuana', 'cannabis', 'miraa', 'khat', 'cocaine', 'heroin', 'pills', 'sedative*', 'tramadol', 'vape*', 'smoking', 'cigarette*', 'drugs', 'substance*', 'shisha', 'getting high', 'smoke weed']],
  ['withdrawal', 'en', 4, ['shaking', 'shakes', 'sweating', 'withdrawal', 'detox', 'nausea', 'seizure*', 'tremor*', 'when i stop', 'when i dont drink', "when i don't drink"]],
  ['dependence', 'en', 4, ['cant stop', "can't stop", 'cant quit', "can't quit", 'addicted', 'addiction', 'craving*', 'hooked', 'cant cut down', "can't cut down", 'need it every day']],
  ['focus', 'en', 3, ['procrastinat*', 'cant focus', "can't focus", 'cant concentrate', "can't concentrate", 'concentrat*', 'distracted', 'lazy', 'cant get started', "can't get started", 'phone addiction', 'scrolling']],
  ['work', 'en', 3, ['job', 'boss', 'workplace', 'interview', 'career', 'colleague*', 'fired', 'laid off', 'internship', 'attachment', 'at work', 'my work']],
  ['abuse', 'en', 5, ['bully*', 'harass*', 'abus*', 'assault*', 'raped', 'rape', 'violence', 'violent', 'beaten', 'hits me', 'hit me', 'threaten*', 'stalk*', 'blackmail*', 'unsafe at home']],
  ['health', 'en', 2, ['headache*', 'migraine*', 'stomach', 'body pain', 'feeling sick', 'am sick', 'illness', 'chest pain', 'appetite', 'weight']],

  // ---- Kiswahili / Sheng ----
  ['stress', 'sw', 3, ['msongo', 'msongo wa mawazo', 'nimelemewa', 'mawazo mengi', 'presha', 'nimechoka', 'nimeishiwa nguvu', 'mambo mengi', 'kazi nyingi']],
  ['sleep', 'sw', 4, ['usingizi', 'silali', 'sijalala', 'kukosa usingizi', 'sipati usingizi', 'siwezi kulala', 'nashindwa kulala', 'sikulala', 'kulala', 'nalala sana', 'ndoto mbaya']],
  ['exams', 'sw', 3, ['mtihani', 'mitihani', 'masomo', 'kufeli', 'nimefeli', 'kusoma', 'mwalimu', 'mhadhiri', 'cat']],
  ['money', 'sw', 4, ['pesa', 'hela', 'mulla', 'doo', 'ngwenje', 'njaa', 'karo', 'ada ya shule', 'kodi', 'deni', 'madeni', 'sina pesa', 'sina hela', 'nimeishiwa pesa', 'maisha magumu']],
  ['relationships', 'sw', 4, ['mpenzi', 'mchumba', 'tumeachana', 'ameniacha', 'nimeachwa', 'kuachwa', 'moyo umevunjika', 'penzi', 'manzi', 'demu', 'jamaa wangu', 'ex wangu', 'tumeachana na']],
  ['family', 'sw', 4, ['familia', 'mama', 'baba', 'wazazi', 'ndugu', 'dada', 'kaka', 'nyumbani', 'bibi', 'babu', 'shangazi', 'mjomba']],
  ['loneliness', 'sw', 4, ['upweke', 'niko pekee', 'niko peke yangu', 'sina rafiki', 'nimejitenga', 'hakuna anayenielewa', 'sina mtu']],
  ['low_mood', 'sw', 4, ['huzuni', 'nina huzuni', 'nimekata tamaa', 'sina matumaini', 'niko down', 'moyo mzito', 'sina hamu', 'sina raha', 'nimevunjika moyo', 'ninalia', 'nalia', 'sijiskii vizuri', 'sijisikii vizuri']],
  ['anxiety', 'sw', 4, ['wasiwasi', 'naogopa', 'hofu', 'woga', 'nafikiria sana', 'sina amani', 'moyo unapiga', 'natetemeka kwa hofu']],
  ['panic', 'sw', 5, ['moyo unapiga haraka', 'siwezi kupumua', 'nimeshikwa na hofu', 'hofu kali']],
  ['anger', 'sw', 4, ['hasira', 'nimekasirika', 'nimechukia', 'nimeudhika', 'nakasirika', 'nimechoshwa']],
  ['grief', 'sw', 5, ['amefariki', 'kifo', 'msiba', 'nimepoteza', 'mazishi', 'kufiwa', 'marehemu']],
  ['self_worth', 'sw', 4, ['sina thamani', 'mimi ni failure', 'sijitoshi', 'najichukia', 'nimeshindwa', 'sina maana']],
  ['alcohol', 'sw', 4, ['pombe', 'kileo', 'ulevi', 'nimelewa', 'nakunywa', 'kunywa pombe', 'mnazi', 'busaa', 'chang aa', 'kulewa']],
  ['drugs', 'sw', 4, ['bangi', 'bhangi', 'mirungi', 'dawa za kulevya', 'mihadarati', 'kuvuta', 'nimevuta', 'unga']],
  ['withdrawal', 'sw', 5, ['kutetemeka', 'natetemeka', 'kutoka jasho', 'natoka jasho', 'nikiacha', 'dalili za kuacha']],
  ['dependence', 'sw', 5, ['siwezi kuacha', 'nimezoea', 'nimeathirika', 'nahitaji kila siku', 'uraibu']],
  ['focus', 'sw', 4, ['siwezi kuzingatia', 'siwezi kuconcentrate', 'siwezi kuzingatia masomo', 'uvivu', 'nasita kuanza']],
  ['work', 'sw', 3, ['kazi', 'bosi', 'mwajiri', 'usaili', 'nimefukuzwa kazi', 'nimefutwa kazi']],
  ['abuse', 'sw', 6, ['amenipiga', 'dhuluma', 'ubakaji', 'nimebakwa', 'unyanyasaji', 'ananitisha', 'ananinyanyasa', 'nanyanyaswa', 'ananiumiza']],
  ['health', 'sw', 3, ['naumwa', 'kichwa kinauma', 'tumbo linauma', 'mgonjwa', 'maumivu']],
];

export const builtinLexicon: LexiconEntry[] = [...ROWS, ...PACK_ROWS].flatMap(([topic, language, weight, phrases]) =>
  phrases.map((phrase) => ({ topic, phrase, language, weight })),
);

/** Topics where "not / no" in front of the phrase means the person is NOT feeling it. */
export const NEGATABLE = new Set(['stress', 'low_mood', 'anxiety', 'panic', 'anger', 'loneliness', 'self_worth']);
const NEGATORS = new Set(['not', 'no', 'never', 'dont', "don't", 'didnt', "didn't", 'isnt', "isn't", 'wasnt', "wasn't", 'arent', "aren't", 'hakuna', 'sio']);

export interface TopicHit { topic: string; score: number; phrases: string[] }

const canon = (t: string) => (t === 'cannot' ? 'cant' : t.replace(/'/g, ''));
export function matchPhrase(rawTokens: string[], phrase: string): number {
  const tokens = rawTokens.map(canon);
  const prefix = phrase.endsWith('*');
  const p = normalize(prefix ? phrase.slice(0, -1) : phrase).split(' ').filter(Boolean).map(canon);
  if (!p.length) return -1;
  for (let i = 0; i + p.length <= tokens.length; i++) {
    let ok = true;
    for (let j = 0; j < p.length; j++) {
      const t = tokens[i + j];
      const last = j === p.length - 1;
      if (!(last && prefix ? t.startsWith(p[j]) : t === p[j])) { ok = false; break; }
    }
    if (ok) return i;
  }
  return -1;
}

export function findTopics(text: string, extra: LexiconEntry[] = []): TopicHit[] {
  const tokens = normalize(text).split(' ').filter(Boolean);
  const hits = new Map<string, TopicHit>();
  for (const e of [...builtinLexicon, ...extra]) {
    const at = matchPhrase(tokens, e.phrase);
    if (at < 0) continue;
    if (NEGATABLE.has(e.topic) && tokens.slice(Math.max(0, at - 3), at).some((t) => NEGATORS.has(t))) continue;
    const h = hits.get(e.topic) ?? { topic: e.topic, score: 0, phrases: [] };
    if (!h.phrases.includes(e.phrase)) { h.score += e.weight; h.phrases.push(e.phrase); }
    hits.set(e.topic, h);
  }
  return [...hits.values()].sort((a, b) => b.score - a.score);
}

// ---- Language, intensity, soft-risk, small slots ----
const SW_MARKERS = ['sana', 'nimechoka', 'nina', 'sijui', 'ninahisi', 'sina', 'siwezi', 'nataka', 'leo', 'kesho', 'jana', 'asante', 'habari', 'hujambo', 'shida', 'msongo', 'mawazo', 'wasiwasi', 'pesa', 'usingizi', 'mtihani', 'rafiki', 'niko', 'mambo', 'poa', 'tafadhali', 'yangu', 'wangu', 'naogopa', 'huzuni', 'upweke', 'pombe', 'bangi', 'sijalala', 'nimekuwa', 'nimeshindwa', 'kwa', 'sasa', 'lakini', 'pia', 'hapana', 'ndio', 'ndiyo', 'mimi', 'wewe', 'hii', 'hiyo', 'kuongea', 'kusema'];
export function looksSwahili(text: string): boolean {
  const toks = normalize(text).split(' ');
  const n = toks.filter((t) => SW_MARKERS.includes(t)).length;
  return n >= 2 || (n === 1 && toks.length <= 4);
}

const HIGH_INT = /\b(very|extremely|so much|too much|constantly|every ?day|all the time|non ?stop|unbearable|cant take|can't take|terrible|awful|sana|kabisa|kila siku|siku zote|mno|haivumiliki)\b/i;
const MID_INT = /\b(really|so|quite|a lot|lately|these days|for weeks|for months|kwa wiki|kwa miezi)\b/i;
export function intensity(raw: string): 0 | 1 | 2 {
  if (HIGH_INT.test(raw) || /!{2,}/.test(raw) || (raw.length > 12 && raw === raw.toUpperCase() && /[A-Z]{4}/.test(raw))) return 2;
  return MID_INT.test(raw) ? 1 : 0;
}

/** Not crisis phrases (those are in crisis.ts). These trigger a gentle direct safety check-in. */
const SOFT_RISK = /\b(dont want to die|do not want to die|don't want to die|scared of dying|hopeless|worthless|no point|pointless|give up|giving up|cant take (it|this)|can't take (it|this)|tired of everything|burden|nobody cares|no one cares|whats the point|what is the point|nothing matters|cant do this anymore|can't do this anymore|no way out|sina matumaini|nimekata tamaa|sioni maana|hakuna maana|sina thamani|sioni njia)\b/i;
export function softRisk(raw: string): boolean { return SOFT_RISK.test(normalize(raw)) || SOFT_RISK.test(raw); }

const WHO: [RegExp, string, string][] = [
  [/\b(mum|mom|mother|mama)\b/i, 'mum', 'mama'], [/\b(dad|father|baba)\b/i, 'dad', 'baba'], [/\b(parents|wazazi)\b/i, 'parents', 'wazazi'],
  [/\b(girlfriend|boyfriend|partner|mpenzi|mchumba)\b/i, 'partner', 'mpenzi'], [/\b(roommate|roomie|flatmate)\b/i, 'roommate', 'mwenzako wa chumba'],
  [/\b(lecturer|professor|teacher|mwalimu|mhadhiri)\b/i, 'lecturer', 'mwalimu'], [/\b(boss|manager|bosi)\b/i, 'boss', 'bosi'],
  [/\b(friends?|rafiki|marafiki)\b/i, 'friends', 'marafiki'], [/\b(brother|sister|sibling|dada|kaka|ndugu)\b/i, 'sibling', 'ndugu'],
];
export function whoMentioned(raw: string, lang: 'en' | 'sw'): string | undefined {
  for (const [re, en, sw] of WHO) if (re.test(raw)) return lang === 'sw' ? sw : en;
  return undefined;
}

const DURATION = /\b(for (a few |several |many )?(days|weeks|months|years)|since (last )?\w+|every ?day|all the time|non ?stop|kwa (wiki|miezi|siku)\s?\w*|kila siku)\b/i;
export function durationMentioned(raw: string): string | undefined { return raw.match(DURATION)?.[0]; }
