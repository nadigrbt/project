import { E as __exportAll, S as site, T as createComponent, a as $$Base, r as $$Header, t as $$Footer, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Directions } from "./Directions_aTyBd7D0.mjs";
// source/src/pages/clean.astro
var clean_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Clean,
	file: () => $$file,
	url: () => $$url
});
var $$Clean = createComponent(($$result, $$props, $$slots) => {
	const videoUrl = "https://cd75615.tw1.ru/clean.mp4";
	const benefits = [
		{
			title: "Консультация косметолога",
			text: "Подберём вид чистки под тип и состояние кожи."
		},
		{
			title: "Пять видов чистки",
			text: "Ручная, комбинированная, атравматическая и две аппаратные."
		},
		{
			title: "Профессиональная косметика",
			text: "Christina Comodex и Holy Land."
		},
		{
			title: "Аппараты для чистки",
			text: "PRO FACIAL и HydraFacial Allegro."
		}
	];
	const types = [
		{
			id: "manual",
			title: "Ручная чистка лица",
			forWhat: "Загрязнения, чёрные точки, неровная кожа.",
			text: "Косметолог вручную очищает кожу от загрязнений и омертвевших клеток, удаляет чёрные точки и делает массаж. Используются специальные инструменты и косметика, подобранные под ваш тип кожи.",
			ind: []
		},
		{
			id: "comodex",
			title: "Комбинированная чистка Christina Comodex",
			forWhat: "Жирная и проблемная кожа.",
			text: "Профессиональная линия Christina Comodex: 7 этапов нанесения косметических средств, механическая чистка инструментами и дополнительная чистка ультразвуком.",
			ind: [
				"жирная, проблемная кожа",
				"акне, комедоны, сальные пробки",
				"нездоровый цвет лица, воспаления, покраснения",
				"расширенные поры"
			]
		},
		{
			id: "holyland",
			title: "Атравматическая чистка Holy Land",
			forWhat: "Для сухой, жирной, нормальной и комбинированной кожи.",
			text: "Протокол из 9 этапов на косметике Holy Land. Длительность зависит от состояния кожи.",
			ind: [
				"нездоровый цвет лица",
				"сальные пробки, прыщи, угри",
				"потеря эластичности и упругости",
				"сухость, шелушение",
				"широкие поры, бугристый рельеф"
			]
		},
		{
			id: "profacial",
			title: "Аппаратный уход PRO FACIAL",
			forWhat: "Комплексный уход за один визит.",
			text: "Четыре этапа на одном аппарате: аквапилинг, ионофорез, ультразвук и многополюсный RF-лифтинг.",
			ind: []
		},
		{
			id: "hydrafacial",
			title: "Аппаратная чистка HydraFacial",
			forWhat: "Очищение, отшелушивание и увлажнение.",
			text: "Вакуумное очищение пор, мягкое отшелушивание и насыщение кожи увлажняющими сыворотками. Несколько программ под задачу.",
			ind: []
		}
	];
	const profacial = [
		"Аквапилинг — бережное отшелушивание, глубокое очищение и увлажнение кожи специальной насадкой.",
		"Ионофорез — слабые токи улучшают микроциркуляцию и помогают активным веществам проникнуть в кожу.",
		"Ультразвук — стимулирует микроциркуляцию и лимфодренаж.",
		"Многополюсный RF-лифтинг — прогревает кожу, поддерживает её упругость и выработку коллагена."
	];
	const hydra = [
		"Базовая: демакияж, эксфолиация, экстракция, гидратация, защита.",
		"Глубокое очищение: демакияж, эксфолиация, экстракция, механическое удаление комедонов, антисептическая маска, защита.",
		"Интенсивное увлажнение: демакияж, эксфолиация, увлажняющая сыворотка, гидратация, увлажняющая маска, защита."
	];
	const whenList = [
		"Чёрные точки, комедоны, сальные пробки",
		"Расширенные поры и неровный рельеф",
		"Тусклый, нездоровый цвет лица",
		"Сухость, шелушение, усталый вид кожи",
		"Жирная или проблемная кожа, акне и постакне"
	];
	const steps = [
		{
			title: "Консультация",
			text: "Косметолог оценит тип и состояние кожи и подберёт вид чистки."
		},
		{
			title: "Чистка",
			text: "Очищение, отшелушивание и удаление загрязнений по протоколу выбранной процедуры, затем успокаивающие и увлажняющие средства."
		},
		{
			title: "Рекомендации",
			text: "Косметолог расскажет, как ухаживать за кожей после чистки и когда прийти снова."
		}
	];
	const faq = [
		{
			q: "Какую чистку выбрать?",
			a: "Это зависит от типа и состояния кожи. Ручная и комбинированная подходят для жирной и проблемной кожи, атравматическая — для разных типов кожи, аппаратные сочетают очищение с уходом. Точнее подскажет косметолог на консультации."
		},
		{
			q: "Чем ручная чистка отличается от аппаратной?",
			a: "При ручной чистке косметолог очищает кожу инструментами и руками, при аппаратной используется специальный прибор. Часто методы сочетают."
		},
		{
			q: "Будет ли покраснение после чистки?",
			a: "После ручной и комбинированной чистки кожа может быть покрасневшей и чувствительной, обычно это быстро проходит. Реакция кожи индивидуальна, подробности расскажет косметолог."
		},
		{
			q: "Как часто нужно делать чистку?",
			a: "Частоту подбирает косметолог в зависимости от типа кожи и выбранной процедуры."
		},
		{
			q: "Где сделать чистку лица в Мурманске?",
			a: "В клинике A&J: ручную, комбинированную и аппаратную чистку (HydraFacial, PRO FACIAL) проводят косметологи клиники. Запишитесь онлайн или по номеру 78-70-30, администратор подскажет, в каком филиале проводится процедура."
		}
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Чистка лица в Мурманске: ручная, HydraFacial, Holy Land — клиника A&J",
		"description": "Чистка лица в Мурманске в клинике A&J: ручная, Christina Comodex, атравматическая Holy Land, аппаратная HydraFacial и PRO FACIAL. Запись: 78-70-30",
		"data-astro-cid-6peqqe6e": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero" data-astro-cid-6peqqe6e> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-6peqqe6e": true })} <div class="container" data-astro-cid-6peqqe6e> <nav class="cs-crumbs" aria-label="Хлебные крошки" data-astro-cid-6peqqe6e> <a href="/" data-astro-cid-6peqqe6e>Главная</a><span aria-hidden="true" data-astro-cid-6peqqe6e>/</span><a href="/estetica" data-astro-cid-6peqqe6e>Эстетическая косметология</a><span class="cs-crumbs__sep" aria-hidden="true" data-astro-cid-6peqqe6e>/</span><span aria-current="page" data-astro-cid-6peqqe6e>Чистки лица</span> </nav> </div> <div class="container in-hero" data-astro-cid-6peqqe6e> <div class="in-hero__text" data-astro-cid-6peqqe6e> <p class="cs-eyebrow" data-astro-cid-6peqqe6e>Эстетическая косметология</p> <h1 class="cs-hero__title" data-astro-cid-6peqqe6e>Чистки лица <span data-astro-cid-6peqqe6e>ручные и аппаратные</span></h1> <p class="cs-hero__lead" data-astro-cid-6peqqe6e>Процедуры, которые помогают очистить кожу от загрязнений и чёрных точек и улучшить её состояние. После чистки кожа выглядит более гладкой и свежей. Вид чистки косметолог подберёт на консультации.</p> <div class="cs-actions" data-astro-cid-6peqqe6e> <a class="cs-btn" href="#contact" data-astro-cid-6peqqe6e>Записаться на консультацию</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")} data-astro-cid-6peqqe6e> <span class="cs-phone__label" data-astro-cid-6peqqe6e>или позвоните</span> <span class="cs-phone__num" data-astro-cid-6peqqe6e>${site.phone.display}</span> </a> </div> </div> <div class="in-hero__visual" data-astro-cid-6peqqe6e> <img class="in-hero__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" aria-hidden="true" data-astro-cid-6peqqe6e> <img class="in-hero__woman"${addAttribute(img("cleanWoman"), "src")} alt="Девушка с чистой ухоженной кожей лица" width="700" height="700" fetchpriority="high" data-astro-cid-6peqqe6e> </div> </div> <div class="cs-benefits" data-astro-cid-6peqqe6e> <ul class="container cs-benefits__list" data-astro-cid-6peqqe6e> ${benefits.map((b) => renderTemplate`<li data-astro-cid-6peqqe6e> <img${addAttribute(img("star"), "src")} alt="" width="15" height="15" data-astro-cid-6peqqe6e> <div data-astro-cid-6peqqe6e><strong data-astro-cid-6peqqe6e>${b.title}</strong><span data-astro-cid-6peqqe6e>${b.text}</span></div> </li>`)} </ul> </div> </section> <main data-astro-cid-6peqqe6e> <section class="container cs-intro" data-astro-cid-6peqqe6e> <p class="cs-eyebrow" data-astro-cid-6peqqe6e>О процедуре</p> <h2 class="cs-title" data-astro-cid-6peqqe6e>Зачем нужна чистка лица</h2> <p class="cs-intro__text" data-astro-cid-6peqqe6e>Чистка помогает убрать загрязнения, чёрные точки и омертвевшие клетки, которые не смываются домашним уходом. В клинике есть ручная, комбинированная и атравматическая чистки на профессиональной косметике и аппаратные процедуры на PRO FACIAL и HydraFacial. Какой вид подойдёт вам, зависит от типа и состояния кожи. Результат у каждого свой.</p> </section> <section class="container cs-devices lz-devices" data-astro-cid-6peqqe6e> <p class="cs-eyebrow" data-astro-cid-6peqqe6e>Виды чисток</p> <h2 class="cs-title" data-astro-cid-6peqqe6e>Какие чистки мы делаем</h2> <ul class="cs-devices__grid" data-astro-cid-6peqqe6e> ${types.map((t) => renderTemplate`<li class="cs-card"${addAttribute(t.id, "id")} data-astro-cid-6peqqe6e> <h3 data-astro-cid-6peqqe6e>${t.title}</h3> <p class="cs-card__for" data-astro-cid-6peqqe6e>${t.forWhat}</p> <p data-astro-cid-6peqqe6e>${t.text}</p> ${t.ind.length > 0 && renderTemplate`<ul class="cl-ind" data-astro-cid-6peqqe6e>${t.ind.map((i) => renderTemplate`<li data-astro-cid-6peqqe6e>${i}</li>`)}</ul>`} ${t.id === "profacial" || t.id === "hydrafacial" ? renderTemplate`<a class="cs-card__link"${addAttribute(`#dv-${t.id}`, "href")} data-astro-cid-6peqqe6e>Об аппарате →</a>` : renderTemplate`<a class="cs-card__link"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-6peqqe6e>Записаться онлайн →</a>`} </li>`)} </ul> </section> <section class="container dv" id="dv-hydrafacial" data-astro-cid-6peqqe6e> <div class="dv__card" data-astro-cid-6peqqe6e> <div class="dv__pic" data-astro-cid-6peqqe6e><img class="dv__img--wide"${addAttribute(img("deviceHydrafacial"), "src")} alt="Аппарат HydraFacial Allegro для аппаратной чистки лица" width="640" height="597" loading="lazy" data-astro-cid-6peqqe6e></div> <div class="dv__text" data-astro-cid-6peqqe6e> <p class="cs-eyebrow" data-astro-cid-6peqqe6e>Аппарат для чистки</p> <h2 data-astro-cid-6peqqe6e>HydraFacial Allegro</h2> <p data-astro-cid-6peqqe6e>Вакуумное очищение пор, мягкое отшелушивание и насыщение кожи увлажняющими сыворотками. Программу косметолог подбирает под задачу:</p> <ul class="cl-steps" data-astro-cid-6peqqe6e>${hydra.map((x) => renderTemplate`<li data-astro-cid-6peqqe6e>${x}</li>`)}</ul> <dl class="dv__list" data-astro-cid-6peqqe6e> <div data-astro-cid-6peqqe6e><dt data-astro-cid-6peqqe6e>Производитель</dt><dd data-astro-cid-6peqqe6e>Edge Systems, США</dd></div> <div data-astro-cid-6peqqe6e><dt data-astro-cid-6peqqe6e>Регистрация</dt><dd data-astro-cid-6peqqe6e>РЗН 2016/3600 от 28.01.2016</dd></div> </dl> </div> </div> </section> <section class="container dv" id="dv-profacial" data-astro-cid-6peqqe6e> <div class="dv__card" data-astro-cid-6peqqe6e> <div class="dv__pic" data-astro-cid-6peqqe6e><img class="dv__img--wide"${addAttribute(img("deviceProfacial"), "src")} alt="Аппарат PRO FACIAL для аппаратной чистки и ухода за кожей лица" width="800" height="777" loading="lazy" data-astro-cid-6peqqe6e></div> <div class="dv__text" data-astro-cid-6peqqe6e> <p class="cs-eyebrow" data-astro-cid-6peqqe6e>Аппарат для чистки</p> <h2 data-astro-cid-6peqqe6e>PRO FACIAL</h2> <p data-astro-cid-6peqqe6e>Позволяет за один визит последовательно провести четыре этапа ухода:</p> <ol class="cl-steps" data-astro-cid-6peqqe6e>${profacial.map((x) => renderTemplate`<li data-astro-cid-6peqqe6e>${x}</li>`)}</ol> <dl class="dv__list" data-astro-cid-6peqqe6e> <div data-astro-cid-6peqqe6e><dt data-astro-cid-6peqqe6e>Производитель</dt><dd data-astro-cid-6peqqe6e>Seoulin Medicare, Республика Корея</dd></div> <div data-astro-cid-6peqqe6e><dt data-astro-cid-6peqqe6e>Регистрация</dt><dd data-astro-cid-6peqqe6e>РЗН 2020/12201 от 07.10.2020</dd></div> </dl> </div> </div> </section> <section class="container dv" id="dv-scrubber" data-astro-cid-6peqqe6e> <div class="dv__card" data-astro-cid-6peqqe6e> <div class="dv__pic" data-astro-cid-6peqqe6e><img class="dv__img--sm"${addAttribute(img("deviceScrubber"), "src")} alt="Ультразвуковой скрабер для чистки лица" width="505" height="800" loading="lazy" data-astro-cid-6peqqe6e></div> <div class="dv__text" data-astro-cid-6peqqe6e> <p class="cs-eyebrow" data-astro-cid-6peqqe6e>Аппарат для чистки</p> <h2 data-astro-cid-6peqqe6e>Ультразвуковой скрабер</h2> <p data-astro-cid-6peqqe6e>Металлическая лопатка-насадка колеблется с ультразвуковой частотой. Скрабер мягко очищает поверхность кожи и поры без механического давления. Косметолог использует его в комбинированной чистке и как отдельный этап ухода, режим подбирает под тип кожи.</p> </div> </div> </section> <section class="cs-results bio-results" data-astro-cid-6peqqe6e> <div class="container cs-results__inner" data-astro-cid-6peqqe6e> <div data-astro-cid-6peqqe6e> <h2 class="cs-results__title" data-astro-cid-6peqqe6e>Когда стоит сделать чистку</h2> <p class="cs-results__note" data-astro-cid-6peqqe6e>Какой вид чистки нужен именно вам, подскажет косметолог.</p> </div> <ul class="cs-results__list" data-astro-cid-6peqqe6e> ${whenList.map((r) => renderTemplate`<li data-astro-cid-6peqqe6e>${r}</li>`)} </ul> </div> </section> <section class="container cs-steps" data-astro-cid-6peqqe6e> <h2 class="section-title" data-astro-cid-6peqqe6e>Как проходит процедура</h2> <ol class="cs-steps__list" data-astro-cid-6peqqe6e> ${steps.map((s, i) => renderTemplate`<li data-astro-cid-6peqqe6e> <span class="cs-steps__num" data-astro-cid-6peqqe6e>${i + 1}</span> <h3 data-astro-cid-6peqqe6e>${s.title}</h3> <p data-astro-cid-6peqqe6e>${s.text}</p> </li>`)} </ol> </section> <section class="container in-faq" data-astro-cid-6peqqe6e> <p class="cs-eyebrow" data-astro-cid-6peqqe6e>Вопросы и ответы</p> <h2 class="cs-title" data-astro-cid-6peqqe6e>Что обычно спрашивают</h2> <div class="in-faq__list" data-astro-cid-6peqqe6e> ${faq.map((f, i) => renderTemplate`<details${addAttribute(i === 0, "open")} data-astro-cid-6peqqe6e> <summary data-astro-cid-6peqqe6e>${f.q}</summary> <p data-astro-cid-6peqqe6e>${f.a}</p> </details>`)} </div> </section> <section class="container cs-med" data-astro-cid-6peqqe6e> <div class="cs-med__card" data-astro-cid-6peqqe6e> <h2 data-astro-cid-6peqqe6e>Когда процедура может быть невозможна</h2> <p style="font-size:var(--fs-body)" data-astro-cid-6peqqe6e>Противопоказания к процедуре есть, их перечень специалист называет на консультации после осмотра. Имеются противопоказания. Необходима консультация специалиста.</p> </div> <div class="cs-med__card cs-med__card--alt" data-astro-cid-6peqqe6e> <h2 data-astro-cid-6peqqe6e>Другие процедуры для кожи</h2> <p class="in-cross__text" data-astro-cid-6peqqe6e>Чистку часто сочетают с другими процедурами. Посмотрите, что ещё есть в клинике.</p> <p class="in-cross__links" data-astro-cid-6peqqe6e> <a href="/instructions#clean" data-astro-cid-6peqqe6e>Памятка перед процедурой и после →</a> <a href="/estetica" data-astro-cid-6peqqe6e>Эстетическая косметология →</a> <a href="/estetica#peel" data-astro-cid-6peqqe6e>Пилинги →</a> <a href="/heleo4" data-astro-cid-6peqqe6e>LED-терапия Heleo4 →</a> <a href="/rubcy-posle-akne" data-astro-cid-6peqqe6e>Лечение рубцов после акне →</a> <a href="/biorevitalization" data-astro-cid-6peqqe6e>Биоревитализация →</a> <a href="/cosmetology" data-astro-cid-6peqqe6e>Аппаратная косметология →</a> <a href="/sale" data-astro-cid-6peqqe6e>Акции →</a> </p> </div> </section> ${renderComponent($$result, "Directions", $$Directions, {
		"current": "/estetica",
		"data-astro-cid-6peqqe6e": true
	})} <section class="cs-cta" data-astro-cid-6peqqe6e> <div class="container cs-cta__inner" data-astro-cid-6peqqe6e> <div data-astro-cid-6peqqe6e> <h2 class="cs-cta__title" data-astro-cid-6peqqe6e>Не знаете, какую чистку выбрать?</h2> <p class="cs-cta__sub" data-astro-cid-6peqqe6e>Приходите на консультацию: косметолог оценит кожу и подберёт процедуру.</p> <p class="cs-cta__warn" data-astro-cid-6peqqe6e>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-6peqqe6e>Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-6peqqe6e": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-6peqqe6e": true })} <script src="/video-widget.js?v=4"${addAttribute(videoUrl, "data-src")} defer><\/script> ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/clean.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/clean.astro";
var $$url = "/clean.html";
// \0virtual:astro:page:src/pages/clean@_@astro
var page = () => clean_exports;
export { page };
