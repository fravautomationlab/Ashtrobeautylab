import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Facebook, Instagram, Star } from 'lucide-react';
import {
  CLIENT_REVIEWS,
  PORTFOLIO_WORK,
  STUDIO_ARTISANS,
  STUDIO_IMAGES,
  STUDIO_INFO,
} from '../data/studio';
import { StudioImage } from './StudioImage';

export function SpaceStandardsSection() {
  return (
    <section
      id="space"
      aria-labelledby="space-heading"
      className="bg-[#FFFFFF] text-[#14110F] py-20 md:py-28 px-6 md:px-10 border-t border-[#14110F]/12"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 overflow-hidden border border-[#14110F]/12 bg-[#F3EFE7]"
        >
          <div className="aspect-[16/11] lg:aspect-auto lg:h-full w-full overflow-hidden">
            <StudioImage
              src={STUDIO_IMAGES.studioLounge}
              alt="Sunlit seating alcove with fluted oak wall and bouclé armchair inside Ashtro Beauty Lab"
              label="Inside 7405 Memphis Ave"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] uppercase text-[#5C3A2E]">
              Inside 7405 Memphis Ave
            </p>
            <h2
              id="space-heading"
              className="font-display text-4xl md:text-5xl text-[#14110F] mt-2 leading-[1.08]"
            >
              A calm studio built for real rest—not assembly-line appointments.
            </h2>
            <p className="mt-4 text-base md:text-lg text-[#2E2723] leading-relaxed">
              We take our time on prep, keep pricing honest before we begin, and welcome every guest in English or Spanish.
            </p>
          </div>

          <div className="divide-y divide-[#14110F]/12 border-y border-[#14110F]/12">
            <div className="py-5">
              <h3 className="text-lg font-semibold text-[#14110F]">
                Natural nail health first
              </h3>
              <p className="mt-1.5 text-base text-[#2E2723] leading-relaxed">
                Dry cuticle refinement, rubber-base &amp; builder reinforcement, and gentle soak-off care that protects your real nails.
              </p>
            </div>
            <div className="py-5">
              <h3 className="text-lg font-semibold text-[#14110F]">
                Clear Level 1–3 nail art pricing
              </h3>
              <p className="mt-1.5 text-base text-[#2E2723] leading-relaxed">
                From clean French micro-tips ($10) and marble ombré ($20) to full 3D sculpted art ($30) with zero surprises at checkout.
              </p>
            </div>
            <div className="py-5">
              <h3 className="text-lg font-semibold text-[#14110F]">
                Español
              </h3>
              <p className="mt-1.5 text-base text-[#2E2723] leading-relaxed">
                Bilingual artists across our chairs so you can explain the exact shape, tone, or cut you want comfortably.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ArtisansSection() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="bg-[#F3EFE7] text-[#14110F] py-20 md:py-28 px-6 md:px-10 border-t border-[#14110F]/12"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="max-w-2xl pb-12">
          <p className="text-sm font-semibold tracking-[0.16em] uppercase text-[#5C3A2E]">
            Meet the Team
          </p>
          <h2
            id="team-heading"
            className="font-display text-4xl md:text-5xl text-[#14110F] mt-2 leading-[1.08]"
          >
            Five specialists ready to welcome you.
          </h2>
          <p className="mt-3 text-base md:text-lg text-[#2E2723] leading-relaxed">
            See what each artist specializes in and go straight to booking with the person who fits your visit today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {STUDIO_ARTISANS.map((artisan, idx) => {
            const isTrailingOdd =
              STUDIO_ARTISANS.length % 2 === 1 && idx === STUDIO_ARTISANS.length - 1;
            return (
              <motion.article
                key={artisan.id}
                data-testid={`team-card-${artisan.id}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`bg-[#FAF9F7] border border-[#14110F]/15 overflow-hidden ${
                  isTrailingOdd
                    ? 'lg:col-span-2 grid grid-cols-1 lg:grid-cols-2'
                    : 'flex flex-col justify-between'
                }`}
              >
                <div
                  className={`overflow-hidden bg-[#EAE3D9] ${
                    isTrailingOdd
                      ? 'aspect-[4/3] lg:aspect-auto lg:h-full border-b lg:border-b-0 lg:border-r border-[#14110F]/10'
                      : 'aspect-[4/3] border-b border-[#14110F]/10'
                  }`}
                >
                  <StudioImage
                    src={artisan.image}
                    alt={artisan.imageAlt}
                    label={`${artisan.name} · ${artisan.focus}`}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-col justify-between">
                  <div className="p-7 md:p-9">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm font-semibold text-[#5C3A2E]">
                      <span>{artisan.role}</span>
                      {artisan.languageNote && (
                        <span className="text-[#14110F]">{artisan.languageNote}</span>
                      )}
                    </div>
                    <h3 className="font-display text-3xl md:text-4xl text-[#14110F] mt-2">
                      {artisan.name}
                    </h3>
                    <p className="mt-1.5 text-base font-semibold text-[#14110F]">
                      {artisan.focus}
                    </p>
                    <p className="mt-4 text-base md:text-lg text-[#2E2723] leading-relaxed">
                      {artisan.bio}
                    </p>
                  </div>

                  <div className="px-7 pb-7 md:px-9 md:pb-9">
                    <a
                      href={STUDIO_INFO.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 text-base font-semibold bg-[#14110F] text-[#FAF9F7] hover:bg-[#3A322D] transition-colors whitespace-nowrap"
                    >
                      <span>Book with {artisan.name}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#FAF9F7] text-[#14110F] py-20 md:py-28 px-6 md:px-10 border-t border-[#14110F]/12"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="max-w-2xl pb-10 md:pb-12">
          <p className="text-sm font-semibold tracking-[0.16em] uppercase text-[#5C3A2E]">
            From the Studio
          </p>
          <h2
            id="gallery-heading"
            className="font-display text-4xl md:text-5xl text-[#14110F] mt-2 leading-[1.08]"
          >
            A few recent looks from the studio.
          </h2>
          <p className="mt-4 text-base md:text-lg text-[#2E2723] leading-relaxed">
            From hand-painted nail art to dimensional color, here is a look at work by our team.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-12 gap-4 md:gap-6">
          {PORTFOLIO_WORK.map((work, index) => {
            const featured = index === 0;
            return (
              <figure
                key={work.id}
                className={`group overflow-hidden bg-[#EFECE5] ${
                  featured
                    ? 'col-span-2 lg:col-span-6 lg:row-span-2 lg:flex lg:flex-col'
                    : index === 1
                      ? 'col-span-2 lg:col-span-3'
                      : 'col-span-1 lg:col-span-3'
                }`}
              >
                <div
                  className={`overflow-hidden ${
                    featured
                      ? 'aspect-[16/9] lg:aspect-auto lg:flex-1'
                      : index === 1
                        ? 'aspect-[16/9] lg:aspect-[4/5]'
                        : 'aspect-[4/5]'
                  }`}
                >
                  <StudioImage
                    src={work.image}
                    alt={work.imageAlt}
                    label={work.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="px-4 py-3 md:px-5 md:py-4 text-sm md:text-base font-semibold text-[#2E2723]">
                  {work.title}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const activeReview = CLIENT_REVIEWS[activeReviewIndex];

  const showPreviousReview = () => {
    setActiveReviewIndex((index) => (index - 1 + CLIENT_REVIEWS.length) % CLIENT_REVIEWS.length);
  };
  const showNextReview = () => {
    setActiveReviewIndex((index) => (index + 1) % CLIENT_REVIEWS.length);
  };

  useEffect(() => {
    if (isPaused || CLIENT_REVIEWS.length < 2) return;
    const timer = window.setInterval(showNextReview, 7000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-[#F3EFE7] text-[#14110F] py-20 md:py-28 px-6 md:px-10 border-t border-[#14110F]/12"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.16em] uppercase text-[#5C3A2E]">
            Notes from our guests
          </p>
          <h2
            id="reviews-heading"
            className="font-display text-4xl md:text-5xl text-[#14110F] mt-2 leading-[1.08]"
          >
            Kind words from around the neighborhood.
          </h2>
        </div>

        <div
          className="mt-10 md:mt-12"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client reviews"
          tabIndex={0}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') showPreviousReview();
            if (event.key === 'ArrowRight') showNextReview();
          }}
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX.current;
            const distance = touchEndX - touchStartX.current;
            if (Math.abs(distance) > 50) {
              if (distance > 0) showPreviousReview();
              else showNextReview();
            }
            touchStartX.current = null;
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-[88px_minmax(0,1fr)_88px] items-stretch gap-4">
            <button
              type="button"
              onClick={showPreviousReview}
              aria-label="Previous review"
              className="hidden md:inline-flex h-full min-h-40 items-center justify-center border border-[#14110F]/20 text-[#14110F] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C3A2E]"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>

            <div
              className="min-h-[280px] md:min-h-[320px] flex flex-col justify-between p-8 md:p-12 bg-[#FFFFFF] border border-[#14110F]/15"
              aria-live="polite"
              aria-atomic="true"
            >
              <motion.blockquote
                key={activeReview.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div
                  role="img"
                  aria-label={`${activeReview.rating} out of 5 Google stars`}
                  className="mb-3 flex items-center gap-1 text-[#F4B400]"
                >
                  {Array.from({ length: activeReview.rating }, (_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <span className="font-display text-6xl leading-none text-[#C4A89A]" aria-hidden="true">“</span>
                <p className="font-display text-3xl md:text-4xl lg:text-5xl text-[#14110F] leading-[1.18] -mt-5">
                  {activeReview.quote}
                </p>
                <footer className="mt-7 text-base">
                  <span className="text-[#5C3A2E] font-semibold">{activeReview.author}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="text-[#2E2723]">{activeReview.visitFocus}</span>
                </footer>
              </motion.blockquote>
            </div>

            <button
              type="button"
              onClick={showNextReview}
              aria-label="Next review"
              className="hidden md:inline-flex h-full min-h-40 items-center justify-center border border-[#14110F]/20 text-[#14110F] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C3A2E]"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 flex items-center justify-between gap-5">
            <div className="flex items-center gap-2" role="group" aria-label="Choose a review">
              {CLIENT_REVIEWS.map((review, index) => (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => setActiveReviewIndex(index)}
                  aria-label={`Show review ${index + 1} of ${CLIENT_REVIEWS.length}`}
                  aria-current={index === activeReviewIndex ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5C3A2E] ${
                    index === activeReviewIndex
                      ? 'w-8 bg-[#5C3A2E]'
                      : 'w-2.5 bg-[#14110F]/30 hover:bg-[#14110F]/60'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={showPreviousReview}
                aria-label="Previous review"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#14110F]/25 text-[#14110F] hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNextReview}
                aria-label="Next review"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#14110F]/25 text-[#14110F] hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#14110F]/15 pt-6">
          <p className="text-base text-[#2E2723]">Enjoyed your visit? Share your experience.</p>
          <a
            href={STUDIO_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#14110F] hover:text-[#5C3A2E] border-b border-[#14110F]/40 hover:border-[#5C3A2E] pb-1"
          >
            Leave a Google review
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function ReviewsAndVisitSection() {
  const mapQuery = encodeURIComponent(`${STUDIO_INFO.addressLine}, ${STUDIO_INFO.cityStateZip}`);

  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="bg-[#211D1A] text-[#FAF9F7] py-20 md:py-28 px-6 md:px-10"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-0">
          <div className="lg:col-span-5">
            <div className="p-8 md:p-10 bg-[#2B2521] border border-[#FAF9F7]/15 h-full flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold tracking-[0.16em] uppercase text-[#E4C3B6]">
                    Find the Studio
                  </p>
                  <h2
                    id="visit-heading"
                    className="font-display text-3xl md:text-4xl text-[#FAF9F7] mt-1"
                  >
                    {STUDIO_INFO.addressLine}
                  </h2>
                  <p className="text-base text-[#E8E0D6] mt-1">
                    {STUDIO_INFO.cityStateZip} · {STUDIO_INFO.bilingualNote}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#FAF9F7]/15">
                  <p className="text-sm font-semibold tracking-[0.16em] uppercase text-[#E4C3B6] mb-3">
                    Hours of Operation
                  </p>
                  <dl className="space-y-2.5 text-base">
                    {STUDIO_INFO.hours.map((row) => (
                      <div key={row.day} className="flex items-center justify-between gap-4">
                        <dt className="text-[#E8E0D6]">{row.day}</dt>
                        <dd className="tabular-nums text-[#FAF9F7] font-semibold">{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="pt-6 border-t border-[#FAF9F7]/15 grid grid-cols-1 sm:grid-cols-2 gap-4 text-base">
                  <div>
                    <span className="block text-sm text-[#E8E0D6]">Call or Text</span>
                    <a
                      href={STUDIO_INFO.phoneHref}
                      className="text-[#FAF9F7] font-semibold hover:text-[#E4C3B6] transition-colors tabular-nums"
                    >
                      {STUDIO_INFO.phoneDisplay}
                    </a>
                  </div>
                  <div>
                    <span className="block text-sm text-[#E8E0D6]">Email</span>
                    <a
                      href={`mailto:${STUDIO_INFO.email}`}
                      className="text-[#FAF9F7] font-semibold hover:text-[#E4C3B6] transition-colors break-all"
                    >
                      {STUDIO_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <a
                  href={STUDIO_INFO.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-4 px-6 text-base font-semibold bg-[#FAF9F7] text-[#14110F] hover:bg-[#EAE3D9] transition-colors whitespace-nowrap"
                >
                  <span>Book Now</span>
                  <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 min-h-[360px] lg:min-h-0 border border-[#FAF9F7]/15 bg-[#2B2521] overflow-hidden">
            <iframe
              title={`Google Maps location for ${STUDIO_INFO.name}`}
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-full min-h-[360px] w-full border-0"
            />
          </div>
        </div>

        <footer className="pt-10 md:pt-12 text-[#E8E0D6]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 md:pb-12">
            <div className="md:col-span-5">
              <a
                href="#top"
                className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#FAF9F7] hover:text-[#E4C3B6] transition-colors"
              >
                {STUDIO_INFO.name}
              </a>
              <p className="mt-3 max-w-sm text-base leading-relaxed">
                Nails, hair, and thoughtful care—right here in Brooklyn.
              </p>
              <div className="mt-5 flex items-center gap-4 text-[#E4C3B6]">
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Ashtro Beauty Lab on Instagram"
                  className="hover:text-[#FAF9F7] transition-colors"
                >
                  <Instagram className="h-7 w-7" aria-hidden="true" />
                </a>
                <a
                  href={STUDIO_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Ashtro Beauty Lab on Facebook"
                  className="hover:text-[#FAF9F7] transition-colors"
                >
                  <Facebook className="h-7 w-7" aria-hidden="true" />
                </a>
              </div>
            </div>

            <nav aria-label="Footer navigation" className="md:col-span-3">
              <h3 className="text-sm font-semibold text-[#E4C3B6] mb-4">Explore</h3>
              <ul className="space-y-3 text-sm">
                <li><a href="#what-we-do" className="hover:text-[#FAF9F7] transition-colors">What we do</a></li>
                <li><a href="#services" className="hover:text-[#FAF9F7] transition-colors">Service menu</a></li>
                <li><a href="#team" className="hover:text-[#FAF9F7] transition-colors">Meet the team</a></li>
                <li><a href="#gallery" className="hover:text-[#FAF9F7] transition-colors">Our work</a></li>
              </ul>
            </nav>

            <div className="md:col-span-4">
              <h3 className="text-sm font-semibold text-[#E4C3B6] mb-4">Come by</h3>
              <address className="not-italic text-sm leading-relaxed">
                {STUDIO_INFO.addressLine}<br />
                {STUDIO_INFO.cityStateZip}
              </address>
              <a
                href={STUDIO_INFO.phoneHref}
                className="mt-3 block w-fit text-sm hover:text-[#FAF9F7] transition-colors tabular-nums"
              >
                {STUDIO_INFO.phoneDisplay}
              </a>
              <a
                href={STUDIO_INFO.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-fit items-center gap-2 border-b border-[#E4C3B6] pb-1 text-sm font-semibold text-[#FAF9F7] hover:text-[#E4C3B6] transition-colors"
              >
                Book your visit
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="border-t border-[#FAF9F7]/15 pt-5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-[#E8E0D6]/80">
            <span>© 2026 {STUDIO_INFO.name}</span>
            <span>{STUDIO_INFO.bilingualNote}</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
