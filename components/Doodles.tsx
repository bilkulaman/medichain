export function DoodleHeartbeat({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 40" className={`doodle ${className}`} width="120" height="40">
      <path
        d="M2 20h20l6-15 8 30 6-22 5 7h20l6-10 6 10h45"
        fill="none"
        stroke="#FF6B4A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleStar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`doodle ${className}`} width="30" height="30">
      <path
        d="M20 2 L24 16 L38 20 L24 24 L20 38 L16 24 L2 20 L16 16 Z"
        fill="#C8F169"
        stroke="#16261F"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function DoodleSquiggle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 20" className={`doodle ${className}`} width="160" height="16">
      <path
        d="M2 10 Q 15 2, 28 10 T 54 10 T 80 10 T 106 10 T 132 10 T 158 10 T 184 10"
        fill="none"
        stroke="#2DD4BF"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DoodlePlus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`doodle ${className}`} width="22" height="22">
      <path
        d="M12 3v18M3 12h18"
        stroke="#FF6B4A"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
