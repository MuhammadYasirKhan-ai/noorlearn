# Deploy NoorLearn on Vercel (free) — step by step

**Goal:** a live link for Devpost where judges simply tap **Enhance with Gemini** and use
the AI Tutor. The interface has no credential fields. Your Gemini API key stays hidden on the server as a
Vercel Environment Variable. It is never in GitHub, never in the browser, and never shown
to visitors. After the hackathon results, you remove it (Step 8).

**Deadline reminder:** Ryze Hacks 2026 submissions close **Saturday 19 Dec 2026, 12:45 PM
PKT**. Aim to finish deploying and submit by **10:45 AM PKT** at the latest.

> 🔐 **Golden rule:** your API key is pasted in exactly ONE place — the Vercel Environment
> Variables box in Step 4. Never paste it into GitHub, Devpost, a video, a screenshot, a
> chat, or any file in this folder.

---

## Step 1 — Put the code on GitHub (no key anywhere)

1. Unzip `noorlearn-vercel.zip`. Inside you should see: `index.html`, `api/gemini.js`,
   `README.md`, `DEVPOST.md`, `DEMO_SCRIPT.md`, `DEPLOY.md`, `vercel.json`, `.gitignore`.
2. Go to GitHub → **New repository** → name it `noorlearn` → **Public** → Create.
   (Public is fine and good for your portfolio — there is no key in the code.)
3. On the empty repo page, click **uploading an existing file**.
4. Drag in **all the files and the `api` folder** from the unzipped folder.
   - ⚠️ The `api` folder must stay a folder, so GitHub shows `api/gemini.js`.
     If drag-and-drop flattens it, use **Add file → Create new file**, name it
     `api/gemini.js`, and paste the contents of `api/gemini.js` into it.
   - `.gitignore` may be hidden by your computer's file picker. If you can't select it,
     don't worry — create it the same way (**Add file → Create new file**, name `.gitignore`)
     and paste its contents. It protects you from ever committing a `.env` file by accident.
5. Click **Commit changes**.
6. Open `api/gemini.js` on GitHub and confirm you can see
   `process.env.GEMINI_API_KEY` — and **no actual key**. ✅

## Step 2 — Create a free Vercel account

1. Go to **vercel.com** → **Sign Up** → choose **Continue with GitHub** (easiest — it links
   your repos automatically). The free **Hobby** plan is enough; do not add a credit card.

## Step 3 — Import the project

1. In Vercel, click **Add New… → Project**.
2. Find your `noorlearn` repository → **Import**.
3. Leave the settings as they are (Framework Preset: **Other**; no build command; root
   directory `./`). **Do not click Deploy yet** — first add the key in Step 4.
   If the import screen has an **Environment Variables** section, use it now.
   If you already deployed, that's OK too — add the variable in Step 4 and redeploy (Step 5).

## Step 4 — Add your Gemini key as an Environment Variable

1. In your Vercel project: **Settings → Environment Variables**.
2. Add:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** paste your Gemini API key (from Google AI Studio)
   - **Environments:** tick **Production** (and Preview if offered)
3. Click **Save**.
4. *(Optional)* Add a second variable **Name:** `GEMINI_MODEL`,
   **Value:** `gemini-3.5-flash-lite`. If you skip this, the code already defaults to
   `gemini-3.5-flash-lite`.
5. Vercel will only ever show the value as hidden dots after saving. That is correct —
   nobody, including judges, can see it.

## Step 5 — Deploy (or redeploy)

1. If you haven't deployed yet: click **Deploy** and wait ~1 minute.
2. If you deployed before adding the key: go to **Deployments → ⋯ (on the latest) →
   Redeploy**. Environment variables only take effect on a new deployment — this step is
   the #1 thing people forget.
3. Copy your live URL — it looks like `https://noorlearn-xxxx.vercel.app`.
   This is the **live demo link** for Devpost.

## Step 6 — Test the live site like a judge

Open the live URL in a private/incognito window (so no saved key from your browser can
fool you) and check:

- [ ] Page loads, sample notes generate an instant pack, badge says **Built-in engine**
- [ ] AI Enhance card says **"Powered by Gemini Flash-Lite · Secure server connection"**
- [ ] Tap **✨ Enhance with Gemini** → badge changes to **Enhanced by Gemini** and the
      simple Urdu summary appears
- [ ] Open **AI Tutor** → **Suggest a question** → **Ask** → answer labelled Gemini
- [ ] **Why? · Explainable AI** and **Analytics** tabs show bars/stats; quiz scores correctly
- [ ] Right-click → **View page source** → search for your key → **not found** ✅
      (also search GitHub the same way)

**If Enhance says "Gemini is not configured on this server yet":** the env var name is
probably misspelled (must be exactly `GEMINI_API_KEY`), or you didn't redeploy after
adding it. Fix, redeploy, retest. The instant pack keeps working meanwhile — your demo
can never fully break.

## Step 7 — Use it in the submission

- **Devpost live demo link:** your Vercel URL.
- **Devpost code link:** your GitHub repo URL.
- Record the demo video on the **live site** (see `DEMO_SCRIPT.md`). There is nothing to
  configure in the app before recording. Never open Vercel Settings / Environment
  Variables on video.

## ⚠️ Quota & abuse warning (read this)

A public live site means **any visitor** can tap Enhance and spend your Gemini quota —
that is the trade-off for judges not needing a key. Protections already in the code:
20 requests/hour per IP (best-effort), prompt size cap, same-site check. Still:

- Use a **free-tier key** with no billing attached, so worst case is "quota used up,"
  never a bill.
- Check usage in **Google AI Studio** once a day during judging.
- If Google offers quota alerts/limits for your key, set them.
- If the quota runs out, Enhance shows a friendly error and the instant pack still
  works — judges still see a complete app.

## Step 8 — After the results: remove the key (important!)

As soon as judging/results are done:

1. Vercel project → **Settings → Environment Variables** → delete `GEMINI_API_KEY`
   (and `GEMINI_MODEL` if you added it).
2. **Deployments → ⋯ → Redeploy**, so the live site stops calling Gemini.
   (The site stays up as a portfolio piece: Enhance will politely say AI is unavailable,
   and the complete instant pack — summary, Urdu glossary, flashcards, quiz, Why?,
   analytics, extractive tutor — keeps working.)
3. In **Google AI Studio**, **delete or rotate that API key** — deleting is safest.
   Even though it was never exposed, a key that served a public site should be retired.
4. Keep the GitHub repo and live link on your portfolio — they contain no secrets.

## Fallback if Vercel fails on the day

Don't panic and don't miss the deadline:

1. **GitHub Pages:** repo → **Settings → Pages** → Source: **Deploy from a branch** →
   `main` / `/ (root)` → Save. Your demo link becomes
   `https://<your-username>.github.io/noorlearn/`.
2. GitHub Pages is static-only, so `/api/gemini` won't exist there. The app detects the
   failure and falls back gracefully: the full instant pack, Why? panel, analytics and
   extractive tutor all work; only Gemini enhancement is unavailable on static hosting,
   because the credential deliberately never ships in the page.
3. Submit with the GitHub Pages link + repo link. A working instant demo submitted on
   time beats a perfect deployment submitted late — drafts are not judged.
