import type { ResponseEntry } from './types';
const fallback:Record<string,string[]>={
 stress:['It sounds like a lot is landing on you at once.','That sounds demanding, and it makes sense that it feels heavy.','You may be carrying several pressures at the same time.'],
 low_mood:['I’m glad you put this into words.','Thank you for sharing something that may be difficult.','You deserve support with how things have been feeling.'],
 anxiety:['Worry can make even small tasks feel difficult.','It sounds like your mind has been working hard to manage uncertainty.','Feeling on edge can be exhausting.'],
 alcohol:['It can help to look at what is happening without judging yourself.','Thank you for being open about alcohol use.','You can take this one step at a time.'],
 drugs:['You can talk about substance use here without being judged.','Thank you for sharing this; support is available.','Small, safe steps and a trusted person can help.'],
 general:['Thank you for telling me.','I’m here to help you explore a practical next step.','It can help to take this one step at a time.']};
export function makeReply(topic:string, advice:string[], variants:ResponseEntry[], question='What feels most important to focus on right now?'){
 const entry=variants.find(x=>x.topic===topic&&x.intent==='vent');const lines=entry?.variants?.length?entry.variants:fallback[topic]||fallback.general;const empathy=lines[0];const step=advice[0]||'Try one small step that feels manageable today.';return `${empathy} ${step} ${question}`;
}
