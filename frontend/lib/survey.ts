/**
 * Single source of truth for the Shepherd survey.
 *
 * The form, API validation, dashboard charts, and CSV export
 * all read from these constants, so labels and ordering stay
 * consistent everywhere.
 */

export type Role =
  | "Lead Pastor"
  | "Associate / Assistant Pastor"
  | "Executive Pastor"
  | "Care Pastor"
  | "Small Group Leader"
  | "Bible Study Leader"
  | "Youth / Student Ministry Leader"
  | "Deacon / Elder"
  | "Church Administrator"
  | "Volunteer / Lay Leader"
  | "Other";

export const ROLES: Role[] = [
  "Lead Pastor",
  "Associate / Assistant Pastor",
  "Executive Pastor",
  "Care Pastor",
  "Small Group Leader",
  "Bible Study Leader",
  "Youth / Student Ministry Leader",
  "Deacon / Elder",
  "Church Administrator",
  "Volunteer / Lay Leader",
  "Other",
];

export const COMMUNITY_SIZES = [
  "Small group or Bible study (under 20 people)",
  "Church under 100 members",
  "Church 100 to 500 members",
  "Church 500 to 1,500 members",
  "Church over 1,500 members",
] as const;
export type CommunitySize = (typeof COMMUNITY_SIZES)[number];

export const SLIP_FREQUENCIES = [
  "Rarely — we have a solid follow-up system",
  "Sometimes — people still slip away despite our efforts",
  "Often — it happens more than we'd like to admit",
  "Constantly — this is one of our biggest challenges",
] as const;
export type SlipFrequency = (typeof SLIP_FREQUENCIES)[number];

export const TOOLS = [
  "Planning Center",
  "Breeze",
  "ChurchTrac",
  "Group text / WhatsApp / Facebook group",
  "Spreadsheets",
  "Nothing formal — it's all in my head",
  "Something else",
] as const;
export type Tool = (typeof TOOLS)[number];

export const AI_BELONGS_OPTIONS = [
  "Tracking attendance and engagement patterns so I don't have to",
  "Drafting follow-up messages so I know what to say",
  "Providing an anonymous space for people to open up before they're ready to talk to a person",
  "Flagging when someone may be in crisis so I can step in",
  "Summarizing who needs attention each week",
  "Honestly — I don't think AI belongs in this space at all",
] as const;
export type AiBelongs = (typeof AI_BELONGS_OPTIONS)[number];

export const CONGREGATION_REACTIONS = [
  "Most would be open if it genuinely helped them be cared for",
  "Mixed — some would appreciate it, others would push back",
  "Skeptical — faith and AI don't sit easily together for most of my people",
  "I honestly don't know how they'd react",
] as const;
export type CongregationReaction = (typeof CONGREGATION_REACTIONS)[number];

export const HURTING_HIDDEN_OPTIONS = [
  "Yes — I know there are people I am not reaching",
  "Probably — I sense it but cannot confirm it",
  "I am not sure — that is part of the problem",
  "Not really — our community is pretty open",
] as const;
export type HurtingHidden = (typeof HURTING_HIDDEN_OPTIONS)[number];

export const HANDOFF_FEELINGS = [
  "Love it — that is exactly the kind of warm handoff we need",
  "Open to it — I would want to know how the handoff works before committing",
  "Cautious — I would need to make sure my team is ready to receive those referrals",
  "Not sure it is right for us — we are not set up for that kind of outreach yet",
] as const;
export type HandoffFeeling = (typeof HANDOFF_FEELINGS)[number];

export const NEARBY_CHURCH_FEELINGS = [
  "That is generous and I respect it — care over competition",
  "Fine with it as long as our church is offered first",
  "I would want more control over which churches get suggested",
  "That makes me uncomfortable — I would rather it only connect to our church",
] as const;
export type NearbyChurchFeeling = (typeof NEARBY_CHURCH_FEELINGS)[number];

export const SANCTUARY_WHERE_OPTIONS = [
  "Our church website",
  "Shared privately with my small group",
  "Offered to my Bible study members",
  "Available for youth or student ministry",
  "Linked from the bulletin or visitor card",
  "I would not use this feature",
] as const;
export type SanctuaryWhere = (typeof SANCTUARY_WHERE_OPTIONS)[number];

