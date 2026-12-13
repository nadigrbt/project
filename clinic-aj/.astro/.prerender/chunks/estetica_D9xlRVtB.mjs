import { E as __exportAll, S as site, T as createComponent, a as $$Base, r as $$Header, t as $$Footer, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Directions } from "./Directions_aTyBd7D0.mjs";
// source/src/pages/estetica.astro
var estetica_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Estetica,
	file: () => $$file,
	url: () => $$url
});
var $$Estetica = createComponent(($$result, $$props, $$slots) => {
	const benefits = [
		{
			title: "Консультация перед процедурой",
			text: "Косметолог оценит состояние кожи, подберёт процедуру и расскажет о противопоказаниях."
		},
		{
			title: "Специалисты с медицинским образованием",
			text: "Врачи и косметологи постоянно учатся и работают индивидуально."
		},
		{
			title: "Профессиональное оборудование",
			text: "LPG-массаж и микротоковая терапия на аппаратах клиники."
		},
		{
			title: "Три адреса в Мурманске",
			text: "Принимаем ежедневно с 9:00 до 21:00, без выходных."
		}
	];
	const goals = [
		{
			title: "Очистить кожу",
			items: [["clean-manual", "Ручная чистка"], ["clean-hw", "Аппаратная чистка"]]
		},
		{
			title: "Обновить текстуру и тон кожи",
			items: [["peel", "Пилинги"], ["clean-hw", "Аппаратная чистка"]]
		},
		{
			title: "Улучшить тонус кожи лица и шеи",
			items: [["micro", "Микротоковая терапия"], ["lpg", "LPG-массаж"]]
		},
		{
			title: "Снять отёчность и усталость",
			items: [
				["lpg", "LPG-массаж"],
				["vibro", "Вибрационный массаж"],
				["micro", "Микротоковая терапия"]
			]
		},
		{
			title: "Поработать с телом и объёмами",
			items: [
				["anticell", "Антицеллюлитный массаж"],
				["lpg", "LPG-массаж"],
				["vibro", "Вибрационный массаж"]
			]
		},
		{
			title: "Ухаживать за интимной зоной",
			items: [["intim", "Интимный пилинг"]]
		}
	];
	const procedures = [
		{
			id: "anticell",
			href: "/massage",
			title: "Ручной антицеллюлитный массаж",
			forWhat: "Тонус кожи тела, отёчность, ощущение тяжести.",
			text: "Массаж выполняется вручную с кремами и маслами разными массажными техниками. Помогает улучшить кровообращение и состояние кожи. Технику и зоны косметолог подбирает на консультации."
		},
		{
			id: "vibro",
			href: "/massage#vibro",
			title: "Вибрационный массаж",
			forWhat: "Мышечное напряжение, отёчность, тонус кожи.",
			text: "На кожу и мышцы воздействует вибрация специального прибора. Такой массаж помогает улучшить кровообращение, снять напряжение в мышцах и поддержать тонус кожи."
		},
		{
			id: "lpg",
			href: "/lpg",
			title: "LPG-массаж лица и тела",
			forWhat: "Тонус кожи, отёчность, неровный рельеф кожи на теле.",
			text: "Массаж на аппарате LPG Cellu M6 Alliance: вакуумные насадки мягко воздействуют на кожу и подкожные ткани. Процедура помогает улучшить кровообращение и тонус кожи и уменьшить отёчность. Курс и количество процедур подбирает специалист."
		},
		{
			id: "peel",
			href: "",
			title: "Пилинги",
			forWhat: "Тусклый цвет лица, неровная текстура кожи, возрастные изменения.",
			text: "Химические пилинги обновляют верхние слои кожи и помогают улучшить её текстуру. В клинике работают с пилингами pH Formula, Biorepeel, PRX, Sesderma и DSA. Какой подойдёт именно вам, определит косметолог на консультации."
		},
		{
			id: "intim",
			href: "/intim-piling",
			title: "Интимный пилинг",
			forWhat: "Уход за кожей интимной зоны.",
			text: "Пилинг Lactyferrin intimate peel для ухода за кожей интимной зоны. Показания и противопоказания обсудит специалист на консультации."
		},
		{
			id: "clean-manual",
			href: "/clean",
			title: "Ручная чистка лица",
			forWhat: "Загрязнения, чёрные точки, неровная кожа.",
			text: "Косметолог вручную очищает кожу от загрязнений и омертвевших клеток, удаляет чёрные точки и делает массаж. Используются специальные инструменты и косметика, подобранные под ваш тип кожи."
		},
		{
			id: "clean-hw",
			href: "/clean",
			title: "Аппаратная чистка лица",
			forWhat: "Чёрные точки, омертвевшие клетки, проблемная кожа.",
			text: "Очищение проводится на специальном аппарате: он помогает удалить загрязнения и омертвевшие клетки и улучшить кровообращение. При необходимости чистку дополняют другими процедурами. Ручная или аппаратная, подскажет косметолог."
		},
		{
			id: "micro",
			href: "/micro",
			title: "Микротоковая терапия",
			forWhat: "Тонус лица и шеи, отёчность, усталый вид.",
			text: "Процедура на аппарате Bio-Ultimate Platinum: слабые микротоки воздействуют на мышцы лица и шеи. Помогает улучшить кровообращение, уменьшить отёчность и поддержать тонус кожи. Восстановление, как правило, не требуется."
		}
	];
	const principles = [
		"Подбираем процедуру под вашу кожу",
		"Объясняем, как проходит процедура и что делать после неё",
		"Рассказываем, чем процедуры отличаются друг от друга",
		"Не предлагаем лишнего"
	];
	const steps = [
		{
			title: "Консультация",
			text: "Косметолог выслушает пожелания, оценит состояние кожи и расскажет о противопоказаниях."
		},
		{
			title: "Индивидуальный план",
			text: "Подберём процедуры и их порядок. Если процедура вам не нужна, скажем об этом сразу."
		},
		{
			title: "Процедура и уход",
			text: "Проводим процедуру, объясняем домашний уход и договариваемся о повторном визите, если он нужен."
		}
	];
	const faq = [
		{
			q: "Чем ручная чистка отличается от аппаратной?",
			a: "При ручной чистке косметолог очищает кожу вручную, при аппаратной используется специальный прибор. Какой вариант подойдёт вам, зависит от состояния кожи, это подскажет специалист."
		},
		{
			q: "Нужна ли подготовка к пилингу?",
			a: "Да, обычно кожу готовят заранее, а после пилинга нужен особый уход и защита от солнца. Косметолог расскажет, как подготовиться и что делать после процедуры."
		},
		{
			q: "Нужно ли восстановление?",
			a: "Это зависит от процедуры. После чистки и пилинга кожа может быть покрасневшей или чувствительной, после массажей и микротоковой терапии восстановление, как правило, не нужно. Подробности расскажет специалист."
		},
		{
			q: "Сколько процедур нужно?",
			a: "Количество процедур и интервалы подбирает специалист после осмотра: они зависят от задачи и состояния кожи."
		},
		{
			q: "Нужна ли консультация перед процедурой?",
			a: "Да. Перед процедурой косметолог оценивает состояние кожи, уточняет противопоказания и подбирает схему."
		},
		{
			q: "Где сделать чистку лица или пилинг в Мурманске?",
			a: "В клинике A&J: чистки, пилинги, массаж и другие эстетические процедуры проводят косметологи клиники. Запишитесь онлайн или по номеру 78-70-30, администратор подскажет, в каком филиале проводится процедура."
		}
	];
	const contra = [
		"беременность и грудное вскармливание",
		"воспаление, высыпания, герпес или повреждения кожи в зоне процедуры",
		"онкологические заболевания",
		"аллергия на компоненты косметики и препаратов",
		"кардиостимулятор и металлические импланты (для аппаратных методик)",
		"варикоз, тромбофлебит и острые воспаления (для массажей)"
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Эстетическая косметология в Мурманске: чистки, пилинги — клиника A&J",
		"description": "Эстетическая косметология в Мурманске: ручные и аппаратные чистки лица, пилинги, массаж, LPG, микротоки, интимный пилинг в клинике A&J. Запись: 78-70-30",
		"data-astro-cid-k45m2dat": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero" data-astro-cid-k45m2dat> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-k45m2dat": true })} <div class="container" data-astro-cid-k45m2dat> <nav class="cs-crumbs" aria-label="Хлебные крошки" data-astro-cid-k45m2dat> <a href="/" data-astro-cid-k45m2dat>Главная</a><span aria-hidden="true" data-astro-cid-k45m2dat>/</span><span aria-current="page" data-astro-cid-k45m2dat>Эстетическая косметология</span> </nav> </div> <div class="container in-hero" data-astro-cid-k45m2dat> <div class="in-hero__text" data-astro-cid-k45m2dat> <p class="cs-eyebrow" data-astro-cid-k45m2dat>Эстетическая косметология</p> <h1 class="cs-hero__title" data-astro-cid-k45m2dat>Эстетическая косметология <span data-astro-cid-k45m2dat>забота о красоте и здоровье кожи</span></h1> <p class="cs-hero__lead" data-astro-cid-k45m2dat>Чистки и пилинги лица, массажи, LPG и микротоковая терапия. Косметолог подберёт процедуры на консультации.</p> <div class="cs-actions" data-astro-cid-k45m2dat> <a class="cs-btn" href="#contact" data-astro-cid-k45m2dat>Записаться на консультацию</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")} data-astro-cid-k45m2dat> <span class="cs-phone__label" data-astro-cid-k45m2dat>или позвоните</span> <span class="cs-phone__num" data-astro-cid-k45m2dat>${site.phone.display}</span> </a> </div> </div> <div class="in-hero__visual" aria-hidden="true" data-astro-cid-k45m2dat> <img class="in-hero__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" data-astro-cid-k45m2dat> <img class="in-hero__woman"${addAttribute(img("promoWoman"), "src")} alt="" width="700" height="700" fetchpriority="high" data-astro-cid-k45m2dat> </div> </div> <div class="cs-benefits" data-astro-cid-k45m2dat> <ul class="container cs-benefits__list" data-astro-cid-k45m2dat> ${benefits.map((b) => renderTemplate`<li data-astro-cid-k45m2dat> <img${addAttribute(img("star"), "src")} alt="" width="15" height="15" data-astro-cid-k45m2dat> <div data-astro-cid-k45m2dat><strong data-astro-cid-k45m2dat>${b.title}</strong><span data-astro-cid-k45m2dat>${b.text}</span></div> </li>`)} </ul> </div> </section> <main data-astro-cid-k45m2dat> <!-- О направлении --><section class="container cs-intro" data-astro-cid-k45m2dat> <p class="cs-eyebrow" data-astro-cid-k45m2dat>О направлении</p> <h2 class="cs-title" data-astro-cid-k45m2dat>Бережный уход за кожей и телом</h2> <p class="cs-intro__text" data-astro-cid-k45m2dat>Эстетическая косметология — это процедуры, которые помогают поддерживать здоровье и красивый вид кожи: очищение, обновление, массажи и аппаратные методики. Они не требуют хирургического вмешательства. Результат у каждого свой, поэтому специалист сначала знакомится с вашей кожей и пожеланиями, а уже потом предлагает процедуры.</p> </section> <!-- Что вы хотите изменить --> <section class="container cs-nav" data-astro-cid-k45m2dat> <p class="cs-eyebrow" data-astro-cid-k45m2dat>Подбор по задаче</p> <h2 class="cs-title" data-astro-cid-k45m2dat>Что вы хотите изменить?</h2> <ul class="cs-nav__list" data-astro-cid-k45m2dat> ${goals.map((g) => renderTemplate`<li class="cs-nav__item" data-astro-cid-k45m2dat> <h3 data-astro-cid-k45m2dat>${g.title}</h3> <ul data-astro-cid-k45m2dat>${g.items.map(([id, name]) => renderTemplate`<li data-astro-cid-k45m2dat><a${addAttribute(`#${id}`, "href")} data-astro-cid-k45m2dat>${name}</a></li>`)}</ul> </li>`)} </ul> </section> <!-- Каталог процедур --> <section class="cs-devices" data-astro-cid-k45m2dat> <div class="container" data-astro-cid-k45m2dat> <h2 class="section-title" data-astro-cid-k45m2dat>Наши процедуры</h2> <p class="cs-devices__lead" data-astro-cid-k45m2dat>Какая процедура подойдёт именно вам, решит специалист на консультации: у каждой есть показания и противопоказания.</p> <ul class="cs-devices__grid" data-astro-cid-k45m2dat> ${procedures.map((d) => renderTemplate`<li class="cs-card"${addAttribute(d.id, "id")} data-astro-cid-k45m2dat> <h3 data-astro-cid-k45m2dat>${d.title}</h3> <p class="cs-card__for" data-astro-cid-k45m2dat>${d.forWhat}</p> <p data-astro-cid-k45m2dat>${d.text}</p> ${d.href ? renderTemplate`<a class="cs-card__link"${addAttribute(d.href, "href")} data-astro-cid-k45m2dat>Подробнее о процедуре →</a>` : renderTemplate`<a class="cs-card__link" href="#contact" data-astro-cid-k45m2dat>Записаться на консультацию →</a>`} </li>`)} <li class="cs-card cs-card--soft" id="consult" data-astro-cid-k45m2dat> <h3 data-astro-cid-k45m2dat>Не знаете, с чего начать?</h3> <p data-astro-cid-k45m2dat>Косметолог оценит состояние кожи и предложит план: какие процедуры нужны, в каком порядке и что подойдёт в домашнем уходе.</p> <a class="cs-card__link" href="#contact" data-astro-cid-k45m2dat>Записаться на консультацию →</a> </li> </ul> <p class="cs-all" data-astro-cid-k45m2dat>Все процедуры клиники — <a href="/" data-astro-cid-k45m2dat>на главной странице</a></p> </div> </section> <!-- Принципы (винная полоса) --> <section class="cs-results" data-astro-cid-k45m2dat> <div class="container cs-results__inner" data-astro-cid-k45m2dat> <div data-astro-cid-k45m2dat> <h2 class="cs-results__title" data-astro-cid-k45m2dat>Здоровая и ухоженная кожа</h2> <p class="cs-results__note" data-astro-cid-k45m2dat>Наша задача — помочь коже выглядеть свежо и ухоженно.</p> </div> <ul class="cs-results__list" data-astro-cid-k45m2dat> ${principles.map((r) => renderTemplate`<li data-astro-cid-k45m2dat>${r}</li>`)} </ul> </div> </section> <!-- Как проходит --> <section class="container cs-steps" data-astro-cid-k45m2dat> <h2 class="section-title" data-astro-cid-k45m2dat>Как мы работаем</h2> <ol class="cs-steps__list" data-astro-cid-k45m2dat> ${steps.map((s, i) => renderTemplate`<li data-astro-cid-k45m2dat> <span class="cs-steps__num" data-astro-cid-k45m2dat>${i + 1}</span> <h3 data-astro-cid-k45m2dat>${s.title}</h3> <p data-astro-cid-k45m2dat>${s.text}</p> </li>`)} </ol> </section> <!-- Вопросы --> <section class="container in-faq" data-astro-cid-k45m2dat> <p class="cs-eyebrow" data-astro-cid-k45m2dat>Вопросы и ответы</p> <h2 class="cs-title" data-astro-cid-k45m2dat>Что обычно спрашивают</h2> <div class="in-faq__list" data-astro-cid-k45m2dat> ${faq.map((f, i) => renderTemplate`<details${addAttribute(i === 0, "open")} data-astro-cid-k45m2dat> <summary data-astro-cid-k45m2dat>${f.q}</summary> <p data-astro-cid-k45m2dat>${f.a}</p> </details>`)} </div> </section> <!-- Противопоказания + аппаратные методы --> <section class="container cs-med" data-astro-cid-k45m2dat> <div class="cs-med__card" data-astro-cid-k45m2dat> <h2 data-astro-cid-k45m2dat>Когда процедуры могут быть невозможны</h2> <ul data-astro-cid-k45m2dat> ${contra.map((c) => renderTemplate`<li data-astro-cid-k45m2dat>${c}</li>`)} </ul> <p data-astro-cid-k45m2dat>Это общий перечень: у каждой процедуры и препарата он свой. Имеются противопоказания. Необходима консультация специалиста.</p> </div> <div class="cs-med__card cs-med__card--alt" data-astro-cid-k45m2dat> <h2 data-astro-cid-k45m2dat>Другие направления</h2> <p class="in-cross__text" data-astro-cid-k45m2dat>Если нужны другие методы, в клинике есть инъекционная и аппаратная косметология.</p> <p class="in-cross__links" data-astro-cid-k45m2dat> <a href="/massage" data-astro-cid-k45m2dat>Массаж лица и тела →</a> <a href="/injections" data-astro-cid-k45m2dat>Инъекционная косметология →</a> <a href="/cosmetology" data-astro-cid-k45m2dat>Аппаратная косметология →</a> <a href="/volnewmer" data-astro-cid-k45m2dat>RF-лифтинг Volnewmer →</a> <a href="/vrachi" data-astro-cid-k45m2dat>Врачи клиники →</a> </p> </div> </section> ${renderComponent($$result, "Directions", $$Directions, {
		"current": "/estetica",
		"data-astro-cid-k45m2dat": true
	})} <!-- Запись --> <section class="cs-cta" data-astro-cid-k45m2dat> <div class="container cs-cta__inner" data-astro-cid-k45m2dat> <div data-astro-cid-k45m2dat> <h2 class="cs-cta__title" data-astro-cid-k45m2dat>Хотите узнать, что подойдёт вашей коже?</h2> <p class="cs-cta__sub" data-astro-cid-k45m2dat>Приходите на консультацию: подберём процедуры и расскажем, как всё проходит.</p> <p class="cs-cta__warn" data-astro-cid-k45m2dat>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-k45m2dat>Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-k45m2dat": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-k45m2dat": true })} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/estetica.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/estetica.astro";
var $$url = "/estetica.html";
// \0virtual:astro:page:src/pages/estetica@_@astro
var page = () => estetica_exports;
export { page };
