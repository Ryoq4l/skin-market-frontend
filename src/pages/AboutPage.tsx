export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-10 text-sm leading-relaxed text-[#B0B0B5]">
      <h1 className="font-display text-3xl font-semibold uppercase tracking-[0.06em] text-white">
        About
      </h1>
      <p className="mt-4">
        Skin.Market is a CS2 skin marketplace built around clear prices, honest mechanics and a safe
        place to trade. Here is how the site works, what business tasks it covers and how your account
        and deals are protected.
      </p>

      <section id="how-it-works" className="mt-8 border-t border-[#4E4E50]/30 pt-6">
        <h2 className="font-display text-xl font-semibold uppercase tracking-[0.08em] text-white">
          How it works
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <span className="text-[#F0F0F2]">Sign in with Steam.</span> Authentication is handled
            entirely by Steam; we never see or store your Steam password.
          </li>
          <li>
            <span className="text-[#F0F0F2]">Manage your USD balance.</span> Top up or withdraw
            funds; every operation is checked and confirmed on the server.
          </li>
          <li>
            <span className="text-[#F0F0F2]">Find skins.</span> Search the catalog and filter by
            weapon, rarity, price and wear (float), then sort by relevance, newest or price.
          </li>
          <li>
            <span className="text-[#F0F0F2]">Buy.</span> Purchase a skin instantly from its window,
            or add several items to the cart and check out together. Purchased skins appear in My
            Inventory.
          </li>
          <li>
            <span className="text-[#F0F0F2]">Sell.</span> Select skins in My Inventory and sell them
            to the marketplace at the displayed buyout price; the payout goes straight to your
            balance.
          </li>
          <li>
            <span className="text-[#F0F0F2]">Track deals.</span> Deal History lists your purchases
            and sales with the item, price, date and status.
          </li>
        </ul>
      </section>

      <section id="business" className="mt-8 border-t border-[#4E4E50]/30 pt-6">
        <h2 className="font-display text-xl font-semibold uppercase tracking-[0.08em] text-white">
          Business requirements
        </h2>
        <p className="mt-3">The public functionality covers the core business requirements of the marketplace:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <span className="text-[#F0F0F2]">User access and identity:</span> Steam sign-in, a
            personal session, balance and profile controls.
          </li>
          <li>
            <span className="text-[#F0F0F2]">Catalog and discovery:</span> full skin catalog with
            search, weapon and rarity filters, price and float ranges, and relevance, newest or price
            sorting.
          </li>
          <li>
            <span className="text-[#F0F0F2]">Transparent listings:</span> each listing shows wear,
            float, rarity and price; clicking a card opens a quick-view window with full details.
          </li>
          <li>
            <span className="text-[#F0F0F2]">Buying flow:</span> instant single-item purchase,
            shopping cart for several skins, combined checkout and balance verification.
          </li>
          <li>
            <span className="text-[#F0F0F2]">Wallet operations:</span> balance top-up and withdrawal
            in USD with clear confirmation and server-side validation.
          </li>
          <li>
            <span className="text-[#F0F0F2]">Inventory and selling:</span> purchased skins are stored
            in My Inventory, where selected items can be sold to the marketplace at the displayed
            buyout price.
          </li>
          <li>
            <span className="text-[#F0F0F2]">History and accountability:</span> Deal History records
            every purchase and sale with the item, price, date and status.
          </li>
          <li>
            <span className="text-[#F0F0F2]">Consistent experience:</span> a responsive dark
            interface with clear navigation and the same item presentation on every screen.
          </li>
        </ul>
      </section>

      <section id="security" className="mt-8 border-t border-[#4E4E50]/30 pt-6">
        <h2 className="font-display text-xl font-semibold uppercase tracking-[0.08em] text-white">
          Security and transparency
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <span className="text-[#F0F0F2]">Steam handles authentication.</span> Your Steam
            credentials never reach our servers, so there is no password database to leak.
          </li>
          <li>
            <span className="text-[#F0F0F2]">Sessions are protected.</span> After sign-in, the
            session is carried in an HttpOnly cookie that page scripts cannot read. Every balance and
            deal action is verified on the server.
          </li>
          <li>
            <span className="text-[#F0F0F2]">No payment details stored.</span> All operations use the
            internal USD balance; we do not collect or store card or bank account details.
          </li>
          <li>
            <span className="text-[#F0F0F2]">Every deal is recorded.</span> Purchases and sales are
            stored server-side and shown to you in Deal History.
          </li>
          <li>
            <span className="text-[#F0F0F2]">Minimal public data.</span> Only the information needed
            to identify your Steam account and show your inventory is used. Internal service
            configuration and infrastructure details are not published.
          </li>
        </ul>
      </section>
    </div>
  );
}
