import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SERVER_INFO } from '../data/storeData';
import type { PageRoute } from '../types/app';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenPaymentConfig: () => void;
}

export function Footer({ onNavigate, onOpenPaymentConfig }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SERVER_INFO.javaIp);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <footer className="border-t border-black/[0.08] dark:border-white/[0.09] mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-black/[0.08] dark:border-white/[0.09]">
          <div className="md:col-span-5">
            <p className="text-base font-semibold tracking-tight text-[#111318] dark:text-[#F0F2F5]">
              {SERVER_INFO.name}
            </p>
            <p className="text-sm text-[#525866] dark:text-[#9AA2B1] mt-2 max-w-sm leading-relaxed">
              Survival SMP and Skyblock on Minecraft {SERVER_INFO.version}. Hosted in {SERVER_INFO.location}.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="h-9 px-3 rounded-md border border-black/[0.10] dark:border-white/[0.12] bg-white/60 dark:bg-white/[0.04] text-xs font-mono text-[#111318] dark:text-[#F0F2F5] flex items-center gap-2 hover:bg-white dark:hover:bg-white/[0.08] transition-colors duration-150"
              >
                <span>{SERVER_INFO.javaIp}</span>
                {copied ? <Check className="w-3.5 h-3.5 text-[#146C43] dark:text-[#56BF8E]" /> : <Copy className="w-3.5 h-3.5 text-[#525866] dark:text-[#9AA2B1]" />}
              </button>
              <span className="text-xs text-[#525866] dark:text-[#9AA2B1]">
                Bedrock port <span className="font-mono tabular-nums">{SERVER_INFO.bedrockPort}</span>
              </span>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-medium text-[#111318] dark:text-[#F0F2F5] mb-3">Pages</p>
            <ul className="space-y-2 text-sm text-[#525866] dark:text-[#9AA2B1]">
              {(
                [
                  ['home', 'Home'],
                  ['ranks', 'Ranks'],
                  ['points', 'Points'],
                  ['rules', 'Fair rules policy'],
                  ['about', 'About us'],
                  ['faq', 'FAQ'],
                ] as [PageRoute, string][]
              ).map(([route, label]) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(route)}
                    className="hover:text-[#111318] dark:hover:text-[#F0F2F5] transition-colors duration-150"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-medium text-[#111318] dark:text-[#F0F2F5] mb-3">Support and payments</p>
            <p className="text-sm text-[#525866] dark:text-[#9AA2B1] leading-relaxed">
              Checkout supports Google Pay, Crypto (BTC, ETH, LTC, USDC), and Tebex.
            </p>
            <button
              type="button"
              onClick={onOpenPaymentConfig}
              className="mt-3 text-sm font-medium text-[#146C43] dark:text-[#56BF8E] hover:underline"
            >
              Configure payment providers
            </button>
            <p className="mt-4 text-xs text-[#525866] dark:text-[#9AA2B1]">
              Store help: {SERVER_INFO.supportEmail}
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#525866] dark:text-[#9AA2B1]">
          <p>© {new Date().getFullYear()} CyberMc. Not affiliated with Mojang AB or Microsoft.</p>
          <p>Google Pay · Crypto · Tebex</p>
        </div>
      </div>
    </footer>
  );
}
