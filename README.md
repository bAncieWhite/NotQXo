# NotQxoWith (Plain Static)

Quick start:

1. Install dependencies: `npm install`
2. Build HTML: `npm run build`
3. Preview: open `dist/index.html` in a browser (or run a small static server)

Where to edit:
- Add posts as Markdown files in `content/` (front matter supported)
- Templates live in `templates/` (base.html, post.html, index.html)
- Styles live in `assets/css/style.css` (accessible, color-blind friendly)

Analytics & Ads:
- Add your GA4 Measurement ID into the `base.html` GA snippet
- Add your AdSense client id into the AdSense comment in `base.html` after approval

Deploy (Netlify):

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/bAncieWhite/NotQXo)

- Connect your GitHub repo to Netlify and set the build command to `npm run build` and the publish directory to `dist`.
- In Netlify dashboard, add environment variables: `GA_MEASUREMENT_ID` and `ADSENSE_CLIENT` (leave blank in the repo).
- Netlify will auto-deploy on push to the connected branch; ensure `sitemap.xml` and `robots.txt` are present in `dist` for search engines.

Accessibility notes:
- Uses neutral palette and high-contrast text (WCAG-friendly)
- Focus styles are visible and large-font defaults help readability
- Test with a color-blind simulator and axe/lighthouse

Local SEO checklist:
- Update LocalBusiness JSON-LD in `templates/base.html` with real NAP
- Claim Google Business Profile and add local pages with `[Suburb], Gauteng` keywords

Repository: https://github.com/bAncieWhite/NotQXo

