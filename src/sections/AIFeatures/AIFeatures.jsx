import { useState } from "react";
import Icon from "../../components/ui/Icon.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";
import useCycle from "../../hooks/useCycle.js";
import { AI_CONVERSATIONS, AI_FEATURES } from "../../data/features.js";
import "./AIFeatures.css";

function AIChatDemo() {
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useCycle(AI_CONVERSATIONS.length, 7000, paused);
  const c = AI_CONVERSATIONS[index];

  return (
    <div className="ai-chat" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} data-reveal>
      <div className="ai-chat__head">
        <span className="ai-chat__logo"><Icon name="sparkle" size={18} /></span>
        <div><b>BizOne AI</b><small>Answers from your own business data</small></div>
      </div>

      <div className="ai-chat__body" key={index} aria-live="polite">
        <p className="ai-q">{c.q}</p>
        <div className="ai-typing" aria-hidden="true"><i /><i /><i /></div>
        <div className="ai-a">
          <p>{c.a}</p>
          <dl>{c.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <span className="ai-a__action"><Icon name="arrow" size={14} /> {c.action}</span>
        </div>
      </div>

      <div className="ai-chat__chips" role="group" aria-label="Try a question">
        {AI_CONVERSATIONS.map((conv, i) => (
          <button key={conv.q} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{conv.q}</button>
        ))}
      </div>
    </div>
  );
}

export default function AIFeatures() {
  return (
    <section className="section ai-section on-dark" id="ai">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="BizOne AI"
          title={<>A smart assistant that <em>knows your business.</em></>}
          lead="Ask questions in plain words and get answers from your own data. BizOne AI spots problems early and tells you what needs attention today."
        />
        <div className="ai-section__grid">
          <AIChatDemo />
          <div className="ai-features">
            {AI_FEATURES.map((f, i) => (
              <article key={f.title} className="ai-feature" data-reveal style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="ai-feature__icon"><Icon name={f.icon} size={20} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
