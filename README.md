# Pushp Hans — Portfolio Landing Page

Zero-build static portfolio site (plain HTML, CSS, vanilla JS) ready to deploy free on **Cloudflare Pages**, **Netlify**, or **Render Static Sites**.

## Preview locally

Simply double-click `index.html`, or run a local static server:

```powershell
# Python
python -m http.server 8080

# or Node
npx serve .
```

Open `http://localhost:8080`.

## Adding or editing projects

Every piece of content lives in **one file**: `data/portfolio.js`.

To add a new portfolio project, copy an existing entry inside `window.PORTFOLIO.projects` and update:

- `title`, `subtitle`, `scope`, `year`
- `categories`: subset of `["ai", "backend", "mobile"]`
- `summary`, `architectureNote`, `highlights`, `stack`
- `diagram`: one of `"monolith"`, `"microservices"`, `"voice-agent"`, `"mobile-b2b"`, `"generic"`
- `links`: add your `github` and/or `live` URLs (empty strings are automatically hidden)
- `image`: optional relative screenshot path such as `"./assets/projects/my-app.png"`

To enable a Resume download button, drop your PDF at `assets/Pushp_Hans_Resume.pdf` and set:

```js
resumeUrl: "./assets/Pushp_Hans_Resume.pdf"
```

## Push to a new GitHub repo

```powershell
cd C:\Users\pushp\Desktop\pushp-hans-portfolio
gh auth login
gh repo create pushp-hans-portfolio --public --source=. --remote=origin --push
```

Or create an empty repo on GitHub and run:

```powershell
git remote add origin https://github.com/pushphans/pushp-hans-portfolio.git
git branch -M main
git push -u origin main
```

## Free deployment

All three providers work with zero build step (`publish directory: .`).

- **Cloudflare Pages**: Connect the GitHub repo (or drag-and-drop the folder in Dashboard). Build command: *(blank)*. Output directory: `.`. `_headers` is picked up automatically.
- **Netlify**: Drag-and-drop this folder at `app.netlify.com/drop`, or connect GitHub. `netlify.toml` configures headers and publish path automatically.
- **Render (Static Site)**: New → Static Site → connect GitHub repo. Build command: *(blank)*. Publish directory: `.`. `render.yaml` is also included for Blueprint deploys.
