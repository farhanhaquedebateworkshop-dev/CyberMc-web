import { MediaFrame } from '../components/MediaFrame';
import {
  FUNDING_ALLOCATION,
  IMAGES,
  INFRASTRUCTURE_SPECS,
  SERVER_INFO,
} from '../data/storeData';
import type { PageRoute } from '../types/app';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 space-y-12">
      {/* Split editorial intro */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <h1 className="text-[32px] sm:text-[40px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F0F2F5]">
            Built to stay playable for years
          </h1>
          <p className="mt-4 text-[15px] leading-[1.65] text-[#525866] dark:text-[#9AA2B1]">
            CyberMc started as a small survival server for builders tired of seasonal wipes that erase months of work, pay-to-win crate spam, and unclear moderation rules.
          </p>
          <p className="mt-4 text-[15px] leading-[1.65] text-[#525866] dark:text-[#9AA2B1]">
            Our Survival overworld stays permanently open while End and Nether dimensions refresh quarterly so new players can still find untouched structures and elytra without traveling thirty thousand blocks.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('rules')}
              className="h-10 px-4 rounded-md bg-[#146C43] hover:bg-[#0F5635] text-white text-sm font-medium transition-colors duration-150"
            >
              Read fair rules policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="text-sm font-medium text-[#111318] dark:text-[#F0F2F5] hover:underline"
            >
              Common questions
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={IMAGES.citadelInterior}
            alt="CyberMc library and trading hall interior with stone arches and skylights"
            fallbackTitle="CyberMc spawn hall"
            className="rounded-lg border border-black/[0.09] dark:border-white/[0.11] aspect-[4/3] lg:h-full w-full"
          />
        </div>
      </section>

      {/* Operating principles — 3 clean typographic cards, no icon boxes */}
      <section aria-labelledby="principles-heading">
        <h2 id="principles-heading" className="text-2xl font-semibold tracking-[-0.015em] text-[#111318] dark:text-[#F0F2F5] mb-6">
          How we operate
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          <article className="glass-panel rounded-lg p-6">
            <h3 className="text-base font-semibold text-[#111318] dark:text-[#F0F2F5]">
              01. Transparent moderation
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#525866] dark:text-[#9AA2B1]">
              Every ban, mute, and rollback logs block history and chat context. Staff accounts do not play with creative items in survival markets.
            </p>
          </article>
          <article className="glass-panel rounded-lg p-6">
            <h3 className="text-base font-semibold text-[#111318] dark:text-[#F0F2F5]">
              02. Strict EULA boundaries
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#525866] dark:text-[#9AA2B1]">
              We fund hardware through optional ranks and cosmetic Points. No paid loot keys, no unobtainable armor enchants, and no gameplay boosts sold for money.
            </p>
          </article>
          <article className="glass-panel rounded-lg p-6">
            <h3 className="text-base font-semibold text-[#111318] dark:text-[#F0F2F5]">
              03. World ownership
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#525866] dark:text-[#9AA2B1]">
              When a Skyblock season ends after six months, we publish a clean download archive of the island files so players keep what they built.
            </p>
          </article>
        </div>
      </section>

      {/* Infrastructure and funding split side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-6 glass-panel rounded-lg overflow-hidden">
          <div className="px-6 py-5 border-b border-black/[0.08] dark:border-white/[0.09]">
            <h2 className="text-lg font-semibold text-[#111318] dark:text-[#F0F2F5]">
              Server infrastructure
            </h2>
            <p className="text-sm text-[#525866] dark:text-[#9AA2B1] mt-1">
              Dedicated hardware maintained by the operations team.
            </p>
          </div>
          <dl className="divide-y divide-black/[0.06] dark:divide-white/[0.07] text-sm">
            {INFRASTRUCTURE_SPECS.map((entry) => (
              <div key={entry.item} className="px-6 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1">
                <dt className="sm:col-span-5 font-medium text-[#111318] dark:text-[#F0F2F5]">
                  {entry.item}
                </dt>
                <dd className="sm:col-span-7 text-[#525866] dark:text-[#9AA2B1]">
                  {entry.spec}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="lg:col-span-6 glass-panel rounded-lg overflow-hidden">
          <div className="px-6 py-5 border-b border-black/[0.08] dark:border-white/[0.09]">
            <h2 className="text-lg font-semibold text-[#111318] dark:text-[#F0F2F5]">
              Where store revenue goes
            </h2>
            <p className="text-sm text-[#525866] dark:text-[#9AA2B1] mt-1">
              Planned budget allocation across hosting, backups, and plugin upkeep.
            </p>
          </div>
          <div className="divide-y divide-black/[0.06] dark:divide-white/[0.07]">
            {FUNDING_ALLOCATION.map((row) => (
              <div key={row.area} className="px-6 py-3.5">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm font-medium text-[#111318] dark:text-[#F0F2F5]">
                    {row.area}
                  </span>
                  <span className="text-sm font-mono tabular-nums text-[#146C43] dark:text-[#56BF8E]">
                    {row.share}
                  </span>
                </div>
                <p className="text-xs text-[#525866] dark:text-[#9AA2B1] mt-1 leading-relaxed">
                  {row.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Contact strip */}
      <section className="glass-panel rounded-lg p-6">
        <h2 className="text-base font-semibold text-[#111318] dark:text-[#F0F2F5]">
          Contact the team
        </h2>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-xs text-[#525866] dark:text-[#9AA2B1]">Store &amp; general help</p>
            <p className="font-mono text-[#111318] dark:text-[#F0F2F5] mt-1">{SERVER_INFO.supportEmail}</p>
          </div>
          <div>
            <p className="text-xs text-[#525866] dark:text-[#9AA2B1]">Ban &amp; mute appeals</p>
            <p className="font-mono text-[#111318] dark:text-[#F0F2F5] mt-1">{SERVER_INFO.appealsEmail}</p>
          </div>
          <div>
            <p className="text-xs text-[#525866] dark:text-[#9AA2B1]">Community Discord</p>
            <p className="font-mono text-[#111318] dark:text-[#F0F2F5] mt-1">{SERVER_INFO.discordHandle}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
