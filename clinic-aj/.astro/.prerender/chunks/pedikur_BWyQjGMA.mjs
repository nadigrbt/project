import { E as __exportAll, S as site, T as createComponent, a as $$Base, r as $$Header, t as $$Footer, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Directions } from "./Directions_aTyBd7D0.mjs";
// source/src/pages/pedikur.astro
var pedikur_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Pedikur,
	file: () => $$file,
	url: () => $$url
});
var $$Pedikur = createComponent(($$result, $$props, $$slots) => {
	const benefits = [
		{
			title: "Две услуги",
			text: "Гигиенический педикюр и приём подолога."
		},
		{
			title: "Ногти и кожа стоп",
			text: "Обработка ногтей, ороговевшей кожи, мозолей и натоптышей."
		},
		{
			title: "Уход и массаж",
			text: "Массаж и питательные средства в конце процедуры."
		},
		{
			title: "Рекомендации",
			text: "Специалист расскажет, как ухаживать за стопами дома."
		}
	];
	const how = [{
		title: "Гигиенический педикюр",
		text: "Процедура для очищения, укрепления и улучшения состояния ногтей и кожи стоп. Специалист обрабатывает ногти, удаляет ороговевшую кожу, обрабатывает мозоли и натоптыши, делает массаж и наносит питательные средства."
	}, {
		title: "Подология",
		text: "Подолог занимается проблемами стоп и ногтей, в том числе вросшим ногтем и грибком ногтей. Он оценит состояние стоп, подскажет, что делать дальше, и при необходимости порекомендует индивидуальные ортопедические стельки, массаж или другой уход."
	}];
	const tasks = [
		{
			title: "Ногти",
			text: "Обработка ногтей и уход за ними."
		},
		{
			title: "Ороговевшая кожа",
			text: "Удаление огрубевшей кожи стоп."
		},
		{
			title: "Мозоли и натоптыши",
			text: "Аккуратная обработка проблемных участков."
		},
		{
			title: "Уход",
			text: "Массаж и питательные средства для кожи стоп."
		}
	];
	const whenList = [
		"Беспокоят натоптыши, мозоли или трещины",
		"Ноготь врастает или есть признаки грибка ногтей",
		"Кожа стоп огрубела и требует ухода",
		"Хочется ухоженных стоп и регулярного ухода"
	];
	const steps = [
		{
			title: "Осмотр",
			text: "Специалист оценит состояние стоп и ногтей и расскажет, какая процедура подойдёт."
		},
		{
			title: "Процедура",
			text: "Обработка ногтей и кожи стоп, мозолей и натоптышей, затем массаж и питательные средства."
		},
		{
			title: "Рекомендации",
			text: "Специалист расскажет, как ухаживать за стопами дома и когда прийти снова."
		}
	];
	const photos = [
		{
			key: "ped1",
			alt: "Подолог проводит процедуру в кабинете клиники A&J"
		},
		{
			key: "ped2",
			alt: "Специалист по подологии за работой, лампа с увеличительным стеклом"
		},
		{
			key: "ped3",
			alt: "Аппаратная обработка стоп в клинике A&J"
		},
		{
			key: "ped4",
			alt: "Кабинет подологии клиники A&J"
		}
	];
	const faq = [
		{
			q: "Чем подология отличается от гигиенического педикюра?",
			a: "Гигиенический педикюр — это уход за ногтями и кожей стоп. Подолог работает с проблемами стоп и ногтей: вросшим ногтем, грибком ногтей, мозолями и натоптышами."
		},
		{
			q: "Это больно?",
			a: "Ощущения индивидуальны. Если что-то беспокоит, скажите специалисту во время процедуры."
		},
		{
			q: "Как часто нужно приходить?",
			a: "Это зависит от состояния стоп. Специалист подскажет после процедуры."
		},
		{
			q: "Можно ли сделать ортопедические стельки?",
			a: "Да, в клинике изготавливают индивидуальные ортопедические стельки. Нужны ли они вам, подскажет специалист."
		},
		{
			q: "Где принимает подолог в Мурманске?",
			a: "В клинике эстетической косметологии A&J: подолог работает с вросшим ногтем, грибком ногтей, мозолями и натоптышами. Запишитесь онлайн или по номеру 78-70-30, администратор подскажет, в каком филиале проводится процедура."
		}
	];
	const contra = [
		"острые заболевания, повышенная температура",
		"открытые раны и воспаление в зоне процедуры",
		"обострение кожных заболеваний стоп"
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Подолог в Мурманске: вросший ноготь, грибок, педикюр — клиника A&J",
		"description": "Подолог в Мурманске в клинике A&J: вросший ноготь, грибок ногтей, мозоли и натоптыши, медицинский и гигиенический педикюр. Запись онлайн и по номеру 78-70-30",
		"data-astro-cid-qpnp46ot": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero" data-astro-cid-qpnp46ot> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-qpnp46ot": true })} <div class="container" data-astro-cid-qpnp46ot> <nav class="cs-crumbs" aria-label="Хлебные крошки" data-astro-cid-qpnp46ot> <a href="/" data-astro-cid-qpnp46ot>Главная</a><span aria-hidden="true" data-astro-cid-qpnp46ot>/</span><span aria-current="page" data-astro-cid-qpnp46ot>Подология и педикюр</span> </nav> </div> <div class="container in-hero" data-astro-cid-qpnp46ot> <div class="in-hero__text" data-astro-cid-qpnp46ot> <p class="cs-eyebrow" data-astro-cid-qpnp46ot>Клиника A&amp;J</p> <h1 class="cs-hero__title" data-astro-cid-qpnp46ot>Подология и педикюр <span data-astro-cid-qpnp46ot>здоровье ваших стоп и ногтей</span></h1> <p class="cs-hero__lead" data-astro-cid-qpnp46ot>Гигиенический педикюр и приём подолога: уход за ногтями и кожей стоп, обработка мозолей и натоптышей.</p> <div class="cs-actions" data-astro-cid-qpnp46ot> <a class="cs-btn" href="#contact" data-astro-cid-qpnp46ot>Записаться на консультацию</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")} data-astro-cid-qpnp46ot> <span class="cs-phone__label" data-astro-cid-qpnp46ot>или позвоните</span> <span class="cs-phone__num" data-astro-cid-qpnp46ot>${site.phone.display}</span> </a> </div> </div> <div class="in-hero__visual" data-astro-cid-qpnp46ot> <img class="in-hero__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" aria-hidden="true" data-astro-cid-qpnp46ot> <img class="in-hero__woman pd-hero"${addAttribute(img("pedHero"), "src")} alt="Подолог клиники A&J за работой" width="659" height="864" fetchpriority="high" data-astro-cid-qpnp46ot> </div> </div> <div class="cs-benefits" data-astro-cid-qpnp46ot> <ul class="container cs-benefits__list" data-astro-cid-qpnp46ot> ${benefits.map((b) => renderTemplate`<li data-astro-cid-qpnp46ot> <img${addAttribute(img("star"), "src")} alt="" width="15" height="15" data-astro-cid-qpnp46ot> <div data-astro-cid-qpnp46ot><strong data-astro-cid-qpnp46ot>${b.title}</strong><span data-astro-cid-qpnp46ot>${b.text}</span></div> </li>`)} </ul> </div> </section> <main data-astro-cid-qpnp46ot> <section class="container cs-intro" data-astro-cid-qpnp46ot> <p class="cs-eyebrow" data-astro-cid-qpnp46ot>О процедуре</p> <h2 class="cs-title" data-astro-cid-qpnp46ot>Уход за стопами и ногтями</h2> <p class="cs-intro__text" data-astro-cid-qpnp46ot>Подология и гигиенический педикюр — важная часть ухода за ногами: они помогают поддерживать здоровье и красоту стоп. Регулярный уход сохраняет кожу и ногти в хорошем состоянии и помогает вовремя заметить натоптыши, трещины, вросшие ногти и другие проблемы. В клинике A&amp;J работают специалисты по педикюру и подологии.</p> </section> <section class="container bio-block" data-astro-cid-qpnp46ot> <p class="cs-eyebrow" data-astro-cid-qpnp46ot>Как это работает</p> <h2 class="cs-title" data-astro-cid-qpnp46ot>Педикюр и подология</h2> <ul class="bio-pair" data-astro-cid-qpnp46ot> ${how.map((x) => renderTemplate`<li data-astro-cid-qpnp46ot><h3 data-astro-cid-qpnp46ot>${x.title}</h3><p data-astro-cid-qpnp46ot>${x.text}</p></li>`)} </ul> </section> <section class="container bio-block" data-astro-cid-qpnp46ot> <p class="cs-eyebrow" data-astro-cid-qpnp46ot>Что входит</p> <h2 class="cs-title" data-astro-cid-qpnp46ot>Что делают во время педикюра</h2> <ul class="bio-zones lm-zones" data-astro-cid-qpnp46ot> ${tasks.map((z) => renderTemplate`<li data-astro-cid-qpnp46ot><h3 data-astro-cid-qpnp46ot>${z.title}</h3><p data-astro-cid-qpnp46ot>${z.text}</p></li>`)} </ul> </section> <section class="cs-results bio-results" data-astro-cid-qpnp46ot> <div class="container cs-results__inner" data-astro-cid-qpnp46ot> <div data-astro-cid-qpnp46ot> <h2 class="cs-results__title" data-astro-cid-qpnp46ot>Когда стоит прийти</h2> <p class="cs-results__note" data-astro-cid-qpnp46ot>Какая процедура подойдёт именно вам, скажет специалист.</p> </div> <ul class="cs-results__list" data-astro-cid-qpnp46ot> ${whenList.map((r) => renderTemplate`<li data-astro-cid-qpnp46ot>${r}</li>`)} </ul> </div> </section> <section class="container cs-steps" data-astro-cid-qpnp46ot> <h2 class="section-title" data-astro-cid-qpnp46ot>Как проходит процедура</h2> <ol class="cs-steps__list" data-astro-cid-qpnp46ot> ${steps.map((s, i) => renderTemplate`<li data-astro-cid-qpnp46ot> <span class="cs-steps__num" data-astro-cid-qpnp46ot>${i + 1}</span> <h3 data-astro-cid-qpnp46ot>${s.title}</h3> <p data-astro-cid-qpnp46ot>${s.text}</p> </li>`)} </ol> </section> <section class="container pm-photos" data-astro-cid-qpnp46ot> <p class="cs-eyebrow" data-astro-cid-qpnp46ot>Как мы работаем</p> <ul class="pm-photos__list" data-astro-cid-qpnp46ot> ${photos.map((p) => renderTemplate`<li data-astro-cid-qpnp46ot><img${addAttribute(img(p.key), "src")}${addAttribute(p.alt, "alt")} width="800" height="800" loading="lazy" data-astro-cid-qpnp46ot></li>`)} </ul> </section> <section class="container in-faq" data-astro-cid-qpnp46ot> <p class="cs-eyebrow" data-astro-cid-qpnp46ot>Вопросы и ответы</p> <h2 class="cs-title" data-astro-cid-qpnp46ot>Что обычно спрашивают</h2> <div class="in-faq__list" data-astro-cid-qpnp46ot> ${faq.map((f, i) => renderTemplate`<details${addAttribute(i === 0, "open")} data-astro-cid-qpnp46ot> <summary data-astro-cid-qpnp46ot>${f.q}</summary> <p data-astro-cid-qpnp46ot>${f.a}</p> </details>`)} </div> </section> <section class="container cs-med" data-astro-cid-qpnp46ot> <div class="cs-med__card" data-astro-cid-qpnp46ot> <h2 data-astro-cid-qpnp46ot>Когда процедура может быть невозможна</h2> <ul data-astro-cid-qpnp46ot> ${contra.map((c) => renderTemplate`<li style="font-size:var(--fs-body)" data-astro-cid-qpnp46ot>${c}</li>`)} </ul> <p style="font-size:var(--fs-body)" data-astro-cid-qpnp46ot>Это общий перечень, окончательное решение принимает специалист. Имеются противопоказания. Необходима консультация специалиста.</p> </div> <div class="cs-med__card cs-med__card--alt" data-astro-cid-qpnp46ot> <h2 data-astro-cid-qpnp46ot>Что ещё есть в клинике</h2> <p class="in-cross__text" data-astro-cid-qpnp46ot>Процедуры можно сочетать. Посмотрите, что ещё есть в клинике.</p> <p class="in-cross__links" data-astro-cid-qpnp46ot> <a href="/orto" data-astro-cid-qpnp46ot>Индивидуальные ортопедические стельки →</a> <a href="/lazer" data-astro-cid-qpnp46ot>Лазерная эпиляция →</a> <a href="/estetica" data-astro-cid-qpnp46ot>Эстетическая косметология →</a> <a href="/lpg" data-astro-cid-qpnp46ot>LPG-массаж →</a> <a href="/sale" data-astro-cid-qpnp46ot>Акции месяца →</a> </p> </div> </section> ${renderComponent($$result, "Directions", $$Directions, {
		"current": "/pedikur",
		"data-astro-cid-qpnp46ot": true
	})} <section class="cs-cta" data-astro-cid-qpnp46ot> <div class="container cs-cta__inner" data-astro-cid-qpnp46ot> <div data-astro-cid-qpnp46ot> <h2 class="cs-cta__title" data-astro-cid-qpnp46ot>Запишитесь на педикюр или к подологу</h2> <p class="cs-cta__sub" data-astro-cid-qpnp46ot>Выберите удобное время онлайн или позвоните, администратор подскажет, какая услуга вам нужна.</p> <p class="cs-cta__warn" data-astro-cid-qpnp46ot>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-qpnp46ot>Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-qpnp46ot": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-qpnp46ot": true })} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/pedikur.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/pedikur.astro";
var $$url = "/pedikur.html";
// \0virtual:astro:page:src/pages/pedikur@_@astro
var page = () => pedikur_exports;
export { page };
