import { E as __exportAll, S as site, T as createComponent, a as $$Base, r as $$Header, t as $$Footer, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Directions } from "./Directions_aTyBd7D0.mjs";
// source/src/pages/lazer.astro
var lazer_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Lazer,
	file: () => $$file,
	url: () => $$url
});
var $$Lazer = createComponent(($$result, $$props, $$slots) => {
	const benefits = [
		{
			title: "Три аппарата",
			text: "Александритовый IXTRON-SPRINT, MeDioStar Monolith и диодный Magic One 4000W."
		},
		{
			title: "Подбор параметров",
			text: "С учётом фототипа кожи, плотности и структуры волос и зоны."
		},
		{
			title: "Системы охлаждения",
			text: "Помогают сделать процедуру мягче."
		},
		{
			title: "Медицинская клиника",
			text: "Лицензия и специалисты с медицинским образованием."
		}
	];
	const devices = [
		{
			id: "ixtron",
			href: "/lazer_aleksandrit",
			title: "Александритовый лазер IXTRON-SPRINT",
			forWhat: "Эпиляция любых зон, в том числе больших: ноги, спина, руки.",
			text: "Высокая частота вспышек и контактное охлаждение сапфировым кристаллом. Параметры энергии и глубины воздействия подбирают по фототипу.",
			branch: "Только в филиале на Карла Либкнехта",
			link: "Подробнее об александритовом лазере"
		},
		{
			id: "mediostar",
			href: "/mediostar",
			title: "MeDioStar Monolith",
			forWhat: "Эпиляция больших и небольших зон.",
			text: "Немецкий аппарат Asclepion: диодный двухволновой и александритовый лазеры в одном аппарате. Система охлаждения делает процедуру мягче.",
			branch: "Только в филиале на Воровского (ТЦ «Меридиан»)",
			link: "Подробнее об аппарате MeDioStar"
		},
		{
			id: "magic",
			href: "",
			title: "Диодный лазер Magic One 4000W",
			forWhat: "Эпиляция разных зон тела и лица.",
			text: "Диодный лазер российской компании «МеЛСиТек» для удаления нежелательных волос. Параметры и курс подбирает специалист.",
			branch: "Только в филиале на Кольском проспекте",
			link: ""
		}
	];
	const how = [{
		title: "Как работает лазер",
		text: "Лазер воздействует на меланин в волосе и разрушает волосяной фолликул. Со временем волосы становятся тоньше и растут реже."
	}, {
		title: "Почему нужен курс",
		text: "Лазер работает только с волосами в активной фазе роста, поэтому одной процедуры недостаточно. Количество сеансов зависит от зоны, гормонального фона и особенностей роста волос."
	}];
	const steps = [
		{
			title: "Консультация",
			text: "Специалист оценит зону, фототип кожи и волосы, расскажет о противопоказаниях и подготовке."
		},
		{
			title: "Процедура",
			text: "Специалист подберёт параметры по фототипу и проведёт процедуру на выбранной зоне."
		},
		{
			title: "После процедуры",
			text: "Вы получите рекомендации по уходу и график следующих посещений."
		}
	];
	const faq = [
		{
			q: "Какой аппарат выбрать?",
			a: "Это решает специалист на консультации: он учтёт фототип кожи, цвет и структуру волос и зону. Каждый аппарат работает в своём филиале."
		},
		{
			q: "Сколько нужно процедур?",
			a: "Количество сеансов индивидуально и зависит от зоны, гормонального фона и особенностей роста волос. Лазер работает с волосами в активной фазе роста, поэтому нужен курс. Его составит специалист."
		},
		{
			q: "Это больно?",
			a: "Ощущения индивидуальны. Системы охлаждения аппаратов делают процедуру мягче, параметры специалист подбирает под вашу кожу."
		},
		{
			q: "Можно ли загорать?",
			a: "Нет: активного загара нужно избегать за 2 недели до процедуры и 2 недели после неё. К загару относятся солнце, солярий и автозагар."
		},
		{
			q: "Какие зоны можно обработать?",
			a: "Процедуру проводят на любых зонах, где вы хотите избавиться от нежелательных волос."
		},
		{
			q: "Где сделать лазерную эпиляцию в Мурманске?",
			a: "В клинике A&J: в каждом из трёх филиалов работает свой лазер. Запишитесь онлайн или по номеру 78-70-30, администратор подскажет, где работает нужный вам аппарат."
		}
	];
	const contra = [
		"беременность и грудное вскармливание",
		"онкологические заболевания, подозрительные новообразования и родинки в зоне процедуры",
		"свежий загар, недавнее пребывание на солнце или в солярии, автозагар",
		"приём препаратов, повышающих чувствительность кожи к свету",
		"воспаление, инфекция, герпес в стадии обострения, раны в зоне процедуры",
		"склонность к образованию келоидных рубцов",
		"обострение хронических и аутоиммунные заболевания"
	];
	const prep = [
		"За 2–3 недели не удалять волосы воском, шугарингом или эпилятором.",
		"За 24 часа сбрить волосы в зоне процедуры.",
		"Избегать активного загара за 2 недели до процедуры и 2 недели после неё. К загару относятся активное солнце, солярий и автозагар."
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Лазерная эпиляция в Мурманске: 3 лазера, 3 адреса — клиника A&J",
		"description": "Лазерная эпиляция в Мурманске в клинике A&J: александритовый лазер IXTRON-SPRINT, MeDioStar Monolith и диодный Magic One, три филиала. Запись: 78-70-30",
		"data-astro-cid-ldkgrufz": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero" data-astro-cid-ldkgrufz> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-ldkgrufz": true })} <div class="container" data-astro-cid-ldkgrufz> <nav class="cs-crumbs" aria-label="Хлебные крошки" data-astro-cid-ldkgrufz> <a href="/" data-astro-cid-ldkgrufz>Главная</a><span aria-hidden="true" data-astro-cid-ldkgrufz>/</span><span aria-current="page" data-astro-cid-ldkgrufz>Лазерная эпиляция</span> </nav> </div> <div class="container in-hero" data-astro-cid-ldkgrufz> <div class="in-hero__text" data-astro-cid-ldkgrufz> <p class="cs-eyebrow" data-astro-cid-ldkgrufz>Лазерная эпиляция</p> <h1 class="cs-hero__title" data-astro-cid-ldkgrufz>Лазерная эпиляция <span data-astro-cid-ldkgrufz>на трёх аппаратах клиники</span></h1> <p class="cs-hero__lead" data-astro-cid-ldkgrufz>Удаление нежелательных волос на александритовом лазере IXTRON-SPRINT, аппарате MeDioStar Monolith и диодном лазере Magic One 4000W. Специалист подберёт аппарат и параметры на консультации.</p> <div class="cs-actions" data-astro-cid-ldkgrufz> <a class="cs-btn" href="#contact" data-astro-cid-ldkgrufz>Записаться на консультацию</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")} data-astro-cid-ldkgrufz> <span class="cs-phone__label" data-astro-cid-ldkgrufz>или позвоните</span> <span class="cs-phone__num" data-astro-cid-ldkgrufz>${site.phone.display}</span> </a> </div> </div> <div class="in-hero__visual" aria-hidden="true" data-astro-cid-ldkgrufz> <img class="in-hero__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" aria-hidden="true" data-astro-cid-ldkgrufz> <img class="in-hero__woman"${addAttribute(img("promoWoman"), "src")} alt="" width="700" height="700" fetchpriority="high" aria-hidden="true" data-astro-cid-ldkgrufz> </div> </div> <div class="cs-benefits" data-astro-cid-ldkgrufz> <ul class="container cs-benefits__list" data-astro-cid-ldkgrufz> ${benefits.map((b) => renderTemplate`<li data-astro-cid-ldkgrufz> <img${addAttribute(img("star"), "src")} alt="" width="15" height="15" data-astro-cid-ldkgrufz> <div data-astro-cid-ldkgrufz><strong data-astro-cid-ldkgrufz>${b.title}</strong><span data-astro-cid-ldkgrufz>${b.text}</span></div> </li>`)} </ul> </div> </section> <main data-astro-cid-ldkgrufz> <section class="container cs-intro" data-astro-cid-ldkgrufz> <p class="cs-eyebrow" data-astro-cid-ldkgrufz>О процедуре</p> <h2 class="cs-title" data-astro-cid-ldkgrufz>Лазерная эпиляция в A&amp;J</h2> <p class="cs-intro__text" data-astro-cid-ldkgrufz>Для удаления нежелательных волос в клинике используют три медицинских аппарата: александритовый лазер IXTRON-SPRINT, немецкий аппарат MeDioStar Monolith и диодный лазер Magic One 4000W. В клинике есть медицинская лицензия, процедуры проводят специалисты с медицинским образованием. Результат у каждого свой, он зависит от кожи, волос и курса.</p> </section> <section class="container cs-devices lz-devices" data-astro-cid-ldkgrufz> <p class="cs-eyebrow" data-astro-cid-ldkgrufz>Аппараты</p> <h2 class="cs-title" data-astro-cid-ldkgrufz>На чём проводим эпиляцию</h2> <ul class="cs-devices__grid" data-astro-cid-ldkgrufz> ${devices.map((d) => renderTemplate`<li class="cs-card"${addAttribute(d.id, "id")} data-astro-cid-ldkgrufz> <h3 data-astro-cid-ldkgrufz>${d.title}</h3> <p class="cs-card__for" data-astro-cid-ldkgrufz>${d.forWhat}</p> <p data-astro-cid-ldkgrufz>${d.text}</p> <p class="lz-branch" data-astro-cid-ldkgrufz>${d.branch}</p> ${d.href ? renderTemplate`<a class="cs-card__link"${addAttribute(d.href, "href")} data-astro-cid-ldkgrufz>${d.link} →</a>` : renderTemplate`<a class="cs-card__link"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-ldkgrufz>Записаться онлайн →</a>`} </li>`)} </ul> </section> <section class="container bio-block" data-astro-cid-ldkgrufz> <p class="cs-eyebrow" data-astro-cid-ldkgrufz>Принцип действия</p> <h2 class="cs-title" data-astro-cid-ldkgrufz>Как работает лазерная эпиляция</h2> <ul class="bio-pair" data-astro-cid-ldkgrufz> ${how.map((x) => renderTemplate`<li data-astro-cid-ldkgrufz><h3 data-astro-cid-ldkgrufz>${x.title}</h3><p data-astro-cid-ldkgrufz>${x.text}</p></li>`)} </ul> </section> <section class="container bio-block" data-astro-cid-ldkgrufz> <p class="cs-eyebrow" data-astro-cid-ldkgrufz>Подготовка</p> <h2 class="cs-title" data-astro-cid-ldkgrufz>Рекомендации перед процедурой</h2> <ul class="lz-list" data-astro-cid-ldkgrufz> ${prep.map((p) => renderTemplate`<li data-astro-cid-ldkgrufz>${p}</li>`)} </ul> </section> <section class="container cs-steps" data-astro-cid-ldkgrufz> <h2 class="section-title" data-astro-cid-ldkgrufz>Как проходит процедура</h2> <ol class="cs-steps__list" data-astro-cid-ldkgrufz> ${steps.map((s, i) => renderTemplate`<li data-astro-cid-ldkgrufz> <span class="cs-steps__num" data-astro-cid-ldkgrufz>${i + 1}</span> <h3 data-astro-cid-ldkgrufz>${s.title}</h3> <p data-astro-cid-ldkgrufz>${s.text}</p> </li>`)} </ol> </section> <section class="container in-faq" data-astro-cid-ldkgrufz> <p class="cs-eyebrow" data-astro-cid-ldkgrufz>Вопросы и ответы</p> <h2 class="cs-title" data-astro-cid-ldkgrufz>Что обычно спрашивают</h2> <div class="in-faq__list" data-astro-cid-ldkgrufz> ${faq.map((f, i) => renderTemplate`<details${addAttribute(i === 0, "open")} data-astro-cid-ldkgrufz> <summary data-astro-cid-ldkgrufz>${f.q}</summary> <p data-astro-cid-ldkgrufz>${f.a}</p> </details>`)} </div> </section> <section class="container cs-med" data-astro-cid-ldkgrufz> <div class="cs-med__card" data-astro-cid-ldkgrufz> <h2 data-astro-cid-ldkgrufz>Когда процедура может быть невозможна</h2> <ul data-astro-cid-ldkgrufz> ${contra.map((c) => renderTemplate`<li style="font-size:var(--fs-body)" data-astro-cid-ldkgrufz>${c}</li>`)} </ul> <p style="font-size:var(--fs-body)" data-astro-cid-ldkgrufz>Это общий перечень, окончательное решение принимает врач. Имеются противопоказания. Необходима консультация специалиста.</p> </div> <div class="cs-med__card cs-med__card--alt" data-astro-cid-ldkgrufz> <h2 data-astro-cid-ldkgrufz>Полезно почитать</h2> <p class="in-cross__text" data-astro-cid-ldkgrufz>Посмотрите, что ещё есть в клинике.</p> <p class="in-cross__links" data-astro-cid-ldkgrufz> <a href="/instructions#lazer" data-astro-cid-ldkgrufz>Памятка перед процедурой и после →</a> <a href="/lazer_aleksandrit" data-astro-cid-ldkgrufz>Александритовый лазер IXTRON-SPRINT →</a> <a href="/mediostar" data-astro-cid-ldkgrufz>Лазер MeDioStar Monolith →</a> <a href="/blog-lazer" data-astro-cid-ldkgrufz>Почему нельзя автозагар перед лазерной эпиляцией →</a> <a href="/cosmetology" data-astro-cid-ldkgrufz>Аппаратная косметология →</a> <a href="/sale" data-astro-cid-ldkgrufz>Акции →</a> </p> </div> </section> ${renderComponent($$result, "Directions", $$Directions, {
		"current": "/lazer",
		"data-astro-cid-ldkgrufz": true
	})} <section class="cs-cta" data-astro-cid-ldkgrufz> <div class="container cs-cta__inner" data-astro-cid-ldkgrufz> <div data-astro-cid-ldkgrufz> <h2 class="cs-cta__title" data-astro-cid-ldkgrufz>Хотите узнать, какой лазер подойдёт вам?</h2> <p class="cs-cta__sub" data-astro-cid-ldkgrufz>Приходите на консультацию: оценим кожу и волосы и подберём аппарат и параметры.</p> <p class="cs-cta__warn" data-astro-cid-ldkgrufz>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-ldkgrufz>Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-ldkgrufz": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-ldkgrufz": true })} <script src="/video-widget.js?v=4" data-src="/video/lazer.mp4" data-poster-src="/video/lazer-poster.webp" data-label="Видео: специалист клиники рассказывает о лазерной эпиляции" defer><\/script> ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/lazer.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/lazer.astro";
var $$url = "/lazer.html";
// \0virtual:astro:page:src/pages/lazer@_@astro
var page = () => lazer_exports;
export { page };
