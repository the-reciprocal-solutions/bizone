import Icon from "../../components/ui/Icon.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";
import { CONTACT } from "../../data/site.js";
import { TALLY_COMPARE, TALLY_DATA } from "../../data/migration.js";
import "./TallySwitch.css";

// Dedicated "Tally to BizOne" section near the bottom of the page.
export default function TallySwitch({ onTallyCall }) {
  return (
    <section className="section tally" id="tally">
      <div className="wrap">
        <SectionHead
          eyebrow="Tally to BizOne"
          title={<>Using Tally? Switch to BizOne <em>without the stress.</em></>}
          lead="Your years of Tally data come with you. Our team moves it, checks every balance with you and trains your staff, so the switch is smooth."
        />

        <div className="tally__grid">
          <div className="tally-compare" data-reveal>
            <div className="tally-compare__head">
              <span>Today: Tally + Excel + registers</span>
              <span>With BizOne</span>
            </div>
            {TALLY_COMPARE.map(([before, after]) => (
              <div className="tally-compare__row" key={before}>
                <p className="tally-compare__before"><Icon name="x" size={15} />{before}</p>
                <p className="tally-compare__after"><Icon name="check" size={16} />{after}</p>
              </div>
            ))}
          </div>

          <aside className="tally-card on-dark" data-reveal>
            <span className="badge"><Icon name="swap" size={14} /> Done by our team</span>
            <h3>What we move from Tally</h3>
            <ul className="ticks">
              {TALLY_DATA.map((d) => <li key={d}><Icon name="check" size={16} />{d}</li>)}
            </ul>
            <div className="tally-card__note">
              <Icon name="shield" size={20} />
              <p><b>No rush, no risk.</b> Keep Tally running until you're comfortable. We switch over on a date that suits you.</p>
            </div>
            <div className="tally-card__ctas">
              <button className="btn btn--gold btn--lg" onClick={onTallyCall}><Icon name="phone" size={18} /> Book my Tally switch call</button>
              <a className="btn btn--outline-light" href={`tel:${CONTACT.phoneRaw}`}>Call {CONTACT.phone}</a>
            </div>
          </aside>
        </div>
        <p className="tally__tm">Tally is a trademark of its respective owner. BizOne is not affiliated with Tally Solutions.</p>
      </div>
    </section>
  );
}
