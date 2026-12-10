import React from 'react';
import { Car, Clock, Moon, Plane, Utensils, Waves, Wifi } from 'lucide-react';

const ITEMS = [
  { icon: Plane, title: '3 km from Hamad International Airport', detail: 'Airport shuttle access makes early flights and late arrivals easy.' },
  { icon: Clock, title: '24-hour front desk', detail: 'Check in from 2:00 PM, with luggage storage if you arrive early or leave late.' },
  { icon: Waves, title: 'Outdoor pool', detail: 'Open daily from 7:00 AM to 9:00 PM.' },
  { icon: Utensils, title: 'Restaurant and room service', detail: 'Regional Arabic and international dishes.' },
  { icon: Car, title: 'Free parking', detail: 'On-site covered guest parking.' },
  { icon: Wifi, title: 'Free Wi-Fi', detail: 'In every room and in the lobby.' },
  { icon: Moon, title: 'Prayer room', detail: 'Prayer room facilities for guests.' },
];

export const Highlights: React.FC = () => (
  <section id="why" className="bg-white py-20 lg:py-28">
    <div className="mx-auto grid max-w-[1200px] gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-8">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="text-3xl font-semibold leading-tight text-[#0E2A33] sm:text-4xl">
          Easy arrivals, easy stays
        </h2>
        <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-[#4A6169]">
          Al Aseel Hotel is on Al Arab Street in Doha. Everything a short or long stay needs is under one roof.
        </p>
      </div>

      <ul className="divide-y divide-[#DAE4E2] border-y border-[#DAE4E2]">
        {ITEMS.map(({ icon: Icon, title, detail }) => (
          <li key={title} className="flex items-start gap-5 py-5">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E7EEEC] text-[#0B5C6B]">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-[#0E2A33]">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#4A6169]">{detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
