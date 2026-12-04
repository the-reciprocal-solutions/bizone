import Icon from "../../components/ui/Icon.jsx";
import { LogoMark } from "../../components/ui/Logo.jsx";
import { BYLINE, COMPANY, CONTACT, CTA } from "../../data/site.js";
import "./ClosingCTA.css";

export default function ClosingCTA({ onBookCall }) {
  return (
    <section className="closing on-dark">
      <div className="closing__inner" data-reveal>
        <LogoMark size={68} />
        <h2>Your business deserves <em>one clear view.</em></h2>
        <p>Stop running it across Tally, Excel and registers. Book a free call, and our team will take care of the switch, the setup and the training.</p>
        <div className="closing__ctas">
          <button className="btn btn--gold btn--lg" onClick={onBookCall}><Icon name="phone" size={19} /> {CTA.primary}</button>
          <a className="btn btn--outline-light btn--lg" href={`tel:${CONTACT.phoneRaw}`}>Call {CONTACT.phone}</a>
        </div>
        <a className="closing__by" href={COMPANY.url} target="_blank" rel="noopener">BizOne · <b>{BYLINE}</b></a>
      </div>
    </section>
  );
}
