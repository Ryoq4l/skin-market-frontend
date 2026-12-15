import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { buyMultiple } from '../api/orders';
import { getErrorMessage } from '../api/errors';

export default function CartPage() {
  const { items, total, removeItem, clearCart } = useCart();
  const { user, refreshBalance } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    if (!user) {
      setError('Sign in with Steam to checkout');
      return;
    }
    if (items.length === 0) return;
    if (user.balance < total) {
      setError('Insufficient funds in your balance');
      return;
    }

    setBusy(true);
    setError(null);
    try {
      await buyMultiple(items.map((i) => i.id));
      clearCart();
      await refreshBalance();
      navigate('/sell');
    } catch (err: any) {
      setError(getErrorMessage(err, 'Failed to place order'));
    } finally {
      setBusy(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-[1800px] mx-auto px-6 py-8">
        <h1 className="font-display text-3xl font-semibold uppercase tracking-[0.04em] text-white mb-6">Cart</h1>
        <div className="text-[#8C8C92] text-center py-20">
          Your cart is empty.{' '}
          <Link to="/buy" className="text-[#E6395D] hover:text-[#F25C7C]">
            Browse catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1800px] mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl font-semibold uppercase tracking-[0.04em] text-white">Cart</h1>
        <button
          onClick={clearCart}
          className="text-[10px] uppercase tracking-[0.12em] font-medium text-[#B0B0B5] hover:text-white transition-colors cursor-pointer"
        >
          Clear
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 bg-[#212125] border border-[#4E4E50]/40 rounded-lg p-3"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-16 h-16 object-contain bg-[#2A2A2E] rounded"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[10px] uppercase tracking-[0.1em] text-[#8C8C92]">{item.weapon}</p>
              <p className="text-white text-base font-semibold truncate">{item.title}</p>
            </div>
            <p className="font-display text-white text-base font-semibold tracking-wide tabular-nums whitespace-nowrap">
              {item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })} $
            </p>
            <button
              onClick={() => removeItem(item.id)}
              className="text-[#8C8C92] hover:text-red-400 transition-colors text-sm px-2 cursor-pointer"
              title="Remove"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#4E4E50]/40">
        <div className="text-[#B0B0B5] text-sm">
          Total:{' '}
          <span className="font-display text-white font-semibold text-xl tabular-nums tracking-wide">
            {total.toLocaleString('en-US', { minimumFractionDigits: 2 })} $
          </span>
        </div>
        <div className="flex flex-col items-end gap-2">
          {error && <div className="text-xs text-red-400">{error}</div>}
          <button
            onClick={handleCheckout}
            disabled={busy}
            className="bg-gradient-to-r from-[#5A1C2E] via-[#621E33] to-[#6B2138] hover:brightness-105 disabled:opacity-50 text-white font-display text-sm font-semibold uppercase tracking-[0.08em] rounded px-4 py-2 transition-colors cursor-pointer"
          >
            {busy ? 'Processing...' : 'Checkout'}
          </button>
        </div>
      </div>
    </div>
  );
}
