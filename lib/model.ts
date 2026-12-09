export type ChatMessage = { role: "user" | "bot"; text: string };

import { faq, HOTLINE } from "./faq";
export function findAnswer(question: string) {
  const q = question.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const entry of faq) {
    const score = entry.keywords.filter((k) => q.includes(k)).length;
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }
  return best;
}

async function* fakeModel(messages: ChatMessage[]) {
  const last = messages[messages.length - 1].text;
  const entry = findAnswer(last);
  const reply = entry
    ? `${entry.answer}\n\nSource: ${entry.sourceUrl}`
    : `Sorry, I don't know. Please call the hotline: ${HOTLINE}`;
  for (const word of reply.split(" ")) {
    await new Promise((r) => setTimeout(r, 50));
    yield word + " ";
  }
}

export function getModel() {
  const provider = process.env.MODEL_PROVIDER ?? "fake";
  if (provider === "fake") return fakeModel;
  throw new Error("Unknown MODEL_PROVIDER: " + provider);
}