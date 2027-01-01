import type { Metadata } from "next";

import {
  ButtonLink,
  Cards,
  Checklist,
  Compare,
  CtaBand,
  Faq,
  Hero,
  InlineCta,
  Note,
  RankKey,
  Screenshot,
  ScreenshotPair,
  Section,
  SeoLandingPage,
  Split,
  Stack,
  Steps,
  TextLink,
} from "@/components/marketing/seo-landing";
import { ProductPageStructuredData } from "@/components/marketing/structured-data";
import { IndustryLinks } from "@/components/marketing/industry-page";
import { GRIDBEACON } from "@/lib/competitors";
import { pageMetadata, SIGNUP_URL } from "@/lib/seo";

/*
 * The Google Maps rank tracker landing page -- GridBeacon's first
 * commercial SEO page and the pattern for the ones after it.
 *
 * Every product image is a real GridBeacon capture (sources in
 * SCREENSHOT-SOURCES.md) with account details and customers' names
 * and addresses removed. Captures from the fictional demo businesses
 * stay captioned as example data. Claims follow the product as built:
 * credits, plan gates and schedules are checked against the backend.
 */

const PATH = "/google-maps-rank-tracker";
const IMAGES = "/marketing/google-maps-rank-tracker";
const MRI_IMAGES = "/marketing/rank-mri";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Google Maps Rank Tracker: Free Map Pack Heatmaps | GridBeacon",
  description:
    "A map rank tracker for Google Maps: see your map pack rank across your whole service area, with heatmaps, competitors and history. 500 free credits.",
  absoluteTitle: true,
  image: {
    url: `${IMAGES}/og-google-maps-rank-tracker.jpg`,
    width: 1200,
    height: 630,
    alt: "A GridBeacon geo-grid scan showing a business's Google Maps rankings at 25 points across Dallas",
  },
});

/* A 5 × 5 scan is the size the FAQ prices, so plans are compared on it. */
const SCAN_POINTS = 25;

const PLANS = [
  {
    title: "Free: $0",
    body: `${GRIDBEACON.freeCredits} one-time credits, enough for ${Number(GRIDBEACON.freeCredits) / SCAN_POINTS} scans at 5 × 5. One business and three keywords.`,
  },
  ...[GRIDBEACON.solo, ...GRIDBEACON.plans].map(([name, monthly, annual, credits]) => ({
    title: `${name}: ${monthly}/mo`,
    body: `${annual} a month billed annually. ${credits} credits a month, enough for ${Math.floor(Number(credits.replace(",", "")) / SCAN_POINTS).toLocaleString("en-US")} scans at 5 × 5.`,
  })),
];

