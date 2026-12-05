"use client";
import {useEffect} from 'react';
import {useRouter} from 'next/navigation';
import Link from 'next/link';
export default function Home(){
 const router=useRouter();
 useEffect(()=>{if(localStorage.getItem('wc_consent')!=='yes')router.replace('/consent')},[router]);
 const topics=[['☁','Stress','Workload, pressure and feeling overwhelmed'],['🌿','Anxiety','Worry, tension and racing thoughts'],['☀','Low mood','Motivation, sadness and difficult days'],['↗','Sobriety & substance use','Alcohol, cravings and making changes'],['☾','Sleep','Rest, routines and winding down'],['♡','Something else','Start wherever feels comfortable']];
 return <div>
  <span className="eyebrow">A private space to pause</span>
  <h1>How are you feeling today?</h1>
  <p className="lead">You do not need to have the right words. Take a breath, choose a starting point, and we can work through it one step at a time.</p>
  <div className="actions"><Link className="btn" href="/chat">Start a conversation <span aria-hidden>→</span></Link><Link className="btn secondary" href="/check">Take a wellbeing check</Link></div>
  <section aria-labelledby="topics-heading"><h2 id="topics-heading">What would you like to talk about?</h2><div className="topic-grid">{topics.map(([icon,title,desc])=><Link className="topic-card" href={`/chat?topic=${encodeURIComponent(title)}`} key={title}><span className="topic-icon" aria-hidden>{icon}</span><span><strong>{title}</strong><small>{desc}</small></span></Link>)}</div></section>
  <section className="notice"><strong>A gentle reminder</strong><p>This tool uses a custom, rule-based knowledge system to offer general wellbeing information. It is not a replacement for professional care, and no one is monitoring this chat. You can use it without sharing your name.</p><Link href="/privacy">Read how privacy works</Link></section>
 </div>
}
