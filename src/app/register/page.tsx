'use client';

import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function RegisterPage() {
  const [role, setRole] = useState<'seller' | 'buyer'>('seller');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [gst, setGst] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !company.trim()) {
      setError('Enter your name and company name.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(gst.trim().toUpperCase())) {
      setError('Enter a valid 15-character GST number (e.g. 24AABCS1234A1Z5).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-[#E5EAE6] bg-white p-8 text-center shadow-sm">
          <CheckCircle2 className="mx-auto text-[#12B857]" size={40} />
          <h1 className="mt-4 text-2xl font-bold text-[#1C1B1F]">Registration Received (Demo)</h1>
          <p className="mt-2 text-sm text-[#525866]">
            {company} registered as a bulk {role}. No backend data was sent in this prototype.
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
    <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-[#1C1B1F]">Business Registration</h1>
      <p className="mt-1 text-sm text-[#525866]">
        Register to sell bulk industrial scrap or place bids as a verified buyer.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 space-y-5 rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Account type">
          {(['seller', 'buyer'] as const).map((r) => (
            <button
              key={r}
              type="button"
              role="radio"
              aria-checked={role === r}
              onClick={() => setRole(r)}
              className={`rounded-2xl border p-4 text-left transition-colors ${
                role === r
                  ? 'border-[#12B857] bg-[#DCFCE7]/50'
                  : 'border-[#E5EAE6] bg-[#FAFBF9]'
              }`}
            >
              <p className="font-bold capitalize text-[#1C1B1F]">{r}</p>
              <p className="text-xs text-[#525866]">
                {r === 'seller' ? 'I have bulk scrap to sell' : 'I buy bulk scrap lots'}
              </p>
            </button>
          ))}
        </div>

        <label className="block text-sm font-medium text-[#1C1B1F]">
          Contact Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-3.5 py-2.5 text-sm"
          />
        </label>

        <label className="block text-sm font-medium text-[#1C1B1F]">
          Company Name
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-3.5 py-2.5 text-sm"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-[#1C1B1F]">
            Phone Number
            <input
              type="tel"
              maxLength={10}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="9876543210"
              className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-3.5 py-2.5 text-sm"
            />
          </label>
          <label className="block text-sm font-medium text-[#1C1B1F]">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ops@company.in"
              className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-3.5 py-2.5 text-sm"
            />
          </label>
        </div>

        <label className="block text-sm font-medium text-[#1C1B1F]">
          GST Number
          <input
            type="text"
            maxLength={15}
            value={gst}
            onChange={(e) => setGst(e.target.value)}
            placeholder="24AABCS1234A1Z5"
            className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-3.5 py-2.5 text-sm uppercase"
          />
        </label>

        {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}

        <button
          type="submit"
          className="w-full rounded-xl bg-[#1C1B1F] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#15803D]"
        >
          Submit Registration
        </button>
      </form>
    </div>
  );
}
