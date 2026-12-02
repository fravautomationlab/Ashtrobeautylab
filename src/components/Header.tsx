import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/studio';

const NAV_LINKS = [
  { href: '#what-we-do', label: 'What We Do' },
  { href: '#pedicures', label: 'Pedicures' },
  { href: '#services', label: 'Service Menu' },
  { href: '#space', label: 'The Studio' },
  { href: '#team', label: 'Meet the Team' },
  { href: '#gallery', label: 'Our Work' },
  { href: '#reviews', label: 'Guest Reviews' },
  { href: '#visit', label: 'Hours & Visit' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#FAF9F7]/95 backdrop-blur-sm border-b border-[#14110F]/15">
      <div className="max-w-[1280px] mx-auto pl-0 pr-6 md:pr-10 h-18 flex items-center justify-between gap-6">
        <a
          href="#top"
          className="font-display text-2xl md:text-[28px] tracking-tight text-[#14110F] font-semibold whitespace-nowrap shrink-0"
        >
          {STUDIO_INFO.name}
        </a>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={STUDIO_INFO.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-semibold bg-[#14110F] text-[#FAF9F7] hover:bg-[#3A322D] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Book Now</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            data-testid="hamburger-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex items-center justify-center gap-2 px-3.5 h-11 text-sm font-semibold text-[#14110F] bg-white border border-[#14110F]/25 hover:border-[#14110F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {menuOpen ? (
              <>
                <X className="w-5 h-5" aria-hidden="true" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Menu className="w-5 h-5" aria-hidden="true" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          data-testid="hamburger-drawer"
          className="bg-[#FAF9F7] border-t border-[#14110F]/15 shadow-lg"
        >
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-6 md:py-8 flex flex-col gap-5">
            <nav
              aria-label="Site navigation"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-lg font-medium text-[#14110F] hover:text-[#5C3A2E] py-3 border-b border-[#14110F]/15 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm md:text-base text-[#2E2723]">
                {STUDIO_INFO.addressLine}, {STUDIO_INFO.cityStateZip} · {STUDIO_INFO.bilingualNote}
              </p>
              <a
                href={STUDIO_INFO.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-7 text-base font-semibold bg-[#14110F] text-[#FAF9F7] hover:bg-[#3A322D] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Book Now</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
