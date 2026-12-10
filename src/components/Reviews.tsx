import React from 'react';
import { Star } from 'lucide-react';
import { HOTEL_PROFILE, INITIAL_REVIEWS } from '../data/hotelData';

// Only genuine guest reviews of 4 stars or more, each credited to its original source.
const GOOD_REVIEWS = INITIAL_REVIEWS.filter((r) => r.rating >= 4 && !r.isArabic);

const Stars: React.FC<{ n: number }> = ({ n }) => (
  <span className="flex items-center gap-0.5" aria-label={`${n} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < n ? 'fill-[#D9B76A] text-[#D9B76A]' : 'text-white/25'}`}
        aria-hidden="true"
      />
    ))}
  </span>
);

export const Reviews: React.FC = () => {
  const [featured, ...rest] = GOOD_REVIEWS;
  if (!featured) return null;

  return (
    <section id="reviews" className="bg-[#0E2A33] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">What guests say</h2>
          <p className="text-white/70">
            <span className="text-3xl font-semibold tabular-nums text-white">{HOTEL_PROFILE.rating.toFixed(1)}</span>
            <span className="ml-2">on Google, {HOTEL_PROFILE.reviewCount} reviews</span>
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <figure className="flex flex-col justify-between rounded-3xl bg-white/[0.06] p-8 sm:p-10">
            <Stars n={featured.rating} />
            <blockquote className="mt-6 text-xl leading-relaxed sm:text-2xl">{featured.text}</blockquote>
            <figcaption className="mt-8 text-sm text-white/70">
              {featured.author}, {featured.source}, {featured.dateLabel}
            </figcaption>
          </figure>

          <div className="space-y-8">
            {rest.map((r) => (
              <figure key={r.id} className="border-t border-white/15 pt-6">
                <Stars n={r.rating} />
                <blockquote className="mt-3 leading-relaxed text-white/90">{r.text}</blockquote>
                <figcaption className="mt-3 text-sm text-white/60">
                  {r.author}, {r.source}, {r.dateLabel}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
