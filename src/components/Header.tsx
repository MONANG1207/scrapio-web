'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Logo } from './Logo';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/#how-it-works', label: 'How It Works' },
  { href: '/rates', label: 'Rates' },
  { href: '/#business', label: 'For Business' },
  { href: '/#footer', label: 'Contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5EAE6] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Scrapio Home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#525866] transition-colors hover:text-[#12B857]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-xl px-4 py-2.5 text-sm font-semibold text-[#1C1B1F] transition-colors hover:bg-[#DCFCE7]"
          >
            Login
          </Link>
          <Link
            href="/book-pickup"
            className="rounded-xl bg-[#1C1B1F] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#15803D]"
          >
            Book Pickup
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5EAE6] text-[#1C1B1F] md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-[#E5EAE6] bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1C1B1F] hover:bg-[#DCFCE7]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#E5EAE6] pt-3">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="rounded-xl border border-[#E5EAE6] px-4 py-3 text-center text-sm font-semibold text-[#1C1B1F]"
              >
                Login
              </Link>
              <Link
                href="/book-pickup"
                onClick={() => setOpen(false)}
                className="rounded-xl bg-[#1C1B1F] px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Book Pickup
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
