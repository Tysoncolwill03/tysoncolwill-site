# tysoncolwill.ca

This repository is the source for [tysoncolwill.ca](https://tysoncolwill.ca), a hand-coded static HTML site. Production deploys go through Cloudflare Workers Builds (`npx wrangler deploy`) to the Worker `tysoncolwill-site`.

Changes pushed to the `main` branch publish to the live site. There is no build step; the site root is this folder.

## Pages

- `/` — homepage (`index.html`, `style.css`, `app.js`)
- `/insurance-tips/` — Tyson’s own insurance articles, newest first
- `/reviews/` — client reviews (none posted yet; do not add paraphrased reviews)
- `/as-seen/` — where Tyson is featured online
- `/home-insurance-cost-barrie-ontario/` — home insurance cost in Barrie and Ontario
- `/self-employed-homebuyers-barrie/` — guest article by Lora Fenn (not listed under Insurance Tips)
- `/first-time-home-buyers-barrie/` — guest article by Lora Fenn (not listed under Insurance Tips)

Also included: `articles.css`, `robots.txt`, and `sitemap.xml`.

## Adding an insurance tip

Insurance Tips is only for Tyson’s own articles. Guest posts stay off `/insurance-tips/` and off the homepage Latest posts section. There is no build step. When a new post is ready:

1. Add the article as `your-post-slug/index.html`, using the same header, footer, and `articles.css` as the other article pages.
2. Paste a new item at the **top** of the list in `insurance-tips/index.html` (newest first). Each item is a title link plus a one-line summary. A copy-paste example is in the HTML comment there.
3. Paste the same post at the **top** of Latest posts in `index.html`. Keep only the three newest articles in that section. A copy-paste example is in the HTML comment there.
4. Add the article URL to `sitemap.xml`.

## As Seen

`/as-seen/` is a short list of places Tyson is featured. To add one, paste a new `<li>` in `as-seen/index.html`. A copy-paste example is in the HTML comment there.

## Local preview

Open `index.html` in a browser, or serve this folder with any static file server, for example:

```bash
python3 -m http.server 8080
```
