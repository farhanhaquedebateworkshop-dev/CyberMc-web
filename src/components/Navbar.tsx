import { useState } from 'react';
import { Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import type { PageRoute } from '../types/app';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  cartCount: number;
  onOpenCheckout: () => void;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'ranks', label: 'Ranks' },
  { route: 'points', label: 'Points' },
  { route: 'rules', label: 'Fair rules' },
  { route: 'about', label: 'About us' },
  { route: 'faq', label: 'FAQ' },
];

export function Navbar({
  activeRoute,
  onNavigate,
  isDark,
  onToggleTheme,
  cartCount,
  onOpenCheckout,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 glass-nav">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="text-lg font-semibold tracking-tight text-[#111318] dark:text-[#F0F2F5] whitespace-nowrap shrink-0 text-left"
        >
          CyberMc
        </button>

        {/* Zone 2: Clean single-line navigation links, no emojis, no pills */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`relative py-2 text-sm whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'font-medium text-[#111318] dark:text-[#F0F2F5]'
                    : 'text-[#525866] dark:text-[#9AA2B1] hover:text-[#111318] dark:hover:text-[#F0F2F5]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] transition-opacity duration-150 ${
                    isActive
                      ? 'bg-[#146C43] dark:bg-[#56BF8E] opacity-100'
                      : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme switcher + Checkout action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 flex items-center justify-center rounded-md border border-black/[0.09] dark:border-white/[0.11] text-[#111318] dark:text-[#F0F2F5] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors duration-150"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenCheckout}
            className="h-10 px-4 rounded-md text-sm font-medium bg-[#146C43] hover:bg-[#0F5635] text-white flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors duration-150"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>Checkout</span>
            {cartCount > 0 && (
              <span className="tabular-nums font-mono text-xs pl-1 border-l border-white/30">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-md border border-black/[0.09] dark:border-white/[0.11] text-[#111318] dark:text-[#F0F2F5] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors duration-150"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          className="md:hidden border-t border-black/[0.08] dark:border-white/[0.09] px-4 py-4 flex flex-col gap-1"
          aria-label="Mobile navigation"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`h-11 px-3 rounded-md text-left text-sm transition-colors duration-150 ${
              activeRoute === 'home'
                ? 'font-medium bg-black/[0.05] dark:bg-white/[0.08] text-[#111318] dark:text-[#F0F2F5]'
                : 'text-[#525866] dark:text-[#9AA2B1]'
            }`}
          >
            Home
          </button>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => handleLinkClick(item.route)}
              className={`h-11 px-3 rounded-md text-left text-sm transition-colors duration-150 ${
                activeRoute === item.route
                  ? 'font-medium bg-black/[0.05] dark:bg-white/[0.08] text-[#111318] dark:text-[#F0F2F5]'
                  : 'text-[#525866] dark:text-[#9AA2B1]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
