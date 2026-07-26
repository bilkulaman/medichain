const LABELS: Record<number, string> = {
  0: "No Role",
  1: "Patient 🧑",
  2: "Doctor 🩺",
  3: "Hospital 🏥",
};

const COLORS: Record<number, string> = {
  0: "bg-muted/20 text-muted border-muted",
  1: "bg-teal/20 text-forest border-teal",
  2: "bg-coral/20 text-coral border-coral",
  3: "bg-lime/40 text-forest border-ink",
};

export default function RoleBadge({ role }: { role: number }) {
  return (
    <span className={`text-xs font-semibold px-3 py-1 rounded-pill border-2 ${COLORS[role] || COLORS[0]}`}>
      {LABELS[role] || "Unknown"}
    </span>
  );
}
