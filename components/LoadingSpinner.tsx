export default function LoadingSpinner({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 text-muted text-sm py-6 justify-center">
      <span className="w-4 h-4 border-2 border-teal border-t-transparent rounded-full animate-spin" />
      {label || "Loading..."}
    </div>
  );
}
