'use client';

import {
  CheckCircle2,
  ChevronDown,
  FileText,
  MessageCircle,
  Scale,
  ShieldCheck,
  Timer,
  Wallet,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FAQ_LIST } from '../data/faq';
import { BULK_CATEGORIES, type BulkCategory, DEMO_BIDS } from '../data/marketplace';
import { SAMPLE_RATES } from '../data/rates';

export function AudienceToggleSection() {
  const [tab, setTab] = useState<'household' | 'business'>('household');

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-sm sm:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
              Two ways to use Scrapio
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#1C1B1F] sm:text-3xl">
              Built for homes and industrial yards
            </h2>
          </div>

          <div
            className="inline-flex rounded-2xl bg-[#FAFBF9] p-1.5 ring-1 ring-[#E5EAE6]"
            role="tablist"
            aria-label="Audience"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'household'}
              onClick={() => setTab('household')}
              className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${
                tab === 'household'
                  ? 'bg-[#12B857] text-white'
                  : 'text-[#525866] hover:text-[#1C1B1F]'
              }`}
            >
              Household
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'business'}
              onClick={() => setTab('business')}
              className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${
                tab === 'business'
                  ? 'bg-[#12B857] text-white'
                  : 'text-[#525866] hover:text-[#1C1B1F]'
              }`}
            >
              Business
            </button>
          </div>
        </div>

        <div className="mt-8 grid items-center gap-8 md:grid-cols-[1.2fr_0.8fr]">
          {tab === 'household' ? (
            <div className="space-y-5">
              <h3 className="text-xl font-bold text-[#1C1B1F]">
                Clean out newspapers, appliances, and metal from your doorstep
              </h3>
              <ul className="space-y-3 text-sm text-[#525866] sm:text-base">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#12B857]" size={18} />
                  <span>Schedule a pickup slot in under a minute.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#12B857]" size={18} />
                  <span>Digital weighing right in front of your home or shop.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#12B857]" size={18} />
                  <span>Instant UPI or cash payout before the vehicle leaves.</span>
                </li>
              </ul>
              <Link
                href="/book-pickup"
                className="inline-flex rounded-xl bg-[#1C1B1F] px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#15803D]"
              >
                Book a Pickup
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              <h3 className="text-xl font-bold text-[#1C1B1F]">
                Trade bulk factory scrap through transparent recycler bids
              </h3>
              <ul className="space-y-3 text-sm text-[#525866] sm:text-base">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#12B857]" size={18} />
                  <span>List ferrous, non-ferrous, e-waste, or machinery lots.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#12B857]" size={18} />
                  <span>Compare per-kg bids from verified industrial buyers.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#12B857]" size={18} />
                  <span>Weighbridge slips at pickup &amp; drop plus GST-ready invoices.</span>
                </li>
              </ul>
              <Link
                href="/register"
                className="inline-flex rounded-xl bg-[#1C1B1F] px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#15803D]"
              >
                Register as Business
              </Link>
            </div>
          )}

          <div className="mx-auto w-full max-w-[260px] overflow-hidden rounded-2xl border border-[#E5EAE6] bg-[#DCFCE7]/40 p-4">
            <Image
              src={tab === 'household' ? '/assets/house.jpg' : '/assets/tempo.jpg'}
              alt={tab === 'household' ? 'Household doorstep pickup' : 'Business bulk cargo tempo'}
              width={260}
              height={260}
              className="aspect-square w-full rounded-xl object-contain bg-white"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function BulkMarketplaceAndLotBuilder() {
  const [activeMat, setActiveMat] = useState<BulkCategory>('Ferrous');
  const [quantity, setQuantity] = useState('2500');
  const [city, setCity] = useState('Ahmedabad');
  const [pickupTime, setPickupTime] = useState('Tomorrow, Morning (9 AM – 12 PM)');
  const [notes, setNotes] = useState('Clean mild steel offcuts stacked near loading bay');
  const [secondsLeft, setSecondsLeft] = useState(842);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 842));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const matInfo = BULK_CATEGORIES.find((c) => c.id === activeMat) ?? BULK_CATEGORIES[0];
  const filledFields = [activeMat, quantity.trim(), city.trim(), pickupTime.trim()].filter(
    Boolean,
  ).length;
  const progressPct = Math.round((filledFields / 4) * 100);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section id="business" className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
      {/* 6. Bulk marketplace */}
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
            Bulk Marketplace
          </p>
          <h2 className="mt-1 text-2xl font-bold text-[#1C1B1F] sm:text-3xl">
            Industrial categories ready for direct bidding
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Bulk materials">
          {BULK_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeMat === cat.id}
              onClick={() => setActiveMat(cat.id)}
              className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                activeMat === cat.id
                  ? 'bg-[#12B857] text-white'
                  : 'border border-[#E5EAE6] bg-white text-[#525866] hover:border-[#12B857]'
              }`}
            >
              {cat.id}
            </button>
          ))}
        </div>

        <div className="grid gap-6 rounded-2xl border border-[#E5EAE6] bg-white p-6 shadow-sm sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase text-[#525866]">Category</p>
            <p className="mt-1 text-lg font-bold text-[#1C1B1F]">{matInfo.id}</p>
            <p className="mt-1 text-sm text-[#525866]">{matInfo.summary}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase text-[#525866]">Typical Lot Size</p>
            <p className="mt-1 text-lg font-bold text-[#1C1B1F]">{matInfo.typicalLot}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase text-[#525866]">Sample Price Band</p>
            <p className="mt-1 text-lg font-bold text-[#15803D]">{matInfo.sampleRange}</p>
            <p className="mt-1 text-xs text-[#525866]">Sample data · Rates vary by area</p>
          </div>
        </div>
      </div>

      {/* 7. Lot builder + 8. Live bid demo */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Lot Builder */}
        <div className="rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-xl font-bold text-[#1C1B1F]">Quick Lot Builder</h3>
            <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#15803D]">
              {progressPct}% ready
            </span>
          </div>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E5EAE6]">
            <div
              className="h-full rounded-full bg-[#12B857] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[#1C1B1F]">
              Material
              <select
                value={activeMat}
                onChange={(e) => setActiveMat(e.target.value as BulkCategory)}
                className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-3 py-2.5 text-sm"
              >
                {BULK_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.id}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-sm font-medium text-[#1C1B1F]">
              Quantity (kg)
              <input
                type="number"
                min={100}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-3 py-2.5 text-sm"
              />
            </label>

            <label className="block text-sm font-medium text-[#1C1B1F]">
              City
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="[CITY]"
                className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-3 py-2.5 text-sm"
              />
            </label>

            <label className="block text-sm font-medium text-[#1C1B1F]">
              Pickup Window
              <select
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-3 py-2.5 text-sm"
              >
                <option>Tomorrow, Morning (9 AM – 12 PM)</option>
                <option>Tomorrow, Afternoon (12 PM – 4 PM)</option>
                <option>Within 48 hours</option>
              </select>
            </label>
          </div>

          <label className="mt-4 block text-sm font-medium text-[#1C1B1F]">
            Notes
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-3 py-2.5 text-sm"
            />
          </label>

          {/* Live preview card */}
          <div className="mt-6 rounded-2xl border border-dashed border-[#12B857] bg-[#DCFCE7]/35 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
              Live Lot Preview
            </p>
            <p className="mt-1 font-bold text-[#1C1B1F]">
              {activeMat} · {quantity || '0'} kg · {city || '[CITY]'}
            </p>
            <p className="mt-1 text-xs text-[#525866]">
              {pickupTime} — {notes || 'No notes'}
            </p>
            <Link
              href="/register"
              className="mt-3 inline-flex rounded-xl bg-[#1C1B1F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#15803D]"
            >
              Publish Lot &amp; Register
            </Link>
          </div>
        </div>

        {/* Live Bid Demo */}
        <div className="rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="inline-block rounded-full bg-[#F5B820]/25 px-3 py-0.5 text-xs font-bold uppercase tracking-wide text-[#1C1B1F]">
                Demo
              </span>
              <h3 className="mt-2 text-xl font-bold text-[#1C1B1F]">
                Live Bid Board · 1,000 kg Ferrous
              </h3>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl bg-[#FAFBF9] px-3 py-2 text-sm font-semibold tabular-nums text-[#1C1B1F] ring-1 ring-[#E5EAE6]">
              <Timer size={16} className="text-[#12B857]" />
              <span>
                {mins}:{secs}
              </span>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {DEMO_BIDS.map((bid) => (
              <div
                key={bid.rank}
                className={`flex items-center justify-between gap-4 rounded-2xl border p-4 transition-transform hover:-translate-y-0.5 ${
                  bid.rank === 1
                    ? 'border-[#12B857] bg-[#DCFCE7]/40'
                    : 'border-[#E5EAE6] bg-[#FAFBF9]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1C1B1F] text-xs font-bold text-white">
                    #{bid.rank}
                  </span>
                  <div>
                    <p className="font-semibold text-[#1C1B1F]">{bid.buyer}</p>
                    <p className="text-xs text-[#525866]">
                      {bid.city} · {bid.badge}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold tabular-nums text-[#15803D]">
                    ₹{bid.pricePerKg.toFixed(2)}
                  </p>
                  <p className="text-xs text-[#525866]">per kg</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#525866]">
            Demo bids shown for illustration. Register as a Seller or Buyer to participate.
          </p>
        </div>
      </div>
    </section>
  );
}

