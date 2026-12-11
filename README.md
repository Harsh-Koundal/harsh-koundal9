# Harsh Koundal Portfolio

A Next.js App Router portfolio with a Three.js workstation, engineering case studies, and GitHub and LeetCode activity.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run typecheck`, `npm run lint`, and `npm run build` before deploying. Serve the build with `npm start` or a host that supports Next.js route handlers.

## Configuration

- The canonical site is `https://www.harsh-koundal.dev/`. Point the hosting edge’s HTTP and apex-domain redirects directly to the HTTPS www URL. Next.js also permanently redirects the apex and legacy Render hosts when they reach the app.
- The sitemap lists the homepage, which contains the portfolio sections as anchors. When adding a public, indexable route, add its canonical URL to `src/app/sitemap.ts` and give the route its own metadata.
- `GITHUB_TOKEN` is optional and server-only. It increases the GitHub REST rate limit. Public contribution counts come from GitHub's calendar.
- Edit portfolio copy and approved project URLs in `src/data/portfolio.ts`. Enable iframe previews only for deployments that permit embedding. Visitors can always open the application externally.
- To add images to the looping showreel below the hero, put project screenshots in `public/images/projects/` and add `screenshots: ['/images/projects/my-project.webp']` to the matching project in `src/data/portfolio.ts`. You can list multiple images per project. Landscape images near 16:9 fit the frames best. Projects without screenshots use their existing illustrations.
- Replace `public/resume/Harsh-Koundal.pdf` with the current PDF to update all resume links.
- GitHub and LeetCode fall back independently to the dated, verified snapshot in `src/data/activity-snapshot.json`. Replace the snapshot with real profile, repository, contribution calendar, and LeetCode data when refreshing it. Codolio links directly to the profile.
- The contact form validates fields and opens a draft in the visitor’s email app. It uses no outbound mail service or API key.
