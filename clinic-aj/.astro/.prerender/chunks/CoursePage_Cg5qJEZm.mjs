import { S as site, T as createComponent, a as $$Base, r as $$Header, t as $$Footer, w as createAstro, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, l as renderSlot, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$EduInfo } from "./EduInfo_CZxZWTja.mjs";
/* empty css                */
// source/src/components/CoursePage.astro
createAstro("https://clinic-aj.ru");
var $$CoursePage = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CoursePage;
	const { metaTitle, description, crumb, title, subtitle, lead, hero, benefits, facts, photos, faq } = Astro.props;
	const courses = [
		{
			href: "/education-cosmetic",
			title: "Косметолог-эстетист"
		},
		{
			href: "/education-ses",
			title: "Сестринское дело в косметологии"
		},
		{
			href: "/education-ped",
			title: "Базовый педикюр с введением в подологию"
		},
		{
			href: "/education-man",
			title: "Повышение квалификации для мастеров маникюра"
		}
	].filter((c) => c.title !== crumb);
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": metaTitle,
		"description": description
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero"> ${renderComponent($$result, "Header", $$Header, {})} <div class="container"> <nav class="cs-crumbs" aria-label="Хлебные крошки"> <a href="/">Главная</a><span aria-hidden="true">/</span><a href="/education">Учебный центр</a><span aria-hidden="true">/</span><span aria-current="page">${crumb}</span> </nav> </div> <div${addAttribute(["container in-hero", { "in-hero--noimg": !hero }], "class:list")}> <div class="in-hero__text"> <p class="cs-eyebrow">Учебный центр A&amp;J</p> <h1 class="cs-hero__title">${title} <span>${subtitle}</span></h1> <p class="cs-hero__lead">${lead}</p> <div class="cs-actions"> <a class="cs-btn" href="#contact">Записаться на обучение</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")}> <span class="cs-phone__label">или позвоните</span> <span class="cs-phone__num">${site.phone.display}</span> </a> </div> </div> <div class="in-hero__visual" aria-hidden="true"> <img class="in-hero__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" aria-hidden="true"> ${hero && renderTemplate`<img class="in-hero__arch"${addAttribute(img(hero.key), "src")} alt=""${addAttribute(hero.w, "width")}${addAttribute(hero.h, "height")} fetchpriority="high" aria-hidden="true">`} </div> </div> <div class="cs-benefits"> <ul class="container cs-benefits__list"> ${benefits.map((b) => renderTemplate`<li> <img${addAttribute(img("star"), "src")} alt="" width="15" height="15"> <div><strong>${b.title}</strong><span>${b.text}</span></div> </li>`)} </ul> </div> </section> <main> <section class="container bio-block"> <p class="cs-eyebrow">Коротко о курсе</p> <h2 class="cs-title">Формат обучения</h2> <ul class="ed-facts"> ${facts.map((f) => renderTemplate`<li><strong>${f.value}</strong><span>${f.text}</span></li>`)} </ul> </section> ${renderSlot($$result, $$slots["default"])} <section class="container pm-photos"> <p class="cs-eyebrow">Как проходит обучение</p> <ul class="pm-photos__list pm-photos__list--3"> ${photos.map((p) => renderTemplate`<li><img${addAttribute(img(p.key), "src")}${addAttribute(p.alt, "alt")} width="800" height="800" loading="lazy"></li>`)} </ul> </section> <section class="container in-faq"> <p class="cs-eyebrow">Вопросы и ответы</p> <h2 class="cs-title">Что обычно спрашивают</h2> <div class="in-faq__list"> ${faq.map((f, i) => renderTemplate`<details${addAttribute(i === 0, "open")}> <summary>${f.q}</summary> <p>${f.a}</p> </details>`)} </div> </section> ${renderComponent($$result, "EduInfo", $$EduInfo, {})} <section class="container cs-med"> <div class="cs-med__card"> <h2>Стоимость и условия</h2> <p class="in-cross__text">Стоимость обучения, расписание и условия оплаты уточняйте у администраторов по номеру <a${addAttribute(site.phone.href, "href")}>${site.phone.display}</a>.</p> <p class="in-cross__links"><a href="#svedeniya">Сведения об образовательной организации →</a></p> </div> <div class="cs-med__card cs-med__card--alt"> <h2>Другие программы</h2> <p class="in-cross__text">В учебном центре A&amp;J есть и другие программы.</p> <p class="in-cross__links"> ${courses.map((c) => renderTemplate`<a${addAttribute(c.href, "href")}>${c.title} →</a>`)} <a href="/education">Все программы учебного центра →</a> </p> </div> </section> <section class="cs-cta"> <div class="container cs-cta__inner"> <div> <h2 class="cs-cta__title">Запишитесь на обучение</h2> <p class="cs-cta__sub">Позвоните или оставьте заявку, администратор ответит на вопросы об обучении.</p> </div> <a class="cs-cta__btn"${addAttribute(site.phone.href, "href")}>Позвонить ${site.phone.display}</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, {})} </main> ${renderComponent($$result, "Footer", $$Footer, {})} ` })}`;
}, "/home/user/project/clinic-aj/source/src/components/CoursePage.astro", void 0);
export { $$CoursePage as t };
