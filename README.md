# tvcontrol.tech

The website for TVControl, a phone remote for Android TV, Google TV, LG, Samsung and Roku TVs. It is a static site: plain HTML, CSS and JavaScript, with no build step and no outside requests (fonts and images are served from this folder).

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | The page, including SEO tags and structured data (app, organization, FAQ) |
| `assets/style.css` | Styles. Colors come from the app's theme |
| `assets/main.js` | Header, scroll reveals, the feature tour, the FAQ and the remote demo |
| `assets/img/` | App screens cropped from the Play Store screenshots, icons and the share image |
| `assets/fonts/` | Noto Sans, trimmed to Latin characters (SIL Open Font License, see `NOTICE.txt`) |
| `privacy/index.html` | TVControl privacy policy, the same text as on juropolis.me |
| `404.html` | "Wrong channel" page |
| `robots.txt`, `sitemap.xml` | For search engines |
| `site.webmanifest` | Icons and theme color for browsers |
| `CNAME`, `.nojekyll` | For GitHub Pages |

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

**GitHub Pages:** push this folder to a repository, open **Settings → Pages**, deploy from `main` and `/ (root)`, set the custom domain to `tvcontrol.tech` and enable **Enforce HTTPS**.

**Other hosting:** upload everything in this folder to the site's web root.

## After it goes live

1. Add `tvcontrol.tech` to [Google Search Console](https://search.google.com/search-console), verify it, and submit `https://tvcontrol.tech/sitemap.xml`.
2. Do the same in [Bing Webmaster Tools](https://www.bing.com/webmasters), which also feeds DuckDuckGo.
3. In Play Console, set the privacy policy URL to `https://tvcontrol.tech/privacy/` and the website to `https://tvcontrol.tech`.
4. Link to `https://tvcontrol.tech` from the Play listing's website field, the GitHub README and juropolis.me. Links from other sites are what help a new domain rank.
5. When the app is in production, update `lastmod` in `sitemap.xml` whenever the page changes.
