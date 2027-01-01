import type { Metadata } from "next";
import type { ReactNode } from "react";

import {
  Cards,
  Checklist,
  ComparisonTable,
  CtaBand,
  Faq,
  Hero,
  InlineCta,
  Note,
  RelatedComparisons,
  Section,
  SeoLandingPage,
  Steps,
  TextLink,
  Toc,
} from "@/components/marketing/seo-landing";
import { ProductPageStructuredData } from "@/components/marketing/structured-data";
import { PROMAPRANKER_CREDIT_NOTE } from "@/lib/competitors";
import {
  CREDIT_PLANS,
  perThousand,
  PRICE_SOURCES,
  scanCredits,
  TRACKER_PRICES_CHECKED,
} from "@/lib/rank-tracker-prices";
import { pageMetadata, SIGNUP_URL } from "@/lib/seo";

/*
 * What local rank trackers cost at real usage.
 *
 * /best-local-rank-trackers answers "which tool"; this page answers
 * "how much": entry prices, the bill for 1, 10 and 50 businesses, and
 * the cost per 1,000 grid points. /pricing stays the page for
 * GridBeacon's own plans. The scenario arithmetic is set out in
 * lib/rank-tracker-prices.ts; where a vendor's limits leave a cost
 * open, the cell says so instead of guessing.
 */

const PATH = "/local-rank-tracker-pricing";
const IMAGES = "/marketing/google-maps-rank-tracker";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Local Rank Tracker Pricing: 8 Tools Compared (2026)",
  description:
    "What local rank trackers cost for 1, 10 and 50 businesses. Prices, credits and extra fees for Local Falcon, BrightLocal, Whitespark, Semrush and more.",
  absoluteTitle: true,
  image: {
    url: `${IMAGES}/og-google-maps-rank-tracker.jpg`,
    width: 1200,
    height: 630,
    alt: "A GridBeacon geo-grid scan showing a business's Google Maps rankings at 25 points across Dallas",
  },
});

/* A price with the plan or condition behind it on its own line. */
function Price({ children, plan }: { children: ReactNode; plan: ReactNode }) {
  return <><strong>{children}</strong><br />{plan}</>;
}

const FAQS: [string, ReactNode][] = [
  [
    "How much does a local rank tracker cost?",
    <p key="a">Entry plans run from $9 to $41 a month. GridBeacon starts at $9 for one business, Whitespark at $10, ProMapRanker at $19, Local Falcon at $24.99, Semrush Map Rank Tracker at $30, Local Viking and Localo at $39, and BrightLocal at $41, or $31 a month billed annually.</p>,
  ],
  [
    "What is the cheapest local rank tracker?",
    <p key="a">For one business scanned weekly, GridBeacon Solo costs $9 a month and Whitespark&apos;s smallest plan $10. For 10 businesses in our example, GridBeacon costs $19.99 and Local Falcon $24.99. We make GridBeacon, so check the figures against each vendor&apos;s pricing page before you buy.</p>,
  ],
  [
    "How much does Local Falcon cost?",
    <p key="a">Local Falcon costs $24.99, $49.99, $99.99 or $199.99 a month, for 7,500 to 63,150 credits. One credit is one grid point. Annual billing costs the same per month but includes more credits, from 90,000 to 778,000 a year. Extra credits cost $0.05 each and don&apos;t expire.</p>,
  ],
  [
    "How much does BrightLocal cost?",
    <p key="a">For one location, BrightLocal costs $41 a month for Track, $54 for Manage and $65 for Grow. Billed annually, that is $31, $40 and $49 a month. The price rises with the number of locations: Track is $83 a month for 6 to 10 locations and $261 for 41 to 50.</p>,
  ],
  [
    "How much does Local Viking cost?",
    <p key="a">Local Viking, now called Local Optics, costs $39 a month for 1 listing, $59 for 10, $99 for 20, $149 for 40 and $200 for 70. Each plan includes a monthly allowance of GeoGrid credits, from 7,500 to 32,400.</p>,
  ],
  [
    "Is a paid local rank tracker worth it?",
    <p key="a">It is worth paying for if you will act on the results: checking whether profile changes worked, finding the areas where you lose to competitors, or reporting to clients. For a single check, use a free tool or free credits first.</p>,
  ],
];

