import { useState, useEffect } from 'react';
import { Button } from './Button';
import { getRarityStyle } from '../utils/rarityStyles';
import { getListingById } from '../api/catalog';
import { buyListing } from '../api/orders';
import { getErrorMessage } from '../api/errors';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { getWearFromFloat, parseWearFromName, stripWearFromName } from '../utils/wear';

export interface ProductDto {
  id: string;
  title: string;
  weapon: string;
  image: string;
  rarity: string;
  price: number;
  type: string;
  wear: string;
  float: number;
  patternNumber: number | null;
  isSouvenir: boolean;
  isStatTrak: boolean;
  sellerOnline: boolean;
}

const WEAR_RANGES = {
  'Factory New': { min: 0.00, max: 0.07 },
  'Minimal Wear': { min: 0.07, max: 0.15 },
  'Field-Tested': { min: 0.15, max: 0.38 },
  'Well-Worn': { min: 0.38, max: 0.45 },
  'Battle-Scarred': { min: 0.45, max: 1.00 },
} as const;

type Wear = keyof typeof WEAR_RANGES;

const generateFloatForWear = (wear: Wear): number => {
  const range = WEAR_RANGES[wear];
  return range.min + Math.random() * (range.max - range.min);
};

const fetchProduct = async (id: string): Promise<ProductDto> => {
  const item = await getListingById(id);
  const name: string = item.skin.name;

  const wear: Wear = parseWearFromName(name) ?? getWearFromFloat(item.float_value) ?? 'Field-Tested';
  const float = item.float_value != null ? Number(item.float_value) : generateFloatForWear(wear);
  const cleanTitle = stripWearFromName(name);

  return {
    id: item.id,
    title: cleanTitle,
    weapon: item.skin.weapon,
    image: item.skin.image_url,
    rarity: item.skin.rarity,
    price: item.price,
    type: item.skin.weapon,
    wear,
    float,
    patternNumber: Math.floor(Math.random() * 400) + 1,
    isSouvenir: /souvenir/i.test(name),
    isStatTrak: /stattrak/i.test(name),
    sellerOnline: Math.random() > 0.5,
  };
};

interface ProductDetailsProps {
  id: string;
  onLoaded?: (product: ProductDto) => void;
  variant?: 'page' | 'modal';
}

