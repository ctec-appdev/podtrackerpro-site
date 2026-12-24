# POD seller pain points and listing tracker features (December 2026)

**Recommendation:** build sales and profit tracking first. Sellers are dealing with
new fee and royalty rules, and the Listings Tracker has no price, cost, fee or
royalty fields.

**Evidence limits:** four Reddit threads and one Zazzle forum thread read in full,
two official policy pages, and several blogs. This is directional, not a survey.
Section 6 comes from a separate last30days run (November 19 to December 19, 2026). It used
post excerpts, not full threads or replies, and is mostly Printify complaints from the
Christmas peak. TikTok, Instagram, Threads and YouTube returned nothing (no API credits).
Each claim is labelled:

- **Official**: on the platform's own page
- **Sellers**: said by sellers in threads
- **Reported**: blogs or vendors only; verify before building on it

## Pain points

### 1. Sellers don't know if a sale made money

- An Etsy/Printify seller charged $29.48, paid Printify $24.93, and lost about $3.09
  after $4.42 in offsite ad fees and $3.22 in other Etsy fees. They found out by
  asking Reddit. One commenter said they also learned about offsite ads from a loss.
  (Sellers) [1]
- Redbubble takes 50% of monthly earnings from Standard accounts and 20% from
  Premium, capped at $150 per payment period. Pro is exempt. Markups above 20% incur
  an extra fee. In effect since September 1, 2025. (Official) [2]

**App today:** `sales` is one hand-typed number with no history, price, cost or fees.

### 2. Amazon Merch pay now depends on a percentage sellers struggle to manage

- Since June 1, 2026, US royalties depend on the share of sales from non-organic
  traffic. A seller quoted Amazon's email announcing this. (Sellers) [3]
- Thresholds: 15% for Plus, 35% for Premium. (Sellers, Reported) [4][5]
- Sellers say Amazon checks on the 18th of each month, over the previous 60 days. One
  missed Plus by 0.2%. Another was earning about half their usual US income. (Sellers) [4]
- One seller lost money on ads they ran to move up a group, because the advertised designs
  were locked at a Prime deal price. Another had 87 best sellers locked, with no end date
  given. (Sellers) [4]
- About $2.44 (Creator) vs $5.27 (Premium) on a $19.99 shirt. (Reported) [5]

**Conflict:** blogs say only traffic from outside Amazon counts. Sellers describe
moving up using Amazon Ads. Whether social traffic is credited is unclear even to
sellers [4][6]. Let users enter the percentage Amazon shows them; don't calculate it.

### 3. Designs are spread across platforms with no single view

- Sellers are advised to stop relying on Amazon alone. (Reported) [5] One seller tests
  ideas on Amazon, then rebuilds winners for Shopify. (Sellers) [7]
- A $99 Notion template sells a design-by-platform upload matrix [8], and other
  spreadsheets sell per-design profit across platforms [9]. People charge for this.

**App today:** one row per listing, with no link between listings of the same design.

### 4. Slots are limited and dead listings waste them

- New Merch accounts reportedly start with 10 live designs and unlock more by selling.
  (Reported) [10]
- Listings with no sales in 18 months are reportedly removed. (Reported) [10][11]
- Sellers ask when to take down designs that don't sell. (Sellers, thread title and excerpt) [12]

**App today:** `dateListed` is stored, but nothing flags age or lack of sales.

### 5. Takedowns and account terminations

- Several Reddit threads describe Merch accounts closed over IP or content policy,
  some with royalties withheld. Seen as search excerpts; some are years old. (Sellers)
- Etsy requires sellers to disclose production partners, and AI use in the listing
  description. (Official) [13]
- A claimed August 11, 2026 Etsy "template ban" comes from a compliance vendor. Etsy's
  policy page, last updated June 10, 2025, doesn't mention it. Don't build on it. [13][14]

**App today:** trademark checks exist but aren't linked to listings. No removal reason,
disclosure or proof-of-originality fields.

### 6. Supplier failures turn recorded sales into losses

- One seller says Printify lost over 70 holiday shipments, and they have refunded 20+
  orders. (Sellers) [15]
- Sellers report orders sitting in production for 8-10 days or more than two weeks, with
  customers asking for refunds. (Sellers) [16][17]
- UPS Mail Innovations gets repeated complaints about tracking and stalled packages.
  Sellers mention refund requests and replacement orders. (Sellers) [18]
- Print errors also cost sales: a book seller reports covers mixed up with other books'
  pages. (Sellers) [19]
- A mug seller's AI-generated product photos changed the designs, and buyers sent mugs
  back. (Sellers) [20]

**App today:** no refund or reprint fields, so profit based only on sales and fees would
look too high. Order and shipment tracking is a different product; leave it out.

## Features, in build order

| # | Feature | Solves | Size |
|---|---|---|---|
| 1 | **CSV re-import that updates sales.** Match on platform + listing ID/ASIN, falling back to SKU, and show a preview | 1 | Small to medium; depends on real export columns (not seen yet) |
| 2 | **Profit per listing.** Price, base cost, shipping, ad spend, editable fee presets, refunds and reprints by supplier, loss warning | 1, 6 | Medium |
| 3 | **Sales history.** Dated snapshots, trends, top and bottom designs | 1, 4 | Medium |
| 4 | **Amazon royalty group tracker.** User-entered %, gap to 15%/35%, countdown to the 18th, whether ad spend to move up pays off | 2 | Small |
| 5 | **Design x platform matrix.** Shows where each design is live and where it's missing | 3 | Medium |
| 6 | **Keep / fix / retire list.** Age, no-sale flags, slots used, "Locked" status | 2, 4 | Small |
| 7 | **Compliance log.** Disclosures, source file link, last trademark check, removal reason | 5 | Small |

