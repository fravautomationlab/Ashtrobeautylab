import { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  STUDIO_INFO,
  STUDIO_SERVICES,
  type ServiceCategory,
} from '../data/studio';
import {
  filterServices,
  formatCurrency,
  formatDuration,
} from '../utils/booking';

interface ServiceCatalogSectionProps {
  activeCategory: ServiceCategory;
  onCategoryChange: (category: ServiceCategory) => void;
}

export function ServiceCatalogSection({
  activeCategory,
  onCategoryChange,
}: ServiceCatalogSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(
    () => filterServices(STUDIO_SERVICES, activeCategory, searchQuery),
    [activeCategory, searchQuery]
  );

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#FAF9F7] text-[#14110F] py-20 md:py-28 px-6 md:px-10 border-t border-[#14110F]/12"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#14110F]/12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.16em] uppercase text-[#5C3A2E]">
              Service Menu &amp; Pricing
            </p>
            <h2
              id="services-heading"
              className="font-display text-4xl md:text-5xl text-[#14110F] mt-2 leading-[1.08]"
            >
              Honest prices, zero guesswork.
            </h2>
            <p className="mt-3 text-base md:text-lg text-[#2E2723] leading-relaxed">
              Browse every nail, pedicure, hair, and skin service below, then tap Book Now when you are ready to reserve your time.
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="service-search" className="sr-only">
              Search treatments
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#2E2723] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="service-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search manicures, pedis, art..."
                className="w-full pl-10 pr-4 py-3 bg-white border border-[#14110F]/25 text-base text-[#14110F] placeholder:text-[#2E2723]/65 focus:outline-none focus:border-[#14110F]"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="flex flex-wrap items-center gap-2.5 py-6 border-b border-[#14110F]/12"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(category)}
                className={`px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#14110F] text-[#FAF9F7]'
                    : 'bg-[#EDE7DC] text-[#2E2723] hover:text-[#14110F] hover:bg-[#E2D9C9]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Read-Only Service Ledger */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center border-b border-[#14110F]/12">
            <p className="font-display text-2xl md:text-3xl text-[#14110F]">
              No treatments match &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onCategoryChange('All');
              }}
              className="mt-5 px-6 py-3 text-sm font-semibold bg-[#14110F] text-[#FAF9F7] cursor-pointer"
            >
              Reset menu filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {filtered.map((service) => (
              <div
                key={service.id}
                data-testid={`service-row-${service.id}`}
                className="py-6 border-b border-[#14110F]/12 flex items-start justify-between gap-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-lg md:text-xl font-semibold text-[#14110F]">
                      {service.name}
                    </h3>
                    <span className="text-sm font-medium text-[#2E2723] tabular-nums">
                      {formatDuration(service.durationMinutes)}
                    </span>
                    {service.specialistHint && (
                      <span className="text-sm font-semibold text-[#5C3A2E]">
                        · {service.specialistHint}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-base text-[#2E2723] leading-relaxed max-w-lg">
                    {service.summary}
                  </p>
                </div>

                <div className="shrink-0 pt-0.5">
                  <span className="text-lg md:text-xl font-semibold tabular-nums text-[#14110F]">
                    {formatCurrency(service.price, service.pricePlus)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Direct Booking Callout */}
        <div className="mt-10 p-6 md:p-8 bg-[#F1EDE4] border border-[#14110F]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <p className="text-lg md:text-xl font-semibold text-[#14110F]">
              Ready to reserve your chair?
            </p>
            <p className="mt-1 text-base text-[#2E2723]">
              Pick your service, specialist, and time directly on our online booking page.
            </p>
          </div>

          <a
            href={STUDIO_INFO.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold bg-[#14110F] text-[#FAF9F7] hover:bg-[#3A322D] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Book Now</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
