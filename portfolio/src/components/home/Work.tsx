export default function Work() {
  return (
    <section id="work" className="reveal">
      <div className="wrap">
        <div className="head">
          <span className="eyebrow">Selected work</span>
          <h2>Features that moved the needle</h2>
        </div>
        <div className="bento">
          <article className="work spot">
            <span className="spot-tag">Career highlight</span>
            <div>
              <div className="client"><svg><use href="#i-apple"/></svg>Apple · via Accenture</div>
              <h3>GBI Portal rebuild</h3>
              <p>Rebuilt Apple’s internal GBI business portals, used to analyse Apple product sales and downloads, moving them from outdated technology to React and Node.js. Integrated web service data into the front end and handled the research and development the project needed.</p>
              <div className="mods"><span>GBI Dashboard</span><span>Details page</span><span>Trending page</span><span>React</span><span>Node.js</span></div>
              <span className="result"><svg><use href="#i-up"/></svg>Legacy portals moved to React</span>
            </div>
            <div className="spot-logo" aria-hidden="true"><svg><use href="#i-apple"/></svg></div>
          </article>
          <article className="work feature">
            <div className="client">OCBC Bank</div>
            <h3>Singpass authentication</h3>
            <p>Integrated Singapore’s national digital identity into OCBC’s mobile banking app, making OCBC the first bank in Singapore to offer Singpass login.</p>
            <span className="result"><svg><use href="#i-up"/></svg>+20% digital onboarding</span>
          </article>
          <article className="work feature">
            <div className="client">YaraConnect · Kenya</div>
            <h3>Mpesa payment integration</h3>
            <p>Added mobile money payments so farmers in Kenya can pay through Mpesa, extending Yara’s e-commerce reach into East Africa.</p>
            <span className="result"><svg><use href="#i-up"/></svg>New market: East Africa</span>
          </article>
          <article className="work">
            <div className="client">YaraConnect</div>
            <h3>SAP SunSystem integration</h3>
            <p>Connected SAP SunSystem and Infor for inventory and dealer ordering.</p>
            <span className="result">Real-time stock visibility</span>
          </article>
          <article className="work">
            <div className="client">Workflow Manager</div>
            <h3>Temporal orchestration</h3>
            <p>Designed and integrated Temporal to run long-running business processes across microservices.</p>
            <span className="result">Fault-tolerant workflows</span>
          </article>
          <article className="work">
            <div className="client">Deutsche Bank</div>
            <h3>Wealth management portal</h3>
            <p>Led the Deutsche Wealth Online front-end revamp and built Node.js and Falcor middleware.</p>
            <span className="result">&minus;30% API response time</span>
          </article>
          <article className="work wide">
            <div className="client">ServiceNow ITSM</div>
            <h3>Portal enhancement</h3>
            <p>Consolidated legacy tools into streamlined portals using ITIL best practices.</p>
            <span className="result">&minus;20% ticket resolution time</span>
          </article>
          <article className="work wide">
            <div className="client">UOB Bank</div>
            <h3>BIBPlus e-banking</h3>
            <p>Led the squad delivering SSO login and the Global Overview Dashboard for corporate clients.</p>
            <span className="result">Zero-rollback releases</span>
          </article>
        </div>
      </div>
    </section>
  );
}
