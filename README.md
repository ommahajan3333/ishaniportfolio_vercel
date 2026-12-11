# Ishani Mahajan - Portfolio

React + Vite + Tailwind CSS + Lucide icons + React Router.

Design: Isotype-inspired (picture statistics, one figure = one person). Light theme (warm white) and dark theme (coffee black), switched from the navbar and remembered per visitor; the first visit follows the system setting. Warm amber is the main accent, yellow the secondary (hover and highlights). Key points (skills, focus areas, education, "How I work") light up in orange as the cursor gets near them; on phones they light up as they scroll through the middle of the screen. Mark any element with `data-pop` to give it the same effect (`data-pop="chip"` for inline items). All colours are CSS variables in `src/styles/globals.css` (`:root` for light, `[data-theme='dark']` for dark); change them there. Jost for headings and UI, Source Serif 4 for reading text. The hero people chart is the only automatic animation.
Runs locally on localhost and deploys as a static site.

## Run it in VS Code (step by step)

1. Install Node.js (version 18 or newer, the LTS one) from https://nodejs.org. Restart VS Code afterwards.
2. In VS Code choose File > Open Folder and open the `ishani-portfolio` folder.
3. Open the terminal: Terminal > New Terminal.
4. Install the dependencies (once):  `npm install`
5. Start the site:  `npm run dev`
6. Open http://localhost:5173 (it usually opens by itself). Edits to any file refresh the page instantly.
7. Stop the server with Ctrl + C.

Other commands: `npm run build` (creates the `dist` folder for deployment), `npm run preview` (serves the built site locally).

## Put your own information in (all content lives in `src/data`)

| File | What to change |
| --- | --- |
| `src/data/profile.js` | Name, role, headline, intro, Background section content, email / LinkedIn / GitHub links |
| `src/data/projects.js` | Every project card and every project detail page |
| `src/data/education.js` | Education timeline entries |
| `src/data/values.js` | "What I Bring to the Table" text and your manifesto |

Find every placeholder: in VS Code press Ctrl+Shift+F and search for `[ADD` and for `your-`.
While `npm run dev` is running, links that are still placeholders show a small amber "placeholder" tag. It never appears in the built site.

### Profile photo
Save your photo as `src/assets/profile/profile.jpg` and change the first import line in `src/data/profile.js`:
`import profileImage from '../assets/profile/profile.jpg'`

### Add, edit or remove a project
Copy one object in `src/data/projects.js`, give it a new unique `slug`, and fill it in. The card, detail page, workflow diagram and Previous / Next buttons update automatically. Delete an object to remove a project.
The `visual` field picks the pictogram (`model`, `files`, `dashboard`, `shield`, `compress`). The `workflow` array drives the interactive diagram (5 steps: input, processing, logic, implementation, output).

### Real numbers only
`impact.metrics` is empty on purpose. Add `{ label: 'Candidates processed', value: '...', note: '...' }` only for figures you have measured.

## Before you publish
- Fill or remove every `[ADD: ...]` placeholder.
- Check with your employer that the internal details in the project descriptions (systems, vendors, processes) may be shown publicly.
- Confirm the skills list in `profile.js` and the project descriptions are accurate.

## Deploying later
`npm run build` produces `dist/`. Upload it to Netlify, Vercel, Cloudflare Pages or GitHub Pages.
Routing fallbacks are already included (`public/_redirects` for Netlify / Cloudflare, `vercel.json` for Vercel).

## Structure
```
src/
  components/  Navbar, Hero (people chart), ProjectsSection, ProjectRow, ProjectDetails,
               WorkflowDiagram, ProjectVisual (pictograms + Person glyph), About,
               ValueProposition, ContactSection, Footer, PlaceholderFlag
  data/        profile.js, projects.js, education.js, values.js
  pages/       Home.jsx, ProjectPage.jsx
  hooks/       useGoTo.js
  assets/      profile/, projects/
  styles/      globals.css
  App.jsx  main.jsx
```

Animations respect the operating system's "reduce motion" setting.
