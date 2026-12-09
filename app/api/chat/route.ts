// A fake AI: later we swap this for Claude without touching anything else.
import { isEmergency, EMERGENCY_MESSAGE } from "@/lib/safety";
import { getModel } from "@/lib/model";
import { isMedicalAdvice, MEDICAL_ADVICE_MESSAGE } from "@/lib/safety";

export async function POST(req: Request) {
  const { messages } = await req.json();
    const last = messages[messages.length - 1].text;
  if (isEmergency(last)) {
    return new Response(EMERGENCY_MESSAGE, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
    if (isMedicalAdvice(last)) {
    return new Response(MEDICAL_ADVICE_MESSAGE, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for await (const chunk of getModel()(messages)) {
        controller.enqueue(encoder.encode(chunk));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}