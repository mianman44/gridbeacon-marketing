import Image from "next/image";
import Link from "next/link";
import styles from "./stitch-footer.module.css";

/* Every public page is reachable from here, which is what keeps
   /about, /contact, the billing policies and the Google Maps landing
   page from being orphans that only the sitemap knows about.

   Competitor links point only at real comparison pages. Four
   competitor names once all pointed at one generic table, promising
   pages that did not exist; add a name here only once its page does. */
const groups = [
  { title: "Product", links: [["Features", "/features"], ["How It Works", "/how-it-works"], ["Tutorials", "/tutorials"], ["Pricing", "/pricing"], ["Google Maps Rank Tracker", "/google-maps-rank-tracker"], ["GMB Rank Tracker", "/gmb-rank-tracker"], ["Free Google Maps Rank Checker", "/google-maps-rank-checker"], ["Free Review Link Generator", "/google-review-link-generator"], ["Rank MRI", "/rank-mri"], ["AI Visibility Tracker", "/ai-visibility-tracker"], ["Competitor Analysis", "/local-seo-competitor-analysis"], ["Local SEO Reports", "/local-seo-report"], ["Free Report Template", "/local-seo-report-template"], ["Citation Audit", "/citation-audit"], ["Google Review Analysis", "/google-review-analysis"], ["GBP Monitoring", "/google-business-profile-monitoring"], ["Multi-Location Tracking", "/multi-location-rank-tracking"], ["Automated Rank Tracking", "/automated-google-maps-rank-tracking"], ["Service-Area Businesses", "/service-area-business-rank-tracking"], ["For Agencies", "/local-rank-tracker-for-agencies"], ["White-Label Rank Tracker", "/white-label-rank-tracker"], ["City and ZIP Code Tracking", "/rank-tracking-by-city-and-zip-code"], ["By Industry", "/local-rank-tracking-by-industry"], ["What Is a Geo-Grid?", "/what-is-a-geo-grid"], ["How We Check Rankings", "/how-gridbeacon-checks-rankings"], ["Local SEO Glossary", "/#local-seo-glossary"]] },
  { title: "Compare", links: [["Best Local Rank Trackers", "/best-local-rank-trackers"], ["Rank Tracker Pricing Compared", "/local-rank-tracker-pricing"], ["Local Falcon vs BrightLocal vs Local Viking", "/local-falcon-vs-brightlocal-vs-local-viking"], ["Local Falcon Alternative", "/local-falcon-alternative"], ["BrightLocal Alternative", "/brightlocal-alternative"], ["Whitespark Alternative", "/whitespark-alternative"], ["Local Viking Alternative", "/local-viking-alternative"], ["ProMapRanker Alternative", "/promapranker-alternative"]] },
  { title: "Company", links: [["Blog", "/blog"], ["About", "/about"], ["Contact", "/contact"], ["Security", "/security"]] },
  { title: "Legal", links: [["Privacy Policy", "/privacy"], ["Terms of Service", "/terms"], ["Refund Policy", "/refund-policy"], ["Cancellation Policy", "/cancellation-policy"]] },
];

export function MarketingFooter() {
  return <footer className={styles.footer}>
    <div className={styles.inner}>
      <div className={styles.grid}>
        <div className={styles.brandColumn}>
          <Link href="/" className={styles.brand} aria-label="GridBeacon home"><Image src="/branding/gridbeacon-logo-tagline.png" alt="GridBeacon — Google Maps Rank Intelligence" width={1200} height={339} sizes="(max-width: 768px) 200px, 400px" /></Link>
          <p className={styles.intro}>Local search visibility, clearly mapped for businesses and SEO agencies. Geo-grid scans, competitor grids and client-ready reports for Google Business Profiles.</p>
        </div>
        {groups.map(group => <div key={group.title}><p className={styles.title}>{group.title}</p><nav className={styles.links} aria-label={`${group.title} footer links`}>{group.links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}</nav></div>)}
      </div>
      <div className={styles.bottom}><p>© {new Date().getFullYear()} GridBeacon. All rights reserved.</p><nav aria-label="Footer utility links"><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></nav></div>
    </div>
  </footer>;
}
