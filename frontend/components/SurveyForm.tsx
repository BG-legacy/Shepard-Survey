"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AI_BELONGS_OPTIONS,
  COMMUNITY_SIZES,
  CONGREGATION_REACTIONS,
  EMPTY_ANSWERS,
  GROUP_CHALLENGES,
  GROUP_HELP_OPTIONS,
  HANDOFF_FEELINGS,
  HURTING_HIDDEN_OPTIONS,
  NEARBY_CHURCH_FEELINGS,
  OPEN_TO_CONVERSATION_OPTIONS,
  ROLES,
  SANCTUARY_WHERE_OPTIONS,
  SLIP_FREQUENCIES,
  TOOLS,
  type SurveyAnswers,
} from "@/lib/survey";
import { Callout } from "./form/Callout";
import { CheckboxGroup } from "./form/CheckboxGroup";
import { FormField } from "./form/FormField";
import { LikelihoodScale } from "./form/LikelihoodScale";
import { ProgressBar } from "./form/ProgressBar";
import { RadioGroup } from "./form/RadioGroup";
import { Section } from "./form/Section";
import { Select } from "./form/Select";
import { Textarea } from "./form/Textarea";
import { TextInput } from "./form/TextInput";
import { SurveyHeader } from "./SurveyHeader";
import { ThankYou } from "./ThankYou";

type Errors = Partial<Record<keyof SurveyAnswers, string>>;

const TOTAL_SECTIONS = 6;

