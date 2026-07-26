"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import MedicalTimeline, { TimelineRecord } from "@/components/MedicalTimeline";
import AIChatPanel from "@/components/AIChatPanel";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useWallet } from "@/context/WalletContext";
import { fetchPatient, fetchPatientRecords } from "@/services/contract";

export default function PatientDashboard() {
  const { address } = useWallet();
  const [patient, setPatient] = useState<any>(null);
  const [records, setRecords] = useState<TimelineRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!address) return;
    (async () => {
      try {
        const p = await fetchPatient(address);
        setPatient(p);
        const recs = await fetchPatientRecords(address);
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
    })();
  }, [address]);

  if (!address) {
    return (
      <main>
        <Navbar />
        <p className="text-center text-muted py-24">Connect your wallet to view your dashboard.</p>
      </main>
    );
  }

  return (
    <main>
      <Navbar />
      <section className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-display font-bold mb-6">My Health Record 🩺</h1>

        {loading ? (
          <LoadingSpinner label="Loading your records..." />
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <div className="card bg-lime/20">
                <h2 className="font-display font-semibold mb-4">Profile 👤</h2>
                {patient ? (
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <p><span className="text-muted">Name:</span> {patient.name}</p>
                    <p><span className="text-muted">Age:</span> {Number(patient.age)}</p>
                    <p><span className="text-muted">Gender:</span> {patient.gender}</p>
                    <p><span className="text-muted">Blood Group:</span> {patient.bloodGroup}</p>
                    <p><span className="text-muted">Allergies:</span> {patient.allergies || "None"}</p>
                    <p><span className="text-muted">Doctor:</span> {patient.doctor?.slice(0, 8)}...</p>
                  </div>
                ) : (
                  <p className="text-muted text-sm">No profile found. Ask your hospital to register you.</p>
                )}
              </div>

              <div className="card">
                <h2 className="font-display font-semibold mb-4">Medical Timeline 📅</h2>
                <MedicalTimeline records={records} />
              </div>
            </div>

            <AIChatPanel
              aiRole="patient"
              context={
                patient
                  ? JSON.stringify(patient, (_key, value) =>
                      typeof value === "bigint" ? value.toString() : value
                    )
                  : undefined
              }
            />
          </div>
        )}
      </section>
    </main>
  );
}
