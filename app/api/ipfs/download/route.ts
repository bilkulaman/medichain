import { NextRequest, NextResponse } from "next/server";

const GATEWAY = process.env.NEXT_PUBLIC_PINATA_GATEWAY || "https://gateway.pinata.cloud/ipfs";

export async function GET(req: NextRequest) {
  const cid = req.nextUrl.searchParams.get("cid");
  if (!cid) {
    return NextResponse.json({ error: "cid query param required" }, { status: 400 });
  }

  const res = await fetch(`${GATEWAY}/${cid}`);
  if (!res.ok) {
    return NextResponse.json({ error: "Failed to fetch file from IPFS" }, { status: 502 });
  }

  const contentType = res.headers.get("content-type") || "application/octet-stream";
  const buffer = await res.arrayBuffer();

  return new NextResponse(buffer, {
    headers: {
      "Content-Type": contentType,
      "Content-Disposition": `attachment; filename="${cid}"`,
    },
  });
}
