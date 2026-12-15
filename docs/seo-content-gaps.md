# SEO work: what was done and what is still needed

Branch `feat/seo` (worktree `/var/www/vishwa/wt-seo`), based on `main`.

## Added
- `robots.ts`, `sitemap.ts` (replace the two files copied from another site), `/llms.txt`
- `/resume` as HTML, from `src/data/profile.ts` (single source for resume, llms.txt and JSON-LD)
- Project stories (`src/data/stories.ts`) on `/projects/minspend` and `/projects/still-discount`
- JSON-LD: Person and WebSite (all pages), ProfilePage (resume), SoftwareApplication/WebApplication (projects)
- Home metadata: title, description, keywords, canonical
- BroChill downloads changed from 50M+ to 10M+ in `HomeContent.tsx`

## Needed from Vishwanath
Stories only contain what files show. To finish them:

### MinSpend
1. Why did you build it? What was the trigger (your own spending, a friend, a gap you saw)?
2. Did you try other approaches first (for example manual entry only, or a different parser)?
3. Which bank SMS formats gave the most trouble, and how did you handle them?
4. What did you learn building a native Android app after backend work?
5. Anything measurable since launch: installs, rating, number of banks supported, parse success rate on your own SMS?
6. Real screenshots (home, import review, budget) with demo data, never real bank SMS.

### StillDiscount
1. Why did you start it in 2021? What was the first version?
2. How did the first users arrive (146K new users came from organic social: which channels)?
3. What broke or hurt along the way (coupon expiry, Udemy changes, scale)?
4. What would you do differently?
5. Baselines for the claims on the resume: 40% faster page load (before/after numbers) and 90% less manual work (what took how long before). They are not on the site until backed up.
6. 185K enrolments: how was it measured?

### Other pages
- ZeroCode hackathon AI DevOps pipeline: what it does, what you built, result, repo link. Needs its own page.
- HMWSSB freelance: one line only today. Scope, your role, tech, any outcome you may publish.
- TV2Z: programme-guide API, admin CMS, AI model onboarding, MCP assistant: any numbers or outcomes you can share.
- New PDF resume: copy it over `public/Vishwanath-Reddy-Karka-Resume.pdf`. The current PDF still says "2.6+ years" and 10M+ is fine, but it has the old summary.
