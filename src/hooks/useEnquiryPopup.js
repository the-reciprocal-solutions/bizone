import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "bizone-enquiry-popup-shown";
const SCROLL_TRIGGER = 0.45; // open when the visitor has explored ~half the page
const TIME_TRIGGER_MS = 35000; // or after 35 seconds on the page

function markShown() {
  try { sessionStorage.setItem(STORAGE_KEY, "1"); } catch { /* storage may be blocked */ }
}
function wasShown() {
  try { return sessionStorage.getItem(STORAGE_KEY) === "1"; } catch { return false; }
}

// Controls the enquiry pop-up. Any CTA opens it with a preset key (see ENQUIRY_PRESETS in data/site.js);
// it also opens by itself once per visit while the visitor is exploring.
export default function useEnquiryPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [presetKey, setPresetKey] = useState("demo");
  const shown = useRef(false);

  const openEnquiry = useCallback((key = "demo") => {
    shown.current = true;
    markShown();
    setPresetKey(key);
    setIsOpen(true);
  }, []);
  const closeEnquiry = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (wasShown()) return undefined;
    const fire = () => {
      if (shown.current) return;
      shown.current = true;
      markShown();
      setPresetKey("auto");
      setIsOpen(true);
    };
    const onScroll = () => {
      const ratio = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
      if (ratio > SCROLL_TRIGGER) fire();
    };
    const timer = setTimeout(fire, TIME_TRIGGER_MS);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return { isOpen, presetKey, openEnquiry, closeEnquiry };
}
