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
  TextLink,
  Toc,
} from "@/components/marketing/seo-landing";
import { ProductPageStructuredData } from "@/components/marketing/structured-data";
import { LOCAL_VIKING_HELP_READ } from "@/lib/competitors";
import { PRICE_SOURCES, scanCredits, TRACKER_PRICES_CHECKED } from "@/lib/rank-tracker-prices";
import { pageMetadata, SIGNUP_URL } from "@/lib/seo";

/*
 * Local Falcon vs BrightLocal vs Local Viking.
 *
 * For people choosing between those three, so they get the first three
 * columns, no column is tinted and GridBeacon comes last as the fourth
 * option. Prices share lib/rank-tracker-prices.ts and its check date;
 * features were read on the vendors' own pages the same day. Local
 * Viking's grid size comes from its removed help centre and is dated.
 */

const PATH = "/local-falcon-vs-brightlocal-vs-local-viking";
const IMAGES = "/marketing/google-maps-rank-tracker";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Local Falcon vs BrightLocal vs Local Viking (2026)",
  description:
    "Local Falcon, BrightLocal or Local Viking? Compare prices for 1, 10 and 50 businesses, grid sizes, AI tracking and profile posting, and see which one fits.",
  absoluteTitle: true,
  image: {
    url: `${IMAGES}/og-google-maps-rank-tracker.jpg`,
    width: 1200,
    height: 630,
    alt: "A GridBeacon geo-grid scan showing a business's Google Maps rankings at 25 points across Dallas",
  },
});

const FEATURE_SOURCES: [name: string, url: string][] = [
  ["Falcon Agent", "https://www.localfalcon.com/features/falcon-agent"],
  ["BrightLocal Local Search Grid", "https://www.brightlocal.com/local-seo-tools/rankings/local-search-grid/"],
  ["Local Optics scheduled geogrids", "https://clientportal.localoptics.com/knowledge-base/live-geogrids-vs-scheduled-geogrids-"],
];

const SOURCES = [
  ...PRICE_SOURCES.filter(([name]) => /^(Local Falcon|BrightLocal|Local Optics)/.test(name)),
  ...FEATURE_SOURCES,
];

const FAQS: [string, ReactNode][] = [
  [
    "Which is better, Local Falcon or BrightLocal?",
    <p key="a">Local Falcon is better for grid tracking: larger grids, unlimited keywords and locations, and Apple Maps. BrightLocal is better if you also need citation tracking, organic rankings, audits and review tools. Both track visibility in AI answers.</p>,
  ],
  [
    "Is Local Falcon better than Local Viking?",
    <p key="a">For rank tracking, usually yes. Local Falcon starts at $24.99 a month with no location limit, while Local Viking starts at $39 for one listing. Local Viking makes more sense if scheduled Google Business Profile posts for many clients are the main job.</p>,
  ],
  [
    "Is Local Viking the same as Local Optics?",
    <p key="a">Yes. Local Viking&apos;s pricing and sign-up now live at Local Optics, and both names are still in use. The prices on this page are from the Local Optics pricing page.</p>,
  ],
  [
    "Which one is cheapest for an agency?",
    <p key="a">In our example of 10 businesses scanned weekly, Local Falcon costs $24.99 a month, Local Viking $59 and BrightLocal $83. At 50 businesses, Local Falcon and Local Viking both cost about $200 and BrightLocal $261. BrightLocal&apos;s price covers more than grid tracking.</p>,
  ],
  [
    "Do they offer free trials?",
    <p key="a">Local Falcon gives 100 free credits on sign-up, and BrightLocal has a 14-day trial. Neither asks for a card. Local Viking&apos;s pricing page doesn&apos;t list a free trial, but it does offer a demo.</p>,
  ],
  [
    "Can all three post to Google Business Profile?",
    <p key="a">Yes. Local Viking includes unlimited posts on every plan. BrightLocal schedules posts from its Manage plan up. Local Falcon does it through Falcon Agent, its AI assistant, which can also edit listings and reply to reviews.</p>,
  ],
];

