import { NextRequest, NextResponse } from "next/server";

const PINATA_PIN_URL = "https://api.pinata.cloud/pinning/pinFileToIPFS";
const ALLOWED_TYPES = ["application/pdf", "image/png", "image/jpeg"];

function authHeader() {
  const jwt = process.env.PINATA_JWT || "";
  return `Bearer ${jwt}`;
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: "Unsupported file type. Only PDF, PNG, JPEG allowed." },
        { status: 400 }
      );
    }

    const uploadForm = new FormData();
    uploadForm.append("file", file);

    const res = await fetch(PINATA_PIN_URL, {
      method: "POST",
      headers: { Authorization: authHeader() },
      body: uploadForm,
    });

    if (!res.ok) {
      const errBody = await res.text();
      console.error("Pinata upload error:", res.status, errBody);
      return NextResponse.json(
        { error: `IPFS upload failed: ${res.status} ${errBody}` },
        { status: 502 }
      );
    }

    const data = await res.json();
    return NextResponse.json({ cid: data.IpfsHash });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Upload failed" }, { status: 500 });
  }
}
