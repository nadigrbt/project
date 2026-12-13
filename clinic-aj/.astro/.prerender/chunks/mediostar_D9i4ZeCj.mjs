import { E as __exportAll, S as site, T as createComponent, a as $$Base, r as $$Header, t as $$Footer, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Directions } from "./Directions_aTyBd7D0.mjs";
// source/src/pages/mediostar.astro
var mediostar_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Mediostar,
	file: () => $$file,
	url: () => $$url
});
var $$Mediostar = createComponent(($$result, $$props, $$slots) => {
	const benefits = [
		{
			title: "Консультация перед процедурой",
			text: "Врач оценит состояние кожи, подберёт параметры и расскажет о противопоказаниях."
		},
		{
			title: "Контактное охлаждение кожи",
			text: "Во время процедуры кожа охлаждается в месте воздействия."
		},
		{
			title: "Сертифицированное оборудование",
			text: "Аппарат MeDioStar Monolith производства Asclepion (Германия)."
		},
		{
			title: "Три адреса в Мурманске",
			text: "Принимаем ежедневно с 9:00 до 21:00, без выходных."
		}
	];
	const how = [{
		title: "Что это",
		text: "MeDioStar Monolith — диодный двухволновой и александритовый лазеры в одном аппарате. Его применяют для эпиляции, а также для работы с состоянием кожи: тоном, пигментацией, сосудистыми проявлениями и другими задачами по рекомендации врача."
	}, {
		title: "Как это работает",
		text: "Лазерный импульс воздействует на выбранную зону, а контактное охлаждение защищает поверхность кожи. Параметры и количество процедур определяет врач на консультации."
	}];
	const tasks = [
		{
			title: "Эпиляция",
			text: "Удаление нежелательных волос на лице и теле."
		},
		{
			title: "Сосудистые проявления",
			text: "Применяют для работы с расширенными сосудами, сосудистыми звёздочками и сосудистыми образованиями: гемангиомами, ангиомами, венозными озёрами, пауковидными невусами."
		},
		{
			title: "Акне",
			text: "Применяют для работы с высыпаниями, в том числе с вульгарными и инверсными угрями. Подходит ли метод, определит врач."
		},
		{
			title: "Пигментация и тон",
			text: "Применяют для работы с эпидермальной пигментацией и осветления кожи, в том числе в интимных зонах."
		},
		{
			title: "Состояние кожи",
			text: "Улучшение текстуры и качества кожи по рекомендации врача."
		},
		{
			title: "Онихомикоз",
			text: "Лазерное воздействие на ногтевую пластину при грибковом поражении ногтей. Решение о процедуре принимает врач."
		}
	];
	const whenList = [
		"Нужно избавиться от нежелательных волос",
		"На коже заметны расширенные сосуды или сосудистые звёздочки",
		"Тон кожи неровный, есть пигментные пятна",
		"Хочется улучшить состояние кожи без хирургического вмешательства"
	];
	const steps = [
		{
			title: "Консультация",
			text: "Врач осмотрит кожу, определит зоны и расскажет о противопоказаниях и подготовке."
		},
		{
			title: "Процедура",
			text: "Врач подберёт параметры и проведёт воздействие с контактным охлаждением кожи."
		},
		{
			title: "После процедуры",
			text: "Врач объяснит, как ухаживать за кожей, почему важна защита от солнца, и назначит повторный визит, если он нужен."
		}
	];
	const faq = [
		{
			q: "Это больно?",
			a: "Ощущения индивидуальны: возможен дискомфорт, а охлаждение кожи помогает его снизить. Если вы беспокоитесь, обсудите это с врачом до процедуры."
		},
		{
			q: "Когда виден результат?",
			a: "Это зависит от задачи и состояния кожи. Результат у каждого пациента свой, оценить его можно будет после курса."
		},
		{
			q: "Сколько нужно процедур?",
			a: "Количество процедур и интервалы назначает врач после осмотра."
		},
		{
			q: "Как проходит восстановление?",
			a: "Реакция кожи индивидуальна. Что можно и нельзя делать после процедуры, врач расскажет подробно. В любом случае важна защита от солнца."
		},
		{
			q: "Можно ли делать процедуру после загара?",
			a: "Свежий загар обычно ограничение для лазерных процедур, поэтому о недавнем пребывании на солнце и в солярии обязательно скажите врачу."
		},
		{
			q: "Чем отличается от Lumecca?",
			a: "Это разные технологии: MeDioStar использует излучение лазера, Lumecca — интенсивный импульсный свет (IPL). Что подойдёт именно вам, решит врач на консультации."
		},
		{
			q: "Где сделать процедуру на лазере MeDioStar в Мурманске?",
			a: "В клинике эстетической косметологии A&J. Запишитесь онлайн или по номеру 78-70-30, администратор подскажет, в каком филиале проводится процедура."
		}
	];
	const contra = [
		"беременность и грудное вскармливание",
		"онкологические заболевания, подозрительные новообразования и родинки в зоне процедуры",
		"свежий загар, недавнее пребывание на солнце или в солярии",
		"приём препаратов, повышающих чувствительность кожи к свету",
		"воспаление, инфекция, герпес в стадии обострения, раны в зоне процедуры",
		"склонность к образованию келоидных рубцов",
		"обострение хронических и аутоиммунные заболевания"
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Лазер MeDioStar в Мурманске: эпиляция, сосуды, пигментация — клиника A&J",
		"description": "Лазер MeDioStar Monolith в Мурманске в клинике A&J: диодный и александритовый лазер для эпиляции, сосудистых проявлений и пигментации. Запись: 78-70-30",
		"data-astro-cid-3goswv5w": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero" data-astro-cid-3goswv5w> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-3goswv5w": true })} <div class="container" data-astro-cid-3goswv5w> <nav class="cs-crumbs" aria-label="Хлебные крошки" data-astro-cid-3goswv5w> <a href="/" data-astro-cid-3goswv5w>Главная</a><span aria-hidden="true" data-astro-cid-3goswv5w>/</span><a href="/cosmetology" data-astro-cid-3goswv5w>Аппаратная косметология</a><span class="cs-crumbs__sep" aria-hidden="true" data-astro-cid-3goswv5w>/</span><span aria-current="page" data-astro-cid-3goswv5w>Лазер MeDioStar Monolith</span> </nav> </div> <div class="container in-hero" data-astro-cid-3goswv5w> <div class="in-hero__text" data-astro-cid-3goswv5w> <p class="cs-eyebrow" data-astro-cid-3goswv5w>Аппаратная косметология</p> <h1 class="cs-hero__title" data-astro-cid-3goswv5w>Лазер MeDioStar Monolith <span data-astro-cid-3goswv5w>диодный и александритовый лазер</span></h1> <p class="cs-hero__lead" data-astro-cid-3goswv5w>Диодный двухволновой и александритовый лазеры в одном аппарате: эпиляция и работа с состоянием кожи. Врач подберёт параметры и количество процедур на консультации.</p> <div class="cs-actions" data-astro-cid-3goswv5w> <a class="cs-btn" href="#contact" data-astro-cid-3goswv5w>Записаться на консультацию</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")} data-astro-cid-3goswv5w> <span class="cs-phone__label" data-astro-cid-3goswv5w>или позвоните</span> <span class="cs-phone__num" data-astro-cid-3goswv5w>${site.phone.display}</span> </a> </div> </div> <div class="in-hero__visual" aria-hidden="true" data-astro-cid-3goswv5w> <img class="in-hero__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" aria-hidden="true" data-astro-cid-3goswv5w> <img class="in-hero__woman"${addAttribute(img("promoWoman"), "src")} alt="" width="700" height="700" fetchpriority="high" aria-hidden="true" data-astro-cid-3goswv5w> </div> </div> <div class="cs-benefits" data-astro-cid-3goswv5w> <ul class="container cs-benefits__list" data-astro-cid-3goswv5w> ${benefits.map((b) => renderTemplate`<li data-astro-cid-3goswv5w> <img${addAttribute(img("star"), "src")} alt="" width="15" height="15" data-astro-cid-3goswv5w> <div data-astro-cid-3goswv5w><strong data-astro-cid-3goswv5w>${b.title}</strong><span data-astro-cid-3goswv5w>${b.text}</span></div> </li>`)} </ul> </div> </section> <main data-astro-cid-3goswv5w> <section class="container cs-intro" data-astro-cid-3goswv5w> <p class="cs-eyebrow" data-astro-cid-3goswv5w>О процедуре</p> <h2 class="cs-title" data-astro-cid-3goswv5w>Что такое MeDioStar Monolith</h2> <p class="cs-intro__text" data-astro-cid-3goswv5w>MeDioStar Monolith — аппарат немецкой компании Asclepion, в котором объединены диодный двухволновой и александритовый лазеры. Его применяют для эпиляции и для работы с тоном, пигментацией, сосудистыми проявлениями и другими задачами. Результат у каждого свой: он зависит от состояния кожи и параметров, которые подбирает врач.</p> </section> <section class="container dv" data-astro-cid-3goswv5w> <div class="dv__card" data-astro-cid-3goswv5w> <div class="dv__pic" data-astro-cid-3goswv5w><img${addAttribute(img("deviceMediostar"), "src")} alt="Лазер MeDioStar Monolith" width="430" height="760" loading="lazy" data-astro-cid-3goswv5w></div> <div class="dv__text" data-astro-cid-3goswv5w> <p class="cs-eyebrow" data-astro-cid-3goswv5w>Об аппарате</p> <h2 data-astro-cid-3goswv5w>MeDioStar Monolith</h2> <p data-astro-cid-3goswv5w>Диодный двухволновой и александритовый лазеры в одном аппарате Asclepion, с контактным охлаждением кожи. Врач подбирает параметры воздействия под вашу задачу.</p> <dl class="dv__list" data-astro-cid-3goswv5w> <div data-astro-cid-3goswv5w><dt data-astro-cid-3goswv5w>Название</dt><dd data-astro-cid-3goswv5w>MeDioStar, наконечники Monolith и ALX</dd></div> <div data-astro-cid-3goswv5w><dt data-astro-cid-3goswv5w>Производитель</dt><dd data-astro-cid-3goswv5w>Asclepion Laser Technologies GmbH, Германия</dd></div> <div data-astro-cid-3goswv5w><dt data-astro-cid-3goswv5w>Технология</dt><dd data-astro-cid-3goswv5w>Диодный двухволновой и александритовый лазеры в одном аппарате, контактное охлаждение кожи</dd></div> <div data-astro-cid-3goswv5w><dt data-astro-cid-3goswv5w>Зоны</dt><dd data-astro-cid-3goswv5w>По рекомендации врача</dd></div> <div data-astro-cid-3goswv5w><dt data-astro-cid-3goswv5w>Регистрация</dt><dd data-astro-cid-3goswv5w>№ РЗН 2023/21739 от 19 декабря 2023 года</dd></div> </dl> </div> </div> </section> <section class="container bio-block" data-astro-cid-3goswv5w> <p class="cs-eyebrow" data-astro-cid-3goswv5w>Принцип действия</p> <h2 class="cs-title" data-astro-cid-3goswv5w>Как работает аппарат</h2> <ul class="bio-pair" data-astro-cid-3goswv5w> ${how.map((x) => renderTemplate`<li data-astro-cid-3goswv5w><h3 data-astro-cid-3goswv5w>${x.title}</h3><p data-astro-cid-3goswv5w>${x.text}</p></li>`)} </ul> </section> <section class="container bio-block" data-astro-cid-3goswv5w> <p class="cs-eyebrow" data-astro-cid-3goswv5w>Задачи</p> <h2 class="cs-title" data-astro-cid-3goswv5w>С чем работает процедура</h2> <ul class="bio-zones" data-astro-cid-3goswv5w> ${tasks.map((z) => renderTemplate`<li data-astro-cid-3goswv5w><h3 data-astro-cid-3goswv5w>${z.title}</h3><p data-astro-cid-3goswv5w>${z.text}</p></li>`)} </ul> </section> <section class="cs-results bio-results" data-astro-cid-3goswv5w> <div class="container cs-results__inner" data-astro-cid-3goswv5w> <div data-astro-cid-3goswv5w> <h2 class="cs-results__title" data-astro-cid-3goswv5w>Когда стоит задуматься о процедуре</h2> <p class="cs-results__note" data-astro-cid-3goswv5w>Нужна ли процедура именно вам, решит специалист.</p> </div> <ul class="cs-results__list" data-astro-cid-3goswv5w> ${whenList.map((r) => renderTemplate`<li data-astro-cid-3goswv5w>${r}</li>`)} </ul> </div> </section> <section class="container cs-steps" data-astro-cid-3goswv5w> <h2 class="section-title" data-astro-cid-3goswv5w>Как проходит процедура</h2> <ol class="cs-steps__list" data-astro-cid-3goswv5w> ${steps.map((s, i) => renderTemplate`<li data-astro-cid-3goswv5w> <span class="cs-steps__num" data-astro-cid-3goswv5w>${i + 1}</span> <h3 data-astro-cid-3goswv5w>${s.title}</h3> <p data-astro-cid-3goswv5w>${s.text}</p> </li>`)} </ol> </section> <section class="container in-faq" data-astro-cid-3goswv5w> <p class="cs-eyebrow" data-astro-cid-3goswv5w>Вопросы и ответы</p> <h2 class="cs-title" data-astro-cid-3goswv5w>Что обычно спрашивают</h2> <div class="in-faq__list" data-astro-cid-3goswv5w> ${faq.map((f, i) => renderTemplate`<details${addAttribute(i === 0, "open")} data-astro-cid-3goswv5w> <summary data-astro-cid-3goswv5w>${f.q}</summary> <p data-astro-cid-3goswv5w>${f.a}</p> </details>`)} </div> </section> <section class="container cs-med" data-astro-cid-3goswv5w> <div class="cs-med__card" data-astro-cid-3goswv5w> <h2 data-astro-cid-3goswv5w>Когда процедура может быть невозможна</h2> <ul data-astro-cid-3goswv5w> ${contra.map((c) => renderTemplate`<li style="font-size:var(--fs-body)" data-astro-cid-3goswv5w>${c}</li>`)} </ul> <p style="font-size:var(--fs-body)" data-astro-cid-3goswv5w>Это общий перечень, окончательное решение принимает врач. Имеются противопоказания. Необходима консультация специалиста.</p> </div> <div class="cs-med__card cs-med__card--alt" data-astro-cid-3goswv5w> <h2 data-astro-cid-3goswv5w>Другие процедуры для кожи</h2> <p class="in-cross__text" data-astro-cid-3goswv5w>Врач может сочетать методы. Посмотрите, что ещё есть в клинике.</p> <p class="in-cross__links" data-astro-cid-3goswv5w> <a href="/cosmetology" data-astro-cid-3goswv5w>Аппаратная косметология →</a> <a href="/lumecca" data-astro-cid-3goswv5w>IPL-фотоомоложение Lumecca →</a> <a href="/lazer" data-astro-cid-3goswv5w>Лазерная эпиляция →</a> <a href="/lazer_aleksandrit" data-astro-cid-3goswv5w>Александритовый лазер IXTRON-SPRINT →</a> <a href="/heleo4" data-astro-cid-3goswv5w>LED-терапия Heleo4 →</a> <a href="/neogen" data-astro-cid-3goswv5w>Плазменное омоложение NeoGen →</a> <a href="/intim-piling" data-astro-cid-3goswv5w>Интимный пилинг →</a> <a href="/biorevitalization" data-astro-cid-3goswv5w>Биоревитализация →</a> <a href="/sale" data-astro-cid-3goswv5w>Акции →</a> <a href="/estetica" data-astro-cid-3goswv5w>Эстетическая косметология →</a> </p> </div> </section> ${renderComponent($$result, "Directions", $$Directions, {
		"current": "/cosmetology",
		"data-astro-cid-3goswv5w": true
	})} <section class="cs-cta" data-astro-cid-3goswv5w> <div class="container cs-cta__inner" data-astro-cid-3goswv5w> <div data-astro-cid-3goswv5w> <h2 class="cs-cta__title" data-astro-cid-3goswv5w>Хотите узнать, подойдёт ли вам лазерная процедура?</h2> <p class="cs-cta__sub" data-astro-cid-3goswv5w>Приходите на консультацию: осмотрим кожу и подберём параметры процедуры.</p> <p class="cs-cta__warn" data-astro-cid-3goswv5w>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-3goswv5w>Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-3goswv5w": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-3goswv5w": true })} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/mediostar.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/mediostar.astro";
var $$url = "/mediostar.html";
// \0virtual:astro:page:src/pages/mediostar@_@astro
var page = () => mediostar_exports;
export { page };
