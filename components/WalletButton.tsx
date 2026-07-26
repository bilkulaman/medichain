"use client";

import { useWallet } from "@/context/WalletContext";

export default function WalletButton() {
  const { address, connecting, connect, disconnect } = useWallet();

  if (address) {
    return (
      <button onClick={disconnect} className="btn-outline text-sm">
        {address.slice(0, 6)}...{address.slice(-4)}
      </button>
    );
  }

  return (
    <button onClick={connect} disabled={connecting} className="btn-primary text-sm">
      {connecting ? "Connecting..." : "Connect Wallet 🦊"}
    </button>
  );
}
