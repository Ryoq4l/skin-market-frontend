import { Link } from 'react-router-dom';

const columns = [
  {
    title: 'Marketplace',
    links: [
      { label: 'Buy Skins', to: '/buy' },
      { label: 'Sell Skins', to: '/sell' },
      { label: 'Cart', to: '/cart' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Security', to: '/about#security' },
      { label: 'How It Works', to: '/about#how-it-works' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms of Service', to: '/about#business' },
      { label: 'Privacy Policy', to: '/about#security' },
      { label: 'Trade Rules', to: '/about#business' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#4E4E50]/40 bg-[#212125] mt-12">
      <div className="max-w-[1800px] mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="font-logo text-[32px] font-normal tracking-[0.01em] leading-none text-[#E6395D] hover:text-[#F25C7C] transition-colors">
              Skin.Market
            </Link>
            <p className="text-[#8C8C92] text-sm mt-3 max-w-[240px]">
              CS2 skin marketplace: buy, sell, and withdraw funds.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-white text-[13px] font-semibold uppercase tracking-[0.12em] mb-3">{col.title}</h3>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[#B0B0B5] hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#4E4E50]/40 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8C8C92]">
          <span>© {new Date().getFullYear()} SKIN.MARKET. All rights reserved.</span>
          <span>Prices are in USD</span>
        </div>
      </div>
    </footer>
  );
}
