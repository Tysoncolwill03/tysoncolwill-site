# tysoncolwill.ca

This repository is the source for [tysoncolwill.ca](https://tysoncolwill.ca), a hand-coded static HTML site deployed with [Cloudflare Pages](https://pages.cloudflare.com/).

After Cloudflare Pages is connected to this repo, changes pushed to the `main` branch publish to the live site. There is no build step; the site root is this folder.

## Pages

- `/` — homepage (`index.html`, `style.css`, `app.js`)
- `/insurance-tips/` — Tyson’s own insurance articles, newest first
- `/self-employed-homebuyers-barrie/` — guest article by Lora Fenn (not listed under Insurance Tips)
- `/first-time-home-buyers-barrie/` — guest article by Lora Fenn (not listed under Insurance Tips)

Also included: `articles.css`, `robots.txt`, and `sitemap.xml`.

## Adding an insurance tip

Insurance Tips is only for Tyson’s own articles. Guest posts stay off `/insurance-tips/` and off the homepage Latest posts section. There is no build step. When a new post is ready:

1. Add the article as `your-post-slug/index.html`, using the same header, footer, and `articles.css` as the other article pages.
2. Paste a new item at the **top** of the list in `insurance-tips/index.html` (newest first). Each item is a title link plus a one-line summary. Delete the “No tips posted yet.” paragraph when you add the first one. A copy-paste example is in the HTML comment there.
3. Paste the same post at the **top** of Latest posts in `index.html`. Keep only the three newest articles in that section. Delete the “No tips posted yet.” paragraph there when the first post is added. A copy-paste example is in the HTML comment there.
4. Add the article URL to `sitemap.xml`.

## Local preview

Open `index.html` in a browser, or serve this folder with any static file server, for example:

```bash
python3 -m http.server 8080
```