export const GROUP_CHALLENGES = [
  "I have no visibility into how people are doing between sessions",
  "I want to follow up but I don't have the time or know what to say",
  "Some members never open up in the group setting",
  "People drift away quietly and I only notice when they are already gone",
  "I don't lead a group — this doesn't apply to me",
] as const;
export type GroupChallenge = (typeof GROUP_CHALLENGES)[number];

export const GROUP_HELP_OPTIONS = [
  "A weekly nudge telling me who to check in with and why",
  "An anonymous space group members can use when they are not ready to share openly",
  "AI-drafted check-in messages personalized to each person",
  "A way to track prayer requests and follow up on them automatically",
  "Honestly, I just need more time — tools are not the problem",
] as const;
export type GroupHelp = (typeof GROUP_HELP_OPTIONS)[number];

export const OPEN_TO_CONVERSATION_OPTIONS = [
  "Yes — here is how to reach me",
  "Maybe — follow up and I will see",
  "No thanks, but glad this is being built",
] as const;
export type OpenToConversation = (typeof OPEN_TO_CONVERSATION_OPTIONS)[number];

export type SurveyAnswers = {
  name: string;
  role: string;
  community_size: string;
  slip_through_frequency: string;
  tools_used: string[];
  hardest_part_care: string;
  ai_belongs: string[];
  ai_never: string;
  congregation_reaction: string;
  hurting_hidden: string;
  handoff_feeling: string;
  nearby_churches_feeling: string;
  sanctuary_where: string[];
  sanctuary_concerns: string;
  group_challenge: string;
  group_help: string[];
  likelihood_score: number | null;
  wish_solved: string;
  open_to_conversation: string;
  contact_info: string;
};

export const EMPTY_ANSWERS: SurveyAnswers = {
  name: "",
  role: "",
  community_size: "",
  slip_through_frequency: "",
  tools_used: [],
  hardest_part_care: "",
  ai_belongs: [],
  ai_never: "",
  congregation_reaction: "",
  hurting_hidden: "",
  handoff_feeling: "",
  nearby_churches_feeling: "",
  sanctuary_where: [],
  sanctuary_concerns: "",
  group_challenge: "",
  group_help: [],
  likelihood_score: null,
  wish_solved: "",
  open_to_conversation: "",
  contact_info: "",
};

/**
 * Column metadata for CSV export and the dashboard tables.
 * Keep this in sync with the database schema and the form.
 */
export type SurveyColumn = {
  key: keyof SurveyAnswers | "created_at" | "id";
  header: string;
  type: "text" | "list" | "number" | "timestamp";
};

export const SURVEY_COLUMNS: SurveyColumn[] = [
  { key: "id", header: "Response ID", type: "text" },
  { key: "created_at", header: "Submitted At", type: "timestamp" },
  { key: "name", header: "Name", type: "text" },
  { key: "role", header: "Role", type: "text" },
  { key: "community_size", header: "Community Size", type: "text" },
  { key: "slip_through_frequency", header: "How often people slip through the cracks", type: "text" },
  { key: "tools_used", header: "Tools currently used", type: "list" },
  { key: "hardest_part_care", header: "Hardest part of caring for your people", type: "text" },
  { key: "ai_belongs", header: "Where AI belongs", type: "list" },
  { key: "ai_never", header: "Where AI should never go", type: "text" },
  { key: "congregation_reaction", header: "How congregation would react to AI", type: "text" },
  { key: "hurting_hidden", header: "Hurting people not coming forward", type: "text" },
  { key: "handoff_feeling", header: "Feeling about church warm handoff", type: "text" },
  { key: "nearby_churches_feeling", header: "Feeling about nearby church suggestions", type: "text" },
  { key: "sanctuary_where", header: "Where to offer Sanctuary Mode", type: "list" },
  { key: "sanctuary_concerns", header: "Concerns about Sanctuary Mode", type: "text" },
  { key: "group_challenge", header: "Hardest part of small group care", type: "text" },
  { key: "group_help", header: "What would help between meetings", type: "list" },
  { key: "likelihood_score", header: "Likelihood to try Shepherd (1-10)", type: "number" },
  { key: "wish_solved", header: "Care problem you wish was solved", type: "text" },
  { key: "open_to_conversation", header: "Open to a 15-minute conversation", type: "text" },
  { key: "contact_info", header: "Contact info", type: "text" },
];

export type SurveyRow = SurveyAnswers & {
  id: string;
  created_at: string;
};
