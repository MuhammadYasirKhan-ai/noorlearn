# Devpost submission — copy & paste

> **Before submitting, replace these four placeholders (only you have them):**
> - `[PASTE YOUR RYZE SUBMISSION ID HERE]`
> - `[PASTE YOUR DEMO VIDEO LINK HERE]` (YouTube/Vimeo, max 3 minutes)
> - `[PASTE YOUR GITHUB REPO LINK HERE]`
> - `[PASTE YOUR LIVE VERCEL DEMO URL HERE]`
>
> ⚠️ **Never paste your Gemini API key into Devpost, GitHub, the video, or screenshots.**
> It belongs only in Vercel Environment Variables (`GEMINI_API_KEY`) — see `DEPLOY.md`.
>
> **Division:** Undergraduate (19–22)
> **Track opt-ins:** AI in Education · Accessible Education · Student Wellbeing and Productivity

---

## Project title

NoorLearn — Learn in your language

## Tagline / elevator pitch

Paste English lecture notes, choose Urdu, Arabic, Hindi or 5 more languages, and get a summary, flashcards, quiz and AI tutor — explainable AI for every student.

---

## Inspiration

In Pakistan and across the world, millions of students are taught in dense academic English
while they think and speak in Urdu or another home language. One unfamiliar word can block a
whole page of notes. The AI study tools that could help usually assume a personal
laptop and a paid subscription, and they rarely speak the student's home language. And even when AI tools work, they are black
boxes: a summary that might have invented a fact is dangerous before an exam.

As a BS Artificial Intelligence student interested in machine learning, data analytics and
**explainable AI**, I asked: what if the study tool needed *no account and no
money*, spoke the student's language, used a real LLM through a secure server proxy so
students never handle an API key — and always showed its working?

"Noor" means light. NoorLearn is about switching the light on in a student's own language.

## What it does

Paste your lecture notes (or tap a built-in sample — Photosynthesis, Fractions, or The Water
Cycle) and click **Generate study pack**. In under a second you get:

- **📝 Summary** — the main idea in plain words, with a source badge (Built-in engine / Gemini)
- **🌍 8 study languages** — a Study language selector (English, Urdu (اردو), Arabic (العربية), Hindi (हिन्दी), Pashto (پښتو), Spanish (Español), French (Français) and Bengali (বাংলা)); Gemini rebuilds the whole pack in the chosen language, with right-to-left layout for Urdu, Arabic and Pashto and read-aloud in the matching voice. Any student can learn in their own language
- **🔑 Key terms** — important words explained simply, with meanings in your study language
  (built-in Urdu glossary in the instant pack) and the exact sentence your teacher used
- **🃏 Flashcards** — tap-to-flip cards with shuffle and mastery tracking
- **✅ Self-test quiz** — questions from *your own notes*, instant scoring, and an
  explanation for every answer when Gemini-enhanced
- **🤖 AI Tutor** — ask questions about your notes; grounded Gemini answers via the secure
  server connection, or on-device extractive answers if Gemini is unreachable
  — always labelled
- **Why? · Explainable AI** — sentence scores with reasons, keyword weights,
  coverage/compression stats, and the source sentence behind every key term
- **📊 Learning analytics** — topic distribution, reading time, readability, flashcard
  mastery %, quiz score history, and a minutes-per-section study plan
- **🤔 Socratic questions** — thinking questions that make you reason, not just recall
- **🔊 Read aloud + ♿ accessibility** — speech synthesis, large text, easy-read spacing,
  high contrast, remembered on the device
- **⏱ Focus + 🌬 wellbeing** — study timer, guided breathing reset, mood check-in
- **💾 Study library** — save, download or print packs anytime

## How we built it

NoorLearn's frontend is a single self-contained `index.html` in vanilla HTML, CSS and
JavaScript — no frameworks, no CDNs, no web fonts — plus one small Vercel serverless
function (`api/gemini.js`) that proxies Gemini. That is deliberate: it is what makes it
free, instant and private, with the API key kept server-side.

**Two engines, one honest interface:**

1. **Built-in engine (always works):** real, transparent client-side NLP — keyword
   extraction by word frequency with singular/plural merging; extractive summarisation
   scoring sentences by keyword density, position and length; a built-in
   English→simple-English+Urdu glossary with graceful fallback; cloze quiz generation;
   an extractive tutor that surfaces the most relevant sentences; Flesch readability.
2. **Gemini enhancement (hosted, key hidden server-side):** "Enhance with Gemini" POSTs
   to our same-origin `/api/gemini` serverless function on Vercel, which reads the key
   from the `GEMINI_API_KEY` environment variable — never in code, never in this repo,
   never in the browser — and calls `generativelanguage.googleapis.com`
   (`gemini-3.5-flash-lite` by default) with a strict-JSON prompt. The response is
   validated and merged (simple summary, richer terms, flashcards, quiz with explanations — all in the selected study language,
   Socratic questions) and badged as Gemini-enhanced. The interface has no credential
   fields at all. The proxy is POST-only, JSON-only, body-size and prompt capped,
   same-host checked and per-IP rate-limited, with generic errors and no-store responses;
   `vercel.json` adds a Content-Security-Policy (`connect-src 'self'`), nosniff,
   frame-ancestors 'none', a strict Referrer-Policy and a Permissions-Policy. Any failure
   (including the server credential being removed after judging) keeps the instant pack
   untouched, so the site remains a working portfolio piece.

