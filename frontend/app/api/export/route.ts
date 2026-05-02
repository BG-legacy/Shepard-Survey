import { getServerClient, SURVEY_TABLE } from "@/lib/supabase";
import { rowsToCsv } from "@/lib/csv";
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
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    const supabase = getServerClient();
    const { data, error } = await supabase
      .from(SURVEY_TABLE)
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase export error:", error);
      return new Response("Could not export responses.", { status: 500 });
    }

    const rows = (data ?? []) as SurveyRow[];
    const csv = rowsToCsv(rows);
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `shepherd-survey-${stamp}.csv`;

    // Prepend BOM so Excel recognizes UTF-8 cleanly.
    const body = `\uFEFF${csv}`;

    return new Response(body, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Export error:", err);
    return new Response("Unexpected error.", { status: 500 });
  }
}
