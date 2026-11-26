import { ArrowRight, Check, Phone } from 'lucide-react';
import { HOTEL_INFO } from '../../data/hotelData';
import { ResilientImage } from '../ResilientImage';

interface ConferencePageProps {
  onNavigate: (path: string, inquiryPreset?: string) => void;
}

const INCLUDED_FACILITIES = [
  'Flexible seating for small or large meetings',
  'Audio-visual & projector screen setup',
  'High-speed Wi-Fi connectivity',
  'Multi-cuisine catering & refreshment service',
  '24-hour Business Centre access',
  'Moderate room rates for visiting delegates',
];

export function ConferencePage({ onNavigate }: ConferencePageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-[#A61C24]">Banquet & Conference</p>
        <h1 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#1A1615] sm:text-4xl">
          Meeting Rooms & Banquet Space
        </h1>
        <p className="mt-2.5 text-base text-[#574E4A]">
          Peaceful, well-equipped spaces for company meetings, training sessions, and family
          gatherings in the heart of South Mumbai.
        </p>
      </div>

      {/* Real Conference & Banquet Photos */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-[#E6DFD7] bg-[#F3EFEA]">
          <ResilientImage
            src={HOTEL_INFO.conferenceImage}
            alt="Hotel Sea Lord Conference Room arranged for business meetings"
            priority
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
        <div className="overflow-hidden rounded-xl border border-[#E6DFD7] bg-[#F3EFEA]">
          <ResilientImage
            src={HOTEL_INFO.banquetImage}
            alt="Hotel Sea Lord Banquet Hall seating setup with white linens and red chairs"
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
      </div>

      {/* Facilities + Direct Enquiry */}
      <div className="mt-10 grid grid-cols-1 gap-8 rounded-xl border border-[#E6DFD7] bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <h2 className="font-serif text-2xl font-bold text-[#1A1615]">
            Conference & 24-Hour Business Centre
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {INCLUDED_FACILITIES.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#1A1615]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A61C24]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#E6DFD7] bg-[#FAF8F6] p-5 lg:col-span-5">
          <h3 className="font-serif text-lg font-bold text-[#1A1615]">Book a Meeting or Event</h3>
          <p className="mt-1.5 text-sm text-[#574E4A]">
            Share your dates and guest count for a quick quote.
          </p>
          <div className="mt-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/contact-us/', 'Banquet & Conference')}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#A61C24] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#88141B]"
            >
              Send Banquet Enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={HOTEL_INFO.bookingManagerPhoneHref}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[#D8CFC5] bg-white px-4 py-2.5 text-sm font-semibold text-[#1A1615] hover:border-[#1A1615] tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#A61C24]" aria-hidden="true" />
              {HOTEL_INFO.bookingManagerName}: {HOTEL_INFO.bookingManagerPhoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
