import React from 'react';
import { Users } from 'lucide-react';
import { HOTEL_IMAGES, ROOM_OPTIONS } from '../data/hotelData';

interface RoomsProps {
  selectedRoomId: string;
  onReserve: (roomId: string) => void;
}

export const Rooms: React.FC<RoomsProps> = ({ selectedRoomId, onReserve }) => (
  <section id="rooms" className="bg-[#F2F5F4] py-20 lg:py-28">
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold leading-tight text-[#0E2A33] sm:text-4xl">Rooms</h2>
        <p className="mt-4 text-lg text-[#4A6169]">
          Air-conditioned rooms with an en-suite bathroom. Rates are per night and confirmed by the hotel.
        </p>
      </div>

      <div className="mt-12 space-y-6">
        {ROOM_OPTIONS.map((room, i) => {
          const active = room.id === selectedRoomId;
          return (
            <article
              key={room.id}
              className={`grid overflow-hidden rounded-3xl bg-white md:grid-cols-[260px_1fr] ${
                active ? 'ring-2 ring-[#0B5C6B]' : ''
              }`}
            >
              <div className="relative min-h-[200px] bg-[#0A1E25]">
                <img
                  src={i === 2 ? HOTEL_IMAGES.lobby : HOTEL_IMAGES.room}
                  alt={`${room.name} at Al Aseel Hotel`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-xl font-semibold text-[#0E2A33]">{room.name}</h3>
                    <p className="whitespace-nowrap text-[#0E2A33]">
                      <span className="text-sm text-[#4A6169]">from </span>
                      <span className="text-2xl font-semibold tabular-nums">QAR {room.baseRateQar}</span>
                      <span className="text-sm text-[#4A6169]"> / night</span>
                    </p>
                  </div>
                  <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#4A6169]">
                    <span>{room.sizeSqm} m²</span>
                    <span>{room.bedding}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      Up to {room.maxGuests} guests
                    </span>
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {room.highlights.map((h) => (
                      <li key={h} className="rounded-full bg-[#E7EEEC] px-3 py-1 text-xs font-medium text-[#0E2A33]">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onReserve(room.id)}
                    className="cursor-pointer rounded-full bg-[#0B5C6B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#084654]"
                  >
                    Reserve this room
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);
