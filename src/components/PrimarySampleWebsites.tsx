import React, { useState } from 'react';
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  CreditCard,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from 'lucide-react';
import { GENERATED_IMAGES, type PrimaryNiche } from '../data/presentationData';
import { validateEnquiryForm } from '../utils/presentationLogic';

interface SampleProps {
  nicheId: PrimaryNiche['id'];
  viewport: 'desktop' | 'mobile';
}

interface MiniEnquiryFormProps {
  ctaLabel: string;
  detailPlaceholder: string;
  accentClass: string;
  successPrefix: string;
}

const MiniEnquiryForm: React.FC<MiniEnquiryFormProps> = ({
  ctaLabel,
  detailPlaceholder,
  accentClass,
  successPrefix,
}) => {
  const [name, setName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [detail, setDetail] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateEnquiryForm({ name, phoneOrEmail, detail });
    if (!res.valid) {
      setErrors(res.errors as Record<string, string>);
      return;
    }
    setErrors({});
    setSubmitted(`${successPrefix} for ${name.trim()} (${detail.trim()}).`);
    setName('');
    setPhoneOrEmail('');
    setDetail('');
  };

  if (submitted) {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
        <div className="flex items-start gap-2.5">
          <Check className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold">Enquiry Received</p>
            <p className="mt-1 text-xs text-emerald-800">{submitted}</p>
            <button
              type="button"
              onClick={() => setSubmitted(null)}
              className="mt-2 text-xs font-semibold text-emerald-700 underline hover:text-emerald-900"
            >
              Submit another request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <div>
        <label className="sr-only" htmlFor="demo-name">
          Full Name
        </label>
        <input
          id="demo-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
        />
        {errors.name && <p className="mt-1 text-[11px] text-rose-600">{errors.name}</p>}
      </div>
      <div>
        <label className="sr-only" htmlFor="demo-contact">
          Phone or Email
        </label>
        <input
          id="demo-contact"
          type="text"
          value={phoneOrEmail}
          onChange={(e) => setPhoneOrEmail(e.target.value)}
          placeholder="WhatsApp number or email"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
        />
        {errors.phoneOrEmail && (
          <p className="mt-1 text-[11px] text-rose-600">{errors.phoneOrEmail}</p>
        )}
      </div>
      <div>
        <label className="sr-only" htmlFor="demo-detail">
          Requirement details
        </label>
        <input
          id="demo-detail"
          type="text"
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          placeholder={detailPlaceholder}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
        />
        {errors.detail && <p className="mt-1 text-[11px] text-rose-600">{errors.detail}</p>}
      </div>
      <button
        type="submit"
        className={`w-full rounded-lg px-4 py-2.5 text-xs font-semibold text-white transition-colors ${accentClass}`}
      >
        {ctaLabel}
      </button>
    </form>
  );
};

