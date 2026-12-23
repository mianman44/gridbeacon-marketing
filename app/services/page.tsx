import Link from "next/link";
import { notFound } from "next/navigation";

import { ServiceRequestLink, ServiceView } from "@/components/marketing/service-tracking";
import {
  Checklist,
  CtaBand,
  Faq,
  Section,
  SeoLandingPage,
  Steps,
  TextLink,
} from "@/components/marketing/seo-landing";
import { ServiceCatalogStructuredData } from "@/components/marketing/structured-data";
import { APP_URL, pageMetadata } from "@/lib/seo";
import { getServiceCatalog, servicePrice, servicesEnabled, type ServicePackage } from "@/lib/services";

import s from "./hub.module.css";

/*
 * /services: the hub for GridBeacon's done-for-you local SEO services.
 *
 * Names, descriptions, prices, scope, turnaround and terms all come
 * from the live catalog (lib/services.ts); nothing about a package is
 * written here. The page's own copy states only the rules that hold
 * for every package:
 * - one person (the owner) does every service: no staff, no
 *   outsourcing, and no testimonials, logos or result numbers;
 * - a request goes through the app and charges nothing;
 * - payment is a PayPal invoice after the work is complete.
 * The "which service fits" guide maps needs to catalog slugs and shows
 * a row only when that slug is in the catalog. The per-service pages
 * (app/services/[slug]) still use services.module.css.
 */

// The catalog is read from the API per request; a build-time prerender would freeze it.
export const dynamic = "force-dynamic";

const PATH = "/services";

export const metadata = pageMetadata({
  path: PATH,
  title: "Local SEO Services",
  description:
    "Fixed-price local SEO services: Google Business Profile optimization, citation cleanup, review growth and audits. Clear scope, no upfront payment, PayPal invoice after the work is done.",
});

/* Every catalog description ends with the same results disclaimer.
   The cards leave it out and the page says it once instead. */
const DISCLAIMER = /\s*(Google decides rankings;[^.]*\.|Results are not guaranteed\.)/g;
const summary = (p: ServicePackage) => p.description.replace(DISCLAIMER, "").trim() || p.description;
const firstSentence = (text: string) => text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text;

/* A term that is the same on every package can be quoted once. */
function shared(items: ServicePackage[], key: "payment_terms" | "cancellation_terms") {
  return new Set(items.map((p) => p[key])).size === 1 ? items[0][key] : null;
}

/* "79.00" for the OfferCatalog, in the currency's own minor units. */
function priceValue(p: ServicePackage) {
  const digits =
    new Intl.NumberFormat("en", { style: "currency", currency: p.currency }).resolvedOptions().maximumFractionDigits ?? 2;
  return (p.price_minor / 10 ** digits).toFixed(digits);
}

const NEEDS: [slug: string, need: string][] = [
  ["quick-fix-list", "I only want to know the three things to fix first."],
  ["local-visibility-audit", "I want a full picture of my profile and map rankings before I spend more."],
  ["gbp-optimization", "My Google Business Profile looks thin, dated or in the wrong categories."],
  ["citation-cleanup", "Directories show an old address, phone number or business name."],
  ["review-growth-kit", "Competitors have more reviews, and I'm not sure how to ask for them."],
  ["local-growth-sprint", "I want the whole job handled over one month, with a before/after report."],
];

const PRINCIPLES = [
  "A written scope, turnaround and price you agree before any work starts",
  "Work done by hand, not by a template generator or an outsourced marketplace",
  "Progress and finished files in your GridBeacon workspace",
  "Map rankings checked with your own GridBeacon scans where the service uses them",
];

const NEVER = [
  "Buy, incentivise or gate reviews",
  "Keyword-stuff your business name",
  "Ask for your passwords: profile access is a Manager invite you control",
  "Promise rankings: Google decides them, we improve what you control",
];

/* "$79" rather than "$79.00" when the price is whole. */
const price = (p: ServicePackage) => servicePrice(p).replace(/[.,]00(?=\D*$)/, "");

