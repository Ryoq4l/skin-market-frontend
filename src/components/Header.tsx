import { Link } from 'react-router-dom';
import { Button } from './Button';
import { useAuth } from '../hooks/useAuth';

const handleSteamLogin = () => {
  window.location.href = 'http://localhost:8080/oauth2/authorization/steam';
};

export default function Header() {
  const { user, loading } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-zinc-900 h-[60px]">
      <div className="max-w-[1600px] mx-auto h-full px-6 flex items-center justify-between">
        
        {/* LEFT: Logo + Navigation */}
        <div className="flex items-center gap-8">
          <Link to="/" className="text-xl font-bold text-blue-600 hover:text-blue-500 transition-colors">
            SKIN.MARKET
          </Link>
          <nav className="flex items-center gap-6">
            <Link to="/sell" className="text-sm text-zinc-400 hover:text-white uppercase font-semibold transition-colors">
              Sell Skins
            </Link>
            <Link to="/buy" className="text-sm text-zinc-400 hover:text-white uppercase font-semibold transition-colors">
              Buy Skins
            </Link>
            <Link to="/faq" className="text-sm text-zinc-400 hover:text-white uppercase font-semibold transition-colors">
              FAQ
            </Link>
          </nav>
        </div>

        {/* RIGHT: Cart + Auth */}
        <div className="flex items-center gap-4">
          {/* Cart icon */}
          <Link to="/cart" className="relative text-zinc-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </Link>

          {/* Auth section */}
          {loading ? (
            <div className="w-8 h-8 border-2 border-zinc-700 border-t-indigo-500 rounded-full animate-spin"></div>
          ) : user ? (
            /* Logged in: баланс + заглушка вместо аватарки */
            <div className="flex items-center gap-3">
              {/* Баланс */}
              <div className="flex items-center gap-2 bg-zinc-800/50 rounded-lg px-3 py-1.5">
                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-white text-sm font-semibold">
                  ${user.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
              {/* Заглушка: круг с первой буквой steamId */}
              <div
                className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold cursor-pointer"
                title={`User ${user.steamId}`}
              >
                {user.steamId.charAt(0).toUpperCase()}
              </div>
            </div>
          ) : (
            /* Not logged in: Sign In button */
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