/* 1. Wedding Photography Demo */
const WeddingDemo: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const [galleryFilter, setGalleryFilter] = useState<'All' | 'Royal Heritage' | 'Pre-Wedding' | 'Candid'>('All');
  const [selectedPkg, setSelectedPkg] = useState<string>('Signature Film + Stills');
  const [whatsappClicked, setWhatsappClicked] = useState(false);

  const portfolioItems = [
    { id: 1, title: 'Rhea & Kabir · Udaipur Palace', category: 'Royal Heritage', tone: 'from-amber-900/80 to-stone-900' },
    { id: 2, title: 'Meera & Siddharth · Alibaug Coast', category: 'Pre-Wedding', tone: 'from-stone-800 to-amber-950' },
    { id: 3, title: 'Ananya & Dev · Jaipur Haldi', category: 'Candid', tone: 'from-orange-900/70 to-stone-900' },
  ];

  const visibleItems =
    galleryFilter === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === galleryFilter);

  const packages = [
    { name: 'Intimate Stills', price: '₹85,000', spec: '1 Day · 2 Photographers · Online Gallery' },
    { name: 'Signature Film + Stills', price: '₹1,65,000', spec: '2 Days · Candid + 4K Teaser · Fine-Art Album' },
    { name: 'Royal Destination', price: '₹2,90,000', spec: '3 Days · 5-Member Crew · Drone & Documentary' },
  ];

  return (
    <div className="bg-[#FAF8F5] text-stone-900">
      {/* Mini Header */}
      <div className="flex items-center justify-between border-b border-stone-200 px-5 py-3 bg-white">
        <span className="font-serif text-base font-bold tracking-tight text-stone-900">
          Aarav &amp; Meera Studio
        </span>
        {!isMobile && (
          <div className="flex items-center gap-4 text-xs text-stone-600">
            <span>Stories</span>
            <span>Packages</span>
            <span>Reviews</span>
          </div>
        )}
        <button
          type="button"
          onClick={() => setWhatsappClicked((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-md bg-emerald-700 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-800"
        >
          <MessageCircle className="h-3 w-3" aria-hidden="true" />
          {whatsappClicked ? 'Brochure Ready on WhatsApp' : 'WhatsApp Quote'}
        </button>
      </div>

      {/* Hero */}
      <div className="relative h-56 sm:h-64 w-full bg-stone-900 overflow-hidden">
        <img
          src={GENERATED_IMAGES.wedding}
          alt="Aarav and Meera Studio wedding editorial showcase"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex flex-col justify-end p-5 sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-300">
            Udaipur · Mumbai · Destination Weddings
          </p>
          <h4 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-white">
            Timeless Wedding Stories Crafted With Editorial Calm
          </h4>
        </div>
      </div>

      {/* Filterable Portfolio */}
      <div className="p-5 sm:p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h5 className="text-sm font-bold text-stone-900">Curated Wedding Stories</h5>
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Royal Heritage', 'Pre-Wedding', 'Candid'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setGalleryFilter(tab)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  galleryFilter === tab
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-200/80 text-stone-700 hover:bg-stone-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className={`grid gap-3 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
          {visibleItems.map((story) => (
            <div
              key={story.id}
              className={`rounded-lg bg-gradient-to-br ${story.tone} p-4 text-white min-h-[96px] flex flex-col justify-end`}
            >
              <span className="text-[10px] uppercase tracking-wider text-amber-300">
                {story.category}
              </span>
              <p className="text-xs font-semibold mt-1">{story.title}</p>
            </div>
          ))}
        </div>

        {/* Packages + Enquiry */}
        <div className={`grid gap-5 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
          <div className={isMobile ? '' : 'col-span-7 space-y-2.5'}>
            <h5 className="text-sm font-bold text-stone-900 mb-2">2026–27 Wedding Collections</h5>
            {packages.map((pkg) => (
              <button
                key={pkg.name}
                type="button"
                onClick={() => setSelectedPkg(pkg.name)}
                className={`w-full text-left rounded-lg border p-3 transition-colors ${
                  selectedPkg === pkg.name
                    ? 'border-amber-600 bg-amber-50'
                    : 'border-stone-200 bg-white hover:border-stone-300'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold text-stone-900">
                  <span>{pkg.name}</span>
                  <span className="font-mono-tabular text-amber-800">{pkg.price}</span>
                </div>
                <p className="mt-1 text-[11px] text-stone-600">{pkg.spec}</p>
              </button>
            ))}
            <div className="rounded-lg border border-stone-200 bg-white p-3 text-xs text-stone-700">
              <div className="flex items-center gap-1 text-amber-500 mb-1">
                <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                <span className="font-semibold text-stone-900">Rhea Malhotra, Udaipur Bride</span>
              </div>
              &ldquo;Every album frame felt natural and effortless. Our families re-watch the film weekly.&rdquo;
            </div>
          </div>

          <div className={isMobile ? '' : 'col-span-5 rounded-xl border border-stone-200 bg-white p-4'}>
            <h5 className="text-sm font-bold text-stone-900 mb-1">Check Date Availability</h5>
            <p className="text-[11px] text-stone-500 mb-3">Selected: {selectedPkg}</p>
            <MiniEnquiryForm
              ctaLabel="Request Wedding Availability"
              detailPlaceholder="Wedding dates & city (e.g., Dec 12–14, Jaipur)"
              accentClass="bg-stone-900 hover:bg-stone-800"
              successPrefix="Availability check logged"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* 2. Coaching Institutes Demo */
const CoachingDemo: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const [courseFilter, setCourseFilter] = useState<'All' | 'JEE' | 'NEET' | 'Foundation'>('All');

  const courses = [
    { name: 'JEE Advanced 2-Year Pinnacle', track: 'JEE', fee: '₹1,18,000 / yr', seats: 'Batch of 45' },
    { name: 'NEET UG Target Medical Batch', track: 'NEET', fee: '₹96,000 / yr', seats: 'Batch of 50' },
    { name: 'Class 9–10 Olympiad Foundation', track: 'Foundation', fee: '₹54,000 / yr', seats: 'Batch of 35' },
  ];

  const filtered =
    courseFilter === 'All' ? courses : courses.filter((c) => c.track === courseFilter);

  return (
    <div className="bg-slate-50 text-slate-900">
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3">
        <span className="font-display text-base font-bold text-indigo-950">
          Apex Scholars Academy
        </span>
        {!isMobile && (
          <div className="flex items-center gap-4 text-xs text-slate-600">
            <span>Courses</span>
            <span>Toppers</span>
            <span>Faculty</span>
            <span>Fees</span>
          </div>
        )}
        <span className="text-[11px] font-semibold text-indigo-700">Admissions Open 2026</span>
      </div>

      <div className="relative h-52 sm:h-60 bg-indigo-950 overflow-hidden">
        <img
          src={GENERATED_IMAGES.coaching}
          alt="Apex Scholars Academy classroom"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-transparent flex flex-col justify-end p-5 sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
            JEE · NEET · Academic Foundation
          </p>
          <h4 className="mt-1 text-xl sm:text-2xl font-bold text-white max-w-md">
            Structured Mentorship Backed by Proven All-India Ranks
          </h4>
        </div>
      </div>

      {/* Results Strip */}
      <div className={`grid border-b border-slate-200 bg-white ${isMobile ? 'grid-cols-1 divide-y' : 'grid-cols-3 divide-x'} divide-slate-200`}>
        <div className="p-3.5 text-center">
          <p className="font-mono-tabular text-lg font-bold text-indigo-700">AIR 42</p>
          <p className="text-[11px] text-slate-600">JEE Advanced 2025 Top Rank</p>
        </div>
        <div className="p-3.5 text-center">
          <p className="font-mono-tabular text-lg font-bold text-indigo-700">685 / 720</p>
          <p className="text-[11px] text-slate-600">Highest NEET UG Score</p>
        </div>
        <div className="p-3.5 text-center">
          <p className="font-mono-tabular text-lg font-bold text-emerald-700">84%</p>
          <p className="text-[11px] text-slate-600">Students Scoring 95+%ile</p>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h5 className="text-sm font-bold text-slate-900">Courses &amp; Transparent Fee Structure</h5>
          <div className="flex gap-1.5">
            {(['All', 'JEE', 'NEET', 'Foundation'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setCourseFilter(tab)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                  courseFilter === tab
                    ? 'bg-indigo-700 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className={`grid gap-5 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
          <div className={isMobile ? 'space-y-3' : 'col-span-7 space-y-3'}>
            {filtered.map((course) => (
              <div key={course.name} className="rounded-lg border border-slate-200 bg-white p-3.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-slate-900">{course.name}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{course.track} · {course.seats}</p>
                </div>
                <span className="font-mono-tabular text-xs font-bold text-indigo-700 shrink-0">
                  {course.fee}
                </span>
              </div>
            ))}

            <div className="rounded-lg border border-slate-200 bg-white p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Senior Faculty Leads
              </p>
              <p className="mt-1 text-xs text-slate-800">
                Dr. Arvind Menon (IIT Bombay · Physics, 14 yrs) · Prof. Neha Kulkarni (AIIMS · Biology, 11 yrs)
              </p>
            </div>
          </div>

          <div className={isMobile ? 'rounded-xl border border-indigo-200 bg-white p-4' : 'col-span-5 rounded-xl border border-indigo-200 bg-white p-4'}>
            <h5 className="text-sm font-bold text-slate-900 mb-1">Book a Free Demo Class</h5>
            <p className="text-[11px] text-slate-500 mb-3">Attend a live weekend diagnostic session.</p>
            <MiniEnquiryForm
              ctaLabel="Reserve Free Demo Slot"
              detailPlaceholder="Target exam & class (e.g., NEET Class 12)"
              accentClass="bg-indigo-700 hover:bg-indigo-800"
              successPrefix="Demo class seat reserved"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* 3. Restaurants & Cafes Demo */
const RestaurantDemo: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const [dietFilter, setDietFilter] = useState<'All' | 'Veg' | 'Non-Veg' | 'Chef Specials'>('All');
  const [mapsOpen, setMapsOpen] = useState(false);

  const dishes = [
    { name: 'Smoked Malabar Lamb Chops', tag: 'Non-Veg', price: '₹780', desc: 'Black pepper jus, roasted baby potatoes' },
    { name: 'Burrata & Charred Heirloom Chaat', tag: 'Veg', price: '₹540', desc: 'Tamarind glaze, crisp lotus stem' },
    { name: 'Truffle Malai Broccoli & Appam', tag: 'Chef Specials', price: '₹620', desc: 'Stone-ground coconut emulsion' },
  ];

  const visibleDishes =
    dietFilter === 'All' ? dishes : dishes.filter((d) => d.tag === dietFilter);

  return (
    <div className="bg-[#FDFBF7] text-stone-900">
      <div className="flex items-center justify-between border-b border-stone-200 bg-white px-5 py-3">
        <span className="font-serif text-base font-bold text-stone-900">Saffron &amp; Hearth</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMapsOpen((v) => !v)}
            className="inline-flex items-center gap-1 rounded-md border border-stone-300 px-2.5 py-1 text-[11px] font-medium text-stone-700 hover:bg-stone-100"
          >
            <MapPin className="h-3 w-3 text-rose-600" aria-hidden="true" />
            {mapsOpen ? 'Bandra West · Open till 11:30 PM' : 'Directions'}
          </button>
        </div>
      </div>

      <div className="relative h-52 sm:h-60 bg-stone-900 overflow-hidden">
        <img
          src={GENERATED_IMAGES.restaurants}
          alt="Saffron and Hearth bistro dining"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex flex-col justify-end p-5 sm:p-6">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
            Weekday Chef&apos;s Tasting · 20% Off Lunch Reservations
          </span>
          <h4 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-white">
            Wood-Fired Coastal &amp; Modern Indian Dining
          </h4>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h5 className="text-sm font-bold text-stone-900">Interactive Digital Menu</h5>
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Veg', 'Non-Veg', 'Chef Specials'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setDietFilter(tab)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                  dietFilter === tab
                    ? 'bg-amber-700 text-white'
                    : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className={`grid gap-5 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
          <div className={isMobile ? 'space-y-2.5' : 'col-span-7 space-y-2.5'}>
            {visibleDishes.map((dish) => (
              <div key={dish.name} className="rounded-lg border border-stone-200 bg-white p-3.5 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-stone-900">{dish.name}</p>
                  <p className="text-[11px] text-stone-500 mt-0.5">{dish.desc}</p>
                  <span className="inline-block mt-1 text-[10px] font-semibold text-amber-800">
                    {dish.tag}
                  </span>
                </div>
                <span className="font-mono-tabular text-xs font-bold text-stone-900 shrink-0">
                  {dish.price}
                </span>
              </div>
            ))}
          </div>

          <div className={isMobile ? 'rounded-xl border border-stone-200 bg-white p-4' : 'col-span-5 rounded-xl border border-stone-200 bg-white p-4'}>
            <h5 className="text-sm font-bold text-stone-900 mb-1">Reserve a Table</h5>
            <p className="text-[11px] text-stone-500 mb-3">Instant confirmation · Zero booking fee</p>
            <MiniEnquiryForm
              ctaLabel="Confirm Table Reservation"
              detailPlaceholder="Guests, date & time (e.g., 4 guests, Fri 8 PM)"
              accentClass="bg-amber-700 hover:bg-amber-800"
              successPrefix="Table reservation confirmed"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* 4. Salons & Beauty Demo */
const SalonDemo: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const [category, setCategory] = useState<'Hair' | 'Skin' | 'Bridal'>('Hair');
  const [selectedService, setSelectedService] = useState('Keratin Glass Hair Ritual (₹4,200)');

  const catalog: Record<'Hair' | 'Skin' | 'Bridal', { service: string; price: string; duration: string }[]> = {
    Hair: [
      { service: 'Keratin Glass Hair Ritual', price: '₹4,200', duration: '90 mins' },
      { service: 'Global Balayage & Gloss', price: '₹6,800', duration: '150 mins' },
    ],
    Skin: [
      { service: 'Hydra-Barrier Clinical Facial', price: '₹3,500', duration: '60 mins' },
      { service: 'LED Radiance Peel Therapy', price: '₹2,800', duration: '45 mins' },
    ],
    Bridal: [
      { service: 'Signature HD Bridal Makeup + Trial', price: '₹24,000', duration: 'Full Session' },
      { service: 'Pre-Bridal 4-Week Glow Package', price: '₹16,500', duration: '4 Visits' },
    ],
  };

  return (
    <div className="bg-[#FAF7F5] text-stone-900">
      <div className="flex items-center justify-between border-b border-stone-200 bg-white px-5 py-3">
        <span className="font-display text-base font-bold tracking-tight text-stone-900">
          Atelier Glow Studio
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-700">
          <Phone className="h-3 w-3" aria-hidden="true" />
          Indiranagar · Book Online
        </span>
      </div>

      <div className="relative h-52 sm:h-60 bg-stone-900 overflow-hidden">
        <img
          src={GENERATED_IMAGES.salons}
          alt="Atelier Glow Studio interior"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex flex-col justify-end p-5 sm:p-6">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-200">
            Bridal · Hair Architecture · Clinical Skin
          </span>
          <h4 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
            Transparent Rate Cards &amp; Instant Stylist Booking
          </h4>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h5 className="text-sm font-bold text-stone-900">Service Catalogue &amp; Price List</h5>
          <div className="flex gap-1.5">
            {(['Hair', 'Skin', 'Bridal'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setCategory(tab)}
                className={`rounded-md px-3 py-1 text-[11px] font-semibold ${
                  category === tab
                    ? 'bg-rose-800 text-white'
                    : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className={`grid gap-5 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
          <div className={isMobile ? 'space-y-2.5' : 'col-span-7 space-y-2.5'}>
            {catalog[category].map((row) => {
              const label = `${row.service} (${row.price})`;
              const active = selectedService === label;
              return (
                <button
                  key={row.service}
                  type="button"
                  onClick={() => setSelectedService(label)}
                  className={`w-full text-left rounded-lg border p-3.5 flex items-center justify-between gap-3 transition-colors ${
                    active ? 'border-rose-600 bg-rose-50' : 'border-stone-200 bg-white hover:border-stone-300'
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold text-stone-900">{row.service}</p>
                    <p className="text-[11px] text-stone-500 mt-0.5">{row.duration} · Click to pre-fill booking</p>
                  </div>
                  <span className="font-mono-tabular text-xs font-bold text-rose-800 shrink-0">
                    {row.price}
                  </span>
                </button>
              );
            })}

            <div className="rounded-lg border border-stone-200 bg-white p-3.5">
              <p className="text-[11px] font-semibold text-stone-500 uppercase">
                Before &amp; After Transformation Proof
              </p>
              <p className="mt-1 text-xs text-stone-800">
                Brianna D.: Frizz-prone dry curls → Smooth gloss finish lasting 5 months (zero harsh sulphates).
              </p>
            </div>
          </div>

          <div className={isMobile ? 'rounded-xl border border-stone-200 bg-white p-4' : 'col-span-5 rounded-xl border border-stone-200 bg-white p-4'}>
            <h5 className="text-sm font-bold text-stone-900 mb-1">Book Appointment</h5>
            <p className="text-[11px] text-rose-800 font-medium mb-3">Service: {selectedService}</p>
            <MiniEnquiryForm
              ctaLabel="Confirm Salon Appointment"
              detailPlaceholder="Preferred date & slot (e.g., Sat 3:00 PM)"
              accentClass="bg-rose-800 hover:bg-rose-900"
              successPrefix="Salon slot requested"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* 5. Travel Agencies Demo */
const TravelDemo: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const [expandedDay, setExpandedDay] = useState<number>(1);
  const [selectedTier, setSelectedTier] = useState<'Explorer' | 'Signature' | 'Luxury'>('Signature');

  const itinerary = [
    { day: 1, title: 'Srinagar Houseboat & Mughal Gardens', detail: 'Private shikara sunset cruise + welcome Kashmiri wazwan dinner.' },
    { day: 2, title: 'Gulmarg Alpine Gondola & Meadow Walk', detail: 'Phase 2 snow ridge excursion + boutique mountain chalet stay.' },
    { day: 3, title: 'Pahalgam Lidder Valley Retreat', detail: 'Aru Valley scenic drive + riverside bonfire evening.' },
  ];

  return (
    <div className="bg-slate-50 text-slate-900">
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3">
        <span className="font-display text-base font-bold text-sky-950">
          Meridian Horizon Travels
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
          <CreditCard className="h-3 w-3" aria-hidden="true" />
          UPI &amp; Card Token Booking Ready
        </span>
      </div>

      <div className="relative h-52 sm:h-60 bg-slate-900 overflow-hidden">
        <img
          src={GENERATED_IMAGES.travel}
          alt="Meridian Horizon alpine mountain destination"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-5 sm:p-6">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
            Kashmir · Ladakh · Bali · Swiss Alps
          </span>
          <h4 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
            Compare Packages &amp; Explore Verified Day-Wise Itineraries
          </h4>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        {/* Package Comparison */}
        <div>
          <h5 className="text-sm font-bold text-slate-900 mb-2.5">
            6D/5N Kashmir Alpine Escape — Package Comparison
          </h5>
          <div className={`grid gap-3 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
            {([
              { tier: 'Explorer', price: '₹28,500', note: '3★ Boutique · Shared Transfers' },
              { tier: 'Signature', price: '₹44,000', note: '4★ Heritage · Private SUV + Meals' },
              { tier: 'Luxury', price: '₹76,000', note: '5★ Chalet · Concierge + Gondola VIP' },
            ] as const).map((p) => (
              <button
                key={p.tier}
                type="button"
                onClick={() => setSelectedTier(p.tier)}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  selectedTier === p.tier
                    ? 'border-sky-600 bg-sky-50'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                  <span>{p.tier}</span>
                  <span className="font-mono-tabular text-sky-800">{p.price}</span>
                </div>
                <p className="mt-1 text-[11px] text-slate-600">{p.note}</p>
              </button>
            ))}
          </div>
        </div>

        <div className={`grid gap-5 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
          {/* Expandable Day-by-Day Itinerary */}
          <div className={isMobile ? 'space-y-2' : 'col-span-7 space-y-2'}>
            <h5 className="text-sm font-bold text-slate-900 mb-2">Interactive Day-by-Day Itinerary</h5>
            {itinerary.map((item) => {
              const open = expandedDay === item.day;
              return (
                <div key={item.day} className="rounded-lg border border-slate-200 bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setExpandedDay(open ? 0 : item.day)}
                    aria-expanded={open}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 text-left text-xs font-bold text-slate-900 hover:bg-slate-50"
                  >
                    <span>
                      Day {item.day}: {item.title}
                    </span>
                    {open ? (
                      <ChevronUp className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                  {open && (
                    <div className="border-t border-slate-100 px-3.5 py-2.5 text-[11px] text-slate-600 bg-slate-50">
                      {item.detail}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className={isMobile ? 'rounded-xl border border-slate-200 bg-white p-4' : 'col-span-5 rounded-xl border border-slate-200 bg-white p-4'}>
            <h5 className="text-sm font-bold text-slate-900 mb-1 flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-sky-700" aria-hidden="true" />
              Enquire for {selectedTier} Plan
            </h5>
            <p className="text-[11px] text-slate-500 mb-3">Custom flights &amp; group quotes in 30 mins.</p>
            <MiniEnquiryForm
              ctaLabel="Get Custom Trip Quote"
              detailPlaceholder="Travel month & group size (e.g., May, 6 adults)"
              accentClass="bg-sky-700 hover:bg-sky-800"
              successPrefix="Trip itinerary quote queued"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const PrimarySampleWebsite: React.FC<SampleProps> = ({ nicheId, viewport }) => {
  const isMobile = viewport === 'mobile';
  switch (nicheId) {
    case 'wedding':
      return <WeddingDemo isMobile={isMobile} />;
    case 'coaching':
      return <CoachingDemo isMobile={isMobile} />;
    case 'restaurants':
      return <RestaurantDemo isMobile={isMobile} />;
    case 'salons':
      return <SalonDemo isMobile={isMobile} />;
    case 'travel':
      return <TravelDemo isMobile={isMobile} />;
  }
};
