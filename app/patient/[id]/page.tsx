"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import MedicalTimeline, { TimelineRecord } from "@/components/MedicalTimeline";
import RecordTable from "@/components/RecordTable";
import UploadModal from "@/components/UploadModal";
import AIChatPanel from "@/components/AIChatPanel";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useRole } from "@/hooks/useRole";
import { fetchPatient, fetchPatientRecords } from "@/services/contract";

export default function PatientDetailsPage() {
  const params = useParams();
  const wallet = params.id as string;
  const { isDoctor, isHospital } = useRole();

  const [patient, setPatient] = useState<any>(null);
  const [records, setRecords] = useState<TimelineRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUpload, setShowUpload] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const p = await fetchPatient(wallet);
      setPatient(p);
      const recs = await fetchPatientRecords(wallet);
      setRecords(
        recs.map((r: any) => ({
          cid: r.cid,
          recordType: r.recordType,
          uploadedBy: r.uploadedBy,
          timestamp: Number(r.timestamp),
        }))
      );
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (wallet) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wallet]);

  return (
    <main>
      <Navbar />
      <section className="max-w-6xl mx-auto px-6 py-10">
        {loading ? (
          <LoadingSpinner label="Loading patient..." />
        ) : !patient ? (
          <p className="text-muted text-sm">Patient not found.</p>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div>
                <h1 className="text-2xl font-semibold">{patient.name}</h1>
                <p className="text-muted text-xs">{wallet}</p>
              </div>
              {(isDoctor || isHospital) && (
                <button className="btn-primary text-sm" onClick={() => setShowUpload(true)}>
                  Upload Record
                </button>
              )}
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-6">
                <div className="card grid grid-cols-2 gap-3 text-sm">
                  <p><span className="text-muted">Age:</span> {Number(patient.age)}</p>
                  <p><span className="text-muted">Gender:</span> {patient.gender}</p>
                  <p><span className="text-muted">Blood Group:</span> {patient.bloodGroup}</p>
                  <p><span className="text-muted">Allergies:</span> {patient.allergies || "None"}</p>
                  <p><span className="text-muted">Emergency Contact:</span> {patient.emergencyContact}</p>
                  <p><span className="text-muted">Doctor:</span> {patient.doctor?.slice(0, 8)}...</p>
                </div>

                <div className="card">
                  <h2 className="font-semibold mb-4">Timeline</h2>
                  <MedicalTimeline records={records} />
                </div>

                <div className="card overflow-x-auto">
                  <h2 className="font-semibold mb-4">Records</h2>
                  <RecordTable records={records} />
                </div>
              </div>

              <AIChatPanel
                aiRole={isDoctor ? "doctor" : isHospital ? "hospital" : "patient"}
                context={JSON.stringify(
                  { patient, records },
                  (_key, value) => (typeof value === "bigint" ? value.toString() : value)
                )}
              />
            </div>
          </>
        )}
      </section>

      {patient && (
        <UploadModal
          patientWallet={wallet}
          open={showUpload}
          onClose={() => setShowUpload(false)}
          onUploaded={load}
        />
      )}
    </main>
  );
}
