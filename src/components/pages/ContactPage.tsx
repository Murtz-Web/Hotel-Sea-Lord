import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { HOTEL_INFO } from '../../data/hotelData';
import { buildStayFlexiUrl } from '../../utils/booking';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../../utils/validation';

interface ContactPageProps {
  initialInquiryType?: string;
}

const INQUIRY_TYPES = [
  'Room Booking',
  'Group Booking & Kitchens',
  'Banquet & Conference',
  'Airport Pick-Up & Travel Desk',
  'General Enquiry / Feedback',
];

export function ContactPage({ initialInquiryType }: ContactPageProps) {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    phone: '',
    inquiryType: initialInquiryType || INQUIRY_TYPES[0],
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const stayFlexiUrl = buildStayFlexiUrl();

  useEffect(() => {
    if (initialInquiryType && INQUIRY_TYPES.includes(initialInquiryType)) {
      setValues((prev) => ({ ...prev, inquiryType: initialInquiryType }));
    }
  }, [initialInquiryType]);

  const handleFieldChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateContactForm(values);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmittedRef(null);
      return;
    }
    setErrors({});
    const refNumber = `HSL-${String(Date.now()).slice(-6)}`;
    setSubmittedRef(refNumber);
  };

  const mailtoFallback = `mailto:${HOTEL_INFO.bookingsEmail}?subject=${encodeURIComponent(
    `${values.inquiryType} – ${values.name || 'Guest Enquiry'}`
  )}&body=${encodeURIComponent(
    `Name: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}\n\n${values.message}`
  )}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-[#A61C24]">Contact & Directions</p>
        <h1 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#1A1615] sm:text-4xl">
          Contact Hotel Sea Lord
        </h1>
        <p className="mt-2.5 text-base text-[#574E4A]">
          Call our 24-hour desk opposite CSMT Platform 18 or send an enquiry below.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Direct Contacts & Address */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-[#E6DFD7] bg-white p-6">
            <h2 className="font-serif text-xl font-semibold text-[#1A1615]">Direct Reservations</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-[#574E4A]">24/7 Booking & WhatsApp</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-3 tabular-nums">
                  <a
                    href={HOTEL_INFO.primaryPhoneHref}
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-[#A61C24] hover:underline"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {HOTEL_INFO.primaryPhoneDisplay}
                  </a>
                  <a
                    href={HOTEL_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-[#1A1615] underline hover:text-[#A61C24]"
                  >
                    <MessageSquare className="h-4 w-4 text-[#A61C24]" aria-hidden="true" />
                    WhatsApp Desk
                  </a>
                </dd>
              </div>

              <div className="border-t border-[#F3EFEA] pt-4">
                <dt className="font-semibold text-[#574E4A]">
                  Booking Manager ({HOTEL_INFO.bookingManagerName})
                </dt>
                <dd className="mt-1 tabular-nums">
                  <a
                    href={HOTEL_INFO.bookingManagerPhoneHref}
                    className="font-semibold text-[#1A1615] hover:text-[#A61C24]"
                  >
                    {HOTEL_INFO.bookingManagerPhoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="border-t border-[#F3EFEA] pt-4">
                <dt className="font-semibold text-[#574E4A]">Reception & Landlines</dt>
                <dd className="mt-1 space-y-1 text-[#1A1615] tabular-nums">
                  <div>
                    <a href={HOTEL_INFO.receptionPhoneHref} className="hover:text-[#A61C24]">
                      {HOTEL_INFO.receptionPhoneDisplay} (Reception Mobile)
                    </a>
                  </div>
                  <div className="text-xs text-[#574E4A]">
                    {HOTEL_INFO.landlines.map((line, i) => (
                      <span key={line.display}>
                        {i > 0 && ' · '}
                        <a href={line.href} className="hover:text-[#A61C24]">
                          {line.display}
                        </a>
                      </span>
                    ))}
                  </div>
                </dd>
              </div>

              <div className="border-t border-[#F3EFEA] pt-4">
                <dt className="font-semibold text-[#574E4A]">Email Addresses</dt>
                <dd className="mt-1 space-y-1">
                  <div>
                    <a
                      href={`mailto:${HOTEL_INFO.primaryEmail}`}
                      className="inline-flex items-center gap-1.5 font-medium text-[#A61C24] hover:underline"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      {HOTEL_INFO.primaryEmail}
                    </a>
                  </div>
                  <div>
                    <a
                      href={`mailto:${HOTEL_INFO.bookingsEmail}`}
                      className="inline-flex items-center gap-1.5 font-medium text-[#1A1615] hover:text-[#A61C24]"
                    >
                      <Mail className="h-4 w-4 text-[#9A7438]" aria-hidden="true" />
                      {HOTEL_INFO.bookingsEmail}
                    </a>
                  </div>
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-[#E6DFD7] bg-white p-6">
            <h2 className="font-serif text-xl font-semibold text-[#1A1615]">Address & Arrival</h2>
            <address className="mt-3 flex items-start gap-2.5 not-italic text-sm leading-relaxed text-[#574E4A]">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#A61C24]" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-[#1A1615]">{HOTEL_INFO.name}</strong>
                <br />
                {HOTEL_INFO.addressLine1}
                <br />
                {HOTEL_INFO.addressLine2}
                <br />
                {HOTEL_INFO.cityPostal}
              </span>
            </address>
            <p className="mt-3 text-xs leading-relaxed text-[#574E4A]">
              Arriving by train: Exit CSMT towards Platform 18 / P. D’Mello Road (Carnac Bunder
              side). Hotel Sea Lord is directly across the road—a 2-minute walk.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={HOTEL_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#D8CFC5] bg-[#FAF8F6] px-4 py-2 text-sm font-semibold text-[#1A1615] transition-colors hover:border-[#A61C24] hover:text-[#A61C24]"
              >
                Open in Google Maps
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={stayFlexiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[#A61C24] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#88141B]"
              >
                Book Online
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Accessible Validated Enquiry Form */}
        <div className="rounded-xl border border-[#E6DFD7] bg-white p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-serif text-2xl font-semibold text-[#1A1615]">Send an Enquiry</h2>
          <p className="mt-1 text-sm text-[#574E4A]">
            Complete the form below and our reservations desk will respond promptly.
          </p>

          {submittedRef ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-xl border border-[#E6DFD7] bg-[#FAF8F6] p-6"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 shrink-0 text-[#A61C24]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#1A1615]">
                    Enquiry Prepared ({submittedRef})
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#574E4A]">
                    Thank you, <strong className="text-[#1A1615]">{values.name}</strong>. Your{' '}
                    <strong className="text-[#1A1615]">{values.inquiryType}</strong> request has
                    been recorded. Since this is a fast static site, click below to dispatch it
                    straight from your email app or confirm immediately on StayFlexi.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={mailtoFallback}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[#A61C24] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#88141B]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Send via Email App
                    </a>
                    <a
                      href={HOTEL_INFO.primaryPhoneHref}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#D8CFC5] bg-white px-4 py-2.5 text-sm font-semibold text-[#1A1615] hover:border-[#1A1615]"
                    >
                      <Phone className="h-4 w-4 text-[#A61C24]" aria-hidden="true" />
                      Call {HOTEL_INFO.primaryPhoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setValues({
                          name: '',
                          email: '',
                          phone: '',
                          inquiryType: INQUIRY_TYPES[0],
                          message: '',
                        });
                      }}
                      className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-medium text-[#574E4A] underline hover:text-[#1A1615]"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-[#1A1615]">
                    Full Name <span className="text-[#A61C24]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="e.g. Rajesh Sharma"
                    className={`min-h-[44px] w-full rounded-md border bg-[#FAF8F6] px-3.5 py-2.5 text-base text-[#1A1615] transition-colors focus:bg-white ${
                      errors.name ? 'border-[#A61C24]' : 'border-[#D8CFC5] focus:border-[#A61C24]'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs font-medium text-[#88141B]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-medium text-[#1A1615]">
                    Phone / WhatsApp Number <span className="text-[#A61C24]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                    placeholder="+91 98200 00000"
                    className={`min-h-[44px] w-full rounded-md border bg-[#FAF8F6] px-3.5 py-2.5 text-base text-[#1A1615] tabular-nums transition-colors focus:bg-white ${
                      errors.phone ? 'border-[#A61C24]' : 'border-[#D8CFC5] focus:border-[#A61C24]'
                    }`}
                  />
                  {errors.phone && (
                    <p id="contact-phone-error" role="alert" className="mt-1.5 text-xs font-medium text-[#88141B]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-[#1A1615]">
                    Email Address <span className="text-[#A61C24]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="guest@example.com"
                    className={`min-h-[44px] w-full rounded-md border bg-[#FAF8F6] px-3.5 py-2.5 text-base text-[#1A1615] transition-colors focus:bg-white ${
                      errors.email ? 'border-[#A61C24]' : 'border-[#D8CFC5] focus:border-[#A61C24]'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="mt-1.5 text-xs font-medium text-[#88141B]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-type" className="mb-1.5 block text-sm font-medium text-[#1A1615]">
                    Enquiry Topic
                  </label>
                  <select
                    id="contact-type"
                    name="inquiryType"
                    value={values.inquiryType}
                    onChange={(e) => handleFieldChange('inquiryType', e.target.value)}
                    className="min-h-[44px] w-full rounded-md border border-[#D8CFC5] bg-[#FAF8F6] px-3.5 py-2.5 text-base text-[#1A1615] transition-colors focus:border-[#A61C24] focus:bg-white"
                  >
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-[#1A1615]">
                  Dates, Room Count, or Questions <span className="text-[#A61C24]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share your planned check-in date, number of guests, or special requirements (e.g., accessible room, airport pickup, group kitchen)."
                  className={`w-full rounded-md border bg-[#FAF8F6] px-3.5 py-2.5 text-base text-[#1A1615] transition-colors focus:bg-white ${
                    errors.message ? 'border-[#A61C24]' : 'border-[#D8CFC5] focus:border-[#A61C24]'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs font-medium text-[#88141B]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#574E4A]">
                  Your details are used solely to respond to your Hotel Sea Lord enquiry.
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#A61C24] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#88141B] whitespace-nowrap"
                >
                  Submit Enquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
