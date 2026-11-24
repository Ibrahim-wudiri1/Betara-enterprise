import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO, NavPage } from '../data/companyData';

interface NavbarProps {
  currentPage: NavPage;
  onNavigate: (page: NavPage, productPreset?: string) => void;
}

const NAV_LINKS: { id: NavPage; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'company', label: 'About & Growth' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (page: NavPage, productPreset?: string) => {
    setMobileOpen(false);
    onNavigate(page, productPreset);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E4E0D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Clean Brand Mark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D5C2E] rounded-md"
          aria-label="Betara Muhammad Enterprises Home"
        >
          <img
            src={COMPANY_INFO.logoUrl}
            alt="Betara Muhammad Enterprises Logo"
            referrerPolicy="no-referrer"
            className="h-9 w-9 sm:h-10 sm:w-10 object-contain rounded-md border border-[#E4E0D5] bg-white p-0.5 shrink-0"
          />
          <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[#1E2923] whitespace-nowrap shrink-0">
            Betara Muhammad Enterprises
          </span>
        </button>

        {/* Zone 2: Primary Nav Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D5C2E] ${
                  active
                    ? 'text-[#0D5C2E]'
                    : 'text-[#526058] hover:text-[#1E2923]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0D5C2E] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact', 'Bulk Feed Order')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0D5C2E] rounded-lg hover:bg-[#094220] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D5C2E]"
          >
            Order Feed
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E4E0D5] bg-white text-[#1E2923] hover:bg-[#F3F1EA] transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E4E0D5] bg-[#FAF9F6] px-4 py-4 space-y-1">
          {NAV_LINKS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors cursor-pointer min-h-[44px] flex items-center justify-between ${
                  active
                    ? 'bg-[#0D5C2E]/10 text-[#0D5C2E]'
                    : 'text-[#1E2923] hover:bg-[#F3F1EA]'
                }`}
              >
                <span>{item.label}</span>
                {active && <span className="text-xs font-mono text-[#0D5C2E]">Current</span>}
              </button>
            );
          })}
          <div className="pt-3 border-t border-[#E4E0D5] flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleLinkClick('contact', 'Bulk Feed Order')}
              className="w-full py-3 px-4 bg-[#0D5C2E] text-white text-sm font-semibold rounded-lg hover:bg-[#094220] transition-colors min-h-[44px] cursor-pointer"
            >
              Order Feed
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('admin')}
              className="w-full py-2.5 px-4 text-[#526058] text-sm font-medium rounded-lg hover:bg-[#F3F1EA] transition-colors min-h-[44px] cursor-pointer"
            >
              Admin Dashboard
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
