import React, { useState } from 'react';
import {
  Check,
  Dumbbell,
  HeartPulse,
  Package,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { GENERATED_IMAGES, type SecondaryNiche } from '../data/presentationData';
import { validateEnquiryForm } from '../utils/presentationLogic';

interface SecondarySampleProps {
  nicheId: SecondaryNiche['id'];
  viewport: 'desktop' | 'mobile';
}

const QuickEnquiryBox: React.FC<{
  title: string;
  placeholder: string;
  buttonText: string;
  btnColor: string;
}> = ({ title, placeholder, buttonText, btnColor }) => {
  const [name, setName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [detail, setDetail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateEnquiryForm({ name, phoneOrEmail, detail });
    if (!res.valid) {
      setError(Object.values(res.errors)[0] ?? 'Please complete all fields.');
      return;
    }
    setError(null);
    setDone(`Confirmed for ${name.trim()} — ${detail.trim()}`);
    setName('');
    setPhoneOrEmail('');
    setDetail('');
  };

  if (done) {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
        <p className="font-semibold flex items-center gap-1.5">
          <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          Request Logged
        </p>
        <p className="mt-1">{done}</p>
        <button
          type="button"
          onClick={() => setDone(null)}
          className="mt-2 font-semibold text-emerald-700 underline"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-2.5">
      <p className="text-xs font-bold text-slate-900">{title}</p>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Full name"
        aria-label={`${title} full name`}
        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs text-slate-900"
      />
      <input
        type="text"
        value={phoneOrEmail}
        onChange={(e) => setPhoneOrEmail(e.target.value)}
        placeholder="Phone or email"
        aria-label={`${title} contact`}
        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs text-slate-900"
      />
      <input
        type="text"
        value={detail}
        onChange={(e) => setDetail(e.target.value)}
        placeholder={placeholder}
        aria-label={`${title} details`}
        className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-xs text-slate-900"
      />
      {error && <p className="text-[11px] text-rose-600">{error}</p>}
      <button
        type="submit"
        className={`w-full rounded-md px-3 py-2 text-xs font-semibold text-white ${btnColor}`}
      >
        {buttonText}
      </button>
    </form>
  );
};

/* 1. Real Estate Demo */
const RealEstateDemo: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const [typeFilter, setTypeFilter] = useState<'All' | 'Penthouses' | 'Villas' | 'Commercial'>('All');
  const [tourActive, setTourActive] = useState(false);

  const listings = [
    { name: 'The Aurelia Sky Penthouse', type: 'Penthouses', loc: 'Worli Sea Face', price: '₹14.5 Cr', area: '4,200 sq.ft' },
    { name: 'Palm Courtyard Villa', type: 'Villas', loc: 'Alibaug South', price: '₹7.8 Cr', area: '5,600 sq.ft' },
    { name: 'BKC One Grade-A Floorplate', type: 'Commercial', loc: 'Bandra Kurla Complex', price: '₹22.0 Cr', area: '6,800 sq.ft' },
  ];

  const visible = typeFilter === 'All' ? listings : listings.filter((l) => l.type === typeFilter);

  return (
    <div className="bg-slate-50 text-slate-900">
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3">
        <span className="font-display text-base font-bold text-slate-900">Veridian Estates</span>
        <button
          type="button"
          onClick={() => setTourActive((v) => !v)}
          className="rounded-md bg-amber-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-amber-700"
        >
          {tourActive ? '360° Virtual Walkthrough Active' : 'Launch 360° Virtual Tour'}
        </button>
      </div>

      <div className="relative h-48 sm:h-56 bg-slate-900 overflow-hidden">
        <img
          src={GENERATED_IMAGES.interiorRealestate}
          alt="Veridian Estates penthouse residence"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
            {tourActive ? 'Interactive 360° Horizon Mode Enabled' : 'RERA Registered Luxury Inventory'}
          </span>
          <h4 className="mt-1 text-xl font-bold text-white">Curated Residences &amp; Commercial Floors</h4>
        </div>
      </div>

      <div className="p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h5 className="text-sm font-bold">Filter Available Properties</h5>
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Penthouses', 'Villas', 'Commercial'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setTypeFilter(tab)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                  typeFilter === tab ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
          <div className={isMobile ? 'space-y-2.5' : 'col-span-7 space-y-2.5'}>
            {visible.map((item) => (
              <div key={item.name} className="rounded-lg border border-slate-200 bg-white p-3.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-slate-900">{item.name}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{item.loc} · {item.area}</p>
                </div>
                <span className="font-mono-tabular text-xs font-bold text-amber-700 shrink-0">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
          <div className={isMobile ? 'rounded-xl border border-slate-200 bg-white p-4' : 'col-span-5 rounded-xl border border-slate-200 bg-white p-4'}>
            <QuickEnquiryBox
              title="Schedule Private Site Visit"
              placeholder="Preferred property & date"
              buttonText="Request Floorplan & Visit"
              btnColor="bg-slate-900 hover:bg-slate-800"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* 2. Healthcare Demo */
const HealthcareDemo: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const [dept, setDept] = useState<'Cardiology' | 'Dental' | 'Dermatology'>('Cardiology');

  const doctors: Record<'Cardiology' | 'Dental' | 'Dermatology', { name: string; cred: string; slot: string }> = {
    Cardiology: { name: 'Dr. Kavita Rao, MD DM', cred: '16 yrs · Preventive & Interventional Heart Care', slot: 'Mon–Sat · 10 AM – 2 PM' },
    Dental: { name: 'Dr. Rohan Deshmukh, MDS', cred: '12 yrs · Aesthetic Implants & Aligners', slot: 'Mon–Sat · 11 AM – 7 PM' },
    Dermatology: { name: 'Dr. Sana Merchant, MD', cred: '10 yrs · Clinical Laser & Skin Barrier', slot: 'Tue–Sun · 12 PM – 6 PM' },
  };

  const doc = doctors[dept];

  return (
    <div className="bg-slate-50 text-slate-900">
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3">
        <span className="font-display text-base font-bold text-teal-900 flex items-center gap-1.5">
          <HeartPulse className="h-4 w-4 text-teal-600" aria-hidden="true" />
          Prana Care Clinic
        </span>
        <span className="text-[11px] font-semibold text-teal-700">NABH Standards · Cashless OPD</span>
      </div>

      <div className="bg-gradient-to-r from-teal-900 to-slate-900 text-white p-5 sm:p-6">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-300">
          Multi-Specialty Consultation &amp; Diagnostics
        </p>
        <h4 className="mt-1 text-xl font-bold">Verified Specialists. Zero Waiting-Room Guesswork.</h4>
      </div>

      <div className="p-5 space-y-5">
        <div className="flex flex-wrap gap-2">
          {(['Cardiology', 'Dental', 'Dermatology'] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDept(d)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                dept === d ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-700'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
          <div className={isMobile ? 'rounded-xl border border-slate-200 bg-white p-4' : 'col-span-7 rounded-xl border border-slate-200 bg-white p-4 space-y-3'}>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
              Lead Department Specialist
            </span>
            <h5 className="text-base font-bold text-slate-900">{doc.name}</h5>
            <p className="text-xs text-slate-600">{doc.cred}</p>
            <p className="text-xs font-mono-tabular text-slate-800 pt-2 border-t border-slate-100">
              OPD Timings: {doc.slot}
            </p>
          </div>

          <div className={isMobile ? 'rounded-xl border border-slate-200 bg-white p-4' : 'col-span-5 rounded-xl border border-slate-200 bg-white p-4'}>
            <QuickEnquiryBox
              title={`Book ${dept} Appointment`}
              placeholder="Preferred date & patient age"
              buttonText="Confirm Clinic Slot"
              btnColor="bg-teal-700 hover:bg-teal-800"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* 3. Gyms & Fitness Demo */
const GymDemo: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const [plan, setPlan] = useState<'Monthly' | 'Quarterly' | 'Annual'>('Annual');

  const pricing = {
    Monthly: { price: '₹3,200/mo', bonus: 'Gym floor + Group HIIT' },
    Quarterly: { price: '₹7,900/qtr', bonus: 'Includes 2 Body Composition Scans' },
    Annual: { price: '₹21,500/yr', bonus: 'Save 44% + 4 Personal Training Sessions' },
  };

  return (
    <div className="bg-zinc-950 text-zinc-100">
      <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-3">
        <span className="font-display text-base font-bold text-white flex items-center gap-1.5">
          <Dumbbell className="h-4 w-4 text-amber-400" aria-hidden="true" />
          Iron &amp; Pulse Athletics
        </span>
        <span className="text-[11px] font-semibold text-amber-400">Free 3-Day Trial Pass</span>
      </div>

      <div className="bg-gradient-to-br from-zinc-900 via-zinc-950 to-amber-950/30 p-5 sm:p-6 border-b border-zinc-800">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
          Strength · Metabolic Conditioning · Mobility
        </p>
        <h4 className="mt-1 text-xl font-bold text-white">Coach-Led Training Backed by Measurable Progress</h4>
      </div>

      <div className="p-5 space-y-5">
        <div className="flex gap-2">
          {(['Monthly', 'Quarterly', 'Annual'] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setPlan(tier)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                plan === tier ? 'bg-amber-500 text-zinc-950' : 'bg-zinc-900 border border-zinc-800 text-zinc-300'
              }`}
            >
              {tier}
            </button>
          ))}
        </div>

        <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
          <div className={isMobile ? 'space-y-3' : 'col-span-7 space-y-3'}>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
              <p className="text-xs uppercase text-zinc-400">{plan} Membership</p>
              <p className="font-mono-tabular text-2xl font-bold text-amber-400 mt-1">
                {pricing[plan].price}
              </p>
              <p className="text-xs text-zinc-300 mt-1">{pricing[plan].bonus}</p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-xs text-zinc-300">
              <p className="font-bold text-white mb-1">Member Transformation · Coach Vikram</p>
              <p>&ldquo;14-week body recomposition: -9.4 kg fat mass while adding +25 kg deadlift strength.&rdquo;</p>
            </div>
          </div>

          <div className={isMobile ? 'rounded-xl border border-zinc-200 bg-white p-4 text-slate-900' : 'col-span-5 rounded-xl border border-zinc-200 bg-white p-4 text-slate-900'}>
            <QuickEnquiryBox
              title="Claim 3-Day Free Trial"
              placeholder="Goal & preferred batch (e.g., 7 AM Strength)"
              buttonText="Activate Free Trial Pass"
              btnColor="bg-zinc-900 hover:bg-zinc-800"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* 4. Interior Designers Demo */
const InteriorDemo: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const [stage, setStage] = useState<'after' | 'before'>('after');

  return (
    <div className="bg-[#F9F7F4] text-stone-900">
      <div className="flex items-center justify-between border-b border-stone-200 bg-white px-5 py-3">
        <span className="font-serif text-base font-bold text-stone-900">Kala &amp; Form Studio</span>
        <div className="flex gap-1 rounded-md border border-stone-300 p-0.5 bg-stone-100">
          <button
            type="button"
            onClick={() => setStage('before')}
            className={`rounded px-2.5 py-1 text-[11px] font-semibold ${
              stage === 'before' ? 'bg-stone-900 text-white' : 'text-stone-600'
            }`}
          >
            Bare Shell
          </button>
          <button
            type="button"
            onClick={() => setStage('after')}
            className={`rounded px-2.5 py-1 text-[11px] font-semibold ${
              stage === 'after' ? 'bg-stone-900 text-white' : 'text-stone-600'
            }`}
          >
            Completed Design
          </button>
        </div>
      </div>

      <div className="relative h-52 sm:h-60 bg-stone-900 overflow-hidden">
        {stage === 'after' ? (
          <img
            src={GENERATED_IMAGES.interiorRealestate}
            alt="Completed Kala and Form living room transformation"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-stone-700 via-stone-800 to-stone-900 flex items-center justify-center p-6 text-center">
            <div>
              <p className="font-mono-tabular text-xs uppercase tracking-widest text-amber-300">
                Before · Raw Concrete Builder Handover
              </p>
              <p className="mt-2 text-sm text-stone-200 max-w-md">
                Exposed brickwork, unpartitioned 2,400 sq.ft floorplate prior to oak millwork, acoustic ceilings, and travertine stone execution.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className={`p-5 grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
        <div className={isMobile ? 'space-y-2' : 'col-span-7 space-y-2'}>
          <h5 className="text-sm font-bold">Recent Turnkey Residences</h5>
          <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-xs">
            <p className="font-bold">Pali Hill 4BHK Residence · ₹68L Turnkey</p>
            <p className="text-stone-600 mt-1">16-week execution · Italian travertine &amp; fluted white oak</p>
          </div>
          <div className="rounded-lg border border-stone-200 bg-white p-3.5 text-xs">
            <p className="font-bold">Indiranagar Studio Loft · ₹34L Turnkey</p>
            <p className="text-stone-600 mt-1">10-week execution · Acoustic home office &amp; custom lighting</p>
          </div>
        </div>
        <div className={isMobile ? 'rounded-xl border border-stone-200 bg-white p-4' : 'col-span-5 rounded-xl border border-stone-200 bg-white p-4'}>
          <QuickEnquiryBox
            title="Book Design Consultation"
            placeholder="Sq.ft area & city (e.g., 1,800 sq.ft Pune)"
            buttonText="Request Turnkey Estimate"
            btnColor="bg-stone-900 hover:bg-stone-800"
          />
        </div>
      </div>
    </div>
  );
};

/* 5. D2C & Clothing Brands Demo */
const D2cDemo: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const [cart, setCart] = useState<{ id: string; name: string; price: number; qty: number }[]>([
    { id: 'kurta', name: 'Handloom Mulmul Overshirt', price: 2490, qty: 1 },
  ]);
  const [coupon, setCoupon] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [orderStatus, setOrderStatus] = useState<string | null>(null);

  const products = [
    { id: 'kurta', name: 'Handloom Mulmul Overshirt', price: 2490, tag: 'Bestseller' },
    { id: 'linen', name: 'Tailored Indigo Linen Trousers', price: 3190, tag: 'New Drop' },
    { id: 'stole', name: 'Kutch Merino Woven Stole', price: 1850, tag: 'Limited' },
  ];

  const addToCart = (prod: (typeof products)[number]) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === prod.id);
      if (existing) {
        return prev.map((i) => (i.id === prod.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { id: prod.id, name: prod.name, price: prod.price, qty: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const finalTotal = discountApplied ? Math.round(subtotal * 0.85) : subtotal;

  const applyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === 'NAFX15') {
      setDiscountApplied(true);
    }
  };

  return (
    <div className="bg-white text-slate-900">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
        <span className="font-display text-base font-bold tracking-tight text-slate-900">
          Vastra Loom Collective
        </span>
        <div className="flex items-center gap-3 text-xs">
          <button
            type="button"
            onClick={() =>
              setOrderStatus((prev) =>
                prev ? null : 'Order #VL-4092: Dispatched from Jaipur · Arriving Tomorrow'
              )
            }
            className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-slate-900"
          >
            <Package className="h-3.5 w-3.5" aria-hidden="true" />
            Track Order
          </button>
          <span className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2.5 py-1 font-semibold text-white font-mono-tabular">
            <ShoppingBag className="h-3 w-3" aria-hidden="true" />
            {cart.reduce((s, i) => s + i.qty, 0)}
          </span>
        </div>
      </div>

      {orderStatus && (
        <div className="border-b border-indigo-200 bg-indigo-50 px-5 py-2 text-xs text-indigo-900 font-medium">
          {orderStatus}
        </div>
      )}

      <div className={`p-5 grid gap-5 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
        <div className={isMobile ? 'space-y-3' : 'col-span-7 space-y-3'}>
          <div className="flex items-center justify-between">
            <h5 className="text-sm font-bold">Direct Storefront Collection</h5>
            <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Use code NAFX15
            </span>
          </div>
          {products.map((prod) => (
            <div key={prod.id} className="rounded-lg border border-slate-200 p-3 flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600">
                  {prod.tag}
                </span>
                <p className="text-xs font-bold text-slate-900">{prod.name}</p>
                <p className="font-mono-tabular text-xs text-slate-700 mt-0.5">
                  ₹{prod.price.toLocaleString('en-IN')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => addToCart(prod)}
                className="rounded-md bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-slate-800 shrink-0"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* Cart Drawer Panel */}
        <div className={isMobile ? 'rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3' : 'col-span-5 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3'}>
          <h5 className="text-sm font-bold text-slate-900">Live Cart &amp; Coupon</h5>
          {cart.length === 0 ? (
            <p className="text-xs text-slate-500">Your cart is empty. Add an item to test checkout.</p>
          ) : (
            <div className="space-y-2">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-xs bg-white rounded border border-slate-200 px-2.5 py-2">
                  <span className="truncate pr-2">
                    {item.name} × {item.qty}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono-tabular font-semibold">
                      ₹{(item.price * item.qty).toLocaleString('en-IN')}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={applyCoupon} className="flex gap-1.5">
            <input
              type="text"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="Coupon: NAFX15"
              aria-label="Coupon code"
              className="flex-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            />
            <button
              type="submit"
              className="rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Apply
            </button>
          </form>

          {discountApplied && (
            <p className="text-[11px] font-semibold text-emerald-700">15% promo NAFX15 applied!</p>
          )}

          <div className="border-t border-slate-200 pt-2.5 flex items-center justify-between text-xs font-bold">
            <span>Total Payable</span>
            <span className="font-mono-tabular text-sm">₹{finalTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SecondarySampleWebsite: React.FC<SecondarySampleProps> = ({ nicheId, viewport }) => {
  const isMobile = viewport === 'mobile';
  switch (nicheId) {
    case 'realestate':
      return <RealEstateDemo isMobile={isMobile} />;
    case 'healthcare':
      return <HealthcareDemo isMobile={isMobile} />;
    case 'gyms':
      return <GymDemo isMobile={isMobile} />;
    case 'interiors':
      return <InteriorDemo isMobile={isMobile} />;
    case 'd2c':
      return <D2cDemo isMobile={isMobile} />;
  }
};
