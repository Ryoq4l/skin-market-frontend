import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import { Button } from '../components/Button';
import { getRarityStyle } from '../utils/rarityStyles';
import { withdraw } from '../services/walletService';
import { useAuth } from '../hooks/useAuth';
import type { ListingCardProps, BackendListing } from '../types/listing';

interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  last: boolean;
}

interface ProductDto {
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

// Wear thresholds for CS2
const WEAR_RANGES: Record<string, { min: number; max: number; label: string }> = {
  'Factory New': { min: 0.00, max: 0.07, label: 'Factory New' },
  'Minimal Wear': { min: 0.07, max: 0.15, label: 'Minimal Wear' },
  'Field-Tested': { min: 0.15, max: 0.38, label: 'Field-Tested' },
  'Well-Worn': { min: 0.38, max: 0.45, label: 'Well-Worn' },
  'Battle-Scarred': { min: 0.45, max: 1.00, label: 'Battle-Scarred' },
};

const parseWearFromName = (name: string): string => {
  const nameLower = name.toLowerCase();
  if (nameLower.includes('battle-scarred')) return 'Battle-Scarred';
  if (nameLower.includes('well-worn')) return 'Well-Worn';
  if (nameLower.includes('field-tested')) return 'Field-Tested';
  if (nameLower.includes('minimal wear')) return 'Minimal Wear';
  if (nameLower.includes('factory new')) return 'Factory New';
  return 'Field-Tested';
};

const generateFloatForWear = (wear: string): number => {
  const range = WEAR_RANGES[wear];
  if (!range) return 0.15;
  return range.min + Math.random() * (range.max - range.min);
};

const fetchProduct = async (id: string): Promise<ProductDto> => {
  const response = await fetch('/api/v1/items?page=0&size=100');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data: PageResponse<BackendListing> = await response.json();

  const item = data.content.find((i) => i.id === id);
  if (!item) throw new Error('Item not found');

  const name: string = item.skin.name;
  const wear = parseWearFromName(name);
  const float = generateFloatForWear(wear);

  const cleanTitle = name
    .replace(/\s*\(Factory New\)/i, '')
    .replace(/\s*\(Minimal Wear\)/i, '')
    .replace(/\s*\(Field-Tested\)/i, '')
    .replace(/\s*\(Well-Worn\)/i, '')
    .replace(/\s*\(Battle-Scarred\)/i, '')
    .trim();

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

const fetchRelated = async (): Promise<ListingCardProps[]> => {
  const response = await fetch('/api/v1/items?page=0&size=8');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data: PageResponse<BackendListing> = await response.json();
  return data.content.slice(0, 8).map((item) => ({
    id: item.id,
    title: item.skin.name,
    weapon: item.skin.weapon,
    image: item.skin.image_url,
    rarity: item.skin.rarity,
    price: item.price,
  }));
};

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, refreshBalance } = useAuth();
  const [product, setProduct] = useState<ProductDto | null>(null);
  const [related, setRelated] = useState<ListingCardProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [buying, setBuying] = useState(false);
  const [buyError, setBuyError] = useState<string | null>(null);
  const [buySuccess, setBuySuccess] = useState(false);

