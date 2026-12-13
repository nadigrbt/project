import { E as __exportAll, S as site, T as createComponent, a as $$Base, r as $$Header, t as $$Footer, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Directions } from "./Directions_aTyBd7D0.mjs";
import { t as $$EduInfo } from "./EduInfo_CZxZWTja.mjs";
/* empty css                */
// source/src/pages/education.astro
var education_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Education,
	file: () => $$file,
	url: () => $$url
});
var $$Education = createComponent(($$result, $$props, $$slots) => {
	const benefits = [
		{
			title: "Медицинская лицензия",
			text: "Учебный центр работает на базе клиники с медицинской лицензией."
		},
		{
			title: "Практика",
			text: "На аппаратах клиники и с моделями."
		},
		{
			title: "Документы",
			text: "Государственного образца, в зависимости от программы."
		},
		{
			title: "Опыт",
			text: "Для дальнейшей работы в косметологии."
		}
	];
	const courses = [
		{
			href: "/education-cosmetic",
			title: "Косметолог-эстетист",
			forWhat: "Новая профессия без медицинского образования.",
			text: "Курс помогает освоить новую профессию. Для этой программы медицинское образование не требуется."
		},
		{
			href: "/education-ses",
			title: "Сестринское дело в косметологии",
			forWhat: "Профессиональная переподготовка, диплом государственного образца.",
			text: "Курс помогает получить знания и навыки, необходимые медицинской сестре для работы в косметологии."
		},
		{
			href: "/education-ped",
			title: "Базовый педикюр с введением в подологию",
			forWhat: "Очно, группа до 2 человек.",
			text: "Курс помогает получить знания и навыки для работы мастером педикюра с погружением в подологию."
		},
		{
			href: "/education-man",
			title: "Повышение квалификации для мастеров маникюра",
			forWhat: "PRO STYLE GEL, 1 день, индивидуально.",
			text: "Курс для действующих мастеров маникюра: методика работы с покрытием PRO STYLE GEL."
		}
	];
	const results = [
		"Профессиональная переподготовка",
		"Диплом государственного образца",
		"Баллы НМО",
		"Опыт для работы в косметологии"
	];
	const photos = [
		{
			key: "edu1",
			alt: "Практика в кабинете клиники A&J"
		},
		{
			key: "edu2",
			alt: "Специалист клиники A&J за работой"
		},
		{
			key: "edu3",
			alt: "Специалисты клиники A&J"
		},
		{
			key: "edu4",
			alt: "Косметика в клинике A&J"
		}
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Учебный центр A&J в Мурманске: курсы косметологов и педикюра",
		"description": "Обучение при действующей клинике: «Косметолог-эстетист», «Сестринское дело в косметологии», педикюр с введением в подологию, курс для мастеров маникюра."
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero"> ${renderComponent($$result, "Header", $$Header, {})} <div class="container"> <nav class="cs-crumbs" aria-label="Хлебные крошки"> <a href="/">Главная</a><span aria-hidden="true">/</span><span aria-current="page">Учебный центр</span> </nav> </div> <div class="container in-hero in-hero--noimg"> <div class="in-hero__text"> <p class="cs-eyebrow">Учебный центр A&amp;J</p> <h1 class="cs-hero__title">Учебный центр <span>в Мурманске</span></h1> <p class="cs-hero__lead">Для всех, кто хочет работать в косметологии и делать мир прекраснее. Программы для тех, кто хочет учиться у действующих врачей и косметологов и связать свою жизнь с красотой и эстетикой.</p> <div class="cs-actions"> <a class="cs-btn" href="#kursy">Выбрать программу</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")}> <span class="cs-phone__label">или позвоните</span> <span class="cs-phone__num">${site.phone.display}</span> </a> </div> </div> <div class="in-hero__visual" aria-hidden="true"> <img class="in-hero__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" aria-hidden="true"> </div> </div> <div class="cs-benefits"> <ul class="container cs-benefits__list"> ${benefits.map((b) => renderTemplate`<li> <img${addAttribute(img("star"), "src")} alt="" width="15" height="15"> <div><strong>${b.title}</strong><span>${b.text}</span></div> </li>`)} </ul> </div> </section> <main> <section class="container cs-intro"> <p class="cs-eyebrow">Об учебном центре</p> <h2 class="cs-title">Обучение на базе клиники</h2> <p class="cs-intro__text">Обучение проходит в клинике эстетической косметологии A&amp;J: с действующими врачами и косметологами, на аппаратах клиники и с моделями, которых предоставляет клиника. По окончании обучения выдаётся сертификат или диплом государственного образца (в зависимости от программы).</p> </section> <section class="container bio-block cs-devices" id="kursy"> <p class="cs-eyebrow">Программы</p> <h2 class="cs-title">Наши курсы</h2> <ul class="cs-devices__grid"> ${courses.map((c) => renderTemplate`<li class="cs-card"> <h3>${c.title}</h3> <p class="cs-card__for">${c.forWhat}</p> <p>${c.text}</p> <a class="cs-card__link"${addAttribute(c.href, "href")}>Подробнее о курсе →</a> </li>`)} </ul> </section> <section class="cs-results"> <div class="container cs-results__inner"> <div> <h2 class="cs-results__title">Обучение в A&amp;J — это</h2> <p class="cs-results__note">Документ зависит от программы: подробности — на странице курса.</p> </div> <ul class="cs-results__list"> ${results.map((r) => renderTemplate`<li>${r}</li>`)} </ul> </div> </section> <section class="container pm-photos"> <p class="cs-eyebrow">Как проходит обучение</p> <ul class="pm-photos__list"> ${photos.map((p) => renderTemplate`<li><img${addAttribute(img(p.key), "src")}${addAttribute(p.alt, "alt")} width="800" height="800" loading="lazy"></li>`)} </ul> </section> ${renderComponent($$result, "EduInfo", $$EduInfo, {})} <section class="container cs-med"> <div class="cs-med__card"> <h2>Стоимость и условия</h2> <p class="in-cross__text">Стоимость обучения, расписание и условия оплаты уточняйте у администраторов по номеру <a${addAttribute(site.phone.href, "href")}>${site.phone.display}</a>.</p> </div> <div class="cs-med__card cs-med__card--alt"> <h2>О клинике</h2> <p class="in-cross__text">Учебный центр работает на базе клиники эстетической косметологии A&amp;J.</p> <p class="in-cross__links"> <a href="/license">Лицензия клиники →</a> <a href="/cosmetology">Аппаратная косметология →</a> <a href="/pedikur">Подология и педикюр →</a> </p> </div> </section> ${renderComponent($$result, "Directions", $$Directions, {})} <section class="cs-cta"> <div class="container cs-cta__inner"> <div> <h2 class="cs-cta__title">Запишитесь на обучение</h2> <p class="cs-cta__sub">Позвоните или оставьте заявку, администратор ответит на вопросы об обучении.</p> </div> <a class="cs-cta__btn"${addAttribute(site.phone.href, "href")}>Позвонить ${site.phone.display}</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, {})} </main> ${renderComponent($$result, "Footer", $$Footer, {})} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/education.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/education.astro";
var $$url = "/education.html";
// \0virtual:astro:page:src/pages/education@_@astro
var page = () => education_exports;
export { page };
