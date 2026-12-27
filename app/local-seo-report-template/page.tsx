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
  Section,
  SeoLandingPage,
  Stack,
  Steps,
  TextLink,
  Toc,
} from "@/components/marketing/seo-landing";
import { ProductPageStructuredData } from "@/components/marketing/structured-data";
import { pageMetadata, SIGNUP_URL } from "@/lib/seo";

/*
 * A free local SEO report template.
 *
 * /local-seo-report is about the reports GridBeacon makes; this page is
 * for people who want a blank report to fill in, with any tool. The
 * Word file is built by scripts/build-report-template.py: keep its
 * sections in the same order as this page's. The filled-in example is
 * invented and labelled so; its figures must stay consistent with each
 * other (49 points: 17 of 49 is 35%).
 */

const PATH = "/local-seo-report-template";
const FILE = "/downloads/local-seo-report-template.docx";
const IMAGES = "/marketing/google-maps-rank-tracker";
const DOWNLOAD = { label: "Download the Template", href: FILE, fileEvent: "report_template_download" };

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Free Local SEO Report Template (Word & Google Docs)",
  description:
    "Download a free local SEO report template for clients. One editable document with a scorecard, map rankings, competitors and next steps, plus a filled-in example.",
  absoluteTitle: true,
  image: {
    url: `${IMAGES}/og-google-maps-rank-tracker.jpg`,
    width: 1200,
    height: 630,
    alt: "A GridBeacon geo-grid scan showing a business's Google Maps rankings at 25 points across Dallas",
  },
});

const FAQS: [string, ReactNode][] = [
  [
    "Is the template really free?",
    <p key="a">Yes. There is no sign-up or email form. You can edit it, add your own logo and send it to clients.</p>,
  ],
  [
    "Can I open it in Google Docs?",
    <p key="a">Yes. Upload the file to Google Drive, then open it with Google Docs. The text and tables stay editable.</p>,
  ],
  [
    "What should a local SEO report include?",
    <p key="a">Include a short summary, a scorecard compared with last month, map rankings, the main competitors, the work completed and the plan for next month. Add calls, direction requests and website clicks so the client can see more than rankings.</p>,
  ],
  [
    "How long should a client report be?",
    <p key="a">Two or three pages is enough for one location. Put the headline and scorecard on the first page, because many clients read no further.</p>,
  ],
  [
    "How often should I send a local SEO report?",
    <p key="a">Monthly suits most clients. Weekly numbers move around too much to explain, and a quarter is too long to wait if something goes wrong.</p>,
  ],
  [
    "Where do I get the ranking numbers?",
    <p key="a">From any geo-grid rank tracker. GridBeacon calculates visibility, top-3 share and both averages for every scan, and a new account comes with 500 free credits. Calls, direction requests and website clicks are in your Google Business Profile&apos;s performance section.</p>,
  ],
];

