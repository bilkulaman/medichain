export type TimelineRecord = {
  cid: string;
  recordType: string;
  uploadedBy: string;
  timestamp: number;
};

export default function MedicalTimeline({ records }: { records: TimelineRecord[] }) {
  if (records.length === 0) {
    return <p className="text-muted text-sm">No records yet.</p>;
  }

  const sorted = [...records].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <ol className="space-y-4 border-l border-border pl-4">
      {sorted.map((r, i) => (
        <li key={`${r.cid}-${i}`} className="relative">
          <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-teal" />
          <p className="text-sm font-medium capitalize">{r.recordType}</p>
          <p className="text-xs text-muted">
            {new Date(r.timestamp * 1000).toLocaleString()} • by {r.uploadedBy.slice(0, 6)}...
          </p>
        </li>
      ))}
    </ol>
  );
}
