import { E as __exportAll, S as site, T as createComponent, a as $$Base, i as $$SiteSearch, t as $$Footer } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { a as $$Hero, i as $$Promo, n as $$Education, r as $$Services, t as $$Gallery } from "./Gallery_B91sfmEz.mjs";
import { t as $$About } from "./About_DgiAxMeP.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Faq } from "./Faq_C0z95gw1.mjs";
// source/src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const faq = [
		{
			q: "Где находится клиника A&J в Мурманске?",
			a: "У клиники три филиала: улица Карла Либкнехта, 28 (4 этаж, кабинет 411), улица Воровского, 5/23 (4 этаж, кабинет 413), и Кольский проспект, 97/3. Адреса на карте — в разделе «Контакты» внизу страницы."
		},
		{
			q: "Какой режим работы клиники?",
			a: `${site.schedule}.`
		},
		{
			q: "Как записаться на приём?",
			a: "Онлайн через кнопку «Записаться онлайн» или по номеру 78-70-30. Администратор поможет выбрать процедуру, специалиста и удобный филиал."
		},
		{
			q: "Есть ли у клиники медицинская лицензия?",
			a: `Да. ${site.legalName} (клиника A&J) работает по лицензии на медицинскую деятельность № ${site.license}.`,
			links: [{
				href: "/license",
				label: "Лицензия клиники"
			}]
		},
		{
			q: "Какие услуги есть в клинике?",
			a: "Аппаратная и инъекционная косметология, лазерная эпиляция, эстетическая косметология (чистки, пилинги, массаж), укрепление мышц тазового дна на кресле BTL Emsella, перманентный макияж, прокол ушей, подология и педикюр, индивидуальные ортопедические стельки.",
			links: [
				{
					href: "/cosmetology",
					label: "Аппаратная косметология"
				},
				{
					href: "/injections",
					label: "Инъекционная косметология"
				},
				{
					href: "/lazer",
					label: "Лазерная эпиляция"
				},
				{
					href: "/estetica",
					label: "Эстетическая косметология"
				},
				{
					href: "/pedikur",
					label: "Подология"
				},
				{
					href: "/orto",
					label: "Ортопедические стельки"
				},
				{
					href: "/vrachi",
					label: "Врачи клиники"
				}
			]
		},
		{
			q: "Где почитать ответы врача о процедурах?",
			a: "В блоге клиники: главный врач Валерия Смыкова отвечает на частые вопросы пациентов.",
			links: [
				{
					href: "/blog",
					label: "Блог клиники"
				},
				{
					href: "/blog-botulino",
					label: "Сколько держится ботулотоксин"
				},
				{
					href: "/blog-lazer",
					label: "Автозагар и лазерная эпиляция"
				},
				{
					href: "/blog-ems1",
					label: "Emsella при эндометриозе"
				}
			]
		},
		{
			q: "Можно ли пройти обучение в клинике?",
			a: "Да, при клинике работает учебный центр: курсы «Косметолог-эстетист», «Сестринское дело в косметологии», педикюр с введением в подологию и курс для мастеров маникюра.",
			links: [
				{
					href: "/education",
					label: "Учебный центр"
				},
				{
					href: "/education-cosmetic",
					label: "Косметолог-эстетист"
				},
				{
					href: "/education-ses",
					label: "Сестринское дело в косметологии"
				},
				{
					href: "/education-ped",
					label: "Курс педикюра"
				},
				{
					href: "/education-man",
					label: "Курс для мастеров маникюра"
				}
			]
		}
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Клиника косметологии и дерматологии A&J в Мурманске",
		"description": "Медицинская лицензия, специалисты с медицинским образованием, современные аппараты и сертифицированные препараты. Три адреса в Мурманске. Запись: 78-70-30",
		"ogTitle": "Медицинская клиника и эстетическая косметология A&J",
		"ogDescription": "Медицина и косметология в Мурманске. Специалисты с медицинским образованием. Лицензионное современное оборудование",
		"data-astro-cid-lcdefpme": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<main data-astro-cid-lcdefpme> ${renderComponent($$result, "Hero", $$Hero, { "data-astro-cid-lcdefpme": true })} ${renderComponent($$result, "Promo", $$Promo, { "data-astro-cid-lcdefpme": true })} <!-- Поиск по сайту (18.11, по просьбе владельца — перед «Нашими услугами») --> <section class="home-search" aria-label="Поиск по сайту" data-astro-cid-lcdefpme> <div class="container" data-astro-cid-lcdefpme>${renderComponent($$result, "SiteSearch", $$SiteSearch, { "data-astro-cid-lcdefpme": true })}</div> </section> ${renderComponent($$result, "Services", $$Services, { "data-astro-cid-lcdefpme": true })} ${renderComponent($$result, "Education", $$Education, { "data-astro-cid-lcdefpme": true })} ${renderComponent($$result, "Gallery", $$Gallery, { "data-astro-cid-lcdefpme": true })} ${renderComponent($$result, "About", $$About, { "data-astro-cid-lcdefpme": true })} ${renderComponent($$result, "Faq", $$Faq, {
		"items": faq,
		"data-astro-cid-lcdefpme": true
	})} ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-lcdefpme": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-lcdefpme": true })} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/index.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/index.astro";
// \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
export { page };
