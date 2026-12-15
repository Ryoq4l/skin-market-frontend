import { Link } from 'react-router-dom';

export default function SellPromoCard() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#4E4E50]/40 bg-[#212125] p-5">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#950740]/25 via-transparent to-transparent" />
      <div className="relative">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E6395D]">Sell skins</p>
        <h3 className="mt-1 font-display text-lg font-semibold text-white">Got skins to sell?</h3>
        <p className="mt-2 text-xs leading-relaxed text-[#8C8C92]">
          Sell directly from your inventory and get paid instantly to your balance.
        </p>
        <Link
          to="/sell"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#5A1C2E] via-[#621E33] to-[#6B2138] px-3 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition hover:brightness-105"
        >
          Open inventory
        </Link>
      </div>
    </div>
  );
}
