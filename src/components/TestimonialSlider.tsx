import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FARMER_TESTIMONIALS } from '../data/companyData';

export function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const shouldReduceMotion = useReducedMotion();

  const total = FARMER_TESTIMONIALS.length;
  const current = FARMER_TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelect = (idx: number) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      aria-roledescription="carousel"
      aria-label="Feedback from weekly Biu Market livestock farmers"
      onKeyDown={handleKeyDown}
    >
      <div className="bg-white border border-[#E4E0D5] rounded-2xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-6 sm:gap-8 lg:gap-x-12 lg:gap-y-6 items-stretch">
        {/* Intro Context (Top on mobile/tablet, Top-left on desktop) */}
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 space-y-3">
          <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
            Farmer Social Proof · ~50 Weekly Buyers
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1E2923] tracking-tight [text-wrap:balance]">
            Trusted by Livestock Farmers Across Biu Market
          </h2>
          <p className="text-sm sm:text-base text-[#526058] leading-relaxed">
            Hear directly from cattle, goat, and sheep producers, traders, and feed retailers among our active base of ~50 weekly farmers who rely on our preserved feed.
          </p>
        </div>

        {/* Active Testimonial Slide (Middle on mobile/tablet, Right column spanning both rows on desktop) */}
        <div
          className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 bg-[#F3F1EA] border border-[#E4E0D5] rounded-xl p-6 sm:p-8 flex flex-col justify-between min-h-[280px]"
          aria-live="polite"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: shouldReduceMotion ? 0 : direction * 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: shouldReduceMotion ? 0 : direction * -16 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between h-full space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 text-xs text-[#526058]">
                  <span className="font-medium text-[#0D5C2E]">{current.productPurchased}</span>
                  <Quote className="w-5 h-5 text-[#0D5C2E]/40 shrink-0" aria-hidden="true" />
                </div>

                <blockquote className="font-display font-medium text-lg sm:text-xl text-[#1E2923] leading-relaxed">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-5 border-t border-[#E4E0D5] space-y-2">
                <p className="text-xs font-medium text-[#0D5C2E]">
                  Outcome: {current.outcome}
                </p>
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="font-display font-bold text-base text-[#1E2923]">
                    {current.name}
                  </span>
                  <span className="text-xs text-[#526058]">
                    {current.role} · {current.location}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Controls (Underneath message on mobile/tablet, Bottom-left on desktop) */}
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-end space-y-4 pt-4 border-t border-[#E4E0D5]">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous farmer testimonial"
                className="w-11 h-11 rounded-lg border border-[#E4E0D5] bg-[#FAF9F6] text-[#1E2923] hover:bg-[#F3F1EA] hover:border-[#0D5C2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D5C2E] transition-colors inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next farmer testimonial"
                className="w-11 h-11 rounded-lg border border-[#E4E0D5] bg-[#FAF9F6] text-[#1E2923] hover:bg-[#F3F1EA] hover:border-[#0D5C2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D5C2E] transition-colors inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <span className="font-mono text-xs font-semibold text-[#526058] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>

          {/* Direct Slide Tabs */}
          <div className="flex items-center gap-1" role="tablist" aria-label="Select testimonial">
            {FARMER_TESTIMONIALS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View testimonial from ${item.name}`}
                  onClick={() => handleSelect(idx)}
                  className="py-2 px-1 -my-2 inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D5C2E] rounded"
                >
                  <span
                    className={`block h-2 rounded-full transition-all ${
                      isActive ? 'w-8 bg-[#0D5C2E]' : 'w-3 bg-[#E4E0D5] hover:bg-[#526058]/40'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
