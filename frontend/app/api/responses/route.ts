import { NextResponse } from "next/server";
import { getServerClient, SURVEY_TABLE } from "@/lib/supabase";
import type { SurveyRow } from "@/lib/survey";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

const DASHBOARD_PASSWORD = process.env.DASHBOARD_PASSWORD || "shepherd2026";

function isAuthorized(req: Request): boolean {
  const header = req.headers.get("x-dashboard-password");
  if (header && header === DASHBOARD_PASSWORD) return true;
  const url = new URL(req.url);
  const param = url.searchParams.get("password");
  return param === DASHBOARD_PASSWORD;
}

export async function GET(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = getServerClient();
    const { data, error } = await supabase
      .from(SURVEY_TABLE)
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase select error:", error);
      return NextResponse.json({ error: "Could not load responses." }, { status: 500 });
    }

    const rows = (data ?? []) as SurveyRow[];
    return NextResponse.json({ rows }, { status: 200 });
  } catch (err) {
    console.error("Responses error:", err);
    const message = err instanceof Error ? err.message : "Unexpected error.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
