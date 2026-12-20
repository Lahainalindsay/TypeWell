import type {Keystroke} from "../../engine/types";
import {analyzeWeakKeys} from "../../engine/weakKeys";
export function assessmentFocus(pairs: readonly (readonly [string,string])[]) {
 const observations:Keystroke[]=[];
 for(const [expected,actual] of pairs) {
  const target=Array.from(expected), entered=Array.from(actual);
  for(let i=0;i<target.length;i++) {
   if(!/^[!-~]$/.test(target[i]))continue;
   observations.push({expected:target[i],actual:entered[i]??"",correct:target[i]===entered[i],timestamp:0});
  }
 }
 return analyzeWeakKeys(observations);
}
