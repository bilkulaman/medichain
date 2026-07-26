"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import SearchBar from "@/components/SearchBar";
import PatientCard, { PatientCardData } from "@/components/PatientCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useWallet } from "@/context/WalletContext";
import { fetchAllPatients, fetchPatient } from "@/services/contract";

export default function DoctorDashboard() {
  const { address } = useWallet();
  const [patients, setPatients] = useState<PatientCardData[]>([]);
  const [filtered, setFiltered] = useState<PatientCardData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!address) return;
    (async () => {
      try {
        const wallets = await fetchAllPatients();
        const details = await Promise.all(
          wallets.map(async (w: string) => {
            const p = await fetchPatient(w);
            return {
              wallet: w,
              name: p.name,
              age: Number(p.age),
              gender: p.gender,
              bloodGroup: p.bloodGroup,
              doctor: p.doctor,
            };
          })
        );
        const assigned = details.filter(
          (p: any) => p.doctor?.toLowerCase() === address.toLowerCase()
        );
        setPatients(assigned);
        setFiltered(assigned);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [address]);

  function handleSearch(query: string) {
    const q = query.toLowerCase();
    setFiltered(
      patients.filter(
        (p) => p.name.toLowerCase().includes(q) || p.wallet.toLowerCase().includes(q)
      )
    );
  }

  return (
    <main>
      <Navbar />
      <section className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-display font-bold mb-6">Doctor Dashboard 🩺</h1>
        <div className="mb-6">
          <SearchBar onSearch={handleSearch} placeholder="Search your patients..." />
        </div>

        {loading ? (
          <LoadingSpinner label="Loading patients..." />
        ) : filtered.length === 0 ? (
          <p className="text-muted text-sm">No assigned patients found.</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <PatientCard key={p.wallet} patient={p} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
