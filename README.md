# Pushp Hans — Dark Portfolio Directory

Zero-build dark portfolio designed for interviewers and hiring managers to inspect projects, architecture diagrams, repo links, and live demos in one place. Deploys free on **Cloudflare Pages**, **Netlify**, or **Render Static Sites**.

## Preview locally

Double-click `index.html`, or run:

```powershell
python -m http.server 8080
```

## Add a new project (takes ~30 seconds)

Open **`data/portfolio.js`** and copy any item inside `window.PORTFOLIO.projects`:

- Set `title`, `subtitle`, `scope`, `metric`, `year`, `oneLiner`, `summary`, `architectureNote`, `highlights`, and `stack`.
- Set `categories` to any mix of `["ai", "backend", "mobile"]`.
- Paste your URLs into `links.github` and `links.live` — buttons automatically appear directly on the card and inside the case-study modal. Empty strings stay hidden.
- Set `art` to `"corpassist"`, `"orderguard"`, `"voice-crm"`, `"pharma-b2b"`, or `"generic"` for crisp built-in animated dark cover artwork — or set `image: "./assets/projects/my-app.png"` to display a real screenshot.
- Optional Resume PDF: drop it at `assets/Pushp_Hans_Resume.pdf` and set `profile.resumeUrl: "./assets/Pushp_Hans_Resume.pdf"`.

## Push to a new GitHub repo

```powershell
cd C:\Users\pushp\Desktop\pushp-hans-portfolio
gh auth login
gh repo create pushp-hans-portfolio --public --source=. --remote=origin --push
```

## Deploy free (zero build step)

- **Cloudflare Pages**: Connect GitHub repo (or drag-and-drop folder). Build command: *(blank)*. Output directory: `.`.
- **Netlify**: Drag-and-drop at `app.netlify.com/drop` or connect GitHub. `netlify.toml` is preconfigured.
- **Render**: New → Static Site → connect GitHub. Build command: *(blank)*. Publish directory: `.`. `render.yaml` is preconfigured.
