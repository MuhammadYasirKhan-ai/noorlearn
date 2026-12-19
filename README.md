# NoorLearn — Learn in your language ☀️

**Turn dense English lecture notes into a clear, accessible study pack in your own study
language — summary, simple summary, key terms, flashcards, a self-test quiz, an AI tutor,
explainable-AI transparency and learning analytics — in seconds.**

**8 study languages:** English, Urdu (اردو), Arabic (العربية), Hindi (हिन्दी), Pashto (پښتو), Spanish (Español), French (Français) and Bengali (বাংলা).
Pick one in the **Study language** selector and Gemini rebuilds the whole pack — summary,
key-term meanings, flashcards, quiz and tutor answers — in that language, with right-to-left
layout for Urdu, Arabic and Pashto and read-aloud in the matching voice.

Built for **Ryze Hacks 2026** (Undergraduate division) · Tracks: **AI in Education ·
Accessible Education · Student Wellbeing and Productivity**

> مشکل نوٹس کو اپنی زبان میں آسان مطالعہ میں بدلیں۔
> *Turn difficult notes into easy study — in your own language.*

**Design principle: AI-powered, multilingual, explainable always.** NoorLearn is an online AI study app: paste notes and get an instant study pack in your browser with no account, then let Gemini rebuild it in your study language. On the hosted site, Gemini enhancement and
the grounded AI tutor run through a small server proxy (`api/gemini.js`); the credential
lives only in a server environment variable, never in this repo or the browser. The
interface contains no credential fields at all — students just tap **Enhance with Gemini**. Either way, NoorLearn shows *why* it chose
every summary sentence and key term.

**Live demo:** https://noorlearn-flax.vercel.app · **Code:** https://github.com/MuhammadYasirKhan-ai/noorlearn
· Deployment guide: [`DEPLOY.md`](DEPLOY.md)

---

## The problem

For millions of students, the barrier to learning isn't ability — it's access:

- **Language:** Lectures and textbooks are often in dense academic English, while students
  think and speak in Urdu or another home language. One unfamiliar word can block a whole page.
- **Connectivity & cost:** AI study tools assume fast internet, a personal laptop, and often a
  paid subscription. Many students share one phone, buy data in small bundles, or study where
  the signal drops.
- **Trust:** Black-box AI summaries can invent facts. Students and teachers need to see where
  an answer came from before they trust it for an exam.
- **Accessibility:** Small text, cramped spacing and walls of prose exclude students with low
  vision, dyslexia, or reading difficulties — and students who simply learn better by listening.
- **Wellbeing:** Exam stress turns revision into panic-cramming. Students need structure and
  calm, not just more content.

## Who it helps

- Students studying in a second language — Urdu, Arabic, Hindi, Pashto, Bengali, Spanish, French or English speakers
- Students on shared/low-end phones with limited or no data
- Students who need large text, easy-read spacing, high contrast, or read-aloud
- Any student who wants to revise actively — flashcards, self-testing, tutoring — instead of re-reading
- Teachers who want a printable, trustworthy pack for a whole class

## What it does

Paste lecture notes (or tap a built-in sample) and click **Generate study pack**.
In under a second, NoorLearn produces:

| Feature | What you get |
|---|---|
| 📝 **Summary** | The main idea in plain words, plus key takeaways, with a source badge (Built-in engine / Gemini) |
| 🌍 **8 study languages** | Study-language selector: English, Urdu (اردو), Arabic (العربية), Hindi (हिन्दी), Pashto (پښتو), Spanish (Español), French (Français) and Bengali (বাংলা). Gemini generates the full pack in the chosen language; RTL layout for Urdu/Arabic/Pashto; read-aloud voice follows the language |
| 🔑 **Key terms** | The most important words in your notes, explained simply with meanings in your study language (built-in Urdu glossary in the instant pack) and the exact sentence your teacher used |
| 🃏 **Flashcards** | Tap-to-flip cards with shuffle and "I know this" mastery tracking |
| ✅ **Self-test quiz** | Questions generated from *your own notes*, instant scoring, and (with Gemini) an explanation for every answer |
| 🤖 **AI Tutor** | Ask questions about your notes. On the hosted site: grounded Gemini answers via the secure server connection. If Gemini is unreachable: on-device extractive answers. Every answer is labelled with its mode |
| 🔍 **Why? — Explainable AI** | Sentence scores with reasons, keyword weights, coverage/compression stats, and the source sentence behind every key term |
| 📊 **Learning analytics** | Topic distribution, reading time, readability, flashcard mastery %, quiz score history, and a minutes-per-section study plan |
| 🤔 **Socratic questions** | With Gemini: thinking questions that make you reason, not just recall |
| 🔊 **Read aloud** | The summary spoken using the browser's built-in speech synthesis |
| ♿ **Accessibility** | Large text, dyslexia-friendly spacing, high contrast — remembered on the device |
| ⏱ **Focus & wellbeing** | 25/10/5-minute study bursts, a guided 4-4-6 breathing reset, and a mood check-in |
| 💾 **Study library** | Save packs on the device (`localStorage`) and reopen them anytime |
| ⬇ **Share / print** | Download the pack as Markdown or print a clean paper copy for a classmate |

