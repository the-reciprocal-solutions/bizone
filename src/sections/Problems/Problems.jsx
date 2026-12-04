import Icon from "../../components/ui/Icon.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";
import { PROBLEMS } from "../../data/features.js";
import "./Problems.css";

export default function Problems() {
  return (
    <section className="section problems">
      <div className="wrap">
        <SectionHead
          eyebrow="Sound familiar?"
          title={<>Running a business on Tally, Excel and registers is <em>hard work.</em></>}
          lead="Most growing businesses juggle three or four tools and a lot of paper. BizOne brings it all into one place, and our team moves you over."
        />
        <div className="problems__grid">
          {PROBLEMS.map((p, i) => (
            <article className="problem" key={p.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="problem__icon"><Icon name={p.icon} size={22} /></span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
