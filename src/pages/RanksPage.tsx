import { useState } from 'react';
import { CURRENCY_RATES, RANKS } from '../data/storeData';
import type { BillingCycle, CurrencyCode, RankTier } from '../types/app';

interface RanksPageProps {
  currency: CurrencyCode;
  onAddRank: (rank: RankTier, billing: BillingCycle) => void;
  onOpenPaymentConfig: () => void;
}

export function RanksPage({ currency, onAddRank, onOpenPaymentConfig }: RanksPageProps) {
  const [billing, setBilling] = useState<BillingCycle>('lifetime');
  const rate = CURRENCY_RATES[currency];

  const formatPrice = (usd: number) => `${rate.symbol}${(usd * rate.rate).toFixed(2)}`;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 space-y-12">
      {/* Left-aligned editorial header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[32px] sm:text-[40px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F0F2F5]">
            Ranks
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#525866] dark:text-[#9AA2B1]">
            Ranks increase land claims, home slots, and portable crafting access. None of them add weapons, armor, crate keys, or resource multipliers.
          </p>
        </div>

        {/* Functional segmented toggle */}
        <div
          className="inline-flex items-center p-1 rounded-md border border-black/[0.09] dark:border-white/[0.11] bg-white/60 dark:bg-white/[0.04] self-start md:self-auto"
          role="group"
          aria-label="Rank billing cycle"
        >
          <button
            type="button"
            onClick={() => setBilling('lifetime')}
            className={`h-9 px-4 rounded-sm text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
              billing === 'lifetime'
                ? 'bg-[#111318] text-white dark:bg-[#F0F2F5] dark:text-[#0D0F12]'
                : 'text-[#525866] dark:text-[#9AA2B1] hover:text-[#111318] dark:hover:text-[#F0F2F5]'
            }`}
          >
            Lifetime
          </button>
          <button
            type="button"
            onClick={() => setBilling('monthly')}
            className={`h-9 px-4 rounded-sm text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
              billing === 'monthly'
                ? 'bg-[#111318] text-white dark:bg-[#F0F2F5] dark:text-[#0D0F12]'
                : 'text-[#525866] dark:text-[#9AA2B1] hover:text-[#111318] dark:hover:text-[#F0F2F5]'
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* Rank cards: zero icon boxes, zero pills, concrete perks */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {RANKS.map((rank) => {
          const price = billing === 'lifetime' ? rank.lifetimePrice : rank.monthlyPrice;
          return (
            <article
              key={rank.id}
              className="glass-panel rounded-lg p-6 flex flex-col justify-between"
            >
              <div>
                <h2 className="text-xl font-semibold text-[#111318] dark:text-[#F0F2F5]">
                  {rank.name}
                </h2>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-2xl font-semibold font-mono tabular-nums text-[#111318] dark:text-[#F0F2F5]">
                    {formatPrice(price)}
                  </span>
                  <span className="text-xs text-[#525866] dark:text-[#9AA2B1]">
                    {billing === 'lifetime' ? 'one-time' : 'per month'}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#525866] dark:text-[#9AA2B1]">
                  {rank.summary}
                </p>

                <div className="mt-6 pt-4 border-t border-black/[0.08] dark:border-white/[0.09]">
                  <p className="text-xs font-medium text-[#111318] dark:text-[#F0F2F5] mb-3">
                    Convenience limits
                  </p>
                  <ul className="space-y-2 text-sm text-[#373D49] dark:text-[#C5CBD6]">
                    {rank.perks.map((perk) => (
                      <li key={perk} className="leading-snug">
                        {perk}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-4 border-t border-black/[0.08] dark:border-white/[0.09]">
                  <p className="text-xs font-medium text-[#111318] dark:text-[#F0F2F5] mb-2">
                    Cosmetics
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#525866] dark:text-[#9AA2B1]">
                    {rank.cosmetics.map((item) => (
                      <li key={item} className="leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onAddRank(rank, billing)}
                className="mt-6 w-full h-10 rounded-md bg-[#146C43] hover:bg-[#0F5635] text-white text-sm font-medium transition-colors duration-150"
              >
                Add to checkout
              </button>
            </article>
          );
        })}
      </div>

      {/* Direct comparison table */}
      <section aria-labelledby="compare-heading" className="glass-panel rounded-lg overflow-hidden">
        <div className="px-6 py-5 border-b border-black/[0.08] dark:border-white/[0.09]">
          <h2 id="compare-heading" className="text-lg font-semibold text-[#111318] dark:text-[#F0F2F5]">
            Side-by-side limits
          </h2>
          <p className="text-sm text-[#525866] dark:text-[#9AA2B1] mt-1">
            Lifetime upgrades subtract the full value of any rank you already own.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-black/[0.08] dark:border-white/[0.09] text-[#525866] dark:text-[#9AA2B1]">
                <th className="py-3 px-6 font-medium">Rank</th>
                <th className="py-3 px-4 font-medium">Land claims</th>
                <th className="py-3 px-4 font-medium">/sethome slots</th>
                <th className="py-3 px-4 font-medium">Auction listings</th>
                <th className="py-3 px-4 font-medium">Monthly Points</th>
                <th className="py-3 px-6 font-medium">Tebex package ID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.07] text-[#111318] dark:text-[#F0F2F5]">
              <tr className="text-[#525866] dark:text-[#9AA2B1]">
                <td className="py-3 px-6 font-medium text-[#111318] dark:text-[#F0F2F5]">Default (free)</td>
                <td className="py-3 px-4 font-mono tabular-nums">1,500</td>
                <td className="py-3 px-4 font-mono tabular-nums">2</td>
                <td className="py-3 px-4 font-mono tabular-nums">3</td>
                <td className="py-3 px-4 font-mono tabular-nums">0</td>
                <td className="py-3 px-6 font-mono text-xs">—</td>
              </tr>
              {RANKS.map((rank) => (
                <tr key={rank.id}>
                  <td className="py-3 px-6 font-medium">{rank.name}</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{rank.claimBlocks.toLocaleString()}</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{rank.sethomes}</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{rank.auctionSlots}</td>
                  <td className="py-3 px-4 font-mono tabular-nums">
                    {rank.id === 'architect' ? '150' : rank.id === 'patron' ? '350' : '0'}
                  </td>
                  <td className="py-3 px-6 font-mono text-xs text-[#525866] dark:text-[#9AA2B1]">
                    {rank.tebexPackageId}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Payment configuration strip */}
      <section className="glass-panel rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-[#111318] dark:text-[#F0F2F5]">
            Checkout providers: Google Pay, Crypto, and Tebex
          </h2>
          <p className="text-sm text-[#525866] dark:text-[#9AA2B1] mt-1">
            All three payment providers are selectable during checkout and editable in the provider settings panel.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenPaymentConfig}
          className="h-10 px-4 rounded-md border border-black/[0.12] dark:border-white/[0.14] text-sm font-medium text-[#111318] dark:text-[#F0F2F5] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] whitespace-nowrap shrink-0 transition-colors duration-150"
        >
          Configure payments
        </button>
      </section>
    </div>
  );
}
