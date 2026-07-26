const PINATA_JWT = process.env.PINATA_JWT || "";
const PINATA_PIN_URL = "https://api.pinata.cloud/pinning/pinFileToIPFS";
export const PINATA_GATEWAY = process.env.NEXT_PUBLIC_PINATA_GATEWAY || "https://gateway.pinata.cloud/ipfs";

const ALLOWED_TYPES = ["application/pdf", "image/png", "image/jpeg"];

export async function uploadToIPFS(file: File): Promise<string> {
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error("Unsupported file type. Only PDF, PNG, JPEG allowed.");
  }

  const form = new FormData();
  form.append("file", file);

  const res = await fetch(PINATA_PIN_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${PINATA_JWT}` },
    body: form,
  });

  if (!res.ok) throw new Error(`IPFS upload failed: ${res.statusText}`);

  const data = await res.json();
  return data.IpfsHash as string;
}

export function ipfsUrl(cid: string): string {
  return `${PINATA_GATEWAY}/${cid}`;
}

export async function downloadFromIPFS(cid: string): Promise<Blob> {
  const res = await fetch(ipfsUrl(cid));
  if (!res.ok) throw new Error("Failed to fetch from IPFS");
  return res.blob();
}