Three sample topics are built in — **Photosynthesis**, **Fractions**, and **The Water Cycle** —
so the app is demoable the moment it opens, with zero setup.

## Gemini integration (hosted server proxy — key never exposed)

NoorLearn never ships with an API key, and no key is ever written into code or this repo
(hackathon rule: *no secrets in code*). On the hosted deployment:

1. The browser POSTs `{ "prompt": "..." }` to a same-origin serverless function,
   **`/api/gemini`** (`api/gemini.js`, Vercel). The page itself holds no credentials.
2. The function reads the key from the server environment variable **`GEMINI_API_KEY`**
   (set in Vercel project settings; optional `GEMINI_MODEL`, default
   `gemini-3.5-flash-lite`) and calls
   `POST https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`
   with the `x-goog-api-key` header. The key never reaches the browser, GitHub, or logs.
3. The Enhance prompt demands **strict JSON in the selected study language**: summary,
   simple summary, key terms with meanings, flashcards, quiz with explanations, and Socratic
   questions — all in that language (technical terms may stay in English, explained in the
   study language). Changing language and enhancing again rebuilds the pack; the source
   badge always shows the pack's language.
4. The response is parsed robustly (code fences stripped, shape validated, lengths capped,
   quiz answers guaranteed to be among the options) and merged into the pack, with an
   **"Enhanced by Gemini"** source badge.
5. **Failure is safe by design:** missing env var (503), rate limit (429), upstream or
   parse errors all keep the instant pack untouched with a friendly message. The demo
   can never break because of the API.
6. The **AI Tutor** uses the same proxy for grounded Q&A over the notes; if Gemini is
   unreachable it answers extractively from the notes. The answering mode is always labelled.
7. **Abuse protection:** POST-only, JSON content type required, request-body size cap,
   only the exact `{ "prompt": "..." }` shape accepted, 20k-char prompt cap, same-host
   Origin/Referer check, generic error messages, `Cache-Control: no-store`, and a
   best-effort in-memory per-IP rate limit (20/hour). A free-tier key caps the worst
   case at "quota used up"; the key is removed/rotated after judging (see `DEPLOY.md`).
