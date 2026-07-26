import Link from "next/link";
import Navbar from "@/components/Navbar";
import { DoodleHeartbeat, DoodleStar, DoodleSquiggle, DoodlePlus } from "@/components/Doodles";

export default function LandingPage() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-2 gap-10 items-center relative">
        <DoodleStar className="absolute top-4 right-10 hidden md:block animate-pulse" />
        <div>
          <span className="eyebrow mb-6">🔒 Yours, not the hospital's</span>
          <h1 className="text-5xl md:text-6xl font-display font-bold leading-[1.05] mb-6">
            Your health records,
            <br />
            <span className="text-coral">finally yours</span> 🎉
          </h1>
          <p className="text-forest/80 text-lg max-w-md mb-8">
            MediChain puts your medical history on the blockchain and your files on IPFS — no
            hospital silo, no lost paperwork, just your wallet and your data.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/login" className="btn-primary">
              Connect & get started →
            </Link>
            <Link href="/#how-it-works" className="btn-outline">
              See how it works
            </Link>
          </div>
          <DoodleSquiggle className="mt-8" />
        </div>

        <div className="relative">
          <div className="card bg-lime/30 rotate-2">
            <div className="flex items-center justify-between mb-4">
              <span className="font-display font-semibold">Health Snapshot</span>
              <span className="text-2xl">🫀</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="card-flat !p-4 -rotate-1">
                <p className="text-muted text-xs mb-1">Records synced</p>
                <p className="text-3xl font-display font-bold text-coral">128</p>
              </div>
              <div className="card-flat !p-4 rotate-1">
                <p className="text-muted text-xs mb-1">Doctors linked</p>
                <p className="text-3xl font-display font-bold text-teal">4</p>
              </div>
              <div className="card-flat !p-4 col-span-2 rotate-1">
                <p className="text-muted text-xs mb-1">Last checkup</p>
                <p className="font-semibold">Uploaded via IPFS, 2 days ago ✅</p>
              </div>
            </div>
          </div>
          <DoodlePlus className="absolute -bottom-4 -left-4" />
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <h2 className="text-3xl font-display font-bold">Built different, on purpose 🛠️</h2>
          <DoodleHeartbeat />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { emoji: "🔗", title: "On-chain identity", desc: "Your role & metadata verified straight from the smart contract — no admin can fake it.", bg: "bg-lime/30" },
            { emoji: "📦", title: "IPFS storage", desc: "Files never touch the chain — only a content hash does. Fast, cheap, tamper-proof.", bg: "bg-coral/20" },
            { emoji: "🤖", title: "AI co-pilot", desc: "Groq-powered insights for patients, doctors, and hospitals — ask anything, anytime.", bg: "bg-teal/20" },
          ].map((f) => (
            <div key={f.title} className={`card ${f.bg} hover:-translate-y-1 transition-transform`}>
              <span className="text-3xl mb-3 block">{f.emoji}</span>
              <h3 className="font-display font-semibold mb-2 text-lg">{f.title}</h3>
              <p className="text-sm text-forest/80">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-display font-bold mb-3 text-center">How blockchain works here 🧩</h2>
        <p className="text-center text-forest/70 mb-10 max-w-lg mx-auto">
          Four simple steps, no middlemen, no passwords lost in an inbox somewhere.
        </p>
        <div className="grid md:grid-cols-4 gap-6 text-sm">
          {[
            { icon: "🏥", step: "Hospital registers your wallet on-chain" },
            { icon: "🩺", step: "Doctor assigned, records uploaded to IPFS" },
            { icon: "⛓️", step: "Contract stores only the CID + metadata" },
            { icon: "📱", step: "You review history & chat with AI anytime" },
          ].map((s, i) => (
            <div key={i} className="card text-center hover:rotate-1 transition-transform">
              <span className="text-4xl block mb-3">{s.icon}</span>
              <p className="text-forest/80">{s.step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AI */}
      <section id="ai" className="max-w-6xl mx-auto px-6 py-16">
        <div className="card bg-forest text-cream grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-4xl mb-4 block">💬✨</span>
            <h2 className="text-3xl font-display font-bold text-yellow-500 mb-6">Ask MediChain AI anything</h2>
            <p className="text-amber-900 mb-6">
              Medicine explanations, side effects, diet plans, diagnosis summaries, duplicate
              detection for hospitals — powered by Groq, tuned to your role.
            </p>
            <Link href="/login" className="btn-primary inline-block">
              Try it after login
            </Link>
          </div>
          <div className="space-y-3">
            {["Explain my prescription 💊", "What should I eat this week? 🥗", "Summarize this patient for me 📋"].map((q) => (
              <div key={q} className="bg-cream text-ink rounded-2xl border-2 border-ink px-4 py-3 text-sm font-medium">
                {q}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="border-t-2 border-ink mt-8 py-10 text-center text-sm text-forest/70">
        <p>MediChain — an MVP built for fun 🎈. Not a substitute for professional medical advice.</p>
      </footer>
    </main>
  );
}
