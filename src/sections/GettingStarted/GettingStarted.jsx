import SectionHead from "../../components/ui/SectionHead.jsx";
import { START_STEPS } from "../../data/why.js";
import "./GettingStarted.css";

export default function GettingStarted() {
  return (
    <section className="section start">
      <div className="wrap">
        <SectionHead center eyebrow="How to start" title={<>Getting started is <em>simple.</em></>} />
        <ol className="start__steps">
          {START_STEPS.map((s, i) => (
            <li key={s.title} data-reveal style={{ transitionDelay: `${i * 100}ms` }}>
              <span className="start__n">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