function PackageCard({ p }: { p: ServicePackage }) {
  const extra = p.scope.length - 4;
  return (
    <article className={s.card} aria-labelledby={`pkg-${p.slug}`}>
      <h3 id={`pkg-${p.slug}`} className={s.cardTitle}>
        <Link href={`/services/${p.slug}`}>{p.name}</Link>
      </h3>
      <p className={s.cardSummary}>{summary(p)}</p>
      <p className={s.priceRow}>
        <strong className={s.price}>{price(p)}</strong>
        <span className={s.priceNote}>one-time</span>
      </p>
      <dl className={s.meta}>
        <div>
          <dt>Turnaround</dt>
          <dd>{firstSentence(p.turnaround_policy)}</dd>
        </div>
        <div>
          <dt>Revisions</dt>
          <dd>{p.revision_policy}</dd>
        </div>
      </dl>
      <div>
        <ul className={s.scope}>
          {p.scope.slice(0, 4).map((item, i) => <li key={i}>{item}</li>)}
        </ul>
        {extra > 0 && <p className={s.more}>+ {extra} more in the full scope</p>}
      </div>
      <div className={s.cardActions}>
        <ServiceRequestLink className={s.requestButton} href={`${APP_URL}/services/${p.slug}`} serviceId={p.id} />
        <Link className={s.detailLink} href={`/services/${p.slug}`}>
          Full scope and terms<span className="sr-only"> for {p.name}</span>
        </Link>
      </div>
    </article>
  );
}

/* The hero's right-hand side: how a request moves. A description of
   the process, not a real order. */
function RequestFlow({ from }: { from: string | null }) {
  const rows: [string, string][] = [
    ["Request a service", "Free to send. Nothing is charged."],
    ["Agree the quote", "Scope, price and turnaround in writing."],
    ["Work is delivered", "Follow progress in your workspace."],
    ["Pay by PayPal invoice", "Sent only after the work is complete."],
  ];
  return (
    <div className={s.flow}>
      <p className={s.flowTitle}>How a request works</p>
      <ol className={s.flowList}>
        {rows.map(([title, body], i) => (
          <li key={title}>
            <span className={s.flowDot} aria-hidden="true">{i + 1}</span>
            <span>
              <strong>{title}</strong>
              <span>{body}</span>
            </span>
          </li>
        ))}
      </ol>
      {from && (
        <p className={s.flowFoot}>
          One-time services from <strong>{from}</strong>
        </p>
      )}
    </div>
  );
}

