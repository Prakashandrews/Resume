"use client";

import { useRef, useState, type KeyboardEvent } from "react";

const YARA_PROJECTS = [
  {
    name: "FCShop",
    kind: "Marketplace",
    desc: "Digital agricultural marketplace where farmers discover products and order through retailer networks.",
    scope: ["Product catalogue", "Cart & orders", "Retailer fulfilment", "Inventory integration", "Country-specific auth"],
  },
  {
    name: "YaraConnect",
    kind: "Mobile · B2B & B2C",
    desc: "Multi-country mobile platform for distributors, retailers and agricultural channel partners.",
    scope: ["Dealer Ordering (DOS)", "Retailer Ordering (ROS)", "Farmer Assisted Ordering", "Loyalty, rewards & coupons", "Inventory & catalogue sync"],
  },
  {
    name: "YaraConnect Admin Portal",
    kind: "Operations",
    desc: "Enterprise admin platform that runs multi-country business operations.",
    scope: ["Onboarding & shop approvals", "Users & role-based access", "Catalogue, inventory & pricing", "Campaigns & loyalty", "Redemption & points expiry"],
  },
];

export default function Experience() {
  const [sel, setSel] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = 5;

  function select(i: number, focus = false) {
    setSel(i);
    const el = tabs.current[i];
    el?.scrollIntoView({ block: "nearest", inline: "nearest" });
    if (focus) el?.focus();
  }

  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    let n: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % count;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + count) % count;
    if (n !== null) { e.preventDefault(); select(n, true); }
  }

  return (
    <section id="experience" className="reveal">
      <div className="wrap">
        <div className="head">
          <span className="eyebrow">Experience</span>
          <h2>15 years across banking, agritech and tech</h2>
        </div>
        <div className="exp">
          <div className="tabs" role="tablist" aria-label="Employers">
            <button type="button" className="tab" role="tab" id="t1" aria-controls="p1" aria-selected={sel === 0} tabIndex={sel === 0 ? 0 : -1} ref={(el) => { tabs.current[0] = el; }} onClick={() => select(0)} onKeyDown={(e) => onKey(e, 0)}><b>Yara Asia Pte. Ltd.</b><span>Sep 2021 – Present</span></button>
            <button type="button" className="tab" role="tab" id="t2" aria-controls="p2" aria-selected={sel === 1} tabIndex={sel === 1 ? 0 : -1} ref={(el) => { tabs.current[1] = el; }} onClick={() => select(1)} onKeyDown={(e) => onKey(e, 1)}><b>HCLTech · OCBC</b><span>Nov 2019 – Oct 2021</span></button>
            <button type="button" className="tab" role="tab" id="t3" aria-controls="p3" aria-selected={sel === 2} tabIndex={sel === 2 ? 0 : -1} ref={(el) => { tabs.current[2] = el; }} onClick={() => select(2)} onKeyDown={(e) => onKey(e, 2)}><b>TEKsystems · UOB</b><span>Mar 2019 – Oct 2019</span></button>
            <button type="button" className="tab" role="tab" id="t4" aria-controls="p4" aria-selected={sel === 3} tabIndex={sel === 3 ? 0 : -1} ref={(el) => { tabs.current[3] = el; }} onClick={() => select(3)} onKeyDown={(e) => onKey(e, 3)}><b>Accenture</b><span>Feb 2017 – Jan 2019</span></button>
            <button type="button" className="tab" role="tab" id="t5" aria-controls="p5" aria-selected={sel === 4} tabIndex={sel === 4 ? 0 : -1} ref={(el) => { tabs.current[4] = el; }} onClick={() => select(4)} onKeyDown={(e) => onKey(e, 4)}><b>Tata Consultancy Services</b><span>Jul 2011 – Jun 2014</span></button>
          </div>
          <div>
            <article className="panel" role="tabpanel" id="p1" aria-labelledby="t1" hidden={sel !== 0}>
              <div className="top"><h3>Technical Lead</h3><span className="pill">Sep 2021 – Present</span></div>
              <div className="org"><strong>Yara Asia Pte. Ltd.</strong> · Digital commerce &amp; distribution · Singapore</div>
              <p className="intro">Technical leadership for Yara’s digital commerce and distribution ecosystem: FCShop, YaraConnect and the YaraConnect Admin Portal. I own the solution design from the architecture shared, and the engineering delivery of scalable enterprise apps used by agricultural retailers, distributors and farmers across multiple international markets.</p>
              <div className="sub">Key projects</div>
              <div className="projs projs-3">
                {YARA_PROJECTS.map((p) => (
                  <div className="proj" key={p.name}>
                    <div className="pn"><b>{p.name}</b><span className="pc">{p.kind}</span></div>
                    <p>{p.desc}</p>
                    <ul className="scope">{p.scope.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                ))}
              </div>
              <div className="sub">What I own</div>
              <div className="resp">
                <div><b>Architecture &amp; design</b>Drive technical architecture, solution design and engineering decisions across connected apps and backend services.</div>
                <div><b>Hands-on leadership</b>Guide developers through technical discussions, code reviews, troubleshooting and implementation decisions.</div>
                <div><b>Business to tech</b>Turn business requirements into scalable solutions with product managers and QA.</div>
                <div><b>Standards &amp; reviews</b>Set architecture, design and coding standards, and review code before it ships.</div>
                <div><b>Release readiness</b>Coordinate development, technical dependencies, release readiness and production issue resolution.</div>
                <div><b>Quality &amp; stability</b>Own engineering quality, security, performance and production stability.</div>
                <div><b>Technology choices</b>Evaluate and recommend new tools, frameworks and methods.</div>
                <div><b>Technical debt</b>Manage tech debt so the apps stay maintainable long-term.</div>
                <div><b>Cross-team work</b>Partner with DevOps, security and infrastructure teams, and coordinate frontend, backend and platform delivery.</div>
              </div>
              <div className="sub">Highlights</div>
              <ul>
                <li>Lead delivery across FCShop, YaraConnect and the YaraConnect Admin Portal, used by 50,000+ farmers and their retailers across several markets.</li>
                <li>Helped move Farmer Assisted Ordering in YaraConnect from a web-based integration to a native mobile experience.</li>
                <li>Run containerised AWS deployments (Docker, Kubernetes, ECS/EKS) with 99.9% uptime and 40% faster deployment cycles.</li>
                <li>Lead a team of up to 10 engineers. Introduced CI/CD with GitHub Actions and coding standards that cut production defects by 35%.</li>
                <li>Integrated Temporal workflow orchestration, Mpesa payments for Kenya, and SAP SunSystem for inventory and dealer orders.</li>
                <li>Raised sprint velocity by 25% with data-driven capacity planning, and documented decisions in RFCs and ADRs.</li>
              </ul>
              <div className="tags"><span>React</span><span>Next.js</span><span>Node.js</span><span>AWS ECS/EKS</span><span>Kubernetes</span><span>Temporal</span><span>GitHub Actions</span></div>
            </article>
            <article className="panel" role="tabpanel" id="p2" aria-labelledby="t2" hidden={sel !== 1}>
              <div className="top"><h3>Technical Lead</h3><span className="pill">Nov 2019 – Oct 2021</span></div>
              <div className="org"><strong>HCLTech</strong> · Client: OCBC Bank · Singapore</div>
              <div className="sub">Projects</div>
              <div className="projs"><div className="proj"><div className="pn"><b>Open Banking</b><span className="pc">OCBC</span></div><p>OCBC’s open banking programme, including sign-in with Singpass, Singapore’s national digital identity.</p><div className="mods"><strong>Modules:</strong> Singpass Login · Open Banking</div></div></div>
              <ul>
                <li>Led the Open Banking initiative, coordinating timelines and dependencies across front-end, back-end and API gateway squads.</li>
                <li>Delivered Singpass login, making OCBC the first bank in Singapore to adopt national digital identity sign-in and lifting digital onboarding by 20%.</li>
                <li>Enforced security-first code reviews, with zero critical vulnerabilities across three releases in a row.</li>
                <li>Managed the full SDLC from requirements to production, with weekly status updates to senior executives.</li>
                <li>Enabled SAP (SunSystem, Infor) transaction integration to simplify corporate banking workflows.</li>
              </ul>
              <div className="tags"><span>Open Banking</span><span>Singpass</span><span>OAuth2</span><span>API Gateway</span><span>SAP</span></div>
            </article>
            <article className="panel" role="tabpanel" id="p3" aria-labelledby="t3" hidden={sel !== 2}>
              <div className="top"><h3>Senior Software Engineer / Squad Lead</h3><span className="pill">Mar 2019 – Oct 2019</span></div>
              <div className="org"><strong>TEKsystems</strong> · Client: UOB Bank · Singapore</div>
              <div className="sub">Projects</div>
              <div className="projs"><div className="proj"><div className="pn"><b>GEB-NXTGEN (BIBPlus)</b><span className="pc">UOB</span></div><p>Revamp of UOB Business Internet Banking Plus, the one-stop platform for corporate clients’ cash management, trade and treasury services, rebuilt as a hybrid app.</p><div className="mods"><strong>Modules:</strong> SSO Login · Global Overview · Cordova API calls</div></div></div>
              <ul>
                <li>Squad Lead for UOB’s rebuilt hybrid e-banking platform (BIBPlus), managing 6 developers on accelerated timelines.</li>
                <li>Oversaw SSO Login, the Global Overview Dashboard and Cordova API integrations for corporate banking clients.</li>
                <li>Coordinated releases across squads, shipping to production every two weeks with zero rollbacks.</li>
              </ul>
              <div className="tags"><span>Hybrid apps</span><span>Cordova</span><span>SSO</span><span>Release management</span></div>
            </article>
            <article className="panel" role="tabpanel" id="p4" aria-labelledby="t4" hidden={sel !== 3}>
              <div className="top"><h3>Senior Front-End Web Developer</h3><span className="pill">Feb 2017 – Jan 2019</span></div>
              <div className="org"><strong>Accenture</strong> · Clients: Apple, Deutsche Bank · Singapore</div>
              <div className="sub">Projects</div>
              <div className="projs"><div className="proj"><div className="pn"><b>Wealth Online eBanking</b><span className="pc">Deutsche Bank</span></div><p>Wealth management app for Singapore and Hong Kong clients: statements, advice, portfolio performance and year-to-date income and expenses. Published on the App Store and Play Store.</p><div className="mods"><strong>Modules:</strong> Authentication · Multi-region asset handling · Payments</div></div><div className="proj"><div className="pn"><b>GBI Portal</b><span className="pc"><svg><use href="#i-apple"/></svg>Apple</span></div><p>Internal portals for analysing Apple product sales and downloads, rebuilt from legacy technology with React and Node.js.</p><div className="mods"><strong>Modules:</strong> GBI Dashboard · Details page · Trending page</div></div></div>
              <ul>
                <li>Led the front-end revamp of the Deutsche Wealth Online mobile app and delivered its payment feature for high-net-worth clients.</li>
                <li>Built a Node.js, Express and Falcor middleware layer that cut API response times by 30%.</li>
                <li>Built React and Redux UI components, and shipped the iOS and Android builds of the Deutsche Bank app.</li>
                <li>Rebuilt Apple’s GBI portals in React and Node.js, integrating web service data into the dashboard, details and trending pages.</li>
                <li>Introduced unit testing with Jest and Enzyme, reaching 85%+ code coverage.</li>
              </ul>
              <div className="tags"><span>React</span><span>Redux</span><span>Node.js</span><span>Falcor</span><span>Jest</span></div>
            </article>
            <article className="panel" role="tabpanel" id="p5" aria-labelledby="t5" hidden={sel !== 4}>
              <div className="top"><h3>Software Developer</h3><span className="pill">Jul 2011 – Jun 2014</span></div>
              <div className="org"><strong>Tata Consultancy Services</strong> · Client: GE · Bangalore, India</div>
              <div className="sub">Projects</div>
              <div className="projs"><div className="proj"><div className="pn"><b>ServiceNow portals</b><span className="pc">GE</span></div><p>IT service management portals on ServiceNow that consolidated GE’s fragmented tools and automated service processes.</p><div className="mods"><strong>Portals:</strong> Hardware Request Form · Onboarding · OneGE · SPS · CTO · GS</div></div></div>
              <ul>
                <li>Built ServiceNow service management portals with Bootstrap, automating ITSM processes and replacing legacy tools.</li>
                <li>Improved the ServiceNow ITSM portal UX, cutting ticket resolution time by 20% and applying ITIL best practices.</li>
              </ul>
              <div className="tags"><span>ServiceNow</span><span>Bootstrap</span><span>ITIL</span></div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
