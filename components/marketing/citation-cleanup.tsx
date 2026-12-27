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
  Split,
  Steps,
  TextLink,
  Toc,
} from "@/components/marketing/seo-landing";
import { ServiceView } from "@/components/marketing/service-tracking";
import { ServiceStructuredData } from "@/components/marketing/structured-data";
import { APP_URL } from "@/lib/seo";
import { priceValue, servicePrice, type ServicePackage } from "@/lib/services";

/*
 * /services/citation-cleanup: the sales page for the cleanup package.
 *
 * Price, scope, exclusions, turnaround and terms come from the live
 * catalog and are never typed here, so the page can't promise something
 * the package doesn't include. The copy around them follows the rules
 * on /services: one person does the work by hand, no upfront payment,
 * no promised rankings, and no testimonials or result numbers.
 *
 * Competitor prices were read on their own pages on OPTIONS_CHECKED.
 */

const OPTIONS_CHECKED = "December 27, 2026";
const BRIGHTLOCAL = "https://www.brightlocal.com/citation-builder/";
const WHITESPARK = "https://whitespark.ca/listings-service/";

export const citationCleanupMetadata = (p: ServicePackage) => ({
  title: `Citation Cleanup Service: ${shortPrice(p)} One-Time`,
  description: `We fix wrong business listings and build new ones by hand for ${shortPrice(p)}. One-time price, nothing to pay upfront, and you keep every login.`,
});

/* "$79" rather than "$79.00" when the price is whole. */
const shortPrice = (p: ServicePackage) => servicePrice(p).replace(/[.,]00(?=\D*$)/, "");

