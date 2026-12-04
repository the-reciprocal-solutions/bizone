import Icon from "../../components/ui/Icon.jsx";
import EnquiryForm from "../../components/enquiry/EnquiryForm.jsx";
import { COMPANY, CONTACT, WHATSAPP_URL } from "../../data/site.js";
import "./BookCall.css";

const ON_THE_CALL = [
  "Understand how you run your business today",
  "Show you BizOne for your type of business",
  "Plan your data migration and staff training",
];

export default function BookCall() {
  return (
    <section className="section book on-dark" id="contact">
      <div className="wrap book__grid">
        <div className="book__copy" data-reveal>
          <span className="eyebrow">Book a free call</span>
          <h2>Let's talk about <em>your business.</em></h2>
          <p className="lead">A 15-minute call with our team. No obligation, no hard selling.</p>
          <h3>On the call, we will:</h3>
          <ul className="ticks">
            {ON_THE_CALL.map((t) => <li key={t}><Icon name="check" size={17} />{t}</li>)}
          </ul>
          <div className="book__contact">
            <a href={`tel:${CONTACT.phoneRaw}`}><Icon name="phone" size={18} />{CONTACT.phone}</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener"><Icon name="whatsapp" size={18} />WhatsApp: {CONTACT.whatsapp}</a>
            <a href={`mailto:${CONTACT.email}`}><Icon name="mail" size={18} />{CONTACT.email}</a>
          </div>
          <a className="book__by" href={COMPANY.url} target="_blank" rel="noopener">
            BizOne is a product by <b>{COMPANY.name}</b>
          </a>
        </div>
        <div className="book__panel" data-reveal>
          <EnquiryForm idPrefix="inline-" formName="Book a call section" />
        </div>
      </div>
    </section>
  );
}
