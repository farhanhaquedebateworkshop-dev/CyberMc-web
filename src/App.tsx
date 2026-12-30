import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PaymentDrawer } from './components/PaymentDrawer';
import { DEFAULT_PAYMENT_CONFIG } from './data/storeData';
import { AboutPage } from './pages/AboutPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { PointsPage } from './pages/PointsPage';
import { RanksPage } from './pages/RanksPage';
import { RulesPage } from './pages/RulesPage';
import type {
  BillingCycle,
  CartItem,
  PageRoute,
  PaymentConfig,
  PointPackage,
  RankTier,
} from './types/app';

const VALID_ROUTES: PageRoute[] = ['home', 'ranks', 'points', 'rules', 'about', 'faq'];

function getRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase() as PageRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

function loadPaymentConfig(): PaymentConfig {
  try {
    const raw = localStorage.getItem('cybermc-payment-config');
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PaymentConfig>;
      return {
        ...DEFAULT_PAYMENT_CONFIG,
        ...parsed,
        cryptoWallets: {
          ...DEFAULT_PAYMENT_CONFIG.cryptoWallets,
          ...(parsed.cryptoWallets ?? {}),
        },
      };
    }
  } catch {
    // Fall back to defaults
  }
  return DEFAULT_PAYMENT_CONFIG;
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => getRouteFromHash());
  const [isDark, setIsDark] = useState<boolean>(() =>
    document.documentElement.classList.contains('dark')
  );
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'checkout' | 'config'>('checkout');
  const [paymentConfig, setPaymentConfig] = useState<PaymentConfig>(() => loadPaymentConfig());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      try {
        localStorage.setItem('cybermc-theme', 'dark');
      } catch {}
    } else {
      document.documentElement.classList.remove('dark');
      try {
        localStorage.setItem('cybermc-theme', 'light');
      } catch {}
    }
  }, [isDark]);

  const navigate = (next: PageRoute) => {
    setRoute(next);
    window.location.hash = next === 'home' ? '' : `/${next}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveConfig = (next: PaymentConfig) => {
    setPaymentConfig(next);
    try {
      localStorage.setItem('cybermc-payment-config', JSON.stringify(next));
    } catch {}
  };

  const handleAddRank = (rank: RankTier, billing: BillingCycle) => {
    const key = `rank-${rank.id}-${billing}`;
    const price = billing === 'lifetime' ? rank.lifetimePrice : rank.monthlyPrice;
    const commandPreview =
      billing === 'lifetime'
        ? `lp user {player} parent set ${rank.commandKey}`
        : `lp user {player} parent addtemp ${rank.commandKey} 30d`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: rank.id,
          name: `${rank.name} Rank`,
          type: 'rank',
          billing,
          unitPrice: price,
          quantity: 1,
          tebexPackageId: rank.tebexPackageId,
          commandPreview,
        },
      ];
    });
    setDrawerTab('checkout');
    setDrawerOpen(true);
  };

  const handleAddPoints = (pkg: PointPackage) => {
    const key = `points-${pkg.id}`;
    const totalPoints = pkg.points + pkg.bonusPoints;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: pkg.id,
          name: pkg.name,
          type: 'points',
          unitPrice: pkg.price,
          quantity: 1,
          tebexPackageId: pkg.tebexPackageId,
          commandPreview: `points give {player} ${totalPoints}`,
        },
      ];
    });
    setDrawerTab('checkout');
    setDrawerOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const openCheckout = () => {
    setDrawerTab('checkout');
    setDrawerOpen(true);
  };

  const openPaymentConfig = () => {
    setDrawerTab('config');
    setDrawerOpen(true);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activeRoute={route}
        onNavigate={navigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        cartCount={cartCount}
        onOpenCheckout={openCheckout}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage onNavigate={navigate} onOpenPaymentConfig={openPaymentConfig} />
        )}
        {route === 'ranks' && (
          <RanksPage
            currency={paymentConfig.tebexCurrency}
            onAddRank={handleAddRank}
            onOpenPaymentConfig={openPaymentConfig}
          />
        )}
        {route === 'points' && (
          <PointsPage
            currency={paymentConfig.tebexCurrency}
            onAddPoints={handleAddPoints}
            onOpenPaymentConfig={openPaymentConfig}
          />
        )}
        {route === 'rules' && <RulesPage />}
        {route === 'about' && <AboutPage onNavigate={navigate} />}
        {route === 'faq' && <FaqPage />}
      </main>

      <Footer onNavigate={navigate} onOpenPaymentConfig={openPaymentConfig} />

      <PaymentDrawer
        isOpen={drawerOpen}
        initialTab={drawerTab}
        onClose={() => setDrawerOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        paymentConfig={paymentConfig}
        onSaveConfig={handleSaveConfig}
        onNavigate={navigate}
      />
    </div>
  );
}
