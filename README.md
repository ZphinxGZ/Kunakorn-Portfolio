# Au.dev · Developer portfolio

Personal portfolio for Kunakorn Khamcharoen, built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide React. The site serves static files and stores language and theme choices in the visitor’s browser.

## Local development

Use Node.js 22 and run these commands from `portfolio/`.

```sh
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

Vite prints the local URL. The production build goes to `dist/`.

## Update the site

| Content | Location |
| --- | --- |
| Profile photo, GitHub, email, phone, résumé, internship dates | `src/config/profile.ts` |
| Project roles, bilingual case studies, source links, demo URLs | `src/data/projects.ts` |
| Technical skills | `src/data/skills.ts` |
| Site copy in English and Thai | `src/locales/copy.ts` |
| Global styling, responsive layout, dark and light color tokens | `src/styles/site.css`, `src/styles/tokens.css` |
| Typography and font assets | `src/styles/fonts.css` |
| Favicon, sharing image, profile photo, downloadable résumé | `public/` |
| Custom 404 page | `404.html` |

The same PDF is available in both languages. To replace it, save the reviewed PDF in `public/resume/` and update `profile.resume`. The telephone number has separate display and international dialing formats in `profile.phone`.

The project thumbnails are illustrations. Each case study links to the GitHub source used to verify the features and architecture. Populate a project’s optional `demo` field after confirming its public demo URL.

## Deploy to Vercel

1. Import the repository and set the Root Directory to `portfolio`. If this folder becomes its own repository, use the repository root.
2. Use the Vite framework preset and Node.js 22. The checked-in `vercel.json` sets `npm run build` and the `dist` output directory.
3. Enable Vercel’s System Environment Variables or set `SITE_URL` to the public origin, including `https://`. The build generates an absolute canonical URL and Open Graph image URL from that origin. Use `SITE_URL` for a custom domain.
4. Deploy. Confirm the home page, share card, and an unknown URL. The static `404.html` is included in the build and Vercel can serve it as the custom error page.

[Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite) · [Custom error pages](https://vercel.com/docs/custom-error-pages)

## Deploy to GitHub Pages

The live site publishes the prebuilt static files on the gh-pages branch. Source code is on main.

Production URL: https://zphinxgz.github.io/Kunakorn-Portfolio/

To publish an update, set SITE_URL to the full URL above, including the repository path, and run npm run build. Update the gh-pages branch with the contents of dist/ and retain its .nojekyll file. An optional manually triggered Actions workflow is available if the Pages source is switched to GitHub Actions.
