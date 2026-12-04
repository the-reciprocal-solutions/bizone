import { ICONS, WHATSAPP_PATH } from "./icons.js";

export default function Icon({ name, size = 22, className }) {
  if (name === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className={className}>
        <path d={WHATSAPP_PATH} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={ICONS[name] || ICONS.check} />
    </svg>
  );
}