export default function ProductDetails({ id, onLoaded, variant = 'page' }: ProductDetailsProps) {
  const { user, refreshBalance } = useAuth();
  const { addItem, isInCart } = useCart();
  const [product, setProduct] = useState<ProductDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [buying, setBuying] = useState(false);
  const [buyError, setBuyError] = useState<string | null>(null);
  const [buySuccess, setBuySuccess] = useState(false);

  useEffect(() => {
    let active = true;
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        setBuyError(null);
        setBuySuccess(false);
        const p = await fetchProduct(id);
        if (!active) return;
        setProduct(p);
        onLoaded?.(p);
      } catch (err: any) {
        if (!active) return;
        setError(getErrorMessage(err, 'Failed to load product'));
      } finally {
        if (active) setLoading(false);
      }
    };
    loadData();
    return () => {
      active = false;
    };
  }, [id, onLoaded]);

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="inline-block w-8 h-8 border-4 border-[#4E4E50] border-t-[#C3073F] rounded-full animate-spin"></div>
        <p className="text-[#8C8C92] mt-2">Loading product...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-red-400 text-center py-20">{error || 'Product not found'}</div>
    );
  }

  const style = getRarityStyle(product.rarity);
  const floatPercent = Math.min(100, Math.max(0, product.float * 100));
  const canAfford = user && user.balance >= product.price;

  const handleBuyNow = async () => {
    if (!user) {
      alert('Please sign in to purchase');
      return;
    }

    if (!canAfford) {
      setBuyError('Insufficient funds. Please deposit more.');
      return;
    }

    setBuying(true);
    setBuyError(null);
    setBuySuccess(false);

    try {
      await buyListing(product.id, user.id);

      setBuySuccess(true);
      await refreshBalance();

      setTimeout(() => {
        alert(`Successfully purchased ${product.title}!`);
      }, 100);
    } catch (err: any) {
      setBuyError(getErrorMessage(err, 'Failed to complete purchase'));
    } finally {
      setBuying(false);
    }
  };

  const handleAddToCart = () => {
    if (!user) {
      alert('Please sign in to add items to cart');
      return;
    }
    addItem({
      id: product.id,
      title: product.title,
      image: product.image,
      rarity: product.rarity,
      weapon: product.weapon,
      price: product.price,
    });
  };

  if (variant === 'modal') {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[320px_1fr]">
        <div className={`relative aspect-square overflow-hidden rounded-lg border border-[#4E4E50]/30 bg-[#212125] ${style.bgAccent}`}>
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-contain p-6"
          />
        </div>

        <div className="min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#8C8C92]">
                {product.type}
              </p>
              <h2 className={`mt-1.5 font-display text-2xl font-semibold leading-tight ${style.text}`}>
                {product.title}
              </h2>
            </div>
            <p className="font-display text-2xl font-semibold tabular-nums text-white whitespace-nowrap">
              ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>

          <div className="mt-5 border-t border-b border-[#4E4E50]/30 py-2 text-sm">
            <div className="flex justify-between py-1.5">
              <span className="text-[#8C8C92]">Rarity</span>
              <span className={style.text}>{product.rarity}</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-[#8C8C92]">Wear</span>
              <span className="text-[#F0F0F2]">{product.wear}</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-[#8C8C92]">Float</span>
              <span className="font-mono text-xs text-[#F0F0F2]">{product.float.toFixed(6)}</span>
            </div>
          </div>

          <div className="mt-4 h-1.5 rounded-full bg-[#2A2A2E] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#7F1F39]"
              style={{ width: `${floatPercent}%` }}
            />
          </div>

          {buyError && <p className="mt-4 text-sm text-red-400">{buyError}</p>}
          {buySuccess && <p className="mt-4 text-sm text-green-400">Purchase completed.</p>}
          {!user && (
            <p className="mt-4 text-sm text-[#8C8C92]">Sign in to purchase this item.</p>
          )}
          {user && !canAfford && (
            <p className="mt-4 text-sm text-[#8C8C92]">
              Insufficient funds. Balance: ${user.balance.toFixed(2)}
            </p>
          )}

          <div className="mt-5 flex gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 h-11 rounded-lg border border-[#4E4E50] bg-[#2A2A2E] px-4 font-display text-sm font-semibold uppercase tracking-[0.08em] text-[#F0F0F2] transition-colors hover:bg-[#4E4E50] cursor-pointer"
            >
              {isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              disabled={buying || !user || !canAfford}
              className="flex-1 h-11 rounded-lg bg-gradient-to-r from-[#5A1C2E] via-[#621E33] to-[#6B2138] px-4 font-display text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:brightness-105 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {buying ? 'Processing...' : 'Buy Now'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <div className="relative bg-[#212125] rounded-xl overflow-hidden border border-[#4E4E50]/50">
          <div className={`relative aspect-square ${style.bgAccent}`}>
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-contain p-8"
            />
          </div>

          <div className="p-4 bg-[#212125] border-t border-[#4E4E50]/40">
            <div
              className="relative h-2 rounded-full overflow-hidden"
              style={{
                background:
                  'linear-gradient(to right, #59c16f 0%, #59c16f 20%, #5e98d9 40%, #b0c3d9 60%, #eb4b4b 80%, #eb4b4b 100%)',
              }}
            >
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_4px_rgba(255,255,255,0.8)]"
                style={{ left: `${floatPercent}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-[#8C8C92]">
              <span>Factory New</span>
              <span>Battle-Scarred</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="mb-4">
          <span className="inline-block px-3 py-1 bg-[#2A2A2E] text-[#F0F0F2] text-[10px] font-medium uppercase tracking-[0.12em] rounded-full mb-3">
            {product.type}
          </span>
          <h1 className={`font-display text-3xl font-semibold leading-tight tracking-[0.02em] ${style.text} mb-2`}>
            {product.isStatTrak && <span className="text-red-400">★ </span>}
            {product.title}
          </h1>
          <p className="text-[#8C8C92] text-sm">
            {product.isSouvenir && <span className="text-yellow-400 font-semibold">Souvenir </span>}
            {product.wear}
          </p>
        </div>

        <div className="border-t border-b border-[#4E4E50]/40 py-3 mb-6">
          <div className="flex justify-between py-2">
            <span className="text-[10px] uppercase tracking-[0.12em] text-[#8C8C92]">Type</span>
            <span className="text-white text-sm font-medium">{product.type}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-[10px] uppercase tracking-[0.12em] text-[#8C8C92]">Rarity</span>
            <span className={`${style.text} text-sm font-semibold`}>{product.rarity}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-[10px] uppercase tracking-[0.12em] text-[#8C8C92]">Wear</span>
            <span className="text-white text-sm font-medium">{product.wear}</span>
          </div>
        </div>

        <div className="bg-[#1A1A1D]/60 border border-[#4E4E50]/40 rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <span className="font-display text-4xl font-semibold tracking-wide tabular-nums text-white">
              ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs text-[#8C8C92] mb-4">
            <span className="font-mono text-[11px] tracking-wide">
              {product.float.toFixed(10)}
              {product.patternNumber !== null && ` (#${product.patternNumber})`}
            </span>
            <span className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${product.sellerOnline ? 'bg-green-500' : 'bg-[#8f98a0]'}`}></span>
              {product.sellerOnline ? 'Online' : 'Offline'}
            </span>
          </div>

          {buyError && (
            <div className="mb-3 p-3 bg-red-900/30 border border-red-800 rounded-lg text-red-400 text-sm">
              {buyError}
            </div>
          )}
          {buySuccess && (
            <div className="mb-3 p-3 bg-green-900/30 border border-green-800 rounded-lg text-green-400 text-sm">
              ✓ Purchase successful!
            </div>
          )}

          {!user && (
            <div className="mb-3 p-3 bg-yellow-900/30 border border-yellow-800 rounded-lg text-yellow-400 text-sm">
              Please sign in to purchase this item
            </div>
          )}

          {user && !canAfford && (
            <div className="mb-3 p-3 bg-yellow-900/30 border border-yellow-800 rounded-lg text-yellow-400 text-sm">
              Insufficient funds. Your balance: ${user.balance.toFixed(2)}
            </div>
          )}

          <div className="flex gap-3">
            <Button
              text={isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
              onClick={handleAddToCart}
              variant="cart"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              }
            />
            <Button
              text={buying ? 'Processing...' : 'Buy Now'}
              onClick={handleBuyNow}
              variant="buyNow"
              disabled={buying || !user || !canAfford}
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
