/*
 * Building blocks for GridBeacon's commercial SEO landing pages.
 *
 * Each page composes these with its own copy: one H1 in the hero, an
 * H2 per section, H3 for cards, steps and FAQ questions. They are
 * server components styled by one CSS module, so a landing page adds
 * no client JavaScript of its own. The shared site header and footer
 * wrap every page, so these read as part of gridbeaconhq.com rather
 * than a microsite.
 */

import Image from "next/image";
import { ROUNDUP_PICKS } from "@/lib/competitors";
import Link from "next/link";
import { isValidElement, type ReactNode } from "react";

import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { MarketingHeader } from "@/components/marketing/marketing-header";
import { ServiceRequestLink } from "@/components/marketing/service-tracking";
import { FaqStructuredData } from "@/components/marketing/structured-data";

import styles from "./seo-landing.module.css";
import { TrackedFileLink } from "./tracked-link";

export interface LinkTarget {
  label: string;
  href: string;
  /* For a link to a file such as a PDF: the analytics event its click
     sends. The file opens in a new tab. */
  fileEvent?: string;
  /* For a button that requests a paid service: its catalog id, sent
     with the click. */
  serviceId?: string;
}

const leavesPage = (href: string) =>
  /^(https?:|mailto:)/.test(href) || href.startsWith("#");

/* The design tokens and page frame without the site chrome. Paid
   landing pages pass their own minimal header and footer; SEO pages
   use SeoLandingPage, which wraps the full site navigation. */
export function LandingShell({
  header,
  footer,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={styles.page}>
      {header}
      <main id="main-content">{children}</main>
      {footer}
    </div>
  );
}

export function SeoLandingPage({ children }: { children: ReactNode }) {
  return (
    <LandingShell header={<MarketingHeader />} footer={<MarketingFooter />}>
      {children}
    </LandingShell>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  fileEvent,
  serviceId,
}: {
  href: string;
  fileEvent?: string;
  serviceId?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "onDark";
}) {
  const className = `${styles.button} ${
    variant === "primary"
      ? styles.buttonPrimary
      : variant === "secondary"
        ? styles.buttonSecondary
        : styles.buttonOnDark
  }`;

  if (fileEvent) {
    return <TrackedFileLink className={className} href={href} event={fileEvent}>{children}</TrackedFileLink>;
  }

  if (serviceId) {
    return <ServiceRequestLink className={className} href={href} serviceId={serviceId}>{children}</ServiceRequestLink>;
  }

  // The app and in-page anchors are plain links; site pages go
  // through next/link.
  return leavesPage(href)
    ? <a className={className} href={href}>{children}</a>
    : <Link className={className} href={href}>{children}</Link>;
}

export function TextLink({
  href,
  children,
  rel,
}: {
  href: string;
  children: ReactNode;
  /* e.g. "nofollow noopener" for a source link to another company. */
  rel?: string;
}) {
  return leavesPage(href)
    ? <a className={styles.textLink} href={href} rel={rel}>{children}</a>
    : <Link className={styles.textLink} href={href}>{children}</Link>;
}

/* A side-by-side comparison. The first data column is GridBeacon and
   is tinted, unless `highlight` is false (a page comparing other tools); row labels are row headers so screen readers announce
   them with each cell. On narrow screens the table scrolls sideways
   inside its own frame rather than widening the page. Two-product
   pages pass three columns; the roundup passes one per tool. */
