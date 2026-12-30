import { COSMETIC_CATALOG, CURRENCY_RATES, POINT_PACKAGES } from '../data/storeData';
import type { CurrencyCode, PointPackage } from '../types/app';

interface PointsPageProps {
  currency: CurrencyCode;
  onAddPoints: (pkg: PointPackage) => void;
  onOpenPaymentConfig: () => void;
}

export function PointsPage({ currency, onAddPoints, onOpenPaymentConfig }: PointsPageProps) {
  const rate = CURRENCY_RATES[currency];
  const formatPrice = (usd: number) => `${rate.symbol}${(usd * rate.rate).toFixed(2)}`;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 space-y-12">
      <div className="max-w-2xl">
        <h1 className="text-[32px] sm:text-[40px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F0F2F5]">
          Points
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#525866] dark:text-[#9AA2B1]">
          Points are CyberMc’s cosmetic-only currency. Spend them in the in-game wardrobe (/wardrobe) on furniture props, chat tags, trails, and cape patterns. Balances never expire or reset between seasons.
        </p>
      </div>

      {/* Point bundles grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {POINT_PACKAGES.map((pkg) => (
          <article key={pkg.id} className="glass-panel rounded-lg p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-semibold text-[#111318] dark:text-[#F0F2F5] tabular-nums">
                {pkg.name}
              </h2>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-2xl font-semibold font-mono tabular-nums text-[#111318] dark:text-[#F0F2F5]">
                  {formatPrice(pkg.price)}
                </span>
                <span className="text-xs text-[#525866] dark:text-[#9AA2B1] font-mono tabular-nums">
                  {pkg.bonusPoints > 0 ? `+${pkg.bonusPoints} bonus` : 'base rate'}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#525866] dark:text-[#9AA2B1]">
                {pkg.summary}
              </p>
              <p className="mt-4 pt-4 border-t border-black/[0.08] dark:border-white/[0.09] text-xs text-[#373D49] dark:text-[#C5CBD6]">
                {pkg.examples}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onAddPoints(pkg)}
              className="mt-6 w-full h-10 rounded-md bg-[#146C43] hover:bg-[#0F5635] text-white text-sm font-medium transition-colors duration-150"
            >
              Add to checkout
            </button>
          </article>
        ))}
      </div>

      {/* Cosmetic redemption catalog */}
      <section aria-labelledby="cosmetics-heading" className="glass-panel rounded-lg overflow-hidden">
        <div className="px-6 py-5 border-b border-black/[0.08] dark:border-white/[0.09]">
          <h2 id="cosmetics-heading" className="text-lg font-semibold text-[#111318] dark:text-[#F0F2F5]">
            Sample items redeemable with Points
          </h2>
          <p className="text-sm text-[#525866] dark:text-[#9AA2B1] mt-1">
            All props and effects are purely visual and automatically disable inside PvP arenas.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-black/[0.08] dark:border-white/[0.09] text-[#525866] dark:text-[#9AA2B1]">
                <th className="py-3 px-6 font-medium">Item</th>
                <th className="py-3 px-4 font-medium">Category</th>
                <th className="py-3 px-4 font-medium">What it does</th>
                <th className="py-3 px-6 font-medium text-right">Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.07]">
              {COSMETIC_CATALOG.map((item) => (
                <tr key={item.name} className="text-[#111318] dark:text-[#F0F2F5]">
                  <td className="py-3.5 px-6 font-medium whitespace-nowrap">{item.name}</td>
                  <td className="py-3.5 px-4 text-[#525866] dark:text-[#9AA2B1] whitespace-nowrap">{item.category}</td>
                  <td className="py-3.5 px-4 text-[#525866] dark:text-[#9AA2B1]">{item.description}</td>
                  <td className="py-3.5 px-6 font-mono tabular-nums text-right whitespace-nowrap">
                    {item.cost} pts
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="glass-panel rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-[#111318] dark:text-[#F0F2F5]">
            Need to adjust Tebex, Google Pay, or Crypto wallet addresses?
          </h2>
          <p className="text-sm text-[#525866] dark:text-[#9AA2B1] mt-1">
            Point purchases share the exact same payment configuration drawer as ranks.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenPaymentConfig}
          className="h-10 px-4 rounded-md border border-black/[0.12] dark:border-white/[0.14] text-sm font-medium text-[#111318] dark:text-[#F0F2F5] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] whitespace-nowrap shrink-0 transition-colors duration-150"
        >
          Configure payments
        </button>
      </div>
    </div>
  );
}
