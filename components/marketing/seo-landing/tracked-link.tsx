"use client";

import type { ReactNode } from "react";

import { trackEvent } from "@/lib/tracking";

/* A link to a file, opened in a new tab so the page and its signup
   button stay put, that reports one analytics event per click. */
export function TrackedFileLink({
  href,
  event,
  className,
  children,
}: {
  href: string;
  event: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener"
      onClick={() => trackEvent(event, { file: href, page_path: window.location.pathname })}
    >
      {children}
    </a>
  );
}
