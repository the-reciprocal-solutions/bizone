import Icon from "../../components/ui/Icon.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";
import { AUDIENCE, WHY } from "../../data/why.js";
import "./WhyBizOne.css";

export default function WhyBizOne() {
  return (
    <section className="section section--ivory" id="why">
      <div className="wrap">
        <SectionHead
          eyebrow="Why BizOne"
          title={<>Why growing businesses choose <em>BizOne.</em></>}
          lead="Built for owners who want one clear view of their business, without the IT headache."
        />
        <div className="why__grid">
          {WHY.map((w, i) => (
            <article key={w.title} className="why" data-reveal style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
              <span className="why__icon"><Icon name={w.icon} size={22} /></span>
              <div>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="audience" data-reveal>
          <h3>Made for every kind of business</h3>
          <div className="chips">{AUDIENCE.map((a) => <span key={a}>{a}</span>)}</div>
          <p className="audience__places"><Icon name="pin" size={17} /> From Chennai to Coimbatore, Madurai to Tiruppur, and across India.</p>
        </div>
      </div>
    </section>
  );
}
