import type {
  CosmeticItem,
  CryptoNetwork,
  CurrencyCode,
  FaqItem,
  PaymentConfig,
  PointPackage,
  RankTier,
  RuleSection,
} from '../types/app';

export const SERVER_INFO = {
  name: 'CyberMc',
  javaIp: 'play.cybermc.net',
  bedrockIp: 'bedrock.cybermc.net',
  bedrockPort: '19132',
  version: '1.21.1',
  supportedRange: '1.20.4 – 1.21.4',
  supportEmail: 'support@cybermc.net',
  appealsEmail: 'appeals@cybermc.net',
  discordHandle: 'discord.gg/cybermc',
  location: 'Frankfurt, Germany & Ashburn, Virginia',
};

export const IMAGES = {
  heroCitadel: `${import.meta.env.BASE_URL}src/assets/images/hero_cybermc_citadel_1798604036869.jpg`,
  survivalSmp: `${import.meta.env.BASE_URL}src/assets/images/world_survival_smp_1798604039859.jpg`,
  skyblockIsland: `${import.meta.env.BASE_URL}src/assets/images/world_skyblock_island_1798604038548.jpg`,
  citadelInterior: `${import.meta.env.BASE_URL}src/assets/images/world_citadel_interior_1798604040000.jpg`,
};

