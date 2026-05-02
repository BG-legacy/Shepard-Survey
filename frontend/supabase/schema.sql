-- Shepherd Survey schema
-- Run this once in the Supabase SQL editor (or via the Supabase CLI).

create extension if not exists "pgcrypto";

create table if not exists public.survey_responses (
  id                       uuid primary key default gen_random_uuid(),
  created_at               timestamp with time zone not null default now(),
  name                     text,
  role                     text,
  community_size           text,
  slip_through_frequency   text,
  tools_used               text[],
  hardest_part_care        text,
  ai_belongs               text[],
  ai_never                 text,
  congregation_reaction    text,
  hurting_hidden           text,
  handoff_feeling          text,
  nearby_churches_feeling  text,
  sanctuary_where          text[],
  sanctuary_concerns       text,
  group_challenge          text,
  group_help               text[],
  likelihood_score         integer,
  wish_solved              text,
  open_to_conversation     text,
  contact_info             text
);

create index if not exists survey_responses_created_at_idx
  on public.survey_responses (created_at desc);

-- Row level security:
-- The dashboard reads via the service role key on the server, so RLS can stay on.
-- We expose only an INSERT policy for the anon role so the public form can submit.
alter table public.survey_responses enable row level security;

drop policy if exists "Anyone can submit a response" on public.survey_responses;
create policy "Anyone can submit a response"
  on public.survey_responses
  for insert
  to anon, authenticated
  with check (true);
