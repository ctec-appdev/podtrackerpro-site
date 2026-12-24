# PODTrackerPRO blog calendar, January to March 2027

One post a week, on Tuesdays, for 12 weeks. Based on
[POD_SELLER_PAIN_POINTS_2026.md](./POD_SELLER_PAIN_POINTS_2026.md). "Pain" and source
numbers like [4] refer to that file.

**Goal:** bring in sellers through problems they already describe, and use Canny votes to
see which unbuilt feature they want most.

**Not checked:** search volume. Keywords below are best guesses from how sellers phrase
things. Check them in a keyword tool before writing.

## Schedule

| # | Date | Title | Pain | Target keyword | Call to action |
|---|---|---|---|---|---|
| 1 | Jan 5 | Did Your Holiday POD Sales Actually Make Money? | 1, 6 | print on demand profit | Vote: profit per listing |
| 2 | Jan 12 | Amazon Merch Royalty Tiers: 15%, 35% and the 18th | 2 | amazon merch royalty tiers | Vote: royalty group tracker |
| 3 | Jan 19 | How a $29.48 Etsy Sale Lost $3.09 | 1 | etsy offsite ads fee print on demand | Free profit sheet |
| 4 | Jan 26 | When Should You Take Down a POD Design? | 4 | when to remove merch by amazon designs | App: Listings Tracker |
| 5 | Feb 2 | How to Track POD Designs Across Every Platform | 3 | track print on demand designs | Vote: design x platform matrix |
| 6 | Feb 9 | Redbubble Fees: What Standard and Premium Sellers Pay | 1 | redbubble account fees | Free profit sheet |
| 7 | Feb 16 | Etsy Disclosure Rules for POD and AI Designs | 5 | etsy ai disclosure print on demand | App: Listings Tracker |
| 8 | Feb 23 | Should You Buy Ads to Move Up a Merch Tier? | 2 | amazon merch ads royalty tier | Vote: royalty group tracker |
| 9 | Mar 2 | What Refunds and Reprints Do to Your POD Profit | 6 | print on demand refunds | Free profit sheet |
| 10 | Mar 9 | Trademark Checks to Run Before You List a Design | 5 | trademark check for t-shirt designs | App: TM Check (paid plans) |
| 11 | Mar 16 | Test on Amazon, Then Move Winners to Your Own Shop | 3, 4 | amazon merch to shopify | Vote: design x platform matrix |
| 12 | Mar 23 | The POD Profit Guide: Price, Fees, Ads and Refunds | 1, 6 | print on demand profit margin | Free profit sheet + vote |

**Refresh post 2 on Feb 15 and Mar 15**, before the next checks on the 18th. Update the
rates, dates and anything Amazon has changed.

## Clusters

- **Profit and fees:** 1, 3, 6, 9, all linking to 12, the main guide
- **Amazon Merch:** 2 (main post), 4, 8
- **Catalog and compliance:** 5 (main post), 7, 10, 11

Link each post to its cluster's main post and one other. When 12 goes live, go back and
add links to it from 1, 3, 6 and 9.

## What each post covers

**1. Holiday profit.** Walk through one order: price, minus base cost, shipping, platform
fees, ads, refunds and reprints. End with a January checklist.
*Verify:* the Printify complaints are excerpts from the Christmas peak [15-18]. Write
"some sellers report", and don't claim a failure rate.

**2. Merch tiers.** The two thresholds, the reported 60-day window, and a monthly routine
for recording your percentage.
*Verify:* thresholds, window and check date come from sellers and blogs [3-5], so confirm
them in Amazon's own help pages. What counts as non-organic is disputed. Tell readers to use
the percentage Amazon shows them; don't explain how to calculate it.

**3. The $3.09 loss.** The real numbers: $29.48 - $24.93 Printify - $4.42 offsite ads -
$3.22 other Etsy fees = -$3.09 [1]. Then show the price that would have broken even.
*Verify:* current offsite ad rates and opt-out rules on Etsy's site. Link the thread; don't
name the seller.

