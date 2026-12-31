import React, { useMemo, useState } from "react";
import { devotionalEntries, devotionalThemes, devotionalClosingMessage } from "./devotionalData";

const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const monthStarts = [1,32,59,89,118,148,176,206,237,266,296,328];
const monthEnds = [31,58,88,117,147,175,205,236,265,295,327,365];
const initialDay = () => {
  const now = new Date();
  if (now.getFullYear() !== 2027) return 1;
  const start = new Date(2027,0,1); return Math.min(365,Math.max(1,Math.floor((new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime()-start.getTime())/86400000)+1));
};
const safeRead = (): number[] => { try { const v=JSON.parse(localStorage.getItem("wwg-devotional-2027-completed")||"[]"); return Array.isArray(v)?[...new Set(v.filter((n):n is number=>Number.isInteger(n)&&n>=1&&n<=365))].sort((a,b)=>a-b):[]; } catch { return []; } };
export default function Devotional(){
 const [day,setDay]=useState(initialDay),[completed,setCompleted]=useState<number[]>(safeRead),[search,setSearch]=useState(""),[showAll,setShowAll]=useState(false);
 const entry=devotionalEntries[day-1],monthIndex=months.indexOf(entry.month),monthDays=devotionalEntries.filter(x=>x.month===entry.month);
 const filtered=useMemo(()=>{const q=search.trim().toLowerCase();return q?devotionalEntries.filter(x=>(x.title+" "+x.scripture+" "+x.teaching+" "+x.month).toLowerCase().includes(q)).slice(0,30):[]},[search]);
 const progress=Math.round(completed.length/365*100);
 const mark=()=>{const next=completed.includes(day)?completed.filter(x=>x!==day):[...completed,day].sort((a,b)=>a-b);setCompleted(next);try{localStorage.setItem("wwg-devotional-2027-completed",JSON.stringify(next))}catch{}};
 const go=(n:number)=>setDay(Math.max(1,Math.min(365,n)));
 return <section className="wow-section wwg-devotional" aria-labelledby="wwg-devotional-title">
  <span className="wow-kicker">WHOLE WOMAN GLOBAL · FAITH & SPIRITUAL GROWTH</span>
  <div className="wwg-devotional-hero"><div><p className="wwg-devotional-eyebrow">A YEAR IN GOD'S WORD</p><h1 id="wwg-devotional-title">AMAZING SISTERS</h1><p className="wwg-devotional-subtitle">365 Days of Prayer, Purpose and Whole Womanhood</p><p>A daily journey of Scripture, reflection, prayer and purposeful living.</p><span className="wwg-devotional-prepared">Prepared for El Shaddai Women Hope</span></div><div className="wwg-devotional-mark" aria-hidden="true">✦<span>365</span><small>DAYS WITH GOD</small></div></div>
  <div className="wwg-devotional-progress"><div><strong>Your devotional journey</strong><span>{completed.length} of 365 days completed · {progress}%</span></div><div className="wwg-devotional-track" role="progressbar" aria-label="Devotional reading progress" aria-valuemin={0} aria-valuemax={365} aria-valuenow={completed.length}><span style={{width:progress+"%"}}/></div></div>
  <div className="wwg-devotional-toolbar"><label>Find a day or topic<input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search title, Scripture or topic"/></label><label>Go to day<input type="number" min="1" max="365" value={day} onChange={e=>go(Number(e.target.value)||1)}/></label><button type="button" onClick={()=>go(initialDay())}>Today</button></div>
  {search.trim()&&<div className="wwg-devotional-search-results" aria-live="polite"><strong>{filtered.length} matching readings</strong>{filtered.length?filtered.map(x=><button type="button" key={x.day} onClick={()=>{go(x.day);setSearch("");}}><span>DAY {x.day} · {x.month}</span><b>{x.title}</b><small>{x.scripture}</small></button>):<p>No matching readings found. Try a different word or Scripture reference.</p>}</div>}
  <div className="wwg-devotional-layout"><aside className="wwg-devotional-sidebar" aria-label="Devotional months"><h2>Journey through the year</h2>{months.map((m,i)=><button type="button" key={m} className={monthIndex===i?"active":""} onClick={()=>go(monthStarts[i])}><span>{String(i+1).padStart(2,"0")}</span><b>{m}</b><small>{monthEnds[i]-monthStarts[i]+1} days</small></button>)}</aside>
   <article className="wwg-devotional-reading"><div className="wwg-devotional-month"><span>{entry.month.toUpperCase()} · DAY {entry.day} OF 365</span><h2>{devotionalThemes[entry.month]}</h2></div><div className="wwg-devotional-day-title"><span>DAILY DEVOTIONAL</span><h2>{entry.title}</h2></div>
    <section className="wwg-devotional-scripture"><span>READ AND MEDITATE</span><h3>{entry.scripture}</h3><p>Read the referenced Bible passage in its full context before continuing.</p></section>
    <div className="wwg-devotional-teaching">{entry.teaching.split("\n\n").map((p,i)=><p key={i}>{p}</p>)}</div>
    {entry.anchor&&<section className="wwg-devotional-anchor"><span>ANCHOR YOUR HEART</span><p>{entry.anchor}</p></section>}
    <section className="wwg-devotional-prayer"><span>PRAYER</span><p>{entry.prayer}</p></section>
    <section className="wwg-devotional-declaration"><span>🔥 I SPEAK THIS INTO BEING</span><p>{entry.declaration}</p></section>
    {entry.reflection&&<section className="wwg-devotional-reflection"><span>REFLECT AND RESPOND</span><p>{entry.reflection}</p></section>}
    <div className="wwg-devotional-actions"><button type="button" className="wow-primary" onClick={mark}>{completed.includes(day)?"✓ Completed · Mark as unread":"Mark today's reading complete"}</button><div><button type="button" onClick={()=>go(day-1)} disabled={day===1}>← Previous</button><button type="button" onClick={()=>go(day+1)} disabled={day===365}>Next day →</button></div></div>
   </article></div>
  <section className="wwg-devotional-day-picker"><div><h2>Choose a daily reading</h2><p>Browse every reading in {entry.month}, or open the complete year.</p></div><button type="button" onClick={()=>setShowAll(v=>!v)}>{showAll?"Show selected month":"Browse all 365 days"}</button><div className="wwg-devotional-days">{(showAll?devotionalEntries:monthDays).map(x=><button type="button" key={x.day} className={day===x.day?"active":""} onClick={()=>go(x.day)} aria-label={"Day "+x.day+": "+x.title}><span>{String(x.day).padStart(3,"0")}</span><b>{x.title}</b>{completed.includes(x.day)&&<i aria-label="Completed">✓</i>}</button>)}</div></section>
  <section className="wwg-devotional-closing"><span>A WORD TO EVERY AMAZING SISTER</span><p>{devotionalClosingMessage}</p><strong>With love, faith and purpose,<br/>El Shaddai Women Hope</strong></section>
 </section>;
}