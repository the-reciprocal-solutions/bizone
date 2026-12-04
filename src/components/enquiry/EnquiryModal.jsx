import { useEffect, useRef } from "react";
import Icon from "../ui/Icon.jsx";
import EnquiryForm from "./EnquiryForm.jsx";
import { CONTACT, ENQUIRY_PRESETS } from "../../data/site.js";

export default function EnquiryModal({ open, onClose, presetKey }) {
  const box = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => box.current?.querySelector("input:not(.hp)")?.focus({ preventScroll: true }), 60);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      clearTimeout(t);
    };
  }, [open, onClose]);

  if (!open) return null;
  const preset = ENQUIRY_PRESETS[presetKey] || ENQUIRY_PRESETS.demo;

  return (
    <div className="modal-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="enquiry-title" ref={box}>
        <div className="modal__head">
          <div>
            <span className="eyebrow">Free 15-minute call</span>
            <h3 id="enquiry-title">{preset.title}</h3>
            <p>{preset.intro}</p>
          </div>
          <button className="modal__close" onClick={onClose} aria-label="Close"><Icon name="x" size={20} /></button>
        </div>
        <div className="modal__body">
          <EnquiryForm key={presetKey} preset={preset} idPrefix="modal-" formName={preset.formName} />
          <p className="modal__alt">Prefer to talk now? Call <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a></p>
        </div>
      </div>
    </div>
  );
}
