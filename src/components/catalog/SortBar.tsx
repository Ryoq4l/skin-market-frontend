import { SORT_OPTIONS } from './constants';

interface SortBarProps {
  sort: string;
  onSortChange: (sort: string) => void;
}

export default function SortBar({ sort, onSortChange }: SortBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-2 mb-4">
      {SORT_OPTIONS.map((option) => {
        const active = sort === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onSortChange(option.value)}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
              active
                ? 'bg-[#950740] text-white'
                : 'bg-[#2A2A2E] text-[#B0B0B5] hover:bg-[#4E4E50] hover:text-white'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
