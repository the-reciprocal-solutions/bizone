// Standard section heading: gold eyebrow, serif title (may contain <em>), optional lead text.
export default function SectionHead({ eyebrow, title, lead, center = false }) {
  return (
    <div className={"shead" + (center ? " shead--center" : "")} data-reveal>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}
