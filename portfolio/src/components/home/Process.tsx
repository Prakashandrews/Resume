export default function Process() {
  return (
    <section id="process" className="reveal">
      <div className="wrap">
        <div className="head">
          <span className="eyebrow">How I deliver</span>
          <h2>From epic to market, every release</h2>
          <p>The delivery cycle I’ve owned for the past 3 years.</p>
        </div>
        <div className="process">
          <div className="pstep"><div className="dot"><svg><use href="#i-ruler"/></svg></div><small>Step 01</small><h3>Size the epic</h3><p>Estimate each epic and commit to a delivery date the business can plan around.</p></div>
          <div className="pstep"><div className="dot"><svg><use href="#i-search"/></svg></div><small>Step 02</small><h3>Check feasibility</h3><p>Assess whether each requested item can be built, and flag risks and options early.</p></div>
          <div className="pstep"><div className="dot"><svg><use href="#i-layers"/></svg></div><small>Step 03</small><h3>Direct the build</h3><p>Guide engineers through the Low-Level Design (LLD) and keep the team aligned on how to build it.</p></div>
          <div className="pstep"><div className="dot"><svg><use href="#i-rocket"/></svg></div><small>Step 04</small><h3>Release to market</h3><p>Prepare each release for User Acceptance Testing (UAT), then take it through to production launch.</p></div>
        </div>
      </div>
    </section>
  );
}
