// SEO после сборки (28.10): sitemap.xml и разметка schema.org для поисковиков.
// Работает сам при каждой сборке (npm run build и npm run preview-build), страницы править не нужно:
//   • sitemap.xml — все страницы без noindex (копии Тильды «-tilda» и 404 в него не попадают);
//     у страниц, у которых есть английская пара (/en/…), — ссылки hreflang ru / en / x-default (13.12);
//   • английская главная: en.html переносится в en/index.html, чтобы адрес /en/ открывался и на Timeweb,
//     и на GitHub Pages (рядом лежат en/<страница>.html);
//   • хлебные крошки (BreadcrumbList) — берутся из блока крошек на странице;
//   • вопросы и ответы (FAQPage) — из блока «Что обычно спрашивают» (section.in-faq);
//   • тип страницы — услуга (Service), статья блога (BlogPosting) или курс (Course), см. PAGE_TYPES ниже.
// Разметка строится из текста, который уже есть на странице, поэтому всегда совпадает с ним
// (это требование Яндекса и Google). Данные о самой клинике (адреса, телефон, часы) — в layouts/Base.astro.
//
// Новая страница услуги: добавить её адрес в PAGE_TYPES.service, статьи блога и курсы определяются по началу адреса.
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync, renameSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const PAGE_TYPES = {
  service: [
    'cosmetology', 'injections', 'estetica', 'lazer',
    'volnewmer', 'rf', 'smas', 'lumecca', 'heleo4', 'mediostar', 'neogen', 'micro', 'lpg', 'lazer_aleksandrit', 'emsella',
    'botulino', 'biorevitalization', 'hand-biorevitalization', 'sfero', 'plazma',
    'clean', 'intim-piling', 'massage', 'lifting',
    'permanent', 'piercing', 'pedikur', 'orto',
    'mezoterapiya', 'konturnaya-plastika', 'lipolitiki', 'kollagenoterapiya', 'kollagenostimulyatory', 'nitevoy-lifting', 'ozonoterapiya', 'belaya-koza',
    'rubcy-posle-akne',
  ],
};

const CLINIC_ID = (site) => `${site}/#clinic`;

const text = (html) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&laquo;/g, '«')
    .replace(/&raquo;/g, '»')
    .replace(/\s+/g, ' ')
    .trim();

