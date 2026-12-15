import { useState } from 'react';
import type { ReactNode } from 'react';

interface FilterSectionProps {
  title: string;
  children: ReactNode;
}

export default function FilterSection({ title, children }: FilterSectionProps) {
  const [open, setOpen] = useState(true);

  return (
    <div className="border-t border-[#4E4E50]/30">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between py-3.5 cursor-pointer group"
      >
        <span className="font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-white group-hover:text-[#E6395D] transition-colors">
          {title}
        </span>
        <svg
          className={`w-4 h-4 text-[#8C8C92] transition-transform duration-200 ${open ? '' : 'rotate-180'}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>
      {open && <div className="pb-4">{children}</div>}
    </div>
  );
}
