# Personal portfolio (Next.js)

A responsive portfolio built with the Next.js App Router, React, Tailwind CSS, Framer Motion, and Lucide React. Personal details and portfolio content live in one editable file: `src/data/portfolio.js`.

## Install and run locally

Install Node.js (LTS), open a terminal in this folder, then run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. To create and run a production build:

```bash
npm run build
npm start
```

## Project structure

```text
app/
  globals.css          # responsive theme and layout styles
  layout.jsx           # root layout and SEO metadata
  page.jsx             # portfolio sections and interactions
public/
  images/profile.jpg   # add your profile image here
  cv.pdf               # add your CV here
src/
  data/portfolio.js    # personal details, skills, education, projects
package.json
postcss.config.js
tailwind.config.js
```

## Personalize the site

1. Edit `profile` in `src/data/portfolio.js`: name, contact details, social URLs, introduction, and career goal.
2. Replace the photo placeholder by creating `public/images/` and placing a compressed portrait at `public/images/profile.jpg`. The configured path is in `profile.photo`. For best results use a well-lit square or portrait image; keep it reasonably small (WebP or optimized JPEG).
3. Add your CV as `public/cv.pdf`. The Resume links already download that path. Replace it whenever you update your CV.
4. Edit education, subjects, skill groups, project descriptions, and achievements in `src/data/portfolio.js`. Skill levels are intentionally not claimed; update the skill labels in the data and corresponding display in `app/page.jsx` when you can confidently describe your proficiency.
5. Project cards are explicitly marked as planned academic work. Change their status and links only after confirming the work is completed or published.

## Contact form

The form validates required fields and email format, but it does not send or store messages. Before publishing, connect a service such as Formspree, Resend through a Next.js route, or your own backend. Add server-side validation and spam protection when using a public endpoint. Update the notice in `app/page.jsx` to match the connected service's real behavior.

## Deploy

**Vercel:** push the project to GitHub, import the repository at Vercel, and use the default Next.js build settings (`npm run build`). Deployments run automatically from your selected branch.

**Netlify:** import the repository in Netlify and select its Next.js runtime/framework preset. Use `npm run build`; let the Next.js adapter manage routing and server features. Test the deployed site and form integration before sharing it.

For a custom domain, compare reputable registrars and check renewal pricing, DNS controls, and privacy options before buying. Add the domain in your hosting provider's dashboard, then follow its DNS instructions. A short name based on your real name is usually easiest to share.

## Future improvements

- Add verified skills and experience levels, completed project demos, and real repository links.
- Connect the contact form and test delivery end to end.
- Add a custom Open Graph image and a favicon.
- Add a custom domain and analytics only if useful for your goals.
