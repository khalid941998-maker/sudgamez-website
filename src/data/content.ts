export interface GameInfo {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  status: 'Available Now' | 'In Development' | 'Concept Phase';
  iconUrl: string;
  heroBannerUrl: string;
  description: string;
  longDescription: string;
  version: string;
  packageSize: string;
  targetAndroid: string;
  releaseYear: string;
  features: {
    title: string;
    description: string;
    badge: string;
  }[];
  screenshots: {
    url: string;
    caption: string;
    category: string;
  }[];
}

export interface UpcomingGame {
  id: string;
  title: string;
  arabicTitle?: string;
  genre: string;
  stage: 'Pre-Production' | 'Prototyping' | 'In Concept';
  targetPlatform: string;
  synopsis: string;
  highlights: string[];
}

export interface SponsorshipOpportunity {
  id: string;
  title: string;
  placement: string;
  description: string;
  benefits: string[];
}

export const BILLI_GAME: GameInfo = {
  id: 'billi-marble-duel',
  title: 'BILLI',
  subtitle: 'Sudanese Marble Duel',
  tagline: 'The Timeless Street Marble Duel, Reborn for Android',
  status: 'Available Now',
  iconUrl: '/src/assets/images/billi_game_icon_1797325176668.jpg',
  heroBannerUrl: '/src/assets/images/billi_hero_banner_1797325177388.jpg',
  description:
    'BILLI transforms Sudan’s legendary street marble game into a fast-paced, physics-driven mobile duel. Aim your striker marble, calculate angles across smooth earthen rings, and knock your opponent’s marbles out of play.',
  longDescription:
    'Across neighborhoods and sandy courtyards from Khartoum to Port Sudan, "Billi" has been the ultimate test of precision, finger flicking agility, and street pride. SUDGAMEZ brings this beloved tradition to digital life with authentic physics, handcrafted collectible glass marbles, and tactile haptic feedback.',
  version: 'v1.0.4',
  packageSize: '24.8 MB',
  targetAndroid: 'Android 6.0 (Marshmallow) or higher',
  releaseYear: '2025 - 2026',
  features: [
    {
      title: 'Authentic Earthen Arenas (Mormor)',
      description: 'Battle inside traditional circular sand rings etched with ancient motifs and curved boundary ridges.',
      badge: 'Cultural Design',
    },
    {
      title: 'True-to-Life Marble Physics',
      description: 'Calculated restitution, spin, and sand-friction dynamics for satisfying, high-velocity collisions.',
      badge: 'Custom Physics',
    },
    {
      title: 'Artisanal Collectible Marbles',
      description: 'Unlock dozens of distinct glass marbles with swirls of amber, lapis lazuli, carnelian, and desert gold.',
      badge: 'Collectibles',
    },
    {
      title: '1v1 Local & Bluetooth Duel',
      description: 'Pass-and-play on a single smartphone or connect with friends without burning your mobile internet.',
      badge: 'Multiplayer',
    },
    {
      title: 'Ultra-Lightweight Performance',
      description: 'Under 25MB total install. Designed to run smoothly at 60 FPS on both entry-level and high-end Android phones.',
      badge: 'Optimized',
    },
    {
      title: 'Zero Forced Intrusive Ads',
      description: 'Enjoy pure, skill-based competition without popups interrupting your tactical flow.',
      badge: 'Player First',
    },
  ],
  screenshots: [
    {
      url: '/src/assets/images/billi_screenshot_duel_1797325178924.jpg',
      caption: '1v1 Duel Arena with Aim Trajectory & Striker Power Meter',
      category: 'In-Game Duel',
    },
    {
      url: '/src/assets/images/billi_screenshot_collection_1797325180950.jpg',
      caption: 'Artisan Glass Marbles Collection on Carved Presentation Tray',
      category: 'Customization',
    },
    {
      url: '/src/assets/images/billi_hero_banner_1797325177388.jpg',
      caption: 'High-Stakes Marble Clash in the Desert Courtyard Arena',
      category: 'Key Art & Atmosphere',
    },
  ],
};

