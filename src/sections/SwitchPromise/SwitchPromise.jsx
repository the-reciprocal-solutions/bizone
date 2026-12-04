import Icon from "../../components/ui/Icon.jsx";
import { SWITCH_PROMISE } from "../../data/migration.js";
import "./SwitchPromise.css";

// Customer-facing version of the migration promise (BizOne's main differentiator), right under the hero.
export default function SwitchPromise({ onPlanSwitch }) {
  return (
    <section className="switch" aria-label="We handle your switch to BizOne">
      <div className="switch__inner" data-reveal>
        <div className="switch__copy">
          <span className="badge"><Icon name="sparkle" size={14} /> Done-for-you switch</span>
          <h2>Moving from Tally or Excel? <em>Relax.</em> We handle everything.</h2>
          <p>
            Our team moves all your data, sets up BizOne the way your business works and trains your staff.
            You start working from day one, without losing a single record.
          </p>
        </div>
        <ol className="switch__steps">
          {SWITCH_PROMISE.map((s, i) => (
            <li key={s.title}>
              <span className="switch__icon"><Icon name={s.icon} size={22} /><i>{i + 1}</i></span>
              <div><b>{s.title}</b><span>{s.text}</span></div>
            </li>
          ))}
        </ol>
        <div className="switch__cta">
          <button className="btn btn--navy btn--lg" onClick={onPlanSwitch}>Plan my switch <Icon name="arrow" size={18} /></button>
          <span>Talk to our migration team on a free call.</span>
        </div>
      </div>
    </section>
  );
}
