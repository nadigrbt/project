import { E as __exportAll, S as site, T as createComponent, a as $$Base, r as $$Header, t as $$Footer, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Directions } from "./Directions_aTyBd7D0.mjs";
// source/src/pages/lumecca.astro
var lumecca_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Lumecca,
	file: () => $$file,
	url: () => $$url
});
var $$Lumecca = createComponent(($$result, $$props, $$slots) => {
	const benefits = [
		{
			title: "Консультация перед процедурой",
			text: "Врач оценит состояние кожи, подберёт параметры и расскажет о противопоказаниях."
		},
		{
			title: "Без разрезов и инъекций",
			text: "Воздействие интенсивным импульсным светом, без хирургического вмешательства."
		},
		{
			title: "Сертифицированное оборудование",
			text: "Аппарат InMode с насадкой Lumecca."
		},
		{
			title: "Три адреса в Мурманске",
			text: "Принимаем ежедневно с 9:00 до 21:00, без выходных."
		}
	];
	const how = [{
		title: "Что это",
		text: "Фотоомоложение IPL — аппаратная процедура для улучшения состояния кожи с помощью интенсивного импульсного света (Intense Pulsed Light)."
	}, {
		title: "Как это работает",
		text: "Световой импульс поглощается пигментом и сосудами в верхних слоях кожи и стимулирует её обновление. Насадка Lumecca позволяет настроить параметры под тип кожи и вашу задачу, их подбирает врач."
	}];
	const tasks = [
		{
			title: "Пигментные пятна",
			text: "Возрастная и солнечная пигментация."
		},
		{
			title: "Сосудистые звёздочки и покраснения",
			text: "Поверхностные сосудистые проявления на коже."
		},
		{
			title: "Тон и текстура кожи",
			text: "Неровный тон, тусклая кожа, возрастные изменения."
		}
	];
	const zones = [
		"Лицо",
		"Шея",
		"Декольте",
		"Руки"
	];
	const whenList = [
		"На коже появились пигментные пятна",
		"Заметны сосудистые звёздочки или покраснения",
		"Тон кожи стал неровным, а кожа тусклой",
		"Хочется улучшить качество кожи без хирургического вмешательства"
	];
	const steps = [
		{
			title: "Консультация",
			text: "Врач осмотрит кожу, определит зоны и расскажет о противопоказаниях и подготовке."
		},
		{
			title: "Процедура",
			text: "Врач наносит гель и проводит воздействие светом, подобрав параметры под вашу кожу."
		},
		{
			title: "После процедуры",
			text: "Врач объяснит, как ухаживать за кожей, почему важна защита от солнца, и назначит повторный визит, если он нужен."
		}
	];
	const faq = [
		{
			q: "Это больно?",
			a: "Ощущения индивидуальны: во время процедуры возможен дискомфорт. Если вы беспокоитесь, обсудите обезболивание с врачом до процедуры."
		},
		{
			q: "Когда виден результат?",
			a: "Это зависит от состояния кожи и задачи. Результат у каждого пациента свой, оценить его можно будет после курса."
		},
		{
			q: "Сколько нужно процедур?",
			a: "Обычно требуется несколько процедур. Количество и интервалы назначает врач после осмотра."
		},
		{
			q: "Как проходит восстановление?",
			a: "Реакция кожи индивидуальна. Что можно и нельзя делать после процедуры, врач расскажет подробно. В любом случае важна защита от солнца."
		},
		{
			q: "Можно ли делать процедуру после загара?",
			a: "Свежий загар обычно ограничение для IPL, поэтому о недавнем пребывании на солнце и в солярии обязательно скажите врачу."
		},
		{
			q: "Чем отличается от лазера MeDioStar?",
			a: "Это разные технологии: Lumecca использует широкополосный импульсный свет, лазер — излучение одной длины волны. Что подойдёт именно вам, решит врач на консультации."
		},
		{
			q: "Люмекка, Lumecca и IPL — это одно и то же?",
			a: "Lumecca (по-русски пишут «Люмекка») — насадка IPL компании InMode. IPL — интенсивный импульсный свет, поэтому процедуру называют фотоомоложением или IPL-терапией."
		},
		{
			q: "Где сделать фотоомоложение в Мурманске?",
			a: "В клинике A&J на аппарате InMode Lumecca. Запишитесь онлайн или по номеру 78-70-30, администратор подскажет, в каком филиале проводится процедура."
		}
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Фотоомоложение Lumecca в Мурманске: пигментация, сосуды — клиника A&J",
		"description": "Фотоомоложение Lumecca (IPL) в Мурманске в клинике A&J: пигментация, сосудистые проявления и тон кожи лица, шеи, декольте и рук. Запись: 78-70-30",
		"data-astro-cid-kxd6jc5z": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero" data-astro-cid-kxd6jc5z> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-kxd6jc5z": true })} <div class="container" data-astro-cid-kxd6jc5z> <nav class="cs-crumbs" aria-label="Хлебные крошки" data-astro-cid-kxd6jc5z> <a href="/" data-astro-cid-kxd6jc5z>Главная</a><span aria-hidden="true" data-astro-cid-kxd6jc5z>/</span><a href="/cosmetology" data-astro-cid-kxd6jc5z>Аппаратная косметология</a><span class="cs-crumbs__sep" aria-hidden="true" data-astro-cid-kxd6jc5z>/</span><span aria-current="page" data-astro-cid-kxd6jc5z>IPL-фотоомоложение Lumecca</span> </nav> </div> <div class="container in-hero" data-astro-cid-kxd6jc5z> <div class="in-hero__text" data-astro-cid-kxd6jc5z> <p class="cs-eyebrow" data-astro-cid-kxd6jc5z>Аппаратная косметология</p> <h1 class="cs-hero__title" data-astro-cid-kxd6jc5z>IPL-фотоомоложение <span data-astro-cid-kxd6jc5z>на аппарате InMode Lumecca</span></h1> <p class="cs-hero__lead" data-astro-cid-kxd6jc5z>Интенсивный импульсный свет для работы с пигментацией, сосудистыми проявлениями, тоном и текстурой кожи. Врач подберёт параметры и количество процедур на консультации.</p> <div class="cs-actions" data-astro-cid-kxd6jc5z> <a class="cs-btn" href="#contact" data-astro-cid-kxd6jc5z>Записаться на консультацию</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")} data-astro-cid-kxd6jc5z> <span class="cs-phone__label" data-astro-cid-kxd6jc5z>или позвоните</span> <span class="cs-phone__num" data-astro-cid-kxd6jc5z>${site.phone.display}</span> </a> </div> </div> <div class="in-hero__visual" aria-hidden="true" data-astro-cid-kxd6jc5z> <img class="in-hero__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" aria-hidden="true" data-astro-cid-kxd6jc5z> <img class="in-hero__woman"${addAttribute(img("promoWoman"), "src")} alt="" width="700" height="700" fetchpriority="high" aria-hidden="true" data-astro-cid-kxd6jc5z> </div> </div> <div class="cs-benefits" data-astro-cid-kxd6jc5z> <ul class="container cs-benefits__list" data-astro-cid-kxd6jc5z> ${benefits.map((b) => renderTemplate`<li data-astro-cid-kxd6jc5z> <img${addAttribute(img("star"), "src")} alt="" width="15" height="15" data-astro-cid-kxd6jc5z> <div data-astro-cid-kxd6jc5z><strong data-astro-cid-kxd6jc5z>${b.title}</strong><span data-astro-cid-kxd6jc5z>${b.text}</span></div> </li>`)} </ul> </div> </section> <main data-astro-cid-kxd6jc5z> <section class="container cs-intro" data-astro-cid-kxd6jc5z> <p class="cs-eyebrow" data-astro-cid-kxd6jc5z>О процедуре</p> <h2 class="cs-title" data-astro-cid-kxd6jc5z>Что такое IPL-фотоомоложение</h2> <p class="cs-intro__text" data-astro-cid-kxd6jc5z>IPL-фотоомоложение — процедура, в которой импульсы света воздействуют на пигмент и поверхностные сосуды кожи. Результат у каждого свой: он зависит от состояния кожи и параметров, которые подбирает врач. Обычно нужно несколько процедур.</p> </section> <section class="container dv" data-astro-cid-kxd6jc5z> <div class="dv__card" data-astro-cid-kxd6jc5z> <div class="dv__pic" data-astro-cid-kxd6jc5z><img${addAttribute(img("deviceLumecca"), "src")} alt="Аппарат InMode с насадкой Lumecca для IPL-фотоомоложения" width="429" height="760" loading="lazy" data-astro-cid-kxd6jc5z></div> <div class="dv__text" data-astro-cid-kxd6jc5z> <p class="cs-eyebrow" data-astro-cid-kxd6jc5z>Об аппарате</p> <h2 data-astro-cid-kxd6jc5z>InMode Lumecca</h2> <p data-astro-cid-kxd6jc5z>Аппарат InMode с насадкой Lumecca для IPL-фотоомоложения: интенсивный импульсный свет воздействует на пигмент и поверхностные сосуды. Врач настраивает параметры под тип кожи и вашу задачу.</p> <dl class="dv__list" data-astro-cid-kxd6jc5z> <div data-astro-cid-kxd6jc5z><dt data-astro-cid-kxd6jc5z>Название</dt><dd data-astro-cid-kxd6jc5z>Аппарат косметологический InMode, насадка Lumecca 515</dd></div> <div data-astro-cid-kxd6jc5z><dt data-astro-cid-kxd6jc5z>Производитель</dt><dd data-astro-cid-kxd6jc5z>InMode, Израиль (в регистрационном удостоверении — Invasix Ltd.)</dd></div> <div data-astro-cid-kxd6jc5z><dt data-astro-cid-kxd6jc5z>Технология</dt><dd data-astro-cid-kxd6jc5z>IPL — интенсивный импульсный свет</dd></div> <div data-astro-cid-kxd6jc5z><dt data-astro-cid-kxd6jc5z>Зоны</dt><dd data-astro-cid-kxd6jc5z>Лицо, шея, декольте, руки</dd></div> <div data-astro-cid-kxd6jc5z><dt data-astro-cid-kxd6jc5z>Регистрация</dt><dd data-astro-cid-kxd6jc5z>№ РЗН 2016/3953 от 15 апреля 2016 года</dd></div> </dl> </div> </div> </section> <section class="container bio-block" data-astro-cid-kxd6jc5z> <p class="cs-eyebrow" data-astro-cid-kxd6jc5z>Принцип действия</p> <h2 class="cs-title" data-astro-cid-kxd6jc5z>Как работает аппарат</h2> <ul class="bio-pair" data-astro-cid-kxd6jc5z> ${how.map((x) => renderTemplate`<li data-astro-cid-kxd6jc5z><h3 data-astro-cid-kxd6jc5z>${x.title}</h3><p data-astro-cid-kxd6jc5z>${x.text}</p></li>`)} </ul> </section> <section class="container bio-block" data-astro-cid-kxd6jc5z> <p class="cs-eyebrow" data-astro-cid-kxd6jc5z>Задачи</p> <h2 class="cs-title" data-astro-cid-kxd6jc5z>С чем работает процедура</h2> <ul class="bio-zones" data-astro-cid-kxd6jc5z> ${tasks.map((z) => renderTemplate`<li data-astro-cid-kxd6jc5z><h3 data-astro-cid-kxd6jc5z>${z.title}</h3><p data-astro-cid-kxd6jc5z>${z.text}</p></li>`)} </ul> </section> <section class="container bio-block" data-astro-cid-kxd6jc5z> <p class="cs-eyebrow" data-astro-cid-kxd6jc5z>Зоны</p> <h2 class="cs-title" data-astro-cid-kxd6jc5z>Какие зоны обрабатывают</h2> <ul class="bio-zones lm-zones" data-astro-cid-kxd6jc5z> ${zones.map((z) => renderTemplate`<li data-astro-cid-kxd6jc5z><h3 data-astro-cid-kxd6jc5z>${z}</h3></li>`)} </ul> </section> <section class="cs-results bio-results" data-astro-cid-kxd6jc5z> <div class="container cs-results__inner" data-astro-cid-kxd6jc5z> <div data-astro-cid-kxd6jc5z> <h2 class="cs-results__title" data-astro-cid-kxd6jc5z>Когда стоит задуматься о процедуре</h2> <p class="cs-results__note" data-astro-cid-kxd6jc5z>Нужна ли процедура именно вам, решит специалист.</p> </div> <ul class="cs-results__list" data-astro-cid-kxd6jc5z> ${whenList.map((r) => renderTemplate`<li data-astro-cid-kxd6jc5z>${r}</li>`)} </ul> </div> </section> <section class="container cs-steps" data-astro-cid-kxd6jc5z> <h2 class="section-title" data-astro-cid-kxd6jc5z>Как проходит процедура</h2> <ol class="cs-steps__list" data-astro-cid-kxd6jc5z> ${steps.map((s, i) => renderTemplate`<li data-astro-cid-kxd6jc5z> <span class="cs-steps__num" data-astro-cid-kxd6jc5z>${i + 1}</span> <h3 data-astro-cid-kxd6jc5z>${s.title}</h3> <p data-astro-cid-kxd6jc5z>${s.text}</p> </li>`)} </ol> </section> <section class="container in-faq" data-astro-cid-kxd6jc5z> <p class="cs-eyebrow" data-astro-cid-kxd6jc5z>Вопросы и ответы</p> <h2 class="cs-title" data-astro-cid-kxd6jc5z>Что обычно спрашивают</h2> <div class="in-faq__list" data-astro-cid-kxd6jc5z> ${faq.map((f, i) => renderTemplate`<details${addAttribute(i === 0, "open")} data-astro-cid-kxd6jc5z> <summary data-astro-cid-kxd6jc5z>${f.q}</summary> <p data-astro-cid-kxd6jc5z>${f.a}</p> </details>`)} </div> </section> <section class="container cs-med" data-astro-cid-kxd6jc5z> <div class="cs-med__card" data-astro-cid-kxd6jc5z> <h2 data-astro-cid-kxd6jc5z>Когда процедура может быть невозможна</h2> <p style="font-size:var(--fs-body)" data-astro-cid-kxd6jc5z>Противопоказания к процедуре есть, их перечень врач называет на консультации после осмотра. Имеются противопоказания. Необходима консультация специалиста.</p> </div> <div class="cs-med__card cs-med__card--alt" data-astro-cid-kxd6jc5z> <h2 data-astro-cid-kxd6jc5z>Другие процедуры для кожи</h2> <p class="in-cross__text" data-astro-cid-kxd6jc5z>Врач может сочетать методы. Посмотрите, что ещё есть в клинике.</p> <p class="in-cross__links" data-astro-cid-kxd6jc5z> <a href="/instructions#lumecca" data-astro-cid-kxd6jc5z>Памятка перед процедурой и после →</a> <a href="/cosmetology" data-astro-cid-kxd6jc5z>Аппаратная косметология →</a> <a href="/smas" data-astro-cid-kxd6jc5z>SMAS-лифтинг Liftera →</a> <a href="/rf" data-astro-cid-kxd6jc5z>Игольчатый RF-лифтинг Morpheus 8 →</a> <a href="/neogen" data-astro-cid-kxd6jc5z>Плазменное омоложение NeoGen →</a> <a href="/mediostar" data-astro-cid-kxd6jc5z>Лазер MeDioStar Monolith →</a> <a href="/biorevitalization" data-astro-cid-kxd6jc5z>Биоревитализация →</a> <a href="/hand-biorevitalization" data-astro-cid-kxd6jc5z>Биоревитализация рук →</a> <a href="/sale" data-astro-cid-kxd6jc5z>Акции →</a> <a href="/estetica" data-astro-cid-kxd6jc5z>Эстетическая косметология →</a> </p> </div> </section> ${renderComponent($$result, "Directions", $$Directions, {
		"current": "/cosmetology",
		"data-astro-cid-kxd6jc5z": true
	})} <section class="cs-cta" data-astro-cid-kxd6jc5z> <div class="container cs-cta__inner" data-astro-cid-kxd6jc5z> <div data-astro-cid-kxd6jc5z> <h2 class="cs-cta__title" data-astro-cid-kxd6jc5z>Хотите узнать, подойдёт ли вам фотоомоложение?</h2> <p class="cs-cta__sub" data-astro-cid-kxd6jc5z>Приходите на консультацию: осмотрим кожу и подберём параметры процедуры.</p> <p class="cs-cta__warn" data-astro-cid-kxd6jc5z>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-kxd6jc5z>Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-kxd6jc5z": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-kxd6jc5z": true })} <script src="/video-widget.js?v=4" data-src="/video/lumecca.mp4" defer><\/script> ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/lumecca.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/lumecca.astro";
var $$url = "/lumecca.html";
// \0virtual:astro:page:src/pages/lumecca@_@astro
var page = () => lumecca_exports;
export { page };
