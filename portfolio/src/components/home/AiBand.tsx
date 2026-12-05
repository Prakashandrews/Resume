export default function AiBand() {
  return (
    <div className="band reveal" id="ai">
      <div className="wrap">
        <div className="head">
          <span className="eyebrow">AI &amp; innovation</span>
          <h2>Using AI to help teams deliver faster</h2>
          <p>Tools I’ve built to take repetitive work off engineering teams, with people kept in the loop.</p>
        </div>
        <div className="ai-grid">
          <div className="ai-card">
            <div className="ico"><svg><use href="#i-doc"/></svg></div>
            <h3>AI architecture generator</h3>
            <p>Drafts High-Level Architecture (HLA) documents automatically. A gatekeeper step reviews and approves every generated solution before it’s used, so the team moves faster without losing control.</p>
            <ul><li>Claude Sonnet</li><li>Claude Haiku</li><li>Human-in-the-loop approval</li></ul>
          </div>
          <div className="ai-card">
            <div className="ico"><svg><use href="#i-chart"/></svg></div>
            <h3>AI release management dashboard</h3>
            <p>Shows deployment pipelines, release health and team velocity in real time. It tracks status automatically and flags risks so squads can coordinate releases.</p>
            <ul><li>Release health</li><li>Risk flagging</li><li>Team velocity</li></ul>
          </div>
        </div>
      </div>
    </div>
  );
}
