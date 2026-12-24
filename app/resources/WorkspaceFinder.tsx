"use client";
import {useState} from "react";
import styles from "./resources.module.css";
const profiles = {
 professional: {title:"The Professional Setup",items:["Full-size keyboard with numeric keypad","Document copyholder","Adjustable keyboard positioning"],href:"/professionals/"},
 creative:{title:"The Writer’s Setup",items:["Comfortable keyboard","Stable desk mat","Adjustable monitor stand"],href:"/typing-practice/"},
 student:{title:"The Student Setup",items:["Reliable everyday keyboard","Laptop stand","Task lighting"],href:"/learn/"},
 transcription:{title:"The Transcription Setup",items:["Quiet keyboard","Comfortable headphones","Adjustable monitor stand"],href:"/transcription-typing-practice/"},
 language:{title:"The Multilingual Setup",items:["Compatible keyboard layout","Language input software","Comfortable headphones"],href:"/language-revival/"}
} as const;
export default function WorkspaceFinder(){
 const [work,setWork]=useState<keyof typeof profiles>("professional");
 const [budget,setBudget]=useState("mid");
 const [priority,setPriority]=useState("comfort");
 const profile=profiles[work];
 return <section id="workspace-finder" className={styles.finder}><div><p className={styles.eyebrow}>THE WORKSPACE CONSULTANT</p><h2>Find your perfect setup.</h2><p>Choose what matters to you. No account required.</p><label>How do you use your keyboard?<select value={work} onChange={e=>setWork(e.target.value as keyof typeof profiles)}><option value="professional">Professional work and data entry</option><option value="creative">Writing and creative work</option><option value="student">School and everyday learning</option><option value="transcription">Audio transcription</option><option value="language">Multilingual typing</option></select></label><label>Equipment budget<select value={budget} onChange={e=>setBudget(e.target.value)}><option value="low">Under $50</option><option value="mid">$50–150</option><option value="high">$150+</option></select></label><label>What matters most?<select value={priority} onChange={e=>setPriority(e.target.value)}><option value="comfort">Comfort</option><option value="quiet">Quiet operation</option><option value="speed">Responsiveness</option><option value="portable">Portability</option></select></label></div><div className={styles.recommendation} aria-live="polite"><p className={styles.eyebrow}>CURATED FOR YOU</p><h3>{profile.title}</h3><ul>{profile.items.map(item=><li key={item}>{item}</li>)}</ul><p>{budget==="low"?"Start with one essential upgrade and reuse your existing equipment.":budget==="mid"?"Balance keyboard quality with useful accessories.":"Prioritize durability and adjustability over unnecessary features."}</p><p>{priority==="comfort"?"Look for adjustable positioning and comfortable key travel.":priority==="quiet"?"Consider quiet switches or low-noise membrane designs.":priority==="speed"?"Prioritize reliable key registration and familiar layouts.":"Look for compact, lightweight equipment."}</p><p>These are equipment categories, not a priced shopping bundle.</p><a href="#typing-gear-heading">Browse equipment →</a><p><a href={profile.href}>Practice your skills →</a></p></div></section>
}