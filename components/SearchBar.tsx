"use client";

import { useState } from "react";

export default function SearchBar({
  onSearch,
  placeholder,
}: {
  onSearch: (query: string) => void;
  placeholder?: string;
}) {
  const [value, setValue] = useState("");

  return (
    <div className="flex gap-2">
      <input
        className="input"
        placeholder={placeholder || "Search by name, wallet, or patient ID"}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch(value)}
      />
      <button className="btn-primary text-sm" onClick={() => onSearch(value)}>
        Search
      </button>
    </div>
  );
}
