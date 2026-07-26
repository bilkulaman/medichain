export type AIRole = "patient" | "doctor" | "hospital";

export async function askAI(role: AIRole, prompt: string, context?: string): Promise<string> {
  const res = await fetch("/api/ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role, prompt, context }),
  });
  if (!res.ok) throw new Error((await res.json()).error || "AI request failed");
  const data = await res.json();
  return data.answer as string;
}
