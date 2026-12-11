# AncyFriz frontend (Ancy Friz salon website)

## Introduction

Ancy Friz is a neat salon focused on haircuts for women and men, not only women's. This project is the salon's website. The next developer or Claude Code session should read this file first.

The project is being cleaned up now, and the whole website will be redesigned later. Until the redesign is started, work only on what the user asks for.

## Commands

- Start the dev server: `npm start` (there is NO `npm run dev`)
- Production build: `npm run build`
- Live site: https://www.ancyfriz.com (Vercel project `ancyfriz`)

## Stack

- Create React App 5, React 18, react-router v6, Tailwind CSS 3
- AOS (scroll animations), react-helmet (page meta), axios (contact form)

## Where things live

- Homepage content: `src/AppData/Data.js` only. Edit homepage text and data here.
- Other pages (About, Services, Gallery, etc.): their content lives directly in the page file, `src/Components/Pages/<Name>/<Name>.jsx`. Do not add their content to `src/AppData/`.
- Pages: `src/Components/Pages/<Name>/`. Homepage sections: `src/Components/Pages/HomePage/`.
- Reusable components: `src/Components/` (Button, Section, Card, Titles, etc.)
- Styles: `src/App.css` and `src/styles/*.css`. Brand colours and fonts are Tailwind tokens in `tailwind.config.js`.
- Images: `public/images/`, referenced as `/images/...`.

## Redesign direction (for the future redesign)

- Use the installed skills `premium-web-design` and `frontend-design` (in `~/.claude/skills`) and the Playwright MCP for testing.
- Work as a website designer with 10+ years of UX/UI experience. Discuss the styling with the user before building. The result must be modern, premium, and follow current styling best practices.
- Components must be reusable sections. Each page is built from section components, for example `ProductsSection`, `AboutSection`, and so on. Each section gets its content from a data file, for example `productsData` in `Data.ts`, and renders that data. A change to the data file must update the page.
- Keep all contact information (email, phone, address, etc.) in one data file, so it can be changed in one place.
- Metadata: store default page metadata in one config file. Every page uses the defaults unless it overrides them.
- No hardcoded styling in the main code. Put all design tokens (colours, fonts, font sizes, line heights, spacing, shadows) in `styles.ts`. Then define semantic classes in `globals.css`, for example `.paragraph`, which can use tokens from `styles.ts`.
- Responsive rules:
  - Must be 100% responsive on every screen size.
  - Below `lg` (sm and md screens): content is centred (justify centre).
  - `lg` and larger: follow the layout patterns from the design.
  - Font sizes start at 16px on small screens and increase as the screen gets bigger.
  - Test every change on sm and md screens with Playwright before saying it is done.

## SEO rules

- Page title: 50 to 60 characters.
- Meta description: 120 to 160 characters.
- Every image has a descriptive file name and useful alt text, written for SEO and for screen readers.

## Accessibility rules

- Every link and button has an aria-label (or visible text that explains its purpose).
- No light-coloured text on a light background. Check contrast before finishing.
- Vision enhancements: text must stay readable at larger zoom.

## Content rules

- Site content is in Bosnian. Keep alt text, descriptions and labels in Bosnian.
- Products shown on the site are products the salon uses. Never write that they are for sale or can be bought.
- Use brand tokens (e.g. `text-accent-gold`, `bg-primary-dark`), not raw grey or indigo.

## Git and deploy rules

- Never commit, build, merge, or push unless the user explicitly writes it in that message, every single time.
- GitHub pushes do NOT deploy automatically. Deploy manually with:
  `vercel --prod --scope team_ZmEW3BMtxmUYXSGKA6GTCseH`