export default function LocalSeoReportTemplatePage() {
  return (
    <SeoLandingPage>
      <ProductPageStructuredData name="Local SEO Report Template" path={PATH} />

      <Hero
        crumb="Local SEO Report Template"
        eyebrow="Free template"
        title="Free Local SEO Report Template for Clients"
        lede={
          <>
            A short monthly report your clients will read. It covers what
            changed, where they rank on the map, who is beating them, and what
            you will do next. Edit it in Word or Google Docs.
          </>
        }
        primary={DOWNLOAD}
        primaryNote="Word document (.docx). No sign-up or email needed."
        secondary={{ label: "See a Filled-In Example", href: "#example" }}
      />

      <Section
        id="inside"
        eyebrow="What's inside"
        title="The 8 Sections in the Template"
        intro={<p>Keep them in this order. It answers the client&apos;s questions in the order they ask them.</p>}
      >
        <ComparisonTable
          highlight={false}
          label="Sections of the local SEO report template"
          columns={["Section", "What to put in it", "Where to find it"]}
          rows={[
            ["1. The headline", "What changed, why, and what happens next, in two or three sentences", "Write it last"],
            ["2. Scorecard", "Visibility, top-3 share, average rank, calls, directions, clicks and reviews, against last month", "Rank tracker and Google Business Profile"],
            ["3. Rankings on the map", "Last month's heatmap beside this month's, with the strongest and weakest areas", "Geo-grid rank tracker"],
            ["4. Keywords", "Visibility and average rank for each tracked keyword", "Geo-grid rank tracker"],
            ["5. Competitors", "Three businesses that rank higher, and where", "Geo-grid rank tracker"],
            ["6. Work completed", "What you did and why", "Your task list"],
            ["7. Next month", "Two or three priorities, with owners and dates", "Your plan"],
            ["8. How we measured this", "Grid size, radius, centre and scan dates", "Scan settings"],
          ]}
          caption="The template has a short instruction under most headings. Delete them before you send the report."
        />
        <Toc
          items={[
            ["Filled-in example", "example"],
            ["What each number means", "metrics"],
            ["Wording for good and bad months", "wording"],
            ["How to fill it in", "how-to"],
            ["Common mistakes", "mistakes"],
            ["FAQ", "faq"],
          ]}
        />
      </Section>

      <Section
        id="example"
        tone="tint"
        eyebrow="Example"
        title="A Filled-In Local SEO Report Example"
        intro={
          <p>
            This is an invented plumbing company with invented figures. It
            shows how much detail each part needs.
          </p>
        }
      >
        <Note>
          <strong>The headline:</strong>{" "}
          Visibility for &ldquo;plumber near
          me&rdquo; rose from 35% to 47% this month. Most of the gain is on the
          north side, after we corrected the main category and added services.
          The south side is still weak, so it is next month&apos;s priority.
        </Note>
        <Stack>
          <ComparisonTable
            highlight={false}
            label="Example scorecard with invented figures"
            columns={["Measure", "Last month", "This month", "Change"]}
            rows={[
              ["Visibility (points in the top 10)", "35% (17 of 49)", "47% (23 of 49)", "Up 6 points on the grid"],
              ["Map pack share (points in the top 3)", "12% (6 of 49)", "18% (9 of 49)", "Up 3 points on the grid"],
              ["Average rank where it appears", "9.8", "8.1", "Better by 1.7"],
              ["Calls from the Google profile", "41", "52", "Up 11"],
              ["Direction requests", "18", "17", "Down 1"],
              ["Google reviews", "86 (4.7 stars)", "93 (4.7 stars)", "7 new"],
            ]}
            caption="Example data only, not a real client. A 7 × 7 grid has 49 points."
          />
        </Stack>
        <Stack>
          <Cards
            columns={3}
            items={[
              { title: "Competitors", body: "Riverside Plumbing ranks above us at 14 of the 15 southern points. It is based there and has 210 reviews." },
              { title: "Work completed", body: "Changed the main category to Plumber, added 9 services, replied to all new reviews and corrected 2 wrong listings." },
              { title: "Next month", body: "Add a page for the south side, ask recent customers there for reviews, and scan again on the same settings." },
            ]}
          />
        </Stack>
        <InlineCta>
          <TextLink href="/local-seo-report">See real scan reports made in GridBeacon</TextLink>
        </InlineCta>
      </Section>

      <Section
        id="metrics"
        eyebrow="Plain English"
        title="What Each Ranking Number Means"
        intro={<p>Clients don&apos;t know these terms. Use the explanation on the right the first time you send the report.</p>}
      >
        <ComparisonTable
          highlight={false}
          label="Local SEO report metrics explained"
          columns={["Number", "What it measures", "How to say it to a client"]}
          rows={[
            ["Visibility", "Share of grid points where the business is in the top 10", "“How much of your area can find you on Google Maps.”"],
            ["Map pack share (SoLV)", "Share of grid points where it is in the top 3", "“How often you are in the first three results.”"],
            ["Average rank (ARP)", "Average position at the points where it appears", "“Where you usually sit when you do show up.”"],
            ["Total average rank (ATRP)", "Average over every point, counting “not found” as 21", "“Your position across the whole area, including where you're missing.”"],
          ]}
          caption={<>Tools count missing points differently, so don&apos;t compare averages between two trackers. See <TextLink href="/how-gridbeacon-checks-rankings">how GridBeacon calculates each one</TextLink>.</>}
        />
      </Section>

      <Section
        id="wording"
        tone="tint"
        eyebrow="Copy and adapt"
        title="What to Write in a Good, Flat or Bad Month"
      >
        <Cards
          columns={3}
          items={[
            { title: "Rankings went up", body: "“Visibility rose from [x]% to [y]%, mostly in [area]. The likely reason is [change we made]. We'll keep watching to see if it holds, and work on [weak area] next.”" },
            { title: "Nothing moved", body: "“Visibility stayed at about [x]%. We completed [work], which can take time to show. If [keyword] hasn't moved by [date], we'll change our approach to [next idea].”" },
            { title: "Rankings went down", body: "“Visibility fell from [x]% to [y]%, mainly in [area]. We checked [profile changes, competitors, reviews] and found [finding]. This month we will [action].”" },
          ]}
        />
        <Note>
          Say &ldquo;the likely reason&rdquo; unless you can prove it. Google
          doesn&apos;t explain ranking changes, and a client will remember a
          claim that turns out to be wrong.
        </Note>
      </Section>

      <Section id="how-to" eyebrow="Fill it in" title="How to Fill In the Template">
        <Steps
          items={[
            { title: "Scan on the same settings", body: "Use the same keywords, grid size, radius and centre every month. Change one, and you can no longer compare the two maps." },
            { title: "Copy in the numbers", body: "Take rankings from your tracker, and calls, directions and clicks from the profile's performance section. Use the same date range for both." },
            { title: "Paste the two heatmaps", body: "Put them side by side at the same size. Then name the strongest and weakest areas in words the client uses." },
            { title: "Write the headline last", body: "Once the rest is done, sum it up in two or three sentences. Put next month's main priority in the last one." },
          ]}
        />
        <InlineCta>
          <TextLink href="/google-maps-rank-checker">Check a business free on a 3 × 3 grid</TextLink>
          {" · "}
          <TextLink href="/blog/geo-grid-size-and-radius">Choose a grid size and radius</TextLink>
        </InlineCta>
      </Section>

      <Section id="mistakes" tone="tint" eyebrow="Before you send it" title="Reporting Mistakes to Avoid">
        <Checklist
          variant="cross"
          items={[
            "Reporting one rank for the whole city. Position on Google Maps changes with the searcher's location.",
            "Showing only the good keywords. Clients search too, and they will notice.",
            "Listing tasks without saying what they were for.",
            "Hiding a bad month. Explain it before the client asks.",
            "Changing the grid or keywords without a note in section 8.",
          ]}
        />
      </Section>

      <Section
        id="automatic"
        eyebrow="Skip the copying"
        title="When a Template Stops Being Enough"
        intro={
          <p>
            A document works well for a few clients. With more, copying numbers
            each month takes longer than the analysis.
          </p>
        }
      >
        <Cards
          columns={2}
          items={[
            { title: "Ready-made scan reports", body: "GridBeacon turns every scan into a PDF with the heatmap, scorecard, weak zones and competitors. It costs no extra credits, on any plan.", href: "/local-seo-report", linkLabel: "See the reports" },
            { title: "Reports in your own branding", body: "The Agency plan puts your logo, colour and contact details on scan, keyword and location reports, and on links you share with clients.", href: "/white-label-rank-tracker", linkLabel: "White-label reports" },
          ]}
        />
      </Section>

      <Section id="faq" tone="tint" eyebrow="FAQ" title="Local SEO Report Template Questions">
        <Faq items={FAQS} />
      </Section>

      <CtaBand
        title="Get the Numbers for Your First Report"
        body="Scan a client's main keyword with 500 free credits, then copy the results into the template or send the PDF."
        primary={{ label: "Start Free", href: SIGNUP_URL }}
        note="No credit card required."
        secondary={{ label: "How Agencies Use GridBeacon", href: "/local-rank-tracker-for-agencies" }}
      />
    </SeoLandingPage>
  );
}
