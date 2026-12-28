# Pushp Hans — Portfolio Directory

Zero-build dark portfolio designed for interviewers and hiring managers to browse projects, verified architecture diagrams, GitHub repos, and live demos in one place.

**CorpAssist** and **OrderGuard** write-ups and SVG architecture diagrams are derived directly from the real source repositories:
- [github.com/pushphans/CorpAssist](https://github.com/pushphans/CorpAssist)
- [github.com/pushphans/OrderGuard](https://github.com/pushphans/OrderGuard)

## Preview locally

Double-click `index.html`, or run:

```powershell
python -m http.server 8080
```

## Add or update a project

Edit **`data/portfolio.js`** and copy any item inside `window.PORTFOLIO.projects`.
- Non-empty `links.github` / `links.live` URLs automatically appear on both the card and modal.
- Drop optional screenshots into `assets/projects/` and set `image`.
- `data/*` and `index.html` use `must-revalidate`, so pushed project updates show up immediately for visitors.
- Optional Resume PDF: drop it at `assets/Pushp_Hans_Resume.pdf` and set `profile.resumeUrl: "./assets/Pushp_Hans_Resume.pdf"`.

## Push to GitHub

```powershell
cd C:\Users\pushp\Desktop\pushp-hans-portfolio
gh auth login
gh repo create pushp-hans-portfolio --public --source=. --remote=origin --push
```

## Free GitHub auto-deploy (Netlify vs Cloudflare Pages)

Both auto-deploy automatically on every `git push` to `main` with **zero build step** (build command blank, publish directory `.`):

| Platform | Free Tier | GitHub Auto-Deploy | Note |
| --- | --- | --- | --- |
| **Cloudflare Pages** (Recommended) | Unlimited static bandwidth, 500 builds/month | Yes | Best for portfolios with heavy visuals or frequent pushes |
| **Netlify** | 300 credits/month (~20 prod deploys OR ~15 GB bandwidth if used alone; hard limit pauses site) | Yes | Totally fine for a low-traffic portfolio if you push occasionally |
| **Render Static Sites** | Free static hosting with GitHub sync | Yes | Good fallback (`render.yaml` included) |

### Deploy on Netlify
1. Push this repo to GitHub.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project** → **GitHub** → select `pushp-hans-portfolio`.
3. `netlify.toml` auto-fills everything (Build command: blank, Publish directory: `.`). Click **Deploy site**.

### Deploy on Cloudflare Pages
1. Push this repo to GitHub.
2. Go to Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → select `pushp-hans-portfolio`.
3. Framework preset: **None**, Build command: *(blank)*, Build output directory: `.`. Click **Save and Deploy**.
