import type { Metadata } from "next";
import Link from "next/link";
import { POCS } from "@/lib/pocs";

const poc = POCS.find((p) => p.slug === "bedrock")!;

export const metadata: Metadata = {
  title: `${poc.name} POC`,
  description: poc.tagline,
};

export default function BedrockPoc() {
  return (
    <main>
      <section className="poc-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/poc">POC</Link><span aria-hidden="true">/</span><span>{poc.name}</span>
          </nav>
          <em className="dd-status">{poc.status}</em>
          <h1>{poc.name}</h1>
          <p className="lead">{poc.tagline}.</p>
          <div className="chips">{poc.tags.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      </section>

      <div className="wrap poc-body">
        <section className="demo" aria-label="Demo">
          <div>
            <div className="ico"><svg><use href="#i-spark" /></svg></div>
            <h2>Demo coming soon</h2>
            <p>The interactive Bedrock demo will be built here.</p>
          </div>
        </section>
        <aside className="poc-side">
          <div className="box">
            <h3>Project</h3>
            <dl>
              <dt>Status</dt><dd>{poc.status}</dd>
              <dt>Platform</dt><dd>Amazon Bedrock</dd>
              <dt>Built with</dt><dd>Next.js</dd>
            </dl>
          </div>
        </aside>
      </div>
    </main>
  );
}