8. **Security headers** (`vercel.json`, all routes): a Content-Security-Policy that only
   allows same-origin connections (`connect-src 'self'` — the browser can only call
   NoorLearn's own server), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`
   / `frame-ancestors 'none'` (no clickjacking embeds), a strict Referrer-Policy, and a
   Permissions-Policy disabling camera, microphone and geolocation.
9. **Graceful degradation:** if the server credential is removed after judging, Enhance
   politely reports that AI is unavailable and the complete instant pack keeps working
   as a portfolio piece. There is no credential UI to fall back to — by design.

Privacy note, stated in the app itself: the instant pack is generated in your browser. Tapping
Enhance or asking the tutor sends the notes/question securely to the AI service via the
NoorLearn server, only on that explicit action.

## Explainable AI (XAI) — why this matters

Most study-AI tools are black boxes. NoorLearn's built-in engine is deliberately
transparent, and the **Why?** panel exposes its real internals, computed live:

- **Sentence scores:** every sentence is scored by keyword density
  (`Σ keyword frequency / √length`), with explicit multipliers for opening (×1.35),
  closing (×1.10) and unusual-length (×0.75) sentences. The panel shows each score as a
  bar, which sentences were picked, which keywords drove the score, and which multipliers applied.
- **Keyword weights:** relative weights of the top terms, so a student can see what the
  algorithm thinks the topic is about — and disagree with it.
- **Coverage & compression:** what share of key terms survive into the summary, and how
  much the notes were compressed — simple, honest quality signals.
- **Provenance:** every key term and flashcard links back to the exact source sentence in
  the student's own notes. Gemini-added terms that don't appear verbatim are flagged as such.

This is the same research direction as **explainable AI for education**: models students
and teachers can inspect, trust, and learn from — not just obey.

## Learning analytics

The **Analytics** panel turns the notes and the session into data a student can act on:
topic distribution (keyword share as CSS bar charts), reading time, Flesch readability,
flashcard mastery percentage, quiz score history across attempts, and a generated study
plan that allocates minutes per section. All computed on-device; no tracking, no server.

## How the built-in engine works (honestly)

1. **Sentence splitting & tokenisation** — notes split into sentences and meaningful words (stopwords removed).
2. **Keyword extraction** — word-frequency analysis, singular/plural merging, glossary boost.
3. **Extractive summarisation** — sentence scoring as above; top sentences kept in original
   order so the summary reads naturally and never invents facts.
4. **Glossary lookup** — built-in English→simple-English+Urdu glossary; unknown terms show
   their exact context sentence instead of a fabricated definition.
5. **Cloze quiz generation** — a key term blanked out of a real sentence, distractors from other key terms.
6. **Extractive tutor** — question words matched against sentences to surface the most relevant passage.
7. **Reading stats** — word count, reading time, Flesch reading-ease estimate.
8. **Browser-native services** — `speechSynthesis`, `localStorage`, Blob download.

## How to run it

**Hosted (recommended — full product, Gemini included):** deploy this folder to Vercel
(free Hobby plan) and set the `GEMINI_API_KEY` environment variable. Full beginner
step-by-step, including testing and removing the key after judging: **[`DEPLOY.md`](DEPLOY.md)**.

**Just open it:** download `index.html`, open in any modern browser. The full built-in
engine, Why? panel and analytics work from `file://`; Gemini enhancement needs the
hosted site, because the credential deliberately never ships in the page.

**GitHub Pages (static fallback):** upload to a public repo → **Settings → Pages** →
`main` / `/ (root)`. The instant pack works; `/api/gemini` does not exist on static
hosting, so Enhance falls back gracefully and the instant pack carries the demo.

Never commit an API key to GitHub — `.gitignore` already excludes `.env` files, and the
key belongs only in Vercel Environment Variables.

## Track fit — Ryze Hacks 2026

- **AI in Education:** On-device NLP + hosted Gemini Flash-Lite (secure server proxy, no
  key entry for students/judges) turn raw notes into summaries and explanations in 8 study languages,
  flashcards, quizzes, Socratic questions and a grounded tutor.
- **Accessible Education:** 8 study languages with RTL support, read-aloud in the study language, large text, easy-read spacing, high
  contrast, keyboard-operable flashcards, works on shared low-end devices, free.
- **Student Wellbeing and Productivity:** Focus timer, breathing reset, mood check-in, and
  an analytics-driven study plan that replaces panic-cramming with structure.

## Tools used & AI disclosure

- **HTML / CSS / vanilla JavaScript** — one self-contained frontend file, no frameworks or CDNs.
- **Vercel serverless function** (`api/gemini.js`, Node) — same-origin proxy so the Gemini
  key stays in a server environment variable (`GEMINI_API_KEY`), never in the repo/browser.
- **Google Gemini API** (`gemini-3.5-flash-lite` by default) — called from the server only
  when the student taps Enhance/Ask. The browser only calls NoorLearn's own `/api/gemini`.
- **Web Speech API** (`speechSynthesis`), **`localStorage`**, CSS-only charts.
- **AI coding assistance** was used during development to help write and test the code,
  disclosed honestly per hackathon rules. The built-in engine, XAI scoring and analytics are
  deterministic client-side logic that the author can explain line by line.

## Privacy & safety

No accounts, no analytics trackers. The instant pack is generated in the browser. The hosted
Gemini key lives only in a server environment variable; notes are sent to the AI service
only on explicit Enhance/Tutor actions, and the app says so before it happens.

## Future work

- Bigger glossaries (more subjects; Sindhi, Pashto, Punjabi, Bengali) and curriculum-aligned packs
- Faithfulness evaluation: automatically verify Gemini outputs against source notes and
  surface a trust score per generated item (XAI research direction)
- Spaced-repetition scheduling driven by the analytics mastery data
- Photo-of-notes input (OCR), teacher mode, installable PWA
- Small on-device models for translation/simplification as they become viable on low-end phones,
  with today's built-in engine as the always-available fallback

## License

MIT — free for any student, teacher or school to use and adapt.
