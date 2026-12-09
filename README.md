# Unknown Encounters — Website

The official site for **Unknown Encounters** — [unknownencounters.org](https://unknownencounters.org).

It's a plain static site (HTML/CSS/JS, no build step), so it can be hosted anywhere: GitHub Pages, Netlify, Cloudflare Pages, etc.

## Posting an update

All posts live in **`updates.js`**. To post:

1. Open `updates.js`.
2. Copy an existing `{ ... },` block and paste it at the top of the list.
3. Change the `title`, `date` (`YYYY-MM-DD`), `tag` and `body`.
4. Optional extras:
   - `image: "assets/updates/photo.jpg"` — put the picture in `assets/updates/`
   - `youtube: "https://www.youtube.com/watch?v=..."` — embeds the video
   - `link: { label: "Watch now", url: "https://..." }` — adds a button
   - `pinned: true` — keeps the post big at the top
5. Save, commit and push. The site updates when your host redeploys.

Each update gets its own shareable link (click the title, then copy the address bar).

## Preview locally

Just open `index.html` in a browser — no server needed.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page layout and text (hero, about, socials, footer) |
| `updates.js` | **Your posts** — the file you'll edit most |
| `styles.css` | Look and feel |
| `main.js` | Renders the updates (no need to touch) |
| `assets/` | Logo, favicon and images |

## Hosting on GitHub Pages with the custom domain

1. Repo **Settings → Pages** → deploy from branch `main`, folder `/ (root)`.
2. Under **Custom domain** enter `unknownencounters.org` (this creates a `CNAME` file).
3. At your domain registrar, point the domain to GitHub Pages ([GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)).
