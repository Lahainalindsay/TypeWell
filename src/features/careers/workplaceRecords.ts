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

/** Deterministic fictional variations; preserve financial arithmetic and leading zeros. */
export function getWorkplaceRecord(mode: WorkplaceMode,index:number): [string,string][] {
 const bank=workplaceRecords[mode];
 const cycle=Math.floor(index/bank.length);
 const record=bank[index%bank.length];
 return Object.entries(record).map(([key,value])=>{
   if(!cycle || !/^(Reference|Customer ID|Patient ID|Invoice number|Order reference|Ticket|Order|Matter|Product code)$/.test(key)) return [key,value];
   return [key,value.replace(/\d+$/,digits=>String((Number(digits)+cycle*17)%10**digits.length).padStart(digits.length,"0"))];
 });
}
