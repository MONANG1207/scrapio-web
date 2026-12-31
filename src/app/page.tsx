import Image from 'next/image';
import Link from 'next/link';
import {
  AudienceToggleSection,
  BulkMarketplaceAndLotBuilder,
  RatePreviewGrid,
  TrustAndFaqSection,
} from '../components/HomeSections';

const STEPS = [
  {
    step: '01',
    title: 'Schedule',
    desc: 'Select your scrap items, pickup address, and preferred time slot.',
    image: '/assets/uncle_wave.jpg',
  },
  {
    step: '02',
    title: 'Weigh',
    desc: 'Our pickup partner weighs every bundle on a calibrated digital scale.',
    image: '/assets/uncle_scale.jpg',
  },
  {
    step: '03',
    title: 'Get Paid',
    desc: 'Receive instant UPI or cash at the doorstep, or bank settlement for bulk lots.',
    image: '/assets/uncle_cash.jpg',
  },
];

export default function HomePage() {
  return (
    <div className="animate-fade-up">
      {/* 2. Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <span className="inline-flex items-center rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-semibold text-[#15803D]">
              Doorstep Pickup &amp; Bulk Scrap Marketplace
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-[#1C1B1F] sm:text-5xl lg:text-6xl">
              Sell scrap cleanly, from a bundle to a truckload.
            </h1>
            <p className="max-w-xl text-base text-[#525866] sm:text-lg">
              Book reliable doorstep pickups for your home or trade bulk industrial scrap directly
              with verified recyclers.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/book-pickup"
                className="rounded-xl bg-[#1C1B1F] px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#15803D]"
              >
                Book a Pickup
              </Link>
              <Link
                href="/register"
                className="rounded-xl border border-[#1C1B1F] bg-white px-6 py-3.5 text-sm font-semibold text-[#1C1B1F] transition-colors hover:bg-[#DCFCE7]"
              >
                Sell in Bulk
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[380px] rounded-3xl border border-[#E5EAE6] bg-white p-5 shadow-sm">
            <div className="overflow-hidden rounded-2xl bg-[#DCFCE7]/30">
              <Image
                src="/assets/mascot_master.jpg"
                alt="Scrapio Uncle mascot giving a thumbs up"
                width={380}
                height={380}
                priority
                className="aspect-square w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Audience toggle */}
      <AudienceToggleSection />

      {/* 4. Three steps */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
            How It Works
          </p>
          <h2 className="mt-1 text-2xl font-bold text-[#1C1B1F] sm:text-3xl">
            Three simple steps
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="rounded-2xl border border-[#E5EAE6] bg-white p-6 shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <div className="mx-auto mb-5 w-40 overflow-hidden rounded-2xl bg-[#FAFBF9]">
                <Image
                  src={s.image}
                  alt={s.title}
                  width={180}
                  height={180}
                  className="aspect-square w-full object-contain"
                />
              </div>
              <span className="inline-block rounded-full bg-[#F5B820]/25 px-3 py-0.5 text-xs font-bold text-[#1C1B1F]">
                Step {s.step}
              </span>
              <h3 className="mt-2 text-xl font-bold text-[#1C1B1F]">{s.title}</h3>
              <p className="mt-1 text-sm text-[#525866]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Rate cards */}
      <RatePreviewGrid />

      {/* 6. Bulk marketplace, 7. Lot builder, 8. Live bid demo */}
      <BulkMarketplaceAndLotBuilder />

      {/* 9. Trust features, 10. FAQ */}
      <TrustAndFaqSection />

      {/* 11. Final CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#1C1B1F] p-8 text-white sm:flex-row sm:items-center sm:p-12">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold sm:text-3xl">Ready to clear out your scrap?</h2>
            <p className="text-sm text-gray-300 sm:text-base">
              Book a doorstep pickup or register your business for bulk bidding in [CITY].
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/book-pickup"
              className="rounded-xl bg-[#12B857] px-6 py-3 text-sm font-semibold text-white hover:bg-[#15803D]"
            >
              Book a Pickup
            </Link>
            <Link
              href="/register"
              className="rounded-xl bg-[#F5B820] px-6 py-3 text-sm font-semibold text-[#1C1B1F] hover:opacity-90"
            >
              Sell in Bulk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
