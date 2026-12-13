import { E as __exportAll, S as site, T as createComponent, a as $$Base, r as $$Header, t as $$Footer, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Directions } from "./Directions_aTyBd7D0.mjs";
/* empty css                */
// source/src/pages/massage.astro
var massage_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Massage,
	file: () => $$file,
	url: () => $$url
});
var $$Massage = createComponent(($$result, $$props, $$slots) => {
	const benefits = [
		{
			title: "Ручной массаж",
			text: "Классический и классический с вибромассажем."
		},
		{
			title: "Аппаратный массаж",
			text: "Vortex Pro и LPG на аппарате Cellu M6 Alliance."
		},
		{
			title: "Лицо и тело",
			text: "Массаж для разных зон и задач."
		},
		{
			title: "Подбор под задачу",
			text: "Специалист подскажет, какой массаж выбрать."
		}
	];
	const kinds = [
		{
			id: "classic",
			href: "",
			title: "Классический ручной массаж",
			forWhat: "Усталость, напряжение в спине, желание «перезагрузиться».",
			text: "Ручной массаж стимулирует кровообращение, помогает снять мышечное напряжение и расслабиться."
		},
		{
			id: "vibro",
			href: "",
			title: "Классический массаж и вибромассаж",
			forWhat: "Живот, бёдра и талия.",
			text: "Вибрация дополняет ручной массаж: улучшает кровообращение в тканях и помогает сделать кожу более упругой и свежей. Такое сочетание работает и на самочувствие, и на эстетику."
		},
		{
			id: "vortex",
			href: "",
			title: "Vortex Pro — вакуумно-роликовый массаж",
			forWhat: "Контуры тела и рельеф кожи.",
			text: "Процедура комфортная, количество сеансов подбирает специалист.",
			list: [
				"Работа с проявлениями целлюлита",
				"Работа над объёмами",
				"Более гладкая кожа",
				"Лимфодренаж — помогает уменьшить отёчность"
			]
		},
		{
			id: "lpg",
			href: "/lpg",
			title: "LPG-массаж на аппарате Cellu M6 Alliance",
			forWhat: "Фигура, качество кожи, восстановление.",
			text: "Аппаратный массаж для лица и тела.",
			list: [
				"Работа над контурами фигуры",
				"Улучшение качества кожи",
				"Восстановление после нагрузок",
				"Уход при возрастных изменениях кожи"
			]
		}
	];
	const results = [
		"Меньше отёков и напряжения",
		"Работа с объёмами",
		"Тонус кожи и бодрость",
		"Время на заботу о себе"
	];
	const steps = [
		{
			title: "Консультация",
			text: "Расскажите о своей задаче. Специалист подскажет, какой массаж подойдёт, и расскажет о противопоказаниях."
		},
		{
			title: "Массаж",
			text: "Ручной или аппаратный массаж выбранной зоны лица или тела."
		},
		{
			title: "Курс",
			text: "Количество сеансов и сочетание видов массажа подбирают индивидуально."
		}
	];
	const faq = [
		{
			q: "Какой массаж выбрать?",
			a: "Классический ручной подойдёт, если хочется снять усталость и напряжение. Для работы с животом, бёдрами и талией выбирают классический массаж с вибромассажем, Vortex Pro или LPG. Специалист поможет определиться."
		},
		{
			q: "Можно ли сочетать ручной и аппаратный массаж?",
			a: "Да. Например, классический массаж часто сочетают с вибромассажем. Сочетание подбирает специалист."
		},
		{
			q: "Есть ли противопоказания?",
			a: "Да, специалист расскажет о них перед процедурой."
		},
		{
			q: "Как записаться?",
			a: "Онлайн или по телефону 78-70-30. Подробности уточняйте у администраторов."
		},
		{
			q: "Где сделать массаж лица или тела в Мурманске?",
			a: "В клинике эстетической косметологии A&J. Запишитесь онлайн или по номеру 78-70-30, администратор подскажет, в каком филиале проводится процедура."
		}
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Массаж лица и тела в Мурманске: ручной, Vortex Pro, LPG — клиника A&J",
		"description": "Массаж лица и тела в Мурманске в клинике A&J: классический ручной, с вибро, вакуумно-роликовый Vortex Pro и LPG-массаж. Запись онлайн и по номеру 78-70-30"
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero"> ${renderComponent($$result, "Header", $$Header, {})} <div class="container"> <nav class="cs-crumbs" aria-label="Хлебные крошки"> <a href="/">Главная</a><span aria-hidden="true">/</span><a href="/estetica">Эстетическая косметология</a><span aria-hidden="true">/</span><span aria-current="page">Массаж</span> </nav> </div> <div class="container in-hero"> <div class="in-hero__text"> <p class="cs-eyebrow">Клиника A&amp;J</p> <h1 class="cs-hero__title">Массаж лица и тела <span>ручной и аппаратный</span></h1> <p class="cs-hero__lead">Массаж в A&amp;J — это не только про «просто расслабиться». Это про отёки и напряжение, объёмы, тонус и заботу, которую вы давно заслужили.</p> <div class="cs-actions"> <a class="cs-btn" href="#contact">Записаться на консультацию</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")}> <span class="cs-phone__label">или позвоните</span> <span class="cs-phone__num">${site.phone.display}</span> </a> </div> </div> <div class="in-hero__visual"> <img class="in-hero__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" aria-hidden="true"> <img class="in-hero__arch in-hero__arch--round"${addAttribute(img("massHeroArch"), "src")} alt="Аппаратный массаж шеи в клинике A&J" width="720" height="900" fetchpriority="high"> </div> </div> <div class="cs-benefits"> <ul class="container cs-benefits__list"> ${benefits.map((b) => renderTemplate`<li> <img${addAttribute(img("star"), "src")} alt="" width="15" height="15"> <div><strong>${b.title}</strong><span>${b.text}</span></div> </li>`)} </ul> </div> </section> <main> <section class="container cs-intro"> <p class="cs-eyebrow">О массаже</p> <h2 class="cs-title">От расслабляющего до восстановительного</h2> <p class="cs-intro__text">В клинике есть разные виды массажа: ручные и аппаратные, для лица и для тела. Массаж в A&amp;J — тот случай, когда расслабление и работа над внешним видом совмещаются в одной процедуре.</p> </section> <section class="container bio-block cs-devices"> <p class="cs-eyebrow">Виды массажа</p> <h2 class="cs-title">Какой массаж есть в клинике</h2> <ul class="cs-devices__grid"> ${kinds.map((k) => renderTemplate`<li class="cs-card"${addAttribute(k.id, "id")}> <h3>${k.title}</h3> <p class="cs-card__for">${k.forWhat}</p> ${k.list && renderTemplate`<ul>${k.list.map((x) => renderTemplate`<li>${x}</li>`)}</ul>`} <p>${k.text}</p> ${k.href ? renderTemplate`<a class="cs-card__link"${addAttribute(k.href, "href")}>Подробнее о процедуре →</a>` : renderTemplate`<a class="cs-card__link"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener">Записаться →</a>`} </li>`)} </ul> </section> <section class="cs-results"> <div class="container cs-results__inner"> <div> <h2 class="cs-results__title">Зачем приходят на массаж</h2> <p class="cs-results__note">Какой массаж подойдёт именно вам, подскажет специалист.</p> </div> <ul class="cs-results__list"> ${results.map((r) => renderTemplate`<li>${r}</li>`)} </ul> </div> </section> <section class="container cs-steps"> <h2 class="section-title">Как проходит процедура</h2> <ol class="cs-steps__list"> ${steps.map((s, i) => renderTemplate`<li> <span class="cs-steps__num">${i + 1}</span> <h3>${s.title}</h3> <p>${s.text}</p> </li>`)} </ol> </section> <section class="container in-faq"> <p class="cs-eyebrow">Вопросы и ответы</p> <h2 class="cs-title">Что обычно спрашивают</h2> <div class="in-faq__list"> ${faq.map((f, i) => renderTemplate`<details${addAttribute(i === 0, "open")}> <summary>${f.q}</summary> <p>${f.a}</p> </details>`)} </div> </section> <section class="container cs-med"> <div class="cs-med__card"> <h2>Важно знать</h2> <p class="in-cross__text">Вид массажа и количество сеансов подбирают индивидуально. Подробности уточняйте у администраторов.</p> <p>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <div class="cs-med__card cs-med__card--alt"> <h2>Что ещё есть в клинике</h2> <p class="in-cross__text">Процедуры можно сочетать. Посмотрите, что ещё есть в клинике.</p> <p class="in-cross__links"> <a href="/lpg">LPG-массаж →</a> <a href="/lifting">Подтяжка лица без хирургии →</a> <a href="/micro">Микротоковая терапия →</a> <a href="/estetica">Эстетическая косметология →</a> <a href="/sale">Акции месяца →</a> </p> </div> </section> ${renderComponent($$result, "Directions", $$Directions, { "current": "/massage" })} <section class="cs-cta"> <div class="container cs-cta__inner"> <div> <h2 class="cs-cta__title">Запишитесь на массаж</h2> <p class="cs-cta__sub">Выберите удобное время онлайн или позвоните, администратор ответит на вопросы.</p> <p class="cs-cta__warn">Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener">Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, {})} </main> ${renderComponent($$result, "Footer", $$Footer, {})} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/massage.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/massage.astro";
var $$url = "/massage.html";
// \0virtual:astro:page:src/pages/massage@_@astro
var page = () => massage_exports;
export { page };
