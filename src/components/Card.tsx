import type { ListingCardProps } from "../types/listing";
import { getRarityStyle } from "../utils/rarityStyles";
import TiltCard from "./TiltCard";
import { useNavigate } from "react-router-dom";

export default function Card({
  id,
  title,
  image,
  price,
  rarity,
  weapon,
}: ListingCardProps) {
  const style = getRarityStyle(rarity);
  const navigate = useNavigate();

  const handleClick = () => {
    if (id) {
      navigate(`/buy/${id}`);
    }
  };

  return (
    <TiltCard className="cursor-pointer" maxTilt={8}>
      <div
        onClick={handleClick}
        className="bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800/50 hover:border-zinc-700/70 transition-colors"
        style={{ borderTop: `3px solid ${style.borderColor}` }}
      >
        {/* Картинка: занимает верхнюю часть, мягкое свечение сверху */}
        <div className={`relative aspect-square overflow-hidden ${style.bgAccent}`}>
          <img
            className="w-full h-full object-contain p-4"
            src={image}
            alt={title}
          />
        </div>

        {/* Футер: прилегает к картинке без отступа */}
        <div className="bg-zinc-900 p-3">
          <p className="text-[11px] text-zinc-500 truncate mb-0.5">{weapon}</p>
          
          {/* Прокрутка названия при hover */}
          <div className="overflow-hidden w-full h-[18px] mb-1">
            <div className="scroll-content">
              <span className={`scroll-text text-[13px] font-bold leading-tight ${style.text}`}>
                {title}
              </span>
              <span className={`scroll-text text-[13px] font-bold leading-tight ${style.text}`}>
                {title}
              </span>
            </div>
          </div>

          <p className="text-white text-sm font-bold">
            {price.toLocaleString("en-US")} $
          </p>
        </div>
      </div>
    </TiltCard>
  );
}