export const UPCOMING_GAMES: UpcomingGame[] = [
  {
    id: 'tukul-quest',
    title: 'Tukul Quest',
    arabicTitle: 'مغامرة التُكُل',
    genre: '2D Narrative Puzzle & Exploration',
    stage: 'Prototyping',
    targetPlatform: 'Android Phone & Tablet',
    synopsis:
      'A whimsical 2D hand-drawn adventure following a young apprentice navigating historic Sudanese river settlements, solving ancient water-wheel mechanics and folklore riddles.',
    highlights: ['Traditional acoustic Sudanese instruments', 'Hand-crafted 2D visual style', 'Offline single-player campaign'],
  },
  {
    id: 'nile-speed-drift',
    title: 'Nile Speed Drift',
    arabicTitle: 'سباق النيل السريع',
    genre: 'Arcade Water Racing',
    stage: 'In Concept',
    targetPlatform: 'Android',
    synopsis:
      'High-velocity arcade motorboat racing at the meeting point of the Blue and White Niles. Dodge river rapids, outmaneuver rivals, and customize local racing boats.',
    highlights: ['Fast-paced 3-minute heats', 'Dynamic water wake physics', 'Low-bandwidth multiplayer ghost racing'],
  },
  {
    id: 'hafir-desert-survival',
    title: 'Hafir: Desert Routes',
    arabicTitle: 'حفير: مسارات الصحراء',
    genre: 'Tactical Resource Strategy',
    stage: 'Pre-Production',
    targetPlatform: 'Android',
    synopsis:
      'A thoughtful tactical strategy game centered on water preservation, managing caravan stops between oases, and braving desert dust storms across northern Sudan.',
    highlights: ['Permadeath caravan management', 'Authentic geography and trade routes', 'Minimalist, battery-saving UI'],
  },
];

export const SPONSORSHIP_OPPORTUNITIES: SponsorshipOpportunity[] = [
  {
    id: 'in-game-arenas',
    title: 'Branded Arenas & Tournament Rights',
    placement: 'In-Game 3D Stadium Walls & Duel Rings',
    description:
      'Place your brand directly within our tournament arenas. Players competing in weekly high-stakes cups will see your identity integrated into authentic arena sideboards.',
    benefits: ['High visual prominence without disrupting immersion', 'Naming rights for regional weekly tournaments', 'Custom color-themed arena surfaces'],
  },
  {
    id: 'custom-marbles',
    title: 'Co-Branded Special Marbles',
    placement: 'In-Game Collectible Marble Inventory',
    description:
      'Collaborate on a limited-edition branded glass marble with custom visual trails, glowing core graphics, and exclusive unlock codes distributed through your retail channels.',
    benefits: ['Tangible brand engagement as players duel and win', 'Drive real-world activations via in-game redeemable codes', 'Long-term vanity collection item'],
  },
  {
    id: 'website-partner',
    title: 'Studio Web & Community Sponsorship',
    placement: 'Official Studio Portal & Community Channels',
    description:
      'Feature your organization as an official technology, telecom, or cultural partner supporting independent video game development originating from Sudan.',
    benefits: ['Prominent logo banner on SUDGAMEZ website', 'Shoutouts across official Telegram, WhatsApp, and Facebook releases', 'Direct link to partner landing page'],
  },
  {
    id: 'reward-video',
    title: 'Opt-in Rewarded Video Placements',
    placement: 'Match Completion & Daily Free Marble Chest',
    description:
      'Non-intrusive, 100% voluntary rewarded videos that reward players with in-game cosmetic sand patterns and marble polish.',
    benefits: ['High completion rates (>92%)', '100% brand-safe interactive environment', 'Precise regional Sudanese & diaspora audience reach'],
  },
];

export const STUDIO_DETAILS = {
  name: 'SUDGAMEZ',
  tagline: 'Independent Game Development',
  country: 'Sudan',
  studioImage: '/src/assets/images/sudgamez_studio_art_1797325180061.jpg',
  email: 'sudgamez@gmail.com',
  mission:
    'SUDGAMEZ is an independent game development studio rooted in Sudan, committed to creating original mobile games inspired by local heritage, folk games, and untold stories. We build high-performance, lightweight games tailored for mobile gamers across Sudan, the wider region, and the global African gaming community.',
  vision:
    'To build an enduring independent gaming brand that proves world-class, culturally rich, and technically refined mobile games can be conceived, engineered, and shipped right from Sudan.',
  socialLinks: [
    {
      name: 'Facebook',
      platform: 'facebook',
      urlPlaceholder: '[Facebook link placeholder: facebook.com/sudgamez - official page coming soon]',
      handle: '@sudgamez',
      status: 'Official link coming soon',
    },
    {
      name: 'WhatsApp',
      platform: 'whatsapp',
      urlPlaceholder: '[WhatsApp channel placeholder: chat.whatsapp.com/sudgamez - community channel coming soon]',
      handle: 'SUDGAMEZ Community',
      status: 'Community channel coming soon',
    },
    {
      name: 'Telegram',
      platform: 'telegram',
      urlPlaceholder: '[Telegram channel placeholder: t.me/sudgamez - updates channel coming soon]',
      handle: '@sudgamez_official',
      status: 'Broadcast channel coming soon',
    },
  ],
};
