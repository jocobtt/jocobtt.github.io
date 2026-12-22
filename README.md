# jocobtt.github.io

Source for my personal site, [jocobtt.github.io](https://jocobtt.github.io).

Built with Next.js (App Router) and Tailwind CSS v4, exported as static HTML (`output: 'export'`)
and deployed to GitHub Pages by `.github/workflows/build.yml` on every push to `main`.

## Layout

- `src/app/page.tsx`: home
- `src/app/about/page.tsx`: about
- `src/app/resume/page.tsx`: resume (kept in sync with `public/Jacob_Braswell_Resume.pdf`)
- `src/component/`: navigation, footer, and the home page trail map (add new jobs to `stops` in `TrailMap.tsx`)

## Running locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
```