export default function ThreeWayComparisonPage() {
  return (
    <SeoLandingPage>
      <ProductPageStructuredData name="Local Falcon vs BrightLocal vs Local Viking" path={PATH} />

      <Hero
        crumb="Local Falcon vs BrightLocal vs Local Viking"
        eyebrow="Three-way comparison"
        title="Local Falcon vs BrightLocal vs Local Viking"
        lede={
          <>
            Choose Local Falcon for grid tracking across Google Maps, Apple
            Maps and AI search. Choose BrightLocal if you also need citations,
            audits and reviews. Choose Local Viking if you mostly schedule
            Google Business Profile posts for clients. We make GridBeacon, a
            competing tool, so it appears last and is labelled as ours.
          </>
        }
        primary={{ label: "Compare Prices", href: "#prices" }}
        secondary={{ label: "See All the Features", href: "#features" }}
        checked={`Checked on each vendor's website, ${TRACKER_PRICES_CHECKED}`}
      />

      <Section
        id="prices"
        eyebrow="What you pay"
        title="Local Falcon vs BrightLocal vs Local Viking Pricing"
        intro={
          <p>
            Local Falcon charges for credits, BrightLocal for locations, and
            Local Viking for listings with a credit allowance. That is why the
            cheapest one depends on how many businesses you track.
          </p>
        }
      >
        <ComparisonTable
          highlight={false}
          label="Monthly prices of Local Falcon, BrightLocal and Local Viking, with GridBeacon for reference"
          columns={["", "Local Falcon", "BrightLocal", "Local Viking (Local Optics)", "GridBeacon (ours)"]}
          rows={[
            ["Starting price", "$24.99/mo", "$41/mo ($31 billed annually)", "$39/mo", "$9/mo"],
            ["What that includes", "7,500 credits, unlimited locations", "1 location, 5 grid keywords", "1 listing, 7,500 GeoGrid credits", "1 business, 5 keywords, 3,000 credits"],
            ["1 business, scanned weekly", "$24.99", "$41", "$39", "$9"],
            ["10 businesses, scanned weekly", "$24.99", "$83", "$59", "$19.99"],
            ["50 businesses, scanned weekly", "$199.99", "$261", "From $200", "$89.98"],
            ["Largest listed plan", "$199.99: 63,150 credits", "91–100 locations: $524 on Track", "$200: 70 listings, 32,400 credits", "$69.99: 32,000 credits"],
            ["Free start", "100 credits, no card", "14-day trial, no card", "Not listed; demo available", "500 credits, no card"],
          ]}
          caption={`US dollars, billed monthly. The weekly examples use 3 keywords on a 7 × 7 grid and budget for five scans: ${scanCredits(1, 5)}, ${scanCredits(10, 5)} and ${scanCredits(50, 5)} credits. Local Viking's largest plan covers 50 businesses only in a four-scan month. GridBeacon's 50-business figure includes a credit top-up.`}
        />
        <InlineCta>
          <TextLink href="/local-rank-tracker-pricing">See the same costs for 8 rank trackers</TextLink>
        </InlineCta>
        <Toc
          items={[
            ["Feature comparison", "features"],
            ["Local Falcon vs BrightLocal", "local-falcon-vs-brightlocal"],
            ["Local Falcon vs Local Viking", "local-falcon-vs-local-viking"],
            ["BrightLocal vs Local Viking", "brightlocal-vs-local-viking"],
            ["A cheaper fourth option", "gridbeacon"],
            ["FAQ", "faq"],
          ]}
        />
      </Section>

      <Section id="features" tone="tint" eyebrow="Side by side" title="Feature Comparison">
        <ComparisonTable
          highlight={false}
          label="Features of Local Falcon, BrightLocal and Local Viking, with GridBeacon for reference"
          columns={["", "Local Falcon", "BrightLocal", "Local Viking (Local Optics)", "GridBeacon (ours)"]}
          rows={[
            ["Largest grid", "21 × 21", "15 × 15", "13 × 13*", "21 × 21"],
            ["Keywords", "Unlimited", "5 per grid report, 30 with add-ons", "Limited by credits", "Unlimited from Starter; 5 on Solo"],
            ["Locations", "Unlimited", "Priced by location", "1 to 70 listings, by plan", "Unlimited from Starter; 1 on Solo"],
            ["Scheduled scans", "Yes", "Weekly or monthly", "Weekly, monthly or custom", "Daily to monthly, paid plans"],
            ["Apple Maps", "Yes", "Not listed", "Not listed", "No"],
            ["AI search visibility", "Yes: ChatGPT, Gemini and Google's AI answers, across a grid", "Yes: ChatGPT and Google's AI answers", "Not listed", "Yes: ChatGPT, Gemini and Google's AI answers, from one location (paid plans, US only)"],
            ["Organic keyword rankings", "Not listed", "Up to 100 keywords", "Yes, with keyword credits", "No"],
            ["Google Business Profile posts", "Yes, through Falcon Agent (limited messages on monthly Starter)", "Manage plan and up", "Unlimited, every plan", "No"],
            ["Citations", "Finds the sources AI answers cite", "Tracking on every plan; building is pay-as-you-go", "Not listed", "Citation Audit from Starter; cleanup is a separate service"],
            ["Reviews", "Analysis, and replies through Falcon Agent", "Monitoring, replies and requests on Grow", "Review management", "Analysis of up to 500 reviews"],
            ["White-label reports", "Yes", "Yes", "Pro plan ($99) and up", "Agency plan ($69.99)"],
            ["API", "Yes, on every paid plan", "Custom price", "Not listed", "No"],
          ]}
          caption={`"Not listed" means we didn't find it on the vendor pages we checked. *Local Viking's grid size is from its former help centre, read in ${LOCAL_VIKING_HELP_READ} and since taken down.`}
        />
      </Section>

      <Section
        id="local-falcon-vs-brightlocal"
        eyebrow="Specialist or suite"
        title="Local Falcon vs BrightLocal"
        intro={
          <p>
            This is a choice between a rank tracking specialist and a full
            local SEO suite.
          </p>
        }
      >
        <Cards
          columns={2}
          items={[
            { title: "Pick Local Falcon if…", body: "You track many keywords or locations, want grids above 15 × 15, or report on Apple Maps. Ten businesses cost $24.99 a month in our example, against $83 on BrightLocal." },
            { title: "Pick BrightLocal if…", body: "You want grids, organic rankings, citation tracking and profile audits in one place. Five grid keywords per location must be enough, or you pay for add-ons." },
          ]}
        />
      </Section>

      <Section
        id="local-falcon-vs-local-viking"
        tone="tint"
        eyebrow="Credits or listings"
        title="Local Falcon vs Local Viking"
        intro={
          <p>
            Both sell geo-grid scans by credit. The difference is that Local
            Viking also limits how many listings you can manage.
          </p>
        }
      >
        <Cards
          columns={2}
          items={[
            { title: "Pick Local Falcon if…", body: "Rank tracking is the main job. It has no location limit, its grids go up to 21 × 21, and it covers Apple Maps and AI search. Falcon Agent can also post to connected profiles." },
            { title: "Pick Local Viking if…", body: "You publish posts for many client profiles and want grids in the same tool. Every plan includes unlimited posts, and Pro adds white-label reports and an embeddable GeoGrid widget." },
          ]}
        />
      </Section>

      <Section
        id="brightlocal-vs-local-viking"
        eyebrow="Breadth or posting"
        title="BrightLocal vs Local Viking"
        intro={
          <p>
            Both go beyond rankings, in different directions. BrightLocal looks
            after listings and reputation; Local Viking looks after the Google
            profile itself.
          </p>
        }
      >
        <Cards
          columns={2}
          items={[
            { title: "Pick BrightLocal if…", body: "Clients ask about citations, reviews and audits as well as rankings. White-label reports come with every plan, and you can try it free for 14 days." },
            { title: "Pick Local Viking if…", body: "Posting is most of the work. At 10 businesses it costs $59 a month with posts included; BrightLocal's Manage plan, which adds posting, costs $109." },
          ]}
        />
      </Section>

      <Section
        id="gridbeacon"
        tone="tint"
        eyebrow="Our own tool"
        title="A Cheaper Fourth Option: GridBeacon"
        intro={
          <p>
            If you mainly need Google Maps rankings on a grid, GridBeacon costs
            less than all three in the examples above. It does less, too.
          </p>
        }
      >
        <Cards
          columns={2}
          items={[
            { tag: "What you get", title: "Google Maps grids for less", body: "Grids up to 21 × 21, competitor grids from every scan at no extra cost, scheduled scans and PDF reports. Paid plans also check whether AI tools name a US business. Unlimited businesses start at $19.99 a month." },
            { tag: "What you don't", title: "No Apple Maps or profile posting", body: "AI tracking covers US businesses only. There is no organic rank tracking, client portal or API either. If you need any of those, choose one of the three above." },
          ]}
        />
        <InlineCta>
          <TextLink href="/local-falcon-alternative">GridBeacon vs Local Falcon</TextLink>
          {" · "}
          <TextLink href="/brightlocal-alternative">GridBeacon vs BrightLocal</TextLink>
          {" · "}
          <TextLink href="/local-viking-alternative">GridBeacon vs Local Viking</TextLink>
          {" · "}
          <TextLink href="/google-maps-rank-checker">Free Google Maps rank checker</TextLink>
        </InlineCta>
      </Section>

      <Section id="method" eyebrow="Sources" title="How We Compared Them">
        <Checklist
          items={[
            `Prices and features come from each vendor's own website, read on ${TRACKER_PRICES_CHECKED}. We didn't use review sites.`,
            "We haven't scored the tools or run a paid test of each. This page compares what they publish.",
            "Try the free options with the same keyword, grid size and centre point before you decide.",
          ]}
        />
        <Note>
          Sources:{" "}
          {SOURCES.map(([name, url], index) => (
            <span key={url}>{index > 0 && ", "}<TextLink href={url} rel="nofollow noopener">{name}</TextLink></span>
          ))}.
        </Note>
        <RelatedComparisons current={PATH} />
      </Section>

      <Section id="faq" tone="tint" eyebrow="FAQ" title="Questions About the Three Tools">
        <Faq items={FAQS} />
      </Section>

      <CtaBand
        title="Compare the Grids on Your Own Business"
        body="Run the same keyword in Local Falcon's free credits and GridBeacon's 500, and see which one you would rather use every week."
        primary={{ label: "Start Free", href: SIGNUP_URL }}
        note="No credit card required. All product names are trademarks of their owners; GridBeacon is not affiliated with them."
        secondary={{ label: "Best Local Rank Trackers", href: "/best-local-rank-trackers" }}
      />
    </SeoLandingPage>
  );
}
