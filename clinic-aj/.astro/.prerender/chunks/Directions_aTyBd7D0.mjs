import { T as createComponent, f as doctors, i as $$SiteSearch, w as createAstro } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$DoctorCard } from "./DoctorCard_DSBWV4U_.mjs";
// source/src/data/directions.ts
var directions = [
	{
		href: "/cosmetology",
		title: "Аппаратная косметология",
		text: "RF- и SMAS-лифтинг, лазеры, LED-терапия, LPG-массаж и другие аппараты."
	},
	{
		href: "/injections",
		title: "Инъекционная косметология",
		text: "Ботулинотерапия, биоревитализация, контурная пластика, плазмолифтинг."
	},
	{
		href: "/estetica",
		title: "Эстетическая косметология",
		text: "Массажи, пилинги и чистки лица."
	},
	{
		href: "/lazer",
		title: "Лазерная эпиляция",
		text: "Удаление нежелательных волос на аппаратах клиники."
	},
	{
		href: "/emsella",
		title: "Тазовое дно",
		text: "Укрепление мышц тазового дна на аппарате BTL Emsella."
	},
	{
		href: "/permanent",
		title: "Перманентный макияж",
		text: "Процедуры перманентного макияжа."
	},
	{
		href: "/piercing",
		title: "Прокол ушей",
		text: "Прокол мочек ушей по системе Inverness для детей и взрослых."
	},
	{
		href: "/pedikur",
		title: "Подология и педикюр",
		text: "Гигиенический педикюр и приём подолога."
	}
];
// source/src/components/PageDoctors.astro
createAstro("https://clinic-aj.ru");
var $$PageDoctors = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PageDoctors;
	const norm = (p) => p.replace(/\.html$/, "").replace(/\/+$/, "").replace(/^.*\/(?=[^/]+$)/, "/") || "/";
	const here = norm(Astro.props.path ?? Astro.url.pathname);
	const SKIP = ["/education"];
	const isDirection = directions.some((d) => norm(d.href) === here);
	const list = SKIP.includes(here) ? [] : doctors.filter((d) => d.services?.some((s) => norm(s.href.split("#")[0]) === here));
	return renderTemplate`${list.length > 0 && renderTemplate`${maybeRenderHead($$result)}<section class="container pd" aria-labelledby="pd-title" data-astro-cid-3fs3p2ty> <p class="pd__eyebrow" data-astro-cid-3fs3p2ty>Специалисты</p> <h2 class="pd__title" id="pd-title" data-astro-cid-3fs3p2ty>${isDirection ? "Специалисты направления" : "Кто проводит процедуру"}</h2> <ul class="pd__grid" data-astro-cid-3fs3p2ty> ${list.map((d) => renderTemplate`${renderComponent($$result, "DoctorCard", $$DoctorCard, {
		"doctor": d,
		"headingLevel": "h3",
		"data-astro-cid-3fs3p2ty": true
	})}`)} </ul> <p class="pd__all" data-astro-cid-3fs3p2ty><a href="/vrachi" data-astro-cid-3fs3p2ty>Все специалисты клиники →</a></p> </section>`}`;
}, "/home/user/project/clinic-aj/source/src/components/PageDoctors.astro", void 0);
// source/src/components/Directions.astro
createAstro("https://clinic-aj.ru");
var $$Directions = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Directions;
	const { current, search = true } = Astro.props;
	const list = directions.filter((d) => d.href !== current);
	return renderTemplate`${renderComponent($$result, "PageDoctors", $$PageDoctors, { "data-astro-cid-lrkjkzyk": true })} ${maybeRenderHead($$result)}<section class="container dr" aria-labelledby="dr-title" data-astro-cid-lrkjkzyk> <div class="dr__head" data-astro-cid-lrkjkzyk> <div data-astro-cid-lrkjkzyk> <p class="dr__eyebrow" data-astro-cid-lrkjkzyk>Другие направления</p> <h2 class="dr__title" id="dr-title" data-astro-cid-lrkjkzyk>Что ещё мы делаем в клинике</h2> </div> ${search && renderTemplate`<div class="dr__search" data-astro-cid-lrkjkzyk> ${renderComponent($$result, "SiteSearch", $$SiteSearch, {
		"class": "ssearch--compact",
		"id": "site-search-dr",
		"placeholder": "Процедура, аппарат или врач",
		"data-astro-cid-lrkjkzyk": true
	})} </div>`} </div> <ul class="dr__list" data-astro-cid-lrkjkzyk> ${list.map((d) => renderTemplate`<li data-astro-cid-lrkjkzyk> <a class="dr__card"${addAttribute(d.href, "href")} data-astro-cid-lrkjkzyk> <span class="dr__name" data-astro-cid-lrkjkzyk>${d.title}</span> <span class="dr__text" data-astro-cid-lrkjkzyk>${d.text}</span> <span class="dr__go" aria-hidden="true" data-astro-cid-lrkjkzyk>→</span> </a> </li>`)} <!-- Здесь перечислены не все направления — последняя карточка ведёт к полному списку на главной (владелец 19.11) --> <li data-astro-cid-lrkjkzyk> <a class="dr__card dr__card--all" href="/#uslugi" data-astro-cid-lrkjkzyk> <span class="dr__name" data-astro-cid-lrkjkzyk>Все направления</span> <span class="dr__text" data-astro-cid-lrkjkzyk>Полный список услуг клиники на&nbsp;главной странице.</span> <span class="dr__go" aria-hidden="true" data-astro-cid-lrkjkzyk>→</span> </a> </li> </ul> </section>`;
}, "/home/user/project/clinic-aj/source/src/components/Directions.astro", void 0);
export { $$Directions as t };
