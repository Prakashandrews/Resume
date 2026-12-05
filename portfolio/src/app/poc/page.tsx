import type { Metadata } from "next";
import Link from "next/link";
import { POCS, pocHref } from "@/lib/pocs";

export const metadata: Metadata = {
  title: "Proof of concepts",
  description: "Personal proof-of-concept projects by Prakash M S.",
};

export default function PocIndex() {
  return (
    <main>
      <section className="poc-hero">
        <div className="wrap">
          <span className="eyebrow">POC</span>
          <h1>Proof of concepts</h1>
          <p className="lead">Personal projects where I try out new technology end to end, from idea to a working demo.</p>
        </div>
      </section>
      <div className="wrap poc-grid">
        {POCS.map((p) => (
          <Link key={p.slug} href={pocHref(p.slug)} className="poc-card">
            <div className="top">
              <span className="dd-ico"><svg><use href={`#i-${p.icon}`} /></svg></span>
              <em className="dd-status">{p.status}</em>
            </div>
            <h2>{p.name}</h2>
            <p>{p.tagline}</p>
            <div className="chips">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
            <span className="go">Open POC &rarr;</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
