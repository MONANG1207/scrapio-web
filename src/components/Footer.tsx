import Link from 'next/link';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer id="footer" className="border-t border-[#E5EAE6] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <Logo />
            <p className="text-sm text-[#525866]">
              Doorstep scrap pickup for households and direct bulk bidding for businesses in [CITY].
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#1C1B1F]">Platform</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#525866]">
              <li>
                <Link href="/rates" className="hover:text-[#12B857]">
                  Scrap Rates
                </Link>
              </li>
              <li>
                <Link href="/book-pickup" className="hover:text-[#12B857]">
                  Book a Pickup
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-[#12B857]">
                  Business Registration
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#12B857]">
                  Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#1C1B1F]">Contact</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#525866]">
              <li>Phone: [PHONE]</li>
              <li>WhatsApp: [WHATSAPP]</li>
              <li>Email: [EMAIL]</li>
              <li>Service Area: [CITY]</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#1C1B1F]">Legal</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#525866]">
              <li>
                <Link href="/#faq" className="hover:text-[#12B857]">
                  Terms &amp; Conditions (Demo)
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-[#12B857]">
                  Privacy Policy (Demo)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E5EAE6] pt-6 text-xs text-[#525866] sm:flex-row sm:items-center">
          <p>© 2026 Scrapio. Prototype UI with sample data.</p>
          <p>Rates vary by area and material condition.</p>
        </div>
      </div>
    </footer>
  );
}
