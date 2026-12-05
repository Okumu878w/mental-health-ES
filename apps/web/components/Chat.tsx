'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import {useRouter} from 'next/navigation';
import {processMessage,starterKnowledge,initialDialogue} from '@wellbeing/engine';
import type {DialogueContext,EngineKnowledge,Lang} from '@wellbeing/engine';
import {resources} from '@/lib/resources';
import {loadKnowledge} from '@/lib/knowledge';
import VoiceControls from './VoiceControls';

// `at` is set only in the browser (never during render), so server and client HTML always match.
type Line={who:'user'|'app';text:string;at:number|null};
const WELCOME:Record<Lang,string>={
  en:'Welcome. This space is private and anonymous. What has been on your mind? You can type or use voice.',
  sw:'Karibu. Nafasi hii ni ya siri. Una nini akilini? Unaweza kuandika au kutumia sauti.',
};
const STARTERS=['Stress or workload','Low mood','Worry or anxiety','Sleep','Alcohol or drugs','Relationships or family'];

function telHref(contact:string){const m=contact.match(/\+?\d[\d\s]{2,}/);return m?`tel:${m[0].replace(/\s+/g,'')}`:null}

export default function Chat(){
  const router=useRouter();
  const [lines,setLines]=useState<Line[]>([{who:'app',text:WELCOME.en,at:null}]);
  const [draft,setDraft]=useState('');
  const [chips,setChips]=useState<string[]>(STARTERS);
  const [crisis,setCrisis]=useState(false);
  const [showContacts,setShowContacts]=useState(false);
  const [typing,setTyping]=useState(false);
  const [lang,setLang]=useState<Lang>('en');
  const [kb,setKb]=useState<EngineKnowledge>(starterKnowledge);
  // The engine is stateless; the conversation memory lives here and is passed back in on every turn.
  const ctx=useRef<DialogueContext>(initialDialogue);
  const voiceBase=useRef('');
  const endRef=useRef<HTMLDivElement>(null);
  const timer=useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(()=>{loadKnowledge().then(setKb)},[]);
  useEffect(()=>{setLines(x=>x.map((l,i)=>i===0&&l.at===null?{...l,at:Date.now()}:l))},[]); // timestamp the welcome message after mount
  useEffect(()=>{endRef.current?.scrollIntoView({behavior:'smooth',block:'end'})},[lines,typing]);
  useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);

  const send=useCallback((value?:string)=>{
    const text=(value??draft).trim();
    if(!text||typing)return;
    setLines(x=>[...x,{who:'user',text,at:Date.now()}]);setDraft('');setChips([]);
    const result=processMessage(text,kb,ctx.current);
    if(result.context)ctx.current=result.context;
    if(result.language)setLang(result.language);
    setTyping(true);
    // Short, length-aware pause so replies feel considered rather than instant.
    const delay=result.crisis?200:Math.min(1100,350+result.reply.length*3);
    timer.current=setTimeout(()=>{
      setTyping(false);
      setLines(x=>[...x,{who:'app',text:result.reply,at:Date.now()}]);
      setChips(result.suggestions??[]);
      if(result.crisis)setCrisis(true);
      if(result.action==='show_resources')setShowContacts(true);
      if(result.action==='open_check')setTimeout(()=>router.push('/check'),1200);
    },delay);
  },[draft,typing,kb,router]);

  function restart(){
    ctx.current=initialDialogue;setLines([{who:'app',text:WELCOME.en,at:Date.now()}]);setChips(STARTERS);setCrisis(false);setShowContacts(false);setLang('en');
    if('speechSynthesis' in window)window.speechSynthesis.cancel();
  }

  const lastApp=[...lines].reverse().find(l=>l.who==='app');
  return <>
    <h1>Talk or type</h1>
    <p className="muted">Messages are processed in this browser and are not saved as transcripts. You can write in English, Kiswahili or Sheng.</p>

    {crisis&&<section className="crisis" role="alert" style={{marginBottom:16}}>
      <h2>Please talk to a person now</h2>
      <p>You do not have to manage this alone. Please reach out to someone you trust or a support service now.</p>
      <Resources/>
      <strong>If you are in immediate danger, call 999 or 112.</strong>
      <p><button className="btn secondary" type="button" onClick={()=>setCrisis(false)}>I am safe for now, keep talking</button></p>
    </section>}

    <div className="surface chatlog" aria-live="polite" aria-label="Conversation">
      {lines.map((l,i)=><div className={`bubble ${l.who==='user'?'user':''}`} key={i}><div style={{fontSize:'.8em',opacity:.75}}><strong>{l.who==='user'?'You':'Wellbeing Check'}</strong>{l.at!==null&&<> · <time dateTime={new Date(l.at).toISOString()}>{new Date(l.at).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}</time></>}</div>{l.text}</div>)}
      {typing&&<div className="bubble" aria-hidden="true"><span className="muted">Wellbeing Check is writing…</span></div>}
      <span className="sr-only" aria-live="polite">{typing?'Wellbeing Check is writing a reply':''}</span>
      <div ref={endRef}/>
    </div>

    {showContacts&&!crisis&&<section className="surface" aria-label="Support contacts"><h2>Support contacts</h2><Resources/></section>}

    {chips.length>0&&<div className="chips" role="group" aria-label="Quick replies">
      {chips.map(c=><button key={c} type="button" className="chip" onClick={()=>send(c)}>{c}</button>)}
    </div>}

    <VoiceControls lang={lang} onStart={()=>{voiceBase.current=draft.trim()}} onTranscript={t=>setDraft((voiceBase.current?voiceBase.current+' ':'')+t)} replyText={lastApp&&lines.length>1?lastApp.text:undefined}/>
    <label htmlFor="message">Your message</label>
    <textarea id="message" className="field" rows={3} value={draft} onChange={e=>setDraft(e.target.value)}
      onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}}}
      placeholder={lang==='sw'?'Andika kilicho akilini mwako…':'Write what is on your mind… (Enter to send, Shift+Enter for a new line)'}/>
    <p style={{display:'flex',gap:10,flexWrap:'wrap'}}>
      <button className="btn" type="button" onClick={()=>send()} disabled={typing||!draft.trim()}>Send</button>
      <button className="btn secondary" type="button" onClick={()=>router.push('/check')}>Take the 3-minute check</button>
      <button className="btn secondary" type="button" onClick={restart}>Start over</button>
    </p>
    <p className="muted">If a message suggests immediate risk, the crisis response replaces all other processing.</p>
  </>;
}

function Resources(){
  return <ul>{resources.map(r=>{const h=telHref(r.contact);return <li key={r.name}><strong>{r.name}:</strong> {h?<a href={h}>{r.contact}</a>:r.contact}</li>})}</ul>;
}