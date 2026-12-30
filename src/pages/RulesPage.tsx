import { PENALTY_LADDER, RULE_SECTIONS, SERVER_INFO } from '../data/storeData';

export function RulesPage() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
      <div className="max-w-2xl mb-12">
        <h1 className="text-[32px] sm:text-[40px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F0F2F5]">
          Fair rules policy
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#525866] dark:text-[#9AA2B1]">
          These rules apply equally to free players, ranked supporters, and staff accounts across Survival SMP and Skyblock. Last reviewed December 2026.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sticky left-aligned table of contents */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24">
          <nav className="glass-panel rounded-lg p-4" aria-label="Rule sections">
            <p className="text-xs font-medium text-[#525866] dark:text-[#9AA2B1] px-2 pb-2 border-b border-black/[0.08] dark:border-white/[0.09]">
              On this page
            </p>
            <ul className="mt-2 space-y-1">
              {RULE_SECTIONS.map((section) => (
                <li key={section.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className="w-full text-left px-2 py-2 rounded-sm text-sm text-[#373D49] dark:text-[#C5CBD6] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] hover:text-[#111318] dark:hover:text-[#F0F2F5] transition-colors duration-150"
                  >
                    <span className="font-mono text-xs text-[#525866] dark:text-[#9AA2B1] mr-2 tabular-nums">
                      {section.number}.
                    </span>
                    {section.title}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Rule clauses */}
        <div className="lg:col-span-9 space-y-8">
          {RULE_SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="glass-panel rounded-lg p-6 sm:p-8 scroll-mt-24"
            >
              <h2 className="text-xl font-semibold text-[#111318] dark:text-[#F0F2F5]">
                <span className="font-mono text-base text-[#146C43] dark:text-[#56BF8E] mr-2 tabular-nums">
                  {section.number}.
                </span>
                {section.title}
              </h2>
              <p className="mt-2 text-sm text-[#525866] dark:text-[#9AA2B1] leading-relaxed">
                {section.intro}
              </p>

              <div className="mt-6 divide-y divide-black/[0.08] dark:divide-white/[0.09]">
                {section.clauses.map((clause) => (
                  <div key={clause.heading} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="text-[15px] font-medium text-[#111318] dark:text-[#F0F2F5]">
                      {clause.heading}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#525866] dark:text-[#9AA2B1]">
                      {clause.detail}
                    </p>
                  </div>
                ))}
              </div>

              {section.id === 'penalties' && (
                <div className="mt-6 pt-6 border-t border-black/[0.08] dark:border-white/[0.09] overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-black/[0.08] dark:border-white/[0.09] text-[#525866] dark:text-[#9AA2B1]">
                        <th className="py-2.5 pr-4 font-medium">Offense</th>
                        <th className="py-2.5 px-4 font-medium">1st time</th>
                        <th className="py-2.5 px-4 font-medium">2nd time</th>
                        <th className="py-2.5 pl-4 font-medium">3rd time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.07] text-[#111318] dark:text-[#F0F2F5]">
                      {PENALTY_LADDER.map((row) => (
                        <tr key={row.offense}>
                          <td className="py-3 pr-4 font-medium">{row.offense}</td>
                          <td className="py-3 px-4 text-[#525866] dark:text-[#9AA2B1]">{row.first}</td>
                          <td className="py-3 px-4 text-[#525866] dark:text-[#9AA2B1]">{row.second}</td>
                          <td className="py-3 pl-4 text-[#525866] dark:text-[#9AA2B1]">{row.third}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          <div className="glass-panel rounded-lg p-6 text-sm text-[#525866] dark:text-[#9AA2B1]">
            <p className="font-medium text-[#111318] dark:text-[#F0F2F5]">
              Questions or appeal submissions
            </p>
            <p className="mt-1 leading-relaxed">
              Send ban appeals to <span className="font-mono text-[#111318] dark:text-[#F0F2F5]">{SERVER_INFO.appealsEmail}</span> and billing or delivery issues to <span className="font-mono text-[#111318] dark:text-[#F0F2F5]">{SERVER_INFO.supportEmail}</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
