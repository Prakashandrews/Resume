import Image from "next/image";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div>
          <span className="status">Open to leadership roles</span>
          <h1>Prakash M S</h1>
          <div className="title">Technical Lead · Technical Project Manager · AI Engineer</div>
          <p className="lead">I lead engineering teams that ship banking, agritech and AI-driven platforms, from sizing the first epic to taking the release to market.</p>
          <div className="actions">
            <a className="btn btn-primary" href="#contact"><svg><use href="#i-mail"/></svg>Get in touch</a>
            <a className="btn btn-ghost" href="#experience">View experience</a>
          </div>
          <div className="facts">
            <span><svg><use href="#i-pin"/></svg>Singapore</span>
            <span><svg><use href="#i-brief"/></svg>Technical Lead at Yara Asia Pte. Ltd.</span>
            <span><svg><use href="#i-award"/></svg>AWS Solutions Architect</span>
          </div>
        </div>
        <div className="portrait">
          <div className="photo"><div className="frame"><Image src="/profile.jpg" alt="Portrait of Prakash M S" width={480} height={480} priority /></div></div>
          <div className="badges">
            <div className="badge"><span className="ico"><svg><use href="#i-brief"/></svg></span><span><b>15+ years</b>in enterprise delivery</span></div>
            <div className="badge"><span className="ico"><svg><use href="#i-spark"/></svg></span><span><b>AI&#8209;Assisted Delivery</b>Claude&#8209;powered tooling</span></div>
          </div>
        </div>
      </div>
    </header>
  );
}
