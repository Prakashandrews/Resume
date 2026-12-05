import CopyEmail from "./CopyEmail";
import { EMAIL, LINKEDIN_URL } from "@/lib/site";

export default function Contact() {
  return (
    <div className="wrap">
      <div className="contact reveal" id="contact">
        <div>
          <h2>Let’s build something reliable together</h2>
          <p>I’m open to technical leadership, delivery management and AI engineering roles in Singapore and beyond. The fastest way to reach me is email.</p>
        </div>
        <div className="contact-links">
          <a className="clink" href={`mailto:${EMAIL}`}><i><svg><use href="#i-mail"/></svg></i><span><small>Email</small>{EMAIL}</span><span className="go">Send &rarr;</span></a>
          <a className="clink" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><i><svg><use href="#i-in"/></svg></i><span><small>LinkedIn</small>in/prakash-ms</span><span className="go">Open &rarr;</span></a>
          <CopyEmail />
        </div>
      </div>
    </div>
  );
}
