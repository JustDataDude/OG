# How to put your OG site live (step-by-step)

Follow these steps in order. You’ll use **GitHub** (free) to store your code and **Vercel** (free) to host the site.

---

## Part 1: Put your code on GitHub

### Step 1.1 – Create a GitHub account (if you don’t have one)

1. Go to **https://github.com**
2. Click **Sign up**
3. Create an account (email, password, username)

### Step 1.2 – Create a new repository on GitHub

1. Log in to GitHub
2. Click the **+** (top right) → **New repository**
3. **Repository name:** e.g. `og92` or `og-website` (any name you like)
4. Leave it **Public**
5. **Do not** check “Add a README” or “Add .gitignore”
6. Click **Create repository**
7. Leave that page open; you’ll need the repo URL in Step 1.4

### Step 1.3 – Open a terminal in your project folder

- **In Cursor:** press **Ctrl+`** (backtick) to open the terminal, or use **Terminal → New Terminal**
- Make sure you’re in the project folder: `C:\Users\zacka\OneDrive\Desktop\OG92v2`

**Optional:** So your commits show your name on GitHub, run these once (use your real name and the email tied to your GitHub account):
```powershell
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

### Step 1.4 – Connect your project to GitHub and push

Your project already has one commit and is on the `main` branch. In the terminal, run these commands **one at a time**. Replace `YOUR_GITHUB_USERNAME` and `YOUR_REPO_NAME` with your real GitHub username and the repo name you chose (e.g. `zacka` and `og92`):

```powershell
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

- When you run `git push`, a browser or popup may ask you to **log in to GitHub**. Sign in or authorize if needed.
- If it asks for a **password**, use a **Personal Access Token** instead of your normal password:
  - GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Tokens (classic)** → **Generate new token**
  - Give it a name, check **repo**, then generate and **copy the token**
  - Paste that token when the terminal asks for a password

When the push succeeds, your code is on GitHub.

---

## Part 2: Deploy the site with Vercel

### Step 2.1 – Sign up for Vercel

1. Go to **https://vercel.com**
2. Click **Sign Up**
3. Choose **Continue with GitHub** and authorize Vercel to use your GitHub account

### Step 2.2 – Import your project

1. On Vercel’s dashboard, click **Add New…** → **Project**
2. You should see your GitHub repo in the list (e.g. `og92` or whatever you named it). Click **Import** next to it.
3. **Project Name** can stay as-is (e.g. `og92`)
4. **Framework Preset** should already be **Next.js** — leave it
5. **Root Directory** — leave as **./**
6. **Build and Output Settings** — leave defaults (Build Command: `npm run build`, Output Directory: `.next`)

### Step 2.3 – Add environment variables (so Chat and Voice work live)

Before clicking Deploy, open **Environment Variables** on the same page.

Add these **one by one** (name and value). Use the **same values** you have in your `.env.local` file, but create a **new** Gemini API key for production (don’t reuse one you pasted in chat):

| Name                     | Value (example – use your own) |
|--------------------------|---------------------------------|
| `GOOGLE_GEMINI_API_KEY`  | Your **new** Gemini API key from https://aistudio.google.com/apikey |
| `ELEVENLABS_API_KEY`     | Your ElevenLabs API key (from .env.local) |
| `ELEVENLABS_VOICE_ID`    | Your voice ID (e.g. `Ebai3jpJRNGzUBEscy5M`) |

- For each variable: type the **Name**, paste the **Value**, click **Add**
- **Important:** Create a **new** Gemini key at https://aistudio.google.com/apikey and use that for `GOOGLE_GEMINI_API_KEY` (don’t paste old keys that were shared anywhere)

### Step 2.4 – Deploy

1. Click **Deploy**
2. Wait 1–2 minutes. Vercel will build your site.
3. When it’s done, you’ll see **Congratulations!** and a link like **https://og92-xxxxx.vercel.app**
4. Click that link — **that’s your live site.** Anyone can visit it.

---

## After deployment

- **Update the site later:** Change code on your PC, then in the terminal run:
  ```powershell
  git add -A
  git commit -m "Update site"
  git push
  ```
  Vercel will automatically rebuild and update the live site in a minute or two.

- **Custom domain (optional):** In Vercel → your project → **Settings** → **Domains** you can add your own domain (e.g. `og92.com`) and follow the DNS instructions.

- **Secrets:** Your `.env.local` file is **not** uploaded to GitHub (it’s in `.gitignore`). The live site uses the variables you added in Vercel.

---

## Quick checklist

- [ ] GitHub account created
- [ ] New repository created on GitHub (no README)
- [ ] Ran `git remote add origin ...`, `git push` from your project folder
- [ ] Signed up at Vercel with GitHub
- [ ] Imported the repo as a new project
- [ ] Added `GOOGLE_GEMINI_API_KEY`, `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID` in Vercel
- [ ] Clicked Deploy and opened the live URL

If you get stuck on a step, say which step (e.g. “Step 1.4 push” or “Step 2.3 env vars”) and what you see (error message or screen), and we can fix it.
