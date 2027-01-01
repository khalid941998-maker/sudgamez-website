export type Language = 'ar' | 'en';
export type AppSection = 'medical' | 'games';
export type AppId = 'roshetta' | 'khartoum' | 'farrar' | 'billi';
export type GameId = AppId;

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
  if (!trimmed) return '';

  // eslint-disable-next-line no-control-regex
  const compact = trimmed.replace(/[\u0000-\u001F\u007F\s]+/g, '');
  if (BLOCKED_OR_INSECURE_SCHEME.test(compact)) return '';

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' || !parsed.hostname) return '';
    return parsed.toString();
  } catch {
    return '';
  }
}

export const ROSHETTA_APK_DOWNLOAD_URL =
  'https://vffzcbpkcfghzomqaydu.supabase.co/storage/v1/object/public/roshetta-releases/roshetta-1.0.3.apk';

export const BILLI_APK_DOWNLOAD_URL =
  'https://pmrvhyjqrqtptwanzfix.supabase.co/storage/v1/object/public/billi-releases/billi-1.0.apk';

export const FARRAR_APK_DOWNLOAD_URL =
  'https://github.com/khalid941998-maker/sudgamez-website/releases/download/farrar-v1.0.1/farrar-1.0.1.apk';

export const KHARTOUM_APK_DOWNLOAD_URL =
  'https://pmrvhyjqrqtptwanzfix.supabase.co/storage/v1/object/public/khartoum-releases/khartoum-1.0.0.apk';

export interface AppScreenshot {
  thumbUrl: string;
  url: string;
  shortLabel: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  alt: LocalizedText;
}

export type GameScreenshot = AppScreenshot;

export interface AppFeature {
  name: LocalizedText;
  detail: LocalizedText;
}

export interface AppListing {
  id: AppId;
  section: AppSection;
  title: LocalizedText;
  shortTitle: string;
  secondaryTitle: LocalizedText;
  category: LocalizedText;
  shortSummary: LocalizedText;
  descriptionParagraphs: LocalizedText[];
  developer: string;
  platform: string;
  version: string;
  packageName: string;
  priceLabel: LocalizedText;
  iconUrl: string;
  apkDownloadUrl: string;
  apkFileName: string;
  facebookUrl?: string;
  featuresLabel?: LocalizedText;
  modes?: AppFeature[];
  screenshots: AppScreenshot[];
}

export type GameListing = AppListing;

export const STUDIO_DETAILS = {
  brandName: 'SUDGAMEZ',
  websiteUrl: 'https://khalid941998-maker.github.io/sudgamez-website/',
  logoUrl: getAssetPath('assets/opt/studio-logo.webp'),
  email: 'sudgamez@gmail.com',
  facebookUrl: 'https://www.facebook.com/share/19mXGh8wQa/',
  billiFacebookUrl: 'https://www.facebook.com/share/19HHzrf2pn/',
  seo: {
    ar: {
      title: 'SUDGAMEZ | تطبيقات طبية وألعاب أندرويد',
      description:
        'الموقع الرسمي لاستوديو SUDGAMEZ لتطبيقات الأندرويد الطبية والألعاب المستقلة: على السريع، الخرطوم، فِرّار، وBILLI.',
    },
    en: {
      title: 'SUDGAMEZ | Medical Apps & Android Games',
      description:
        'Official SUDGAMEZ store for independent Android medical apps and games: على السريع, Khartoum, FARRAR, and BILLI.',
    },
  },
  descriptor: {
    ar: 'تطبيقات طبية وألعاب أندرويد مستقلة من السودان',
    en: 'Independent Medical Apps & Android Games from Sudan',
  },
  about: {
    ar: 'SUDGAMEZ استوديو مستقل من السودان نطوّر تطبيقات طبية عملية وألعاب أندرويد خفيفة وسريعة. نرحّب أيضاً بالتعاون والرعاية والإعلانات مع الشركات والعلامات التجارية.',
    en: 'SUDGAMEZ is an independent studio from Sudan building practical medical apps and lightweight Android games. We also welcome partnerships and sponsorships from brands and businesses.',
  },
  copyright: {
    ar: '© 2026 SUDGAMEZ – جميع الحقوق محفوظة.',
    en: '© 2026 SUDGAMEZ – All Rights Reserved.',
  },
  socialChannels: [
    {
      name: 'SUDGAMEZ – Facebook',
      url: 'https://www.facebook.com/share/19mXGh8wQa/',
    },
    {
      name: 'BILLI – Facebook',
      url: 'https://www.facebook.com/share/19HHzrf2pn/',
    },
  ],
};

