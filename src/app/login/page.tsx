'use client';

import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);

  const sendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setOtpSent(true);
  };

  const verifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.trim() !== '123456') {
      setError('Demo OTP is 123456.');
      return;
    }
    setError('');
    setLoggedIn(true);
  };

  if (loggedIn) {
    return (
      <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-[#E5EAE6] bg-white p-8 text-center shadow-sm">
          <CheckCircle2 className="mx-auto text-[#12B857]" size={40} />
          <h1 className="mt-4 text-2xl font-bold text-[#1C1B1F]">Signed In (Demo UI)</h1>
          <p className="mt-2 text-sm text-[#525866]">+91 {phone}</p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-xl bg-[#1C1B1F] px-6 py-3 text-sm font-semibold text-white"
          >
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-[#1C1B1F]">
          {otpSent ? 'Enter OTP' : 'Login to Scrapio'}
        </h1>
        <p className="mt-1 text-sm text-[#525866]">
          {otpSent
            ? `Enter the 6-digit code for +91 ${phone} (Demo: 123456).`
            : 'Enter your 10-digit mobile number to continue.'}
        </p>

        {!otpSent ? (
          <form onSubmit={sendOtp} noValidate className="mt-6 space-y-4">
            <label className="block text-sm font-medium text-[#1C1B1F]">
              Mobile Number
              <div className="mt-1.5 flex overflow-hidden rounded-xl border border-[#E5EAE6] bg-[#FAFBF9]">
                <span className="border-r border-[#E5EAE6] px-3 py-2.5 text-sm font-medium text-[#525866]">
                  +91
                </span>
                <input
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9876543210"
                  className="w-full bg-transparent px-3 py-2.5 text-sm focus:outline-none"
                />
              </div>
            </label>
            {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#1C1B1F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#15803D]"
            >
              Send OTP
            </button>
          </form>
        ) : (
          <form onSubmit={verifyOtp} noValidate className="mt-6 space-y-4">
            <label className="block text-sm font-medium text-[#1C1B1F]">
              6-Digit Code
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="123456"
                className="mt-1.5 w-full rounded-xl border border-[#E5EAE6] bg-[#FAFBF9] px-4 py-3 text-center text-lg font-bold tracking-[0.35em]"
              />
            </label>
            {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#12B857] px-6 py-3 text-sm font-semibold text-white hover:bg-[#15803D]"
            >
              Verify &amp; Continue
            </button>
            <button
              type="button"
              onClick={() => {
                setOtpSent(false);
                setOtp('');
                setError('');
              }}
              className="w-full text-center text-xs font-medium text-[#525866] underline"
            >
              Change mobile number
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
