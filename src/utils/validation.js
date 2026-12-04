// Returns an object of field -> error message. An empty object means the form is valid.
export function validateEnquiry(v) {
  const errors = {};

  const name = v.name.trim();
  if (name.length < 2 || name.length > 60) errors.name = "Please enter your name.";

  const digits = v.phone.replace(/\D/g, "");
  if (v.countryCode === "+91") {
    if (!/^[6-9]\d{9}$/.test(digits)) errors.phone = "Enter a valid 10-digit mobile number.";
  } else if (!/^\d{6,14}$/.test(digits)) {
    errors.phone = "Enter a valid phone number.";
  }

  const company = v.company.trim();
  if (company.length < 2 || company.length > 80) errors.company = "Please enter your business name.";

  // Email is optional, but must be valid if given.
  const email = v.email.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Enter a valid email address, or leave it blank.";

  if (v.message.length > 500) errors.message = "Please keep this under 500 characters.";
  if (!v.agree) errors.agree = "Please tick this box so we can call you.";
  return errors;
}
