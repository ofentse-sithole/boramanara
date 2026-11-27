# Boramanara website

A responsive React/Vite redesign inspired by [boramanara.co.za](https://boramanara.co.za), with a full-screen hero carousel, service and project showcases, process narrative, sustainability content and a working enquiries form.

**Live site:** [ofentse-sithole.github.io/boramanara](https://ofentse-sithole.github.io/boramanara/)

## Run locally

```bash
npm run dev
```

Other commands:

```bash
npm run lint
npm run build
npm run preview
```

## Structure

- `src/components/` — header, hero, content sections, contact form and footer
- `src/data/siteData.js` — editable copy, service/project details and contact information
- `src/App.css` — all site styling and responsive rules
- `src/index.css` — global resets and design tokens
- `public/images/` — hero imagery used throughout the site

## Notes

- The enquiry form opens the visitor's email app with the details prefilled; there is no backend submission yet.
- The images in `public/images/` were adapted from the reference site for this redesign. Replace them with your own licensed photography before going live.
- Edit `src/data/siteData.js` to change slide copy, services, projects and contact details without touching component code.
- GitHub Pages serves the built files from the `gh-pages` branch. After changing the site, run `npm run build` and publish the contents of `dist/` to that branch.