export default async function Page() {
  if (!servicesEnabled) notFound();
  const catalog = await getServiceCatalog();
  const items = catalog ? [...catalog].sort((a, b) => a.price_minor - b.price_minor) : null;
  const bySlug = new Map((items ?? []).map((p) => [p.slug, p]));
  const from = items?.length ? price(items[0]) : null;
  const needs = NEEDS.filter(([slug]) => bySlug.has(slug));
  const payment = items?.length ? shared(items, "payment_terms") : null;
  const cancellation = items?.length ? shared(items, "cancellation_terms") : null;
  const scanBased = items?.find((p) => /GridBeacon scan/i.test(p.requirements));

  const faqs: [string, string][] = [
    [
      "Do I pay anything up front?",
      `No. Sending a request charges nothing and needs no card. ${
        payment ??
        "You agree a quote before any work begins, and once the work is complete you receive a PayPal invoice for the agreed amount."
      }`,
    ],
    [
      "Who does the work?",
      "GridBeacon is a small, founder-led company. One person does every service by hand, from the quote to the delivered files, and answers your messages along the way. Nothing is passed to freelancers or generated automatically.",
    ],
    [
      "Do you guarantee rankings?",
      "No. Google decides rankings, so no one can honestly guarantee them. Each service improves parts of your local presence you control, such as your profile, listings and reviews, and its scope says exactly what will be done.",
    ],
    [
      "Do I need a GridBeacon account?",
      `Yes. Requests, quotes, progress and delivered files all live in your GridBeacon workspace, so you sign in or create a free account to send a request.${
        scanBased ? ` Services that work from your map-rank data, such as the ${scanBased.name}, need at least one completed GridBeacon scan.` : ""
      }`,
    ],
    [
      "Will you need my Google password?",
      "Never. Where a service changes your Google Business Profile, you invite GridBeacon as a Manager from your own profile, and you can remove that access at any time.",
    ],
    [
      "Can I cancel?",
      cancellation ??
        "Yes. Each service lists its cancellation terms on its own page, and you see them again in your quote before work starts.",
    ],
    [
      "Do you work with agencies?",
      "Yes. Agencies can request services for client locations, with white-label delivery and workspace-specific pricing. We never contact your clients directly.",
    ],
  ];

  return (
    <SeoLandingPage>
      <ServiceView />
      {items && items.length > 0 && (
        <ServiceCatalogStructuredData
          path={PATH}
          services={items.map((p) => ({
            name: p.name,
            description: summary(p),
            path: `/services/${p.slug}`,
            price: priceValue(p),
            currency: p.currency,
          }))}
        />
      )}

      <section className={s.hero}>
        <div className={`${s.container} ${s.heroGrid}`}>
          <div>
            <nav className={s.breadcrumb} aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li aria-current="page">Services</li>
              </ol>
            </nav>
            <p className={s.eyebrow}>Done-for-you local SEO</p>
            <h1 className={s.heroTitle}>Local SEO services with a clear scope and a fixed price</h1>
            <p className={s.heroLede}>
              Hands-on help with the work that moves you in Google Maps: your Business Profile, your listings and
              your reviews. You see exactly what will be done before it starts, and you pay only after it is
              delivered.
            </p>
            <div className={s.actions}>
              <a className={s.buttonPrimary} href="#services">Browse services</a>
              <Link className={s.buttonSecondary} href="/google-maps-rank-checker">Check your map rankings free</Link>
            </div>
            <ul className={s.facts} aria-label="At a glance">
              <li>No upfront payment</li>
              <li>PayPal invoice after delivery</li>
              <li>One-time, no retainer</li>
              <li>White-label for agencies</li>
            </ul>
          </div>
          <RequestFlow from={from} />
        </div>
      </section>

      <Section
        id="services"
        eyebrow="Services and prices"
        title="Choose the help you need"
        intro={
          <p>
            Every service is a one-time job with a written scope. Open any service to read everything it includes,
            what it leaves out and what we need from you.
          </p>
        }
      >
        {items === null ? (
          <p role="status" className={s.status}>
            The service catalog is temporarily unavailable. Please try again shortly.
          </p>
        ) : items.length === 0 ? (
          <p className={s.status}>Services will be listed here when available.</p>
        ) : (
          <>
            <div className={s.grid}>
              {items.map((p) => <PackageCard key={p.id} p={p} />)}
            </div>
            <p className={s.disclaimer}>
              Google decides rankings. Our services improve the factors you control; results are not guaranteed.
            </p>
          </>
        )}
      </Section>

      {needs.length > 0 && (
        <Section
          id="which-service"
          tone="tint"
          eyebrow="Not sure where to start?"
          title="Which service fits your situation"
          intro={
            <p>
              Find the sentence that sounds most like you. If none does, request the closest one and say so in your
              request: the quote is free.
            </p>
          }
        >
          <ul className={s.needs}>
            {needs.map(([slug, need]) => {
              const p = bySlug.get(slug)!;
              return (
                <li key={slug}>
                  <span className={s.needText}>&ldquo;{need}&rdquo;</span>
                  <Link className={s.needLink} href={`/services/${slug}`}>
                    <span>{p.name}</span>
                    <span className={s.needPrice}>{price(p)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Section>
      )}

      <Section id="how-it-works" eyebrow="How it works" title="From request to delivered work in four steps">
        <Steps
          items={[
            {
              title: "Send a request",
              body: "Pick a service and tell us about your business in your GridBeacon workspace. Sending a request is free and needs no card.",
            },
            {
              title: "Agree the quote",
              body: "You get the exact scope, turnaround and price in writing. Nothing starts until you accept it.",
            },
            {
              title: "Follow the work",
              body: "The work is done by hand and tracked in your workspace, where the finished files are delivered.",
            },
            {
              title: "Pay after delivery",
              body: "Once the work is complete, you receive a PayPal invoice for the agreed amount. No card is needed in GridBeacon.",
            },
          ]}
        />
      </Section>

      <Section
        id="approach"
        tone="tint"
        eyebrow="How we work"
        title="Small, careful and honest about results"
        intro={
          <p>
            GridBeacon is a founder-led company that builds Google Maps rank tracking. One person handles every
            service from quote to delivery: no account managers, no outsourcing.
          </p>
        }
      >
        <div className={s.compare}>
          <div className={s.compareCard}>
            <h3 className={s.compareTitle}>What you can count on</h3>
            <Checklist items={PRINCIPLES} />
          </div>
          <div className={s.compareCard}>
            <h3 className={s.compareTitle}>What we will never do</h3>
            <Checklist variant="cross" items={NEVER} />
          </div>
        </div>
      </Section>

      <Section
        id="agencies"
        eyebrow="For agencies"
        title="Extra hands for your client locations"
        intro={
          <p>
            Request services for client locations from your workspace. Delivery is white-label, pricing can be set
            for your workspace, and we never contact your clients directly. Pair it with{" "}
            <TextLink href="/white-label-rank-tracker">white-label rank reports</TextLink> to show the before and
            after under your own brand.
          </p>
        }
      />

      <Section id="faq" tone="tint" eyebrow="FAQ" title="Questions before you request">
        <Faq items={faqs} />
      </Section>

      <CtaBand
        title="Get a quote for the work your listing needs"
        body="Send a request from your GridBeacon workspace. It costs nothing, and you only pay by PayPal invoice once the work is done."
        primary={{ label: "Request a service", href: `${APP_URL}/services` }}
        secondary={{ label: "Ask a question first", href: "/contact" }}
        note="Free account · No card needed to request"
      />
    </SeoLandingPage>
  );
}