export const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rate: number; label: string }> = {
  USD: { symbol: '$', rate: 1, label: 'USD' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP' },
};

export const CRYPTO_INFO: Record<CryptoNetwork, { name: string; network: string; usdRate: number; decimals: number; confirmations: string }> = {
  BTC: {
    name: 'Bitcoin',
    network: 'Bitcoin Mainnet',
    usdRate: 96400,
    decimals: 6,
    confirmations: '2 confirmations (~20 min)',
  },
  ETH: {
    name: 'Ethereum',
    network: 'ERC-20 Mainnet',
    usdRate: 3420,
    decimals: 5,
    confirmations: '12 confirmations (~3 min)',
  },
  LTC: {
    name: 'Litecoin',
    network: 'Litecoin Mainnet',
    usdRate: 108,
    decimals: 4,
    confirmations: '3 confirmations (~8 min)',
  },
  USDC: {
    name: 'USD Coin',
    network: 'Base or Polygon',
    usdRate: 1,
    decimals: 2,
    confirmations: '10 confirmations (~30 sec)',
  },
};

export const DEFAULT_PAYMENT_CONFIG: PaymentConfig = {
  tebexStoreUrl: 'https://store.cybermc.net',
  tebexPublicToken: 'tbx-cybermc-live-01',
  tebexCurrency: 'USD',
  googlePayMerchantId: 'BCR2DN4T7X9CYBER',
  googlePayMerchantName: 'CyberMc Network',
  googlePayEnvironment: 'TEST',
  cryptoWallets: {
    BTC: 'bc1qcybermc8x0n2k9f6t4v7w3p5r2m8s9y4e0d1a',
    ETH: '0x71C9482A6B53e8F1029C0f3D47E6aC92B0c4F812',
    LTC: 'ltc1q9x4cybermc2p7d8v5k3w6r0n2m4s8t7e1u',
    USDC: '0x71C9482A6B53e8F1029C0f3D47E6aC92B0c4F812',
  },
};

export const RANKS: RankTier[] = [
  {
    id: 'scout',
    name: 'Scout',
    summary: 'Adds extra home slots, land claims, and basic building shortcuts without touching combat balance.',
    lifetimePrice: 12,
    monthlyPrice: 3,
    tebexPackageId: 'pkg_rank_scout',
    commandKey: 'scout',
    claimBlocks: 4000,
    sethomes: 4,
    auctionSlots: 6,
    perks: [
      '4 /sethome slots across Survival and Nether',
      '4,000 bonus land claim blocks',
      '6 active auction house listings',
      '/workbench anywhere with no cooldown',
    ],
    cosmetics: [
      'Scout slate chat prefix',
      'Access to /hat for decorative blocks',
    ],
  },
  {
    id: 'builder',
    name: 'Builder',
    summary: 'Designed for players maintaining towns, storage halls, or multi-chunk farm projects.',
    lifetimePrice: 28,
    monthlyPrice: 6,
    tebexPackageId: 'pkg_rank_builder',
    commandKey: 'builder',
    claimBlocks: 10000,
    sethomes: 8,
    auctionSlots: 12,
    perks: [
      '8 /sethome slots across all realms',
      '10,000 bonus land claim blocks',
      '12 active auction house listings',
      '/enderchest and /anvil remote access',
      '/back command after accidental deaths',
    ],
    cosmetics: [
      'Builder pine chat prefix',
      'Colored signs with standard hex codes',
      '2 custom Skyblock island warp slots',
    ],
  },
  {
    id: 'architect',
    name: 'Architect',
    summary: 'Built for community organizers, shopkeepers, and long-term survival architects.',
    lifetimePrice: 54,
    monthlyPrice: 11,
    tebexPackageId: 'pkg_rank_architect',
    commandKey: 'architect',
    claimBlocks: 24000,
    sethomes: 16,
    auctionSlots: 20,
    perks: [
      '16 /sethome slots across all realms',
      '24,000 bonus land claim blocks',
      '20 active auction house listings',
      '/smithingtable, /loom, and /stonecutter shortcuts',
      'Priority login queue during resets and events',
    ],
    cosmetics: [
      'Architect prefix and custom /nick (plain colors)',
      '150 monthly cosmetic Points stipend',
      'Access to 6 ambient particle styles',
    ],
  },
  {
    id: 'patron',
    name: 'Patron',
    summary: 'Our highest support tier. Covers hosting costs directly while keeping every item strictly non-P2W.',
    lifetimePrice: 95,
    monthlyPrice: 18,
    tebexPackageId: 'pkg_rank_patron',
    commandKey: 'patron',
    claimBlocks: 45000,
    sethomes: 25,
    auctionSlots: 30,
    perks: [
      '25 /sethome slots across all realms',
      '45,000 bonus land claim blocks',
      '30 active auction house listings',
      'All portable crafting stations unlocked',
      'Priority login queue and event early entry',
    ],
    cosmetics: [
      'Patron prefix with subtle tag switcher',
      '350 monthly cosmetic Points stipend',
      'Full access to join messages and lobby pets',
    ],
  },
];

export const POINT_PACKAGES: PointPackage[] = [
  {
    id: 'pts-250',
    name: '250 Points',
    points: 250,
    bonusPoints: 0,
    price: 5,
    tebexPackageId: 'pkg_pts_250',
    summary: 'Entry bundle for a chat tag, furniture prop set, or single cosmetic trail.',
    examples: 'Covers 1 chat tag or 2 lobby props.',
  },
  {
    id: 'pts-650',
    name: '650 Points',
    points: 600,
    bonusPoints: 50,
    price: 11,
    tebexPackageId: 'pkg_pts_650',
    summary: 'Includes 50 extra Points. Enough for a complete furniture pack plus a particle effect.',
    examples: 'Covers 1 furniture set and 1 emote pack.',
  },
  {
    id: 'pts-1400',
    name: '1,400 Points',
    points: 1250,
    bonusPoints: 150,
    price: 22,
    tebexPackageId: 'pkg_pts_1400',
    summary: 'Includes 150 extra Points for players outfitting a town hall or seasonal build.',
    examples: 'Covers 1 seasonal cloak and 2 build prop sets.',
  },
  {
    id: 'pts-3000',
    name: '3,000 Points',
    points: 2600,
    bonusPoints: 400,
    price: 42,
    tebexPackageId: 'pkg_pts_3000',
    summary: 'Includes 400 extra Points. Balances stay on your account indefinitely across resets.',
    examples: 'Covers the entire current cosmetic catalog.',
  },
];

export const COSMETIC_CATALOG: CosmeticItem[] = [
  {
    name: 'Timber & Slate Furniture Set',
    category: 'Build props',
    cost: 400,
    description: '18 non-solid display entities including drafting tables, hanging lanterns, and oak shelving.',
  },
  {
    name: 'Surveyor Chat Tag',
    category: 'Chat tag',
    cost: 150,
    description: 'Quiet bracketed tag displayed beside your username in global and local chat.',
  },
  {
    name: 'Copper Leaf Trail',
    category: 'Particle',
    cost: 280,
    description: 'Sparse falling leaf particles triggered while sprinting. Automatically disabled in combat zones.',
  },
  {
    name: 'Cartographer Cape Pattern',
    category: 'Banner & cape',
    cost: 550,
    description: 'Custom elytra and shield banner texture applied cleanly without affecting hitbox or flight speed.',
  },
  {
    name: 'Harbor Market Stall Kit',
    category: 'Build props',
    cost: 450,
    description: 'Cloth awnings, crates, and hanging sign frames sized for player-run spawn districts.',
  },
  {
    name: 'Quiet Join Line',
    category: 'Chat line',
    cost: 200,
    description: 'Choose from six concise, pre-moderated login messages shown to nearby online players.',
  },
];

export const REALMS = [
  {
    name: 'Survival SMP',
    version: '1.21.1',
    resetCycle: 'Overworld never resets; End & Nether refresh quarterly',
    image: IMAGES.survivalSmp,
    description:
      'Long-term survival built around land claims, player-run shops, and proximity voice chat. Creeper block damage is off inside claims, and PvP is opt-in outside the marked arena district.',
    details: 'Land claims · Player shops · Opt-in PvP',
  },
  {
    name: 'Skyblock',
    version: '1.21.1',
    resetCycle: 'Six-month seasons with archived world downloads',
    image: IMAGES.skyblockIsland,
    description:
      'Start on a single stone-and-oak island with balanced generator upgrades, cooperative team permissions, and an economy capped against AFK exploits. No paid spawner crates.',
    details: 'Co-op islands · Seasonal resets · Balanced market',
  },
];

export const RULE_SECTIONS: RuleSection[] = [
  {
    id: 'gameplay',
    number: '01',
    title: 'Gameplay and world integrity',
    intro: 'Rules here exist so long-term builds stay safe and everyone shares the same progression curve.',
    clauses: [
      {
        heading: 'No griefing or theft in claimed or clearly inhabited land',
        detail: 'Breaking blocks, draining containers, flooding terrain, or trapping players inside claims or unmarked bases is prohibited. Staff inspect changes via CoreProtect and roll back confirmed damage.',
      },
      {
        heading: 'Do not exploit bugs or duplication glitches',
        detail: 'Item, block, XP, or economy duplication glitches must be reported directly via Discord or email. Keeping or trading duplicated items results in inventory rollback and suspension.',
      },
      {
        heading: 'Respect server performance limits',
        detail: 'Intentional lag machines, excessive hopper clocks running continuously while unloaded, and massive entity cramming pens are removed after one warning.',
      },
      {
        heading: 'PvP requires consent outside designated arenas',
        detail: 'Killing players with lava, fall traps, crystal spam, or portal trapping outside the opt-in arena zone counts as griefing.',
      },
    ],
  },
  {
    id: 'economy',
    number: '02',
    title: 'Economy, trading, and EULA fairness',
    intro: 'Real money never buys stronger gear, higher damage, or unobtainable survival resources.',
    clauses: [
      {
        heading: 'No real-money trading (RMT) between players',
        detail: 'Selling in-game currency, claims, items, or Skyblock islands for cash, crypto, gift cards, or external services is strictly banned. You may buy a CyberMc rank or Points for another player directly through the official store.',
      },
      {
        heading: 'Honor agreed player trades',
        detail: 'Scamming in direct trades, shop chests, or auction house bait listings leads to forced reversal and a temporary trade lock.',
      },
      {
        heading: 'No deceptive pricing or impersonated stores',
        detail: 'Do not advertise fake staff sales, spoofed Tebex links, or misleading wallet addresses inside chat or books.',
      },
    ],
  },
  {
    id: 'chat',
    number: '03',
    title: 'Chat, names, and conduct',
    intro: 'Keep public channels readable and welcoming for players of all ages.',
    clauses: [
      {
        heading: 'Zero harassment, slurs, or hate speech',
        detail: 'Targeted bullying, racial or homophobic slurs, threats, and doxxing (sharing private addresses, emails, or photos) trigger an immediate ban without prior warning.',
      },
      {
        heading: 'No spam, flooding, or external server ads',
        detail: 'Avoid repeated messages, mass caps, referral links, and advertising unrelated Minecraft servers in global chat or direct messages.',
      },
      {
        heading: 'Appropriate skins, capes, and build signage',
        detail: 'Usernames, nicknames, skins, and public map art must stay suitable for a general audience.',
      },
    ],
  },
  {
    id: 'mods',
    number: '04',
    title: 'Allowed modifications and clients',
    intro: 'If a client modification reads hidden data or automates gameplay inputs, do not join with it enabled.',
    clauses: [
      {
        heading: 'Permitted performance and utility mods',
        detail: 'Sodium, Lithium, Iris, OptiFine, JourneyMap or Xaero’s Minimap (entity radar and cave mode disabled), Litematica (printer mode disabled), Inventory Tweaks, and Simple Voice Chat.',
      },
      {
        heading: 'Strictly prohibited clients and macros',
        detail: 'X-ray texture packs or shaders, Baritone/auto-mining, fly/speed/reach hacks, kill aura, autoclickers beyond normal human clicking, free-cam base scouting, and seed crackers.',
      },
    ],
  },
  {
    id: 'penalties',
    number: '05',
    title: 'Enforcement and punishment ladder',
    intro: 'Moderators document evidence before issuing bans. Repeat infractions step up automatically.',
    clauses: [
      {
        heading: 'Consistent progression',
        detail: 'Minor chat or build violations start with a logged warning, followed by a 1–3 day mute or temporary ban. Severe cheating, griefing, or doxxing bypasses earlier tiers.',
      },
      {
        heading: 'Evading punishments',
        detail: 'Joining on an alternate account to bypass an active mute or ban extends the original penalty to both accounts.',
      },
    ],
  },
  {
    id: 'appeals',
    number: '06',
    title: 'Appeals, refunds, and chargebacks',
    intro: 'Errors happen. Players always have a direct path to request a secondary review.',
    clauses: [
      {
        heading: 'Ban and mute appeals',
        detail: 'Email appeals@cybermc.net with your Minecraft username, approximate date, and what happened. A different staff member than the issuing moderator reviews every appeal within 48 hours.',
      },
      {
        heading: 'Store refunds and chargebacks',
        detail: 'If a payment fails to deliver within 15 minutes or you purchased the wrong username by mistake, contact support@cybermc.net before opening a bank or PayPal dispute. Fraudulent chargebacks suspend the associated Minecraft account until resolved.',
      },
    ],
  },
];

export const PENALTY_LADDER = [
  { offense: 'Chat spam / minor caps', first: 'Written warning', second: '2 hour mute', third: '24 hour mute' },
  { offense: 'Unintentional claim damage', first: 'Rollback + warning', second: '3 day ban', third: '14 day ban' },
  { offense: 'X-ray / illegal movement mod', first: '14 day ban + wipe', second: 'Permanent ban', third: '—' },
  { offense: 'Scamming / RMT', first: '7 day ban + reversal', second: 'Permanent ban', third: '—' },
  { offense: 'Hate speech / doxxing', first: 'Permanent ban', second: '—', third: '—' },
];

export const FUNDING_ALLOCATION = [
  { area: 'Dedicated bare-metal servers', share: '55%', detail: 'AMD Ryzen 9 nodes, NVMe storage, and DDoS filtering in Frankfurt and Ashburn.' },
  { area: 'Off-site backups & web hosting', share: '15%', detail: 'Hourly incremental snapshots retained for 30 days in separate object storage.' },
  { area: 'Plugin maintenance & security', share: '20%', detail: 'Keeping Paper/Velocity forks patched for each new Minecraft release.' },
  { area: 'Payment processing & reserves', share: '10%', detail: 'Tebex fees, domain renewals, and emergency hardware replacement reserve.' },
];

export const INFRASTRUCTURE_SPECS = [
  { item: 'Primary game nodes', spec: 'Ryzen 9 7950X · 128 GB DDR5 ECC · NVMe RAID 1' },
  { item: 'Software stack', spec: 'Velocity proxy · Paper 1.21.1 · GeyserMC for Bedrock' },
  { item: 'Regions', spec: 'Frankfurt (EU) and Ashburn, VA (NA-East)' },
  { item: 'Backups', spec: 'Hourly local snapshots · daily off-site archive' },
  { item: 'World preservation', spec: 'Downloadable archive released at the end of every Skyblock season' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-join-java',
    category: 'Joining',
    question: 'How do I join CyberMc on Java Edition?',
    answer: 'Open Minecraft Java Edition (1.20.4 through 1.21.4; 1.21.1 is recommended), go to Multiplayer, click Add Server, and enter play.cybermc.net.',
  },
  {
    id: 'faq-join-bedrock',
    category: 'Joining',
    question: 'Can Bedrock players on console, mobile, or Windows join?',
    answer: 'Yes. Use bedrock.cybermc.net with default port 19132. Bedrock players share the exact same Survival SMP and Skyblock worlds through GeyserMC.',
  },
  {
    id: 'faq-ranks-p2w',
    category: 'Ranks & Points',
    question: 'Do ranks give combat or resource advantages?',
    answer: 'No. Ranks expand convenience limits such as /sethome slots, land claims, auction house listings, and portable workstations. Every weapon, enchantment, and drop rate is identical for non-paying players.',
  },
  {
    id: 'faq-ranks-upgrade',
    category: 'Ranks & Points',
    question: 'If I upgrade from Scout to Builder later, do I pay full price?',
    answer: 'No. On lifetime ranks, Tebex automatically deducts the full value of your current tier so you only pay the difference between ranks.',
  },
  {
    id: 'faq-points-expire',
    category: 'Ranks & Points',
    question: 'Do cosmetic Points expire or reset between seasons?',
    answer: 'Points stay attached to your account permanently and carry across Skyblock season resets. Purchased cosmetics remain unlocked in your wardrobe.',
  },
  {
    id: 'faq-pay-methods',
    category: 'Payments',
    question: 'Which payment methods are supported on the checkout drawer?',
    answer: 'You can configure and check out through Tebex (cards, PayPal, local bank methods), Google Pay express checkout, or direct cryptocurrency transfer (BTC, ETH, LTC, and USDC on Base or Polygon).',
  },
  {
    id: 'faq-pay-delivery',
    category: 'Payments',
    question: 'How long does in-game delivery take?',
    answer: 'Tebex and Google Pay orders dispatch commands to your account within 1–3 minutes. Crypto orders dispatch once the network reaches its required confirmation threshold (usually 30 seconds on USDC to 20 minutes on BTC).',
  },
  {
    id: 'faq-pay-config',
    category: 'Payments',
    question: 'How does payment configuration work in this web app?',
    answer: 'Open the checkout drawer and switch to the Configure providers tab. You can enter your Tebex store URL and token, Google Pay Merchant ID, and receiving wallet addresses for BTC, ETH, LTC, and USDC. Changes persist locally in your browser.',
  },
  {
    id: 'faq-refunds',
    category: 'Payments',
    question: 'What if I typed the wrong Minecraft username at checkout?',
    answer: 'Email support@cybermc.net with your order ID and both usernames. We transfer unredeemed ranks and unused Points free of charge within 24 hours.',
  },
  {
    id: 'faq-rules-mods',
    category: 'Rules',
    question: 'Is Litematica or a minimap allowed?',
    answer: 'Litematica is allowed for schematic overlays as long as Easy Place / printer mode is off. Minimaps are allowed with entity radar and cave viewing disabled.',
  },
  {
    id: 'faq-rules-appeal',
    category: 'Rules',
    question: 'How do I appeal a mute or ban?',
    answer: 'Send your username, incident date, and context to appeals@cybermc.net. Every appeal is reviewed by a staff member who did not issue the original action.',
  },
];
