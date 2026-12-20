import type {WorkplaceMode} from "./workplaceRecords";
export const passageBanks:Record<WorkplaceMode,string[]>={
  "administration": [
    "Please circulate the meeting agenda before Thursday.",
    "Reserve the conference room and confirm attendance.",
    "Update the contact directory after the department review.",
    "File the signed agreement in the shared project folder.",
    "Prepare a summary of outstanding requests.",
    "Confirm the delivery window with the facilities team."
  ],
  "inventory": [
    "Verify the stock count against the receiving report.",
    "Record damaged cartons separately from available inventory.",
    "Check the warehouse location before releasing the order.",
    "Enter the supplier reference exactly as printed.",
    "Reconcile the shipment quantities with the purchase order.",
    "Flag duplicate product codes for review."
  ],
  "appointments": [
    "Confirm the appointment time and update the fictional patient record.",
    "Record the referral reference in the scheduling system.",
    "Check the spelling of the patient's name before saving.",
    "Reserve the next available appointment slot.",
    "Forward the completed intake checklist to the scheduling team.",
    "Update the contact preference in the practice record."
  ],
  "legal": [
    "Index the correspondence under the correct matter number.",
    "Check the exhibit label against the document register.",
    "Prepare a copy of the hearing notice for the file.",
    "Record the date received without altering the original document.",
    "Confirm the page count before archiving the attachment.",
    "Preserve the punctuation in the quoted correspondence."
  ],
  "support": [
    "Thank you for contacting our support team.",
    "I have reviewed the order reference and updated the ticket.",
    "Please confirm the delivery address before we proceed.",
    "Your request has been forwarded to the appropriate department.",
    "We will send an update when the review is complete.",
    "I appreciate your patience while we check the details."
  ],
  "invoices": [
    "Compare the invoice total with the purchase order.",
    "Enter the currency amount exactly as shown.",
    "Record the payment reference in the transaction log.",
    "Check the decimal placement before submitting the entry.",
    "Separate the tax amount from the subtotal.",
    "Flag the duplicate invoice for further review."
  ],
  "virtual": [
    "Update the project calendar with the revised deadline.",
    "Prepare a concise summary of the client's instructions.",
    "Organize the draft files by project and revision date.",
    "Confirm the meeting invitation with the remote team.",
    "Review the task list before sending the daily update.",
    "Schedule the newsletter after the final approval."
  ],
  "transcription": [
    "The revised schedule is ready for review.",
    "We will discuss the remaining items at the next meeting.",
    "Please include the reference number in your response.",
    "The first speaker confirmed the delivery date.",
    "Our team will prepare a summary of the discussion.",
    "The recording ends after the final question."
  ]
};
export type Difficulty="beginner"|"intermediate"|"advanced";
export function careerPassage(mode:WorkplaceMode,difficulty:Difficulty,index:number){const bank=passageBanks[mode];const i=((index%bank.length)+bank.length)%bank.length;const count=difficulty==="beginner"?1:difficulty==="intermediate"?3:6;return Array.from({length:count},(_,j)=>bank[(i+j)%bank.length]).join(" ")+(difficulty==="advanced"?" Reference: "+mode.toUpperCase()+"-"+String(index+81).padStart(5,"0")+"; status: Pending review.":"");}
