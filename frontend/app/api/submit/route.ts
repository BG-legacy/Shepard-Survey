import { NextResponse } from "next/server";
import { getServerClient, SURVEY_TABLE } from "@/lib/supabase";
import { EMPTY_ANSWERS, type SurveyAnswers } from "@/lib/survey";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function asString(value: unknown, max = 5000): string | null {
  if (value === null || value === undefined) return null;
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, max);
}

function asStringArray(value: unknown, max = 50): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((v): v is string => typeof v === "string")
    .map((v) => v.trim())
    .filter((v) => v.length > 0)
    .slice(0, max);
}

function asLikelihood(value: unknown): number | null {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return null;
  const rounded = Math.round(n);
  if (rounded < 1 || rounded > 10) return null;
  return rounded;
}

function sanitize(input: Partial<SurveyAnswers>): SurveyAnswers {
  return {
    name: asString(input.name, 200) ?? "",
    role: asString(input.role, 200) ?? "",
    community_size: asString(input.community_size, 200) ?? "",
    slip_through_frequency: asString(input.slip_through_frequency, 200) ?? "",
    tools_used: asStringArray(input.tools_used),
    hardest_part_care: asString(input.hardest_part_care, 5000) ?? "",
    ai_belongs: asStringArray(input.ai_belongs),
    ai_never: asString(input.ai_never, 5000) ?? "",
    congregation_reaction: asString(input.congregation_reaction, 200) ?? "",
    hurting_hidden: asString(input.hurting_hidden, 200) ?? "",
    handoff_feeling: asString(input.handoff_feeling, 200) ?? "",
    nearby_churches_feeling: asString(input.nearby_churches_feeling, 200) ?? "",
    sanctuary_where: asStringArray(input.sanctuary_where),
    sanctuary_concerns: asString(input.sanctuary_concerns, 5000) ?? "",
    group_challenge: asString(input.group_challenge, 300) ?? "",
    group_help: asStringArray(input.group_help, 2),
    likelihood_score: asLikelihood(input.likelihood_score),
    wish_solved: asString(input.wish_solved, 5000) ?? "",
    open_to_conversation: asString(input.open_to_conversation, 200) ?? "",
    contact_info: asString(input.contact_info, 500) ?? "",
  };
}

export async function POST(req: Request) {
  let body: Partial<SurveyAnswers>;
  try {
    body = (await req.json()) as Partial<SurveyAnswers>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const sanitized = sanitize(body || EMPTY_ANSWERS);

  // Server-side enforcement of the same required fields the form validates.
  const missing: string[] = [];
  if (!sanitized.community_size) missing.push("community_size");
  if (!sanitized.slip_through_frequency) missing.push("slip_through_frequency");
  if (!sanitized.likelihood_score) missing.push("likelihood_score");
  if (missing.length > 0) {
    return NextResponse.json(
      { error: `Missing required fields: ${missing.join(", ")}` },
      { status: 400 }
    );
  }

  try {
    const supabase = getServerClient();
    const { error } = await supabase.from(SURVEY_TABLE).insert([sanitized]);
    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json({ error: "Could not save your response." }, { status: 500 });
    }
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Submit error:", err);
    const message = err instanceof Error ? err.message : "Unexpected error.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
