import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { IMAGES, REALMS, SERVER_INFO } from '../data/storeData';
import type { PageRoute } from '../types/app';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenPaymentConfig: () => void;
}

export function HomePage({ onNavigate, onOpenPaymentConfig }: HomePageProps) {
  const [copiedKey, setCopiedKey] = useState<'java' | 'bedrock' | null>(null);

  const copyAddress = async (value: string, key: 'java' | 'bedrock') => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard may be restricted in sandboxed frames
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8 space-y-16">
      {/* Focal centerpiece: Lakeside voxel citadel with left-anchored frosted glass panel */}
      <section aria-label="CyberMc overview" className="relative rounded-lg overflow-hidden border border-black/[0.10] dark:border-white/[0.12]">
        <div className="relative min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] flex items-end lg:items-center">
          <img
            src={IMAGES.heroCitadel}
            alt="CyberMc lakeside stone and oxidized copper citadel surrounded by pine forest"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[68%_center]"
          />

          {/* Subtle neutral scrim for readable edge contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0F12]/45 via-[#0D0F12]/15 to-transparent dark:from-[#0D0F12]/65 dark:via-[#0D0F12]/30 dark:to-transparent" />

          <div className="relative z-10 w-full p-4 sm:p-8 lg:p-12">
            <div className="glass-hero-overlay rounded-lg p-6 sm:p-8 max-w-[460px]">
              <h1 className="text-[32px] sm:text-[40px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F0F2F5]">
                Survival and Skyblock, kept fair.
              </h1>

              <p className="mt-4 text-[15px] leading-[1.6] text-[#373D49] dark:text-[#C5CBD6]">
                CyberMc runs long-term Minecraft {SERVER_INFO.version} Survival SMP and seasonal Skyblock. Real money buys convenience limits and cosmetics—never combat gear or loot advantages.
              </p>

              {/* Single main button */}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('ranks')}
                  className="h-11 px-5 rounded-md bg-[#146C43] hover:bg-[#0F5635] text-white text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Browse ranks
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('rules')}
                  className="text-sm font-medium text-[#111318] dark:text-[#F0F2F5] hover:text-[#146C43] dark:hover:text-[#56BF8E] transition-colors duration-150 inline-flex items-center gap-1 whitespace-nowrap"
                >
                  Read fair rules
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Clean copyable connection strip inside glass panel */}
              <div className="mt-6 pt-5 border-t border-black/[0.10] dark:border-white/[0.12] space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs text-[#525866] dark:text-[#9AA2B1]">
                    Java ({SERVER_INFO.supportedRange})
                  </span>
                  <button
                    type="button"
                    onClick={() => copyAddress(SERVER_INFO.javaIp, 'java')}
                    className="font-mono text-xs text-[#111318] dark:text-[#F0F2F5] hover:text-[#146C43] dark:hover:text-[#56BF8E] inline-flex items-center gap-2 transition-colors duration-150"
                  >
                    <span>{SERVER_INFO.javaIp}</span>
                    {copiedKey === 'java' ? (
                      <Check className="w-3.5 h-3.5 text-[#146C43] dark:text-[#56BF8E]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs text-[#525866] dark:text-[#9AA2B1]">
                    Bedrock (port {SERVER_INFO.bedrockPort})
                  </span>
                  <button
                    type="button"
                    onClick={() => copyAddress(SERVER_INFO.bedrockIp, 'bedrock')}
                    className="font-mono text-xs text-[#111318] dark:text-[#F0F2F5] hover:text-[#146C43] dark:hover:text-[#56BF8E] inline-flex items-center gap-2 transition-colors duration-150"
                  >
                    <span>{SERVER_INFO.bedrockIp}</span>
                    {copiedKey === 'bedrock' ? (
                      <Check className="w-3.5 h-3.5 text-[#146C43] dark:text-[#56BF8E]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active realms section — left-aligned 2-column grid with real voxel photography */}
      <section aria-labelledby="realms-heading">
        <div className="max-w-2xl mb-8">
          <h2 id="realms-heading" className="text-2xl sm:text-[28px] font-semibold tracking-[-0.015em] text-[#111318] dark:text-[#F0F2F5]">
            Two worlds, one account
          </h2>
          <p className="mt-2 text-[15px] text-[#525866] dark:text-[#9AA2B1] leading-relaxed">
            Both Java and Bedrock players connect through the same proxy and share chat, land permissions, and cosmetic unlocks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {REALMS.map((realm) => (
            <article
              key={realm.name}
              className="glass-panel rounded-lg overflow-hidden flex flex-col"
            >
              <MediaFrame
                src={realm.image}
                alt={`${realm.name} build showcase on CyberMc`}
                fallbackTitle={realm.name}
                className="aspect-[4/3] w-full border-b border-black/[0.08] dark:border-white/[0.09]"
              />
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-semibold text-[#111318] dark:text-[#F0F2F5]">
                    {realm.name}
                  </h3>
                  <span className="text-xs font-mono tabular-nums text-[#525866] dark:text-[#9AA2B1]">
                    {realm.version}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#525866] dark:text-[#9AA2B1]">
                  {realm.description}
                </p>
                <div className="mt-6 pt-4 border-t border-black/[0.08] dark:border-white/[0.09] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#525866] dark:text-[#9AA2B1]">
                  <span>{realm.details}</span>
                  <span>{realm.resetCycle}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Store transparency and payment methods overview */}
      <section aria-labelledby="store-heading" className="glass-panel rounded-lg p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <h2 id="store-heading" className="text-2xl font-semibold tracking-[-0.015em] text-[#111318] dark:text-[#F0F2F5]">
              How the store pays for hosting
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525866] dark:text-[#9AA2B1]">
              Support is optional. Every enchantment, farm rate, and boss drop is identical whether you spend nothing or hold Patron rank.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenPaymentConfig}
                className="text-sm font-medium text-[#146C43] dark:text-[#56BF8E] hover:underline"
              >
                Configure payment providers
              </button>
              <button
                type="button"
                onClick={() => onNavigate('points')}
                className="text-sm font-medium text-[#111318] dark:text-[#F0F2F5] hover:underline"
              >
                View cosmetic Points
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-black/[0.08] dark:divide-white/[0.09]">
            <div className="py-4 first:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <span className="sm:col-span-4 text-sm font-medium text-[#111318] dark:text-[#F0F2F5]">
                Tebex
              </span>
              <span className="sm:col-span-8 text-sm text-[#525866] dark:text-[#9AA2B1]">
                Official Minecraft store processing cards, PayPal, and regional bank transfers with automatic command dispatch.
              </span>
            </div>
            <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <span className="sm:col-span-4 text-sm font-medium text-[#111318] dark:text-[#F0F2F5]">
                Google Pay
              </span>
              <span className="sm:col-span-8 text-sm text-[#525866] dark:text-[#9AA2B1]">
                Express tokenized checkout configured with your merchant ID for single-tap mobile and desktop purchases.
              </span>
            </div>
            <div className="py-4 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <span className="sm:col-span-4 text-sm font-medium text-[#111318] dark:text-[#F0F2F5]">
                Crypto
              </span>
              <span className="sm:col-span-8 text-sm text-[#525866] dark:text-[#9AA2B1]">
                Direct transfers on Bitcoin, Ethereum, Litecoin, and USDC (Base or Polygon) with memo verification and tx hash tracking.
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
