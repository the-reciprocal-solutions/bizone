import { COMPANY, CONTACT } from "../../data/site.js";
import { LEGAL } from "../../data/legal.js";
import "./LegalPage.css";

// Structure only: the final legal text must come from the company's legal adviser.
export default function LegalPage({ kind }) {
  const page = LEGAL[kind];
  return (
    <main className="section legal-page">
      <article className="legal">
        <a href="#top" className="btn btn--outline legal__back">← Back to BizOne</a>
        <h1>{page.title}</h1>
        <p className="mute">{CONTACT.site}/{page.path} · {COMPANY.name} · Last updated: to be set at launch</p>
        <ol>
          {page.sections.map((s) => (
            <li key={s}>
              <b>{s}</b>
              <span className="mute">Section text to be provided by the legal team.</span>
            </li>
          ))}
        </ol>
        <p>
          Questions? Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or call{" "}
          <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a>.
        </p>
      </article>
    </main>
  );
}
