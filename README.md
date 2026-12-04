# tysoncolwill.ca

This repository is the source for [tysoncolwill.ca](https://tysoncolwill.ca), a hand-coded static HTML site deployed with [Cloudflare Pages](https://pages.cloudflare.com/).

After Cloudflare Pages is connected to this repo, changes pushed to the `main` branch publish to the live site. There is no build step; the site root is this folder.

## Pages

- `/` — homepage (`index.html`, `style.css`, `app.js`)
- `/self-employed-homebuyers-barrie/` — guest article by Lora Fenn
- `/first-time-home-buyers-barrie/` — guest article by Lora Fenn

Also included: `articles.css`, `robots.txt`, and `sitemap.xml`.

## Local preview

Open `index.html` in a browser, or serve this folder with any static file server, for example:

```bash
python3 -m http.server 8080
```
