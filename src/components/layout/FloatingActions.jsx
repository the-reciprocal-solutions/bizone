import { useEffect, useState } from "react";
import Icon from "../ui/Icon.jsx";
import { CONTACT, CTA, WHATSAPP_URL } from "../../data/site.js";
import "./FloatingActions.css";

// Desktop: floating "Book a free call" + WhatsApp button. Mobile: a fixed bottom action bar.
export default function FloatingActions({ visible, onBookCall }) {
  // The desktop "Book a free call" pill appears once the visitor scrolls past the hero (the hero has its own buttons).
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;
  return (
    <>
      {pastHero && <button className="btn btn--gold fab-call" onClick={onBookCall}>
        <Icon name="phone" size={18} /> {CTA.primary}
      </button>}
      <a className="fab-wa" href={WHATSAPP_URL} target="_blank" rel="noopener" aria-label={`Chat on WhatsApp ${CONTACT.whatsapp}`}>
        <Icon name="whatsapp" size={30} />
      </a>

      <div className="mobile-bar" role="region" aria-label="Quick contact">
        <a className="mobile-bar__icon" href={`tel:${CONTACT.phoneRaw}`} aria-label={`Call ${CONTACT.phone}`}>
          <Icon name="phone" size={20} /><span>Call</span>
        </a>
        <a className="mobile-bar__icon mobile-bar__icon--wa" href={WHATSAPP_URL} target="_blank" rel="noopener" aria-label={`WhatsApp ${CONTACT.whatsapp}`}>
          <Icon name="whatsapp" size={22} /><span>WhatsApp</span>
        </a>
        <button className="btn btn--gold mobile-bar__cta" onClick={onBookCall}>{CTA.primary}</button>
      </div>
    </>
  );
}
