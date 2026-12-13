// Английская версия сайта (/en/…), 13.12.
// • Русская версия — основная, адреса без префикса: /, /lpg, /smas …
// • Английская — те же адреса с префиксом /en: /en/, /en/lpg …
// • Английская страница — отдельный файл в src/pages/en/ с тем же именем, что и русская
//   (src/pages/lpg.astro → src/pages/en/lpg.astro). Больше ничего регистрировать не нужно:
//   hreflang, переключатель RU / EN и sitemap находят пару сами по списку файлов ниже.
// • Пока у страницы нет английской пары, переключатель EN ведёт на английскую главную,
//   а hreflang на такой странице не ставится (Google требует, чтобы ссылки были взаимными).

export type Lang = 'ru' | 'en';

// Список английских страниц собирается из файлов src/pages/en/*.astro
const enFiles = import.meta.glob('../pages/en/**/*.astro');
const EN_SLUGS = new Set(
  Object.keys(enFiles).map((p) => p.replace(/^\.\.\/pages\/en\//, '').replace(/\.astro$/, '').replace(/(^|\/)index$/, '')),
);

/** Язык страницы по адресу */
export const getLang = (url: URL): Lang => (/^\/en(\/|\.html$|$)/.test(url.pathname) ? 'en' : 'ru');

/** «/en/lpg.html» → «lpg», «/» → «», «/index.html» → «» */
export const slugOf = (pathname: string) =>
  pathname
    .replace(/^\/en(?=\/|\.html$|$)/, '')
    .replace(/\.html$/, '')
    .replace(/^\/+|\/+$/g, '')
    .replace(/(^|\/)index$/, '');

export const hasEn = (slug: string) => EN_SLUGS.has(slug);

export const ruPath = (slug: string) => (slug ? `/${slug}` : '/');
export const enPath = (slug: string) => (slug ? `/en/${slug}` : '/en/');

/** Адреса страницы на обоих языках; en = null, если английской версии ещё нет */
export const alternates = (url: URL) => {
  const slug = slugOf(url.pathname);
  return { slug, ru: ruPath(slug), en: hasEn(slug) ? enPath(slug) : null };
};

/**
 * Ссылка внутри сайта на нужном языке: на английской странице «/lpg» → «/en/lpg»,
 * если английская версия есть, иначе остаётся русская. «/#contact» → «/en/#contact».
 */
export const localize = (href: string, lang: Lang) => {
  if (lang === 'ru' || !href.startsWith('/') || href.startsWith('//') || href.startsWith('/en/')) return href;
  const m = href.match(/^\/([^#?]*)([#?].*)?$/);
  if (!m) return href;
  const [, slug, rest = ''] = m;
  return hasEn(slug) ? enPath(slug) + rest : href;
};

/** Общие надписи шапки, меню, подвала, контактов и плашки cookie */
export const ui = {
  ru: {
    home: 'A&J — на главную',
    logoAlt: 'A&J — медицина, косметология',
    mainMenu: 'Основное меню',
    book: 'Записаться',
    search: 'Поиск по сайту',
    closeSearch: 'Закрыть поиск',
    a11y: 'Версия для слабовидящих',
    a11yShort: 'Для слабовидящих',
    openMenu: 'Открыть меню',
    menu: 'Меню',
    closeMenu: 'Закрыть меню',
    vk: 'ВКонтакте',
    langLabel: 'Язык сайта',
    // Подвал (пункты меню и подвала на русском — в data/site.ts и Footer.astro)
    footerLogoAlt: 'A&J — эстетическая косметология',
    footerNote: 'Все фото, видео и другие персональные данные, размещены на сайте с разрешением, условий запрета не установлено.',
    sections: 'Разделы',
    documents: 'Документы',
    developer: 'Разработка и маркетинговая поддержка',
    // Плашка cookie
    cookieRegion: 'Уведомление о файлах cookie',
    cookieText: 'Мы используем файлы cookie для анализа посещаемости сайта. Подробнее:',
    cookiePolicy: 'Политика конфиденциальности',
    cookieOk: 'Понятно',
  },
  en: {
    home: 'A&J — home page',
    logoAlt: 'A&J — medicine, cosmetology',
    mainMenu: 'Main menu',
    nav: [
      { label: 'Services', href: '/#uslugi' },
      { label: 'About', href: '/#about' },
      { label: 'Doctors', href: '/vrachi' },
      { label: 'Offers', href: '/sale' },
      { label: 'Contacts', href: '/#contact' },
    ],
    book: 'Book now',
    search: 'Search the site',
    closeSearch: 'Close search',
    a11y: 'Low vision version',
    a11yShort: 'Low vision',
    openMenu: 'Open menu',
    menu: 'Menu',
    closeMenu: 'Close menu',
    vk: 'VK',
    langLabel: 'Site language',
    footerNav: [
      { label: 'Services', href: '/#uslugi' },
      { label: 'About the clinic', href: '/#about' },
      { label: 'Our doctors', href: '/vrachi' },
      { label: 'Patient guides', href: '/instructions' },
      { label: 'Training centre', href: '/education' },
      { label: 'Ask a question', href: '/#contact', underline: true },
    ],
    footerLogoAlt: 'A&J — aesthetic cosmetology',
    footerNote: 'All photos, videos and other personal data are published on the site with permission; no restrictions have been set.',
    sections: 'Sections',
    documents: 'Documents (in Russian)',
    developer: 'Development and marketing support',
    cookieRegion: 'Cookie notice',
    cookieText: 'We use cookies to analyse site traffic. Learn more:',
    cookiePolicy: 'Privacy policy (in Russian)',
    cookieOk: 'OK',
  },
} as const;

/** Юридические документы есть только на русском — на английских страницах подписываем их по-английски */
export const legalLabelsEn: Record<string, string> = {
  '/license': 'Medical licence',
  '/policy': 'Privacy policy',
  '/rules': 'Clinic rules',
  '/agreement': 'Consent to personal data processing',
  '/rights': 'Patients’ rights and obligations',
};

/** Адреса филиалов по-английски (порядок как в site.branches) */
export const branchAddressEn = [
  'Murmansk, 28 Karla Libknekhta St, 4th floor, office 411',
  'Murmansk, 5/23 Vorovskogo St, 4th floor, office 413',
  'Murmansk, 97/3 Kolsky Ave',
];

export const scheduleEn = 'Daily from 9:00 to 21:00, no days off';
