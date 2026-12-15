import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from './Button';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { deposit, withdraw } from '../api/wallet';
import { logout } from '../api/auth';
import { getErrorMessage } from '../api/errors';
import { getDealHistory, type DealHistoryItem } from '../api/orders';
import { getRarityStyle } from '../utils/rarityStyles';

const handleSteamLogin = () => {
  window.location.href = 'http://localhost:8080/oauth2/authorization/steam';
};

const DEAL_STATUS_COLORS: Record<string, string> = {
  COMPLETED: 'text-green-400',
  PENDING: 'text-yellow-400',
  FAILED: 'text-red-400',
  CANCELLED: 'text-[#8C8C92]',
  REFUNDED: 'text-yellow-400',
};

const formatDealDate = (iso: string): string => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export default function Header() {
  const { user, loading, refreshBalance, refetch } = useAuth();
  const { count } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);
  const [mode, setMode] = useState<'deposit' | 'withdraw' | null>(null);
  const [amount, setAmount] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [deals, setDeals] = useState<DealHistoryItem[]>([]);
  const [dealsLoading, setDealsLoading] = useState(false);
  const [dealsError, setDealsError] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onMouseDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        closeMenu();
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [menuOpen]);

  useEffect(() => {
    if (!profileOpen) return;
    const onMouseDown = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [profileOpen]);

  useEffect(() => {
    if (!profileOpen || !user) return;
    let active = true;
    setDealsLoading(true);
    setDealsError(null);
    getDealHistory()
      .then((data) => {
        if (active) setDeals(data);
      })
      .catch((err) => {
        if (active) setDealsError(getErrorMessage(err, 'Failed to load deal history'));
      })
      .finally(() => {
        if (active) setDealsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [profileOpen, user?.id]);

  const handleLogout = async () => {
    setProfileOpen(false);
    await logout();
    await refetch();
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setMode(null);
    setAmount('');
    setError(null);
  };

  const openMode = (next: 'deposit' | 'withdraw') => {
    setMode(next);
    setAmount('');
    setError(null);
  };

  const handleSubmit = async () => {
    const value = Number(amount.replace(',', '.'));
    if (!value || value <= 0) {
      setError('Enter an amount');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      if (mode === 'deposit') {
        await deposit({ amount: value });
      } else if (mode === 'withdraw') {
        await withdraw({ amount: value });
      }
      await refreshBalance();
      closeMenu();
    } catch (e: any) {
      setError(getErrorMessage(e, 'Operation failed'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 h-[60px] bg-[#1A1A1D]/75 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-[1800px] mx-auto h-full px-6 flex items-center justify-between">

        <div className="flex items-center gap-8">
          <Link to="/" className="font-logo text-[32px] font-normal tracking-[0.01em] leading-none text-[#E6395D] hover:text-[#F25C7C] transition-colors">
            Skin.Market
          </Link>
          <nav className="flex items-center gap-6">
            <Link to="/sell" className="font-display text-[13px] tracking-[0.1em] text-[#B0B0B5] hover:text-white uppercase font-semibold transition-colors">
              Sell Skins
            </Link>
            <Link to="/buy" className="font-display text-[13px] tracking-[0.1em] text-[#B0B0B5] hover:text-white uppercase font-semibold transition-colors">
              Buy Skins
            </Link>
            <Link to="/about" className="font-display text-[13px] tracking-[0.1em] text-[#B0B0B5] hover:text-white uppercase font-semibold transition-colors">
              About
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative text-[#B0B0B5] hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#950740] to-[#C3073F] text-white text-[10px] font-bold min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>

          {loading ? (
            <div className="w-8 h-8 border-2 border-[#4E4E50] border-t-[#C3073F] rounded-full animate-spin"></div>
          ) : user ? (

            <div className="flex items-center gap-3">
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
                  className="font-display text-base font-semibold tracking-wide tabular-nums text-white hover:text-[#F0F0F2] transition-colors cursor-pointer"
                >
                  ${user.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </button>

                {menuOpen && (
                  <div className="absolute right-0 top-full mt-3 w-56 bg-[#212125] border border-[#4E4E50]/40 rounded-lg p-3 shadow-lg">
                    {mode === null ? (
                      <div className="flex flex-col">
                        <button
                          type="button"
                          onClick={() => openMode('deposit')}
                          className="text-left text-sm text-[#F0F0F2] hover:text-white hover:bg-[#4E4E50] rounded px-2 py-1.5 transition-colors cursor-pointer"
                        >
                          Deposit
                        </button>
                        <button
                          type="button"
                          onClick={() => openMode('withdraw')}
                          className="text-left text-sm text-[#F0F0F2] hover:text-white hover:bg-[#4E4E50] rounded px-2 py-1.5 transition-colors cursor-pointer"
                        >
                          Withdraw
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-2">
                        <div className="text-xs text-[#8C8C92]">
                          {mode === 'deposit' ? 'Deposit' : 'Withdraw'}
                        </div>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          autoFocus
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit(); }}
                          placeholder="Amount"
                          className="w-full bg-[#2A2A2E] border border-[#4E4E50] rounded px-2 py-1.5 text-sm text-white outline-none focus:border-[#C3073F]"
                        />
                        {error && <div className="text-xs text-red-400">{error}</div>}
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={busy}
                            onClick={handleSubmit}
                            className="flex-1 bg-gradient-to-r from-[#5A1C2E] via-[#621E33] to-[#6B2138] hover:brightness-105 disabled:opacity-50 text-white text-sm font-semibold rounded px-2 py-1.5 transition-colors cursor-pointer"
                          >
                            {busy ? '...' : mode === 'deposit' ? 'Deposit' : 'Withdraw'}
                          </button>
                          <button
                            type="button"
                            onClick={() => { setMode(null); setAmount(''); setError(null); }}
                            className="text-sm text-[#B0B0B5] hover:text-white px-2 transition-colors cursor-pointer"
                          >
                            Back
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="relative" ref={profileRef}>
                <div
                  onClick={() => setProfileOpen((v) => !v)}
                  className="w-8 h-8 bg-gradient-to-br from-[#950740] to-[#C3073F] rounded-full flex items-center justify-center text-white font-display text-sm font-bold cursor-pointer select-none"
                  title={`User ${user.steamId}`}
                >
                  {user.steamId.charAt(0).toUpperCase()}
                </div>

                {profileOpen && (
                  <div className="absolute right-0 top-full mt-3 w-[380px] max-w-[calc(100vw-2rem)] bg-[#212125] border border-[#4E4E50]/40 rounded-xl shadow-2xl overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-[#4E4E50]/30 text-[11px] text-[#8C8C92] truncate">
                      Steam ID: {user.steamId}
                    </div>

                    <div className="flex items-center justify-between px-4 pt-3 pb-2">
                      <span className="font-display text-[12px] font-semibold uppercase tracking-[0.12em] text-white">
                        Deal History
                      </span>
                      {!dealsLoading && !dealsError && deals.length > 0 && (
                        <span className="text-[10px] uppercase tracking-[0.1em] text-[#8C8C92]">
                          Last {deals.length}
                        </span>
                      )}
                    </div>

                    <div className="max-h-[320px] overflow-y-auto border-b border-[#4E4E50]/30">
                      {dealsLoading ? (
                        <div className="flex items-center justify-center py-8">
                          <div className="w-6 h-6 border-2 border-[#4E4E50] border-t-[#C3073F] rounded-full animate-spin" />
                        </div>
                      ) : dealsError ? (
                        <div className="px-4 py-6 text-center text-sm text-red-400">{dealsError}</div>
                      ) : deals.length === 0 ? (
                        <div className="px-4 py-6 text-center text-sm text-[#8C8C92]">
                          No deals yet
                        </div>
                      ) : (
                        deals.map((deal) => {
                          const isSale = deal.role === 'SELL';
                          const style = getRarityStyle(deal.itemRarity ?? '');
                          const statusColor = DEAL_STATUS_COLORS[deal.status] ?? 'text-[#8C8C92]';
                          return (
                            <div
                              key={deal.id}
                              className="flex items-center gap-3 px-4 py-3 border-b border-[#4E4E50]/20 last:border-b-0"
                            >
                              {deal.itemImage ? (
                                <img
                                  src={deal.itemImage}
                                  alt={deal.itemName ?? 'Item'}
                                  className="w-11 h-11 object-contain rounded-lg bg-[#1A1A1D] shrink-0 p-1"
                                />
                              ) : (
                                <div className="w-11 h-11 rounded-lg bg-[#1A1A1D] shrink-0 flex items-center justify-center text-[#8C8C92] text-lg">
                                  {isSale ? '↑' : '↓'}
                                </div>
                              )}
                              <div className="min-w-0 flex-1">
                                <p className={`text-sm font-medium truncate ${deal.itemName ? style.text : 'text-[#F0F0F2]'}`}>
                                  {deal.itemName || (isSale ? 'Sale to marketplace' : 'Purchase')}
                                </p>
                                <p className="text-[11px] text-[#8C8C92] mt-0.5">
                                  {isSale ? 'Sale' : 'Purchase'} · {formatDealDate(deal.createdAt)}
                                </p>
                                {deal.status !== 'COMPLETED' && (
                                  <p className={`text-[10px] uppercase tracking-[0.1em] mt-1 font-medium ${statusColor}`}>
                                    {deal.status}
                                  </p>
                                )}
                              </div>
                              <span
                                className={`font-display text-base font-semibold tabular-nums whitespace-nowrap ${
                                  isSale ? 'text-green-400' : 'text-red-400'
                                }`}
                              >
                                {isSale ? '+' : '-'}$
                                {Math.abs(deal.price).toLocaleString('en-US', {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })}
                              </span>
                            </div>
                          );
                        })
                      )}
                    </div>

                    <div className="p-2">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full text-left text-sm text-[#F0F0F2] hover:text-white hover:bg-[#4E4E50] rounded px-2 py-1.5 transition-colors cursor-pointer"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (

            <Button
              text="Sign In"
              onClick={handleSteamLogin}
              variant="steamLogin"
              icon={
                <img
                  src="https://cdn.simpleicons.org/steam/ffffff"
                  alt="Steam"
                  className="w-5 h-5"
                />
              }
            />
          )}
        </div>
      </div>
    </header>
  );
}
