# gysthq.github.io

Landing page for **thomasanakin.com** — the GYST Games hub.

This is the GitHub Pages **user/organization site** for `GystHQ`. Because the
apex domain `thomasanakin.com` is attached to *this* repo, every other GystHQ
repo with Pages enabled is served at `thomasanakin.com/<repo-name>/`:

| Path | Repo | Game |
|---|---|---|
| `/` | `gysthq.github.io` (this repo) | Landing page |
| `/worldcup/` | `worldcup` | World Cup 2026 Cards |
| `/champions/` | `champions` | Champions League 2026/27 Cards |
| `/basketball/` | `basketball` | Hoops Cards (NBA & WNBA) |
| `/tennis/` | `tennis` | Davis Cup Tennis |
| `/f1/` | `f1` | F1 — Apex Collectors |
| `/myths/` | `myths` | Myth Clash |
| `/rocks/` | `rocks` | Rock Detective |

Static site — no build step. Edit `index.html` and push; Pages serves the
`main` branch root. The custom domain is configured in **Settings → Pages**
(do not commit a `CNAME` file unless the domain lives here).

## Other files at the root

| File | What it is |
|---|---|
| `count.js` | The site's visit counter. The landing page, the 404 page and every game load it. It sets no cookies and sends no IDs. The line `var ENDPOINT = '…'` is its switch: empty means off. |
| `sitemap.xml` | The list of pages for search engines. Add a line when a new game goes live. |
| `robots.txt` | Tells search engines where the sitemap is. |
| `google7a4153d037c78669.html` | Proves to Google Search Console who owns the site. Do not delete or edit it. |
