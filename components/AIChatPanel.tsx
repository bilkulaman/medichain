"use client";

import { useState } from "react";
import { askAI, AIRole } from "@/services/ai";

type Message = { role: "user" | "ai"; text: string };

export default function AIChatPanel({ aiRole, context }: { aiRole: AIRole; context?: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send() {
    if (!input.trim()) return;
    const prompt = input;
    setMessages((m) => [...m, { role: "user", text: prompt }]);
    setInput("");
    setLoading(true);
    try {
      const answer = await askAI(aiRole, prompt, context);
      setMessages((m) => [...m, { role: "ai", text: answer }]);
    } catch (e: any) {
      setMessages((m) => [...m, { role: "ai", text: `Error: ${e?.message || "AI failed"}` }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card flex flex-col h-[500px]">
      <h3 className="font-display font-semibold mb-3 flex items-center gap-2">✨ AI Assistant</h3>
      <div className="flex-1 overflow-y-auto space-y-3 mb-3 pr-1">
        {messages.length === 0 && (
          <p className="text-muted text-sm">Ask about medicines, diagnoses, diet plans, or records 💊</p>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`text-sm rounded-2xl px-4 py-2.5 max-w-[85%] whitespace-pre-wrap border-2 border-ink ${
              m.role === "user" ? "bg-lime ml-auto" : "bg-paper"
            }`}
          >
            {m.text}
          </div>
        ))}
        {loading && <p className="text-muted text-xs">Thinking...</p>}
      </div>
      <div className="flex gap-2">
        <input
          className="input"
          placeholder="Ask the AI assistant..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button className="btn-primary text-sm" onClick={send} disabled={loading}>
          Send
        </button>
      </div>
    </div>
  );
}
