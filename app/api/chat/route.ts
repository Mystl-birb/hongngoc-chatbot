// A fake AI: later we swap this for Claude without touching anything else.
async function* fakeModel(question: string) {
  const reply = `You asked: "${question}". I'm a fake bot for now.`;
  for (const word of reply.split(" ")) {
    await new Promise((r) => setTimeout(r, 100)); // wait 0.1s
    yield word + " ";
  }
}

export async function POST(req: Request) {
  const { messages } = await req.json();
  const last = messages[messages.length - 1].text;

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for await (const chunk of fakeModel(last)) {
        controller.enqueue(encoder.encode(chunk));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}