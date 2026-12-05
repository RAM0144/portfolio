# Ramkumar — Portfolio

A responsive single-page React portfolio. All five sections are rendered together; native hash links provide smooth scrolling, and React controls the mobile navigation and active section. Custom CSS replaces the previous Bootstrap CDN styling. No new packages are required.

## Run locally

```sh
npm run dev
```

## Production build

```sh
npm run build
```

Deploy the generated `dist` folder. The former `/about`, `/projects`, and `/contact` addresses are mapped to hash sections when the host serves the SPA fallback (the included Netlify `_redirects` supports that). The project retains the original profile photo, project descriptions and links, skills and contact links.

## Customize

- `src/App.jsx`: section order and initial hash handling
- `src/components/Navbar.jsx`: menu items, mobile toggle, active link logic
- `src/index.css`: color palette and smooth scrolling
- `src/App.css`: layout, nav styles, cards, reveal animations and media queries
- `src/pages/Home.css`: hero and photo

The JSX syntax and section/link consistency were checked, but dependencies were not cached in the editing environment, so the Vite build and browser interactions still need local verification.
