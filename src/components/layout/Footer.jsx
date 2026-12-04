import { LogoMark, Wordmark } from "../ui/Logo.jsx";
import { COMPANY, CONTACT } from "../../data/site.js";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <a className="site-footer__logo" href="#top"><LogoMark size={36} /><Wordmark /></a>
          <p>One platform for everything. The all-in-one business platform for growing SMEs in Tamil Nadu and across India.</p>
          <a className="site-footer__by" href={COMPANY.url} target="_blank" rel="noopener">
            <span>A product by</span>
            <b>{COMPANY.legalName}</b>
          </a>
        </div>
        <div>
          <h4>Product</h4>
          <a href="#modules">Modules</a>
          <a href="#whatsapp">WhatsApp alerts</a>
          <a href="#ai">BizOne AI</a>
          <a href="#migration">Migration & training</a>
          <a href="#tally">Tally to BizOne</a>
        </div>
        <div>
          <h4>Contact</h4>
          <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={COMPANY.url} target="_blank" rel="noopener">{COMPANY.urlLabel}</a>
        </div>
        <div>
          <h4>Legal</h4>
          <a href="#terms">Terms & Conditions</a>
          <a href="#privacy-policy">Privacy Policy</a>
        </div>
      </div>
      <div className="wrap site-footer__bar">
        <span>© {new Date().getFullYear()} {COMPANY.legalName} All rights reserved.</span>
        <span>{CONTACT.site}</span>
      </div>
      <p className="wrap site-footer__note">Tally is a trademark of its respective owner. BizOne is not affiliated with Tally Solutions.</p>
    </footer>
  );
}
