import type { FAQEntry } from './types';
import { tokens } from './normalize';

// Common words must not drive a match ("what is this" should not retrieve a random FAQ).
const STOP = new Set('a an the is are am was were be been do does did can could should would will i me my we you your it its this that these those of to in on at for with and or but if so as about what how why when who which not no yes please tell more than then there here have has had get got just very really also into from by'.split(' '));
const sig = (s: string) => tokens(s).filter((t) => !STOP.has(t) && t.length > 1);

/** BM25 over question+keywords (strong) and answer (weak). Returns scored docs, best first. */
export function bm25Scored(query: string, docs: FAQEntry[]): { doc: FAQEntry; score: number }[] {
  const q = [...new Set(sig(query))]; if (!q.length) return [];
  const head = docs.map((d) => sig(`${d.question} ${d.keywords.join(' ')} ${d.keywords.join(' ')}`));
  const body = docs.map((d) => sig(d.answer));
  const avg = head.reduce((n, x) => n + x.length, 0) / (head.length || 1);
  return docs.map((doc, i) => {
    let score = 0;
    for (const term of q) {
      const df = head.filter((x) => x.includes(term)).length;
      const idf = Math.log(1 + (docs.length - df + 0.5) / (df + 0.5));
      const tf = head[i].filter((x) => x === term).length;
      score += idf * (tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * head[i].length / (avg || 1)));
      if (body[i].includes(term)) score += 0.05;
    }
    return { doc, score };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score);
}

export function bm25(query: string, docs: FAQEntry[], limit = 3): FAQEntry[] {
  return bm25Scored(query, docs).slice(0, limit).map((x) => x.doc);
}

/** Best FAQ only if it clearly matches; otherwise undefined so the conversation falls through. */
export function bm25Best(query: string, docs: FAQEntry[], minScore = 1.2): FAQEntry | undefined {
  const top = bm25Scored(query, docs)[0];
  return top && top.score >= minScore ? top.doc : undefined;
}
