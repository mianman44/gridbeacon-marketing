/*
 * The figures on /local-rank-tracker-pricing.
 *
 * Every price and credit allowance was read on each vendor's own site
 * on December 27, 2026. Re-read all of them before moving
 * TRACKER_PRICES_CHECKED forward. Prices are US dollars.
 */

export const TRACKER_PRICES_CHECKED = "December 27, 2026";

export const PRICE_SOURCES: [name: string, url: string][] = [
  ["Local Falcon pricing", "https://www.localfalcon.com/pricing"],
  ["BrightLocal pricing", "https://www.brightlocal.com/pricing/"],
  ["BrightLocal keyword limit", "https://help.brightlocal.com/hc/en-us/articles/360019009020-How-many-keywords-can-I-have-per-Local-Search-Grid-report-and-can-I-purchase-more"],
  ["BrightLocal scan schedules", "https://help.brightlocal.com/hc/en-us/articles/12674013742098-Why-can-t-I-choose-to-schedule-my-report-to-run-either-daily-weekly-or-monthly"],
  ["Whitespark Local Ranking Grids", "https://whitespark.ca/local-ranking-grids/"],
  ["Local Optics (Local Viking) pricing", "https://app.localoptics.com/pricing"],
  ["Semrush Map Rank Tracker plans", "https://www.semrush.com/knowledge-base/en/articles/18183253-map-rank-tracker"],
  ["Semrush Local plans", "https://www.semrush.com/knowledge-base/en/articles/18624160-local-toolkit-pricing-and-plans"],
  ["Localo pricing", "https://localo.com/pricing"],
  ["ProMapRanker pricing", "https://promapranker.com/pricing"],
];

/* Monthly plans of the tools that publish a credit allowance:
   [plan, price a month, credits a month]. */
export const CREDIT_PLANS: { tool: string; plans: [string, number, number][] }[] = [
  { tool: "GridBeacon", plans: [["Solo", 9, 3000], ["Starter", 19.99, 8000], ["Professional", 34.99, 15000], ["Agency", 69.99, 32000]] },
  { tool: "Local Falcon", plans: [["Starter", 24.99, 7500], ["Basic", 49.99, 15150], ["Pro", 99.99, 31250], ["Premium", 199.99, 63150]] },
  { tool: "Whitespark", plans: [["$10 plan", 10, 2000], ["$20 plan", 20, 5000], ["$50 plan", 50, 15000], ["$100 plan", 100, 32000], ["$150 plan", 150, 48000]] },
  { tool: "ProMapRanker", plans: [["Starter", 19, 8000], ["Growth", 39, 16000], ["Agency", 79, 32000]] },
  { tool: "Local Viking (Local Optics)", plans: [["Single", 39, 7500], ["Starter", 59, 8100], ["Pro", 99, 16200], ["Agency", 149, 24300], ["Enterprise", 200, 32400]] },
  { tool: "Semrush Map Rank Tracker", plans: [["Basic", 30, 4000]] },
];

export const perThousand = (price: number, credits: number) => `$${((price / credits) * 1000).toFixed(2)}`;

/* The worked example: 3 keywords on a 7 × 7 grid (49 points), weekly.
   A month is budgeted at five scans, because some months have five;
   a year is 52. Every scenario cost on the page follows from these:

     businesses   four scans   five scans   a year
     1                   588          735    7,644
     10                5,880        7,350   76,440
     50               29,400       36,750  382,200                  */
const POINTS_PER_BUSINESS = 3 * 49;
export const scanCredits = (businesses: number, scans: number) =>
  (businesses * POINTS_PER_BUSINESS * scans).toLocaleString("en-US");
