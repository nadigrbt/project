import { E as __exportAll, S as site, T as createComponent, a as $$Base, r as $$Header, t as $$Footer } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Directions } from "./Directions_aTyBd7D0.mjs";
// source/src/pages/sale.astro
var sale_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Sale,
	file: () => $$file,
	url: () => $$url
});
var $$Sale = createComponent(($$result, $$props, $$slots) => {
	const promos = [
		{
			id: "lumecca",
			tag: "Для тех, кто впервые делает Lumecca у нас",
			title: "Lumecca",
			lead: "IPL-фотоомоложение: свет воздействует на пигмент и поверхностные сосуды. Помогает работать с пигментацией и сосудистой сеткой.",
			bullets: [
				"Лицо",
				"Лицо и шея",
				"Лицо, шея и декольте"
			],
			prices: [
				["Лицо", "7 000 ₽"],
				["Лицо + шея", "10 500 ₽"],
				["Лицо + шея + декольте", "13 000 ₽"]
			],
			href: "/lumecca",
			hrefText: "О фотоомоложении Lumecca →"
		},
		{
			id: "lipolytic",
			tag: "Тело",
			title: "Липолитик + HELEO4",
			lead: "Коррекция локального объёма и восстановление кожи. Липолитик применяется для коррекции контура: зону и объём работы определяет специалист. HELEO4 — фотобиомодуляция на ту же зону тела, помогает в восстановлении тканей после инъекций.",
			prices: [[
				"Комплекс",
				"8 500 ₽",
				"10 500 ₽"
			]],
			href: "/lipolitiki",
			hrefText: "О липолитиках →"
		},
		{
			id: "viscoline",
			tag: "Новинка в A&J",
			title: "VISCOLINE HYDRO + Peach Peel",
			lead: "VISCOLINE HYDRO — биоревитализант с чистой гиалуроновой кислотой 14 мг/мл для интенсивного увлажнения. Peach Peel — пилинг, который помогает очистить кожу от избытка ороговевших клеток, сделать её более гладкой.",
			prices: [[
				"Комплекс",
				"13 500 ₽",
				"16 400 ₽"
			]],
			href: "/biorevitalization",
			hrefText: "О биоревитализации →"
		},
		{
			id: "bellarti-lumecca",
			tag: "Комплекс",
			title: "Bellarti + Lumecca",
			lead: "В комплекс входят Lumecca на лицо и один препарат Bellarti на выбор специалиста. Lumecca работает с пятнами и сосудистыми проявлениями, препарат подбирается под дополнительную задачу.",
			items: [{
				name: "Bellarti Vita / Vita Plus",
				text: "увлажнение и антиоксидантная защита для обезвоженной, тусклой кожи."
			}, {
				name: "Bellarti Amino Plus",
				text: "гиалуроновая кислота и аминокислоты для поддержки плотности и эластичности кожи."
			}],
			prices: [[
				"Комплекс",
				"21 500 ₽",
				"25 500 ₽"
			]]
		},
		{
			id: "white-goat",
			tag: "Лицо, шея и декольте",
			title: "Протокол «Белая коза»",
			lead: "Комплексная процедура сразу для нескольких зон. Используются три препарата Bellarti, каждый для своей зоны. Подходит для запроса на улучшение тургора и более гладкую, увлажнённую кожу.",
			items: [
				{
					name: "Vita",
					text: "верхняя треть лица и область вокруг глаз: увлажнение тонкой кожи, уменьшение тусклости."
				},
				{
					name: "Nucleo 7.5",
					text: "средняя и нижняя треть лица: полинуклеотиды поддерживают восстановление и обновление кожи."
				},
				{
					name: "Amino Plus",
					text: "шея и декольте: работа с плотностью кожи за счёт увлажнения."
				}
			],
			prices: [["Комплекс", "35 500 ₽"]],
			wide: true
		}
	];
	const contra = [
		"беременность и грудное вскармливание",
		"воспаление, инфекция или высыпания в зоне процедуры",
		"онкологические заболевания",
		"аллергия на компоненты препаратов",
		"свежий загар и повреждения кожи (для светового воздействия)",
		"обострение хронических заболеваний"
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Акции месяца на косметологию в Мурманске — клиника A&J",
		"description": "Акции месяца на косметологию в Мурманске в клинике A&J: фотоомоложение Lumecca, комплексы с биоревитализацией и другие предложения. Запись: 78-70-30",
		"data-astro-cid-vglmuvao": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero" data-astro-cid-vglmuvao> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-vglmuvao": true })} <div class="container" data-astro-cid-vglmuvao> <nav class="cs-crumbs" aria-label="Хлебные крошки" data-astro-cid-vglmuvao> <a href="/" data-astro-cid-vglmuvao>Главная</a><span aria-hidden="true" data-astro-cid-vglmuvao>/</span><span aria-current="page" data-astro-cid-vglmuvao>Акции</span> </nav> </div> <div class="container sl-hero" data-astro-cid-vglmuvao> <p class="cs-eyebrow" data-astro-cid-vglmuvao>Специальные предложения</p> <h1 class="cs-hero__title" data-astro-cid-vglmuvao>Акции октября</h1> <p class="cs-hero__lead" data-astro-cid-vglmuvao>Комплексы процедур для лица и тела на специальных условиях. Актуально до конца месяца. Подберём подходящую процедуру на консультации.</p> <div class="cs-actions" data-astro-cid-vglmuvao> <a class="cs-btn" href="#contact" data-astro-cid-vglmuvao>Записаться на консультацию</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")} data-astro-cid-vglmuvao> <span class="cs-phone__label" data-astro-cid-vglmuvao>или позвоните</span> <span class="cs-phone__num" data-astro-cid-vglmuvao>${site.phone.display}</span> </a> </div> </div> </section> <main data-astro-cid-vglmuvao> <section class="cs-devices" data-astro-cid-vglmuvao> <div class="container" data-astro-cid-vglmuvao> <div class="sl-note" data-astro-cid-vglmuvao> <strong data-astro-cid-vglmuvao>Акции действуют до конца октября</strong> <span data-astro-cid-vglmuvao>${"Условия и запись уточняйте у администратора."} Имеются противопоказания. Необходима консультация специалиста.</span> </div> <ol class="sl-rows" data-astro-cid-vglmuvao> ${promos.map((p, i) => renderTemplate`<li class="sl-row"${addAttribute(p.id, "id")} data-astro-cid-vglmuvao> <div class="sl-row__head" data-astro-cid-vglmuvao> <span class="sl-row__num" data-astro-cid-vglmuvao>${String(i + 1).padStart(2, "0")}</span> <p class="sl-row__tag" data-astro-cid-vglmuvao>${p.tag}</p> <h2 data-astro-cid-vglmuvao>${p.title}</h2> </div> <div class="sl-row__body" data-astro-cid-vglmuvao> <p data-astro-cid-vglmuvao>${p.lead}</p> ${p.items && renderTemplate`<ul data-astro-cid-vglmuvao>${p.items.map((it) => renderTemplate`<li data-astro-cid-vglmuvao><strong data-astro-cid-vglmuvao>${it.name}</strong> — ${it.text}</li>`)}</ul>`} ${!p.items && p.bullets && renderTemplate`<ul data-astro-cid-vglmuvao>${p.bullets.map((bl) => renderTemplate`<li data-astro-cid-vglmuvao>${bl}</li>`)}</ul>`} ${renderTemplate`<div class="sl-prices" data-astro-cid-vglmuvao> ${p.prices.map(([label, price, old]) => renderTemplate`<div data-astro-cid-vglmuvao><span data-astro-cid-vglmuvao>${label}</span><span data-astro-cid-vglmuvao>${old && renderTemplate`<s data-astro-cid-vglmuvao>${old}</s>`}${price}</span></div>`)} </div>`} <div class="sl-row__links" data-astro-cid-vglmuvao> <a href="#contact" data-astro-cid-vglmuvao>Записаться на консультацию →</a> ${p.href && renderTemplate`<a${addAttribute(p.href, "href")} data-astro-cid-vglmuvao>${p.hrefText}</a>`} </div> </div> </li>`)} </ol> </div> </section> <section class="container cs-med" data-astro-cid-vglmuvao> <div class="cs-med__card" data-astro-cid-vglmuvao> <h2 data-astro-cid-vglmuvao>Когда процедуры могут быть невозможны</h2> <ul data-astro-cid-vglmuvao> ${contra.map((c) => renderTemplate`<li data-astro-cid-vglmuvao>${c}</li>`)} </ul> <p data-astro-cid-vglmuvao>Это общий перечень: у каждой процедуры и препарата он свой. Имеются противопоказания. Необходима консультация специалиста.</p> </div> <div class="cs-med__card cs-med__card--alt" data-astro-cid-vglmuvao> <h2 data-astro-cid-vglmuvao>Подробнее о процедурах</h2> <p class="in-cross__text" data-astro-cid-vglmuvao>Все направления клиники и описания процедур собраны на отдельных страницах.</p> <p class="in-cross__links" data-astro-cid-vglmuvao> <a href="/cosmetology" data-astro-cid-vglmuvao>Аппаратная косметология →</a> <a href="/injections" data-astro-cid-vglmuvao>Инъекционная косметология →</a> <a href="/estetica" data-astro-cid-vglmuvao>Эстетическая косметология →</a> </p> </div> </section> ${renderComponent($$result, "Directions", $$Directions, { "data-astro-cid-vglmuvao": true })} <section class="cs-cta" data-astro-cid-vglmuvao> <div class="container cs-cta__inner" data-astro-cid-vglmuvao> <div data-astro-cid-vglmuvao> <h2 class="cs-cta__title" data-astro-cid-vglmuvao>Хотите воспользоваться акцией?</h2> <p class="cs-cta__sub" data-astro-cid-vglmuvao>Запишитесь онлайн, мы уточним детали и подберём время.</p> <p class="cs-cta__warn" data-astro-cid-vglmuvao>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-vglmuvao>Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-vglmuvao": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-vglmuvao": true })} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/sale.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/sale.astro";
var $$url = "/sale.html";
// \0virtual:astro:page:src/pages/sale@_@astro
var page = () => sale_exports;
export { page };