export default function LocalRankTrackerPricingPage() {
  return (
    <SeoLandingPage>
      <ProductPageStructuredData name="Local Rank Tracker Pricing" path={PATH} />

      <Hero
        crumb="Local Rank Tracker Pricing"
        eyebrow="Pricing comparison"
        title="Local Rank Tracker Pricing: What 8 Tools Really Cost"
        lede={
          <>
            Local rank trackers start at $9 to $41 a month, but the entry price
            tells you little. For 50 businesses scanned weekly, the bill runs
            from under $100 to $685 a month. Below are the prices for 1, 10 and
            50 businesses, and the limits that change them. We make GridBeacon,
            so it is listed first.
          </>
        }
        primary={{ label: "See the Real Costs", href: "#real-cost" }}
        secondary={{ label: "Try GridBeacon Free", href: SIGNUP_URL }}
        checked={`Prices checked on each vendor's website, ${TRACKER_PRICES_CHECKED}`}
      />

      <Section id="prices" eyebrow="Entry prices" title="Local Rank Tracker Prices at a Glance">
        <ComparisonTable
          label="Starting prices of eight local rank trackers"
          columns={["Tool", "Starting price", "What that buys", "Price rises with", "Free option"]}
          rows={[
            ["GridBeacon", "$9/mo", "1 business, 5 keywords, 3,000 credits", "Grid points scanned", "500 credits, no card"],
            ["Whitespark Local Ranking Grids", "$10/mo", "2,000 credits", "Grid points scanned", "200 credits, no card"],
            ["ProMapRanker", "$19/mo", "5 businesses, 8,000 credits", "Credits and saved businesses", "18 credits, one 3 × 3 scan"],
            ["Local Falcon", "$24.99/mo", "Unlimited locations, 7,500 credits", "Grid points scanned", "100 credits, no card"],
            ["Semrush Map Rank Tracker", "$30/mo", "1 campaign, 4,000 credits", "Campaigns and credits", "1 campaign, 50 credits"],
            ["Local Viking (Local Optics)", "$39/mo", "1 listing, 7,500 GeoGrid credits", "Listings", "Not listed"],
            ["Localo", "$39/mo plus tax", "1 business profile", "Business profiles", "14-day trial"],
            ["BrightLocal", "$41/mo ($31 billed annually)", "1 location, 5 grid keywords, full Track plan", "Locations", "Free trial, no card"],
          ]}
          caption="US dollars, before tax. A credit is normally one search at one grid point, so a 7 × 7 scan of one keyword uses 49."
        />
        <Toc
          items={[
            ["Cost for 1, 10 and 50 businesses", "real-cost"],
            ["Annual billing", "annual"],
            ["Cost per 1,000 credits", "cost-per-credit"],
            ["Extra costs to check", "extra-costs"],
            ["Which one to pay for", "worth-it"],
            ["Work out your own cost", "estimate"],
            ["How we checked", "method"],
            ["FAQ", "faq"],
          ]}
        />
      </Section>

      <Section
        id="real-cost"
        tone="tint"
        eyebrow="Real monthly cost"
        title="What You Pay for 1, 10 and 50 Businesses"
        intro={
          <p>
            Each business tracks 3 keywords on a 7 × 7 grid, scanned weekly and
            billed monthly. We budgeted for a month with five scans, so nothing
            runs out: {scanCredits(1, 5)}, {scanCredits(10, 5)} and{" "}
            {scanCredits(50, 5)} credits.
          </p>
        }
      >
        <ComparisonTable
          label="Monthly cost of local rank trackers for 1, 10 and 50 businesses"
          columns={["Tool", "1 business", "10 businesses", "50 businesses"]}
          rows={[
            ["GridBeacon", <Price key="1" plan="Solo">$9</Price>, <Price key="10" plan="Starter">$19.99</Price>, <Price key="50" plan="Agency plus a 5,000-credit top-up. $69.99 in a four-scan month">$89.98</Price>],
            ["Whitespark Local Ranking Grids", <Price key="1" plan="2,000 credits">$10</Price>, <Price key="10" plan="15,000 credits">$50</Price>, <Price key="50" plan="48,000 credits. The $100 plan covers a four-scan month">$150</Price>],
            ["ProMapRanker*", <Price key="1" plan="Starter">$19</Price>, <Price key="10" plan="Growth">$39</Price>, <Price key="50" plan="Agency has 32,000 credits: enough for a four-scan month only if a point costs 1 credit. Top-up price not listed">From $79</Price>],
            ["Local Falcon", <Price key="1" plan="Starter">$24.99</Price>, <Price key="10" plan="Starter">$24.99</Price>, <Price key="50" plan="Premium. Pro at $99.99 covers a four-scan month">$199.99</Price>],
            ["Semrush Map Rank Tracker", <Price key="1" plan="Basic">$30</Price>, <Price key="10" plan="Basic, 9 extra campaigns, 4,000 extra credits">$140</Price>, <Price key="50" plan="Basic, 49 extra campaigns, 33,000 extra credits">$685</Price>],
            ["Local Viking (Local Optics)", <Price key="1" plan="Single">$39</Price>, <Price key="10" plan="Starter">$59</Price>, <Price key="50" plan="Enterprise has 32,400 credits: enough for a four-scan month">From $200</Price>],
            ["Localo", <Price key="1" plan="Single Business, plus tax">$39</Price>, <Price key="10" plan="Pro 10, plus tax. Grid limits not listed">$69</Price>, <Price key="50" plan="Enterprise">Custom quote</Price>],
            ["BrightLocal", <Price key="1" plan="Track">$41</Price>, <Price key="10" plan="Track, 6–10 locations">$83</Price>, <Price key="50" plan="Track, 41–50 locations">$261</Price>],
          ]}
          caption={<>Cheapest published plan that covers the workload. *{PROMAPRANKER_CREDIT_NOTE} Local Viking is counted at one credit per grid point, as its former help centre described.</>}
        />
        <Note>
          These tools don&apos;t all sell the same thing. BrightLocal&apos;s
          price also covers citation tracking, audits and organic rankings.
          Local Viking adds Google Business Profile posting, and Localo adds
          guided optimization. GridBeacon tracks Google Maps only.
        </Note>
      </Section>

      <Section
        id="annual"
        eyebrow="Annual billing"
        title="The Same Workload, Billed Annually"
        intro={
          <p>
            Weekly scans add up to 52 a year. Paying yearly can lower the bill
            twice: the rate drops, and a yearly credit allowance absorbs the
            five-scan months.
          </p>
        }
      >
        <ComparisonTable
          label="Cost per month with annual billing"
          columns={["Tool", "1 business", "10 businesses", "50 businesses", "What changes"]}
          rows={[
            ["GridBeacon", "$7.17", "$15.99", "$55.99", "About 20% lower price; the year's credits arrive upfront"],
            ["Local Falcon", "$24.99", "$24.99", "$99.99", "Same price, more credits: 383,000 a year on Pro"],
            ["BrightLocal", "$31", "$62", "$196", "25% lower price"],
            ["Localo", "$32.42", "$58.25", "Custom quote", "Two months free"],
          ]}
          caption={`Price per month, paid as one yearly bill. The 50-business example needs ${scanCredits(50, 52)} credits a year. We found no annual price on the Whitespark, ProMapRanker, Local Viking or Semrush pages we checked.`}
        />
      </Section>

      <Section
        id="cost-per-credit"
        tone="tint"
        eyebrow="Unit price"
        title="Cost per 1,000 Credits, Plan by Plan"
        intro={
          <p>
            For tools that sell credits, this is the fairest way to compare.
            It shows what 1,000 grid points cost if you use the full allowance.
          </p>
        }
      >
        <ComparisonTable
          label="Price per 1,000 credits on each plan"
          columns={["Tool and plan", "Per 1,000 credits", "Monthly price", "Credits a month"]}
          rows={CREDIT_PLANS.flatMap(({ tool, plans }) =>
            plans.map(([plan, price, credits]): [string, ...ReactNode[]] => [
              `${tool}: ${plan}`,
              `${perThousand(price, credits)}${tool === "ProMapRanker" ? "*" : ""}`,
              `$${price}`,
              credits.toLocaleString("en-US"),
            ]),
          )}
          caption="Monthly billing. *Double this if each grid point uses 2 credits, as ProMapRanker's FAQ says. Local Viking's price also covers profile management. BrightLocal and Localo don't sell grid scans by credit."
        />
      </Section>

      <Section id="extra-costs" eyebrow="Before you buy" title="Extra Costs and Limits to Check">
        <Cards
          columns={3}
          items={[
            { title: "Credits that expire", body: "Local Falcon's monthly credits and Whitespark's credits expire at the end of each billing period. GridBeacon's plan credits also reset each month, but top-up credits stay. ProMapRanker's roll over while you subscribe." },
            { title: "The price of running out", body: "1,000 extra credits cost $50 on Local Falcon and $5 on Semrush Map Rank Tracker. GridBeacon sells packs: 1,000 for $4.99 on Free, and 2,000 for $9.99, 5,000 for $19.99 or 10,000 for $34.99 on paid plans." },
            { title: "Limits on keywords", body: "BrightLocal's grid covers 5 keywords per report, or up to 30 with add-ons. GridBeacon Solo stops at 5 keywords; its larger plans have no keyword limit." },
            { title: "Limits on businesses", body: "ProMapRanker allows 5 saved businesses on Starter and 30 on Growth. Local Viking's largest listed plan stops at 70 listings, and Localo's at 10 profiles." },
            { title: "How often you can scan", body: "BrightLocal runs scheduled grid reports weekly or monthly, not daily. On credit-based tools, moving from weekly to daily scans multiplies your usage by seven." },
            { title: "Features on higher plans", body: "White-label reports need the $69.99 Agency plan on GridBeacon and the $99 Pro plan on Local Viking. BrightLocal includes them on every plan, and ProMapRanker from $19." },
          ]}
        />
      </Section>

      <Section
        id="worth-it"
        tone="tint"
        eyebrow="Which to choose"
        title="Which Local Rank Tracker Is Worth Paying For?"
        intro={<p>The cheapest tool is a poor deal if it leaves out something you need.</p>}
      >
        <Cards
          columns={2}
          items={[
            { tag: "One business", title: "GridBeacon Solo or Whitespark", body: "Both cost about $10 a month for weekly Google Maps scans. Whitespark is worth a look if you want grids and little else. GridBeacon Solo gives you 1,000 more credits.", href: "/whitespark-alternative", linkLabel: "Compare with Whitespark" },
            { tag: "Agency, Google Maps only", title: "GridBeacon", body: "It had the lowest confirmed cost in all three examples, with unlimited businesses from the $19.99 Starter plan. There is no API or client portal.", href: "/local-rank-tracker-for-agencies", linkLabel: "GridBeacon for agencies" },
            { tag: "Apple Maps or an API", title: "Local Falcon", body: "It costs more per credit, but it also tracks Apple Maps and has an API, which GridBeacon doesn't. Both track ChatGPT, Gemini and Google's AI answers; Local Falcon does it across a grid, GridBeacon from one location and for US businesses only.", href: "/local-falcon-alternative", linkLabel: "Compare with Local Falcon" },
            { tag: "Citations and reviews too", title: "BrightLocal", body: "If you would otherwise buy citation tracking, audits and review tools separately, a per-location suite can cost less overall.", href: "/brightlocal-alternative", linkLabel: "Compare with BrightLocal" },
          ]}
        />
        <InlineCta>
          <TextLink href="/best-local-rank-trackers">See the full feature comparison of all 8 tools</TextLink>
        </InlineCta>
      </Section>

      <Section id="estimate" eyebrow="Your own number" title="How to Work Out Your Monthly Cost">
        <Steps
          items={[
            { title: "Count your grid points", body: "A 5 × 5 grid has 25 points, 7 × 7 has 49 and 13 × 13 has 169. Pick the size that covers your customers, not the largest one offered." },
            { title: "Multiply it out", body: "Businesses × keywords × grid points × scans a month. Ten businesses with 3 keywords on a 7 × 7 grid, scanned five times, need 7,350 credits." },
            { title: "Compare at that number", body: "Find the cheapest plan that covers it, then check the keyword and business limits. Add the cost of extra credits if you are close to the edge." },
          ]}
        />
        <InlineCta>
          <TextLink href="/blog/geo-grid-size-and-radius">How to choose a grid size and radius</TextLink>
          {" · "}
          <TextLink href="/pricing">GridBeacon plans and credits</TextLink>
          {" · "}
          <TextLink href="/google-maps-rank-checker">Free Google Maps rank checker</TextLink>
        </InlineCta>
      </Section>

      <Section id="method" tone="tint" eyebrow="Sources" title="How We Checked These Prices">
        <Checklist
          items={[
            `We read every price on the vendor's own website on ${TRACKER_PRICES_CHECKED}. Discounts, taxes and enterprise deals are left out.`,
            "We make GridBeacon. The workload is a common agency setup, and the arithmetic is shown so you can repeat it with your own numbers.",
            "Semrush also sells map tracking inside Semrush Local, at $30 or $60 a month per location with 375 or 1,225 credits. We used the separate Map Rank Tracker plan because it is cheaper for this workload.",
            "Local Dominator is left out. We couldn't open its pricing page from our location, and other sites disagree on its prices.",
          ]}
        />
        <Note>
          Sources:{" "}
          {PRICE_SOURCES.map(([name, url], index) => (
            <span key={url}>{index > 0 && ", "}<TextLink href={url} rel="nofollow noopener">{name}</TextLink></span>
          ))}.
        </Note>
        <RelatedComparisons current={PATH} />
      </Section>

      <Section id="faq" eyebrow="FAQ" title="Local Rank Tracker Pricing Questions">
        <Faq items={FAQS} />
      </Section>

      <CtaBand
        title="Test It Before You Pay Anything"
        body="Scan your own business with 500 free credits, enough for twenty 5 × 5 scans, and see who ranks above you at every point."
        primary={{ label: "Start Free", href: SIGNUP_URL }}
        note="No credit card required. All product names are trademarks of their owners; GridBeacon is not affiliated with them."
        secondary={{ label: "View GridBeacon Pricing", href: "/pricing" }}
      />
    </SeoLandingPage>
  );
}
