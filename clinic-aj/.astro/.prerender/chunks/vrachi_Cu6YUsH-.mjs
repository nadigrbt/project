import { E as __exportAll, S as site, T as createComponent, a as $$Base, c as breadcrumbsLd, d as doctorUrl, f as doctors, h as specialtyLine, m as isIndexable, o as CLINIC_ID, p as experience, r as $$Header, s as abs, t as $$Footer, u as doctorLd, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Directions } from "./Directions_aTyBd7D0.mjs";
/* empty css                */
// source/src/pages/vrachi.astro
var vrachi_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Vrachi,
	file: () => $$file,
	url: () => $$url
});
var $$Vrachi = createComponent(($$result, $$props, $$slots) => {
	const PRODOCTOROV_CLINIC = "https://prodoctorov.ru/murmansk/lpu/113320-aj/";
	const rows = doctors.map((d) => ({
		d,
		url: doctorUrl(d),
		photo: d.photo ? img(d.photo) : void 0,
		initials: d.name.split(" ").filter((w) => !w.startsWith("(")).slice(0, 2).map((w) => w[0]).join(""),
		spec: specialtyLine(d),
		exp: experience(d)
	}));
	const jsonLd = [
		{
			"@context": "https://schema.org",
			"@type": "MedicalClinic",
			"@id": CLINIC_ID,
			name: "Клиника эстетической косметологии A&J",
			sameAs: [PRODOCTOROV_CLINIC],
			employee: doctors.filter(isIndexable).map((d) => doctorLd(d, d.photo ? img(d.photo) : void 0))
		},
		{
			"@context": "https://schema.org",
			"@type": "ItemList",
			name: "Врачи клиники A&J в Мурманске",
			itemListElement: doctors.filter(isIndexable).map((d, i) => ({
				"@type": "ListItem",
				position: i + 1,
				name: d.name,
				url: abs(doctorUrl(d))
			}))
		},
		breadcrumbsLd([{
			name: "Главная",
			href: "/"
		}, {
			name: "Врачи",
			href: "/vrachi"
		}])
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Врачи и медсёстры клиники A&J в Мурманске: образование, стаж, фото",
		"description": "Врачи и специалисты клиники A&J в Мурманске: врач-косметолог, дерматовенерологи, медицинские сёстры в косметологии. Образование, стаж и фото. Запись онлайн и по номеру 78-70-30",
		"jsonLd": jsonLd,
		"data-astro-cid-tkgkcmkz": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero" data-astro-cid-tkgkcmkz> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-tkgkcmkz": true })} <div class="container" data-astro-cid-tkgkcmkz> <nav class="cs-crumbs" aria-label="Хлебные крошки" data-astro-cid-tkgkcmkz> <a href="/" data-astro-cid-tkgkcmkz>Главная</a><span aria-hidden="true" data-astro-cid-tkgkcmkz>/</span><span aria-current="page" data-astro-cid-tkgkcmkz>Врачи</span> </nav> </div> <div class="container in-hero in-hero--noimg" data-astro-cid-tkgkcmkz> <div class="in-hero__text" data-astro-cid-tkgkcmkz> <p class="cs-eyebrow" data-astro-cid-tkgkcmkz>Клиника A&amp;J · Мурманск</p> <h1 class="cs-hero__title" data-astro-cid-tkgkcmkz>Врачи и специалисты <span data-astro-cid-tkgkcmkz>клиники A&amp;J в&nbsp;Мурманске</span></h1> <p class="cs-hero__lead" data-astro-cid-tkgkcmkz>Выберите специалиста, чтобы узнать о нём подробнее: специальность, образование, стаж и статьи. Или запишитесь на консультацию, и администратор поможет подобрать специалиста.</p> <div class="cs-actions" data-astro-cid-tkgkcmkz> <a class="cs-btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-tkgkcmkz>Записаться онлайн</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")} data-astro-cid-tkgkcmkz> <span class="cs-phone__label" data-astro-cid-tkgkcmkz>или позвоните</span> <span class="cs-phone__num" data-astro-cid-tkgkcmkz>${site.phone.display}</span> </a> </div> </div> <div class="in-hero__visual" aria-hidden="true" data-astro-cid-tkgkcmkz> <img class="in-hero__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" aria-hidden="true" data-astro-cid-tkgkcmkz> </div> </div> </section> <main data-astro-cid-tkgkcmkz> <section class="container dl" data-astro-cid-tkgkcmkz> <ul class="dl__list" data-astro-cid-tkgkcmkz> ${rows.map(({ d, url, photo, initials, spec, exp }) => renderTemplate`<li class="dl__row" data-astro-cid-tkgkcmkz> <a class="dl__photo"${addAttribute(url, "href")} tabindex="-1" aria-hidden="true" data-astro-cid-tkgkcmkz> ${photo ? renderTemplate`<img${addAttribute(photo, "src")}${addAttribute(`${d.name}${spec ? `, ${spec.toLowerCase()}` : ""} — клиника A&J, Мурманск`, "alt")} width="400" height="500" loading="lazy" data-astro-cid-tkgkcmkz>` : renderTemplate`<span class="dl__initials" data-astro-cid-tkgkcmkz>${initials}</span>`} </a> <div class="dl__info" data-astro-cid-tkgkcmkz> ${d.position && renderTemplate`<p class="dl__pos" data-astro-cid-tkgkcmkz>${d.position}</p>`} <h2 class="dl__name" data-astro-cid-tkgkcmkz><a${addAttribute(url, "href")} data-astro-cid-tkgkcmkz>${d.name}</a></h2> <p class="dl__spec" data-astro-cid-tkgkcmkz>${spec || "Специальность уточняется"}</p> ${exp && renderTemplate`<p class="dl__exp" data-astro-cid-tkgkcmkz>${exp}</p>`} <div class="dl__actions" data-astro-cid-tkgkcmkz> <a class="dl__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-tkgkcmkz>Записаться онлайн</a> <a class="dl__more"${addAttribute(url, "href")} data-astro-cid-tkgkcmkz>Подробнее<span class="dl__more-long" data-astro-cid-tkgkcmkz> о специалисте</span> →</a> </div> </div> </li>`)} </ul> </section> <section class="container cs-med" data-astro-cid-tkgkcmkz> <div class="cs-med__card" data-astro-cid-tkgkcmkz> <h2 data-astro-cid-tkgkcmkz>Отзывы пациентов</h2> <p class="in-cross__text" data-astro-cid-tkgkcmkz>Отзывы о специалистах клиники A&amp;J собраны на независимом сайте ПроДокторов.</p> <p class="in-cross__links" data-astro-cid-tkgkcmkz><a${addAttribute(PRODOCTOROV_CLINIC, "href")} target="_blank" rel="noopener" data-astro-cid-tkgkcmkz>Отзывы на ПроДокторов →</a></p> <p data-astro-cid-tkgkcmkz>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <div class="cs-med__card cs-med__card--alt" data-astro-cid-tkgkcmkz> <h2 data-astro-cid-tkgkcmkz>Направления клиники</h2> <p class="in-cross__text" data-astro-cid-tkgkcmkz>С чем можно прийти к нашим врачам.</p> <p class="in-cross__links" data-astro-cid-tkgkcmkz> <a href="/cosmetology" data-astro-cid-tkgkcmkz>Аппаратная косметология →</a> <a href="/injections" data-astro-cid-tkgkcmkz>Инъекционная косметология →</a> <a href="/estetica" data-astro-cid-tkgkcmkz>Эстетическая косметология →</a> <a href="/blog" data-astro-cid-tkgkcmkz>Главный врач отвечает в блоге →</a> </p> </div> </section> ${renderComponent($$result, "Directions", $$Directions, { "data-astro-cid-tkgkcmkz": true })} <section class="cs-cta" data-astro-cid-tkgkcmkz> <div class="container cs-cta__inner" data-astro-cid-tkgkcmkz> <div data-astro-cid-tkgkcmkz> <h2 class="cs-cta__title" data-astro-cid-tkgkcmkz>Запишитесь на консультацию</h2> <p class="cs-cta__sub" data-astro-cid-tkgkcmkz>Выберите удобное время онлайн или позвоните, администратор поможет подобрать специалиста.</p> <p class="cs-cta__warn" data-astro-cid-tkgkcmkz>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-tkgkcmkz>Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-tkgkcmkz": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-tkgkcmkz": true })} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/vrachi.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/vrachi.astro";
var $$url = "/vrachi.html";
// \0virtual:astro:page:src/pages/vrachi@_@astro
var page = () => vrachi_exports;
export { page };
