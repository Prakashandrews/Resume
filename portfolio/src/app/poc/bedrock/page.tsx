import type { Metadata } from "next";
import Link from "next/link";
import ProfileChat from "@/components/poc/ProfileChat";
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
        <ProfileChat />
        <aside className="poc-side">
          <div className="box">
            <h3>Project</h3>
            <dl>
              <dt>Status</dt><dd>{poc.status}</dd>
              <dt>Platform</dt><dd>Amazon Bedrock</dd>
              <dt>Model</dt><dd>Amazon Nova 2 Lite</dd>
              <dt>API</dt><dd>NestJS on AWS Lambda</dd>
              <dt>Built with</dt><dd>Next.js</dd>
            </dl>
          </div>
          <div className="box">
            <h3>How it works</h3>
            <ol className="how">
              <li>Your question goes to a NestJS API on AWS Lambda.</li>
              <li>The model searches a Bedrock Knowledge Base of Prakash&apos;s profile and calls tools for exact details like contact links.</li>
              <li>Bedrock Guardrails screen every question and answer, keeping it on topic and private.</li>
            </ol>
          </div>
        </aside>
      </div>
    </main>
  );
}
