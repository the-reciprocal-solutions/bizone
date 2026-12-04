import Icon from "../../components/ui/Icon.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";
import { FAQS } from "../../data/faq.js";
import "./FAQ.css";

export default function FAQ() {
  return (
    <section className="section section--ivory" id="faq">
      <div className="wrap faq">
        <SectionHead center eyebrow="FAQ" title={<>Questions business owners <em>ask us.</em></>} />
        <div className="faq__list">
          {FAQS.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}<span className="faq__icon"><Icon name="plus" size={18} /></span></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
