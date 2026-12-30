import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, SERVER_INFO } from '../data/storeData';
import type { FaqItem } from '../types/app';

const CATEGORIES: ('All' | FaqItem['category'])[] = [
  'All',
  'Joining',
  'Ranks & Points',
  'Payments',
  'Rules',
];

export function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqItem['category']>('All');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const filtered =
    selectedCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 space-y-10">
      <div className="max-w-2xl">
        <h1 className="text-[32px] sm:text-[40px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F0F2F5]">
          FAQ
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#525866] dark:text-[#9AA2B1]">
          Direct answers about connecting on Java or Bedrock, how ranks and Points work, payment processing, and allowed client mods.
        </p>
      </div>

      {/* Category filter buttons */}
      <div
        className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md border border-black/[0.09] dark:border-white/[0.11] bg-white/60 dark:bg-white/[0.04]"
        role="group"
        aria-label="Filter FAQ by topic"
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`h-9 px-3.5 rounded-sm text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                active
                  ? 'bg-[#111318] text-white dark:bg-[#F0F2F5] dark:text-[#0D0F12]'
                  : 'text-[#525866] dark:text-[#9AA2B1] hover:text-[#111318] dark:hover:text-[#F0F2F5]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Clean hairline accordion */}
      <div className="glass-panel rounded-lg divide-y divide-black/[0.08] dark:divide-white/[0.09] max-w-4xl">
        {filtered.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : item.id)}
                aria-expanded={isOpen}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition-colors duration-150"
              >
                <div>
                  <span className="block text-xs text-[#525866] dark:text-[#9AA2B1] mb-1">
                    {item.category}
                  </span>
                  <span className="text-[15px] font-medium text-[#111318] dark:text-[#F0F2F5]">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-[#525866] dark:text-[#9AA2B1] transition-transform duration-150 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 pt-0 text-sm leading-relaxed text-[#525866] dark:text-[#9AA2B1] max-w-3xl">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="glass-panel rounded-lg p-6 max-w-4xl">
        <p className="text-sm font-medium text-[#111318] dark:text-[#F0F2F5]">
          Still need help?
        </p>
        <p className="text-sm text-[#525866] dark:text-[#9AA2B1] mt-1">
          Reach store support at <span className="font-mono text-[#111318] dark:text-[#F0F2F5]">{SERVER_INFO.supportEmail}</span> or open a ticket in <span className="font-mono text-[#111318] dark:text-[#F0F2F5]">{SERVER_INFO.discordHandle}</span>.
        </p>
      </div>
    </div>
  );
}