export function SurveyForm() {
  const [answers, setAnswers] = useState<SurveyAnswers>(EMPTY_ANSWERS);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const sectionRefs = useRef<Record<number, HTMLDivElement | null>>({});

  /**
   * Track current section for the progress bar based on which section
   * the user is closest to in the viewport. This keeps the progress
   * indicator alive even though the form is on one page.
   */
  const [currentSection, setCurrentSection] = useState(1);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const idx = Number((visible[0].target as HTMLElement).dataset.sectionIndex);
          if (!Number.isNaN(idx)) setCurrentSection(idx);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const set = <K extends keyof SurveyAnswers>(key: K, value: SurveyAnswers[K]) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const showContactInfo = useMemo(() => {
    return (
      answers.open_to_conversation === "Yes — here is how to reach me" ||
      answers.open_to_conversation === "Maybe — follow up and I will see"
    );
  }, [answers.open_to_conversation]);

  // If user changes their answer to "No thanks", wipe contact info.
  useEffect(() => {
    if (!showContactInfo && answers.contact_info) {
      setAnswers((prev) => ({ ...prev, contact_info: "" }));
    }
  }, [showContactInfo, answers.contact_info]);

  const validate = (): boolean => {
    const next: Errors = {};
    if (!answers.community_size) next.community_size = "Please pick the community size that best fits.";
    if (!answers.slip_through_frequency) next.slip_through_frequency = "Please choose one.";
    if (!answers.likelihood_score) next.likelihood_score = "Please choose a number from 1 to 10.";
    setErrors(next);

    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0] as keyof SurveyAnswers;
      const sectionIndex = sectionForField(firstKey);
      const el = sectionRefs.current[sectionIndex];
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return false;
    }
    return true;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong submitting your response.");
      }
      setSubmitted(true);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return <ThankYou />;
  }

  const registerSection = (index: number) => (el: HTMLDivElement | null) => {
    sectionRefs.current[index] = el;
    if (el) el.dataset.sectionIndex = String(index);
  };

  return (
    <div className="mx-auto w-full max-w-[680px] px-5 py-12 sm:px-6 sm:py-16">
      <div className="sticky top-0 z-10 -mx-5 mb-10 bg-bg-primary/80 px-5 pb-3 pt-4 backdrop-blur sm:-mx-6 sm:px-6">
        <ProgressBar current={currentSection} total={TOTAL_SECTIONS} />
      </div>

      <SurveyHeader />

      <form onSubmit={onSubmit} noValidate className="mt-12 space-y-14">
        {/* SECTION 1 — About you */}
        <div ref={registerSection(1)}>
          <Section id="section-1" label="Section 1 — About you">
            <FormField label="Your name" questionNumber="Q1">
              <TextInput
                placeholder="First name is fine"
                value={answers.name}
                onChange={(e) => set("name", e.target.value)}
                autoComplete="given-name"
                maxLength={120}
              />
            </FormField>

            <FormField label="Your role" questionNumber="Q2">
              <Select
                value={answers.role}
                onChange={(v) => set("role", v)}
                options={ROLES}
                placeholder="Select your role"
              />
            </FormField>

            <FormField
              label="What best describes your community size?"
              required
              questionNumber="Q3"
              error={errors.community_size}
            >
              <RadioGroup
                name="community_size"
                value={answers.community_size}
                onChange={(v) => set("community_size", v)}
                options={COMMUNITY_SIZES}
              />
            </FormField>
          </Section>
        </div>

        {/* SECTION 2 — The care gap */}
        <div ref={registerSection(2)}>
          <Section id="section-2" label="Section 2 — The care gap">
            <FormField
              label="How often do people slip through the cracks in your community?"
              required
              questionNumber="Q4"
              error={errors.slip_through_frequency}
            >
              <RadioGroup
                name="slip_through_frequency"
                value={answers.slip_through_frequency}
                onChange={(v) => set("slip_through_frequency", v)}
                options={SLIP_FREQUENCIES}
              />
            </FormField>

            <FormField label="What tools do you currently use for care or attendance tracking?" questionNumber="Q5">
              <CheckboxGroup
                values={answers.tools_used}
                onChange={(v) => set("tools_used", v)}
                options={TOOLS}
              />
            </FormField>

            <FormField
              label="What's the hardest part of caring for your people right now?"
              helper="Be as specific as you want. This is the most important question on this form."
              questionNumber="Q6"
            >
              <Textarea
                value={answers.hardest_part_care}
                onChange={(e) => set("hardest_part_care", e.target.value)}
                placeholder="The thing that keeps you up at night…"
                maxLength={2000}
              />
            </FormField>
          </Section>
        </div>

        {/* SECTION 3 — AI in care ministry */}
        <div ref={registerSection(3)}>
          <Section id="section-3" label="Section 3 — AI in care ministry">
            <Callout>
              <span className="font-display text-gold-light">Our philosophy on AI:</span> Shepherd&apos;s AI is never
              meant to replace a pastor, a small group leader, or a caring friend. It is a tool that listens,
              notices patterns, and helps the humans who care so they can act faster and reach further than they
              could alone. The AI surfaces. People decide. People act.
            </Callout>

            <FormField
              label="In your view, where does AI belong in a care ministry context? Select all that feel right."
              questionNumber="Q7"
            >
              <CheckboxGroup
                values={answers.ai_belongs}
                onChange={(v) => set("ai_belongs", v)}
                options={AI_BELONGS_OPTIONS}
              />
            </FormField>

            <FormField
              label="Where should AI never go in pastoral or small group care?"
              helper="No wrong answers. This shapes our guardrails."
              questionNumber="Q8"
            >
              <Textarea
                value={answers.ai_never}
                onChange={(e) => set("ai_never", e.target.value)}
                maxLength={2000}
              />
            </FormField>

            <FormField
              label="How do you think your congregation or group would react to AI being used behind the scenes to support care?"
              questionNumber="Q9"
            >
              <RadioGroup
                name="congregation_reaction"
                value={answers.congregation_reaction}
                onChange={(v) => set("congregation_reaction", v)}
                options={CONGREGATION_REACTIONS}
              />
            </FormField>
          </Section>
        </div>

        {/* SECTION 4 — Sanctuary Mode */}
        <div ref={registerSection(4)}>
          <Section id="section-4" label="Section 4 — Sanctuary Mode">
            <Callout>
              <span className="font-display text-gold-light">What Sanctuary Mode is:</span> An anonymous AI-powered
              listening space embedded on your church website or shared with your group. No login. No name
              required. Someone types what is on their heart and something warm responds. It listens, asks gentle
              follow-up questions, and never gives advice or quotes scripture at people. The AI never pushes anyone
              to connect. But when someone is ready, Sanctuary gives them two paths: connect with the church whose
              website they are already on, or find a nearby church that fits where they are. The person is always
              in control.
            </Callout>

            <FormField
              label="Do you have people in your church or group who you know are hurting but would never come to you directly?"
              questionNumber="Q10"
            >
              <RadioGroup
                name="hurting_hidden"
                value={answers.hurting_hidden}
                onChange={(v) => set("hurting_hidden", v)}
                options={HURTING_HIDDEN_OPTIONS}
              />
            </FormField>

            <FormField
              label="How do you feel about Sanctuary connecting anonymous users to your church when they say they are ready?"
              questionNumber="Q11"
            >
              <RadioGroup
                name="handoff_feeling"
                value={answers.handoff_feeling}
                onChange={(v) => set("handoff_feeling", v)}
                options={HANDOFF_FEELINGS}
              />
            </FormField>

            <FormField
              label="What about Sanctuary also suggesting other nearby churches if the person is not local or not ready for yours?"
              questionNumber="Q12"
            >
              <RadioGroup
                name="nearby_churches_feeling"
                value={answers.nearby_churches_feeling}
                onChange={(v) => set("nearby_churches_feeling", v)}
                options={NEARBY_CHURCH_FEELINGS}
              />
            </FormField>

            <FormField label="If Sanctuary Mode existed today, where would you most want to offer it?" questionNumber="Q13">
              <CheckboxGroup
                values={answers.sanctuary_where}
                onChange={(v) => set("sanctuary_where", v)}
                options={SANCTUARY_WHERE_OPTIONS}
              />
            </FormField>

            <FormField
              label="What concerns, if any, would you have about offering Sanctuary Mode to your community?"
              questionNumber="Q14"
            >
              <Textarea
                value={answers.sanctuary_concerns}
                onChange={(e) => set("sanctuary_concerns", e.target.value)}
                placeholder="privacy, theological concerns, what happens if someone is in crisis…"
                maxLength={2000}
              />
            </FormField>
          </Section>
        </div>

        {/* SECTION 5 — Small groups and Bible study */}
        <div ref={registerSection(5)}>
          <Section id="section-5" label="Section 5 — Small groups and Bible study">
            <FormField
              label="If you lead a small group or Bible study, what is the hardest part of keeping people engaged and cared for between meetings?"
              questionNumber="Q15"
            >
              <RadioGroup
                name="group_challenge"
                value={answers.group_challenge}
                onChange={(v) => set("group_challenge", v)}
                options={GROUP_CHALLENGES}
              />
            </FormField>

            <FormField
              label="What would actually help you care for your group members better between meetings?"
              questionNumber="Q16"
            >
              <CheckboxGroup
                values={answers.group_help}
                onChange={(v) => set("group_help", v)}
                options={GROUP_HELP_OPTIONS}
                maxSelections={2}
              />
            </FormField>
          </Section>
        </div>

        {/* SECTION 6 — Last thing */}
        <div ref={registerSection(6)}>
          <Section id="section-6" label="Section 6 — Last thing">
            <FormField
              label="How likely are you to try Shepherd free for 30 days if it existed today?"
              required
              questionNumber="Q17"
              error={errors.likelihood_score}
            >
              <LikelihoodScale
                value={answers.likelihood_score}
                onChange={(v) => set("likelihood_score", v)}
                lowLabel="Not a chance"
                highLabel="Sign me up now"
              />
            </FormField>

            <FormField
              label="Is there a care problem at your church or group you wish someone would just solve?"
              helper="Say whatever comes to mind. No filter needed."
              questionNumber="Q18"
            >
              <Textarea
                value={answers.wish_solved}
                onChange={(e) => set("wish_solved", e.target.value)}
                maxLength={2000}
              />
            </FormField>

            <FormField
              label="Would you be open to a 15-minute conversation to shape what we build?"
              questionNumber="Q19"
            >
              <RadioGroup
                name="open_to_conversation"
                value={answers.open_to_conversation}
                onChange={(v) => set("open_to_conversation", v)}
                options={OPEN_TO_CONVERSATION_OPTIONS}
              />
            </FormField>

            {showContactInfo && (
              <div className="animate-fade-in">
                <FormField label="Best way to reach you" questionNumber="Q20">
                  <TextInput
                    value={answers.contact_info}
                    onChange={(e) => set("contact_info", e.target.value)}
                    placeholder="Email, phone, or how you'd like us to reach out"
                    autoComplete="email"
                    maxLength={200}
                  />
                </FormField>
              </div>
            )}

            {submitError && (
              <p className="rounded-md border border-rose-700/40 bg-rose-900/20 px-3 py-2 text-sm text-rose-200">
                {submitError}
              </p>
            )}

            <button type="submit" disabled={submitting} className="shepherd-button-primary">
              {submitting ? "Sending…" : "Submit my feedback"}
            </button>

            <p className="text-center text-xs text-ink-secondary">
              Your responses are private and used only to shape Shepherd.
            </p>
          </Section>
        </div>
      </form>
    </div>
  );
}

function sectionForField(key: keyof SurveyAnswers): number {
  switch (key) {
    case "name":
    case "role":
    case "community_size":
      return 1;
    case "slip_through_frequency":
    case "tools_used":
    case "hardest_part_care":
      return 2;
    case "ai_belongs":
    case "ai_never":
    case "congregation_reaction":
      return 3;
    case "hurting_hidden":
    case "handoff_feeling":
    case "nearby_churches_feeling":
    case "sanctuary_where":
    case "sanctuary_concerns":
      return 4;
    case "group_challenge":
    case "group_help":
      return 5;
    case "likelihood_score":
    case "wish_solved":
    case "open_to_conversation":
    case "contact_info":
    default:
      return 6;
  }
}
