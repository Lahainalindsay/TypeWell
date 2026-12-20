import type {Keystroke} from "../../engine/types";
export function professionalDiagnostics(strokes:Keystroke[]){
 const groups=new Map<string,{attempts:number;errors:number;times:number[]}>();
 const pairs=new Map<string,{attempts:number;errors:number}>();
 for(let i=0;i<strokes.length;i++){
  const s=strokes[i];if(!/^[!-~]$/.test(s.expected))continue;
  const g=groups.get(s.expected)??{attempts:0,errors:0,times:[]};g.attempts++;if(!s.correct)g.errors++;
  const prev=strokes[i-1];const dt=prev?s.timestamp-prev.timestamp:0;
  if(prev&&dt>=30&&dt<=2000&&s.position!==undefined&&prev.position!==undefined&&s.position===prev.position+1){
   if(s.correct&&prev.correct)g.times.push(dt);
   if(/^[!-~]$/.test(prev.expected)){const key=prev.expected+s.expected;const p=pairs.get(key)??{attempts:0,errors:0};p.attempts++;if(!s.correct||!prev.correct)p.errors++;pairs.set(key,p)}
  }
  groups.set(s.expected,g);
 }
 const slow=[...groups].filter(([,g])=>g.times.length>=5).map(([key,g])=>({key,ms:Math.round(g.times.reduce((a,b)=>a+b,0)/g.times.length),samples:g.times.length})).sort((a,b)=>b.ms-a.ms).slice(0,5);
 const combinations=[...pairs].filter(([,g])=>g.attempts>=3&&g.errors>0).map(([key,g])=>({key,...g})).sort((a,b)=>b.errors/b.attempts-a.errors/a.attempts).slice(0,5);
 return {slow,combinations};
}
