import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  ArtisansSection,
  GallerySection,
  ReviewsSection,
  ReviewsAndVisitSection,
  SpaceStandardsSection,
} from './components/EditorialSections';
import { Header } from './components/Header';
import { Preloader } from './components/Preloader';
import { ServiceCatalogSection } from './components/ServiceCatalogSection';
import { StudioImage } from './components/StudioImage';
import {
  DISCIPLINE_PILLARS,
  STUDIO_IMAGES,
  STUDIO_INFO,
  type ServiceCategory,
} from './data/studio';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');

  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const pediPhotoRef = useRef<HTMLDivElement | null>(null);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const updateScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }

      if (!reducedMotion && pediPhotoRef.current) {
        const rect = pediPhotoRef.current.getBoundingClientRect();
        const centerDelta = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
        const offset = Math.max(-18, Math.min(18, centerDelta * -22));
        pediPhotoRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const handleDisciplineExplore = useCallback(
    (category: Exclude<ServiceCategory, 'All'>) => {
      setActiveCategory(category);
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    },
    []
  );

  return (
    <div id="top" className="min-h-screen bg-[#FAF9F7] text-[#14110F]">
      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}

      <Header />

      {/* Compositor-only scroll reading bar */}
      <div className="fixed top-[72px] inset-x-0 z-40 h-[2px] bg-[#14110F]/10 pointer-events-none">
        <div
          ref={progressBarRef}
          className="h-full bg-[#5C3A2E] origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <main>
        {/* SECTION 01 — Sun-Lit Editorial Hero + Studio Facts Strip */}
        <section
          aria-labelledby="hero-heading"
          className="pt-28 md:pt-32 pb-12 md:pb-14 px-6 md:px-10 bg-[#FAF9F7]"
        >
          <div className="max-w-[1280px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center py-2">
                <p className="text-sm font-semibold tracking-[0.16em] uppercase text-[#5C3A2E]">
                  {STUDIO_INFO.addressLine} · {STUDIO_INFO.cityStateZip}
                </p>
                <h1
                  id="hero-heading"
                  className="font-display text-[clamp(2.75rem,4.9vw,4.5rem)] leading-[1.03] text-[#14110F] mt-3"
                >
                  Your neighborhood space for nails, hair, and unhurried self-care.
                </h1>
                <p className="mt-5 text-lg md:text-xl text-[#2E2723] max-w-xl leading-relaxed">
                  Walk in feeling rushed, leave feeling taken care of. Custom acrylics, structured gel, dimensional hair color, and glowing skin care—done with patience at every chair.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <a
                    href={STUDIO_INFO.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold bg-[#14110F] text-[#FAF9F7] hover:bg-[#3A322D] transition-colors whitespace-nowrap"
                  >
                    <span>Book Now</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#services"
                    className="text-base font-semibold text-[#14110F] hover:text-[#5C3A2E] border-b-2 border-[#14110F]/40 hover:border-[#5C3A2E] py-1 transition-colors whitespace-nowrap"
                  >
                    See Prices &amp; Menu
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[460px] w-full border border-[#14110F]/12 bg-[#EFECE5] overflow-hidden">
                  <StudioImage
                    src={STUDIO_IMAGES.heroStudio}
                    alt="Sunlit interior of Ashtro Beauty Lab with travertine manicure counter, arched brass mirrors, and morning light"
                    label="Inside Ashtro Beauty Lab"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column studio strip */}
            <div className="mt-10 pt-6 border-t border-[#14110F]/15 grid grid-cols-2 lg:grid-cols-4 gap-6 text-base">
              <div>
                <span className="block text-sm text-[#2E2723]">Visit Us</span>
                <span className="mt-1 block font-semibold text-[#14110F]">
                  {STUDIO_INFO.addressLine}, Brooklyn
                </span>
              </div>
              <div>
                <span className="block text-sm text-[#2E2723]">Studio Hours</span>
                <span className="mt-1 block font-semibold text-[#14110F] tabular-nums">
                  Mon–Sat · Closed Sun
                </span>
              </div>
              <div>
                <span className="block text-sm text-[#2E2723]">Languages</span>
                <span className="mt-1 block font-semibold text-[#5C3A2E]">
                  English &amp; {STUDIO_INFO.bilingualNote}
                </span>
              </div>
              <div>
                <span className="block text-sm text-[#2E2723]">Call or Text</span>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="mt-1 block font-semibold text-[#14110F] hover:text-[#5C3A2E] transition-colors tabular-nums"
                >
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02 — What We Do (3 Photo-First Discipline Cards) */}
        <section
          id="what-we-do"
          aria-labelledby="what-we-do-heading"
          className="bg-[#FFFFFF] text-[#14110F] py-20 md:py-28 px-6 md:px-10 border-t border-[#14110F]/12"
        >
          <div className="max-w-[1280px] mx-auto">
            <div className="max-w-2xl pb-12">
              <p className="text-sm font-semibold tracking-[0.16em] uppercase text-[#5C3A2E]">
                What We Do
              </p>
              <h2
                id="what-we-do-heading"
                className="font-display text-4xl md:text-5xl text-[#14110F] mt-2 leading-[1.08]"
              >
                Three specialties, one welcoming room.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {DISCIPLINE_PILLARS.map((pillar, index) => (
                <motion.article
                  key={pillar.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.48,
                    delay: index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col justify-between bg-[#FAF9F7] border border-[#14110F]/15 overflow-hidden"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-[#EFECE5]">
                      <StudioImage
                        src={pillar.image}
                        alt={pillar.imageAlt}
                        label={pillar.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                      />
                    </div>
                    <div className="p-6 md:p-7">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-2xl md:text-3xl text-[#14110F]">
                          {pillar.title}
                        </h3>
                        <span className="text-sm font-semibold tabular-nums text-[#5C3A2E] shrink-0">
                          {pillar.startingPrice}
                        </span>
                      </div>
                      <p className="mt-3 text-base text-[#2E2723] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 md:px-7 md:pb-7">
                    <button
                      type="button"
                      onClick={() => handleDisciplineExplore(pillar.categoryTarget)}
                      className="text-sm font-semibold text-[#14110F] hover:text-[#5C3A2E] underline underline-offset-4 cursor-pointer"
                    >
                      {pillar.actionLabel}
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 03 — Pedicures & Self-Care Sanctuary (Scroll Parallax Photo Story) */}
        <section
          id="pedicures"
          aria-labelledby="pedicures-heading"
          className="bg-[#F3EFE7] text-[#14110F] py-20 md:py-28 px-6 md:px-10 border-t border-[#14110F]/12 overflow-hidden"
        >
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div
                ref={pediPhotoRef}
                className="aspect-[4/3] border border-[#14110F]/15 bg-[#EAE3D9] overflow-hidden transition-transform duration-200 ease-out"
              >
                <StudioImage
                  src={STUDIO_IMAGES.pediRitual}
                  alt="Warm stone pedicure soaking basin with white rose petals and eucalyptus"
                  label="Jelly Pedi & Deluxe Pedicure"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <p className="text-sm font-semibold tracking-[0.16em] uppercase text-[#5C3A2E]">
                Pedicures &amp; Unhurried Care
              </p>
              <h2
                id="pedicures-heading"
                className="font-display text-4xl md:text-5xl text-[#14110F] leading-[1.08]"
              >
                Slow down with a warm Jelly Pedi.
              </h2>
              <p className="text-lg text-[#2E2723] leading-relaxed">
                Our signature Jelly Pedi ($70) uses a warm, soothing jelly soak that softens rough skin and releases tension before gentle exfoliation, cuticle care, massage, and gel polish.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-6">
                <a
                  href={STUDIO_INFO.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold bg-[#14110F] text-[#FAF9F7] hover:bg-[#3A322D] transition-colors whitespace-nowrap"
                >
                  <span>Book Jelly Pedi ($70)</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => handleDisciplineExplore('Pedicures & Toes')}
                  className="text-base font-semibold text-[#14110F] hover:text-[#5C3A2E] border-b-2 border-[#14110F]/40 hover:border-[#5C3A2E] py-1 cursor-pointer whitespace-nowrap"
                >
                  Compare all pedicures
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04 — Client Reviews */}
        <ReviewsSection />

        {/* SECTION 05 — The Service Menu */}
        <ServiceCatalogSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* SECTION 06 — Inside 7405 Memphis Ave */}
        <SpaceStandardsSection />

        {/* SECTION 07 — Meet the Team */}
        <ArtisansSection />

        {/* SECTION 08 — A Selection of Studio Work */}
        <GallerySection />

        {/* SECTION 09 — Hours & Visit */}
        <ReviewsAndVisitSection />
      </main>
    </div>
  );
}
