import { useEffect } from "react";
import { COMPANY, CONTACT } from "../../data/site.js";
import { LEGAL } from "../../data/legal.js";
import "./LegalPage.css";

// Sections with a body show full text; plain-string sections are placeholders awaiting legal text.
export default function LegalPage({ kind }) {
  const page = LEGAL[kind];

  useEffect(() => {
    const prev = document.title;
    document.title = `${page.title} | BizOne`;
    return () => { document.title = prev; };
  }, [page.title]);

  return (
    <main className="section legal-page">
      <article className="legal">
        <a href="#top" className="btn btn--outline legal__back">← Back to BizOne</a>
        <h1>{page.title}</h1>
        <p className="mute">{CONTACT.site}/#{page.path} · {COMPANY.name} · Last updated: {page.updated}</p>
        {page.intro && <p className="legal__intro">{page.intro}</p>}
        <ol>
          {page.sections.map((s) => {
            const heading = typeof s === "string" ? s : s.heading;
            return (
              <li key={heading}>
                <b>{heading}</b>
                {typeof s === "string"
                  ? <span className="mute">Section text to be provided by the legal team.</span>
                  : s.body.map((p, i) => <p key={i}>{p}</p>)}
              </li>
            );
          })}
        </ol>
        <p>
          Questions? Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or call{" "}
          <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a>.
        </p>
      </article>
    </main>
  );
}
