import React from 'react';
import { Calendar, Star, Users } from 'lucide-react';
import { HOTEL_IMAGES, HOTEL_PROFILE } from '../data/hotelData';
import type { BookingState } from '../App';

interface HeroProps {
  booking: BookingState;
  onChange: (patch: Partial<BookingState>) => void;
  today: string;
}

export const Hero: React.FC<HeroProps> = ({ booking, onChange, today }) => {
  return (
    <section id="top" className="bg-[#0E2A33] text-white">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div>
          <p className="flex items-center gap-2 text-sm text-white/70">
            <Star className="h-4 w-4 fill-[#D9B76A] text-[#D9B76A]" aria-hidden="true" />
            <span className="font-semibold text-white tabular-nums">{HOTEL_PROFILE.rating.toFixed(1)}</span>
            <span>on Google from {HOTEL_PROFILE.reviewCount} guest reviews</span>
          </p>

          <h1 className="name-settle mt-6 text-[2.75rem] font-semibold leading-[0.95] tracking-[-0.035em] sm:text-6xl lg:text-[5rem]">
            {HOTEL_PROFILE.name}
          </h1>
          <p
            dir="rtl"
            lang="ar"
            className="name-settle name-settle-2 mt-3 w-fit text-[2.5rem] font-medium leading-[1.1] text-[#D9B76A] sm:text-5xl lg:text-[4rem]"
          >
            {HOTEL_PROFILE.arabicName}
          </p>

          <p className="mt-6 max-w-[34ch] text-lg leading-relaxed text-white/75">
            A comfortable base in Doha, minutes from Hamad International Airport and the Gulf waterfront.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-10 grid gap-3 rounded-3xl bg-white p-3 text-[#0E2A33] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] sm:grid-cols-[1fr_1fr_auto_auto] sm:items-center sm:rounded-full sm:p-2 sm:pl-3"
          >
            <label className="flex items-center gap-2 rounded-2xl px-3 py-2 sm:rounded-full">
              <Calendar className="h-4 w-4 shrink-0 text-[#0B5C6B]" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-[11px] font-medium text-[#4A6169]">Check-in</span>
                <input
                  type="date"
                  min={today}
                  value={booking.checkIn}
                  onChange={(e) => onChange({ checkIn: e.target.value })}
                  className="w-full bg-transparent text-sm font-medium tabular-nums focus:outline-none"
                />
              </span>
            </label>
            <label className="flex items-center gap-2 rounded-2xl px-3 py-2 sm:rounded-full">
              <Calendar className="h-4 w-4 shrink-0 text-[#0B5C6B]" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-[11px] font-medium text-[#4A6169]">Check-out</span>
                <input
                  type="date"
                  min={booking.checkIn || today}
                  value={booking.checkOut}
                  onChange={(e) => onChange({ checkOut: e.target.value })}
                  className="w-full bg-transparent text-sm font-medium tabular-nums focus:outline-none"
                />
              </span>
            </label>
            <label className="flex items-center gap-2 rounded-2xl px-3 py-2 sm:rounded-full">
              <Users className="h-4 w-4 shrink-0 text-[#0B5C6B]" aria-hidden="true" />
              <span>
                <span className="block text-[11px] font-medium text-[#4A6169]">Guests</span>
                <select
                  value={booking.guests}
                  onChange={(e) => onChange({ guests: Number(e.target.value) })}
                  className="bg-transparent text-sm font-medium focus:outline-none"
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </span>
            </label>
            <button
              type="submit"
              className="cursor-pointer rounded-full bg-[#0B5C6B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#084654]"
            >
              Reserve direct
            </button>
          </form>
          <p className="mt-3 text-sm text-white/60">Book with the hotel itself. No booking site in between.</p>
        </div>

        <div className="relative mx-auto w-full max-w-[360px] lg:max-w-none">
          <div
            className="absolute -right-3 -top-3 h-full w-full rounded-[28px] border border-[#D9B76A]/60"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#0A1E25]">
            <img
              src={HOTEL_IMAGES.exterior}
              alt="Al Aseel Hotel entrance and facade on Al Arab Street, Doha"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
