export default function DoctorCard({ wallet, patientCount }: { wallet: string; patientCount: number }) {
  return (
    <div className="card">
      <h3 className="font-semibold mb-1">Doctor</h3>
      <p className="text-xs text-muted mb-2">
        {wallet.slice(0, 8)}...{wallet.slice(-6)}
      </p>
      <p className="text-sm text-teal">{patientCount} assigned patients</p>
    </div>
  );
}
