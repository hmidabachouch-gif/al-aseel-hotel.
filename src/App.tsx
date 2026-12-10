import React, { useState } from 'react';
import { TopBar } from './components/TopBar';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { Rooms } from './components/Rooms';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { Location } from './components/Location';
import { Reservation } from './components/Reservation';
import { HOTEL_PROFILE, ROOM_OPTIONS, SITE_CONFIG } from './data/hotelData';

export interface BookingState {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomId: string;
}

function toDateInput(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addDays(d: Date, n: number): Date {
  const copy = new Date(d);
  copy.setDate(copy.getDate() + n);
  return copy;
}

export default function App() {
  const now = new Date();
  const today = toDateInput(now);

  const [booking, setBooking] = useState<BookingState>({
    checkIn: toDateInput(addDays(now, 1)),
    checkOut: toDateInput(addDays(now, 2)),
    guests: 2,
    roomId: ROOM_OPTIONS[0].id,
  });

  const patchBooking = (patch: Partial<BookingState>) =>
    setBooking((prev) => {
      const next = { ...prev, ...patch };
      if (patch.checkIn && next.checkOut <= patch.checkIn) {
        next.checkOut = toDateInput(addDays(new Date(`${patch.checkIn}T00:00:00`), 1));
      }
      return next;
    });

  const reserveRoom = (roomId: string) => {
    patchBooking({ roomId });
    document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F2F5F4] text-[#0E2A33]">
      <TopBar />
      <main>
        <Hero booking={booking} onChange={patchBooking} today={today} />
        <Highlights />
        <Rooms selectedRoomId={booking.roomId} onReserve={reserveRoom} />
        <Gallery />
        <Reviews />
        <Location />
        <Reservation booking={booking} onChange={patchBooking} today={today} />
      </main>

      <footer className="bg-[#0A1E25] text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-4 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-6 lg:px-8">
          <div>
            <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-3xl font-semibold tracking-tight">{HOTEL_PROFILE.name}</span>
              <span dir="rtl" lang="ar" className="text-2xl font-medium text-[#D9B76A]">
                {HOTEL_PROFILE.arabicName}
              </span>
            </p>
            <p className="mt-3 text-sm text-white/65">{HOTEL_PROFILE.address}</p>
            <a
              href={`tel:+${SITE_CONFIG.whatsappNumber}`}
              className="mt-1 inline-block text-sm text-white/65 underline decoration-white/25 underline-offset-4 hover:text-white"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
          <p className="text-xs text-white/50">
            © {now.getFullYear()} {HOTEL_PROFILE.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
