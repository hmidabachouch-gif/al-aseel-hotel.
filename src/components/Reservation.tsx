import React, { useMemo, useState } from 'react';
import { Check, MessageCircle, Phone } from 'lucide-react';
import { HOTEL_PROFILE, ROOM_OPTIONS, SITE_CONFIG } from '../data/hotelData';
import type { BookingState } from '../App';

interface ReservationProps {
  booking: BookingState;
  onChange: (patch: Partial<BookingState>) => void;
  today: string;
}

function nightsBetween(a: string, b: string): number {
  const ms = new Date(`${b}T00:00:00`).getTime() - new Date(`${a}T00:00:00`).getTime();
  const n = Math.round(ms / 86400000);
  return Number.isFinite(n) ? n : 0;
}

export const Reservation: React.FC<ReservationProps> = ({ booking, onChange, today }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const room = ROOM_OPTIONS.find((r) => r.id === booking.roomId) ?? ROOM_OPTIONS[0];
  const nights = useMemo(() => nightsBetween(booking.checkIn, booking.checkOut), [booking.checkIn, booking.checkOut]);
  const estimate = nights > 0 ? nights * room.baseRateQar : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(false);
    if (!name.trim() || !phone.trim()) {
      setError('Please add your name and phone number so the hotel can reach you.');
      return;
    }
    if (nights < 1) {
      setError('Check-out must be after check-in.');
      return;
    }
    if (booking.guests > room.maxGuests) {
      setError(`${room.name} fits up to ${room.maxGuests} guests. Choose another room or fewer guests.`);
      return;
    }
    setError('');

    const lines = [
      `Hello ${HOTEL_PROFILE.name}, I would like to reserve a room.`,
      '',
      `Room: ${room.name}`,
      `Check-in: ${booking.checkIn}`,
      `Check-out: ${booking.checkOut} (${nights} ${nights === 1 ? 'night' : 'nights'})`,
      `Guests: ${booking.guests}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
    ];
    if (notes.trim()) lines.push(`Notes: ${notes.trim()}`);

    window.open(
      `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener'
    );
    setSent(true);
  };

  const field =
    'w-full rounded-xl border border-[#C9D6D4] bg-white px-4 py-3 text-sm text-[#0E2A33] focus:border-[#0B5C6B] focus:outline-none';
  const label = 'mb-1.5 block text-xs font-medium text-[#4A6169]';

  return (
    <section id="reserve" className="bg-[#F2F5F4] py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-8">
        <div>
          <h2 className="text-3xl font-semibold leading-tight text-[#0E2A33] sm:text-4xl">Reserve your stay</h2>
          <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-[#4A6169]">
            Send your request straight to the hotel. The reception team replies to confirm availability and your rate.
          </p>
          <div className="mt-8 flex flex-col gap-3 text-sm">
            <a
              href={`tel:+${SITE_CONFIG.whatsappNumber}`}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C9D6D4] bg-white px-5 py-2.5 font-medium text-[#0E2A33] hover:bg-[#E8F0EF]"
            >
              <Phone className="h-4 w-4 text-[#0B5C6B]" aria-hidden="true" />
              Call {SITE_CONFIG.phoneDisplay}
            </a>
            {SITE_CONFIG.email && (
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C9D6D4] bg-white px-5 py-2.5 font-medium text-[#0E2A33] hover:bg-[#E8F0EF]"
              >
                Email {SITE_CONFIG.email}
              </a>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-white p-6 shadow-[0_30px_60px_-40px_rgba(10,30,37,0.5)] sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="room" className={label}>Room</label>
              <select
                id="room"
                value={room.id}
                onChange={(e) => onChange({ roomId: e.target.value })}
                className={field}
              >
                {ROOM_OPTIONS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}, QAR {r.baseRateQar} / night
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="checkin" className={label}>Check-in</label>
              <input id="checkin" type="date" min={today} value={booking.checkIn} onChange={(e) => onChange({ checkIn: e.target.value })} className={`${field} tabular-nums`} />
            </div>
            <div>
              <label htmlFor="checkout" className={label}>Check-out</label>
              <input id="checkout" type="date" min={booking.checkIn || today} value={booking.checkOut} onChange={(e) => onChange({ checkOut: e.target.value })} className={`${field} tabular-nums`} />
            </div>

            <div>
              <label htmlFor="guests" className={label}>Guests</label>
              <select id="guests" value={booking.guests} onChange={(e) => onChange({ guests: Number(e.target.value) })} className={field}>
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="name" className={label}>Full name</label>
              <input id="name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="phone" className={label}>Phone or WhatsApp number</label>
              <input id="phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+974" className={field} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="notes" className={label}>Requests (optional)</label>
              <textarea id="notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Early check-in, airport pickup, extra bed..." className={field} />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#DAE4E2] pt-6">
            <p className="text-sm text-[#4A6169]">
              {nights > 0 ? (
                <>
                  {nights} {nights === 1 ? 'night' : 'nights'} from{' '}
                  <span className="text-lg font-semibold tabular-nums text-[#0E2A33]">QAR {estimate}</span>
                  <span className="block text-xs">Final rate is confirmed by the hotel.</span>
                </>
              ) : (
                'Choose your dates to see an estimate.'
              )}
            </p>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0B5C6B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#084654]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send request on WhatsApp
            </button>
          </div>

          {error && (
            <p role="alert" className="mt-4 text-sm font-medium text-[#B91C1C]">
              {error}
            </p>
          )}
          {sent && !error && (
            <p role="status" className="mt-4 flex items-start gap-2 text-sm text-[#0E2A33]">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
              WhatsApp should open with your request ready to send. If it did not, call {SITE_CONFIG.phoneDisplay}.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};
