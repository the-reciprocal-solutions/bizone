import { useState } from "react";
import Icon from "../../components/ui/Icon.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";
import useCycle from "../../hooks/useCycle.js";
import { MIGRATION_SOURCES, MIGRATION_STEPS, ONBOARDING_PILLARS } from "../../data/migration.js";
import "./Migration.css";

export default function Migration({ onPlanSwitch }) {
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useCycle(MIGRATION_STEPS.length, 2600, paused);

  return (
    <section className="section" id="migration">
      <div className="wrap">
        <SectionHead
          eyebrow="Migration · Onboarding · Staff training"
          title={<>We don't just give you software. <em>We get you started.</em></>}
          lead="From your first call to your team's first day on BizOne, our people do the work with you. That's our promise to every business we onboard."
        />

        <div className="pillars">
          {ONBOARDING_PILLARS.map((p, i) => (
            <article className="pillar" key={p.title} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="pillar__top">
                <span className="pillar__icon"><Icon name={p.icon} size={24} /></span>
                <span className="pillar__num">0{i + 1}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <ul className="ticks">
                {p.points.map((pt) => <li key={pt}><Icon name="check" size={16} />{pt}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <div className="journey on-dark" data-reveal>
          <div className="journey__steps" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <h3>Your switch in 4 steps</h3>
            <ol>
              {MIGRATION_STEPS.map((s, i) => (
                <li key={s.title} className={i === active ? "is-active" : ""} onMouseEnter={() => setActive(i)}>
                  <span className="journey__n">{i + 1}</span>
                  <div><b>{s.title}</b><p>{s.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="journey__side">
            <h3>We move data from</h3>
            <div className="journey__sources">{MIGRATION_SOURCES.map((s) => <span key={s}>{s}</span>)}</div>
            <div className="journey__help">
              <b>Any other migration difficulty, or need BizOne customised for your business?</b>
              <p>We're here to help. Tell us how your business works and our team will plan it with you.</p>
            </div>
            <button className="btn btn--gold btn--lg" onClick={onPlanSwitch}>Plan my switch <Icon name="arrow" size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
