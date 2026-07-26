import Link from "next/link";

export type PatientCardData = {
  wallet: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
};

export default function PatientCard({ patient }: { patient: PatientCardData }) {
  return (
    <Link href={`/patient/${patient.wallet}`} className="card hover:border-teal transition-colors block">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold">{patient.name || "Unnamed Patient"}</h3>
        <span className="text-xs text-muted">{patient.bloodGroup}</span>
      </div>
      <p className="text-xs text-muted mb-1">
        {patient.wallet.slice(0, 8)}...{patient.wallet.slice(-6)}
      </p>
      <p className="text-sm text-muted">
        {patient.age} yrs • {patient.gender}
      </p>
    </Link>
  );
}
