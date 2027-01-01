import { NextResponse } from "next/server";
import { getAdminSession, isAdminConfigured } from "@/lib/admin-auth";
import { readPortfolioBundle } from "@/lib/content-store";

export async function GET() {
  const configured = isAdminConfigured();
  const session = await getAdminSession();
  const bundle = await readPortfolioBundle();

  return NextResponse.json(
    {
      configured,
      authenticated: Boolean(session),
      username: session?.u ?? null,
      storageMode: bundle.storageMode,
    },
    { headers: { "Cache-Control": "no-store, private" } }
  );
}
