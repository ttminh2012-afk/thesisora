import { NextResponse } from "next/server";

import { lookupOpenAccess, validatePdfUrl } from "@/lib/literature/unpaywall";

export async function GET(_request: Request, { params }: { params: Promise<{ doi: string }> }) {
  const { doi } = await params;
  const decoded = decodeURIComponent(doi);

  try {
    const result = await lookupOpenAccess(decoded);

    if (!result) {
      return NextResponse.json({ isOa: false, oaStatus: "unknown", bestLocation: null, locations: [] });
    }

    let validated = null;
    if (result.bestLocation?.url) {
      const check = await validatePdfUrl(result.bestLocation.url);
      validated = { ...result.bestLocation, ...check };
    }

    return NextResponse.json({ ...result, bestLocation: validated ?? result.bestLocation });
  } catch (error) {
    return NextResponse.json({ error: "Unpaywall lookup failed", detail: String(error) }, { status: 502 });
  }
}
