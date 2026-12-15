# Blog (/blog/)

Each post answers one question people actually search for, about interpolation, extrapolation or the methods the calculator uses.

## Where the topics come from

1. Open the Ahrefs free keyword generator: https://ahrefs.com/keyword-generator/?country=us
2. Search a seed word.
3. Open the **Questions** tab.
4. Pick questions that fit the site. Aim for a volume band of more than 1,000. Fall back to more than 100 when the seeds run out. One question, one post.

Seeds run so far are listed in `docs/blog/keywords.md`. Ideas for seeds not run yet: lerp, interpolation table, spline interpolation, cubic interpolation, double interpolation.

Tips for running it from an agent:
- Use Claude in Chrome. The cloud browser hits a Cloudflare check on ahrefs.com.
- Set the search box with the React value setter, fire an `input` event, click "Find keywords" and wait about 10 seconds.
- Then click the "Questions" tab and read the table rows (keyword, difficulty, volume).
- Run one seed per call. Several in a row can time out or trigger a "Verify you are human" check.
- The free tool shows volume bands (>1000, >100, <100), not exact numbers, and leaves KD blank on many low-volume rows.

Before writing, check the topic isn't already covered by a guide in `src/data/landing-pages.ts` or an existing post. Log every question found, and which ones are written, in `docs/blog/keywords.md`.

## Writing a post

- One file per post: `src/content/blog/<slug>.md`. The URL is `/blog/<slug>/`.
- Frontmatter: `title` (65 characters max), `description` (160 max), `published`, optional `updated` and `sources` (label and url). See `src/content.config.ts`.
- Open with the direct answer in the first paragraph.
- Use real worked examples, and check every number with a script before publishing. Make the "in the calculator" steps match what the calculator actually shows.
- Link to the matching calculator or guide.
- Plain, human writing: no em dashes, no filler, no stock AI words. Sentence-case headings.
- `npm run build` runs `scripts/check-content.mjs`, which fails on posts under 500 words, duplicate titles or descriptions, and any paragraph of 30+ words copied from another page.
