import { useState } from "react";
import Icon from "../../components/ui/Icon.jsx";
import SectionHead from "../../components/ui/SectionHead.jsx";
import { AMC, FREE, PLANS, totals } from "../../data/pricing.js";
import "./Pricing.css";

const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

export default function Pricing({ onChoose }) {
  const [years, setYears] = useState(5);
  const rows = totals(years);
  const max = Math.max(...rows.map((r) => r[1]));
  const best = Math.min(...rows.map((r) => r[1]));
  const winner = rows.find((r) => r[1] === best);

  return (
    <section className="section section--ivory" id="pricing">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="Pricing"
          title={<>Simple plans. <em>Bigger savings</em> the longer you stay.</>}
          lead="Prices are per user and include 18% GST. Every plan includes all modules, with no setup fee and no hidden charges."
        />

        <div className="plans">
          {PLANS.map((p, i) => {
            const save = p.save;
            return (
              <article key={p.key} className={"plan" + (p.hot ? " plan--hot" : "")} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                {p.tag && <span className={"plan__tag" + (p.hot ? "" : " plan__tag--navy")}>{p.tag}</span>}
                <h3>{p.name}</h3>
                <p className="plan__note">{p.note}</p>
                <p className="plan__was">{p.was ? <s>{inr(p.was)}</s> : " "}</p>
                <p className="plan__price">{inr(p.price)}<small>{p.per}</small></p>
                <p className="plan__base">{p.breakdown}</p>
                <p className={"plan__save" + (save ? "" : " plan__save--none")}>
                  {save ? <>You save {inr(save)} ({p.pct}% off)</> : "Pay month to month"}
                </p>
                <ul>{p.feats.map((f) => <li key={f}><Icon name="check" size={16} /> {f}</li>)}</ul>
                <button className={"btn " + (p.hot ? "btn--gold" : "btn--outline")} onClick={() => onChoose(p.key)}>Choose {p.name}</button>
              </article>
            );
          })}
        </div>

        <div className="calc" data-reveal>
          <div className="calc__head">
            <h3>How much will one user cost over the years?</h3>
            <label className="calc__years">
              <span>Years of use</span>
              <input type="range" min="1" max="10" value={years} onChange={(e) => setYears(+e.target.value)} aria-label="Years of use" />
              <output>{years} {years > 1 ? "years" : "year"}</output>
            </label>
          </div>
          {rows.map(([name, v]) => (
            <div key={name} className={"calc__row" + (v === best ? " is-best" : "")}>
              <b>{name}</b>
              <div className="calc__bar"><i style={{ width: `${(v / max) * 100}%` }} /></div>
              <span>{inr(v)}</span>
            </div>
          ))}
          <p className="calc__verdict">
            Best for {years} {years > 1 ? "years" : "year"}: <strong>{winner[0]}</strong>
            {rows[0][1] - best > 0 && <> · you save {inr(rows[0][1] - best)} compared to paying monthly</>}
          </p>
          <p className="calc__fine">Per user, including GST. Lifetime: ₹42,480 one-time covers the first 3 years, then AMC of {inr(AMC)}/year.</p>
        </div>

        <div className="free" data-reveal>
          <strong>Free with every plan:</strong>
          <div className="chips">{FREE.map((f) => <span key={f}>{f}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