const meta = (html, name) => {
  const m = html.match(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`));
  return m ? text(m[1]) : '';
};

// <h1>Ботулинотерапия <span>коррекция мимических морщин</span></h1> → «Ботулинотерапия»
const h1Main = (html) => {
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  if (!m) return '';
  return text(m[1].replace(/<span[\s\S]*?<\/span>/g, '')) || text(m[1]);
};

const breadcrumbs = (html, url, site) => {
  const nav = html.match(/<nav[^>]*aria-label="(?:Хлебные крошки|Breadcrumbs)"[^>]*>([\s\S]*?)<\/nav>/);
  if (!nav) return null;
  const items = [...nav[1].matchAll(/<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => ({
    name: text(m[2]),
    item: new URL(m[1], site).href.replace(/\/$/, '') || site,
  }));
  const current = nav[1].match(/<span[^>]*aria-current="page"[^>]*>([\s\S]*?)<\/span>/);
  if (current) items.push({ name: text(current[1]), item: url });
  if (items.length < 2) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((x, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: x.name,
      item: x.item === site ? `${site}/` : x.item,
    })),
  };
};

const faq = (html) => {
  // Только блок вопросов (section.in-faq), не «Сведения об образовательной организации» (ed-info)
  const sec = html.match(/<section class="container in-faq"[^>]*>([\s\S]*?)<\/section>/);
  if (!sec) return null;
  const qa = [...sec[1].matchAll(/<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)]
    .map((m) => ({ q: text(m[1]), a: text(m[2].replace(/<p class="faq-links"[\s\S]*?<\/p>/g, '')) }))
    .filter((x) => x.q && x.a);
  if (!qa.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qa.map((x) => ({
      '@type': 'Question',
      name: x.q,
      acceptedAnswer: { '@type': 'Answer', text: x.a },
    })),
  };
};

const pageType = (fullSlug, html, url, site) => {
  // Английские страницы (en/…) размечаются так же, как русские, но с языком en
  const en = fullSlug.startsWith('en/');
  const slug = fullSlug.replace(/^en\//, '');
  const lang = en ? 'en' : 'ru';
  const name = h1Main(html);
  const description = meta(html, 'description');
  const image = meta(html, 'og:image');
  const provider = { '@type': 'MedicalClinic', '@id': CLINIC_ID(site), name: en ? 'A&J Aesthetic Cosmetology Clinic' : 'Клиника эстетической косметологии A&J', url: en ? `${site}/en/` : `${site}/` };

  if (PAGE_TYPES.service.includes(slug)) {
    return {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name,
      serviceType: name,
      description,
      url,
      image,
      provider,
      areaServed: { '@type': 'City', name: en ? 'Murmansk' : 'Мурманск' },
      inLanguage: lang,
    };
  }
  if (slug.startsWith('blog-')) {
    // «Отвечает Валерия Смыкова, главный врач клиники…» — автор с самой страницы
    const by = html.match(/class="bp-hero__author"[^>]*>([\s\S]*?)<\/p>/);
    const [, person, job] = (by ? text(by[1]) : '').match(/^(?:Отвечает|Answered by)\s+([^,]+),\s*(.+)$/) || [];
    return {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: text(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || name),
      description,
      url,
      mainEntityOfPage: url,
      image,
      inLanguage: lang,
      author: person
        ? { '@type': 'Person', name: person.trim(), jobTitle: job.trim(), worksFor: { '@id': CLINIC_ID(site) } }
        : provider,
      publisher: provider,
    };
  }
  if (slug.startsWith('education-')) {
    return {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name,
      description,
      url,
      inLanguage: lang,
      provider: { '@type': 'Organization', name: en ? 'A&J Clinic Training Centre' : 'Учебный центр клиники A&J', sameAs: `${site}/education` },
    };
  }
  return null;
};

// Дата последнего изменения страницы для sitemap — из истории git (если git недоступен, дата сборки)
const lastmod = (root, slug) => {
  // Страницы врачей собираются из одного шаблона и data/doctors.ts
  const src = slug.startsWith('vrach-') ? 'src/pages/[doctor].astro src/data/doctors.ts' : slug === 'en/index' ? 'src/pages/en/index.astro' : `src/pages/${slug}.astro`;
  try {
    const d = execSync(`git log -1 --format=%cs -- ${src.split(' ').map((p) => `"${p}"`).join(' ')}`, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
    if (d) return d;
  } catch {}
  return new Date().toISOString().slice(0, 10);
};

export default function seo() {
  let site;
  let root;
  return {
    name: 'clinic-aj-seo',
    hooks: {
      'astro:config:done': ({ config }) => {
        site = config.site.replace(/\/$/, '');
        root = fileURLToPath(config.root);
      },
      'astro:build:done': ({ dir }) => {
        const out = fileURLToPath(dir);
        const urls = [];
        // Английская главная: en.html → en/index.html (адрес /en/)
        if (existsSync(join(out, 'en.html'))) {
          mkdirSync(join(out, 'en'), { recursive: true });
          renameSync(join(out, 'en.html'), join(out, 'en', 'index.html'));
        }
        const enDir = join(out, 'en');
        const files = [
          ...readdirSync(out).filter((n) => n.endsWith('.html')),
          ...(existsSync(enDir) ? readdirSync(enDir).filter((n) => n.endsWith('.html')).map((n) => `en/${n}`) : []),
        ].sort();
        for (const file of files) {
          const slug = file.slice(0, -5);
          const path = join(out, file);
          let html = readFileSync(path, 'utf8');
          const url = slug === 'index' ? `${site}/` : slug === 'en/index' ? `${site}/en/` : `${site}/${slug}`;
          // noindex у самой страницы (проп noindex в Base.astro); на тестовой копии noindex стоит везде, его не учитываем
          const noindex = /<html[^>]*data-page-noindex/.test(html) || (process.env.PUBLIC_NOINDEX !== '1' && /<meta name="robots" content="noindex/.test(html));

          if (slug !== '404' && !noindex) urls.push({ url, lastmod: lastmod(root, slug) });
          // Копии Тильды и 404 не размечаем: их нет в поиске
          if (slug === '404' || /-tilda$/.test(slug)) continue;
          const typeSlug = slug === 'en/index' ? 'en/' : slug;

          // Если страница уже размечена сама (проп jsonLd в Base.astro), такой же тип второй раз не добавляем
          const has = (type) => new RegExp(`"@type":(\\[[^\\]]*)?"${type}"`).test(html);
          const blocks = [breadcrumbs(html, url, site), pageType(typeSlug, html, url, site), faq(html)]
            .filter(Boolean)
            .filter((b) => !has(b['@type']));
          if (!blocks.length) continue;
          const tags = blocks
            .map((b) => `<script type="application/ld+json">${JSON.stringify(b).replace(/</g, '\\u003c')}</script>`)
            .join('');
          html = html.replace('</head>', `${tags}</head>`);
          writeFileSync(path, html);
        }

        // Главная — первой
        urls.sort((a, b) => (a.url === `${site}/` ? -1 : b.url === `${site}/` ? 1 : 0));
        // Пары страниц RU ↔ EN: https://clinic-aj.ru/lpg ↔ https://clinic-aj.ru/en/lpg, главная ↔ /en/
        const all = new Set(urls.map((u) => u.url));
        const enOf = (u) => (u === `${site}/` ? `${site}/en/` : u.replace(site, `${site}/en`));
        const ruOf = (u) => (u === `${site}/en/` ? `${site}/` : u.replace(`${site}/en/`, `${site}/`));
        const alts = (u) => {
          const isEn = u.startsWith(`${site}/en/`);
          const ru = isEn ? ruOf(u) : u;
          const en = isEn ? u : enOf(u);
          if (!all.has(ru) || !all.has(en)) return '';
          return [['ru', ru], ['en', en], ['x-default', ru]]
            .map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${h}"/>`)
            .join('');
        };
        const xml =
          '<?xml version="1.0" encoding="UTF-8"?>\n' +
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
          urls.map((u) => `  <url><loc>${u.url}</loc><lastmod>${u.lastmod}</lastmod>${alts(u.url)}</url>`).join('\n') +
          '\n</urlset>\n';
        writeFileSync(join(out, 'sitemap.xml'), xml);
        console.log(`SEO: sitemap.xml (${urls.length} страниц), разметка schema.org добавлена`);
      },
    },
  };
}
