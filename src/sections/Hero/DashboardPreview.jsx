import { useState } from "react";
import Icon from "../../components/ui/Icon.jsx";
import { LogoMark } from "../../components/ui/Logo.jsx";
import useCountUp from "../../hooks/useCountUp.js";
import useCycle from "../../hooks/useCycle.js";
import { BRANCHES, BUSINESSES, FEED, GST_DUE, ROTATE_MS, WEEK_LABELS } from "../../data/dashboard.js";
import { formatINR, formatLakh, todayLabel } from "../../utils/format.js";
import "./Dashboard.css";

const round100 = (n) => Math.round(n / 100) * 100;

// Builds the figures for one business + branch from the base numbers.
function figuresFor(biz, branch) {
  const s = biz.scale;
  const sales = round100(branch.sales * s);
  const collected = round100(branch.collected * s);
  const upi = round100(collected * branch.upiShare);
  return {
    sales,
    collected,
    upi,
    cash: collected - upi,
    dues: round100(branch.dues * s),
    overdue: Math.max(2, Math.round(branch.overdue * Math.sqrt(s))),
    gst: round100(branch.gst * s),
    week: biz.trend.map((t) => round100(sales * t)),
    staffIn: Math.round(biz.staff[0] * branch.share) || 1,
    staffAll: Math.round(biz.staff[1] * branch.share) || 1,
  };
}

function fillFeed(text, biz, f) {
  return text
    .replace("{amount}", formatINR(round100(f.sales * 0.34)))
    .replace("{customer}", biz.customer)
    .replace("{item}", biz.item)
    .replace("{staff}", `${f.staffIn} of ${f.staffAll}`)
    .replace("{invoiceTo}", biz.invoiceTo);
}

function Kpi({ label, value, note, tone, icon }) {
  const shown = useCountUp(value);
  return (
    <div className="kpi">
      <span className="kpi__label"><Icon name={icon} size={15} />{label}</span>
      <strong className="kpi__value">{formatINR(shown)}</strong>
      {note && <span className={"kpi__note" + (tone ? ` kpi__note--${tone}` : "")}>{note}</span>}
    </div>
  );
}

// Owner's-eye view of BizOne. It rotates through different SME verticals (textiles, trading, retail,
// distribution, manufacturing...), and every figure, chart and activity changes to match that business.
export default function DashboardPreview() {
  const [branchKey, setBranchKey] = useState("main");
  const [hovering, setHovering] = useState(false);
  const [bizIndex, setBizIndex] = useCycle(BUSINESSES.length, ROTATE_MS, hovering);
  const [feedIndex] = useCycle(FEED.length, 2600, hovering);

  const biz = BUSINESSES[bizIndex];
  const f = figuresFor(biz, BRANCHES[branchKey]);
  const max = Math.max(...f.week);
  const visibleFeed = [0, 1, 2].map((k) => (feedIndex - k + FEED.length) % FEED.length);

  return (
    <div className={"dash-stage" + (hovering ? " is-paused" : "")} onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
      <div className="dash" aria-label="BizOne owner dashboard preview with sample businesses and figures">
        <div className="dash__top">
          <LogoMark size={22} />
          <b>BizOne</b>
          <span className="dash__date">{todayLabel()}</span>
          <span className="dash__live"><i />Live</span>
        </div>

        <div className="verticals" role="tablist" aria-label="Example businesses">
          {BUSINESSES.map((x, i) => (
            <button
              key={x.vertical}
              type="button"
              role="tab"
              aria-selected={i === bizIndex}
              className={i === bizIndex ? "is-active" : ""}
              onClick={() => setBizIndex(i)}
            >
              <Icon name={x.icon} size={14} />
              {x.vertical}
              {i === bizIndex && <i key={bizIndex} className="verticals__progress" style={{ animationDuration: `${ROTATE_MS}ms` }} />}
            </button>
          ))}
        </div>

        <div className="dash__hello">
          <div className="dash__biz" key={bizIndex}>
            <small>Vanakkam, {biz.owner} 👋</small>
            <strong>{biz.name}</strong>
            <span className="dash__biztag"><Icon name="pin" size={12} />{biz.type} · {biz.city}</span>
          </div>
          <div className="seg" role="group" aria-label="Choose branch">
            {Object.entries(BRANCHES).map(([key, br]) => (
              <button key={key} type="button" aria-pressed={key === branchKey} onClick={() => setBranchKey(key)}>{br.label}</button>
            ))}
          </div>
        </div>

        <div className="kpis">
          <Kpi icon="rupee" label="Today's sales" value={f.sales} note={`▲ ${biz.salesChange}% vs yesterday`} tone="up" />
          <Kpi icon="wallet" label="Collected today" value={f.collected} note={`UPI ${formatLakh(f.upi)} · Cash ${formatLakh(f.cash)}`} />
          <Kpi icon="bell" label="Customers owe you" value={f.dues} note={`${f.overdue} bills overdue`} tone="warn" />
          <Kpi icon="receipt" label="GST payable (Nov)" value={f.gst} note={`Due ${GST_DUE}`} />
        </div>

        <div className="dash__row">
          <div className="dash__card dash__chart">
            <div className="dash__cardhead"><b>Sales, last 7 days</b><span>{formatLakh(f.week.reduce((a, c) => a + c, 0))}</span></div>
            <div className="bars">
              {f.week.map((v, i) => (
                <div className="bar" key={i} title={`${WEEK_LABELS[i]}: ${formatINR(v)}`}>
                  <div className={"bar__fill" + (i === f.week.length - 1 ? " is-today" : "")} style={{ height: `${Math.max(8, (v / max) * 100)}%` }} />
                  <span>{WEEK_LABELS[i]}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="dash__card dash__feed">
            <div className="dash__cardhead"><b>Live activity</b><span className="dash__pulse" /></div>
            <ul key={bizIndex}>
              {visibleFeed.map((i) => {
                const item = FEED[i];
                return (
                  <li key={i} className={`feed-item feed-item--${item.tone}`}>
                    <span className="feed-item__icon"><Icon name={item.icon} size={15} /></span>
                    <div><p>{fillFeed(item.text, biz, f)}</p><small>{fillFeed(item.meta, biz, f)}</small></div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className="dash-float dash-float--wa" aria-hidden="true">
        <span className="dash-float__icon"><Icon name="whatsapp" size={20} /></span>
        <div>
          <b>Daily report sent to {biz.owner}</b>
          <span>Sales {formatLakh(f.sales)} · Collected {formatLakh(f.collected)}</span>
        </div>
      </div>
      <div className="dash-float dash-float--ai" aria-hidden="true">
        <span className="dash-float__icon"><Icon name="sparkle" size={18} /></span>
        <div>
          <b>BizOne AI tip</b>
          <span>{f.overdue} bills overdue. {biz.customer} usually pays after one reminder.</span>
        </div>
      </div>
      <p className="dash-note">Sample businesses and figures for illustration. Tap a business type to explore.</p>
    </div>
  );
}
