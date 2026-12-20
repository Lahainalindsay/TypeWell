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
} as const;
export type WorkplaceMode = keyof typeof workplaceRecords;
export function scoreRecord(fields: readonly (readonly [string,string])[], entries: Record<string,string>) {
 const correct=fields.filter(([key,value])=>entries[key]===value).length;
 return {correct,total:fields.length,accuracy:fields.length?100*correct/fields.length:0,missed:fields.filter(([key,value])=>entries[key]!==value).map(([key])=>key)};
}
