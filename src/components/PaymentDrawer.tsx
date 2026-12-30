import { useState } from 'react';
import { Check, Copy, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  CRYPTO_INFO,
  CURRENCY_RATES,
  DEFAULT_PAYMENT_CONFIG,
} from '../data/storeData';
import type {
  CartItem,
  CryptoNetwork,
  CurrencyCode,
  OrderReceipt,
  PageRoute,
  PaymentConfig,
  PaymentMethod,
  PlayerEdition,
} from '../types/app';

interface PaymentDrawerProps {
  isOpen: boolean;
  initialTab: 'checkout' | 'config';
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  paymentConfig: PaymentConfig;
  onSaveConfig: (next: PaymentConfig) => void;
  onNavigate: (route: PageRoute) => void;
}

export function PaymentDrawer({
  isOpen,
  initialTab,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  paymentConfig,
  onSaveConfig,
  onNavigate,
}: PaymentDrawerProps) {
  const [tab, setTab] = useState<'checkout' | 'config'>(initialTab);
  const [lastInitialTab, setLastInitialTab] = useState<'checkout' | 'config'>(initialTab);
  const [method, setMethod] = useState<PaymentMethod>('tebex');
  const [cryptoNetwork, setCryptoNetwork] = useState<CryptoNetwork>('USDC');
  const [playerName, setPlayerName] = useState('');
  const [edition, setEdition] = useState<PlayerEdition>('java');
  const [email, setEmail] = useState('');
  const [txHash, setTxHash] = useState('');
  const [error, setError] = useState('');
  const [copiedWallet, setCopiedWallet] = useState(false);
  const [copiedOrder, setCopiedOrder] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [draftConfig, setDraftConfig] = useState<PaymentConfig>(paymentConfig);

  // Sync tab when drawer reopens with a different initial target
  if (isOpen && initialTab !== lastInitialTab) {
    setTab(initialTab);
    setLastInitialTab(initialTab);
  }

  if (!isOpen) return null;

  const activeCurrency = paymentConfig.tebexCurrency;
  const currencyMeta = CURRENCY_RATES[activeCurrency];
  const subtotalUsd = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const displayTotal = `${currencyMeta.symbol}${(subtotalUsd * currencyMeta.rate).toFixed(2)}`;
  const cryptoMeta = CRYPTO_INFO[cryptoNetwork];
  const cryptoEstimate = (subtotalUsd / cryptoMeta.usdRate).toFixed(cryptoMeta.decimals);
  const walletAddress = paymentConfig.cryptoWallets[cryptoNetwork];
  const normalizedPlayer = playerName.trim() || 'PlayerName';
  const resolvedPlayer = edition === 'bedrock' && !normalizedPlayer.startsWith('.')
    ? `.${normalizedPlayer}`
    : normalizedPlayer;

  const handleCopyText = async (value: string, target: 'wallet' | 'order') => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Ignore clipboard restriction inside sandboxed frames
    }
    if (target === 'wallet') {
      setCopiedWallet(true);
      setTimeout(() => setCopiedWallet(false), 1800);
    } else {
      setCopiedOrder(true);
      setTimeout(() => setCopiedOrder(false), 1800);
    }
  };

  const handleCompleteCheckout = () => {
    setError('');
    if (items.length === 0) {
      setError('Add at least one rank or Points bundle before checking out.');
      return;
    }
    const cleanName = playerName.trim();
    if (!cleanName || cleanName.length < 3) {
      setError('Enter your Minecraft username (at least 3 characters).');
      return;
    }
    if (method !== 'crypto') {
      const cleanEmail = email.trim();
      if (!cleanEmail || !cleanEmail.includes('@')) {
        setError('Enter a valid receipt email address.');
        return;
      }
    }

    const orderId = `CMC-${Math.floor(100000 + Math.random() * 900000)}`;
    const commands = items.map((item) =>
      item.commandPreview.replace('{player}', resolvedPlayer)
    );

    const newReceipt: OrderReceipt = {
      orderId,
      playerName: resolvedPlayer,
      edition,
      method,
      cryptoNetwork: method === 'crypto' ? cryptoNetwork : undefined,
      txHash: method === 'crypto' ? txHash.trim() || undefined : undefined,
      email: email.trim() || 'not provided',
      currency: activeCurrency,
      totalUsd: subtotalUsd,
      items: [...items],
      createdAt: new Date().toLocaleString(),
      commands,
    };

    setReceipt(newReceipt);
    onClearCart();
  };

  const handleSaveProviderConfig = () => {
    onSaveConfig(draftConfig);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleResetDefaults = () => {
    setDraftConfig(DEFAULT_PAYMENT_CONFIG);
    onSaveConfig(DEFAULT_PAYMENT_CONFIG);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleGoToStore = (route: PageRoute) => {
    onNavigate(route);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout and payment configuration"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close checkout drawer"
        className="absolute inset-0 bg-[#0D0F12]/45 backdrop-blur-[2px]"
      />

      {/* Drawer panel */}
      <div className="relative z-10 w-full max-w-[480px] h-full glass-drawer flex flex-col text-[#111318] dark:text-[#F0F2F5]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-black/[0.08] dark:border-white/[0.09] flex items-center justify-between gap-4 shrink-0">
          <h2 className="text-base font-semibold">
            {tab === 'checkout' ? 'Checkout' : 'Payment configuration'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="w-9 h-9 rounded-md flex items-center justify-center border border-black/[0.09] dark:border-white/[0.11] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors duration-150"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode switch */}
        <div className="px-6 pt-4 pb-3 border-b border-black/[0.08] dark:border-white/[0.09] shrink-0">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-md border border-black/[0.09] dark:border-white/[0.11] bg-black/[0.03] dark:bg-white/[0.04]">
            <button
              type="button"
              onClick={() => {
                setTab('checkout');
                setReceipt(null);
              }}
              className={`h-8 rounded-sm text-xs font-medium transition-colors duration-150 ${
                tab === 'checkout'
                  ? 'bg-white dark:bg-[#1E232C] text-[#111318] dark:text-[#F0F2F5] border border-black/[0.07] dark:border-white/[0.09]'
                  : 'text-[#525866] dark:text-[#9AA2B1]'
              }`}
            >
              Checkout ({items.reduce((s, i) => s + i.quantity, 0)})
            </button>
            <button
              type="button"
              onClick={() => {
                setDraftConfig(paymentConfig);
                setTab('config');
              }}
              className={`h-8 rounded-sm text-xs font-medium transition-colors duration-150 ${
                tab === 'config'
                  ? 'bg-white dark:bg-[#1E232C] text-[#111318] dark:text-[#F0F2F5] border border-black/[0.07] dark:border-white/[0.09]'
                  : 'text-[#525866] dark:text-[#9AA2B1]'
              }`}
            >
              Configure providers
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {tab === 'config' ? (
            <div className="space-y-6">
              <p className="text-xs leading-relaxed text-[#525866] dark:text-[#9AA2B1]">
                Configure merchant details and receiving addresses for Tebex, Google Pay, and Crypto. Settings are saved locally in this browser for storefront previewing.
              </p>

              {/* Tebex config */}
              <div className="space-y-3 pb-6 border-b border-black/[0.08] dark:border-white/[0.09]">
                <h3 className="text-sm font-semibold">Tebex</h3>
                <label className="block space-y-1">
                  <span className="text-xs text-[#525866] dark:text-[#9AA2B1]">Store URL</span>
                  <input
                    type="text"
                    value={draftConfig.tebexStoreUrl}
                    onChange={(e) =>
                      setDraftConfig((prev) => ({ ...prev, tebexStoreUrl: e.target.value }))
                    }
                    className="w-full h-9 px-3 rounded-md border border-black/[0.12] dark:border-white/[0.14] bg-white/80 dark:bg-[#11151B] text-sm font-mono"
                  />
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-xs text-[#525866] dark:text-[#9AA2B1]">Public token</span>
                    <input
                      type="text"
                      value={draftConfig.tebexPublicToken}
                      onChange={(e) =>
                        setDraftConfig((prev) => ({ ...prev, tebexPublicToken: e.target.value }))
                      }
                      className="w-full h-9 px-3 rounded-md border border-black/[0.12] dark:border-white/[0.14] bg-white/80 dark:bg-[#11151B] text-xs font-mono"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs text-[#525866] dark:text-[#9AA2B1]">Currency</span>
                    <select
                      value={draftConfig.tebexCurrency}
                      onChange={(e) =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          tebexCurrency: e.target.value as CurrencyCode,
                        }))
                      }
                      className="w-full h-9 px-3 rounded-md border border-black/[0.12] dark:border-white/[0.14] bg-white/80 dark:bg-[#11151B] text-sm"
                    >
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                    </select>
                  </label>
                </div>
              </div>

              {/* Google Pay config */}
              <div className="space-y-3 pb-6 border-b border-black/[0.08] dark:border-white/[0.09]">
                <h3 className="text-sm font-semibold">Google Pay</h3>
                <label className="block space-y-1">
                  <span className="text-xs text-[#525866] dark:text-[#9AA2B1]">Merchant ID</span>
                  <input
                    type="text"
                    value={draftConfig.googlePayMerchantId}
                    onChange={(e) =>
                      setDraftConfig((prev) => ({ ...prev, googlePayMerchantId: e.target.value }))
                    }
                    className="w-full h-9 px-3 rounded-md border border-black/[0.12] dark:border-white/[0.14] bg-white/80 dark:bg-[#11151B] text-xs font-mono"
                  />
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-xs text-[#525866] dark:text-[#9AA2B1]">Merchant name</span>
                    <input
                      type="text"
                      value={draftConfig.googlePayMerchantName}
                      onChange={(e) =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          googlePayMerchantName: e.target.value,
                        }))
                      }
                      className="w-full h-9 px-3 rounded-md border border-black/[0.12] dark:border-white/[0.14] bg-white/80 dark:bg-[#11151B] text-sm"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs text-[#525866] dark:text-[#9AA2B1]">Environment</span>
                    <select
                      value={draftConfig.googlePayEnvironment}
                      onChange={(e) =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          googlePayEnvironment: e.target.value as 'TEST' | 'PRODUCTION',
                        }))
                      }
                      className="w-full h-9 px-3 rounded-md border border-black/[0.12] dark:border-white/[0.14] bg-white/80 dark:bg-[#11151B] text-sm"
                    >
                      <option value="TEST">TEST</option>
                      <option value="PRODUCTION">PRODUCTION</option>
                    </select>
                  </label>
                </div>
              </div>

              {/* Crypto wallets */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold">Crypto receiving wallets</h3>
                {(['BTC', 'ETH', 'LTC', 'USDC'] as CryptoNetwork[]).map((net) => (
                  <label key={net} className="block space-y-1">
                    <span className="text-xs text-[#525866] dark:text-[#9AA2B1]">
                      {net} ({CRYPTO_INFO[net].network})
                    </span>
                    <input
                      type="text"
                      value={draftConfig.cryptoWallets[net]}
                      onChange={(e) =>
                        setDraftConfig((prev) => ({
                          ...prev,
                          cryptoWallets: {
                            ...prev.cryptoWallets,
                            [net]: e.target.value,
                          },
                        }))
                      }
                      className="w-full h-9 px-3 rounded-md border border-black/[0.12] dark:border-white/[0.14] bg-white/80 dark:bg-[#11151B] text-xs font-mono"
                    />
                  </label>
                ))}
              </div>

              {savedNotice && (
                <p className="text-xs font-medium text-[#146C43] dark:text-[#56BF8E]">
                  Provider configuration saved.
                </p>
              )}

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleSaveProviderConfig}
                  className="flex-1 h-10 rounded-md bg-[#146C43] hover:bg-[#0F5635] text-white text-sm font-medium transition-colors duration-150"
                >
                  Save configuration
                </button>
                <button
                  type="button"
                  onClick={handleResetDefaults}
                  className="h-10 px-4 rounded-md border border-black/[0.12] dark:border-white/[0.14] text-sm text-[#525866] dark:text-[#9AA2B1] hover:text-[#111318] dark:hover:text-[#F0F2F5] transition-colors duration-150"
                >
                  Reset
                </button>
              </div>
            </div>
          ) : receipt ? (
            <div className="space-y-5">
              <div className="p-4 rounded-lg border border-black/[0.10] dark:border-white/[0.12] bg-black/[0.02] dark:bg-white/[0.03] space-y-2">
                <p className="text-xs text-[#146C43] dark:text-[#56BF8E] font-medium">
                  Checkout preview recorded
                </p>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-lg font-semibold font-mono tabular-nums">{receipt.orderId}</p>
                  <button
                    type="button"
                    onClick={() => handleCopyText(receipt.orderId, 'order')}
                    className="text-xs inline-flex items-center gap-1 text-[#525866] dark:text-[#9AA2B1] hover:text-[#111318] dark:hover:text-[#F0F2F5]"
                  >
                    {copiedOrder ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedOrder ? 'Copied' : 'Copy ID'}
                  </button>
                </div>
                <p className="text-xs text-[#525866] dark:text-[#9AA2B1]">
                  No real charge was processed. Wire your live Tebex, Google Pay, or blockchain webhook to settle orders in production.
                </p>
              </div>

              <dl className="divide-y divide-black/[0.08] dark:divide-white/[0.09] text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#525866] dark:text-[#9AA2B1]">Account</dt>
                  <dd className="font-mono">{receipt.playerName}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#525866] dark:text-[#9AA2B1]">Provider</dt>
                  <dd className="capitalize">
                    {receipt.method === 'googlepay'
                      ? 'Google Pay'
                      : receipt.method === 'crypto'
                      ? `Crypto (${receipt.cryptoNetwork})`
                      : 'Tebex'}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#525866] dark:text-[#9AA2B1]">Total</dt>
                  <dd className="font-mono tabular-nums">
                    {CURRENCY_RATES[receipt.currency].symbol}
                    {(receipt.totalUsd * CURRENCY_RATES[receipt.currency].rate).toFixed(2)} {receipt.currency}
                  </dd>
                </div>
                {receipt.txHash && (
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#525866] dark:text-[#9AA2B1]">Transaction hash</dt>
                    <dd className="font-mono text-xs truncate max-w-[200px]">{receipt.txHash}</dd>
                  </div>
                )}
              </dl>

              <div className="space-y-2">
                <p className="text-xs font-medium text-[#525866] dark:text-[#9AA2B1]">
                  Commands queued upon settlement
                </p>
                <div className="p-3 rounded-md bg-black/[0.04] dark:bg-white/[0.05] font-mono text-xs space-y-1">
                  {receipt.commands.map((cmd, idx) => (
                    <div key={`${cmd}-${idx}`}>{cmd}</div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setReceipt(null);
                  onClose();
                }}
                className="w-full h-10 rounded-md bg-[#111318] dark:bg-[#F0F2F5] text-white dark:text-[#0D0F12] text-sm font-medium"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              {/* Cart items */}
              {items.length === 0 ? (
                <div className="p-5 rounded-lg border border-black/[0.09] dark:border-white/[0.11] space-y-3">
                  <p className="text-sm font-medium">Your checkout bag is empty.</p>
                  <p className="text-xs text-[#525866] dark:text-[#9AA2B1] leading-relaxed">
                    Add a rank or cosmetic Points bundle to test checkout with Tebex, Google Pay, or Crypto.
                  </p>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleGoToStore('ranks')}
                      className="h-9 px-3 rounded-md bg-[#146C43] hover:bg-[#0F5635] text-white text-xs font-medium"
                    >
                      Browse ranks
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGoToStore('points')}
                      className="h-9 px-3 rounded-md border border-black/[0.12] dark:border-white/[0.14] text-xs font-medium"
                    >
                      Browse Points
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-medium text-[#525866] dark:text-[#9AA2B1]">
                      Selected items
                    </h3>
                    <span className="text-xs font-mono tabular-nums text-[#525866] dark:text-[#9AA2B1]">
                      {activeCurrency}
                    </span>
                  </div>
                  <div className="divide-y divide-black/[0.08] dark:divide-white/[0.09] border-t border-b border-black/[0.08] dark:border-white/[0.09]">
                    {items.map((item) => (
                      <div key={item.key} className="py-3 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{item.name}</p>
                          <p className="text-xs text-[#525866] dark:text-[#9AA2B1] font-mono tabular-nums">
                            {currencyMeta.symbol}
                            {(item.unitPrice * currencyMeta.rate).toFixed(2)}
                            {item.billing ? ` · ${item.billing}` : ''}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-7 h-7 rounded-sm border border-black/[0.10] dark:border-white/[0.12] flex items-center justify-center hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-mono tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-7 h-7 rounded-sm border border-black/[0.10] dark:border-white/[0.12] flex items-center justify-center hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="w-7 h-7 rounded-sm flex items-center justify-center text-[#525866] dark:text-[#9AA2B1] hover:text-red-600 dark:hover:text-red-400"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Player account details */}
              <div className="space-y-3">
                <h3 className="text-xs font-medium text-[#525866] dark:text-[#9AA2B1]">
                  Minecraft account
                </h3>
                <div className="grid grid-cols-12 gap-2">
                  <input
                    type="text"
                    placeholder="Username (e.g. Alex)"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    className="col-span-8 h-10 px-3 rounded-md border border-black/[0.12] dark:border-white/[0.14] bg-white/80 dark:bg-[#11151B] text-sm"
                  />
                  <select
                    value={edition}
                    onChange={(e) => setEdition(e.target.value as PlayerEdition)}
                    aria-label="Minecraft edition"
                    className="col-span-4 h-10 px-2 rounded-md border border-black/[0.12] dark:border-white/[0.14] bg-white/80 dark:bg-[#11151B] text-sm"
                  >
                    <option value="java">Java</option>
                    <option value="bedrock">Bedrock</option>
                  </select>
                </div>
                <input
                  type="email"
                  placeholder="Receipt email (required for Tebex & Google Pay)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border border-black/[0.12] dark:border-white/[0.14] bg-white/80 dark:bg-[#11151B] text-sm"
                />
              </div>

              {/* Payment method selector */}
              <div className="space-y-3">
                <h3 className="text-xs font-medium text-[#525866] dark:text-[#9AA2B1]">
                  Payment method
                </h3>
                <div className="grid grid-cols-3 gap-1 p-1 rounded-md border border-black/[0.09] dark:border-white/[0.11] bg-black/[0.03] dark:bg-white/[0.04]">
                  {(
                    [
                      ['tebex', 'Tebex'],
                      ['googlepay', 'Google Pay'],
                      ['crypto', 'Crypto'],
                    ] as [PaymentMethod, string][]
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => {
                        setMethod(value);
                        setError('');
                      }}
                      className={`h-9 rounded-sm text-xs font-medium transition-colors duration-150 ${
                        method === value
                          ? 'bg-[#111318] text-white dark:bg-[#F0F2F5] dark:text-[#0D0F12]'
                          : 'text-[#525866] dark:text-[#9AA2B1] hover:text-[#111318] dark:hover:text-[#F0F2F5]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {/* Method-specific configuration summary */}
                {method === 'tebex' && (
                  <div className="p-4 rounded-md border border-black/[0.09] dark:border-white/[0.11] space-y-2 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#525866] dark:text-[#9AA2B1]">Store endpoint</span>
                      <span className="font-mono truncate max-w-[220px]">{paymentConfig.tebexStoreUrl}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#525866] dark:text-[#9AA2B1]">Public token</span>
                      <span className="font-mono">{paymentConfig.tebexPublicToken}</span>
                    </div>
                    <div className="pt-2 border-t border-black/[0.07] dark:border-white/[0.08] text-[#525866] dark:text-[#9AA2B1]">
                      Accepts cards, PayPal, and local bank methods. Commands dispatch automatically after webhook confirmation.
                    </div>
                  </div>
                )}

                {method === 'googlepay' && (
                  <div className="p-4 rounded-md border border-black/[0.09] dark:border-white/[0.11] space-y-2 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#525866] dark:text-[#9AA2B1]">Merchant</span>
                      <span>{paymentConfig.googlePayMerchantName}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#525866] dark:text-[#9AA2B1]">Merchant ID</span>
                      <span className="font-mono">{paymentConfig.googlePayMerchantId}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#525866] dark:text-[#9AA2B1]">Environment</span>
                      <span className="font-mono">{paymentConfig.googlePayEnvironment}</span>
                    </div>
                    <div className="pt-2 border-t border-black/[0.07] dark:border-white/[0.08] text-[#525866] dark:text-[#9AA2B1]">
                      Supported networks: Visa, Mastercard, and American Express via tokenized wallet sheet.
                    </div>
                  </div>
                )}

                {method === 'crypto' && (
                  <div className="p-4 rounded-md border border-black/[0.09] dark:border-white/[0.11] space-y-3 text-xs">
                    <div className="grid grid-cols-4 gap-1">
                      {(['USDC', 'BTC', 'ETH', 'LTC'] as CryptoNetwork[]).map((net) => (
                        <button
                          key={net}
                          type="button"
                          onClick={() => setCryptoNetwork(net)}
                          className={`h-8 rounded-sm border text-xs font-mono transition-colors duration-150 ${
                            cryptoNetwork === net
                              ? 'border-[#146C43] dark:border-[#56BF8E] bg-[#146C43]/10 dark:bg-[#56BF8E]/15 text-[#111318] dark:text-[#F0F2F5] font-medium'
                              : 'border-black/[0.10] dark:border-white/[0.12] text-[#525866] dark:text-[#9AA2B1]'
                          }`}
                        >
                          {net}
                        </button>
                      ))}
                    </div>

                    <div className="flex justify-between gap-2">
                      <span className="text-[#525866] dark:text-[#9AA2B1]">Estimated amount</span>
                      <span className="font-mono tabular-nums font-medium">
                        {subtotalUsd > 0 ? `${cryptoEstimate} ${cryptoNetwork}` : `0 ${cryptoNetwork}`}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[#525866] dark:text-[#9AA2B1]">
                        Receiving address ({cryptoMeta.network})
                      </span>
                      <div className="flex items-center gap-2">
                        <code className="flex-1 px-2.5 py-2 rounded-sm bg-black/[0.04] dark:bg-white/[0.06] font-mono text-[11px] truncate">
                          {walletAddress}
                        </code>
                        <button
                          type="button"
                          onClick={() => handleCopyText(walletAddress, 'wallet')}
                          aria-label="Copy wallet address"
                          className="h-8 px-2.5 rounded-sm border border-black/[0.12] dark:border-white/[0.14] inline-flex items-center gap-1 hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                        >
                          {copiedWallet ? <Check className="w-3.5 h-3.5 text-[#146C43] dark:text-[#56BF8E]" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedWallet ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    </div>

                    <label className="block space-y-1">
                      <span className="text-[#525866] dark:text-[#9AA2B1]">
                        Transaction hash (optional for preview)
                      </span>
                      <input
                        type="text"
                        placeholder="0x... or txid"
                        value={txHash}
                        onChange={(e) => setTxHash(e.target.value)}
                        className="w-full h-9 px-3 rounded-sm border border-black/[0.12] dark:border-white/[0.14] bg-white/80 dark:bg-[#11151B] font-mono text-xs"
                      />
                    </label>
                    <p className="text-[#525866] dark:text-[#9AA2B1]">
                      Settlement time: {cryptoMeta.confirmations}
                    </p>
                  </div>
                )}
              </div>

              {error && (
                <p className="text-xs font-medium text-red-700 dark:text-red-400" role="alert">
                  {error}
                </p>
              )}
            </>
          )}
        </div>

        {/* Sticky footer total & CTA on checkout tab */}
        {tab === 'checkout' && !receipt && (
          <div className="px-6 py-4 border-t border-black/[0.08] dark:border-white/[0.09] space-y-3 shrink-0">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-[#525866] dark:text-[#9AA2B1]">Total</span>
              <span className="text-lg font-semibold font-mono tabular-nums">
                {displayTotal}{' '}
                <span className="text-xs font-normal text-[#525866] dark:text-[#9AA2B1]">
                  {activeCurrency}
                </span>
              </span>
            </div>
            <button
              type="button"
              onClick={handleCompleteCheckout}
              className={`w-full h-11 rounded-md text-sm font-medium transition-colors duration-150 ${
                method === 'googlepay'
                  ? 'bg-[#111318] hover:bg-[#232730] text-white dark:bg-[#F0F2F5] dark:hover:bg-[#DDE1E8] dark:text-[#0D0F12]'
                  : 'bg-[#146C43] hover:bg-[#0F5635] text-white'
              }`}
            >
              {method === 'tebex'
                ? 'Continue with Tebex'
                : method === 'googlepay'
                ? 'Pay with Google Pay'
                : `Confirm ${cryptoNetwork} transfer`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
