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

export interface GameScreenshot {
  url: string;
  title: string;
  caption: string;
}

export interface SocialChannel {
  id: 'facebook' | 'whatsapp' | 'telegram';
  name: string;
  url: string; // يتم وضع الرابط الحقيقي هنا عند التفعيل
  placeholderLabel: string;
  description: string;
}

export const STUDIO_DETAILS = {
  brandName: 'SUDGAMEZ',
  descriptor: 'استوديو سوداني مستقل لتطوير الألعاب.',
  heroHeadline: 'اللعب بطريقتنا السودانية!',
  heroIntro:
    'من السودان، بنصنع تجارب ألعاب جديدة تجمع المتعة والإبداع وروح المنافسة. هدفنا نقدم ألعاب مميزة للاعبين في السودان وخارج السودان.',
  logoUrl: getAssetPath('assets/aistudio/IMG-20261215-WA0652_83b3d0bb.jpg'),
  email: 'sudgamez@gmail.com',
  aboutTitle: 'من السودان.. للعالم',
  aboutParagraphs: [
    'SUDGAMEZ استوديو مستقل لتطوير الألعاب، انطلق من شغفنا بالألعاب ورغبتنا في تقديم تجارب ترفيهية مميزة مستوحاة من ثقافتنا وأفكارنا.',
    'نؤمن إن الإبداع ما عنده حدود، وإن الألعاب السودانية ممكن تصل للاعبين في كل مكان.',
  ],
  comingSoonTitle: 'الجاي أحلى!',
  comingSoonText:
    'لسه البداية، وفي أفكار ومشاريع جديدة في الطريق. تابعونا عشان تكونوا أول من يعرف عن ألعابنا القادمة.',
  sponsorsTitle: 'خلّينا نكبر مع بعض',
  sponsorsParagraphs: [
    'عندك شركة أو علامة تجارية وعايز تصل لجمهور اللاعبين؟',
    'في SUDGAMEZ بنفتح الباب للتعاون مع الشركات والمؤسسات السودانية من خلال فرص الرعاية والإعلانات داخل ألعابنا وعلى منصاتنا الرقمية.',
    'خلّوا علامتكم التجارية تكون جزءاً من تجارب اللعب.',
  ],
  copyright: '© 2026 SUDGAMEZ – جميع الحقوق محفوظة.',
  socialChannels: [
    {
      id: 'facebook',
      name: 'SUDGAMEZ – Facebook',
      url: 'https://www.facebook.com/share/19mXGh8wQa/',
      placeholderLabel: 'الصفحة الرسمية لاستوديو SUDGAMEZ على فيسبوك',
      description: 'أخبار الاستوديو، كواليس التطوير، وإعلانات المشاريع القادمة.',
    },
    {
      id: 'facebook',
      name: 'BILLI – Facebook',
      url: 'https://www.facebook.com/share/19HHzrf2pn/',
      placeholderLabel: 'الصفحة الرسمية للعبة BILLI على فيسبوك',
      description: 'أخبار لعبة BILLI – تحدي البِلّي السوداني، التحديثات، ومجتمع اللاعبين.',
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      url: '', // أضف رابط قناة أو مجتمع واتساب الرسمي هنا لاحقاً
      placeholderLabel: 'مساحة جاهزة لإضافة رابط قناة WhatsApp الرسمية',
      description: 'تواصل مباشر مع مجتمع اللاعبين وتنبيهات النسخ الجديدة.',
    },
    {
      id: 'telegram',
      name: 'Telegram',
      url: '', // أضف رابط قناة تيليجرام الرسمية هنا لاحقاً
      placeholderLabel: 'مساحة جاهزة لإضافة رابط قناة Telegram الرسمية',
      description: 'ملفات التحديثات السريعة والتنبيهات الفورية للاعبين.',
    },
  ] as SocialChannel[],
};

export const BILLI_GAME = {
  title: 'BILLI – تحدي البِلّي السوداني',
  shortTitle: 'BILLI',
  arabicTitle: 'بِلّي',
  iconUrl: getAssetPath('assets/aistudio/file_00000000ca9c8210a2f45e9c0ff3bfcb_21c9bbb2.png'),
  // رابط تحميل ملف APK الرسمي للعبة BILLI
  apkDownloadUrl: 'https://pmrvhyjqrqtptwanzfix.supabase.co/storage/v1/object/public/billi-releases/billi-1.0.apk',
  facebookUrl: 'https://www.facebook.com/share/19HHzrf2pn/',
  platform: 'Android',
  descriptionParagraphs: [
    'رجّعنا ليكم متعة البِلّي، لكن المرة دي على موبايلك!',
    'بِلّي هي لعبة مستوحاة من لعبة البِلّي السودانية الشعبية، البنعرفها من أيام الطفولة واللمة مع الأصحاب.',
    'صوّب كرتك، اختار قوة واتجاه الضربة، ونافس خصمك في تحدي مليان مهارة وتركيز.',
    'العب واستمتع، وتحدى أصحابك، وعِش أجواء البِلّي السوداني بطريقة جديدة.',
  ],
  modesFromGame: [
    {
      name: 'فردي',
      detail: 'واجهة ذكية بتلعب معاك بنفس قوانين الحوش والفيزياء الحقيقية.',
    },
    {
      name: 'لاعبان',
      detail: 'اتحدى صاحبك جنبك على نفس الشاشة، وكل واحد يرمي بالدور.',
    },
    {
      name: 'واي فاي محلي',
      detail: 'العب ضد صاحبك على تلفونين عبر نقطة الاتصال بدون إنترنت.',
    },
    {
      name: 'خَرْد وتمرين',
      detail: 'طوّر زوايا الرمي أو خُش تحدي الخَرْد بمخزون ٣٠ بلّية.',
    },
  ],
  screenshots: [
    {
      url: getAssetPath('assets/aistudio/Screenshot_2026-12-15-05-40-19-950_com.billi.sudan_af4fd82b.jpg'),
      title: 'الشاشة الرئيسية – أجواء الحوش السوداني',
      caption: 'تصميم دافئ مستوحى من الحوش السوداني مع أزرار واضحة وسريعة.',
    },
    {
      url: getAssetPath('assets/aistudio/Screenshot_2026-12-15-05-40-26-997_com.billi.sudan_451dbb39.jpg'),
      title: 'أوضاع اللعب المتنوعة',
      caption: 'اختر بين اللعب الفردي، لاعبان، تمرين، واي فاي محلي، وتحدي الخَرْد.',
    },
    {
      url: getAssetPath('assets/aistudio/Screenshot_2026-12-15-05-40-39-704_com.billi.sudan_d00a60c4.jpg'),
      title: 'المتجر – الجِلّة والمظاهر',
      caption: 'تشكيلة مميزة من البِلّي مثل الجِلّة الأصلية، عين النيل، وياقوت الجِلّة.',
    },
  ] as GameScreenshot[],
};
