import React from 'react';
import { Landmark, MapPin, Navigation, Phone, Plane, TrainFront } from 'lucide-react';
import { HOTEL_PROFILE, NEARBY_LANDMARKS, SITE_CONFIG } from '../data/hotelData';

const ICONS = { Airport: Plane, Culture: Landmark, Transit: TrainFront, Commercial: Landmark } as const;

export const Location: React.FC = () => {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(SITE_CONFIG.mapsQuery)}&output=embed`;
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    SITE_CONFIG.mapsQuery
  )}`;

  return (
    <section id="location" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold leading-tight text-[#0E2A33] sm:text-4xl">Find us, and Doha</h2>
        <p className="mt-4 max-w-xl text-lg text-[#4A6169]">
          {HOTEL_PROFILE.address}. Close to the airport, the metro and the sights of Doha.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden rounded-3xl bg-[#E7EEEC]">
            <iframe
              title="Map of Al Aseel Hotel, Doha"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 lg:h-full lg:min-h-[420px]"
            />
          </div>

          <div className="flex flex-col gap-8">
            <div className="space-y-3 text-[#0E2A33]">
              <p className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#0B5C6B]" aria-hidden="true" />
                <span>
                  {HOTEL_PROFILE.address}
                  <span className="block text-sm text-[#4A6169]">Plus code {HOTEL_PROFILE.plusCode}</span>
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#0B5C6B]" aria-hidden="true" />
                <a href={`tel:+${SITE_CONFIG.whatsappNumber}`} className="underline decoration-[#C9D6D4] underline-offset-4 hover:decoration-[#0B5C6B]">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <a
                href={directionsHref}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#0B5C6B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#084654]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get directions
              </a>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-[#0E2A33]">Things to see and do nearby</h3>
              <ul className="mt-3 divide-y divide-[#DAE4E2] border-y border-[#DAE4E2]">
                {NEARBY_LANDMARKS.map((l) => {
                  const Icon = ICONS[l.category];
                  return (
                    <li key={l.id} className="flex items-center justify-between gap-4 py-3.5">
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0 text-[#0B5C6B]" aria-hidden="true" />
                        <span>
                          <span className="block text-sm font-semibold text-[#0E2A33]">{l.name}</span>
                          <span className="block text-xs text-[#4A6169]">{l.direction}</span>
                        </span>
                      </span>
                      <span className="whitespace-nowrap text-right text-xs tabular-nums text-[#4A6169]">
                        <span className="block text-sm font-semibold text-[#0E2A33]">{l.distanceKm.toFixed(1)} km</span>
                        {l.driveMinutes} min drive
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