export function RatePreviewGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
            Sample Rates
          </p>
          <h2 className="mt-1 text-2xl font-bold text-[#1C1B1F] sm:text-3xl">
            Today&apos;s indicative scrap prices
          </h2>
          <p className="mt-1 text-sm text-[#525866]">
            Sample data only · Rates vary by area and material condition.
          </p>
        </div>
        <Link
          href="/rates"
          className="text-sm font-semibold text-[#15803D] underline underline-offset-4 hover:text-[#12B857]"
        >
          View all rates →
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {SAMPLE_RATES.slice(0, 8).map((item) => (
          <div
            key={item.id}
            className="group rounded-2xl border border-[#E5EAE6] bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#12B857]"
          >
            <div className="overflow-hidden rounded-xl bg-[#FAFBF9]">
              <Image
                src={item.image}
                alt={item.name}
                width={240}
                height={240}
                className="aspect-square w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 text-xs font-medium text-[#525866]">{item.category}</p>
            <h3 className="mt-0.5 font-semibold text-[#1C1B1F]">{item.name}</h3>
            <p className="mt-1 text-base font-bold tabular-nums text-[#15803D]">
              ₹{item.price} / {item.unit}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function TrustAndFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const trusts = [
    { icon: ShieldCheck, title: 'Verified users', desc: 'KYC and GST checks on business accounts.' },
    { icon: Scale, title: 'Digital weighing', desc: 'Calibrated scales and weighbridge slips.' },
    { icon: Wallet, title: 'Secure payment', desc: 'Instant doorstep UPI or bank settlement.' },
    { icon: FileText, title: 'Invoices', desc: 'Clear weight receipts and GST billing.' },
    { icon: MessageCircle, title: 'WhatsApp support', desc: 'Direct order help at [WHATSAPP].' },
  ];

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#DCFCE7]/50 p-6 ring-1 ring-[#E5EAE6] sm:p-10">
          <h2 className="text-2xl font-bold text-[#1C1B1F] sm:text-3xl">
            Why people trust Scrapio
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {trusts.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E5EAE6] bg-white p-5 shadow-sm"
                >
                  <Icon className="text-[#12B857]" size={24} />
                  <h3 className="mt-3 font-semibold text-[#1C1B1F]">{item.title}</h3>
                  <p className="mt-1 text-xs text-[#525866]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-[#1C1B1F] sm:text-3xl">
          Frequently asked questions
        </h2>
        <div className="mt-6 space-y-3">
          {FAQ_LIST.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-[#E5EAE6] bg-white px-5 py-4 shadow-sm"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left font-semibold text-[#1C1B1F]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen ? <p className="mt-3 text-sm text-[#525866]">{item.a}</p> : null}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
