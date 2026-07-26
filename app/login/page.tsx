"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { DoodleStar, DoodleSquiggle } from "@/components/Doodles";
import { useWallet } from "@/context/WalletContext";
import { ROLE } from "@/lib/contractConfig";

export default function LoginPage() {
  const { address, role, connecting, connect } = useWallet();
  const router = useRouter();

  useEffect(() => {
    if (!address) return;
    if (role === ROLE.PATIENT) router.push("/patient");
    else if (role === ROLE.DOCTOR) router.push("/doctor");
    else if (role === ROLE.HOSPITAL) router.push("/hospital");
  }, [address, role, router]);

  return (
    <main>
      <Navbar />
      <section className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div className="relative order-2 md:order-1">
          <DoodleStar className="absolute -top-8 left-4" />
          <div className="card bg-teal/20 -rotate-1">
            <p className="font-display font-semibold mb-4">What happens after you connect:</p>
            <ul className="space-y-3 text-sm text-forest/80">
              <li className="flex gap-2">🏥 <span>We check your wallet's on-chain role</span></li>
              <li className="flex gap-2">🧑 <span>Patient? Straight to your health timeline</span></li>
              <li className="flex gap-2">🩺 <span>Doctor? Your assigned patients load up</span></li>
              <li className="flex gap-2">🏢 <span>Hospital? Full admin dashboard, ready to go</span></li>
            </ul>
          </div>
        </div>

        <div className="order-1 md:order-2 text-center md:text-left">
          <span className="eyebrow mb-6">🦊 One click, no passwords</span>
          <h1 className="text-4xl font-display font-bold mb-4">Connect your wallet</h1>
          <p className="text-forest/70 mb-8 max-w-sm">
            MediChain uses MetaMask only. Your on-chain role decides your dashboard — nothing to
            remember, nothing to reset.
          </p>

          <div className="card max-w-sm mx-auto md:mx-0">
            <button onClick={connect} disabled={connecting} className="btn-primary w-full mb-3">
              {connecting ? "Connecting..." : "Connect MetaMask 🦊"}
            </button>
            {address && role === 0 && (
              <p className="text-forest/70 text-xs mt-2">
                Connected, but no role assigned yet 🕓 — ask your hospital admin to register you.
              </p>
            )}
            {address && role !== 0 && (
              <p className="text-forest/70 text-xs mt-2">
                Role found ✅ — taking you to your dashboard...
              </p>
            )}
          </div>
          <DoodleSquiggle className="mt-6 mx-auto md:mx-0" />
        </div>
      </section>
    </main>
  );
}
