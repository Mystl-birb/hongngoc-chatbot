"use client";

import { useState } from "react";

type Message = { role: "user" | "bot"; text: string };

function renderText(text: string) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part
  );
}

export default function Home() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  async function send() {
    const text = input.trim();
    if (!text) return;
    const history: Message[] = [...messages, { role: "user", text }];
    setMessages([...history, { role: "bot", text: "" }]);
    setInput("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      if (!res.ok || !res.body) throw new Error("Server error " + res.status);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value);
        setMessages([...history, { role: "bot", text: reply }]);
      }
    } catch (err) {
      console.error(err);
      setMessages([
        ...history,
        { role: "bot", text: "Sorry, something went wrong. Please try again." },
      ]);
    }
  }

  return (
    <main className="mx-auto max-w-2xl p-4">
      <h1 className="text-2xl font-bold mb-4">Hong Ngoc PTM Assistant</h1>
      <p className="mb-4 rounded border border-yellow-500 p-2 text-sm">
  Unofficial student project, not run by Hong Ngoc Hospital. For official help,
  call <strong>024 7300 8866</strong>. Emergencies: <strong>115</strong>.
</p>

      <div className="space-y-2 mb-4">
        {messages.map((m, i) => (
          <div
            key={i}
            className={m.role === "user" ? "text-right" : "text-left"}
          >
            <span className="inline-block rounded-lg border px-3 py-2 whitespace-pre-wrap">
              {renderText(m.text)}
            </span>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <textarea
          className="flex-1 border rounded p-2"
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question..."
        />
        <button className="border rounded px-4" onClick={send}>
          Send
        </button>
      </div>
    </main>
  );
}