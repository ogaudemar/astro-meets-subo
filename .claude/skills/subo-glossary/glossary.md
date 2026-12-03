# Subo product nouns — canonical definitions

Each entry: what it is · the legacy term it replaces · **never write** · public-API spelling.

## community
The top-level tenant — one Discord server (guild). Everything (projects, members, webhooks,
API keys) is scoped to a community.
- Replaces: **server**, **guild**.
- **Never write** "server" or "guild" in user-facing copy to mean the tenant. (Only use "Discord
  server" when literally describing the Discord-side object during setup/onboarding.)
- Public API: `community` / `communityId`. For a Discord community the id is the server snowflake.

## project
A survey or poll that collects structured participant responses. `type` is fixed at creation:
`convo` (multi-step conversational survey) or `poll` (single-question vote).
- Replaces: **survey** (as the product noun), **questionnaire**, **form**.
- **Never write** "form" for a Subo project (the anti-form is the whole brand). "Survey" is fine
  as the plain-English category ("run a survey") and in code (`survey`, `serverSurvey`), but the
  named product object in UI/marketing is a **project** (or specifically a Convo or a poll).
- Public API: `project` / `projectId`, `type: convo | poll`.

## script
The ordered list of blocks (questions and content slides) that make up a project. Editable only
while the project is inactive. The authoring surface is the **Script Editor** (kept in English).
- Replaces: **questionnaire**, **question list**, **flow** (as a noun for the block set).
- **Never write** "questionnaire" for the block set.
- Public API: `script`.

## block
One unit in a script — a question or a content/action slide. Types: single_punch, multi_punch,
open_text, open_numeric, content_block, action_block.
- Replaces: **question** (a block is broader than a question).
- **Never write** "question" when you mean any block; use "block" for the general unit and
  "question" only for actual question-type blocks.
- Public API: `block`, with `type` values above.

## analysis
The results layer: computed distributions/stats (free, always current) plus AI summaries of
open-text blocks (async, credit-consuming).
- Replaces: **results engine**, **stats page**.
- **Never write** "the algorithm" or expose internal builder names in copy.
- Public API: `analysis`.

## responses
Participant answer records for a project — one response per completed session, each with an
`answers` array. Immutable once submitted.
- Replaces: **submissions**, **entries**, **answer records**.
- **Never write** "submissions" in UI/API copy; the object is a **response**.
- Public API: `responses` / `responseId`.

## Convo
The conversational survey experience itself — the respondent-facing chat (ConvoChat) and the
`convo` project type. Capitalized as a product name.
- Replaces: **survey chat**, **DM survey**, **the bot conversation**.
- **Never write** "chatbot survey" or lowercase "convo" in copy (it is a proper product noun).
- Public API: `convo` (project `type`).

## poll vs. survey — distinct concepts, never conflate
- **poll** = a single closed question (one vote).
- **survey / Convo** = a conversational series of questions, open or closed.
- **Never** call a poll a survey or vice-versa.
- **Per-language equivalents: `lexicon.json`.** Vendored byte-identical in both repos, like this
  glossary — `subo-site/src/data/lexicon.json` and
  `subo/.claude/skills/subo-localization/lexicon.json`. **Edit one, copy to the other in the same
  change.** Enforced by `npm run check:lexicon` in `subo-site`; rulings T1..T10 in
  `subo-site/docs/marketing/organic/terminology.md`. Prefer it over the `subo-localization` table, which is a
  human-readable mirror and has drifted before.

## member
A platform user (Discord account) linked to a community, with an access level
(admin / creator / member) and a community-scoped XP balance.
- Replaces: **user** (when community-scoped), **panelist**, **respondent** (a respondent is
  anyone who answers; a member is enrolled in the community).
- Public API: `member` / `memberId`; look up by `platform_id` (Discord snowflake).

## Quick / Deep (AI draft quality)
The two qualities of an AI draft, chosen before drafting. **Quick** is the fast, low-cost
draft; **Deep** is the careful draft from a stronger model, at a higher credit cost (the
default on any paid plan). Never ranked as "basic/premium" in copy.
- Write "a Quick draft", "draft it with Deep"; the picker label is **Quick** / **Deep**.
- **Descriptive, not branding: translate them, by meaning, not literally** (operator,
  2026-10-06). Use the market's natural word for fast vs thorough; a noun is fine, the way
  Mistral's French UI says *Réflexion*. Shipped: FR Rapide / Réflexion, ES Rápido / A fondo,
  DE Schnell / Gründlich. Locales render `Web_NewProject_DraftChoice` with the label in
  parentheses (FR *Brouillon en [Language] ([Quality])*), so it never has to agree with *draft*.
- **Never write** "standard"/"superior" (internal workload names) or the model names in copy.
- Decided by the operator 2026-10-05 (GenAI Phase 1, Q4).

## Audit / Drafting (name the utility, not the AI)
**Audit** is the review of a project's script for personal data, privacy mode and block types,
run from the Script tab and when the project opens. **Drafting** is Subo writing a project from
the admin's request (`/draft`, "Let Subo draft it" in the web app, API `generate`, MCP).
- Name a feature by what it does. **Never put "AI" in a feature name, label or button**
  ("AI check", "AI drafting", "Generate with AI", "Check with AI"). Some users distrust AI, so
  it is not automatically a selling point, and the utility is what sells (operator, 2026-10-08).
- Where the reader needs to know a model is involved (the privacy policy's AI section, a data
  notice), say so plainly there: that is disclosure, not positioning.
- **Credits, never "AI credits"** (operator, 2026-10-29). The currency is **credits**: the
  credit system is moving to cover many actions, not only model calls, and "AI" is said only
  where it is necessary. Write "your credits cover it", "5,000 credits". Existing UI strings
  that still say "AI credits" get renamed in a translation pass; until then, new copy says
  "credits".
- Other existing strings that still say AI ("AI Summary", "What gets sent to the AI?") are not
  decided yet: ask before changing them.

## Plan names
**Free**, **Premium**, **VIP**, **Max** and **Custom Bot**. Capitalized as names: "the Free plan",
"upgrade to Premium".
- **Free stays Free**, although a Free community can buy credits (operator, 2026-12-02): it costs
  nothing to be on, and "free" is the word people search for. Do not rename it Starter, Basic or
  Core in copy.
- **Never write "Basic"** for it in copy: `basic` is only the internal tier and the public API
  value (`tier: "basic"`), and stays so there.
- **Translations:** Free takes the locale's own word for free, the same word its plan sentences
  use (`plans.free` in `lexicon.json`: DE Kostenlos, ES/IT/PT-BR Gratuito, FR Gratuit, NL Gratis,
  PL Darmowy, RU Бесплатный, TR Ücretsiz). The paid plan names are brand names and stay English.
- Max (self-serve, 6,000,000 credits a month) is not the B2B Enterprise tier.
