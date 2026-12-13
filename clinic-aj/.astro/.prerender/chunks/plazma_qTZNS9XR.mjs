import { E as __exportAll, S as site, T as createComponent, a as $$Base, r as $$Header, t as $$Footer, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Directions } from "./Directions_aTyBd7D0.mjs";
// source/src/pages/plazma.astro
var plazma_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Plazma,
	file: () => $$file,
	url: () => $$url
});
var $$Plazma = createComponent(($$result, $$props, $$slots) => {
	const benefits = [
		{
			title: "Консультация перед процедурой",
			text: "Косметолог оценит состояние кожи, подберёт вариант процедуры и расскажет о противопоказаниях."
		},
		{
			title: "Специалисты с медицинским образованием",
			text: "Врачи и косметологи постоянно учатся и работают индивидуально."
		},
		{
			title: "Собственный материал",
			text: "Используется плазма вашей собственной крови."
		},
		{
			title: "Три адреса в Мурманске",
			text: "Принимаем ежедневно с 9:00 до 21:00, без выходных."
		}
	];
	const how = [{
		title: "Что это",
		text: "Плазмолифтинг (PRP) — инъекционная процедура, в которой используется плазма вашей собственной крови, богатая тромбоцитами и ростовыми факторами."
	}, {
		title: "Как проходит",
		text: "Специалист берёт небольшое количество крови, получает из неё плазму на центрифуге и вводит её обратно в кожу тонкими иглами в выбранных зонах."
	}];
	const zones = [
		{
			title: "Тонус и упругость",
			text: "Кожа стала менее упругой, потеряла тонус."
		},
		{
			title: "Цвет и текстура",
			text: "Тусклый цвет лица, неровная текстура кожи."
		},
		{
			title: "Следы акне и поры",
			text: "Следы после акне, расширенные поры."
		}
	];
	const whenList = [
		"Кожа лица выглядит тусклой и уставшей",
		"Появились следы после акне или расширенные поры",
		"Хочется поддержать тонус кожи с помощью собственных ресурсов организма",
		"Нужен курс ухода за кожей по рекомендации врача"
	];
	const steps = [
		{
			title: "Консультация",
			text: "Косметолог выслушает пожелания, оценит состояние кожи и расскажет о противопоказаниях."
		},
		{
			title: "Забор крови и подготовка плазмы",
			text: "Специалист возьмёт небольшое количество крови и подготовит из неё плазму."
		},
		{
			title: "Введение плазмы и наблюдение",
			text: "Врач введёт плазму в кожу, объяснит, как вести себя после процедуры, и договорится о повторном визите, если он нужен."
		}
	];
	const faq = [
		{
			q: "Это больно?",
			a: "Ощущения индивидуальны: используются тонкие иглы. Если вы беспокоитесь, обсудите обезболивание с косметологом до процедуры."
		},
		{
			q: "Нужна ли подготовка?",
			a: "Врач расскажет, как подготовиться. Обязательно сообщите о принимаемых лекарствах, особенно о тех, которые влияют на свёртываемость крови."
		},
		{
			q: "Сколько нужно процедур?",
			a: "Курс и интервалы назначает врач после осмотра."
		},
		{
			q: "Что будет после процедуры?",
			a: "В местах введения возможны покраснение и следы от уколов. Что можно и нельзя делать после процедуры, врач расскажет подробно."
		},
		{
			q: "Почему используется собственная плазма?",
			a: "Для процедуры берут материал самого пациента. Подойдёт ли метод именно вам, решит врач на консультации."
		},
		{
			q: "Плазмолифтинг, PRP и плазмотерапия — это одно и то же?",
			a: "Да, это названия одной процедуры: в кожу вводят плазму, полученную из собственной крови пациента. PRP — сокращение от английского platelet-rich plasma, плазма, обогащённая тромбоцитами."
		},
		{
			q: "Где сделать плазмолифтинг в Мурманске?",
			a: "В клинике эстетической косметологии A&J. Запишитесь онлайн или по номеру 78-70-30, администратор подскажет, в каком филиале проводится процедура."
		}
	];
	const contra = [
		"беременность и грудное вскармливание",
		"заболевания крови, в том числе снижение количества тромбоцитов, и нарушения свёртываемости",
		"приём препаратов, влияющих на свёртываемость крови",
		"воспаление, инфекция или высыпания в зоне процедуры",
		"онкологические заболевания",
		"аутоиммунные заболевания и обострение хронических заболеваний"
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Плазмолифтинг лица в Мурманске: PRP-терапия — клиника A&J",
		"description": "Плазмолифтинг лица (PRP-терапия) в Мурманске в клинике A&J: инъекции плазмы из собственной крови пациента для кожи лица. Запись онлайн и по номеру 78-70-30",
		"data-astro-cid-3xfr4kkw": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero" data-astro-cid-3xfr4kkw> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-3xfr4kkw": true })} <div class="container" data-astro-cid-3xfr4kkw> <nav class="cs-crumbs" aria-label="Хлебные крошки" data-astro-cid-3xfr4kkw> <a href="/" data-astro-cid-3xfr4kkw>Главная</a><span aria-hidden="true" data-astro-cid-3xfr4kkw>/</span><a href="/injections" data-astro-cid-3xfr4kkw>Инъекционная косметология</a><span class="cs-crumbs__sep" aria-hidden="true" data-astro-cid-3xfr4kkw>/</span><span aria-current="page" data-astro-cid-3xfr4kkw>Плазмолифтинг</span> </nav> </div> <div class="container in-hero" data-astro-cid-3xfr4kkw> <div class="in-hero__text" data-astro-cid-3xfr4kkw> <p class="cs-eyebrow" data-astro-cid-3xfr4kkw>Инъекционная косметология</p> <h1 class="cs-hero__title" data-astro-cid-3xfr4kkw>Плазмолифтинг <span data-astro-cid-3xfr4kkw>PRP-терапия</span></h1> <p class="cs-hero__lead" data-astro-cid-3xfr4kkw>Процедура с использованием плазмы вашей собственной крови для ухода за кожей лица. Косметолог подберёт вариант и курс на консультации.</p> <div class="cs-actions" data-astro-cid-3xfr4kkw> <a class="cs-btn" href="#contact" data-astro-cid-3xfr4kkw>Записаться на консультацию</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")} data-astro-cid-3xfr4kkw> <span class="cs-phone__label" data-astro-cid-3xfr4kkw>или позвоните</span> <span class="cs-phone__num" data-astro-cid-3xfr4kkw>${site.phone.display}</span> </a> </div> </div> <div class="in-hero__visual" aria-hidden="true" data-astro-cid-3xfr4kkw> <img class="in-hero__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" aria-hidden="true" data-astro-cid-3xfr4kkw> <img class="in-hero__woman"${addAttribute(img("promoWoman"), "src")} alt="" width="700" height="700" fetchpriority="high" aria-hidden="true" data-astro-cid-3xfr4kkw> </div> </div> <div class="cs-benefits" data-astro-cid-3xfr4kkw> <ul class="container cs-benefits__list" data-astro-cid-3xfr4kkw> ${benefits.map((b) => renderTemplate`<li data-astro-cid-3xfr4kkw> <img${addAttribute(img("star"), "src")} alt="" width="15" height="15" data-astro-cid-3xfr4kkw> <div data-astro-cid-3xfr4kkw><strong data-astro-cid-3xfr4kkw>${b.title}</strong><span data-astro-cid-3xfr4kkw>${b.text}</span></div> </li>`)} </ul> </div> </section> <main data-astro-cid-3xfr4kkw> <section class="container cs-intro" data-astro-cid-3xfr4kkw> <p class="cs-eyebrow" data-astro-cid-3xfr4kkw>О процедуре</p> <h2 class="cs-title" data-astro-cid-3xfr4kkw>Что такое плазмолифтинг</h2> <p class="cs-intro__text" data-astro-cid-3xfr4kkw>При плазмолифтинге в кожу вводят плазму, полученную из вашей собственной крови: она богата тромбоцитами и ростовыми факторами. Метод применяют для ухода за кожей лица. Результат у каждого свой: он зависит от состояния кожи и курса, который назначает врач.</p> </section> <section class="container bio-block" data-astro-cid-3xfr4kkw> <p class="cs-eyebrow" data-astro-cid-3xfr4kkw>Принцип</p> <h2 class="cs-title" data-astro-cid-3xfr4kkw>Как это работает</h2> <ul class="bio-pair" data-astro-cid-3xfr4kkw> ${how.map((x) => renderTemplate`<li data-astro-cid-3xfr4kkw><h3 data-astro-cid-3xfr4kkw>${x.title}</h3><p data-astro-cid-3xfr4kkw>${x.text}</p></li>`)} </ul> </section> <section class="container bio-block" data-astro-cid-3xfr4kkw> <p class="cs-eyebrow" data-astro-cid-3xfr4kkw>Запросы</p> <h2 class="cs-title" data-astro-cid-3xfr4kkw>С чем обращаются</h2> <ul class="bio-zones" data-astro-cid-3xfr4kkw> ${zones.map((z) => renderTemplate`<li data-astro-cid-3xfr4kkw><h3 data-astro-cid-3xfr4kkw>${z.title}</h3><p data-astro-cid-3xfr4kkw>${z.text}</p></li>`)} </ul> </section> <section class="cs-results bio-results" data-astro-cid-3xfr4kkw> <div class="container cs-results__inner" data-astro-cid-3xfr4kkw> <div data-astro-cid-3xfr4kkw> <h2 class="cs-results__title" data-astro-cid-3xfr4kkw>Когда стоит задуматься о процедуре</h2> <p class="cs-results__note" data-astro-cid-3xfr4kkw>Нужна ли процедура именно вам, решит специалист.</p> </div> <ul class="cs-results__list" data-astro-cid-3xfr4kkw> ${whenList.map((r) => renderTemplate`<li data-astro-cid-3xfr4kkw>${r}</li>`)} </ul> </div> </section> <section class="container cs-steps" data-astro-cid-3xfr4kkw> <h2 class="section-title" data-astro-cid-3xfr4kkw>Как проходит процедура</h2> <ol class="cs-steps__list" data-astro-cid-3xfr4kkw> ${steps.map((s, i) => renderTemplate`<li data-astro-cid-3xfr4kkw> <span class="cs-steps__num" data-astro-cid-3xfr4kkw>${i + 1}</span> <h3 data-astro-cid-3xfr4kkw>${s.title}</h3> <p data-astro-cid-3xfr4kkw>${s.text}</p> </li>`)} </ol> </section> <section class="container in-faq" data-astro-cid-3xfr4kkw> <p class="cs-eyebrow" data-astro-cid-3xfr4kkw>Вопросы и ответы</p> <h2 class="cs-title" data-astro-cid-3xfr4kkw>Что обычно спрашивают</h2> <div class="in-faq__list" data-astro-cid-3xfr4kkw> ${faq.map((f, i) => renderTemplate`<details${addAttribute(i === 0, "open")} data-astro-cid-3xfr4kkw> <summary data-astro-cid-3xfr4kkw>${f.q}</summary> <p data-astro-cid-3xfr4kkw>${f.a}</p> </details>`)} </div> </section> <section class="container cs-med" data-astro-cid-3xfr4kkw> <div class="cs-med__card" data-astro-cid-3xfr4kkw> <h2 data-astro-cid-3xfr4kkw>Когда процедура может быть невозможна</h2> <ul data-astro-cid-3xfr4kkw> ${contra.map((c) => renderTemplate`<li style="font-size:var(--fs-body)" data-astro-cid-3xfr4kkw>${c}</li>`)} </ul> <p style="font-size:var(--fs-body)" data-astro-cid-3xfr4kkw>Это общий перечень, окончательное решение принимает врач. Имеются противопоказания. Необходима консультация специалиста.</p> </div> <div class="cs-med__card cs-med__card--alt" data-astro-cid-3xfr4kkw> <h2 data-astro-cid-3xfr4kkw>Другие процедуры для кожи</h2> <p class="in-cross__text" data-astro-cid-3xfr4kkw>Врач может сочетать методы. Посмотрите, что ещё есть в клинике.</p> <p class="in-cross__links" data-astro-cid-3xfr4kkw> <a href="/injections" data-astro-cid-3xfr4kkw>Инъекционная косметология →</a> <a href="/biorevitalization" data-astro-cid-3xfr4kkw>Биоревитализация →</a> <a href="/rubcy-posle-akne" data-astro-cid-3xfr4kkw>Лечение рубцов после акне →</a> <a href="/hand-biorevitalization" data-astro-cid-3xfr4kkw>Биоревитализация рук →</a> <a href="/botulino" data-astro-cid-3xfr4kkw>Ботулинотерапия →</a> <a href="/sfero" data-astro-cid-3xfr4kkw>СФЕРОгель →</a> <a href="/mezoterapiya" data-astro-cid-3xfr4kkw>Мезотерапия →</a> <a href="/ozonoterapiya" data-astro-cid-3xfr4kkw>Озонотерапия →</a> <a href="/cosmetology" data-astro-cid-3xfr4kkw>Аппаратная косметология →</a> </p> </div> </section> ${renderComponent($$result, "Directions", $$Directions, {
		"current": "/injections",
		"data-astro-cid-3xfr4kkw": true
	})} <section class="cs-cta" data-astro-cid-3xfr4kkw> <div class="container cs-cta__inner" data-astro-cid-3xfr4kkw> <div data-astro-cid-3xfr4kkw> <h2 class="cs-cta__title" data-astro-cid-3xfr4kkw>Хотите узнать, подойдёт ли вам плазмолифтинг?</h2> <p class="cs-cta__sub" data-astro-cid-3xfr4kkw>Приходите на консультацию: оценим состояние кожи и подберём вариант процедуры.</p> <p class="cs-cta__warn" data-astro-cid-3xfr4kkw>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-3xfr4kkw>Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-3xfr4kkw": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-3xfr4kkw": true })} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/plazma.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/plazma.astro";
var $$url = "/plazma.html";
// \0virtual:astro:page:src/pages/plazma@_@astro
var page = () => plazma_exports;
export { page };
