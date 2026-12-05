export default function Skills() {
  return (
    <section id="skills" className="reveal">
      <div className="wrap">
        <div className="head">
          <span className="eyebrow">Skills</span>
          <h2>Technical toolkit</h2>
        </div>
        <div className="skills">
          <div className="skill"><div className="sh"><i><svg><use href="#i-code"/></svg></i><h3>Frontend architecture</h3></div><div className="chips"><span>React.js</span><span>Next.js</span><span>TypeScript</span><span>JavaScript ES6+</span><span>Redux Toolkit</span><span>Zustand</span><span>Recoil</span><span>Material UI</span><span>Chakra UI</span><span>Tailwind CSS</span><span>Styled Components</span></div></div>
          <div className="skill"><div className="sh"><i><svg><use href="#i-server"/></svg></i><h3>Backend &amp; APIs</h3></div><div className="chips"><span>Node.js</span><span>Express.js</span><span>NestJS</span><span>REST</span><span>GraphQL</span><span>Apollo</span><span>Hasura</span><span>OAuth2</span><span>JWT</span><span>SSO</span><span>Singpass</span></div></div>
          <div className="skill"><div className="sh"><i><svg><use href="#i-cloud"/></svg></i><h3>Cloud &amp; DevOps</h3></div><div className="chips"><span>AWS Lambda</span><span>ECS/EKS</span><span>S3</span><span>CloudFront</span><span>AWS CDK</span><span>Docker</span><span>Kubernetes</span><span>Terraform</span><span>GitHub Actions</span><span>GitLab CI</span><span>Jenkins</span></div></div>
          <div className="skill"><div className="sh"><i><svg><use href="#i-check"/></svg></i><h3>Testing &amp; quality</h3></div><div className="chips"><span>Jest</span><span>React Testing Library</span><span>Cypress</span><span>Playwright</span><span>Webpack</span><span>Vite</span><span>ESBuild</span></div></div>
          <div className="skill"><div className="sh"><i><svg><use href="#i-phone"/></svg></i><h3>Mobile &amp; hybrid</h3></div><div className="chips"><span>React Native</span><span>Expo</span><span>Cordova</span><span>Fastlane</span></div></div>
          <div className="skill"><div className="sh"><i><svg><use href="#i-eye"/></svg></i><h3>Observability &amp; AI</h3></div><div className="chips"><span>Instana</span><span>Kibana</span><span>Claude (Anthropic)</span><span>AI-assisted design</span><span>AI documentation</span></div></div>
        </div>
      </div>
    </section>
  );
}