export function ComparisonTable({
  label,
  caption,
  columns,
  rows,
  highlight = true,
}: {
  label: string;
  caption: ReactNode;
  columns: string[];
  rows: [string, ...ReactNode[]][];
  highlight?: boolean;
}) {
  return (
    <div className={styles.tableWrap} role="region" aria-label={label} tabIndex={0}>
      <table className={`${styles.table} ${columns.length > 3 ? styles.tableWide : ""}`}>
        <caption className={styles.tableCaption}>{caption}</caption>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={`${index}-${column}`} scope="col" className={highlight && index === 1 ? styles.tableHighlight : undefined}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([heading, ...cells]) => (
            <tr key={heading}>
              <th scope="row">{heading}</th>
              {cells.map((cell, index) => (
                <td key={index} className={highlight && index === 0 ? styles.tableHighlight : undefined}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* "On this page" links for the long comparison pages. Plain anchors
   to the section ids, so they work without JavaScript and give
   search engines the page's outline. */
export function Toc({ items }: { items: [string, string][] }) {
  return (
    <nav className={styles.toc} aria-label="On this page">
      <p className={styles.tocTitle}>On this page</p>
      <ol>
        {items.map(([label, id]) => (
          <li key={id}><a href={`#${id}`}>{label}</a></li>
        ))}
      </ol>
    </nav>
  );
}

/* One tool in a roundup: what it is best for, its price, and a plain
   strengths / limits split. Rendered as an H3 under the section H2. */
export function ToolReview({
  id,
  rank,
  name,
  bestFor,
  price,
  summary,
  pros,
  cons,
  source,
  highlight = false,
}: {
  id: string;
  rank: number;
  name: string;
  bestFor: string;
  price: string;
  summary: ReactNode;
  pros: ReactNode[];
  cons: ReactNode[];
  source?: ReactNode;
  highlight?: boolean;
}) {
  return (
    <article id={id} className={`${styles.tool} ${highlight ? styles.toolHighlight : ""}`} aria-labelledby={`${id}-title`}>
      <header className={styles.toolHead}>
        <span className={styles.toolRank} aria-hidden="true">{rank}</span>
        <div>
          <h3 id={`${id}-title`} className={styles.toolName}>{name}</h3>
          <p className={styles.toolMeta}>
            <span><strong>Best for:</strong> {bestFor}</span>
            <span><strong>Price:</strong> {price}</span>
          </p>
        </div>
      </header>
      <div className={styles.prose}>{summary}</div>
      <div className={styles.toolLists}>
        <div>
          <p className={styles.toolListTitle}>Strengths</p>
          <ul className={styles.checklist}>
            {pros.map((item, index) => <li key={index}>{item}</li>)}
          </ul>
        </div>
        <div>
          <p className={styles.toolListTitle}>Limits</p>
          <ul className={styles.crossList}>
            {cons.map((item, index) => <li key={index}>{item}</li>)}
          </ul>
        </div>
      </div>
      {source && <p className={styles.toolSource}>{source}</p>}
    </article>
  );
}

/* The comparison pages link to each other, so a reader weighing one
   competitor can reach the others, and none is an orphan. */
const COMPARISONS: [string, string][] = [
  ["Best local rank trackers compared", "/best-local-rank-trackers"],
  ["Local rank tracker pricing compared", "/local-rank-tracker-pricing"],
  ["Local Falcon vs BrightLocal vs Local Viking", "/local-falcon-vs-brightlocal-vs-local-viking"],
  ["Local Falcon alternative", "/local-falcon-alternative"],
  ["BrightLocal alternative", "/brightlocal-alternative"],
  ["Whitespark alternatives", "/whitespark-alternative"],
  ["Local Viking alternative", "/local-viking-alternative"],
  ["ProMapRanker alternative", "/promapranker-alternative"],
  ["Local rank tracker for agencies", "/local-rank-tracker-for-agencies"],
  ["White-label rank tracker", "/white-label-rank-tracker"],
  ["Multi-location rank tracking", "/multi-location-rank-tracking"],
  ["Google Maps rank tracker", "/google-maps-rank-tracker"],
];

/* "Other X alternatives": the rest of the roundup, so a comparison
   page answers the plural search ("brightlocal alternatives") rather
   than offering one option. Facts come from ROUNDUP_PICKS. */
export function OtherAlternatives({ exclude }: { exclude: string }) {
  const items = ROUNDUP_PICKS.filter((tool) => tool.id !== exclude && tool.id !== "gridbeacon").map((tool) => ({
    tag: tool.tag,
    title: tool.name,
    body: tool.body,
    href: tool.page ?? `/best-local-rank-trackers#${tool.id}`,
    linkLabel: tool.page ? `GridBeacon vs ${tool.name}` : `${tool.name} in the roundup`,
  }));
  return <Cards columns={3} items={items} />;
}

export function RelatedComparisons({ current }: { current: string }) {
  return (
    <nav className={styles.related} aria-label="More comparisons">
      <p className={styles.tocTitle}>More comparisons</p>
      <ul>
        {COMPARISONS.filter(([, href]) => href !== current).map(([label, href]) => (
          <li key={href}><Link href={href}>{label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}

export function Hero({
  crumb,
  eyebrow,
  title,
  lede,
  primary,
  primaryNote,
  secondary,
  facts,
  updated,
  checked,
  media,
}: {
  /* The page's name in a visible Home / page trail, matching its
     BreadcrumbList markup. */
  crumb?: string;
  eyebrow: string;
  title: ReactNode;
  lede: ReactNode;
  primary: LinkTarget;
  primaryNote?: string;
  secondary?: LinkTarget;
  facts?: string[];
  /* e.g. "September 2026": when the competitor facts were checked. */
  updated?: string;
  /* A full date line in place of "Updated ...". */
  checked?: string;
  /* Without media the hero is one compact column, for pages whose
     answer is the table directly below. */
  media?: ReactNode;
}) {
  return (
    <section className={`${styles.hero} ${media ? "" : styles.heroCompact}`}>
      <div className={`${styles.container} ${media ? styles.heroGrid : ""}`}>
        <div>
          {crumb && (
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li aria-current="page">{crumb}</li>
              </ol>
            </nav>
          )}
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={styles.heroTitle}>{title}</h1>
          <p className={styles.heroLede}>{lede}</p>
          <div className={styles.actions}>
            <ButtonLink href={primary.href} fileEvent={primary.fileEvent} serviceId={primary.serviceId}>{primary.label}</ButtonLink>
            {secondary && (
              <ButtonLink href={secondary.href} variant="secondary">
                {secondary.label}
              </ButtonLink>
            )}
          </div>
          {primaryNote && <p className={styles.actionNote}>{primaryNote}</p>}
          {facts && (
            <ul className={styles.facts} aria-label="At a glance">
              {facts.map((fact) => <li key={fact}>{fact}</li>)}
            </ul>
          )}
          {updated && <p className={styles.updated}>Updated {updated}</p>}
          {checked && <p className={styles.updated}>{checked}</p>}
        </div>
        {media && <div>{media}</div>}
      </div>
    </section>
  );
}

export function Section({
  id,
  tone = "white",
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  tone?: "white" | "tint";
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`${styles.section} ${tone === "tint" ? styles.toneTint : styles.toneWhite}`}
      aria-labelledby={`${id}-title`}
    >
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          <h2 id={`${id}-title`} className={styles.sectionTitle}>{title}</h2>
          {intro && <div className={styles.sectionIntro}>{intro}</div>}
        </div>
        {children}
      </div>
    </section>
  );
}

export function Split({
  media,
  children,
  reverse = false,
}: {
  media: ReactNode;
  children: ReactNode;
  reverse?: boolean;
}) {
  return (
    <div className={`${styles.split} ${reverse ? styles.splitReverse : ""}`}>
      <div className={`${styles.splitCopy} ${styles.prose}`}>{children}</div>
      <div className={styles.splitMedia}>{media}</div>
    </div>
  );
}

export function Stack({ children }: { children: ReactNode }) {
  return <div className={styles.stack}>{children}</div>;
}

export function InlineCta({ children }: { children: ReactNode }) {
  return <div className={styles.inlineCta}>{children}</div>;
}

export function Note({ children }: { children: ReactNode }) {
  return <p className={styles.note}>{children}</p>;
}

export function Screenshot({
  src,
  alt,
  width,
  height,
  caption,
  eager = false,
  sizes = "(min-width: 1240px) 640px, (min-width: 1024px) 52vw, 100vw",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: ReactNode;
  /* For the one image above the fold: fetched first, not lazily. */
  eager?: boolean;
  sizes?: string;
}) {
  return (
    <figure className={styles.shot}>
      <div className={styles.shotFrame}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          className={styles.shotImage}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
        />
      </div>
      {caption && <figcaption className={styles.shotCaption}>{caption}</figcaption>}
    </figure>
  );
}

export function ScreenshotPair({ children }: { children: ReactNode }) {
  return <div className={styles.shotPair}>{children}</div>;
}

/* "cross" marks things a product does not do, so a list of gaps
   never reads as a list of features. */
export function Checklist({
  items,
  variant = "check",
}: {
  items: ReactNode[];
  variant?: "check" | "cross";
}) {
  return (
    <ul className={variant === "cross" ? styles.crossList : styles.checklist}>
      {items.map((item, index) => <li key={index}>{item}</li>)}
    </ul>
  );
}

export function Compare({
  before,
  after,
}: {
  before: { label: string; title: string; items: string[] };
  after: { label: string; title: string; items: string[] };
}) {
  return (
    <div className={styles.compare}>
      <div className={styles.compareCard}>
        <p className={styles.compareLabel}>{before.label}</p>
        <h3 className={styles.cardTitle}>{before.title}</h3>
        <ul className={styles.crossList}>
          {before.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
      <div className={`${styles.compareCard} ${styles.compareHighlight}`}>
        <p className={styles.compareLabel}>{after.label}</p>
        <h3 className={styles.cardTitle}>{after.title}</h3>
        <ul className={styles.checklist}>
          {after.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </div>
  );
}

export function Cards({
  items,
  columns = 3,
}: {
  items: { title: string; body: ReactNode; tag?: string; href?: string; linkLabel?: string }[];
  columns?: 2 | 3 | 4;
}) {
  const grid = columns === 2 ? styles.cols2 : columns === 4 ? styles.cols4 : styles.cols3;

  return (
    <div className={`${styles.cards} ${grid}`}>
      {items.map((item) => (
        <div className={styles.card} key={item.title}>
          {item.tag && <span className={styles.tag}>{item.tag}</span>}
          <h3 className={styles.cardTitle}>{item.title}</h3>
          <p className={styles.cardBody}>{item.body}</p>
          {item.href && <TextLink href={item.href}>{item.linkLabel ?? `Rank tracking for ${item.title.toLowerCase()}`} →</TextLink>}
        </div>
      ))}
    </div>
  );
}

export function Steps({
  items,
}: {
  items: { title: string; body: ReactNode }[];
}) {
  return (
    <ol className={styles.steps}>
      {items.map((step, index) => (
        <li className={styles.step} key={step.title}>
          <span className={styles.stepNumber} aria-hidden="true">{index + 1}</span>
          <h3 className={styles.cardTitle}>{step.title}</h3>
          <p className={styles.cardBody}>{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

/* The colours GridBeacon's heatmap uses for each rank band. */
const RANK_BANDS = [
  [styles.dotTop3, "1–3", "In the map pack: the top three results"],
  [styles.dotTop10, "4–10", "Still on the first page of results"],
  [styles.dotTop20, "11–20", "Visible, but only if someone scrolls"],
  [styles.dotLow, "21+", "Rarely seen by searchers"],
  [styles.dotNone, "–", "Not in the results at that point"],
] as const;

export function RankKey({
  title,
  metrics,
}: {
  title: string;
  metrics?: [string, string][];
}) {
  return (
    <div className={styles.panel}>
      <h3 className={styles.panelTitle}>{title}</h3>
      <ul className={styles.legend}>
        {RANK_BANDS.map(([dot, label, meaning]) => (
          <li key={label}>
            <span className={`${styles.legendDot} ${dot}`} aria-hidden="true">{label}</span>
            <span><strong>{label === "–" ? "Not ranked" : `Rank ${label}`}:</strong> {meaning}</span>
          </li>
        ))}
      </ul>
      {metrics && (
        <dl className={styles.metrics}>
          {metrics.map(([term, definition]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{definition}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

/* An answer's visible text, for the FAQPage JSON-LD. */
function faqText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(faqText).join("");
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return faqText(node.props.children);
  }
  return "";
}

export function Faq({ items }: { items: [string, ReactNode][] }) {
  return (
    <div className={styles.faq}>
      <FaqStructuredData
        items={items.map(([question, answer]) => [
          question,
          faqText(answer).replace(/\s+/g, " ").trim(),
        ])}
      />
      {items.map(([question, answer]) => (
        <details className={styles.faqItem} key={question}>
          <summary className={styles.faqQuestion}>
            <h3>{question}</h3>
          </summary>
          <div className={styles.faqAnswer}>{answer}</div>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({
  title,
  body,
  primary,
  note,
  secondary,
}: {
  title: string;
  body: ReactNode;
  primary: LinkTarget;
  note?: string;
  secondary?: LinkTarget;
}) {
  return (
    <section className={styles.ctaBand} aria-labelledby="closing-cta-title">
      <div className={styles.container}>
        <div className={styles.ctaInner}>
          <h2 id="closing-cta-title" className={styles.ctaTitle}>{title}</h2>
          <p className={styles.ctaBody}>{body}</p>
          <div className={styles.actions}>
            <ButtonLink href={primary.href} fileEvent={primary.fileEvent} serviceId={primary.serviceId}>{primary.label}</ButtonLink>
            {secondary && (
              <ButtonLink href={secondary.href} variant="onDark">
                {secondary.label}
              </ButtonLink>
            )}
          </div>
          {note && <p className={styles.ctaNote}>{note}</p>}
        </div>
      </div>
    </section>
  );
}

export function Tools({ children }: { children: ReactNode }) {
  return <div className={styles.tools}>{children}</div>;
}
