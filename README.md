# PodTrackerPro — Marketing Site

> Public marketing site for [PodTrackerPro](https://www.podtrackerpro.com) — print-on-demand business management platform.

## Stack

Plain HTML / CSS / JS — no framework. Deployed via GitHub → Shock Hosting (cPanel).

## Local development

```bash
# Serve locally (any static server works)
npx serve .

# Or open index.html directly in a browser
```

## Deploys

Push to `main` — Shock Hosting's `.cpanel.yml` picks it up automatically.

### Scheduling a blog post

1. Open the post's pull request against `main` and wait for its checks to pass.
2. Add the label `publish-YYYY-MM-DD` (for example `publish-2027-01-12`). The label means
   "ready to go live", so add it only once the post is final.
3. Every day at 14:00 UTC, `.github/workflows/publish-scheduled.yml` merges labelled pull
   requests whose date has come, then starts the deploy.

If a due post's checks failed or it can't be merged (usually a conflict in `blog.html` or
`sitemap.xml` after an earlier post merged), it is skipped and the run fails, which emails
you. Update the branch from `main`, then run the workflow again from the Actions tab or wait
for the next day.

## Tests

Playwright runs link checks on every push:

```bash
npm ci
npx playwright install chromium
npm test
```

## Related

- [PodTrackerPro App](https://github.com/ctec-appdev/podtrackerpro) — deployed on Vercel
- [ctecwebdesign.com](https://www.ctecwebdesign.com) — main business site
