"use client";

import { useEffect } from "react";

type ToastProps = {
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
};

const COLORS = {
  success: "border-teal text-forest",
  error: "border-coral text-coral",
  info: "border-ink text-ink",
};

const ICONS = { success: "✅", error: "⚠️", info: "💬" };

export default function Toast({ message, type = "info", onClose }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 bg-paper border-2 ${COLORS[type]} rounded-xl px-4 py-3 text-sm shadow-pop flex items-center gap-2`}
    >
      <span>{ICONS[type]}</span>
      {message}
    </div>
  );
}
