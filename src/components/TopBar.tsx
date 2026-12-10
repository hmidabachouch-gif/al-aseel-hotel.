import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Why stay', href: '#why' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
];

export const TopBar: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0E2A33]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex shrink-0 items-baseline gap-3 whitespace-nowrap text-white"
        >
          <span className="text-lg font-semibold tracking-tight">Al Aseel</span>
          <span dir="rtl" lang="ar" className="text-base font-medium text-[#D9B76A]">
            الأصيل
          </span>
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-1 text-sm font-medium text-white/70 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 transition-colors hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#reserve"
            className="inline-flex whitespace-nowrap rounded-full bg-[#D9B76A] px-5 py-2 text-sm font-semibold text-[#0E2A33] transition-colors hover:bg-[#E6C884]"
          >
            Reserve
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Sections" className="border-t border-white/10 px-4 pb-4 pt-2 md:hidden">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-base font-medium text-white/85 hover:bg-white/10"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
