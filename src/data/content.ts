export type Language = 'ar' | 'en';
export type GameId = 'billi' | 'farrar' | 'khartoum';

export interface LocalizedText {
  ar: string;
  en: string;
}

export function getAssetPath(relativePath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath.replace(/^\/+/, '')}`;
}

const BLOCKED_OR_INSECURE_SCHEME = /^(javascript|data|vbscript|file|blob|http):/i;

export function getSafeHttpsUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return '';
  }

  // Strip control characters and whitespace before scheme inspection to block obfuscation
  // eslint-disable-next-line no-control-regex
  const compact = trimmed.replace(/[\u0000-\u001F\u007F\s]+/g, '');
  if (BLOCKED_OR_INSECURE_SCHEME.test(compact)) {
    return '';
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' || !parsed.hostname) {
      return '';
    }
    return parsed.toString();
  } catch {
    return '';
  }
}

/**
 * APK Release Configuration
 * - BILLI_APK_DOWNLOAD_URL: Verified production Android APK link.
 * - FARRAR_APK_DOWNLOAD_URL: Set your verified HTTPS direct APK download URL here
 *   when the FARRAR v1.0.0 release package is hosted (e.g. Supabase/GitHub Release).
 */
export const BILLI_APK_DOWNLOAD_URL =
  'https://pmrvhyjqrqtptwanzfix.supabase.co/storage/v1/object/public/billi-releases/billi-1.0.apk';

export const FARRAR_APK_DOWNLOAD_URL =
  'https://github.com/khalid941998-maker/sudgamez-website/releases/download/farrar-v1.0.1/farrar-1.0.1.apk';

export const KHARTOUM_APK_DOWNLOAD_URL =
  'https://pmrvhyjqrqtptwanzfix.supabase.co/storage/v1/object/public/khartoum-releases/khartoum-1.0.0.apk';

export interface GameScreenshot {
  url: string;
  title: LocalizedText;
  caption: LocalizedText;
  shortLabel: LocalizedText;
  alt: LocalizedText;
}

export interface SocialChannel {
  id: 'facebook' | 'whatsapp' | 'telegram';
  name: string;
  url: string;
  placeholderLabel: LocalizedText;
  description: LocalizedText;
}

export const STUDIO_DETAILS = {
  brandName: 'SUDGAMEZ',
  websiteUrl: 'https://khalid941998-maker.github.io/sudgamez-website/',
  logoUrl: getAssetPath('assets/aistudio/IMG-20261215-WA0652_83b3d0bb.jpg'),
  email: 'sudgamez@gmail.com',
  seo: {
    ar: {
      title: 'SUDGAMEZ | استوديو سوداني مستقل لتطوير الألعاب',
      description:
        'الموقع الرسمي لاستوديو SUDGAMEZ، استوديو سوداني مستقل لتطوير ألعاب الأندرويد. اكتشف BILLI وFARRAR و«الخرطوم: عاصمة بتنبض».',
    },
    en: {
      title: 'SUDGAMEZ | Independent Game Development',
      description:
        'Official website of SUDGAMEZ, an independent game development studio from Sudan. Discover and download BILLI, FARRAR: The Great Escape, and Khartoum: A City That Never Stops Beating on Android.',
    },
  },
  descriptor: {
    ar: 'استوديو سوداني مستقل لتطوير الألعاب.',
    en: 'Independent Game Development from Sudan.',
  },
  tagline: {
    ar: 'تطوير ألعاب مستقل',
    en: 'Independent Game Development',
  },
  heroHeadline: {
    ar: 'اللعب بطريقتنا السودانية!',
    en: 'Gaming, the Sudanese Way!',
  },
  heroIntro: {
    ar: 'من السودان، بنصنع تجارب ألعاب جديدة تجمع المتعة والإبداع وروح المنافسة. هدفنا نقدم ألعاب مميزة للاعبين في السودان وخارج السودان.',
    en: 'From Sudan, we craft original mobile games blending fun, creativity, and competitive spirit—built for players across Sudan and around the world.',
  },
  introSection: {
    kicker: {
      ar: 'تطوير ألعاب مستقل',
      en: 'Independent Game Development',
    },
    title: {
      ar: 'ألعاب سودانية بهوية أصيلة وجودة موبايل حديثة',
      en: 'Independent Games Crafted with Sudanese Identity',
    },
    description: {
      ar: 'في SUDGAMEZ نطوّر ألعاب أندرويد خفيفة وسريعة مستوحاة من ألعابنا الشعبية وروح الشارع السوداني، لتمنحك متعة حقيقية في أي وقت.',
      en: 'At SUDGAMEZ, we build lightweight, responsive Android games inspired by Sudanese culture and everyday life—designed for instant fun anywhere.',
    },
  },
  gamesHub: {
    kicker: {
      ar: 'ألعابنا',
      en: 'Our Games',
    },
    title: {
      ar: 'إصدارات SUDGAMEZ الرسمية على أندرويد',
      en: 'Official SUDGAMEZ Android Releases',
    },
    subtitle: {
      ar: 'ألعاب سودانية مستقلة بهوية واضحة — استكشف التفاصيل أو حمّل ملف Android APK مباشرة.',
      en: 'Independent Android titles crafted by SUDGAMEZ—explore full details, galleries, and direct APK downloads.',
    },
  },
  aboutKicker: {
    ar: 'عن الاستوديو',
    en: 'About SUDGAMEZ',
  },
  aboutTitle: {
    ar: 'من السودان.. للعالم',
    en: 'From Sudan to the World',
  },
  aboutParagraphs: [
    {
      ar: 'SUDGAMEZ استوديو مستقل لتطوير الألعاب، انطلق من شغفنا بالألعاب ورغبتنا في تقديم تجارب ترفيهية مميزة مستوحاة من ثقافتنا وأفكارنا.',
      en: 'SUDGAMEZ is an independent game development studio born from our passion for games and our drive to deliver distinctive entertainment inspired by our culture and ideas.',
    },
    {
      ar: 'نؤمن إن الإبداع ما عنده حدود، وإن الألعاب السودانية ممكن تصل للاعبين في كل مكان.',
      en: 'We believe creativity knows no borders, and that Sudanese games can reach and delight players everywhere.',
    },
  ],
  aboutPrinciples: [
    {
      num: { ar: '٠١', en: '01' },
      title: {
        ar: 'روح وهوية سودانية أصيلة',
        en: 'Authentic Sudanese Spirit & Identity',
      },
      description: {
        ar: 'نستلهم أفكارنا من الألعاب الشعبية والثقافة السودانية لنقدم تجارب قريبة من قلب اللاعب.',
        en: 'We draw inspiration from Sudanese street games and everyday culture to build experiences close to players’ hearts.',
      },
      accent: 'text-emerald-400',
    },
    {
      num: { ar: '٠٢', en: '02' },
      title: {
        ar: 'خفة وسرعة على هواتف Android',
        en: 'Lightweight & Smooth on Android',
      },
      description: {
        ar: 'نطوّر ألعابنا بعناية لتعمل بأعلى سلاسة على مختلف هواتف Android وبأقل استهلاك للبيانات.',
        en: 'We optimize every title to run smoothly across Android phones with minimal storage and mobile data usage.',
      },
      accent: 'text-amber-400',
    },
    {
      num: { ar: '٠٣', en: '03' },
      title: {
        ar: 'إبداع يتجاوز الحدود',
        en: 'Creativity Beyond Borders',
      },
      description: {
        ar: 'نركّز على متعة اللعب الحقيقية، الفيزياء المتقنة، والتفاصيل التي ترفع مستوى اللعبة السودانية.',
        en: 'We focus on responsive gameplay, polished mechanics, and craft that elevates independent game development from Sudan.',
      },
      accent: 'text-sky-400',
    },
  ],
  comingSoonKicker: {
    ar: 'الألعاب القادمة',
    en: 'Coming Soon',
  },
  comingSoonTitle: {
    ar: 'الجاي أحلى!',
    en: 'More Games on the Horizon',
  },
  comingSoonText: {
    ar: 'لسه البداية، وفي أفكار ومشاريع جديدة في الطريق. تابعونا عشان تكونوا أول من يعرف عن ألعابنا القادمة.',
    en: 'We are just getting started—new ideas and independent projects are in the works. Follow us to be the first to know about upcoming releases.',
  },
  sponsorsKicker: {
    ar: 'الرعاية والإعلانات',
    en: 'Sponsors & Partners',
  },
  sponsorsTitle: {
    ar: 'خلّينا نكبر مع بعض',
    en: 'Let’s Grow Together',
  },
  sponsorsParagraphs: [
    {
      ar: 'عندك شركة أو علامة تجارية وعايز تصل لجمهور اللاعبين؟',
      en: 'Have a brand or company looking to connect with an engaged mobile gaming audience?',
    },
    {
      ar: 'في SUDGAMEZ بنفتح الباب للتعاون مع الشركات والمؤسسات السودانية من خلال فرص الرعاية والإعلانات داخل ألعابنا وعلى منصاتنا الرقمية.',
      en: 'At SUDGAMEZ, we welcome partnerships with brands and businesses through in-game sponsorships and visibility across our games and digital platforms.',
    },
    {
      ar: 'خلّوا علامتكم التجارية تكون جزءاً من تجارب اللعب.',
      en: 'Make your brand part of memorable Sudanese gaming experiences.',
    },
  ],
  sponsorsOpportunities: [
    {
      id: 'in-game',
      title: {
        ar: 'حضور علامتكم داخل الألعاب',
        en: 'In-Game Brand Integration',
      },
      description: {
        ar: 'دمج بصري أنيق لهوية شركتكم داخل ساحات اللعب وتجارب التحدي بما يخدم تجربة اللاعب.',
        en: 'Tasteful visual placement for your brand inside arenas and gameplay worlds without disrupting play.',
      },
    },
    {
      id: 'tournaments',
      title: {
        ar: 'رعاية المسابقات والبطولات',
        en: 'Tournaments & Community Challenges',
      },
      description: {
        ar: 'رعاية التحديات والمواسم التنافسية وتقديم جوائز باسم علامتكم التجارية لجمهور اللاعبين.',
        en: 'Sponsor competitive seasons and community challenges with branded prizes for players.',
      },
    },
    {
      id: 'digital',
      title: {
        ar: 'الظهور على الموقع والمنصات الرقمية',
        en: 'Website & Digital Showcase',
      },
      description: {
        ar: 'إبراز الشركاء والرعاة الرسميين على موقع SUDGAMEZ ومنصاتنا الاجتماعية عند النشر.',
        en: 'Dedicated partner recognition on the official SUDGAMEZ website and social channels.',
      },
    },
  ],
  copyright: {
    ar: '© 2026 SUDGAMEZ – جميع الحقوق محفوظة.',
    en: '© 2026 SUDGAMEZ – All Rights Reserved.',
  },
  socialChannels: [
    {
      id: 'facebook',
      name: 'SUDGAMEZ – Facebook',
      url: 'https://www.facebook.com/share/19mXGh8wQa/',
      placeholderLabel: {
        ar: 'الصفحة الرسمية لاستوديو SUDGAMEZ على فيسبوك',
        en: 'Official SUDGAMEZ studio Facebook page',
      },
      description: {
        ar: 'أخبار الاستوديو، كواليس التطوير، وإعلانات المشاريع القادمة.',
        en: 'Studio updates, development behind-the-scenes, and upcoming release announcements.',
      },
    },
    {
      id: 'facebook',
      name: 'BILLI – Facebook',
      url: 'https://www.facebook.com/share/19HHzrf2pn/',
      placeholderLabel: {
        ar: 'الصفحة الرسمية للعبة BILLI على فيسبوك',
        en: 'Official BILLI game Facebook page',
      },
      description: {
        ar: 'أخبار لعبة BILLI – تحدي البِلّي السوداني، التحديثات، ومجتمع اللاعبين.',
        en: 'BILLI – Sudanese Marble Duel news, updates, and player community.',
      },
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      url: '', // Add official WhatsApp channel or community link here when ready
      placeholderLabel: {
        ar: 'مساحة جاهزة لإضافة رابط قناة WhatsApp الرسمية',
        en: 'Placeholder ready for official WhatsApp community link',
      },
      description: {
        ar: 'تواصل مباشر مع مجتمع اللاعبين وتنبيهات النسخ الجديدة.',
        en: 'Direct player community updates and new APK release alerts.',
      },
    },
    {
      id: 'telegram',
      name: 'Telegram',
      url: '', // Add official Telegram channel link here when ready
      placeholderLabel: {
        ar: 'مساحة جاهزة لإضافة رابط قناة Telegram الرسمية',
        en: 'Placeholder ready for official Telegram channel link',
      },
      description: {
        ar: 'ملفات التحديثات السريعة والتنبيهات الفورية للاعبين.',
        en: 'Fast release announcements and instant player updates.',
      },
    },
  ] as SocialChannel[],
};

export const BILLI_GAME = {
  id: 'billi' as GameId,
  title: {
    ar: 'BILLI – تحدي البِلّي السوداني',
    en: 'BILLI – Sudanese Marble Duel',
  },
  shortTitle: 'BILLI',
  arabicTitle: 'بِلّي',
  subtitle: {
    ar: 'لعبة تحدي البِلّي السودانية',
    en: 'Sudanese Marble Duel',
  },
  shortSummary: {
    ar: 'لعبة مستوحاة من لعبة البِلّي السودانية الشعبية بأسلوب منافسة ممتع، أربعة أوضاع لعب، ودعم اللعب بدون إنترنت.',
    en: 'Inspired by the classic Sudanese marble game—aim, adjust power, and compete across four modes including offline play.',
  },
  iconUrl: getAssetPath('assets/aistudio/file_00000000ca9c8210a2f45e9c0ff3bfcb_21c9bbb2.png'),
  apkDownloadUrl: BILLI_APK_DOWNLOAD_URL,
  apkFileName: 'billi-1.0.apk',
  facebookUrl: 'https://www.facebook.com/share/19HHzrf2pn/',
  platform: 'Android',
  packageName: 'com.billi.sudan',
  version: '1.0',
  developer: 'SUDGAMEZ',
  descriptionParagraphs: [
    {
      ar: 'رجّعنا ليكم متعة البِلّي، لكن المرة دي على موبايلك!',
      en: 'We brought back the classic joy of Sudanese marbles—right on your Android phone!',
    },
    {
      ar: 'بِلّي هي لعبة مستوحاة من لعبة البِلّي السودانية الشعبية، البنعرفها من أيام الطفولة واللمة مع الأصحاب.',
      en: 'BILLI is inspired by the beloved Sudanese marble game we grew up playing with friends in the neighborhood.',
    },
    {
      ar: 'صوّب كرتك، اختار قوة واتجاه الضربة، ونافس خصمك في تحدي مليان مهارة وتركيز.',
      en: 'Line up your shot, dial in your power and angle, and outplay your opponent in a duel of skill and precision.',
    },
    {
      ar: 'العب واستمتع، وتحدى أصحابك، وعِش أجواء البِلّي السوداني بطريقة جديدة.',
      en: 'Play, challenge your friends, and experience authentic Sudanese marble action in a fresh mobile format.',
    },
  ],
  modesFromGame: [
    {
      name: { ar: 'فردي', en: 'Solo' },
      detail: {
        ar: 'واجهة ذكية بتلعب معاك بنفس قوانين الحوش والفيزياء الحقيقية.',
        en: 'Smart AI opponent following classic courtyard rules and realistic marble physics.',
      },
    },
    {
      name: { ar: 'لاعبان', en: '2 Players' },
      detail: {
        ar: 'اتحدى صاحبك جنبك على نفس الشاشة، وكل واحد يرمي بالدور.',
        en: 'Challenge a friend right beside you on the same screen, taking turns.',
      },
    },
    {
      name: { ar: 'واي فاي محلي', en: 'Local Wi-Fi' },
      detail: {
        ar: 'العب ضد صاحبك على تلفونين عبر نقطة الاتصال بدون إنترنت.',
        en: 'Play head-to-head across two phones over hotspot or local Wi-Fi without mobile data.',
      },
    },
    {
      name: { ar: 'خَرْد وتمرين', en: 'Khard & Practice' },
      detail: {
        ar: 'طوّر زوايا الرمي أو خُش تحدي الخَرْد بمخزون ٣٠ بلّية.',
        en: 'Refine your shot angles in Practice or enter Khard duels with a 30-marble stash.',
      },
    },
  ],
  screenshots: [
    {
      url: getAssetPath('assets/aistudio/Screenshot_2026-12-15-05-40-19-950_com.billi.sudan_af4fd82b.jpg'),
      shortLabel: { ar: 'الرئيسية', en: 'Home' },
      title: {
        ar: 'الشاشة الرئيسية – أجواء الحوش السوداني',
        en: 'Home Screen – Sudanese Courtyard Atmosphere',
      },
      caption: {
        ar: 'تصميم دافئ مستوحى من الحوش السوداني مع أزرار واضحة وسريعة.',
        en: 'Warm Sudanese courtyard backdrop with responsive, intuitive game controls.',
      },
      alt: {
        ar: 'لقطة شاشة الرئيسية في لعبة BILLI',
        en: 'BILLI Sudanese Marble Duel main home screen screenshot',
      },
    },
    {
      url: getAssetPath('assets/aistudio/Screenshot_2026-12-15-05-40-26-997_com.billi.sudan_451dbb39.jpg'),
      shortLabel: { ar: 'الأوضاع', en: 'Modes' },
      title: {
        ar: 'أوضاع اللعب المتنوعة',
        en: 'Multiple Game Modes',
      },
      caption: {
        ar: 'اختر بين اللعب الفردي، لاعبان، تمرين، واي فاي محلي، وتحدي الخَرْد.',
        en: 'Choose between Solo, 2 Players, Practice, Local Wi-Fi, and Khard Duel.',
      },
      alt: {
        ar: 'لقطة شاشة اختيار أوضاع اللعب في لعبة BILLI',
        en: 'BILLI game mode selection screen screenshot',
      },
    },
    {
      url: getAssetPath('assets/aistudio/Screenshot_2026-12-15-05-40-39-704_com.billi.sudan_d00a60c4.jpg'),
      shortLabel: { ar: 'المتجر', en: 'Shop' },
      title: {
        ar: 'المتجر – الجِلّة والمظاهر',
        en: 'In-Game Shop – Marbles & Styles',
      },
      caption: {
        ar: 'تشكيلة مميزة من البِلّي مثل الجِلّة الأصلية، عين النيل، وياقوت الجِلّة.',
        en: 'Unlockable marble styles including Classic Gilla, Eye of the Nile, and Ruby.',
      },
      alt: {
        ar: 'لقطة شاشة متجر البِلّي والمظاهر في لعبة BILLI',
        en: 'BILLI marble shop screenshot',
      },
    },
  ] as GameScreenshot[],
};

export const FARRAR_GAME = {
  id: 'farrar' as GameId,
  title: {
    ar: 'فِرّار: الهروب الكبير',
    en: 'FARRAR: The Great Escape',
  },
  fullEnglishName: 'FARRAR: The Great Escape',
  arabicName: 'فِرّار',
  shortTitle: 'FARRAR',
  subtitle: {
    ar: 'لعبة أركيد وجري سريع على أندرويد',
    en: 'Fast-Paced Mobile Arcade Runner',
  },
  developer: 'SUDGAMEZ',
  platform: 'Android',
  packageName: 'com.sudgamez.farrar',
  version: '1.0.1',
  iconUrl: getAssetPath('assets/aistudio/IMG-20261217-WA1413_4ad36f06.jpg'),
  apkDownloadUrl: FARRAR_APK_DOWNLOAD_URL,
  apkFileName: 'farrar-1.0.1.apk',
  // Exact confirmed descriptions provided by the user
  description: {
    en: 'Run, dodge, survive, and escape! FARRAR: The Great Escape is an exciting mobile arcade experience where every move matters. Test your reflexes, overcome obstacles, and see how far you can go.',
    ar: 'اجري، تفادى العقبات، واهرب! فِرّار: الهروب الكبير لعبة أركيد مليانة تحديات وإثارة. اختبر سرعة رد فعلك، تجاوز العقبات، وشوف حتقدر تصل لحد وين!',
  },
  screenshots: [
    {
      url: getAssetPath('assets/aistudio/Screenshot_2026-12-18-11-17-57-779_com.sudgamez.farrar_64860912.jpg'),
      shortLabel: { ar: 'الشاشة الرئيسية', en: 'Title Screen' },
      title: {
        ar: 'فِرّار: الهروب الكبير – شاشة البداية',
        en: 'FARRAR: The Great Escape – Main Screen',
      },
      caption: {
        ar: 'واجهة البداية بالهوية العربية الجريئة مع أزرار «اجري!» والمهمات والمتجر والإعدادات.',
        en: 'Bold Arabic arcade menu screen featuring quick run launch, missions, shop, and settings.',
      },
      alt: {
        ar: 'لقطة الشاشة الرئيسية للعبة فِرّار: الهروب الكبير',
        en: 'FARRAR: The Great Escape main menu screen screenshot',
      },
    },
    {
      url: getAssetPath('assets/aistudio/Screenshot_2026-12-18-11-18-06-869_com.sudgamez.farrar_929c5df0.jpg'),
      shortLabel: { ar: 'ممر المدرسة', en: 'School Corridor' },
      title: {
        ar: 'الهروب داخل ممر المدرسة',
        en: 'School Corridor Dash',
      },
      caption: {
        ar: 'تفادى الحواجز والأزيار داخل الممر المدرسي واجمع العملات الذهبية.',
        en: 'Weave past corridor hurdles and clay pots while collecting gold coins along the run.',
      },
      alt: {
        ar: 'لقطة لعب من ممر المدرسة في لعبة فِرّار: الهروب الكبير',
        en: 'FARRAR: The Great Escape school corridor gameplay screenshot',
      },
    },
    {
      url: getAssetPath('assets/aistudio/Screenshot_2026-12-18-11-19-17-755_com.sudgamez.farrar_634d3a59.jpg'),
      shortLabel: { ar: 'الساحة والميدان', en: 'Schoolyard Track' },
      title: {
        ar: 'الجري في الميدان والساحة',
        en: 'Open Yard & Track Run',
      },
      caption: {
        ar: 'مسارات سريعة في الميدان الترابي مع تحدي العقبات والحواجز المتتالية.',
        en: 'Fast reflex sprints across the sandy track dodging stands, barriers, and obstacles.',
      },
      alt: {
        ar: 'لقطة لعب من الميدان الترابي في لعبة فِرّار: الهروب الكبير',
        en: 'FARRAR: The Great Escape schoolyard track gameplay screenshot',
      },
    },
    {
      url: getAssetPath('assets/aistudio/Screenshot_2026-12-18-11-19-39-737_com.sudgamez.farrar_ab17d046.jpg'),
      shortLabel: { ar: 'الحي والشارع', en: 'City Street' },
      title: {
        ar: 'المطاردة في شوارع الحي',
        en: 'Neighborhood Street Escape',
      },
      caption: {
        ar: 'تجاوز عوائق الشارع والمحلات والمركبات في أجواء الحلة السودانية.',
        en: 'Navigate neighborhood street barriers, shops, and traffic in a vibrant Sudanese street setting.',
      },
      alt: {
        ar: 'لقطة لعب من شوارع الحي في لعبة فِرّار: الهروب الكبير',
        en: 'FARRAR: The Great Escape neighborhood street gameplay screenshot',
      },
    },
  ] as GameScreenshot[],
};

export const KHARTOUM_GAME = {
  id: 'khartoum' as GameId,
  title: {
    ar: 'الخرطوم: عاصمة بتنبض',
    en: 'Khartoum: A City That Never Stops Beating',
  },
  shortTitle: 'Khartoum',
  arabicName: 'الخرطوم: عاصمة بتنبض',
  fullEnglishName: 'Khartoum: A City That Never Stops Beating',
  subtitle: {
    ar: 'محاكاة بناء وإدارة مدينة ثلاثية الأبعاد',
    en: '3D City Building & Management Simulation',
  },
  developer: 'SUDGAMEZ',
  platform: 'Android',
  packageName: 'com.sudgamez.khartoum',
  version: '1.0.0',
  priceLabel: {
    ar: 'مجانية · FREE',
    en: 'FREE',
  },
  iconUrl: getAssetPath('assets/aistudio/IMG-20261223-WA0004_123ed403.webp'),
  apkDownloadUrl: KHARTOUM_APK_DOWNLOAD_URL,
  apkFileName: 'khartoum-1.0.0.apk',
  // Exact confirmed descriptions provided by the user
  description: {
    en: 'Build, manage and experience Khartoum in a living 3D city simulation. Explore the capital and discover its localities.',
    ar: 'ابنِ الخرطوم وأدر مدينتها في تجربة ثلاثية الأبعاد. استكشف العاصمة واكتشف محلياتها.',
  },
  screenshots: [
    {
      url: getAssetPath('assets/aistudio/Screenshot_2026-12-23-12-52-27-371_com.sudgamez.khartoum_02c2fd19.jpg'),
      shortLabel: { ar: 'العاصمة والنيلين', en: 'Title & Nile Confluence' },
      title: {
        ar: 'الخرطوم: عاصمة بتنبض – شاشة البداية',
        en: 'Khartoum: A City That Never Stops Beating – Start Screen',
      },
      caption: {
        ar: 'نظرة ثلاثية الأبعاد على ضفاف النيلين وجزيرة توتي مع واجهة البدء العربية والإنجليزية.',
        en: '3D aerial view over the confluence of the Niles and Tuti Island on the start screen.',
      },
      alt: {
        ar: 'لقطة الشاشة الرئيسية للعبة الخرطوم: عاصمة بتنبض',
        en: 'Khartoum: A City That Never Stops Beating start screen screenshot',
      },
    },
    {
      url: getAssetPath('assets/aistudio/Screenshot_2026-12-23-12-52-37-206_com.sudgamez.khartoum_d909fb67.jpg'),
      shortLabel: { ar: 'كبري توتي والوسط', en: 'Tuti Bridge & Landmarks' },
      title: {
        ar: 'ضفاف النيلين وكبري توتي والمعالم',
        en: 'Tuti Bridge & Iconic City Landmarks',
      },
      caption: {
        ar: 'استعراض المعالم البارزة وحركة المرور في قلب الخرطوم مع أدوات البناء والخريطة.',
        en: 'Daytime 3D city view featuring Tuti Bridge, landmarks, traffic, and build tools.',
      },
      alt: {
        ar: 'لقطة لعب من كبري توتي ووسط الخرطوم في لعبة الخرطوم: عاصمة بتنبض',
        en: 'Khartoum 3D simulation daytime Tuti Bridge screenshot',
      },
    },
    {
      url: getAssetPath('assets/aistudio/Screenshot_2026-12-23-12-52-44-744_com.sudgamez.khartoum_47ef124a.jpg'),
      shortLabel: { ar: 'الليل والجسور', en: 'Night View & Bridges' },
      title: {
        ar: 'أجواء المساء وإدارة المحليات والجسور',
        en: 'Night City Lights, Bridges & Localities',
      },
      caption: {
        ar: 'إضاءة ليلية لكبري أم درمان وكبري الإنقاذ وإدارة خدمات المحليات.',
        en: 'Nighttime skyline showing Omdurman Bridge, Al-Ingaz Bridge, and locality management.',
      },
      alt: {
        ar: 'لقطة لعب ليلية لمدينة الخرطوم وجسورها في لعبة الخرطوم: عاصمة بتنبض',
        en: 'Khartoum nighttime 3D city and bridges screenshot',
      },
    },
    {
      url: getAssetPath('assets/aistudio/Screenshot_2026-12-23-12-52-54-059_com.sudgamez.khartoum_aa324079.jpg'),
      shortLabel: { ar: 'الأحياء والتخطيط', en: 'Districts & Urban Blocks' },
      title: {
        ar: 'تخطيط الأحياء السكنية والشوارع',
        en: 'Residential Districts & Street Grid',
      },
      caption: {
        ar: 'بناء وتوسيع المجمعات السكنية والطرق مع متابعة السكان ومؤشرات المدينة.',
        en: 'Develop residential neighborhoods and urban streets while managing city indicators.',
      },
      alt: {
        ar: 'لقطة تخطيط الأحياء والشوارع في لعبة الخرطوم: عاصمة بتنبض',
        en: 'Khartoum urban blocks and residential planning screenshot',
      },
    },
  ] as GameScreenshot[],
};