  useEffect(() => {
    if (!id) {
      navigate('/buy');
      return;
    }
    const loadData = async () => {
      try {
        setLoading(true);
        const [p, r] = await Promise.all([fetchProduct(id), fetchRelated()]);
        setProduct(p);
        setRelated(r);
      } catch (err: any) {
        setError(err.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="max-w-[1400px] mx-auto px-6 py-8">
        <div className="text-center py-20">
          <div className="inline-block w-8 h-8 border-4 border-zinc-700 border-t-indigo-500 rounded-full animate-spin"></div>
          <p className="text-zinc-500 mt-2">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-[1400px] mx-auto px-6 py-8">
        <div className="text-red-400 text-center py-20">{error || 'Product not found'}</div>
      </div>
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
      await withdraw({
        amount: product.price,
        description: `Purchase: ${product.title}`,
      });

      setBuySuccess(true);
      await refreshBalance(); // Обновить баланс в Header

      setTimeout(() => {
        alert(`Successfully purchased ${product.title}!`);
      }, 100);
    } catch (err: any) {
      setBuyError(err.message || 'Failed to complete purchase');
    } finally {
      setBuying(false);
    }
  };

  const handleAddToCart = () => {
    if (!user) {
      alert('Please sign in to add items to cart');
      return;
    }
    // TODO: POST /api/v1/cart
    alert(`Added ${product.title} to cart`);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-6">
        <Link to="/" className="hover:text-white transition-colors">Home</Link>
        <span>›</span>
        <Link to="/buy" className="hover:text-white transition-colors">Buy Skins</Link>
        <span>›</span>
        <span className="text-zinc-300">{product.weapon}</span>
        <span>›</span>
        <span className="text-zinc-300 truncate">{product.title}</span>
      </nav>

      {/* Main product section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* LEFT: Image + float bar */}
        <div>
          <div className="relative bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800/50">
            <div className={`relative aspect-square ${style.bgAccent}`}>
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-contain p-8"
              />
            </div>

            {/* Float bar */}
            <div className="p-4 bg-zinc-900 border-t border-zinc-800">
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
              <div className="flex justify-between mt-2 text-xs text-zinc-500">
                <span>Factory New</span>
                <span>Battle-Scarred</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Info */}
        <div className="flex flex-col">
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-zinc-800 text-zinc-300 text-xs rounded-full mb-3">
              {product.type}
            </span>
            <h1 className={`text-2xl font-bold ${style.text} mb-2`}>
              {product.isStatTrak && <span className="text-red-400">★ </span>}
              {product.title}
            </h1>
            <p className="text-zinc-500 text-sm">
              {product.isSouvenir && <span className="text-yellow-400 font-semibold">Souvenir </span>}
              {product.wear}
            </p>
          </div>

          {/* Info table */}
          <div className="border-t border-b border-zinc-800 py-3 mb-6">
            <div className="flex justify-between py-2">
              <span className="text-zinc-500 text-sm">Type</span>
              <span className="text-white text-sm">{product.type}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-zinc-500 text-sm">Rarity</span>
              <span className={`${style.text} text-sm font-semibold`}>{product.rarity}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-zinc-500 text-sm">Wear</span>
              <span className="text-white text-sm">{product.wear}</span>
            </div>
          </div>

          {/* Price block */}
          <div className="bg-zinc-800/40 border border-zinc-800 rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl font-bold text-white">
                ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            {/* Float + pattern + seller status */}
            <div className="flex items-center justify-between text-xs text-zinc-500 mb-4">
              <span className="font-mono">
                {product.float.toFixed(10)}
                {product.patternNumber !== null && ` (#${product.patternNumber})`}
              </span>
              <span className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${product.sellerOnline ? 'bg-green-500' : 'bg-zinc-500'}`}></span>
                {product.sellerOnline ? 'Online' : 'Offline'}
              </span>
            </div>

            {/* Buy error/success messages */}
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

            {/* Not logged in warning */}
            {!user && (
              <div className="mb-3 p-3 bg-yellow-900/30 border border-yellow-800 rounded-lg text-yellow-400 text-sm">
                Please sign in to purchase this item
              </div>
            )}

            {/* Insufficient funds warning */}
            {user && !canAfford && (
              <div className="mb-3 p-3 bg-yellow-900/30 border border-yellow-800 rounded-lg text-yellow-400 text-sm">
                Insufficient funds. Your balance: ${user.balance.toFixed(2)}
              </div>
            )}

            {/* Buy buttons */}
            <div className="flex gap-3">
              <Button
                text="Add to Cart"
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

      {/* Related items */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">You might also like</h2>
          <div className="flex gap-2">
            <button className="w-8 h-8 bg-zinc-800 hover:bg-zinc-700 text-white rounded transition-colors">←</button>
            <button className="w-8 h-8 bg-zinc-800 hover:bg-zinc-700 text-white rounded transition-colors">→</button>
          </div>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {related.map((item) => (
            <Card key={item.id} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}