export function CitationCleanupPage({ service: p }: { service: ServicePackage }) {
  const path = `/services/${p.slug}`;
  const price = shortPrice(p);
  const request = { label: "Request This Service", href: `${APP_URL}${path}`, serviceId: p.id };

  return (
    <SeoLandingPage>
      <ServiceView serviceId={p.id} />
      <ServiceStructuredData path={path} name={p.name} description={p.description} price={priceValue(p)} currency={p.currency} />

      <Hero
        crumb="Citation Cleanup Service"
        eyebrow={p.name}
        title="Citation Cleanup Service for Local Businesses"
        lede={
          <>
            Old addresses, dead phone numbers and duplicate listings send
            customers to the wrong place. We find them, correct them by hand
            and add your business to relevant directories it is missing from.
            It costs {price}, once.
          </>
        }
        primary={request}
        primaryNote="Sending a request is free. You pay by PayPal invoice after the work is done."
        secondary={{ label: "See What's Included", href: "#included" }}
      />

      <Section
        id="included"
        eyebrow={`${price}, one-time`}
        title="What's Included in the Citation Cleanup"
      >
        <Split
          media={
            <Note>
              <strong>Not included:</strong> {p.exclusions}
            </Note>
          }
        >
          <Checklist items={p.scope} />
          <p><strong>Turnaround:</strong> {p.turnaround_policy}</p>
        </Split>
        <Toc
          items={[
            ["Signs you need it", "signs"],
            ["How it works", "process"],
            ["Other ways to fix citations", "options"],
            ["Terms", "terms"],
            ["FAQ", "faq"],
          ]}
        />
      </Section>

      <Section
        id="signs"
        tone="tint"
        eyebrow="Is it for you?"
        title="Signs Your Citations Need Cleaning Up"
        intro={
          <p>
            A citation is any listing of your business name, address and phone
            number on another website. They go wrong most often after a change.
          </p>
        }
      >
        <Cards
          columns={3}
          items={[
            { title: "You moved", body: "Directories still show the old address, and some customers still drive to it." },
            { title: "Your number changed", body: "Calls go to a line you no longer answer, or to an old tracking number." },
            { title: "You rebranded", body: "Half the web uses the old name, so people can't tell if it is the same business." },
            { title: "You bought a business", body: "The previous owner's details, hours and website are still listed." },
            { title: "You have duplicates", body: "Two listings on one site split your reviews and show different details." },
            { title: "You were never listed", body: "Competitors appear on directories in your trade, and you don't." },
          ]}
        />
        <InlineCta>
          Not sure? <TextLink href="/citation-audit">Run a Citation Audit first</TextLink> to see which listings are wrong.
        </InlineCta>
      </Section>

      <Section id="process" eyebrow="How it works" title="From Request to Finished Listings">
        <Steps
          items={[
            { title: "Send a request", body: "Sign in or create a free account, then tell us about the business. Nothing is charged." },
            { title: "Agree the quote", body: "You get the scope, price and turnaround in writing. Work starts only after you accept." },
            { title: "We fix the listings", body: "One person does the work by hand. You can follow progress in your GridBeacon workspace." },
            { title: "Check, then pay", body: "You receive the log of listings and the logins. The PayPal invoice comes after that." },
          ]}
        />
        <Note><strong>What we need from you:</strong> {p.requirements}</Note>
      </Section>

      <Section
        id="options"
        tone="tint"
        eyebrow="Compare your options"
        title="Citation Cleanup Service vs Other Ways to Fix Listings"
        intro={<p>Ours is a small, fixed package. If you need hundreds of listings, a larger provider is a better fit.</p>}
      >
        <ComparisonTable
          label="Ways to clean up business citations compared"
          columns={["Option", "Price", "Best for", "Keep in mind"]}
          rows={[
            ["GridBeacon Citation Cleanup", `${price} one-time`, "One business with a manageable number of wrong listings", "Fixed number of listings; one person does the work"],
            ["Do it yourself", "Free, plus your time", "A few wrong listings and an afternoon to spare", "Each directory has its own login and checks"],
            ["BrightLocal Citation Builder", "From $3.20 per citation, or $2 in bulk", "Agencies ordering many listings", "You choose the sites; data aggregators cost from $30 each"],
            ["Whitespark Listings Service", "From $20 one-time", "Larger or more complicated cleanups", "Packages vary; later updates cost $2 per listing"],
          ]}
          caption={
            <>
              Prices from{" "}
              <TextLink href={BRIGHTLOCAL} rel="nofollow noopener">BrightLocal</TextLink> and{" "}
              <TextLink href={WHITESPARK} rel="nofollow noopener">Whitespark</TextLink>, checked{" "}
              {OPTIONS_CHECKED}.
            </>
          }
        />
      </Section>

      <Section id="terms" eyebrow="Before you request" title="Payment, Revisions and Cancellation">
        <Cards
          columns={3}
          items={[
            { title: "Payment", body: p.payment_terms },
            { title: "Revisions", body: p.revision_policy },
            { title: "Cancellation", body: p.cancellation_terms },
          ]}
        />
      </Section>

      <Section id="faq" tone="tint" eyebrow="FAQ" title="Citation Cleanup Questions">
        <Faq
          items={[
            [
              "How much does citation cleanup cost?",
              <p key="a">Our Citation Cleanup &amp; Build package costs {price}, paid once. There is no subscription. Fees charged by paid directories aren&apos;t included.</p>,
            ],
            [
              "Will cleaning up citations improve my rankings?",
              <p key="a">It might help, but nobody can promise it. Google decides rankings and uses many signals. The certain benefit is that customers stop finding the wrong address or phone number.</p>,
            ],
            [
              "Do I keep the listings if I stop using GridBeacon?",
              <p key="a">Yes. The listings are yours, and we hand over the logins. Nothing is tied to a GridBeacon plan.</p>,
            ],
            [
              "Can you remove duplicate listings?",
              <p key="a">Yes, where the directory allows it. Some sites refuse removal requests or take a long time to act on them. The log shows what happened with each listing.</p>,
            ],
            [
              "Do you need my passwords?",
              <p key="a">No. We never ask for your existing passwords. New listings use a business email you choose, and you receive those logins at the end.</p>,
            ],
            [
              "What is the difference between this and the Citation Audit?",
              <p key="a">The Citation Audit is a tool in GridBeacon that shows which listings are wrong, so you can fix them yourself. With this service, we do the fixing for you.</p>,
            ],
          ]}
        />
        <InlineCta>
          <TextLink href="/services">See all local SEO services</TextLink>
          {" · "}
          <TextLink href="/citation-audit">Citation Audit</TextLink>
        </InlineCta>
      </Section>

      <CtaBand
        title="Get Your Listings Corrected"
        body={`Tell us about the business and we'll confirm what we can fix for ${price}. You pay nothing until the work is done.`}
        primary={request}
        note="Results are not guaranteed: Google decides rankings, and directories decide what they publish."
        secondary={{ label: "All Services", href: "/services" }}
      />
    </SeoLandingPage>
  );
}
