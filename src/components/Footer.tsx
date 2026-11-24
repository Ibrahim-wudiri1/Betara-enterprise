import { COMPANY_INFO, NavPage } from '../data/companyData';
import { NewsletterSignup } from './NewsletterSignup';

interface FooterProps {
  onNavigate: (page: NavPage) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#111C16] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={COMPANY_INFO.logoUrl}
                alt="Betara Muhammad Enterprises Logo"
                referrerPolicy="no-referrer"
                className="h-12 w-12 object-contain rounded-lg bg-white p-1 shrink-0"
              />
              <div>
                <p className="font-display font-bold text-lg text-white leading-tight">
                  {COMPANY_INFO.name}
                </p>
                <p className="text-xs text-[#E5A00D] font-medium mt-0.5">
                  {COMPANY_INFO.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Sourcing, preserving, and supplying natural sorghum stalks, groundnut hay, and cowpea husks from Biu, Borno South to livestock farmers across North-East Nigeria.
            </p>
            <div className="text-xs font-mono text-white/60 space-y-1 pt-1 tabular-nums">
              <p>Reg. No: {COMPANY_INFO.registrationNumber} · Est. {COMPANY_INFO.yearEstablished}</p>
              <p>Head Office: {COMPANY_INFO.headOffice}</p>
            </div>
          </div>

          {/* Navigation & Direct Contact */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-8 lg:grid-cols-1 lg:gap-6">
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Navigation</h3>
              <ul className="space-y-2 text-sm text-white/75">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('products')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Animal Feed Products
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('company')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Company & ₦15M Growth Plan
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('blog')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Field Blog & Updates
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Contact & Orders
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-2">Direct Contact</h3>
              <p className="text-sm text-white/75">CEO: {COMPANY_INFO.ceo}</p>
              <p className="text-sm text-white/75 mt-1">
                <a href={COMPANY_INFO.phoneHref} className="hover:text-[#E5A00D] transition-colors font-mono tabular-nums">
                  {COMPANY_INFO.phone}
                </a>
              </p>
              <p className="text-sm text-white/75 mt-1">
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[#E5A00D] transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-base font-semibold text-white">
              Receive Harvest & Supply Updates
            </h3>
            <p className="text-sm text-white/75 leading-relaxed">
              Join livestock producers, agricultural suppliers, and partners receiving stock availability notices and company updates from Biu.
            </p>
            <NewsletterSignup source="footer" dark />
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name} ({COMPANY_INFO.registrationNumber}). All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className="text-white/65 hover:text-[#E5A00D] transition-colors underline underline-offset-4 cursor-pointer"
          >
            Admin Dashboard
          </button>
        </div>
      </div>
    </footer>
  );
}
