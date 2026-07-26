"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { connectWallet, fetchRole } from "@/services/contract";

type WalletState = {
  address: string | null;
  role: number;
  connecting: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
};

const WalletContext = createContext<WalletState | null>(null);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [role, setRole] = useState<number>(0);
  const [connecting, setConnecting] = useState(false);

  const syncAccount = useCallback(async (acct: string | null) => {
    if (!acct) {
      setAddress(null);
      setRole(0);
      return;
    }
    setAddress(acct);
    try {
      const r = await fetchRole(acct);
      setRole(r);
    } catch {
      setRole(0);
    }
  }, []);

  const connect = useCallback(async () => {
    setConnecting(true);
    try {
      const acct = await connectWallet();
      await syncAccount(acct);
    } finally {
      setConnecting(false);
    }
  }, [syncAccount]);

  const disconnect = useCallback(() => {
    setAddress(null);
    setRole(0);
  }, []);

  // We deliberately do NOT auto-connect on page load anymore.
  // Silent eth_accounts calls would log back into whatever account MetaMask
  // last granted access to, with no chance to pick a different one.
  // The user must click "Connect Wallet" each time, which always asks
  // permission explicitly.
  useEffect(() => {
    if (typeof window === "undefined" || !window.ethereum) return;

    // Still listen for live account/network switches WHILE connected,
    // just don't auto-reconnect silently on load.
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        syncAccount(null);
      } else {
        syncAccount(accounts[0]);
      }
    };

    const handleChainChanged = () => {
      window.location.reload();
    };

    window.ethereum.on?.("accountsChanged", handleAccountsChanged);
    window.ethereum.on?.("chainChanged", handleChainChanged);

    return () => {
      window.ethereum?.removeListener?.("accountsChanged", handleAccountsChanged);
      window.ethereum?.removeListener?.("chainChanged", handleChainChanged);
    };
  }, [syncAccount]);

  return (
    <WalletContext.Provider value={{ address, role, connecting, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error("useWallet must be used inside WalletProvider");
  return ctx;
}
