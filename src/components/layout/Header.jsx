import { useEffect, useState } from "react";
import Icon from "../ui/Icon.jsx";
import { LogoMark, Wordmark } from "../ui/Logo.jsx";
import { CTA, NAV_LINKS } from "../../data/site.js";
import "./Header.css";

export default function Header({ onBookCall }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const close = () => setMenuOpen(false);
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("hashchange", close);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("hashchange", close);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className={"site-header" + (scrolled ? " is-scrolled" : "")} id="top">
      <div className="site-header__inner">
        <div className="brand">
          <a className="brand__home" href="#top" aria-label="BizOne home">
            <LogoMark size={36} />
          </a>
          <a href="#top" className="brand__name" tabIndex={-1}><Wordmark /></a>
        </div>

        <nav className={"site-nav" + (menuOpen ? " is-open" : "")} aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className={l.highlight ? "is-highlight" : undefined}>{l.label}</a>
          ))}
          <button className="btn btn--gold site-nav__cta" onClick={() => { setMenuOpen(false); onBookCall(); }}>{CTA.primary}</button>
        </nav>

        <button className="btn btn--gold site-header__cta" onClick={onBookCall}>
          <Icon name="phone" size={18} /> {CTA.primary}
        </button>
        <button className="menu-btn" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name={menuOpen ? "x" : "menu"} size={22} />
        </button>
      </div>
    </header>
  );
}
