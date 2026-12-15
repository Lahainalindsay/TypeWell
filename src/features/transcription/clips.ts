export const clipDurations: Record<string, number> = { "office-note": 6.216, "customer-message": 7.632, "appointment-update": 8.136 };
export const clips = [
  { id: "office-note", version: 1, title: "Office note", transcript: "Please review the draft before lunch. The meeting starts at ten. Bring the updated schedule and a pen.", audio: "/audio/transcription/office-note.mp3" },
  { id: "customer-message", version: 1, title: "Customer message", transcript: "Hello, this is Morgan. I ordered fifteen blue folders on Monday. Please call me when the order is ready. Thank you.", audio: "/audio/transcription/customer-message.mp3" },
  { id: "appointment-update", version: 1, title: "Appointment update", transcript: "Your appointment has moved to Friday at three. Please arrive ten minutes early. If you cannot attend, call our office to choose another time.", audio: "/audio/transcription/appointment-update.mp3" }
] as const;
