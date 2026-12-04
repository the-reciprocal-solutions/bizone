import Icon from "../../components/ui/Icon.jsx";
import { LogoMark } from "../../components/ui/Logo.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";
import { WHATSAPP_ALERTS, WHATSAPP_CHAT } from "../../data/features.js";
import "./WhatsAppAlerts.css";

function Bubble({ msg, i }) {
  return (
    <div className={`bubble bubble--${msg.kind}`} style={{ "--i": i }}>
      {msg.kind === "report" && (
        <>
          <b>{msg.title}</b>
          <dl>{msg.lines.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </>
      )}
      {msg.kind === "text" && <p>{msg.text}</p>}
      {msg.kind === "file" && (
        <div className="bubble__file">
          <span>PDF</span>
          <div><b>{msg.name}</b><small>{msg.meta}</small></div>
        </div>
      )}
      <time>{msg.time} <Icon name="check" size={13} /></time>
    </div>
  );
}

export default function WhatsAppAlerts() {
  return (
    <section className="section wa-section" id="whatsapp">
      <div className="wrap wa-section__grid">
        <div>
          <SectionHead
            eyebrow="Auto WhatsApp alerts & reports"
            title={<>Your business report, <em>on WhatsApp</em>, every day.</>}
            lead="No need to open the software to know how the day went. BizOne sends the numbers that matter to you, and polite payment reminders to your customers, automatically."
          />
          <ul className="wa-list">
            {WHATSAPP_ALERTS.map((a, i) => (
              <li key={a.title} data-reveal style={{ transitionDelay: `${i * 50}ms` }}>
                <span className="wa-list__icon"><Icon name={a.icon} size={19} /></span>
                <div>
                  <b>{a.title}</b>
                  <p>{a.text}</p>
                </div>
                <em>{a.when}</em>
              </li>
            ))}
          </ul>
        </div>

        <div className="phone-wrap">
          <div className="phone" aria-label="Example WhatsApp alerts from BizOne">
            <div className="phone__bar">
              <span className="phone__avatar"><LogoMark size={22} /></span>
              <div><b>BizOne Alerts</b><small>Business account</small></div>
              <Icon name="whatsapp" size={20} />
            </div>
            <div className="phone__chat" data-reveal>
              <span className="phone__day">Today</span>
              {WHATSAPP_CHAT.map((m, i) => <Bubble key={i} msg={m} i={i} />)}
            </div>
            <div className="phone__input"><span>Reply "REPORT" for this month's summary</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
