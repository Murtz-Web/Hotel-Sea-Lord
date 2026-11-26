export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  inquiryType: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS_RE = /\d/g;

export function validateContactForm(values: ContactFormValues): {
  valid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (for example, guest@example.com).';
  }

  const phoneDigits = (values.phone.match(PHONE_DIGITS_RE) ?? []).length;
  if (!values.phone.trim()) {
    errors.phone = 'Please enter a contact phone or WhatsApp number.';
  } else if (phoneDigits < 10 || phoneDigits > 15) {
    errors.phone = 'Please enter a valid 10-to-15 digit phone number.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please include a short note (at least 10 characters) about your stay or enquiry.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
