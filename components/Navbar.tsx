"use client";

import Link from "next/link";
import WalletButton from "./WalletButton";
import Logo from "./Logo";
import { useWallet } from "@/context/WalletContext";
import RoleBadge from "./RoleBadge";

export default function Navbar() {
  const { address, role } = useWallet();

  return (
    <nav className="sticky top-0 z-40 backdrop-blur bg-cream/90 border-b-2 border-ink">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3 font-display font-bold text-lg text-ink">
          <Logo />
          MediChain
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-forest">
          <Link href="/#features" className="hover:text-coral transition-colors">Features</Link>
          <Link href="/#how-it-works" className="hover:text-coral transition-colors">How It Works</Link>
          <Link href="/#ai" className="hover:text-coral transition-colors">AI ✨</Link>
          <Link href="/#contact" className="hover:text-coral transition-colors">Contact</Link>
        </div>
        <div className="flex items-center gap-3">
          {address && <RoleBadge role={role} />}
          <WalletButton />
        </div>
      </div>
    </nav>
  );
}
