export const supportEmail = "typewell88@gmail.com";
export function supportDraft(topic: string, page: string, language: string, message: string) {
  return { subject: `WPMTest: ${topic}`, body: `Topic: ${topic}\nPage: ${page}\nLanguage: ${language || "Not specified"}\n\n${message.trim()}` };
}
