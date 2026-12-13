import { E as __exportAll, S as site, T as createComponent, a as $$Base, r as $$Header, t as $$Footer } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
// source/src/pages/blog.astro
var blog_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Blog,
	file: () => $$file,
	url: () => $$url
});
var $$Blog = createComponent(($$result, $$props, $$slots) => {
	const posts = [
		{
			slug: "blog-morpheus-8",
			tag: "Morpheus 8",
			title: "Morpheus 8: почему одной пациентке процедура даёт отличный результат, а другой мы её не рекомендуем?"
		},
		{
			slug: "blog-otechnyy-tip-stareniya",
			tag: "Отёчно-деформационный тип старения",
			title: "Отёчно-деформационный тип старения. Профилактика в 30 лет."
		},
		{
			slug: "blog-lazer",
			tag: "Автозагар и лазерная эпиляция",
			title: "Почему нельзя пользоваться автозагаром перед лазерной эпиляцией",
			href: "/cosmetology",
			hrefText: "Об аппаратной косметологии →"
		},
		{
			slug: "blog-botulino",
			tag: "Ботулинотерапия",
			title: "Сколько держится ботулотоксин? И почему у всех он держится по-разному?",
			href: "/botulino",
			hrefText: "О ботулинотерапии →"
		},
		{
			slug: "blog-ems1",
			tag: "BTL EMSELLA",
			title: "Можно ли проходить процедуры на аппарате BTL EMSELLA при эндометриозе или аденомиозе?",
			href: "/cosmetology",
			hrefText: "Об аппаратной косметологии →"
		}
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Блог клиники A&J: главный врач отвечает на вопросы о процедурах",
		"description": "Блог клиники A&J в Мурманске: главный врач Валерия Смыкова простым языком отвечает на частые вопросы о ботулинотерапии, лазерной эпиляции и Emsella.",
		"data-astro-cid-nzwlcmrj": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero" data-astro-cid-nzwlcmrj> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-nzwlcmrj": true })} <div class="container" data-astro-cid-nzwlcmrj> <nav class="cs-crumbs" aria-label="Хлебные крошки" data-astro-cid-nzwlcmrj> <a href="/" data-astro-cid-nzwlcmrj>Главная</a><span aria-hidden="true" data-astro-cid-nzwlcmrj>/</span><span aria-current="page" data-astro-cid-nzwlcmrj>Блог</span> </nav> </div> <div class="container sl-hero" data-astro-cid-nzwlcmrj> <p class="cs-eyebrow" data-astro-cid-nzwlcmrj>Вы спрашиваете — мы отвечаем</p> <h1 class="cs-hero__title" data-astro-cid-nzwlcmrj>Блог клиники</h1> <p class="cs-hero__lead" data-astro-cid-nzwlcmrj>Небольшие статьи с ответами простым языком на частые вопросы о процедурах. Если не нашли свой вопрос, задайте его на консультации.</p> <div class="cs-actions" data-astro-cid-nzwlcmrj> <a class="cs-btn" href="#contact" data-astro-cid-nzwlcmrj>Записаться на консультацию</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")} data-astro-cid-nzwlcmrj> <span class="cs-phone__label" data-astro-cid-nzwlcmrj>или позвоните</span> <span class="cs-phone__num" data-astro-cid-nzwlcmrj>${site.phone.display}</span> </a> </div> </div> </section> <main data-astro-cid-nzwlcmrj> <section class="cs-devices" data-astro-cid-nzwlcmrj> <div class="container" data-astro-cid-nzwlcmrj> <ol class="sl-rows" data-astro-cid-nzwlcmrj> ${posts.map((p, i) => renderTemplate`<li class="sl-row"${addAttribute(p.slug, "id")} data-astro-cid-nzwlcmrj> <div class="sl-row__head" data-astro-cid-nzwlcmrj> <span class="sl-row__num" data-astro-cid-nzwlcmrj>${String(i + 1).padStart(2, "0")}</span> <p class="sl-row__tag" data-astro-cid-nzwlcmrj>${p.tag}</p> <h2 data-astro-cid-nzwlcmrj>${p.title}</h2> <div class="sl-row__links" data-astro-cid-nzwlcmrj> <a${addAttribute(`/${p.slug}`, "href")} data-astro-cid-nzwlcmrj>Читать статью →</a> ${p.href && renderTemplate`<a${addAttribute(p.href, "href")} data-astro-cid-nzwlcmrj>${p.hrefText}</a>`} </div> </div> </li>`)} </ol> </div> </section> <section class="cs-cta" data-astro-cid-nzwlcmrj> <div class="container cs-cta__inner" data-astro-cid-nzwlcmrj> <div data-astro-cid-nzwlcmrj> <h2 class="cs-cta__title" data-astro-cid-nzwlcmrj>Остались вопросы?</h2> <p class="cs-cta__sub" data-astro-cid-nzwlcmrj>Запишитесь онлайн, и специалист ответит на консультации.</p> <p class="cs-cta__warn" data-astro-cid-nzwlcmrj>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-nzwlcmrj>Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-nzwlcmrj": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-nzwlcmrj": true })} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/blog.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/blog.astro";
var $$url = "/blog.html";
// \0virtual:astro:page:src/pages/blog@_@astro
var page = () => blog_exports;
export { page };
