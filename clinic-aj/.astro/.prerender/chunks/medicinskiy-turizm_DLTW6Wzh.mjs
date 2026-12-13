import { E as __exportAll, S as site, T as createComponent, a as $$Base, l as clinicRef, r as $$Header, t as $$Footer, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Directions } from "./Directions_aTyBd7D0.mjs";
// source/src/pages/medicinskiy-turizm.astro
var medicinskiy_turizm_exports = /* @__PURE__ */ __exportAll({
	default: () => $$MedicinskiyTurizm,
	file: () => $$file,
	url: () => $$url
});
var $$MedicinskiyTurizm = createComponent(($$result, $$props, $$slots) => {
	const title = "Медицинский туризм в Мурманске: косметология для гостей — клиника A&J";
	const description = "Медицинский туризм в Мурманске: косметология для жителей области и гостей города в клинике A&J. Консультация, анализы и процедуры в одной клинике. Запись: 78-70-30";
	const benefits = [
		{
			title: "Запись заранее",
			text: "Онлайн или по телефону: удобно спланировать визит под даты поездки."
		},
		{
			title: "Ежедневно с 9:00 до 21:00",
			text: "Принимаем без выходных, в том числе в субботу и воскресенье."
		},
		{
			title: "Три адреса в Мурманске",
			text: "Администратор подскажет, в каком филиале проводится нужная процедура."
		},
		{
			title: "Анализы в клинике",
			text: "Если перед курсом нужны анализы, их можно сдать на месте."
		}
	];
	const cities = [
		"Североморск",
		"Кола",
		"Мурмаши",
		"Полярный",
		"Гаджиево",
		"Снежногорск",
		"Заозёрск",
		"Оленегорск",
		"Мончегорск",
		"Апатиты",
		"Кировск",
		"Кандалакша",
		"Полярные Зори",
		"Ковдор",
		"Заполярный",
		"Никель",
		"Ловозеро",
		"Умба",
		"Териберка"
	];
	const steps = [
		{
			title: "Напишите или позвоните заранее",
			text: "Расскажите, что хотите изменить, и назовите даты приезда. Администратор подберёт время и филиал, а если задача непростая, предложит начать с консультации врача."
		},
		{
			title: "Консультация",
			text: "Специалист осмотрит кожу, уточнит противопоказания и составит план: какие процедуры нужны, в каком порядке и с какими интервалами."
		},
		{
			title: "Анализы, если они нужны",
			text: "Перед некоторыми курсами врач может попросить сдать анализы. В клинике на Карла Либкнехта, 28 работает пункт лаборатории «Хеликс»: вторник, четверг и суббота с 9:00 до 11:00."
		},
		{
			title: "Процедура и рекомендации",
			text: "После процедуры специалист объяснит, как ухаживать за кожей дома. Памятки по подготовке и уходу можно заранее прочитать на сайте."
		},
		{
			title: "Следующие визиты",
			text: "Если процедура проводится курсом, специалист назовёт интервалы между сеансами, и следующие поездки можно спланировать сразу."
		}
	];
	const tips = [
		{
			title: "Процедуры курсом",
			text: "Биоревитализация, LPG-массаж, микротоковая терапия, массажи и многие аппаратные методики обычно проводятся курсом. Количество процедур и интервалы определяет специалист, поэтому спросите о них на консультации, чтобы спланировать поездки.",
			links: [
				["/biorevitalization", "Биоревитализация"],
				["/lpg", "LPG-массаж"],
				["/micro", "Микротоки"]
			]
		},
		{
			title: "Покраснение и чувствительность кожи",
			text: "После некоторых процедур кожа может быть покрасневшей или чувствительной. Если после визита у вас дорога, важная встреча или фотосессия, скажите об этом заранее: специалист подскажет, что запланировать на этот приезд.",
			links: [
				["/estetica#peel", "Пилинги"],
				["/rf", "Morpheus 8"],
				["/neogen", "NeoGen"]
			]
		},
		{
			title: "Подготовка к процедуре",
			text: "Перед частью процедур нужна подготовка: например, кожу готовят к пилингу, а перед лазерной эпиляцией есть свои правила. Прочитайте памятку до поездки, чтобы не переносить визит.",
			links: [["/instructions", "Памятки пациентам"], ["/lazer", "Лазерная эпиляция"]]
		},
		{
			title: "Выбор филиала",
			text: "Не все процедуры проводятся во всех филиалах: например, плазменное омоложение NeoGen есть только на Карла Либкнехта, 28. Уточните адрес при записи, чтобы не ехать через весь город.",
			links: [["#contact", "Адреса и карта"]]
		}
	];
	const principles = [
		"Консультация, анализы и процедуры в одной клинике",
		"План процедур с учётом дат вашего приезда",
		"Объясняем, что делать после процедуры дома",
		"Не предлагаем лишнего"
	];
	const faq = [
		{
			q: "Где сделать косметологические процедуры в Мурманске, если я живу в области?",
			a: "В клинике A&J: у нас три филиала в Мурманске, работаем ежедневно с 9:00 до 21:00. Запишитесь онлайн или по номеру 78-70-30 и назовите даты приезда, администратор подберёт время и филиал."
		},
		{
			q: "Можно ли записаться заранее из другого города?",
			a: "Да. Записаться можно онлайн или по телефону 78-70-30. Можно также оставить вопрос в форме на этой странице, и администратор свяжется с вами."
		},
		{
			q: "Можно ли сделать несколько процедур за один приезд?",
			a: "Это решает специалист: некоторые процедуры совмещают в один день, другие проводят с интервалом. Расскажите при записи, сколько дней вы будете в Мурманске, и на консультации вам составят план."
		},
		{
			q: "Сколько раз придётся приезжать?",
			a: "Зависит от процедуры и задачи. Часть процедур проводится курсом, количество сеансов и интервалы специалист назначает после осмотра."
		},
		{
			q: "Можно ли сдать анализы в клинике?",
			a: "Да, на Карла Либкнехта, 28 работает пункт лаборатории «Хеликс»: вторник, четверг и суббота с 9:00 до 11:00. Какие анализы нужны, скажет врач."
		},
		{
			q: "Нужна ли консультация перед процедурой?",
			a: "Да. Перед процедурой специалист оценивает состояние кожи, уточняет противопоказания и подбирает схему. Если вы приезжаете ненадолго, запишитесь на консультацию в первый день поездки."
		}
	];
	const contra = [
		"беременность и грудное вскармливание",
		"воспаление, высыпания, герпес или повреждения кожи в зоне процедуры",
		"острые инфекционные заболевания и обострение хронических",
		"онкологические заболевания",
		"аллергия на компоненты препаратов и косметики"
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": title,
		"description": description,
		"jsonLd": {
			"@context": "https://schema.org",
			"@type": "WebPage",
			name: "Медицинский туризм в Мурманске",
			description,
			url: "https://clinic-aj.ru/medicinskiy-turizm",
			inLanguage: "ru",
			about: clinicRef,
			audience: {
				"@type": "PeopleAudience",
				geographicArea: {
					"@type": "AdministrativeArea",
					name: "Мурманская область"
				}
			}
		},
		"data-astro-cid-2d3txzw5": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero" data-astro-cid-2d3txzw5> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-2d3txzw5": true })} <div class="container" data-astro-cid-2d3txzw5> <nav class="cs-crumbs" aria-label="Хлебные крошки" data-astro-cid-2d3txzw5> <a href="/" data-astro-cid-2d3txzw5>Главная</a><span aria-hidden="true" data-astro-cid-2d3txzw5>/</span><span aria-current="page" data-astro-cid-2d3txzw5>Медицинский туризм</span> </nav> </div> <div class="container in-hero" data-astro-cid-2d3txzw5> <div class="in-hero__text" data-astro-cid-2d3txzw5> <p class="cs-eyebrow" data-astro-cid-2d3txzw5>Пациентам из других городов</p> <h1 class="cs-hero__title" data-astro-cid-2d3txzw5>Медицинский туризм в Мурманске <span data-astro-cid-2d3txzw5>косметология для жителей области и гостей города</span></h1> <p class="cs-hero__lead" data-astro-cid-2d3txzw5>Приезжаете в Мурманск ненадолго? Запишитесь заранее: подберём время под даты поездки, проведём консультацию и составим план процедур.</p> <div class="cs-actions" data-astro-cid-2d3txzw5> <a class="cs-btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-2d3txzw5>Записаться онлайн</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")} data-astro-cid-2d3txzw5> <span class="cs-phone__label" data-astro-cid-2d3txzw5>или позвоните</span> <span class="cs-phone__num" data-astro-cid-2d3txzw5>${site.phone.display}</span> </a> </div> </div> <div class="in-hero__visual" aria-hidden="true" data-astro-cid-2d3txzw5> <img class="in-hero__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" data-astro-cid-2d3txzw5> <img class="in-hero__woman"${addAttribute(img("promoWoman"), "src")} alt="" width="700" height="700" fetchpriority="high" data-astro-cid-2d3txzw5> </div> </div> <div class="cs-benefits" data-astro-cid-2d3txzw5> <ul class="container cs-benefits__list" data-astro-cid-2d3txzw5> ${benefits.map((b) => renderTemplate`<li data-astro-cid-2d3txzw5> <img${addAttribute(img("star"), "src")} alt="" width="15" height="15" data-astro-cid-2d3txzw5> <div data-astro-cid-2d3txzw5><strong data-astro-cid-2d3txzw5>${b.title}</strong><span data-astro-cid-2d3txzw5>${b.text}</span></div> </li>`)} </ul> </div> </section> <main data-astro-cid-2d3txzw5> <!-- Кому подойдёт --><section class="container cs-intro" data-astro-cid-2d3txzw5> <p class="cs-eyebrow" data-astro-cid-2d3txzw5>Кому подойдёт</p> <h2 class="cs-title" data-astro-cid-2d3txzw5>Для тех, кто приезжает в Мурманск</h2> <p class="cs-intro__text" data-astro-cid-2d3txzw5>Медицинский туризм — это поездка в другой город за медицинской помощью. В косметологии это обычно значит: человек приезжает на несколько дней и хочет успеть консультацию и процедуры. Мы помогаем спланировать такой визит: жителям Мурманской области, тем, кто работает вахтой или бывает в городе по делам, и гостям из других регионов.</p> <ul class="mt-cities" aria-label="Города Мурманской области" data-astro-cid-2d3txzw5> ${cities.map((c) => renderTemplate`<li data-astro-cid-2d3txzw5>${c}</li>`)} </ul> </section> <!-- Как спланировать --> <section class="container cs-steps" data-astro-cid-2d3txzw5> <h2 class="section-title" data-astro-cid-2d3txzw5>Как спланировать визит</h2> <ol class="cs-steps__list mt-steps" data-astro-cid-2d3txzw5> ${steps.map((s, i) => renderTemplate`<li data-astro-cid-2d3txzw5> <span class="cs-steps__num" data-astro-cid-2d3txzw5>${i + 1}</span> <h3 data-astro-cid-2d3txzw5>${s.title}</h3> <p data-astro-cid-2d3txzw5>${s.text}</p> </li>`)} </ol> </section> <!-- Что учесть --> <section class="cs-devices" data-astro-cid-2d3txzw5> <div class="container" data-astro-cid-2d3txzw5> <h2 class="section-title" data-astro-cid-2d3txzw5>Что учесть, если вы приезжаете ненадолго</h2> <p class="cs-devices__lead" data-astro-cid-2d3txzw5>Какая процедура подойдёт именно вам, решит специалист на консультации: у каждой есть показания и противопоказания.</p> <ul class="cs-devices__grid" data-astro-cid-2d3txzw5> ${tips.map((t) => renderTemplate`<li class="cs-card" data-astro-cid-2d3txzw5> <h3 data-astro-cid-2d3txzw5>${t.title}</h3> <p data-astro-cid-2d3txzw5>${t.text}</p> <p class="mt-links" data-astro-cid-2d3txzw5>${t.links.map(([href, label]) => renderTemplate`<a${addAttribute(href, "href")} data-astro-cid-2d3txzw5>${label}</a>`)}</p> </li>`)} </ul> <p class="cs-all" data-astro-cid-2d3txzw5>Все процедуры клиники — <a href="/#uslugi" data-astro-cid-2d3txzw5>на главной странице</a>, специалисты — <a href="/vrachi" data-astro-cid-2d3txzw5>на странице врачей</a></p> </div> </section> <!-- Принципы (винная полоса) --> <section class="cs-results" data-astro-cid-2d3txzw5> <div class="container cs-results__inner" data-astro-cid-2d3txzw5> <div data-astro-cid-2d3txzw5> <h2 class="cs-results__title" data-astro-cid-2d3txzw5>Приезд без лишних хлопот</h2> <p class="cs-results__note" data-astro-cid-2d3txzw5>Наша задача — чтобы поездка в Мурманск прошла спокойно и по плану.</p> </div> <ul class="cs-results__list" data-astro-cid-2d3txzw5> ${principles.map((r) => renderTemplate`<li data-astro-cid-2d3txzw5>${r}</li>`)} </ul> </div> </section> <!-- Вопросы --> <section class="container in-faq mt-faq" data-astro-cid-2d3txzw5> <p class="cs-eyebrow" data-astro-cid-2d3txzw5>Вопросы и ответы</p> <h2 class="cs-title" data-astro-cid-2d3txzw5>Что обычно спрашивают</h2> <div class="in-faq__list" data-astro-cid-2d3txzw5> ${faq.map((f, i) => renderTemplate`<details${addAttribute(i === 0, "open")} data-astro-cid-2d3txzw5> <summary data-astro-cid-2d3txzw5>${f.q}</summary> <p data-astro-cid-2d3txzw5>${f.a}</p> </details>`)} </div> </section> <!-- Противопоказания + полезные ссылки --> <section class="container cs-med" data-astro-cid-2d3txzw5> <div class="cs-med__card" data-astro-cid-2d3txzw5> <h2 data-astro-cid-2d3txzw5>Когда процедуры могут быть невозможны</h2> <ul data-astro-cid-2d3txzw5> ${contra.map((c) => renderTemplate`<li data-astro-cid-2d3txzw5>${c}</li>`)} </ul> <p data-astro-cid-2d3txzw5>Это общий перечень: у каждой процедуры и препарата он свой. Имеются противопоказания. Необходима консультация специалиста.</p> </div> <div class="cs-med__card cs-med__card--alt" data-astro-cid-2d3txzw5> <h2 data-astro-cid-2d3txzw5>Полезно перед поездкой</h2> <p class="in-cross__text" data-astro-cid-2d3txzw5>Посмотрите процедуры и специалистов заранее, чтобы на консультации обсудить конкретные вопросы.</p> <p class="in-cross__links" data-astro-cid-2d3txzw5> <a href="/instructions" data-astro-cid-2d3txzw5>Памятки перед процедурами и после →</a> <a href="/vrachi" data-astro-cid-2d3txzw5>Врачи клиники →</a> <a href="/sale" data-astro-cid-2d3txzw5>Акции месяца →</a> <a href="/blog" data-astro-cid-2d3txzw5>Блог клиники →</a> </p> </div> </section> ${renderComponent($$result, "Directions", $$Directions, {
		"current": "/medicinskiy-turizm",
		"data-astro-cid-2d3txzw5": true
	})} <!-- Запись --> <section class="cs-cta" data-astro-cid-2d3txzw5> <div class="container cs-cta__inner" data-astro-cid-2d3txzw5> <div data-astro-cid-2d3txzw5> <h2 class="cs-cta__title" data-astro-cid-2d3txzw5>Планируете поездку в Мурманск?</h2> <p class="cs-cta__sub" data-astro-cid-2d3txzw5>Запишитесь заранее и назовите даты: подберём время консультации и процедур.</p> <p class="cs-cta__warn" data-astro-cid-2d3txzw5>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-2d3txzw5>Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-2d3txzw5": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-2d3txzw5": true })} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/medicinskiy-turizm.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/medicinskiy-turizm.astro";
var $$url = "/medicinskiy-turizm.html";
// \0virtual:astro:page:src/pages/medicinskiy-turizm@_@astro
var page = () => medicinskiy_turizm_exports;
export { page };
