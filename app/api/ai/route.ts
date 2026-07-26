import { NextRequest, NextResponse } from "next/server";
import { getGroqClient, GROQ_MODEL } from "@/lib/groq";

const SYSTEM_PROMPTS: Record<string, string> = {
  patient:
    "You are a helpful medical AI assistant for patients. You can explain medicines, side effects, disease info, diet plans, workout plans, recovery plans, medicine schedules, and lifestyle advice. Always add a disclaimer to consult a real doctor for medical decisions. Respond in concise markdown.",
  doctor:
    "You are a clinical AI assistant for doctors. You can summarize patient records, explain diagnoses, suggest follow-up tests, highlight allergies, and flag medication interactions. Be precise and clinical. Respond in concise markdown.",
  hospital:
    "You are an operations AI assistant for hospital administrators. You can find duplicate patient records, summarize hospital data, and generate operational insights. Respond in concise markdown.",
};

export async function POST(req: NextRequest) {
  try {
    const { role, prompt, context } = await req.json();

    if (!role || !prompt) {
      return NextResponse.json({ error: "role and prompt are required" }, { status: 400 });
    }

    const systemPrompt = SYSTEM_PROMPTS[role] || SYSTEM_PROMPTS.patient;
    const groq = getGroqClient();

    const completion = await groq.chat.completions.create({
      model: GROQ_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        ...(context ? [{ role: "system" as const, content: `Context: ${context}` }] : []),
        { role: "user", content: prompt },
      ],
      temperature: 0.4,
      max_tokens: 1024,
    });

    const answer = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ answer });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "AI request failed" }, { status: 500 });
  }
}