Hold off on auto-uploading, platform sales sync and more keyword research. Uploading and
research already have established tools, and sync depends on platform access not checked here.

## What this means in the code

- **Re-import is the blocker.** `dedupeImportedRows` in `libs/tracker-csv.js` skips rows
  whose SKU already exists, so a fresh export can't update sales. The alternative,
  "append everything", creates duplicates. It also matches on SKU alone, so the same
  SKU on a second platform is dropped.
- **Rows without a SKU are dropped.** `mapImportedRows` filters them out, so a platform
  export without a SKU column would import nothing. Get sample exports first.
- **Sales history has a home.** The `performance` key is in `TRACKER_KEYS` and the
  Mongoose model (sku, platform, metric, value, date), but no screen writes to it.
- **New listing fields need no migration.** `inventorySchema` uses `strict: false`.
  CSV mapping and export columns do need updating.
- **Avoid adding a new tracker key.** That touches the high-risk tracker route.
- Fee and royalty rates change often. Keep them in one dated, user-editable preset file.

## Check with users before building past #2

1. How do you know today whether a listing made money?
2. Which platform exports do you download, and can you send a sample?
3. Do you track your Amazon non-organic percentage? Where?
4. Would you pay $9.99/mo for profit tracking with no AI features?
5. Do you record refunds and reprints today, and by supplier? Is it still a problem outside
   the holidays?

Post features 2, 4 and 5 on the existing Canny board to compare demand.

## Sources

1. [r/Etsy: "I don't think I earned from this order"](https://www.reddit.com/r/Etsy/comments/1rq2ute/help_i_dont_think_i_earned_from_this_order/)
2. [Redbubble: Account Tiers & Fees](https://blog.redbubble.com/?p=52001)
3. [Zazzle Community: Merch royalties changing on 6/1](https://community.zazzle.com/t/check-your-emails-merch-on-demand-royalties-are-changing-on-6-1/572)
4. [r/AmazonMerch: "Another 18th is upon us"](https://www.reddit.com/r/AmazonMerch/comments/1u9ef90/another_18th_is_upon_us/)
5. [Pixels N' Profits: Is Amazon Merch worth it in 2026?](https://pixelsnprofits.com/amazon-merch-worth-it-2026/)
6. [r/MerchPrintOnDemand: Amazon Attribution for royalty tiers?](https://www.reddit.com/r/MerchPrintOnDemand/comments/1xaqovy/amazon_attribution_merch_on_demand_for_royalty/)
7. [r/printondemand: Is POD still worth starting in 2026?](https://www.reddit.com/r/printondemand/comments/1u72o8z/is_print_on_demand_still_worth_starting_in_2026/)
8. [Print on Demand OS, Notion template](https://notion4biz.gumroad.com/l/vwrved) (search summary only; link inferred from the result list)
9. [Ardent Workshop: POD Profit & Design Tracker](https://www.ardentworkshop.com/products/print-on-demand-pod-profit-and-design-tracker/) (search summary only)
10. [Merch Titans: Amazon Merch on Demand review 2026](https://merchtitans.com/blog/amazon-merch-on-demand-review) (search summary only; the summary did not tie each claim to a specific page)
11. [Enviroway: Merch royalty tiers in 2026](https://envirowayadvisory.com/en/blog/amazon-merch-on-demand-royalty-tiers-2026)
12. [r/MerchByAmazon: when to take down a design](https://www.reddit.com/r/MerchByAmazon/comments/1f9qcmt/how_long_should_i_wait_before_i_take_down_a/)
13. [Etsy Creativity Standards](https://www.etsy.com/legal/creativity/)
14. [ShieldMyShop: Etsy template ban claim](https://www.shieldmyshop.com/blog/2026-06-03-etsy-august-2026-template-ban-pod-transition-checklist)
15. [r/Printify: over 70 holiday shipments lost](https://www.reddit.com/r/Printify/comments/1yk6jpa/printify_lost_over_70_of_my_holiday_shipments_ive/) (excerpt only)
16. [r/Printify: first Christmas selling on Etsy](https://www.reddit.com/r/Printify/comments/1yn8rtp/first_christmas_selling_on_etsy_with_printify_how/) (excerpt only)
17. [r/Printify: fulfillment, shipping and support](https://www.reddit.com/r/Printify/comments/1ym9l5k/printify_continues_to_fail_on_fulfillment/) (excerpt only)
18. [r/Printify: UPS Mail Innovations](https://www.reddit.com/r/Printify/comments/1ylkomq/printifys_continued_use_of_ups_mail_innovations/) (excerpt only)
19. [r/printondemand: poor printing from District Photo](https://www.reddit.com/r/printondemand/comments/1ylqca4/poor_printing_from_district_photo_printify/) (excerpt only)
20. [r/printondemand: AI product photos changed designs](https://www.reddit.com/r/printondemand/comments/1ymg0oo/ai_product_photos_kept_changing_my_designs_and/) (excerpt only)
