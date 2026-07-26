"use client";

import Navbar from "@/components/Navbar";
import AIChatPanel from "@/components/AIChatPanel";
import { useRole } from "@/hooks/useRole";

export default function AIAssistantPage() {
  const { isDoctor, isHospital } = useRole();
  const aiRole = isDoctor ? "doctor" : isHospital ? "hospital" : "patient";

  return (
    <main>
      <Navbar />
      <section className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-semibold mb-6">AI Assistant</h1>
        <AIChatPanel aiRole={aiRole} />
      </section>
    </main>
  );
}