const FAQS: [string, React.ReactNode][] = [
  [
    "What is a Google Maps rank tracker?",
    <p key="a">
      A tool that checks where a business appears in Google Maps results
      for the searches its customers use. GridBeacon checks from many
      points across a service area rather than one, so you can see the
      areas where you rank well and the areas where you don&apos;t.
    </p>,
  ],
  [
    "What is a map rank tracker?",
    <p key="a">
      Another name for a Google Maps rank tracker: a tool that measures where
      a business ranks in the map pack and on Google Maps for a keyword. A
      geo-grid map rank tracker like GridBeacon draws those ranks on a map,
      one point at a time, so you see how your position changes across the
      area you serve instead of a single number.
    </p>,
  ],
  [
    "Is a Google Places rank tracker the same thing?",
    <p key="a">
      Yes. Google Places was the old name for business listings on Google
      Maps; they became Google My Business and are now Google Business
      Profiles. A Google Places rank tracker, a{" "}
      <TextLink href="/gmb-rank-tracker">GMB rank tracker</TextLink> and a
      Google Maps rank tracker all measure the same thing: where a listing
      appears in Google Maps and local pack results.
    </p>,
  ],
  [
    "How does geo-grid rank tracking work?",
    <p key="a">
      You choose a square grid (from 3 × 3 up to 21 × 21 points) or rings
      around your business, plus a radius. GridBeacon runs your keyword as a separate
      Google Maps search from each point&apos;s coordinates, records the
      results and plots your position at every point as a color-coded
      heatmap.
    </p>,
  ],
  [
    "Can I scan in circles instead of a square?",
    <p key="a">
      Yes. Ring grids place points in circles around your business, and
      the app shows the exact point count and credit cost before you run
      the scan. Stick to one shape for a keyword so scans stay comparable.
    </p>,
  ],
  [
    "Why does my Google Maps ranking change by location?",
    <p key="a">
      Google ranks local results on relevance, prominence and distance
      from the person searching. As the searcher moves, distance changes
      and so does the set of nearby competitors, which is why a business
      can be first in one neighborhood and missing a few miles away.
    </p>,
  ],
  [
    "Can I track competitors with GridBeacon?",
    <p key="a">
      Yes. Every scan records the businesses Google Maps showed at each
      point, so you can open any competitor&apos;s grid, see how many
      points they beat you at and compare the two in the Gap view. That
      comes from the scan you already ran and uses no extra credits.
    </p>,
  ],
  [
    "Can GridBeacon show what is different where I rank poorly?",
    <p key="a">
      Yes. On paid plans,{" "}
      <TextLink href="/rank-mri">Rank MRI</TextLink>{" "}
      lets you click any point to see who outranks you and what is different, then groups
      weak areas into tasks. It shows evidence to check, not Google&apos;s
      reasons, and analyzing a scan uses no credits.
    </p>,
  ],
  [
    "Can I track multiple keywords?",
    <p key="a">
      Yes. The free plan covers one business and three keywords. Solo
      covers one business and five keywords, and Starter and above track
      unlimited businesses and keywords; every scan uses
      credits based on its grid size.
    </p>,
  ],
  [
    "How much does a scan cost?",
    <p key="a">
      One credit per grid point, and you see the cost before you run it.
      A 5 × 5 scan uses 25 credits and a 21 × 21 scan uses 441. New
      accounts start with 500 free credits for grids up to 5 × 5, and paid plans start at{" "}
      {GRIDBEACON.solo[1]} a month; see{" "}
      <TextLink href="/pricing">pricing</TextLink> for plan allowances and
      top-ups.
    </p>,
  ],
  [
    "How often should I run a Google Maps ranking scan?",
    <p key="a">
      It depends on how much is changing. During active local SEO work,
      weekly scans show whether changes are having an effect; for steady
      monitoring, every two weeks or monthly is usually enough. Paid plans
      can schedule scans so they run on their own.
    </p>,
  ],
  [
    "Can agencies use GridBeacon for clients?",
    <p key="a">
      Yes. From the Starter plan up, agencies track each client as its own business,
      send live report links that open without a login, share AI report
      PDFs, schedule repeat scans and invite team members into the same
      workspace. The Agency plan adds your logo and colors to scan,
      keyword and location reports.
    </p>,
  ],
  [
    "What is the difference between a normal rank tracker and a geo-grid tracker?",
    <p key="a">
      A normal rank tracker reports one position for a keyword, usually
      from a single location. A geo-grid tracker reports your position at
      many locations at once, so you see how rankings change across the
      area your customers search from.
    </p>,
  ],
];