**4. Taking down designs.** A keep / fix / retire test using age, sales and slots.
*Verify:* the 10-design start and the 18-month removal are blog claims only [10][11].
Confirm both or leave them out.

**5. Tracking across platforms.** Build a design-by-platform grid in a spreadsheet, with
one design ID used everywhere.
*Verify:* nothing needed for the how-to. Don't imply the app links listings of one design.

**6. Redbubble fees.** Worked examples at several earnings levels: 50% Standard, 20%
Premium, the $150 cap, the extra fee on markups above 20%, Pro exempt.
*Verify:* official [2], but re-read the page the week you publish.

**7. Etsy disclosure.** Production partners, AI use in the description, and a pre-publish
checklist.
*Verify:* official [13], but re-read the page the week you publish. Leave out the "August
2026 template ban": Etsy's page doesn't mention it.

**8. Ads to move up a tier.** A break-even sum: extra royalty per sale x expected sales,
against ad spend. Include the risk that advertised designs get locked at a deal price [4].
*Verify:* $2.44 vs $5.27 on a $19.99 shirt is one blog's figure [5]. Use Amazon's rates or
label it an example. Say plainly that it's unclear which traffic counts.

**9. Refunds and reprints.** How to log them by supplier and spread the cost over every
sale. Include checking samples and AI product photos against the real product [19][20].
*Verify:* excerpts only. Read the full threads before citing them.

**10. Trademark checks.** A step-by-step search, what a match does and doesn't mean, and
saving a record of the check.
*Verify:* search steps against the live USPTO site. Say it isn't legal advice. Don't use
the old account-closure threads as evidence of a current trend.

**11. Moving winners.** Choosing a winner, rebuilding it for your shop, and comparing
profit per sale.
*Verify:* this rests on one seller's comment [7]. Find two or three more examples, or
present it as one approach.

**12. Profit guide.** The full method, pulling together 1, 3, 6 and 9.
*Verify:* re-check every rate quoted in those posts.

## Rules for every post

- **Don't promise what isn't built.** Profit per listing, sales history, the royalty
  tracker and the platform matrix don't exist yet. Teach those with a spreadsheet and link
  to the [Canny board](https://podtrackerpro.canny.io/feature-requests).
- If a feature ships mid-quarter, swap that post's call to action.
- Date every fee or royalty figure ("as of January 2027") and link its source.

## Where posts go

Posts go in this repo (the marketing site). `app.podtrackerpro.com/blog` only redirects
here. Each post needs four things:

1. A `blog-<name>.html` page, copied from a recent post
2. A card at the top of the grid in `blog.html`
3. A line in `sitemap.xml` (`npm test` fails if 2 or 3 is missing)
4. A header image in `images/blog/`

**Publishing dates:** keep each post in its own pull request against `main` and label it
`publish-YYYY-MM-DD` once it's final. A daily job (`chore/scheduled-post-publishing`, once
merged) publishes it at 14:00 UTC on that date. Make each post's branch from `main` after
the previous post has gone live, or `blog.html` and `sitemap.xml` will conflict.

## Before January 5

- [ ] Merge the site fixes (`fix/blog-seo-and-signup`): adds the 10 posts missing from the
      sitemap and turns on the sign-up buttons
- [ ] Merge the app cleanup (`chore/remove-unused-blog`): removes the unused in-app blog and
      points `/blog` at a page that exists (it currently ends in a 404)
- [ ] cPanel: add the new `/blog/` rule to the live `.htaccess` by hand. The deploy runs
      `cp -R *`, which skips files starting with a dot
- [ ] Canny: create posts for the three features. The board is visible when logged out, but
      showed no posts on December 20
- [ ] Free profit sheet: build it by January 19 for post 3

Each post also needs a header image and a description of up to 160 characters.

## What to track

Monthly: Canny votes per feature, profit sheet copies, sign-ups from blog pages, and Search
Console impressions per post. At the end of March, use the votes to decide which feature
gets the next set of posts.
