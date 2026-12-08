# AI-Powered SOC Triage — Documentation Portal
React + Vite + TypeScript. Frontend only, no backend.

## Run
```
npm install
npm run dev      # http://localhost:5173
npm run build    # output in /dist
```
## Edit content
Everything is in `src/content.ts` (pages, tools, team, roadmap, tests, competitive analysis). Names/roles are `[placeholders]`. Statuses are changed by clicking badges (saved in the browser's localStorage).
Screenshots: put images in `public/` and add `{t:'img'}`-style blocks or replace the `ph` placeholders.
## Deploy
**Netlify:** drag the `dist` folder to app.netlify.com/drop, or connect the repo (build: `npm run build`, publish: `dist`).
**GitHub Pages:** push to GitHub, run `npm run build`, then publish `dist` (e.g. `npx gh-pages -d dist`) and enable Pages on the `gh-pages` branch. The app uses hash routing and relative paths, so no extra config is needed.
## Notes
Competitive-analysis ratings are a draft: verify against official docs before presenting.