export const APPS_CATALOG: AppListing[] = [
  {
    id: 'roshetta',
    section: 'medical',
    title: {
      ar: 'على السريع',
      en: 'على السريع · Quick Clinical Reference',
    },
    shortTitle: 'على السريع',
    secondaryTitle: {
      ar: 'مرجع طبي سريع للوصفات والجرعات',
      en: 'Ala Al-Saree’ · Clinical Prescribing Guide',
    },
    category: {
      ar: 'طب وصحة',
      en: 'Medical',
    },
    shortSummary: {
      ar: 'مرجع طبي سريع ومرتب حسب الحالات السريرية لجرعات الأدوية للبالغين والأطفال والحمل مع تنبيهات السلامة والاحتياطات.',
      en: 'Fast, condition-indexed clinical prescribing reference with Adult, Pediatrics, Pregnancy dosing and safety precautions.',
    },
    descriptionParagraphs: [
      {
        ar: 'تطبيق «على السريع» مرجع طبي عملي وخفيف على أندرويد صُمّم لتسهيل الوصول السريع إلى بروتوكولات الوصفات الطبية والجرعات اليومية مرتبة أبجدياً حسب الحالة السريرية.',
        en: 'على السريع is a clean, lightweight clinical reference app for Android designed for quick lookup of alphabetically indexed conditions and structured medication regimens.',
      },
      {
        ar: 'يتضمن عرضاً واضحاً لجرعات البالغين والأطفال وإرشادات الحمل وموانع الاستعمال والاحتياطات السريرية، مع قائمة مفضلة لسرعة الرجوع إلى الحالات المتكررة.',
        en: 'Features structured Adult, Pediatrics, and Pregnancy dosing alongside contraindications, precautions, and quick-access favorites for common conditions.',
      },
    ],
    developer: 'SUDGAMEZ',
    platform: 'Android',
    version: '1.0.3',
    packageName: 'com.sudgamez.roshetta',
    priceLabel: {
      ar: 'مجاني',
      en: 'FREE',
    },
    iconUrl: getAssetPath('assets/opt/roshetta-icon.webp'),
    apkDownloadUrl: ROSHETTA_APK_DOWNLOAD_URL,
    apkFileName: 'roshetta-1.0.3.apk',
    featuresLabel: {
      ar: 'أقسام ومزايا التطبيق',
      en: 'Key Sections',
    },
    modes: [
      {
        name: { ar: 'فهرس الحالات الطبية', en: 'Indexed Conditions' },
        detail: {
          ar: 'تصفح مرتب وسريع للحالات السريرية في مختلف التخصصات مع حفظ آخر موضع تصفح.',
          en: 'Alphabetically organized clinical conditions across specialties with preserved scroll position.',
        },
      },
      {
        name: { ar: 'جرعات البالغين والأطفال', en: 'Adult & Pediatrics Dosing' },
        detail: {
          ar: 'تفاصيل التركيز، الجرعة، وطريقة الإعطاء للبالغين والأطفال بوضوح تام.',
          en: 'Clear concentration, weight-based and standard regimens separated for Adult and Pediatric care.',
        },
      },
      {
        name: { ar: 'الحمل وموانع الاستعمال', en: 'Pregnancy & Precautions' },
        detail: {
          ar: 'تنبيهات صريحة لخيارات الحمل والاحتياطات الدوائية وسلامة الوصفات.',
          en: 'Dedicated Pregnancy guidance, contraindications, and evidence-based medication precautions.',
        },
      },
      {
        name: { ar: 'المفضلة والرجوع السريع', en: 'Favorites & Quick Access' },
        detail: {
          ar: 'احفظ الحالات الأكثر استخداماً وافتحها بلمسة واحدة في أي وقت.',
          en: 'Bookmark frequently referenced conditions for single-tap lookup during practice.',
        },
      },
    ],
    screenshots: [
      {
        thumbUrl: getAssetPath('assets/opt/roshetta-1-sm.webp'),
        url: getAssetPath('assets/opt/roshetta-1-lg.webp'),
        shortLabel: { ar: 'بروتوكول الربو الحاد', en: 'Acute Asthma Regimen' },
        title: {
          ar: 'على السريع – عرض الحالة والجرعات',
          en: 'على السريع – Condition Dosing View',
        },
        caption: {
          ar: 'صفحة علاج نوبة الربو الحادة للبالغين والأطفال مع الجرعات والتركيزات ومستوى الأكسجين.',
          en: 'Acute asthma exacerbation management across Adult and Pediatrics with clear dosages.',
        },
        alt: {
          ar: 'لقطة شاشة بروتوكول الربو الحاد في تطبيق على السريع',
          en: 'Acute asthma exacerbation dosing screenshot in على السريع',
        },
      },
      {
        thumbUrl: getAssetPath('assets/opt/roshetta-2-sm.webp'),
        url: getAssetPath('assets/opt/roshetta-2-lg.webp'),
        shortLabel: { ar: 'فهرس الحالات', en: 'Conditions Index' },
        title: {
          ar: 'فهرس الحالات السريرية المرتب',
          en: 'Alphabetical Conditions Directory',
        },
        caption: {
          ar: 'قائمة واضحة ومفهرسة تتيح الانتقال المباشر إلى أي حالة سريرية.',
          en: 'Clean numbered directory for rapid navigation across medical conditions.',
        },
        alt: {
          ar: 'لقطة شاشة فهرس الحالات الطبية في تطبيق على السريع',
          en: 'Alphabetical conditions index list screenshot',
        },
      },
      {
        thumbUrl: getAssetPath('assets/opt/roshetta-3-sm.webp'),
        url: getAssetPath('assets/opt/roshetta-3-lg.webp'),
        shortLabel: { ar: 'الأطفال والحمل', en: 'Pediatrics & Pregnancy' },
        title: {
          ar: 'جرعات الأطفال وإرشادات الحمل والاحتياطات',
          en: 'Pediatrics, Pregnancy & Precautions',
        },
        caption: {
          ar: 'فصل واضح بين خيارات الأطفال والحمل مع إبراز موانع الاستعمال والاحتياطات.',
          en: 'Separated Pediatrics and Pregnancy regimens paired with explicit contraindication warnings.',
        },
        alt: {
          ar: 'لقطة شاشة جرعات الأطفال والحمل والاحتياطات في على السريع',
          en: 'Pediatrics, pregnancy, and precautions screenshot',
        },
      },
      {
        thumbUrl: getAssetPath('assets/opt/roshetta-4-sm.webp'),
        url: getAssetPath('assets/opt/roshetta-4-lg.webp'),
        shortLabel: { ar: 'أمراض القلب', en: 'Cardiovascular Protocol' },
        title: {
          ar: 'بروتوكولات أمراض القلب والأوعية',
          en: 'Cardiovascular Diseases – Acute Rheumatic Fever',
        },
        caption: {
          ar: 'جرعات الحمى الروماتيزمية الحادة للبالغين والأطفال مع معايير الإحالة.',
          en: 'Acute rheumatic fever dosing alongside referral and bed rest clinical notes.',
        },
        alt: {
          ar: 'لقطة شاشة بروتوكول الحمى الروماتيزمية في تطبيق على السريع',
          en: 'Cardiovascular acute rheumatic fever screenshot',
        },
      },
      {
        thumbUrl: getAssetPath('assets/opt/roshetta-5-sm.webp'),
        url: getAssetPath('assets/opt/roshetta-5-lg.webp'),
        shortLabel: { ar: 'متابعة القائمة', en: 'Full Directory Browse' },
        title: {
          ar: 'استعراض شامل للحالات الطبية',
          en: 'Comprehensive Conditions List',
        },
        caption: {
          ar: 'تغطية واسعة لحالات الطوارئ والأمراض الباطنية والأطفال والجلدية.',
          en: 'Broad coverage spanning acute care, internal medicine, pediatrics, and dermatology.',
        },
        alt: {
          ar: 'لقطة شاشة استعراض قائمة الحالات في تطبيق على السريع',
          en: 'Extended conditions list screenshot',
        },
      },
    ],
  },
  {
    id: 'khartoum',
    section: 'games',
    title: {
      ar: 'الخرطوم: عاصمة بتنبض',
      en: 'Khartoum: A City That Never Stops Beating',
    },
    shortTitle: 'Khartoum',
    secondaryTitle: {
      ar: 'Khartoum: A City That Never Stops Beating',
      en: 'الخرطوم: عاصمة بتنبض',
    },
    category: {
      ar: 'محاكاة',
      en: 'Simulation',
    },
    shortSummary: {
      ar: 'ابنِ الخرطوم وأدر مدينتها في تجربة ثلاثية الأبعاد. استكشف العاصمة واكتشف محلياتها.',
      en: 'Build, manage and experience Khartoum in a living 3D city simulation. Explore the capital and discover its localities.',
    },
    descriptionParagraphs: [
      {
        ar: 'ابنِ الخرطوم وأدر مدينتها في تجربة ثلاثية الأبعاد. استكشف العاصمة واكتشف محلياتها.',
        en: 'Build, manage and experience Khartoum in a living 3D city simulation. Explore the capital and discover its localities.',
      },
      {
        ar: 'Build, manage and experience Khartoum in a living 3D city simulation. Explore the capital and discover its localities.',
        en: 'ابنِ الخرطوم وأدر مدينتها في تجربة ثلاثية الأبعاد. استكشف العاصمة واكتشف محلياتها.',
      },
    ],
    developer: 'SUDGAMEZ',
    platform: 'Android',
    version: '1.0.0',
    packageName: 'com.sudgamez.khartoum',
    priceLabel: {
      ar: 'مجانية',
      en: 'FREE',
    },
    iconUrl: getAssetPath('assets/opt/khartoum-icon.webp'),
    apkDownloadUrl: KHARTOUM_APK_DOWNLOAD_URL,
    apkFileName: 'khartoum-1.0.0.apk',
    screenshots: [
      {
        thumbUrl: getAssetPath('assets/opt/khartoum-1-sm.webp'),
        url: getAssetPath('assets/opt/khartoum-1-lg.webp'),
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
        thumbUrl: getAssetPath('assets/opt/khartoum-2-sm.webp'),
        url: getAssetPath('assets/opt/khartoum-2-lg.webp'),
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
          ar: 'لقطة لعب من كبري توتي ووسط الخرطوم',
          en: 'Khartoum 3D simulation daytime Tuti Bridge screenshot',
        },
      },
      {
        thumbUrl: getAssetPath('assets/opt/khartoum-3-sm.webp'),
        url: getAssetPath('assets/opt/khartoum-3-lg.webp'),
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
          ar: 'لقطة لعب ليلية لمدينة الخرطوم وجسورها',
          en: 'Khartoum nighttime 3D city and bridges screenshot',
        },
      },
      {
        thumbUrl: getAssetPath('assets/opt/khartoum-4-sm.webp'),
        url: getAssetPath('assets/opt/khartoum-4-lg.webp'),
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
          ar: 'لقطة تخطيط الأحياء والشوارع في لعبة الخرطوم',
          en: 'Khartoum urban blocks and residential planning screenshot',
        },
      },
    ],
  },
  {
    id: 'farrar',
    section: 'games',
    title: {
      ar: 'فِرّار: الهروب الكبير',
      en: 'FARRAR: The Great Escape',
    },
    shortTitle: 'FARRAR',
    secondaryTitle: {
      ar: 'FARRAR: The Great Escape',
      en: 'فِرّار: الهروب الكبير',
    },
    category: {
      ar: 'أركيد',
      en: 'Arcade',
    },
    shortSummary: {
      ar: 'اجري، تفادى العقبات، واهرب! فِرّار: الهروب الكبير لعبة أركيد مليانة تحديات وإثارة.',
      en: 'Run, dodge, survive, and escape! An exciting mobile arcade experience where every move matters.',
    },
    descriptionParagraphs: [
      {
        ar: 'اجري، تفادى العقبات، واهرب! فِرّار: الهروب الكبير لعبة أركيد مليانة تحديات وإثارة. اختبر سرعة رد فعلك، تجاوز العقبات، وشوف حتقدر تصل لحد وين!',
        en: 'Run, dodge, survive, and escape! FARRAR: The Great Escape is an exciting mobile arcade experience where every move matters. Test your reflexes, overcome obstacles, and see how far you can go.',
      },
    ],
    developer: 'SUDGAMEZ',
    platform: 'Android',
    version: '1.0.1',
    packageName: 'com.sudgamez.farrar',
    priceLabel: {
      ar: 'مجانية',
      en: 'FREE',
    },
    iconUrl: getAssetPath('assets/opt/farrar-icon.webp'),
    apkDownloadUrl: FARRAR_APK_DOWNLOAD_URL,
    apkFileName: 'farrar-1.0.1.apk',
    screenshots: [
      {
        thumbUrl: getAssetPath('assets/opt/farrar-1-sm.webp'),
        url: getAssetPath('assets/opt/farrar-1-lg.webp'),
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
        thumbUrl: getAssetPath('assets/opt/farrar-2-sm.webp'),
        url: getAssetPath('assets/opt/farrar-2-lg.webp'),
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
          ar: 'لقطة لعب من ممر المدرسة في لعبة فِرّار',
          en: 'FARRAR: The Great Escape school corridor gameplay screenshot',
        },
      },
      {
        thumbUrl: getAssetPath('assets/opt/farrar-3-sm.webp'),
        url: getAssetPath('assets/opt/farrar-3-lg.webp'),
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
          ar: 'لقطة لعب من الميدان الترابي في لعبة فِرّار',
          en: 'FARRAR: The Great Escape schoolyard track gameplay screenshot',
        },
      },
      {
        thumbUrl: getAssetPath('assets/opt/farrar-4-sm.webp'),
        url: getAssetPath('assets/opt/farrar-4-lg.webp'),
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
          ar: 'لقطة لعب من شوارع الحي في لعبة فِرّار',
          en: 'FARRAR: The Great Escape neighborhood street gameplay screenshot',
        },
      },
    ],
  },
  {
    id: 'billi',
    section: 'games',
    title: {
      ar: 'BILLI – تحدي البِلّي السوداني',
      en: 'BILLI – Sudanese Marble Duel',
    },
    shortTitle: 'BILLI',
    secondaryTitle: {
      ar: 'Sudanese Marble Duel',
      en: 'بِلّي – تحدي البِلّي السوداني',
    },
    category: {
      ar: 'مهارة وتحدي',
      en: 'Skill & Duel',
    },
    shortSummary: {
      ar: 'لعبة مستوحاة من لعبة البِلّي السودانية الشعبية بأسلوب منافسة ممتع، أربعة أوضاع لعب، ودعم اللعب بدون إنترنت.',
      en: 'Inspired by the classic Sudanese marble game—aim, adjust power, and compete across four modes including offline play.',
    },
    descriptionParagraphs: [
      {
        ar: 'رجّعنا ليكم متعة البِلّي، لكن المرة دي على موبايلك! بِلّي هي لعبة مستوحاة من لعبة البِلّي السودانية الشعبية، البنعرفها من أيام الطفولة واللمة مع الأصحاب.',
        en: 'We brought back the classic joy of Sudanese marbles—right on your Android phone! BILLI is inspired by the beloved Sudanese marble game we grew up playing with friends in the neighborhood.',
      },
      {
        ar: 'صوّب كرتك، اختار قوة واتجاه الضربة، ونافس خصمك في تحدي مليان مهارة وتركيز. العب واستمتع، وتحدى أصحابك، وعِش أجواء البِلّي السوداني بطريقة جديدة.',
        en: 'Line up your shot, dial in your power and angle, and outplay your opponent in a duel of skill and precision. Play, challenge your friends, and experience authentic Sudanese marble action.',
      },
    ],
    developer: 'SUDGAMEZ',
    platform: 'Android',
    version: '1.0',
    packageName: 'com.billi.sudan',
    priceLabel: {
      ar: 'مجانية',
      en: 'FREE',
    },
    iconUrl: getAssetPath('assets/opt/billi-icon.webp'),
    apkDownloadUrl: BILLI_APK_DOWNLOAD_URL,
    apkFileName: 'billi-1.0.apk',
    facebookUrl: 'https://www.facebook.com/share/19HHzrf2pn/',
    featuresLabel: {
      ar: 'أوضاع اللعب',
      en: 'Game modes',
    },
    modes: [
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
        thumbUrl: getAssetPath('assets/opt/billi-1-sm.webp'),
        url: getAssetPath('assets/opt/billi-1-lg.webp'),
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
        thumbUrl: getAssetPath('assets/opt/billi-2-sm.webp'),
        url: getAssetPath('assets/opt/billi-2-lg.webp'),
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
        thumbUrl: getAssetPath('assets/opt/billi-3-sm.webp'),
        url: getAssetPath('assets/opt/billi-3-lg.webp'),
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
    ],
  },
];

export const MEDICAL_APPS = APPS_CATALOG.filter((app) => app.section === 'medical');
export const GAME_APPS = APPS_CATALOG.filter((app) => app.section === 'games');
export const GAMES = APPS_CATALOG;
