import "./Logo.css";

// BizOne "Growth 1" mark: rising bars forming a "1" on a gold base.
export function LogoMark({ size = 38 }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label="BizOne logo">
      <rect x="14" y="70" width="22" height="36" rx="7" fill="#5fc8f5" />
      <rect x="42" y="48" width="22" height="58" rx="7" fill="#3d8bff" />
      <rect x="70" y="10" width="24" height="96" rx="7" fill="#2f6bff" />
      <path d="M78 18 L58 34" stroke="#2f6bff" strokeWidth="14" strokeLinecap="round" />
      <rect x="10" y="111" width="100" height="7" rx="3.5" fill="#f5b841" />
    </svg>
  );
}

export function Wordmark({ dark = true }) {
  return (
    <span className={"wordmark" + (dark ? " wordmark--dark" : "")}>
      Biz<b>One</b>
    </span>
  );
}
