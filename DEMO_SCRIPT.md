# NoorLearn — demo video script (target 2:40, limit 3:00)

Record in one take if you can. Speak slowly and clearly. **The demo must be visible, not
just talked about:** every line below is paired with the exact click to make while saying it.
Flow: **instant generate → choose study language (Urdu) → Gemini enhance → switch language (Arabic/Hindi) + re-enhance → Why?/XAI → quiz/tutor → close.**

## ⚠️ API KEY SAFETY — read before recording

- [ ] Record on the **live Vercel site**. There is nothing to configure in the app —
      Gemini runs through the secure server connection (see `DEPLOY.md`).
- [ ] **Never open Vercel Settings / Environment Variables, Google AI Studio, or any file
      containing the key on video.** The key must appear nowhere in the recording.
- [ ] Test **Enhance with Gemini** once on the live site before recording so you know the
      deployment, env var and internet all work. Test it in **Urdu**, then switch the Study
      language to **Arabic** (or Hindi) and enhance again — both must work before you record.
- [ ] If Gemini fails during the take, keep talking — the instant pack stays on screen and
      the script still works (see fallbacks). Do not stop to debug on camera.

## Before you press record (2-minute checklist)

- [ ] Open your **live Vercel URL** in Chrome or Edge, full-screen, zoom **110–125%** so text is readable
- [ ] Reload the page — Photosynthesis sample with an instant pack generated, Study language
      set to **English**, AI Enhance card saying "Powered by Gemini Flash-Lite · Secure server connection"
- [ ] Turn on Do Not Disturb / silence notifications; close other tabs (especially AI Studio / email)
- [ ] Test **Read summary aloud** once, then press **Stop**
- [ ] Do one full rehearsal run with a timer — aim to finish by 2:50
- [ ] Record screen + microphone (Windows: `Win+G` · Mac: `Cmd+Shift+5` · or free OBS/Loom)

---

## The script

### 0:00–0:18 — The problem (show: home screen, don't click yet)

> "Assalamu alaikum, I'm Muhammad, a BS Artificial Intelligence student, and this is
> NoorLearn. Millions of students are taught in dense English while they think in Urdu,
> Arabic, Hindi or Pashto — and AI study tools need a subscription and
> never explain themselves. NoorLearn works instantly in your browser, in your language, and shows its working."

### 0:18–0:42 — Instant generate (click: **🍕 Fractions** sample, point at Summary + source badge)

> "Watch. I tap a sample of class notes on fractions, and instantly I
> get a summary in plain words. See the badge: Built-in engine. Key terms with Urdu
> meanings, flashcards, a quiz — all generated on this device. Nothing uploaded anywhere."

*(Click **Key terms** briefly while saying "key terms", then back to Summary.)*

### 0:42–1:22 — Choose language + Gemini enhance (set **Study language = Urdu (اردو)**, click **✨ Enhance with Gemini**; wait for the badge, show the Urdu summary; then set **Study language = Arabic (العربية)** — or Hindi — and click **Enhance** again)

> "Here is the heart of NoorLearn for AI in Education: any student can learn in their own
> language. I choose Urdu and tap Enhance with Gemini. No settings, nothing to configure —
> Gemini runs through a secure server connection and the credential never reaches the
> browser. Now the whole pack is in Urdu — summary, key terms, flashcards, quiz. And watch:
> I switch the study language to Arabic and enhance again — the same notes, rebuilt in
> Arabic, right-to-left. Eight languages: English, Urdu, Arabic, Hindi, Pashto, Spanish,
> French and Bengali. If the API ever fails, my instant pack stays exactly as it was."

*(If enhance is slow, keep talking: "Gemini Flash-Lite is reading the notes…" — don't wait in silence. If the second enhance is slow, show the language note and move on — the Urdu pack already proves it.)*

### 1:22–1:48 — Why? Explainable AI (click: **Why? · Explainable AI**, scroll slowly over sentence scores)

> "Here is my favourite part, from my interest in explainable AI: Why did NoorLearn choose
> this? Every sentence has a real score — keyword density, position, length — with the
> reasons shown. Every key term links back to the exact sentence in my notes. No black
> box: students and teachers can inspect and trust the AI."

*(Then click **Analytics** for 5 seconds:)*
> "And analytics turn my notes into a study plan — topic distribution, mastery, minutes per section."

### 1:48–2:12 — Quiz + tutor (click: **Self-test quiz**, answer 2–3 questions, **Check my answers**; then **AI Tutor**, tap **Suggest a question**, **Ask**)

> "Revision is active: a self-test from my own notes, instant scoring, and an explanation
> for every answer. And the AI Tutor answers in my study language, grounded in my notes —
> labelled, so I always know whether Gemini or the built-in engine answered."

### 2:12–2:40 — Accessibility, wellbeing, close (click: **A+ Large text**, then **Focus & wellbeing**, start breathing circle, tap a mood, stop)

> "Accessibility and wellbeing are built in: large text, read-aloud, a focus timer, a
> breathing reset. NoorLearn serves all three Ryze tracks — AI in Education, Accessible
> Education, and Student Wellbeing. Next: faithfulness checking of AI answers, more
> bigger glossaries, and spaced repetition. Noor means light — NoorLearn switches it on, in your
> language. Thank you."

**Stop recording. Total: ~2:40.** ✅

---

## Fallbacks (so nothing can ruin the take)

**If Gemini enhance fails or hangs:**
Smile and say: *"And if the API fails, NoorLearn keeps my instant pack — the demo never
breaks."* Then continue to the Why? panel. This actually proves a design feature. Never
open Vercel settings while troubleshooting on camera — just move on.

**If the live site is down on recording day:**
Open the local `index.html` file instead. Say: *"On the hosted site this same pack is
rebuilt in Urdu, Arabic, Hindi and five more languages via Gemini — and the instant pack is always there as a reliable fallback."*
Show the AI Tutor answering from the notes instead.

**If read-aloud has no voice:** don't wait or apologise — read the first summary sentence
yourself. It still proves the feature's purpose.

**If you click the wrong tab:** keep talking, click the right tab. Judges forgive a stray
click, not dead air. If the page looks broken, reload — sample + pack reappear instantly.

**If you're running long:** cut the Analytics 5 seconds and the mood tap. Never cut the
language switch (Urdu → Arabic/Hindi) or the Why? panel — those are your strongest shots.

**If you're running short:** flip one flashcard and add: *"A teacher could share this
single file with a whole class over WhatsApp."*

## After recording

1. Watch it once fully — audio clear, every click visible, **no Vercel settings, AI Studio
   or API key anywhere on screen**. If any appear, re-record. Do not upload that take.
2. Upload to YouTube as **Unlisted** (or Vimeo), title: `NoorLearn — Ryze Hacks 2026 Demo`.
3. Paste the link into Devpost and into `DEVPOST.md`'s placeholder.
4. Keep the raw video file as a backup until judging ends.
