import { TimelineRecord } from "./MedicalTimeline";
import { downloadUrl } from "@/services/ipfs";

export default function RecordTable({ records }: { records: TimelineRecord[] }) {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-muted border-b border-border">
          <th className="py-2">Type</th>
          <th className="py-2">Uploaded By</th>
          <th className="py-2">Date</th>
          <th className="py-2">File</th>
        </tr>
      </thead>
      <tbody>
        {records.map((r, i) => (
          <tr key={`${r.cid}-${i}`} className="border-b border-border/50">
            <td className="py-2 capitalize">{r.recordType}</td>
            <td className="py-2 text-muted">{r.uploadedBy.slice(0, 8)}...</td>
            <td className="py-2 text-muted">{new Date(r.timestamp * 1000).toLocaleDateString()}</td>
            <td className="py-2">
              <a href={downloadUrl(r.cid)} className="text-teal hover:underline" target="_blank">
                Download
              </a>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
