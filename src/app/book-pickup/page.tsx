'use client';

import { CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { SAMPLE_RATES } from '../../data/rates';

export default function BookPickupPage() {
  const [step, setStep] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>(['newspaper']);
  const [weightEst, setWeightEst] = useState('15');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [date, setDate] = useState('2027-01-01');
  const [slot, setSlot] = useState('Morning (9 AM – 12 PM)');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const nextStep = () => {
    setError('');
    if (step === 1) {
      if (selectedIds.length === 0) {
        setError('Select at least one scrap category.');
        return;
      }
      if (!weightEst || Number(weightEst) <= 0) {
        setError('Enter an approximate weight greater than 0 kg.');
        return;
      }
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!address.trim() || !city.trim()) {
        setError('Enter your pickup address and city.');
        return;
      }
      if (!/^\d{6}$/.test(pincode.trim())) {
        setError('Enter a valid 6-digit pincode.');
        return;
      }
      setStep(3);
      return;
    }
    if (step === 3) {
      if (!date) {
        setError('Select a pickup date.');
        return;
      }
      setStep(4);
    }
  };

  if (done) {
    return (
      <div className="mx-auto max-w-xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-[#E5EAE6] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto w-32 overflow-hidden rounded-2xl bg-[#DCFCE7]/40 p-2">
            <Image
              src="/assets/uncle_cash.jpg"
              alt="Pickup confirmed"
              width={140}
              height={140}
              className="aspect-square w-full object-contain"
            />
          </div>
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#15803D]">
            <CheckCircle2 size={14} />
            <span>Demo Booking Confirmed</span>
          </div>
          <h1 className="mt-3 text-2xl font-bold text-[#1C1B1F]">Pickup Scheduled</h1>
          <p className="mt-2 text-sm text-[#525866]">
            {date} · {slot} at {address}, {city} ({pincode})
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-xl bg-[#1C1B1F] px-6 py-3 text-sm font-semibold text-white"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
          Step {step} of 4
        </p>
        <h1 className="text-3xl font-bold text-[#1C1B1F]">Book a Doorstep Pickup</h1>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2" aria-hidden="true">
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            className={`h-2 rounded-full ${
              s <= step ? 'bg-[#12B857]' : 'bg-[#E5EAE6]'
            }`}
          />
        ))}
      </div>

      <div className="mt-8 rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-sm sm:p-8">
        {step === 1 ? (
          <div className="space-y-5">
            <h2 className="text-lg font-bold text-[#1C1B1F]">1. Select scrap items</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SAMPLE_RATES.map((item) => {
                const active = selectedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleItem(item.id)}
                    className={`rounded-2xl border p-3 text-left transition-colors ${
                      active
                        ? 'border-[#12B857] bg-[#DCFCE7]/50'
                        : 'border-[#E5EAE6] bg-[#FAFBF9]'
                    }`}
                  >
                    <p className="text-sm font-semibold text-[#1C1B1F]">{item.name}</p>
                    <p className="text-xs text-[#15803D]">
                      ₹{item.price}/{item.unit}
                    </p>
                  </button>
                );
              })}
            </div>
            <label className="block text-sm font-medium text-[#1C1B1F]">
              Approximate total weight (kg)
              <input
                type="number"
                min={1}
                value={weightEst}
                onChange={(e) => setWeightEst(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-3.5 py-2.5 text-sm"
              />
            </label>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-[#1C1B1F]">2. Pickup address</h2>
            <label className="block text-sm font-medium text-[#1C1B1F]">
              Street / House / Flat No.
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="B-12, Shanti Nagar"
                className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-3.5 py-2.5 text-sm"
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-[#1C1B1F]">
                City
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="[CITY]"
                  className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="block text-sm font-medium text-[#1C1B1F]">
                Pincode
                <input
                  type="text"
                  maxLength={6}
                  inputMode="numeric"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="380001"
                  className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-3.5 py-2.5 text-sm"
                />
              </label>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-[#1C1B1F]">3. Date and time slot</h2>
            <label className="block text-sm font-medium text-[#1C1B1F]">
              Pickup date
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="block text-sm font-medium text-[#1C1B1F]">
              Time slot
              <select
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-3.5 py-2.5 text-sm"
              >
                <option>Morning (9 AM – 12 PM)</option>
                <option>Afternoon (12 PM – 4 PM)</option>
                <option>Evening (4 PM – 7 PM)</option>
              </select>
            </label>
          </div>
        ) : null}

        {step === 4 ? (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-[#1C1B1F]">4. Confirm pickup details</h2>
            <div className="space-y-2 rounded-2xl bg-[#FAFBF9] p-4 text-sm">
              <p>
                <strong>Items:</strong> {selectedIds.join(', ')} (~{weightEst} kg)
              </p>
              <p>
                <strong>Address:</strong> {address}, {city} - {pincode}
              </p>
              <p>
                <strong>Slot:</strong> {date} · {slot}
              </p>
            </div>
          </div>
        ) : null}

        {error ? <p className="mt-4 text-sm font-medium text-red-600">{error}</p> : null}

        <div className="mt-6 flex flex-wrap justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => {
                setError('');
                setStep((s) => s - 1);
              }}
              className="rounded-xl border border-[#E5EAE6] px-5 py-3 text-sm font-semibold text-[#1C1B1F]"
            >
              Back
            </button>
          ) : (
            <span />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={nextStep}
              className="rounded-xl bg-[#1C1B1F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#15803D]"
            >
              Next
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setDone(true)}
              className="rounded-xl bg-[#12B857] px-6 py-3 text-sm font-semibold text-white hover:bg-[#15803D]"
            >
              Confirm Pickup
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
