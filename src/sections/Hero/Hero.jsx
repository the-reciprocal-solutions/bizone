import Icon from "../../components/ui/Icon.jsx";
import DashboardPreview from "./DashboardPreview.jsx";
import { CTA } from "../../data/site.js";
import "./Hero.css";

const TRUST = [
  { icon: "swap", text: "Data moved by our team" },
  { icon: "grad", text: "Full staff training" },
  { icon: "whatsapp", text: "WhatsApp alerts & reports" },
  { icon: "sparkle", text: "AI-powered insights" },
];

export default function Hero({ onBookCall, onTally }) {
  return (
    <section className="hero on-dark">
      <div className="hero__inner">
        <div className="hero__copy">
          <span className="hero__eyebrow"><Icon name="pin" size={16} /> Made for growing businesses in Tamil Nadu & across India</span>
          <h1>One platform for <em>everything</em> your business runs on.</h1>
          <p className="hero__lead">
            Billing, GST accounts, stock, staff, payroll and customer dues in one simple platform, with your daily business report on WhatsApp.
          </p>

          <button className="hero__switch" onClick={onTally}>
            <span className="hero__switch-tag">Still on Tally or Excel?</span>
            <span className="hero__switch-text">Our team moves your data, sets everything up and trains your staff.</span>
            <Icon name="arrow" size={18} />
          </button>

          <div className="hero__ctas">
            <button className="btn btn--gold btn--lg" onClick={onBookCall}>
              <Icon name="phone" size={19} /> {CTA.primary}
            </button>
            <a className="btn btn--outline-light btn--lg" href="#tally">See how switching works</a>
          </div>
          <p className="hero__note">{CTA.callNote}</p>
        </div>

        <DashboardPreview />
      </div>

      <ul className="hero__trust">
        {TRUST.map((t) => (
          <li key={t.text}><span><Icon name={t.icon} size={18} /></span>{t.text}</li>
        ))}
      </ul>
    </section>
  );
}
