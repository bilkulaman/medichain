"use client";

import { useState } from "react";
import { uploadFile } from "@/services/ipfs";
import { addMedicalRecord } from "@/services/contract";

type Props = {
  patientWallet: string;
  open: boolean;
  onClose: () => void;
  onUploaded: () => void;
};

const RECORD_TYPES = ["prescription", "report", "scan", "diagnosis"];

export default function UploadModal({ patientWallet, open, onClose, onUploaded }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [recordType, setRecordType] = useState(RECORD_TYPES[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  async function handleUpload() {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const { cid } = await uploadFile(file);
      await addMedicalRecord(patientWallet, cid, recordType);
      onUploaded();
      onClose();
    } catch (e: any) {
      setError(e?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4">
      <div className="card w-full max-w-md">
        <h3 className="font-semibold mb-4">Upload Medical Record</h3>

        <label className="text-xs text-muted mb-1 block">Record Type</label>
        <select
          className="input mb-4"
          value={recordType}
          onChange={(e) => setRecordType(e.target.value)}
        >
          {RECORD_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <label className="text-xs text-muted mb-1 block">File (PDF, PNG, JPEG)</label>
        <input
          type="file"
          accept=".pdf,.png,.jpg,.jpeg"
          className="input mb-4"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />

        {error && <p className="text-red-400 text-xs mb-3">{error}</p>}

        <div className="flex justify-end gap-3">
          <button className="btn-outline text-sm" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary text-sm" disabled={!file || loading} onClick={handleUpload}>
            {loading ? "Uploading..." : "Upload"}
          </button>
        </div>
      </div>
    </div>
  );
}
