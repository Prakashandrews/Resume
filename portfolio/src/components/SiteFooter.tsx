"use client";

import { useSyncExternalStore } from "react";
import { SITE_NAME } from "@/lib/site";

const noop = () => () => {};

export default function SiteFooter() {
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => null);
  return (
    <footer>
      <div className="wrap">
        <span>&copy; {year} {SITE_NAME}</span>
        <span>Singapore</span>
      </div>
    </footer>
  );
}
