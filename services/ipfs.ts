export async function uploadFile(file: File): Promise<{ cid: string }> {
  const form = new FormData();
  form.append("file", file);

  const res = await fetch("/api/ipfs/upload", { method: "POST", body: form });
  if (!res.ok) throw new Error((await res.json()).error || "Upload failed");
  return res.json();
}

export function downloadUrl(cid: string): string {
  return `/api/ipfs/download?cid=${cid}`;
}
