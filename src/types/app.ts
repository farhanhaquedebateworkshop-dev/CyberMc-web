export type PageRoute = 'home' | 'ranks' | 'points' | 'rules' | 'about' | 'faq';

export type PaymentMethod = 'tebex' | 'googlepay' | 'crypto';

export type BillingCycle = 'lifetime' | 'monthly';

export type CryptoNetwork = 'BTC' | 'ETH' | 'LTC' | 'USDC';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP';

export type PlayerEdition = 'java' | 'bedrock';

export interface RankTier {
  id: string;
  name: string;
  summary: string;
  lifetimePrice: number;
  monthlyPrice: number;
  tebexPackageId: string;
  commandKey: string;
  claimBlocks: number;
  sethomes: number;
  auctionSlots: number;
  perks: string[];
  cosmetics: string[];
}

export interface PointPackage {
  id: string;
  name: string;
  points: number;
  bonusPoints: number;
  price: number;
  tebexPackageId: string;
  summary: string;
  examples: string;
}

export interface CosmeticItem {
  name: string;
  category: string;
  cost: number;
  description: string;
}

export interface CartItem {
  key: string;
  id: string;
  name: string;
  type: 'rank' | 'points';
  billing?: BillingCycle;
  unitPrice: number;
  quantity: number;
  tebexPackageId: string;
  commandPreview: string;
}

export interface PaymentConfig {
  tebexStoreUrl: string;
  tebexPublicToken: string;
  tebexCurrency: CurrencyCode;
  googlePayMerchantId: string;
  googlePayMerchantName: string;
  googlePayEnvironment: 'TEST' | 'PRODUCTION';
  cryptoWallets: Record<CryptoNetwork, string>;
}

export interface OrderReceipt {
  orderId: string;
  playerName: string;
  edition: PlayerEdition;
  method: PaymentMethod;
  cryptoNetwork?: CryptoNetwork;
  txHash?: string;
  email: string;
  currency: CurrencyCode;
  totalUsd: number;
  items: CartItem[];
  createdAt: string;
  commands: string[];
}

export interface RuleSection {
  id: string;
  number: string;
  title: string;
  intro: string;
  clauses: {
    heading: string;
    detail: string;
  }[];
}

export interface FaqItem {
  id: string;
  category: 'Joining' | 'Ranks & Points' | 'Payments' | 'Rules';
  question: string;
  answer: string;
}