**Explainable AI is a feature, not a slogan:** the Why? panel exposes the actual sentence
scores, the multipliers behind them, keyword weights, coverage/compression, and provenance
for every term — computed live from the algorithm, so a student or teacher can inspect and
trust the output. The Analytics panel adds CSS-only data visualisations of topics, mastery
and quiz history, plus a generated study plan.

AI disclosure, honestly: Gemini is called at runtime only on explicit Enhance/Tutor
action, through our server proxy with the key in a server environment variable; AI coding
assistance helped write and test the code during the hackathon.

## Challenges we ran into

- **Quality without a cloud model:** tuning sentence scoring and keyword extraction so weak
  words don't crowd out real key terms, and singular/plural duplicates merge.
- **Safe LLM integration:** strict-JSON prompting, robust parsing (code fences, shape
  validation, answer-in-options guarantee) and a merge that can never break the instant
  pack — plus a server-side proxy with rate limiting that respects "no secrets in code"
  while keeping the interface completely free of credential handling.
- **Explainability that is real:** the XAI panel had to show the algorithm's actual scores
  and reasons, not decorative charts — so the summariser was refactored to expose them.
- **Accessibility that actually works:** large text, easy-read spacing, high contrast,
  keyboard-operable flashcards and reduced-motion support, all remembered between visits.
- **Scope:** one promise — a complete, trustworthy study pack in under 30 seconds — over feature sprawl.

## Accomplishments that we're proud of

- Raw notes → summary in 8 study languages + key terms + flashcards + scored quiz + tutor +
  analytics in **under 30 seconds**, **free, no sign-up**
- A working **explainable-AI panel** students can actually learn from, not a black box
- **Hosted Gemini with a hidden server-side key** and safe failure: judges simply tap
  Enhance, the instant pack is a reliable fallback, and no secret ever touches the code,
  repo or browser
- Serves all three Ryze tracks at once, in one shareable file a teacher could send over
  WhatsApp to a whole class
- A portfolio-grade foundation for future research in explainable AI for education

## What we learned

- Constraints create the product: "must work in the student's own language on a shared phone" forced every good decision
- Extractive methods + provenance beat fluent-but-unverifiable summaries for exam trust
- LLM features need engineering around them — validation, fallbacks, labelling — not just a prompt
- Accessibility and wellbeing belong inside study tools, not beside them
- Data analytics only helps if it ends in a decision: our charts end in a study plan

## What's next for NoorLearn

- Faithfulness evaluation: automatically verify Gemini outputs against source notes and
  show a trust score per generated item
- Bigger built-in glossaries and more languages (Sindhi, Punjabi, Tamil, Turkish)
- Spaced repetition driven by mastery analytics; photo-of-notes OCR; teacher mode; PWA
- Small on-device models as they become viable on low-end phones, built-in engine as fallback

---

## Built with

`html` · `css` · `javascript` · `vercel` · `serverless` · `google-gemini` · `gemini-flash-lite` · `nlp` ·
`explainable-ai` · `data-analytics` · `web-speech-api` · `localstorage` ·
`extractive-summarization` · `accessibility` · `multilingual`

**Tools/APIs/models list (for the submission form):**
Vanilla HTML/CSS/JavaScript (single-file frontend, no frameworks); Vercel serverless
function (`api/gemini.js`) proxying the Google Gemini API (`gemini-3.5-flash-lite`) with
the key stored only as a server environment variable, called only on explicit student
action; Web Speech API (`speechSynthesis`); `localStorage`; custom
client-side NLP (keyword extraction, extractive summarisation with exposed sentence
scores, cloze quiz generation, extractive Q&A); built-in English–Urdu glossary; CSS-only
analytics charts. AI coding assistance was used during development. No API key is included
in the code or repository.

## Links to add on Devpost

- **Demo video (≤ 3 min):** `[PASTE YOUR DEMO VIDEO LINK HERE]`
- **Live demo (Vercel):** `[PASTE YOUR LIVE VERCEL DEMO URL HERE]`
- **Code repository (GitHub):** `[PASTE YOUR GITHUB REPO LINK HERE]`
- **Ryze Submission ID:** `[PASTE YOUR RYZE SUBMISSION ID HERE]`

## Screenshots to capture (in this order)

1. Home screen with the Photosynthesis sample and generated summary (source badge visible)
2. Gemini-enhanced pack showing the Study language selector and simple summary (e.g. Urdu or Arabic, RTL) with the "Enhanced by Gemini" badge
3. Key terms tab showing meanings in the selected study language
4. Why? (Explainable AI) panel with sentence score bars
5. Analytics panel with topic bars and study plan
6. AI Tutor answering a question, mode label visible
7. Quiz tab after "Check my answers" with score and explanations
8. High-contrast + large-text mode (accessibility in one shot)
