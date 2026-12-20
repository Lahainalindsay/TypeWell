export const workplaceRecords = {
  invoices: [
    { "Invoice number":"INV-00824","Customer ID":"AC-00719","Subtotal":"$248.90","Tax":"$11.20","Total":"$260.10" },
    { "Invoice number":"INV-00931","Customer ID":"AC-01804","Subtotal":"$180.00","Tax":"$9.00","Total":"$189.00" }
  ],
  appointments: [
    { "Patient name":"Morgan Ellis","Patient ID":"PT-00814","Appointment":"12/28/2026","Time":"09:30 AM","Reference":"MED-0782" },
    { "Patient name":"Jamie Rivera","Patient ID":"PT-00109","Appointment":"01/04/2027","Time":"08:05 AM","Reference":"MED-0091" }
  ],
  inventory: [
    { "Product code":"SKU-08A19","Warehouse":"WH-04","Quantity":"0080","Unit price":"$18.75","Order reference":"PO-09817" },
    { "Product code":"SKU-0B108","Warehouse":"WH-09","Quantity":"0012","Unit price":"$90.08","Order reference":"PO-00187" }
  ],
  support: [
    { "Ticket":"CS-00891","Customer":"Alex Morgan","Email":"alex@example.com","Order":"ORD-00918","Status":"Awaiting response" },
    { "Ticket":"CS-00907","Customer":"Taylor Lee","Email":"taylor@example.com","Order":"ORD-00801","Status":"Resolved" }
  ]
  ,administration: [
    {"Meeting":"Quarterly planning","Date":"01/12/2027","Time":"10:15 AM","Room":"B-204","Reference":"ADM-0082"},
    {"Meeting":"Vendor review","Date":"02/08/2027","Time":"02:30 PM","Room":"C-109","Reference":"ADM-0108"}
  ],
  legal: [
    {"Matter":"CIV-2027-0081","Document":"Notice of hearing","Filed":"01/08/2027","Exhibit":"Exhibit B-02","Reference":"DOC-0018"},
    {"Matter":"CIV-2027-0109","Document":"Request for records","Filed":"02/03/2027","Exhibit":"Exhibit A-04","Reference":"DOC-0091"}
  ],
  virtual: [
    {"Project":"Newsletter review","Due":"01/15/2027","Contact":"team@example.com","Task":"Proofread draft","Reference":"VA-0081"},
    {"Project":"Calendar update","Due":"02/09/2027","Contact":"office@example.com","Task":"Confirm meeting","Reference":"VA-0109"}
  ],
  transcription: [
    {"Speaker":"Speaker 1","Timestamp":"00:01:08","Transcript":"Please confirm the revised schedule before Friday.","Reference":"TR-0081"},
    {"Speaker":"Speaker 2","Timestamp":"00:02:19","Transcript":"The updated figures are ready for review.","Reference":"TR-0109"}
  ]
} as const;
export type WorkplaceMode = keyof typeof workplaceRecords;
export function scoreRecord(fields: readonly (readonly [string,string])[], entries: Record<string,string>) {
 const correct=fields.filter(([key,value])=>entries[key]===value).length;
 return {correct,total:fields.length,accuracy:fields.length?100*correct/fields.length:0,missed:fields.filter(([key,value])=>entries[key]!==value).map(([key])=>key)};
}

export const recordCounts: Record<WorkplaceMode,number>={administration:30,inventory:50,appointments:30,legal:30,support:40,invoices:40,virtual:30,transcription:30};
const names=["Morgan Ellis","Jamie Rivera","Casey Brooks","Jordan Chen","Avery Patel","Robin Hayes","Taylor Reed","Cameron Park"];
const topics=["Budget review","Vendor onboarding","Staff orientation","Quarterly planning","Equipment audit","Client briefing","Project handoff","Training session"];
const pad=(n:number,width=4)=>String(n).padStart(width,"0");
const money=(cents:number)=>"$"+(cents/100).toFixed(2);
export function getWorkplaceRecord(mode: WorkplaceMode,index:number): [string,string][] {
 const i=((Math.floor(index)%recordCounts[mode])+recordCounts[mode])%recordCounts[mode];
 const n=i+1, name=names[i%names.length], topic=topics[i%topics.length];
 const date=pad(1+Math.floor(i/28),2)+"/"+pad(1+i%28,2)+"/2027";
 const time=pad(8+i%4,2)+":"+pad((i*15)%60,2)+" AM";
 const id=pad(81+n*17,5), amount=1200+n*137, tax=Math.round(amount*.05);
 const records:Record<WorkplaceMode,Record<string,string>>={
 invoices:{"Invoice number":"INV-"+id,"Customer ID":"AC-"+pad(n*13,5),"Subtotal":money(amount),"Tax":money(tax),"Total":money(amount+tax)},
 appointments:{"Patient name":name,"Patient ID":"PT-"+id,"Appointment":date,"Time":time,"Reference":"MED-"+pad(n*19)},
 inventory:{"Product code":"SKU-"+["A","B","O","I"][i%4]+id,"Warehouse":"WH-"+pad(1+i%9,2),"Quantity":pad(n*3),"Unit price":money(amount),"Order reference":"PO-"+id},
 support:{"Ticket":"CS-"+id,"Customer":name,"Email":"customer"+n+"@example.com","Order":"ORD-"+pad(n*23,5),"Status":["Awaiting response","Resolved","Pending review","Escalated"][i%4]},
 administration:{"Meeting":topic,"Date":date,"Time":time,"Room":["A","B","C"][i%3]+"-"+pad(100+n,3),"Reference":"ADM-"+id},
 legal:{"Matter":"CIV-2027-"+id,"Document":["Notice of hearing","Request for records","Document index","Correspondence log"][i%4],"Filed":date,"Exhibit":"Exhibit "+["A","B","C"][i%3]+"-"+pad(n,2),"Reference":"DOC-"+id},
 virtual:{"Project":topic,"Due":date,"Contact":"team"+n+"@example.com","Task":["Proofread draft","Confirm meeting","Update calendar","Prepare summary"][i%4],"Reference":"VA-"+id},
 transcription:{"Speaker":"Speaker "+(1+i%3),"Timestamp":"00:"+pad(i%60,2)+":"+pad(n*7%60,2),"Transcript":"Please confirm the "+topic.toLowerCase()+" scheduled for "+date+" at "+time+".","Reference":"TR-"+id}
 };
 return Object.entries(records[mode]);
}
