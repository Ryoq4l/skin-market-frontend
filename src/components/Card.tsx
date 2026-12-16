import type { ListingCardProps } from "../types/listing";
import { getRarityStyle } from "../utils/rarityStyles";
import { getWearFromFloat, parseWearFromName, stripWearFromName } from "../utils/wear";
import { useProductModal } from "../hooks/useProductModal";
import TiltCard from "./TiltCard";

interface CardProps extends ListingCardProps {
  clickable?: boolean;
  priceLabel?: string;
  onClick?: () => void;
  selected?: boolean;
}

export default function Card({
  id,
  title,
  image,
  price,
  rarity,
  clickable = true,
  priceLabel,
  onClick,
  selected = false,
  float,
}: CardProps) {
  const style = getRarityStyle(rarity);
  const { openProduct } = useProductModal();

  const wearFromName = parseWearFromName(title);
  const displayTitle = wearFromName ? stripWearFromName(title) : title;
  const wear = wearFromName ?? getWearFromFloat(float);

  const handleClick = () => {
    if (onClick) {
      onClick();
      return;
    }
    if (clickable && id) {
      openProduct(id);
    }
  };

  return (
    <TiltCard className={`group ${clickable || onClick ? "cursor-pointer" : "cursor-default"}`} maxTilt={8}>
      <div
        onClick={handleClick}
        className={`relative bg-[#212125] rounded-lg overflow-hidden transition-colors ${
          selected ? "ring-2 ring-[#C3073F]/70" : ""
        }`}
        style={{ borderTop: `3px solid ${style.borderColor}` }}
      >
        {selected && (
          <div className="absolute top-2 right-2 z-20 w-5 h-5 rounded-full bg-gradient-to-br from-[#950740] to-[#C3073F] flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}

        <div className={`skin-image-stage relative aspect-square overflow-hidden ${style.bgAccent}`}>
          <img
            className="skin-card-image relative z-10 w-full h-full object-contain p-4"
            src={image}
            alt={displayTitle}
            draggable={false}
          />
        </div>

        <div className="p-3">
          <p
            title={displayTitle}
            className={`font-display text-[14px] font-medium leading-tight tracking-[0.01em] truncate ${style.text}`}
          >
            {displayTitle}
          </p>

          {wear && (
            <p className="text-[10px] text-[#8C8C92] leading-none mt-1 mb-1.5">{wear}</p>
          )}

          <p className="font-display text-white text-base font-semibold tracking-wide tabular-nums">
            {priceLabel && (
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.08em] text-[#8C8C92] mr-1.5">{priceLabel}</span>
            )}
            {price.toLocaleString("en-US")} $
          </p>
        </div>
      </div>
    </TiltCard>
  );
}
