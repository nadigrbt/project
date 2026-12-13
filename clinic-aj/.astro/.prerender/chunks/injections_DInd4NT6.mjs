import { E as __exportAll, S as site, T as createComponent, a as $$Base, r as $$Header, t as $$Footer, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Directions } from "./Directions_aTyBd7D0.mjs";
// source/src/pages/injections.astro
var injections_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Injections,
	file: () => $$file,
	url: () => $$url
});
var $$Injections = createComponent(($$result, $$props, $$slots) => {
	const benefits = [
		{
			title: "Консультация перед процедурой",
			text: "Врач определит зоны, подберёт препарат и расскажет о противопоказаниях."
		},
		{
			title: "Врачи с медицинским образованием",
			text: "Специалисты постоянно учатся и работают индивидуально."
		},
		{
			title: "Сертифицированные препараты",
			text: "Подбираем под вашу кожу и задачу, а не по шаблону."
		},
		{
			title: "Три адреса в Мурманске",
			text: "Принимаем ежедневно с 9:00 до 21:00, без выходных."
		}
	];
	const goals = [
		{
			title: "Разгладить мимические морщины",
			items: [["botulino", "Ботулинотерапия"], ["biorev", "Биоревитализация"]]
		},
		{
			title: "Увлажнить и освежить кожу",
			items: [
				["biorev", "Биоревитализация"],
				["hands", "Кожа рук"],
				["meso", "Мезотерапия"],
				["prp", "Плазмолифтинг"]
			]
		},
		{
			title: "Вернуть объём и скорректировать контуры",
			items: [
				["contour", "Контурная пластика"],
				["stim", "Коллагеностимуляторы"],
				["threads", "Нитевой лифтинг"]
			]
		},
		{
			title: "Подтянуть кожу и вернуть упругость",
			items: [
				["threads", "Нитевой лифтинг"],
				["collagen", "Коллагенотерапия"],
				["stim", "Коллагеностимуляторы"],
				["sfero", "СФЕРОгель"]
			]
		},
		{
			title: "Омолодить кожу вокруг глаз",
			items: [["sfero", "СФЕРОгель"], ["biorev", "Биоревитализация"]]
		},
		{
			title: "Уменьшить локальные жировые отложения",
			items: [["lipo", "Липолитики"], ["consult", "Консультация"]]
		}
	];
	const procedures = [
		{
			id: "botulino",
			href: "/botulino",
			title: "Ботулинотерапия",
			forWhat: "Мимические морщины на лбу, между бровей и в уголках глаз.",
			text: "Препарат расслабляет мышцы, которые образуют морщины: они сглаживаются и появляются реже. Врач определяет зоны и дозировку на консультации. Первые изменения заметны через несколько дней, максимальный эффект — примерно через две недели. Обычно он сохраняется 3–6 месяцев, у каждого по-разному."
		},
		{
			id: "biorev",
			href: "/biorevitalization",
			title: "Биоревитализация лица",
			forWhat: "Сухость, тусклый цвет лица, мелкие морщины, сниженный тонус.",
			text: "Микроинъекции гиалуроновой кислоты увлажняют и питают кожу и поддерживают её собственные процессы восстановления. Подходит для разных типов кожи; часто её выбирают после стресса, при смене сезона или в рамках антивозрастного ухода."
		},
		{
			id: "hands",
			href: "/hand-biorevitalization",
			title: "Биоревитализация рук",
			forWhat: "Сухость, тонкая кожа, морщинки и пигментация на руках.",
			text: "Кожа рук раньше других выдаёт возраст. Биоревитализация помогает вернуть ей увлажнение и более свежий вид без операции и длительного восстановления."
		},
		{
			id: "sfero",
			href: "/sfero",
			title: "СФЕРОгель",
			forWhat: "Кожа вокруг глаз: тонкие морщинки, отёчность, тёмные круги.",
			text: "Отечественный препарат на основе коллагена с гиалуроновой кислотой и аминокислотами, который сочетает свойства коллагенотерапии, филлеров и биоревитализации. Процедура проводится тонкими иглами или канюлями; лёгкое покраснение и отёк обычно проходят за 1–2 дня. Курс и интервалы подбирает врач, эффект может сохраняться до года."
		},
		{
			id: "meso",
			href: "/mezoterapiya",
			title: "Мезотерапия",
			forWhat: "Тусклая кожа, сниженный тонус, мелкие морщины на лице, шее и декольте.",
			text: "Витамины, аминокислоты и другие активные вещества вводятся в кожу микроинъекциями. Состав врач подбирает под вашу задачу и состояние кожи."
		},
		{
			id: "contour",
			href: "/konturnaya-plastika",
			title: "Контурная пластика лица",
			forWhat: "Форма и объём губ, подбородка, скул, складки.",
			text: "Гелевые препараты на основе гиалуроновой кислоты восполняют объём и сглаживают складки. Эффект виден сразу, восстановление обычно недолгое. Зоны и препарат врач подбирает так, чтобы сохранить ваши естественные черты."
		},
		{
			id: "prp",
			href: "/plazma",
			title: "Плазмолифтинг (PRP)",
			forWhat: "Тонус и цвет лица, следы акне, расширенные поры.",
			text: "Используется плазма вашей собственной крови, богатая тромбоцитами и ростовыми факторами: её вводят обратно в кожу тонкими иглами. Метод стимулирует обновление кожи; так как это ваш собственный материал, риск аллергической реакции ниже. Применяют и для волос, подробности — на консультации."
		},
		{
			id: "lipo",
			href: "/lipolitiki",
			title: "Инъекции липолитиков",
			forWhat: "Локальные жировые отложения: подбородок, живот, бёдра.",
			text: "Препараты вводятся под кожу и воздействуют на жировую ткань. Число процедур и интервалы зависят от задачи, результат оценивают через несколько недель."
		},
		{
			id: "collagen",
			href: "/kollagenoterapiya",
			title: "Коллагенотерапия",
			forWhat: "Потеря упругости и эластичности, возрастные изменения, рубцы и растяжки.",
			text: "Препараты с коллагеном вводятся в кожу и поддерживают её каркас. Результат зависит от исходного состояния кожи; врач оценит, что реально улучшить."
		},
		{
			id: "stim",
			href: "/kollagenostimulyatory",
			title: "Коллагеностимуляторы",
			forWhat: "Потеря упругости и плотности кожи, возрастное снижение объёмов.",
			text: "Препараты полимолочной кислоты и гидроксиапатита кальция (Радиесс) вводятся под кожу и стимулируют выработку собственного коллагена. Эффект нарастает постепенно."
		},
		{
			id: "threads",
			href: "/nitevoy-lifting",
			title: "Нитевой лифтинг",
			forWhat: "Опущение тканей, овал лица, контур скул и подбородка.",
			text: "Под кожу вводят рассасывающиеся нити разной формы и длины: они поддерживают ткани и запускают выработку собственного коллагена. Эффект заметен сразу, окончательный — через несколько недель. Подходит не всем, решение принимает врач."
		},
		{
			id: "ozone",
			href: "/ozonoterapiya",
			title: "Озонотерапия",
			forWhat: "Тонус и цвет лица, купероз, акне и постакне.",
			text: "Метод основан на применении озона: он вводится инъекционно или наносится наружно. Показания, схему и курс определяет врач."
		}
	];
	const principles = [
		"Подчёркиваем вашу естественную красоту",
		"Подбираем препарат и зоны индивидуально",
		"Только то, что действительно нужно вашей коже",
		"Объясняем, как проходит восстановление и уход после процедуры"
	];
	const steps = [
		{
			title: "Консультация",
			text: "Врач выслушает пожелания, оценит состояние кожи и расскажет о противопоказаниях."
		},
		{
			title: "Индивидуальный план",
			text: "Определим зоны, подберём препарат и схему. Если процедура вам не нужна, скажем об этом сразу."
		},
		{
			title: "Процедура и наблюдение",
			text: "Проводим процедуру, объясняем уход после неё и договариваемся о повторном визите, если он нужен."
		}
	];
	const faq = [
		{
			q: "Это больно?",
			a: "Ощущения индивидуальны. Используются тонкие иглы или канюли; если вы беспокоитесь, обсудите обезболивание с врачом на консультации."
		},
		{
			q: "Нужно ли восстановление?",
			a: "После инъекций возможны небольшие покраснение, отёчность или следы от уколов, они обычно проходят в течение нескольких дней. Как подготовиться и что делать после процедуры, расскажет врач."
		},
		{
			q: "Когда будет виден результат?",
			a: "Это зависит от процедуры. После контурной пластики эффект виден сразу, после ботулинотерапии — через несколько дней, при курсовых методиках и после коллагеностимуляторов результат нарастает постепенно."
		},
		{
			q: "Как долго держится эффект?",
			a: "У каждого по-разному. Например, после ботулинотерапии эффект обычно сохраняется 3–6 месяцев. Врач подскажет, когда лучше повторить процедуру."
		},
		{
			q: "Нужна ли консультация перед процедурой?",
			a: "Да. Перед процедурой вы проходите консультацию: врач определяет зоны, подбирает препарат и рассчитывает дозировку."
		},
		{
			q: "Что такое уколы красоты?",
			a: "Так в обиходе называют инъекционные процедуры в косметологии: ботулинотерапию, биоревитализацию, мезотерапию, контурную пластику, плазмолифтинг и другие. Какая процедура подойдёт, врач определяет на консультации."
		},
		{
			q: "Где сделать уколы красоты в Мурманске?",
			a: "В клинике A&J: инъекционные процедуры проводят врачи клиники, препараты сертифицированные. Запишитесь онлайн или по номеру 78-70-30, администратор подскажет, в каком филиале проводится процедура."
		}
	];
	const contra = [
		"беременность и грудное вскармливание",
		"воспаление, инфекция или высыпания в зоне инъекций",
		"онкологические заболевания",
		"нарушения свёртываемости крови",
		"аллергия на компоненты препарата",
		"обострение хронических заболеваний"
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Инъекционная косметология в Мурманске: уколы красоты — клиника A&J",
		"description": "Инъекционная косметология в Мурманске: ботулинотерапия, биоревитализация, контурная пластика, мезотерапия, плазмолифтинг в клинике A&J. Запись: 78-70-30",
		"data-astro-cid-vmc7527f": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero" data-astro-cid-vmc7527f> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-vmc7527f": true })} <div class="container" data-astro-cid-vmc7527f> <nav class="cs-crumbs" aria-label="Хлебные крошки" data-astro-cid-vmc7527f> <a href="/" data-astro-cid-vmc7527f>Главная</a><span aria-hidden="true" data-astro-cid-vmc7527f>/</span><span aria-current="page" data-astro-cid-vmc7527f>Инъекционная косметология</span> </nav> </div> <div class="container in-hero" data-astro-cid-vmc7527f> <div class="in-hero__text" data-astro-cid-vmc7527f> <p class="cs-eyebrow" data-astro-cid-vmc7527f>Свежесть и тонус кожи без операции</p> <h1 class="cs-hero__title" data-astro-cid-vmc7527f>Инъекционная косметология <span data-astro-cid-vmc7527f>в Мурманске</span></h1> <p class="cs-hero__lead" data-astro-cid-vmc7527f>Увлажнение, морщины, объём и контуры лица. Врач подберёт процедуру на консультации, чтобы подчеркнуть вашу естественную красоту.</p> <div class="cs-actions" data-astro-cid-vmc7527f> <a class="cs-btn" href="#contact" data-astro-cid-vmc7527f>Записаться на консультацию</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")} data-astro-cid-vmc7527f> <span class="cs-phone__label" data-astro-cid-vmc7527f>или позвоните</span> <span class="cs-phone__num" data-astro-cid-vmc7527f>${site.phone.display}</span> </a> </div> </div> <div class="in-hero__visual" aria-hidden="true" data-astro-cid-vmc7527f> <img class="in-hero__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" data-astro-cid-vmc7527f> <img class="in-hero__woman"${addAttribute(img("promoWoman"), "src")} alt="" width="700" height="700" fetchpriority="high" data-astro-cid-vmc7527f> </div> </div> <div class="cs-benefits" data-astro-cid-vmc7527f> <ul class="container cs-benefits__list" data-astro-cid-vmc7527f> ${benefits.map((b) => renderTemplate`<li data-astro-cid-vmc7527f> <img${addAttribute(img("star"), "src")} alt="" width="15" height="15" data-astro-cid-vmc7527f> <div data-astro-cid-vmc7527f><strong data-astro-cid-vmc7527f>${b.title}</strong><span data-astro-cid-vmc7527f>${b.text}</span></div> </li>`)} </ul> </div> </section> <main data-astro-cid-vmc7527f> <!-- О направлении --><section class="container cs-intro" data-astro-cid-vmc7527f> <p class="cs-eyebrow" data-astro-cid-vmc7527f>О направлении</p> <h2 class="cs-title" data-astro-cid-vmc7527f>Работаем с кожей изнутри, без хирургического вмешательства</h2> <p class="cs-intro__text" data-astro-cid-vmc7527f>Инъекционная косметология — это малоинвазивные процедуры: препарат вводится в кожу или под кожу тонкими иглами или канюлями. С их помощью работают над увлажнением и тонусом кожи, мимическими морщинами, объёмом и контурами лица. Результат у каждого свой, поэтому врач сначала знакомится с вашей кожей и пожеланиями, а уже потом предлагает процедуры.</p> </section> <!-- Что вы хотите изменить --> <section class="container cs-nav" data-astro-cid-vmc7527f> <p class="cs-eyebrow" data-astro-cid-vmc7527f>Подбор по задаче</p> <h2 class="cs-title" data-astro-cid-vmc7527f>Что вы хотите изменить?</h2> <ul class="cs-nav__list" data-astro-cid-vmc7527f> ${goals.map((g) => renderTemplate`<li class="cs-nav__item" data-astro-cid-vmc7527f> <h3 data-astro-cid-vmc7527f>${g.title}</h3> <ul data-astro-cid-vmc7527f>${g.items.map(([id, name]) => renderTemplate`<li data-astro-cid-vmc7527f><a${addAttribute(`#${id}`, "href")} data-astro-cid-vmc7527f>${name}</a></li>`)}</ul> </li>`)} </ul> </section> <!-- Каталог процедур --> <section class="cs-devices" data-astro-cid-vmc7527f> <div class="container" data-astro-cid-vmc7527f> <h2 class="section-title" data-astro-cid-vmc7527f>Наши процедуры</h2> <p class="cs-devices__lead" data-astro-cid-vmc7527f>Какая процедура подойдёт именно вам, решит врач на консультации: у каждой есть показания и противопоказания.</p> <ul class="cs-devices__grid" data-astro-cid-vmc7527f> ${procedures.map((d) => renderTemplate`<li class="cs-card"${addAttribute(d.id, "id")} data-astro-cid-vmc7527f> <h3 data-astro-cid-vmc7527f>${d.title}</h3> <p class="cs-card__for" data-astro-cid-vmc7527f>${d.forWhat}</p> <p data-astro-cid-vmc7527f>${d.text}</p> ${d.href ? renderTemplate`<a class="cs-card__link"${addAttribute(d.href, "href")} data-astro-cid-vmc7527f>Подробнее о процедуре →</a>` : renderTemplate`<a class="cs-card__link" href="#contact" data-astro-cid-vmc7527f>Записаться на консультацию →</a>`} </li>`)} <li class="cs-card cs-card--soft" id="consult" data-astro-cid-vmc7527f> <h3 data-astro-cid-vmc7527f>Не знаете, с чего начать?</h3> <p data-astro-cid-vmc7527f>Врач соберёт анамнез, оценит состояние кожи и предложит план: какие процедуры нужны, в каком порядке и что подойдёт в домашнем уходе.</p> <a class="cs-card__link" href="#contact" data-astro-cid-vmc7527f>Записаться на консультацию →</a> </li> </ul> <p class="cs-all" data-astro-cid-vmc7527f>Все процедуры клиники — <a href="/" data-astro-cid-vmc7527f>на главной странице</a></p> </div> </section> <!-- Принципы (винная полоса) --> <section class="cs-results" data-astro-cid-vmc7527f> <div class="container cs-results__inner" data-astro-cid-vmc7527f> <div data-astro-cid-vmc7527f> <h2 class="cs-results__title" data-astro-cid-vmc7527f>Результат, в котором вы узнаёте себя</h2> <p class="cs-results__note" data-astro-cid-vmc7527f>Наша задача — подчеркнуть вашу естественную красоту и сохранить молодость.</p> </div> <ul class="cs-results__list" data-astro-cid-vmc7527f> ${principles.map((r) => renderTemplate`<li data-astro-cid-vmc7527f>${r}</li>`)} </ul> </div> </section> <!-- Как проходит --> <section class="container cs-steps" data-astro-cid-vmc7527f> <h2 class="section-title" data-astro-cid-vmc7527f>Как мы работаем</h2> <ol class="cs-steps__list" data-astro-cid-vmc7527f> ${steps.map((s, i) => renderTemplate`<li data-astro-cid-vmc7527f> <span class="cs-steps__num" data-astro-cid-vmc7527f>${i + 1}</span> <h3 data-astro-cid-vmc7527f>${s.title}</h3> <p data-astro-cid-vmc7527f>${s.text}</p> </li>`)} </ol> </section> <!-- Вопросы --> <section class="container in-faq" data-astro-cid-vmc7527f> <p class="cs-eyebrow" data-astro-cid-vmc7527f>Вопросы и ответы</p> <h2 class="cs-title" data-astro-cid-vmc7527f>Что обычно спрашивают</h2> <div class="in-faq__list" data-astro-cid-vmc7527f> ${faq.map((f, i) => renderTemplate`<details${addAttribute(i === 0, "open")} data-astro-cid-vmc7527f> <summary data-astro-cid-vmc7527f>${f.q}</summary> <p data-astro-cid-vmc7527f>${f.a}</p> </details>`)} </div> </section> <!-- Противопоказания + аппаратные методы --> <section class="container cs-med" data-astro-cid-vmc7527f> <div class="cs-med__card" data-astro-cid-vmc7527f> <h2 data-astro-cid-vmc7527f>Когда процедуры могут быть невозможны</h2> <ul data-astro-cid-vmc7527f> ${contra.map((c) => renderTemplate`<li data-astro-cid-vmc7527f>${c}</li>`)} </ul> <p data-astro-cid-vmc7527f>Это общий перечень: у каждой процедуры и препарата он свой. Имеются противопоказания. Необходима консультация специалиста.</p> </div> <div class="cs-med__card cs-med__card--alt" data-astro-cid-vmc7527f> <h2 data-astro-cid-vmc7527f>Подтяжка и омоложение без инъекций</h2> <p class="in-cross__text" data-astro-cid-vmc7527f>Если вам ближе методы без уколов, в клинике есть аппаратная косметология: RF-лифтинг, ультразвуковой лифтинг, лазеры, LED-терапия и другие процедуры.</p> <p class="in-cross__links" data-astro-cid-vmc7527f> <a href="/lifting" data-astro-cid-vmc7527f>Подтяжка лица без хирургии →</a> <a href="/rubcy-posle-akne" data-astro-cid-vmc7527f>Лечение рубцов после акне →</a> <a href="/cosmetology" data-astro-cid-vmc7527f>Аппаратная косметология →</a> <a href="/volnewmer" data-astro-cid-vmc7527f>RF-лифтинг Volnewmer →</a> <a href="/konturnaya-plastika" data-astro-cid-vmc7527f>Контурная пластика лица →</a> <a href="/instructions#fillers" data-astro-cid-vmc7527f>Памятка перед контурной пластикой и после →</a> <a href="/vrachi" data-astro-cid-vmc7527f>Врачи клиники →</a> <a href="/blog-botulino" data-astro-cid-vmc7527f>Статья: сколько держится ботулотоксин →</a> </p> </div> </section> ${renderComponent($$result, "Directions", $$Directions, {
		"current": "/injections",
		"data-astro-cid-vmc7527f": true
	})} <!-- Запись --> <section class="cs-cta" data-astro-cid-vmc7527f> <div class="container cs-cta__inner" data-astro-cid-vmc7527f> <div data-astro-cid-vmc7527f> <h2 class="cs-cta__title" data-astro-cid-vmc7527f>Хотите узнать, что подойдёт вашей коже?</h2> <p class="cs-cta__sub" data-astro-cid-vmc7527f>Приходите на консультацию: подберём процедуры и расскажем, как всё проходит.</p> <p class="cs-cta__warn" data-astro-cid-vmc7527f>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-vmc7527f>Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-vmc7527f": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-vmc7527f": true })} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/injections.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/injections.astro";
var $$url = "/injections.html";
// \0virtual:astro:page:src/pages/injections@_@astro
var page = () => injections_exports;
export { page };