export default function GoogleMapsRankTrackerPage() {
  return (
    <SeoLandingPage>
      <ProductPageStructuredData name="Google Maps Rank Tracker" path={PATH} />

      <Hero
        crumb="Google Maps Rank Tracker"
        eyebrow="Google Maps Rank Tracking"
        title="Google Maps Rank Tracker Built for Local SEO"
        lede={
          <>
            See how your Google Business Profile (once called Google Places)
            ranks across different locations, not just from one search point. GridBeacon turns
            Google Maps rankings into a visual geo-grid so you can find weak
            areas, competitors and growth opportunities.
          </>
        }
        primary={{ label: "Start Free", href: SIGNUP_URL }}
        primaryNote="No credit card required. New accounts get 500 free scan credits."
        secondary={{ label: "See How It Works", href: "#how-it-works" }}
        facts={["Grids to 21 × 21 on paid plans", "Ring grids", "0.1 to 100 mile radius", "1 credit per grid point"]}
        media={
          <Screenshot
            src={`${IMAGES}/geo-grid-scan-austin-20261031.png`}
            width={1503}
            height={1046}
            eager
            sizes="(min-width: 1240px) 700px, (min-width: 1024px) 56vw, 100vw"
            alt="GridBeacon scan for attic insulation austin showing 61 rank markers across Austin, with 100% top-three coverage and an average rank of 1.3"
            caption="A real GridBeacon scan for “attic insulation austin”: a ring grid of 61 points across a 7-mile radius, with an average rank of 1.3. Each marker shows the business's Google Maps position at that point."
          />
        }
      />

      <Section
        id="why-location-matters"
        eyebrow="Why one ranking isn't enough"
        title="Geo-Location Rank Tracking: Why Your Ranking Changes by Location"
        intro={
          <>
            <p>
              Google orders local results by relevance, prominence and
              distance from the person searching. The same search for
              “plumber near me” can put a business first on one street and
              off the first page a few miles away.
            </p>
            <p>
              Most rank checks give you one number from one place. That
              number is true for that spot and misleading everywhere else. A
              Google Maps rank tracker that works on a geo-grid checks the
              same keyword from many points across your service area, so you
              see the whole picture.
            </p>
          </>
        }
      >
        <Compare
          before={{
            label: "Traditional rank check",
            title: "One search position",
            items: [
              "A single ranking, from a single location",
              "No view of how rankings change across the area",
              "No idea which competitors win in which neighborhoods",
              "Hard to tell whether local SEO work made a difference",
            ],
          }}
          after={{
            label: "GridBeacon",
            title: "Your rankings across the whole map",
            items: [
              "Rankings from up to 441 points in one scan",
              "A geo-grid heatmap of strong and weak areas",
              "The businesses ahead of you at every point",
              "Visibility, average rank and top-3 share",
              "Saved scans to compare over time",
            ],
          }}
        />
      </Section>

      <Section
        id="geo-grid"
        tone="tint"
        eyebrow="Geo-grid rank tracking"
        title="See Your Google Maps Rankings Across an Entire Area"
      >
        <Split
          media={
            <RankKey
              title="How to read a GridBeacon heatmap"
              metrics={[
                ["Visibility", "The share of grid points where the business appears in the top 10."],
                ["Average rank", "The business's mean position across the points where it appears."],
                ["Top 3", "The share of points where it is in the map pack."],
              ]}
            />
          }
        >
          <p>
            A geo-grid scan places a grid of points over the area around your
            business and checks your ranking from every one of them. The
            result is a map you can read in seconds: green for the top 3, blue
            for 4 to 10, orange for 11 to 20 and red for 21 or lower.
          </p>
          <Checklist
            items={[
              "Pick a square grid from 3 × 3 (9 points) up to 21 × 21 (441 points), or rings around your business, with a radius from 0.1 to 100 miles.",
              "Each point is a separate Google Maps search for your keyword from that exact coordinate.",
              "Rankings are plotted as a color-coded heatmap, so strong and weak areas stand out at a glance.",
              "Remove points you don't serve, such as lakes or areas outside your service area, before you run the scan. You only pay for the points you keep.",
            ]}
          />
          <InlineCta>
            <TextLink href="/what-is-a-geo-grid">What is a geo-grid?</TextLink>
            {" · "}
            <TextLink href="/rank-tracking-by-city-and-zip-code">Track rankings by city and ZIP code</TextLink>
            {" · "}
            <TextLink href="/multi-location-rank-tracking">Multi-location rank tracker</TextLink>
            {" · "}
            <TextLink href="/gmb-rank-tracker">GMB rank tracker</TextLink>
          </InlineCta>
        </Split>
      </Section>

      <Section
        id="competitors"
        eyebrow="Competitor grid"
        title="See Who Is Outranking You"
      >
        <Split
          reverse
          media={
            <Screenshot
              src={`${IMAGES}/grid-point-inspector-20261031.webp`}
              width={1372}
              height={772}
              alt="GridBeacon heatmap with one grid point selected and the list of businesses Google Maps ranked at that point"
              caption="Select any point to see every business ranked there, in order. Names shown are samples."
            />
          }
        >
          <p>
            Every scan records the businesses ranked at every point, not just
            your own position. Competitor data comes from the scan you have
            already run, so looking at it costs no extra credits.
          </p>
          <Checklist
            items={[
              "Click any point to see the local competitors ranked there and where you sit among them.",
              "The Competitors tab lists the businesses seen across the scan, with their average rank and how many points they beat you at.",
              "Open any competitor's grid to see the areas where they dominate and the areas where they are weak.",
              "Check each competitor's rating and review count next to their rankings.",
            ]}
          />
          <InlineCta>
            <TextLink href="/local-seo-competitor-analysis">
              More about local competitor analysis
            </TextLink>
          </InlineCta>
        </Split>
      </Section>

      <Section
        id="ranking-gaps"
        tone="tint"
        eyebrow="Gap view"
        title="Find Local Ranking Gaps"
      >
        <Split
          media={
            <Screenshot
              src={`${IMAGES}/gap-view-example-20261031.webp`}
              width={1600}
              height={858}
              alt="GridBeacon Gap view comparing a business with one competitor: green markers where the business leads, red where the competitor leads, grey where they are level or cannot be compared"
              caption="The Gap view. Example data: a fictional business and competitors."
            />
          }
        >
          <p>
            Once you pick a competitor, the heatmap can switch between your
            grid, their grid and a Gap view. The Gap view compares the two
            point by point: green where your business ranks higher, red where
            the competitor does, and each marker shows how many places separate
            you.
          </p>
          <p>
            That turns a vague “they&apos;re beating us” into specific places
            on the map, such as the neighborhoods furthest from your address
            or the side of town where a competitor is based. Those are the
            areas that may deserve attention next.
          </p>
          <Checklist
            items={[
              "Find locations where a competitor ranks strongly and you don't.",
              "Spot where you already lead, so you can protect those areas.",
              "Use the same comparison after your next scan to see whether the gap closed.",
            ]}
          />
        </Split>
      </Section>

      <Section
        id="rank-mri"
        eyebrow="Rank MRI"
        title="See What's Different Where You Rank Poorly"
        intro={
          <p>
            A heatmap shows where you are weak. On paid plans, Rank MRI helps
            you work out what to look at next.
          </p>
        }
      >
        <Split
          reverse
          media={
            <Screenshot
              src={`${MRI_IMAGES}/rank-mri-issues.webp`}
              width={1600}
              height={982}
              alt="GridBeacon heatmap with the Rank MRI panel open and one weak zone highlighted on the map"
              caption="Example data: a fictional business and competitors."
            />
          }
        >
          <Checklist
            items={[
              "Click any point to see who outranks you there and what is different.",
              "Group weak areas into tasks your team can work through.",
              "Track what changes on later scans.",
              "Analyzing a scan uses no credits.",
            ]}
          />
          <Note>
            Rank MRI shows evidence to check, not Google&apos;s reasons. It
            can&apos;t tell you why a ranking changed.
          </Note>
          <InlineCta>
            <TextLink href="/rank-mri">Explore Rank MRI</TextLink>
          </InlineCta>
        </Split>
      </Section>

      <Section
        id="rank-history"
        tone="tint"
        eyebrow="Rank history"
        title="Track Ranking Changes Over Time"
      >
        <Split
          media={
            <Screenshot
              src={`${IMAGES}/rank-movement-heatmap-20260919.webp`}
              width={1600}
              height={813}
              alt="GridBeacon heatmap with trend arrows showing where rankings moved since the previous scan"
              caption="Trend arrows show where rankings moved since the previous scan. Repeat the same keyword and scan settings to keep scans comparable."
            />
          }
        >
          <p>
            One scan tells you where you stand today. A history of scans tells
            you whether things are getting better, and where.
          </p>
          <Checklist
            items={[
              "Every completed scan is saved with its grid, radius and results.",
              "Compare a scan with an earlier one and see which points moved up or down.",
              "Follow movement for each keyword over the last 7, 15, 30 and 60 days.",
              "Use the history to measure local SEO work: whether changes to a profile, website or reviews lined up with better rankings.",
            ]}
          />
        </Split>
        <Stack>
          <Screenshot
            src={`${IMAGES}/scan-history-example-20261031.webp`}
            width={1600}
            height={345}
            sizes="(min-width: 1240px) 1192px, 100vw"
            alt="GridBeacon scan history table showing best rank, coverage and Google Maps ranking movement over 7, 15, 30 and 60 days"
            caption="The scan list keeps every scan with its best rank, coverage (the top 10 share, same as Visibility) and movement against earlier scans. Example data: a fictional business."
          />
        </Stack>
      </Section>

      <Section
        id="ai-reports"
        eyebrow="Reports"
        title="Turn Ranking Data Into Actionable Insights"
        intro={
          <>
            <p>
              Every plan can download a standard PDF report of a completed scan.
            </p>
            <p>
              On paid plans, a scan can also become an AI Ranking Intelligence
              Report: a PDF that explains in plain language what the scan shows
              and what to look at first.
            </p>
          </>
        }
      >
        <Split
          media={
            <ScreenshotPair>
              <Screenshot
                src={`${IMAGES}/ai-report-summary-20260919.webp`}
                width={778}
                height={1000}
                sizes="(min-width: 1024px) 320px, (min-width: 768px) 45vw, 100vw"
                alt="Executive summary page of a GridBeacon AI Ranking Intelligence Report with visibility, average rank and top-3 coverage"
                caption="Executive summary"
              />
              <Screenshot
                src={`${IMAGES}/ai-report-geographic.webp`}
                width={837}
                height={1074}
                sizes="(min-width: 1024px) 320px, (min-width: 768px) 45vw, 100vw"
                alt="Geographic page of a GridBeacon AI report describing the strongest and weakest areas of a 21 by 21 Google Maps scan"
                caption="Geographic reading"
              />
            </ScreenshotPair>
          }
        >
          <Checklist
            items={[
              "A scan summary: visibility, average rank, top-3 coverage and how far from the business you still rank in the top 10.",
              "Ranking observations: your strongest and weakest areas, by direction and distance.",
              "Competitor insights: who is ahead of you, and where.",
              "Opportunities: prioritized next steps, each tied to evidence from the scan.",
              "A PDF you can download and share with a client or your team.",
            ]}
          />
          <Note>
            The report explains what the scan data shows; it can&apos;t
            guarantee ranking changes. Its opportunity scores are
            GridBeacon&apos;s way of prioritizing, not Google ranking factors.
            Each report uses 100 credits.
          </Note>
          <InlineCta>
            <TextLink href="/local-seo-report">See what a local SEO report includes</TextLink>
          </InlineCta>
        </Split>
      </Section>

      <Section
        id="scheduled-scans"
        tone="tint"
        eyebrow="Scheduled scans"
        title="Monitor Rankings Without Running Every Scan Manually"
        intro={
          <p>
            On paid plans, any keyword can be scanned on a schedule, so your
            ranking history builds up without anyone remembering to press the
            button.
          </p>
        }
      >
        <Cards
          items={[
            {
              title: "Pick a schedule",
              body: "Run a keyword's scan daily, weekly, every two weeks or monthly, with the same grid and radius each time.",
            },
            {
              title: "Get alerted",
              body: "Email alerts when rankings change sharply or credits run low, sent to you and any extra recipients you add.",
            },
            {
              title: "Keep the history",
              body: "Each scheduled run is saved like a manual scan, ready to compare with the ones before it.",
            },
          ]}
        />
        <Note>
          Scheduled scans are available on paid plans and use credits in the
          same way as a manual scan.
        </Note>
        <InlineCta>
          <TextLink href="/automated-google-maps-rank-tracking">
            More about automated rank tracking
          </TextLink>
        </InlineCta>
      </Section>

      <Section
        id="agencies"
        eyebrow="For agencies"
        title="Built for Local SEO Agencies"
      >
        <Split
          media={
            <Cards
              columns={2}
              items={[
                { title: "Many businesses", body: "Unlimited businesses and keywords from the Starter plan up." },
                { title: "Visual results", body: "Heatmaps clients understand without an SEO glossary." },
                { title: "Proof over time", body: "Before-and-after scans and movement by keyword." },
                { title: "Team access", body: "Invite unlimited team members with admin or member roles, from the Starter plan up." },
                { title: "Client share links", body: "Send a live report link that opens without a login, on paid plans." },
                { title: "White-label reports", body: "Your logo and colors on scan, keyword and location reports, on the Agency plan." },
              ]}
            />
          }
        >
          <p>
            Clients rarely trust a single ranking number, and they shouldn&apos;t.
            GridBeacon gives agencies a map of where each client ranks, who is
            ahead of them and how that changes month to month.
          </p>
          <Checklist
            items={[
              "Track multiple client businesses and keywords in one workspace.",
              "Prove ranking changes with saved scans and trend views.",
              "Show visual results instead of spreadsheets.",
              "Monitor each client's local competitors.",
              "Send client share links and AI report PDFs as part of your reporting.",
              "Compare a keyword across locations, or a location across keywords.",
              "Schedule repeat scans for every client.",
            ]}
          />
          <InlineCta>
            <ButtonLink href={SIGNUP_URL}>Start Tracking Client Rankings</ButtonLink>
          </InlineCta>
          <InlineCta>
            <TextLink href="/local-rank-tracker-for-agencies">
              See GridBeacon for agencies
            </TextLink>
          </InlineCta>
        </Split>
      </Section>

      <Section
        id="local-businesses"
        tone="tint"
        eyebrow="For local businesses"
        title="Understand Where Customers Can Actually Find You"
        intro={
          <p>
            If customers find you through Google Maps, your ranking in each
            neighborhood affects who they see first. GridBeacon suits any
            business that serves a local area, for example:
          </p>
        }
      >
        <Cards
          columns={4}
          items={[
            { title: "Garage door companies", body: "Check you appear across the suburbs you drive to, not just near the shop.", href: "/local-rank-tracking-for-garage-door-companies" },
            { title: "Locksmiths", body: "See how your ranking changes street by street and find where you drop out.", href: "/service-area-business-rank-tracking", linkLabel: "Explore service-area tracking" },
            { title: "HVAC companies", body: "See how far your visibility reaches during busy seasons.", href: "/local-rank-tracking-for-hvac" },
            { title: "Roofers", body: "Compare your coverage with the crews competing for the same jobs.", href: "/local-rank-tracking-for-roofers" },
            { title: "Plumbers", body: "Spot the neighborhoods where “plumber near me” sends people elsewhere.", href: "/local-rank-tracking-for-plumbers" },
            { title: "Dentists", body: "Understand which parts of town see your practice first.", href: "/local-rank-tracking-for-dentists" },
            { title: "Law firms", body: "Check visibility for practice-area searches across the city.", href: "/local-rank-tracking-for-lawyers" },
            { title: "Other local services", body: "Cleaners, electricians, movers and more: anyone customers search for nearby.", href: "/local-rank-tracking-by-industry", linkLabel: "Browse all industries" },
          ]}
        />
      </Section>

      <Section
        id="how-it-works"
        eyebrow="How it works"
        title="Track Google Maps Rankings in Four Steps"
      >
        <Steps
          items={[
            {
              title: "Add your business",
              body: "Find it on Google Maps by name and GridBeacon brings in its location and profile details. No storefront? Center scans on the area you serve.",
            },
            {
              title: "Add the keywords you want to track",
              body: "Use the searches customers actually type, such as “emergency plumber” or “garage door repair”.",
            },
            {
              title: "Choose your grid and scan area",
              body: "Pick a square or ring grid and a radius, remove points you don't serve, and see the exact credit cost before you run it.",
            },
            {
              title: "View rankings across the map",
              body: "Open the heatmap, click into any point, compare competitors and keep the scan in your history.",
            },
          ]}
        />
        <InlineCta>
          <TextLink href="/how-it-works">Read the full walkthrough</TextLink>
          {" · "}
          <TextLink href="/google-maps-rank-checker">Try the free rank checker</TextLink>
          {" · "}
          <TextLink href="/blog/how-to-read-google-maps-ranking-heatmap">How to read a Google Maps ranking heatmap</TextLink>
        </InlineCta>
      </Section>

      <Section
        id="features"
        tone="tint"
        eyebrow="What's included"
        title="More Ways to Track and Improve Local Rankings"
        intro={
          <p>
            Scanning, competitor grids, the Gap view, history and standard
            reports work on every plan. Features marked “Paid plans” come with
            every paid plan, from Solo up. Those marked “Starter and up” need
            a Starter, Professional or Agency subscription.
          </p>
        }
      >
        <Cards
          items={[
            { title: "Custom scan areas", body: "Exclude grid points outside the area you want to measure and check the credit cost before scanning." },
            { title: "PDF reports and CSV exports", body: "Download standard scan reports as PDFs and export grid points and rank history to CSV." },
            { title: "Keyword and Location Reports", body: "Compare a keyword across locations, or a location across keywords." },
            { title: "Multiple businesses and keywords", tag: "Starter and up", body: "Add unlimited business profiles and tracked keywords, and queue several keywords at once, with scans drawing from one workspace credit pool." },
            { title: "Keyword Explorer", tag: "Starter and up", body: "Find the local search terms people use, with search volume. 100 credits per search." },
            { title: "Citation Audit", tag: "Starter and up", body: "Check US business listings across 60+ directories for inconsistent details, possible duplicates and listing opportunities. 300 credits per audit." },
            { title: "AI Action Plan", tag: "Paid plans", body: "Turn your business's local SEO findings into prioritized actions you can review and work through. 100 credits per plan." },
            { title: "GBP Activity monitoring", tag: "Paid plans", body: "Keep a timeline of detected changes to your public Google profile, including reviews and photos. 300 credits per 30 days." },
            { title: "Review Intelligence", tag: "Paid plans", body: "Analyze up to 500 public Google reviews for a business. 10–50 credits per analysis." },
          ]}
        />
        <InlineCta>
          <TextLink href="/features">Explore all features</TextLink>
          {" · "}
          <TextLink href="/citation-audit">Explore Citation Audit</TextLink>
          {" · "}
          <TextLink href="/best-local-rank-trackers">Best local rank trackers compared</TextLink>
          {" · "}
          <TextLink href="/local-falcon-alternative">GridBeacon vs Local Falcon</TextLink>
        </InlineCta>
        <IndustryLinks lead="Google Maps rank tracking for:" />
      </Section>

      <Section
        id="trust"
        eyebrow="Straight answers"
        title="What You Can Count On"
      >
        <Cards
          items={[
            { title: "Try it on your own business", body: "Run a free 9-point check with just your email, then judge the results yourself.", href: "/google-maps-rank-checker", linkLabel: "Run the free rank checker" },
            { title: "Watch the product work", body: "Short video tutorials walk through scans, heatmaps and reports step by step.", href: "/tutorials", linkLabel: "Watch the tutorials" },
            { title: "Real Google Maps results", body: "Each point is a Google Maps search for your keyword from that coordinate." },
            { title: "Real screenshots", body: "Every product image on this page is a capture of GridBeacon. Anything using fictional example data says so." },
            { title: "Secure payments", body: "Billing runs through Paddle, so GridBeacon never stores your card number.", href: "/security", linkLabel: "Security" },
            { title: "A person answers", body: "Questions go to our support team.", href: "/contact", linkLabel: "Contact us" },
          ]}
        />
      </Section>

      <Section
        id="pricing"
        tone="tint"
        eyebrow="Pricing"
        title="Google Maps Rank Tracker Pricing"
        intro={
          <p>
            Every plan uses the same credits: one credit per grid point, with
            the cost shown before each scan. No credit card is needed to start.
          </p>
        }
      >
        <Cards columns={4} items={PLANS} />
        <Note>
          Paid plans add scheduled scans, Rank MRI and AI reports, and
          Starter and above add unlimited businesses, keywords and team members. The Agency plan adds
          white-label reports. Credit top-ups: {GRIDBEACON.topUps}.
        </Note>
        <InlineCta>
          <TextLink href="/pricing">Compare plans</TextLink>
        </InlineCta>
      </Section>

      <Section
        id="faq"
        eyebrow="FAQ"
        title="Google Maps Rank Tracking Questions"
      >
        <Faq items={FAQS} />
      </Section>

      <CtaBand
        title="See Where Your Business Really Ranks on Google Maps"
        body="Track rankings across a geo-grid, compare competitors and monitor your local visibility with GridBeacon."
        primary={{ label: "Start Free", href: SIGNUP_URL }}
        note="No credit card required."
        secondary={{ label: "View Pricing", href: "/pricing" }}
      />
    </SeoLandingPage>
  );
}
