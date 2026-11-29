# Gunatit Infrastructure: concept demo website

Pitch demo built by **Synquera Technologies** for Gunatit Infrastructure Pvt. Ltd. (Ahmedabad).
Their current domain, gunatitinfrastructure.com, doesn't serve a website (see [`docs/website-audit.md`](docs/website-audit.md)).

## Run locally

```bash
npm run dev        # builds, then serves on http://localhost:4321 (no installs needed, Node 18+)
```

or run `node scripts/build.mjs` and then `node scripts/serve.mjs`.

## Structure

```
src/data.mjs          # all company and project content (edit here). Fields marked verify: true need client confirmation
scripts/build.mjs     # generates public/*.html (home, projects, 5 project pages, redevelopment, about, contact, privacy, pitch, 404)
scripts/serve.mjs     # zero-dependency preview server with clean URLs (like Cloudflare)
public/assets/        # style.css and main.js, hand-written with no dependencies
wrangler.jsonc        # Cloudflare Worker (static assets)
.github/workflows/    # deploys on push to main
```

## Before the meeting

- **Images** are hot-linked from portals and Pacifica's site for now. If an image fails to load, a blueprint drawing of the tower is shown instead. Replace them with the client's original renders in `public/assets/img/<slug>/` and update `images` in `src/data.mjs`.
- **Logo:** save the real logo as `public/assets/img/gunatit-logo.png` and it shows in the header and footer automatically. Until then, the site tries the copy listed on property portals and falls back to the built-in wordmark.
- **Leadership:** shows monogram placeholders. Add photos with `photo` in `site.directors`.
- **Forms** are demo-only. They validate, capture UTM fields (see the console) and hand off to WhatsApp.
- `/pitch` is the Synquera notes page linked from the footer.

## Deploy

Add the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repo secrets (same as magnate-group-demo), then push to `main` or re-run the **Deploy to Cloudflare** workflow.
The site goes live at `gunatit-infrastructure-demo.<account-subdomain>.workers.dev`.
