# Putting Daily Helper on your own domain

The app is a plain static site: `index.html`, `styles.css` and `js/`. No database, no
server code, no build step. Any static host works, including the free tiers below.

Files in the ready-to-upload package:

```
index.html
styles.css
js/logic.js
js/app.js
```

`serve.js`, `start.bat` and `tests/` are only for running it on your own computer — do not
upload them (uploading them is harmless, just unnecessary).

## Option 1 — Netlify Drop (fastest, free)

1. Go to <https://app.netlify.com/drop>.
2. Drag `daily-helper-website.zip` (on your Desktop) onto the page.
3. Netlify gives you a live URL like `https://random-name-123.netlify.app`.
4. In **Site settings → Domain management → Add a domain**, enter the domain you bought.
5. At your domain registrar, point the DNS records Netlify shows you (usually an `A` record
   for the apex and a `CNAME` for `www`). HTTPS is issued automatically.

## Option 2 — GitHub Pages (free, good for updates)

1. Create a GitHub repository, e.g. `daily-helper`.
2. Upload the four site files (keep `js/` as a folder).
3. **Settings → Pages → Source: Deploy from a branch → main / (root)**.
4. The site is published at `https://<username>.github.io/daily-helper/`.
5. For a custom domain, add it under **Settings → Pages → Custom domain** and create a
   `CNAME` record at your registrar pointing to `<username>.github.io`.

## Option 3 — Your existing hosting / cPanel

1. Open **File Manager** and go to `public_html` (or the folder for the domain).
2. Upload and extract `daily-helper-website.zip`.
3. Make sure `index.html` sits directly in that folder, with `styles.css` and `js/` beside it.
4. Visit your domain. Nothing else to configure.

## After deploying

- Test it over HTTPS on a phone as well as a desktop.
- The app stores data in each visitor's own browser (`localStorage`); nothing is sent to
  your server, and there is no shared account or sync.
- If you update the app later, re-upload the changed files. Visitors may need a hard refresh
  (Ctrl+F5) because browsers cache CSS/JS files.
- Optional hardening: add a `CSP` header that allows only `'self'` scripts. The app uses no
  CDNs, fonts, analytics or external requests, so a strict policy is safe.

## Custom domain quick reference

| Registrar record | Type | Value |
| --- | --- | --- |
| `example.com` | A | the IP your host gives you (Netlify: `75.2.60.5`) |
| `www.example.com` | CNAME | your host's target (Netlify: `your-site.netlify.app`) |

DNS changes can take from a few minutes up to 24 hours to propagate.
