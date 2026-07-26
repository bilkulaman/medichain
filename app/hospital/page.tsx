"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import SearchBar from "@/components/SearchBar";
import PatientCard, { PatientCardData } from "@/components/PatientCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import Toast from "@/components/Toast";
import { useWallet } from "@/context/WalletContext";
import { fetchAllPatients, fetchPatient, registerPatient, assignDoctor } from "@/services/contract";

export default function HospitalDashboard() {
  const { address } = useWallet();
  const [patients, setPatients] = useState<PatientCardData[]>([]);
  const [filtered, setFiltered] = useState<PatientCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const [showRegister, setShowRegister] = useState(false);
  const [form, setForm] = useState({
    wallet: "", name: "", age: "", gender: "", bloodGroup: "", allergies: "", emergencyContact: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const [showAssign, setShowAssign] = useState(false);
  const [assignForm, setAssignForm] = useState({ patientWallet: "", doctorWallet: "" });

  async function loadPatients() {
    setLoading(true);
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
          };
        })
      );
      setPatients(details);
      setFiltered(details);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (address) loadPatients();
  }, [address]);

  function handleSearch(query: string) {
    const q = query.toLowerCase();
    setFiltered(
      patients.filter((p) => p.name.toLowerCase().includes(q) || p.wallet.toLowerCase().includes(q))
    );
  }

  // Simple client-side duplicate detection by name similarity
  const duplicates = patients.filter(
    (p, i) => patients.findIndex((o) => o.name.trim().toLowerCase() === p.name.trim().toLowerCase()) !== i
  );

  async function handleRegister() {
    setSubmitting(true);
    try {
      await registerPatient({
        wallet: form.wallet,
        name: form.name,
        age: Number(form.age),
        gender: form.gender,
        bloodGroup: form.bloodGroup,
        allergies: form.allergies,
        emergencyContact: form.emergencyContact,
      });
      setToast("Patient registered successfully.");
      setShowRegister(false);
      setForm({ wallet: "", name: "", age: "", gender: "", bloodGroup: "", allergies: "", emergencyContact: "" });
      loadPatients();
    } catch (e: any) {
      setToast(e?.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleAssign() {
    setSubmitting(true);
    try {
      await assignDoctor(assignForm.patientWallet, assignForm.doctorWallet);
      setToast("Doctor assigned successfully.");
      setShowAssign(false);
      setAssignForm({ patientWallet: "", doctorWallet: "" });
    } catch (e: any) {
      setToast(e?.message || "Assignment failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <Navbar />
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <h1 className="text-3xl font-display font-bold">Hospital Dashboard 🏥</h1>
          <div className="flex gap-3">
            <button className="btn-outline text-sm" onClick={() => setShowAssign(true)}>
              Assign Doctor
            </button>
            <button className="btn-primary text-sm" onClick={() => setShowRegister(true)}>
              Register Patient
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card bg-lime/20">
            <p className="text-muted text-xs mb-1">Total Patients 🧑‍🤝‍🧑</p>
            <p className="text-3xl font-display font-bold">{patients.length}</p>
          </div>
          <div className="card bg-coral/20">
            <p className="text-muted text-xs mb-1">Possible Duplicates ⚠️</p>
            <p className="text-3xl font-display font-bold text-coral">{duplicates.length}</p>
          </div>
          <div className="card bg-teal/20">
            <p className="text-muted text-xs mb-1">Hospital Wallet 🏦</p>
            <p className="text-sm mt-2 font-medium">{address?.slice(0, 10)}...{address?.slice(-6)}</p>
          </div>
        </div>

        <div className="mb-6">
          <SearchBar onSearch={handleSearch} placeholder="Search all patients..." />
        </div>

        {loading ? (
          <LoadingSpinner label="Loading patients..." />
        ) : filtered.length === 0 ? (
          <p className="text-muted text-sm">No patients registered yet.</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <PatientCard key={p.wallet} patient={p} />
            ))}
          </div>
        )}
      </section>

      {showRegister && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4">
          <div className="card w-full max-w-md max-h-[85vh] overflow-y-auto">
            <h3 className="font-semibold mb-4">Register Patient</h3>
            <div className="space-y-3">
              <input className="input" placeholder="Wallet address" value={form.wallet}
                onChange={(e) => setForm({ ...form, wallet: e.target.value })} />
              <input className="input" placeholder="Full name" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input className="input" placeholder="Age" type="number" value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })} />
              <input className="input" placeholder="Gender" value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })} />
              <input className="input" placeholder="Blood group" value={form.bloodGroup}
                onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })} />
              <input className="input" placeholder="Allergies" value={form.allergies}
                onChange={(e) => setForm({ ...form, allergies: e.target.value })} />
              <input className="input" placeholder="Emergency contact" value={form.emergencyContact}
                onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })} />
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <button className="btn-outline text-sm" onClick={() => setShowRegister(false)}>Cancel</button>
              <button className="btn-primary text-sm" disabled={submitting} onClick={handleRegister}>
                {submitting ? "Registering..." : "Register"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showAssign && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4">
          <div className="card w-full max-w-md">
            <h3 className="font-semibold mb-4">Assign Doctor</h3>
            <div className="space-y-3">
              <input className="input" placeholder="Patient wallet" value={assignForm.patientWallet}
                onChange={(e) => setAssignForm({ ...assignForm, patientWallet: e.target.value })} />
              <input className="input" placeholder="Doctor wallet" value={assignForm.doctorWallet}
                onChange={(e) => setAssignForm({ ...assignForm, doctorWallet: e.target.value })} />
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <button className="btn-outline text-sm" onClick={() => setShowAssign(false)}>Cancel</button>
              <button className="btn-primary text-sm" disabled={submitting} onClick={handleAssign}>
                {submitting ? "Assigning..." : "Assign"}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </main>
  );
}
