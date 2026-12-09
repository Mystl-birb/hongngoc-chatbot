export type ChatMessage = { role: "user" | "bot"; text: string };

async function* fakeModel(messages: ChatMessage[]) {
  const last = messages[messages.length - 1].text;
  const reply = `You asked: "${last}". I'm a fake bot for now.`;
  for (const word of reply.split(" ")) {
    await new Promise((r) => setTimeout(r, 100));
    yield word + " ";
  }
}

export function getModel() {
  const provider = process.env.MODEL_PROVIDER ?? "fake";
  if (provider === "fake") return fakeModel;
  throw new Error("Unknown MODEL_PROVIDER: " + provider);
}