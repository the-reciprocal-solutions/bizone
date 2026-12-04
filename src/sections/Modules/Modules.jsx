import Icon from "../../components/ui/Icon.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";
import { MODULES } from "../../data/modules.js";
import "./Modules.css";

function ModuleCard({ module, index }) {
  return (
    <article className="module" data-reveal style={{ transitionDelay: `${(index % 4) * 60}ms` }}>
      <span className="module__icon"><Icon name={module.icon} size={22} /></span>
      <h3>{module.name}</h3>
      <p>{module.line}</p>
      <ul>{module.points.map((p) => <li key={p}>{p}</li>)}</ul>
    </article>
  );
}

export default function Modules({ onBookCall }) {
  return (
    <section className="section section--ivory" id="modules">
      <div className="wrap">
        <SectionHead
          eyebrow="12 connected modules"
          title={<>Everything your business needs, in <em>one place.</em></>}
          lead="Billing and accounts, people and payroll, customers and dues, buying and stock. Start with what you need today and add the rest as you grow."
        />
        <div className="modules__grid">
          {MODULES.map((m, i) => <ModuleCard key={m.name} module={m} index={i} />)}
        </div>
        <div className="modules__more" data-reveal>
          <p>Not sure which modules you need? <b>We'll suggest the right setup on a free call.</b></p>
          <button className="btn btn--navy" onClick={onBookCall}>Book a free call <Icon name="arrow" size={18} /></button>
        </div>
      </div>
    </section>
  );
}
