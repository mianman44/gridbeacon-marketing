"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/seo";
import { trackEvent } from "@/lib/tracking";
import { OFFER_LIVE_AT_BUILD, UPGRADE_OFFER, offerEndLabel, offerTimeLeft } from "@/lib/upgrade-offer";
import styles from "./stitch-header.module.css";

const links = [
  ...(process.env.NEXT_PUBLIC_SEO_SERVICES_ENABLED === "true" ? [["/services", "Services"] as const] : []),
  ["/google-maps-rank-tracker", "Google Maps Rank Tracker"],
  ["/features", "Features"],
  ["/how-it-works", "How it Works"],
  ["/pricing", "Pricing"],
  ["/blog", "Blog"],
] as const;

export function MarketingHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  /* The promotion bar sits inside the fixed header, so it and the
     spacer grow together. Rendered on the server only if the offer was
     running at build time; the browser takes it away the moment it has
     ended, even before the site is next rebuilt. */
  const [offerLive, setOfferLive] = useState(OFFER_LIVE_AT_BUILD);
  /* Filled after mount so server and client first renders agree; ticks
     each minute, each second in the last hour, and hides the bar at 0. */
  const [offerLeft, setOfferLeft] = useState<string | null>(null);
  useEffect(() => {
    let timer = 0;
    const tick = () => {
      const left = offerTimeLeft();
      if (left.ms <= 0) { setOfferLive(false); return; }
      setOfferLeft(left.text);
      timer = window.setTimeout(tick, left.ms <= 3_600_000 ? 1000 : 60_000);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, []);
  const navigation = links.map(([href, label]) => <Link key={href} href={href} className={pathname === href ? styles.active : undefined} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>);
  return <><div className={offerLive ? `${styles.spacer} ${styles.spacerWithOffer}` : styles.spacer} aria-hidden="true" /><header className={styles.header} onKeyDown={event => { if (event.key === "Escape") { setOpen(false); document.getElementById("marketing-menu-button")?.focus(); } }}>
    {offerLive && (
      <a className={styles.offerBar} href={SIGNUP_URL} onClick={() => trackEvent("offer_bar_click", { placement: "marketing_header" })}>
        <span className={styles.offerIcon} aria-hidden="true">🎉</span>
        <span className={styles.offerText}>
          <span className={styles.offerLong}>Planning 2027? Start the year with </span>
          <span className={styles.offerShort}>New Year: </span>
          <strong>{UPGRADE_OFFER.percentOff}% off<span className={styles.offerLong}> your first {UPGRADE_OFFER.months} months</span></strong>
          <span className={styles.offerLong}> on Starter and up.</span>
        </span>
        <span className={styles.offerEnds}>
          <span className={styles.offerLong}>Ends {offerEndLabel()}{offerLeft ? " · " : ""}</span>
          {offerLeft
            ? <span className={styles.offerTimer}>{offerLeft}</span>
            : <span className={styles.offerShort}>ends {offerEndLabel()}</span>}
        </span>
        <span className={styles.offerCta}>Claim my {UPGRADE_OFFER.percentOff}%</span>
      </a>
    )}
    <div className={styles.inner}>
      <div className={styles.left}>
        <Link href="/" className={styles.brand} aria-label="GridBeacon home"><img src="/branding/gridbeacon-logo-tagline-424.webp" alt="GridBeacon — Google Maps Rank Intelligence" width="424" height="120" fetchPriority="low" /></Link>
        <nav className={styles.navigation} aria-label="Main navigation">{navigation}</nav>
      </div>
      <div className={styles.actions}>
        {/* Sign-in and sign-up live on the app host. Plain anchors,
            because they leave this site. */}
        <a className={styles.signin} href={LOGIN_URL}>Sign in</a>
        <a className={styles.cta} href={SIGNUP_URL}><span>Start Free — 500 Credits</span><span className={styles.noCard}>No CC required</span></a><a className={styles.account} href={LOGIN_URL} aria-label="Sign in to your account"><span className={styles.person} aria-hidden="true">person</span></a>
        <button id="marketing-menu-button" className={styles.toggle} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="marketing-mobile-menu" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
      </div>
    </div>
    <nav id="marketing-mobile-menu" className={styles.mobile} aria-label="Mobile navigation" hidden={!open}>{navigation}<a href={LOGIN_URL}>Sign In</a></nav>
  </header></>;
}
