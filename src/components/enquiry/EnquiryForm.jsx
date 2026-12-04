import { useEffect, useState } from "react";
import Icon from "../ui/Icon.jsx";
import { CALL_TIMES, COUNTRY_CODES, CURRENT_SYSTEMS } from "../../data/form.js";
import { validateEnquiry } from "../../utils/validation.js";
import { submitEnquiry } from "../../services/enquiry.js";
import "./Enquiry.css";

const EMPTY = { name: "", countryCode: "+91", phone: "", company: "", email: "", currentSystem: "", callTime: "Anytime", message: "", agree: false, website: "" };

// Used by the "Book a call" section and the pop-up. Every submission goes to the Google Sheet (services/enquiry.js).
export default function EnquiryForm({ preset, idPrefix, formName }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | failed | preview

  useEffect(() => {
    if (!preset) return;
    setValues((v) => ({
      ...v,
      message: v.message || preset.message || "",
      currentSystem: v.currentSystem || preset.system || "",
    }));
  }, [preset]);

  const update = (key) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      document.getElementById(idPrefix + firstError)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await submitEnquiry(values, formName);
      setStatus("done");
    } catch (err) {
      setStatus(err && err.preview ? "preview" : "failed");
    }
  };

  if (status === "done") {
    const when = values.callTime === "Anytime" ? "" : ` in the ${values.callTime.split(" (")[0].toLowerCase()}`;
    return (
      <div className="form-done" role="status">
        <div className="form-done__tick"><Icon name="check" size={30} /></div>
        <h3>Thank you, {values.name.trim().split(" ")[0]}!</h3>
        <p className="mute">Our team will call you{when} within one working day on {values.countryCode} {values.phone}.</p>
      </div>
    );
  }

  const field = (key, label, input, { required, full, hint } = {}) => (
    <div className={"field" + (full ? " field--full" : "") + (errors[key] ? " has-error" : "")}>
      <label htmlFor={idPrefix + key}>
        {label}{required ? <i aria-hidden="true"> *</i> : <span className="field__opt"> (optional)</span>}
      </label>
      {input}
      {hint && !errors[key] && <span className="field__hint">{hint}</span>}
      {errors[key] && <span className="field__error">{errors[key]}</span>}
    </div>
  );

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      {/* spam trap: hidden from people, bots fill it */}
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={values.website} onChange={update("website")} />

      <div className="enquiry-form__grid">
        {field("name", "Your name",
          <input id={idPrefix + "name"} value={values.name} onChange={update("name")} autoComplete="name" maxLength={60} aria-invalid={!!errors.name} />,
          { required: true })}
        {field("phone", "Mobile / WhatsApp number",
          <div className="phone-input">
            <select aria-label="Country code" value={values.countryCode} onChange={update("countryCode")}>
              {COUNTRY_CODES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input id={idPrefix + "phone"} value={values.phone} onChange={update("phone")} inputMode="tel" autoComplete="tel-national" placeholder="98765 43210" aria-invalid={!!errors.phone} />
          </div>,
          { required: true })}
        {field("company", "Business name",
          <input id={idPrefix + "company"} value={values.company} onChange={update("company")} autoComplete="organization" maxLength={80} aria-invalid={!!errors.company} />,
          { required: true })}
        {field("email", "Email",
          <input id={idPrefix + "email"} type="email" value={values.email} onChange={update("email")} autoComplete="email" aria-invalid={!!errors.email} />)}
        {field("currentSystem", "What do you use today?",
          <select id={idPrefix + "currentSystem"} value={values.currentSystem} onChange={update("currentSystem")}>
            <option value="">Select one</option>
            {CURRENT_SYSTEMS.map((c) => <option key={c}>{c}</option>)}
          </select>)}
        {field("callTime", "Best time to call",
          <select id={idPrefix + "callTime"} value={values.callTime} onChange={update("callTime")}>
            {CALL_TIMES.map((c) => <option key={c}>{c}</option>)}
          </select>)}
        {field("message", "Anything you'd like us to know?",
          <textarea id={idPrefix + "message"} value={values.message} onChange={update("message")} maxLength={520} rows={3} placeholder="e.g. 2 branches, 30 staff, using Tally for 8 years" />,
          { full: true })}
      </div>

      <div className={"consent" + (errors.agree ? " has-error" : "")}>
        <label htmlFor={idPrefix + "agree"}>
          <input id={idPrefix + "agree"} type="checkbox" checked={values.agree} onChange={update("agree")} />
          <span>I agree to the <a href="#terms">Terms & Conditions</a> and <a href="#privacy-policy">Privacy Policy</a>, and to be contacted by BizOne on call or WhatsApp.</span>
        </label>
        {errors.agree && <span className="field__error">{errors.agree}</span>}
      </div>

      {status === "failed" && <p className="form-failed" role="alert">We couldn't send your details just now. Please try again, or call or WhatsApp us directly.</p>}
      {status === "preview" && (
        <p className="form-preview" role="status">
          This is a preview copy of the page, so the form can't send from here. On thebizone.com your request is saved to our enquiry sheet and our team is alerted.
        </p>
      )}

      <button className="btn btn--gold btn--lg enquiry-form__submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : <><Icon name="phone" size={18} /> Book my free call</>}
      </button>
      <p className="enquiry-form__note"><Icon name="lock" size={14} /> Your details are safe with us. No spam, ever.</p>
    </form>
  );
}
