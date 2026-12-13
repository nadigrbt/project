import { E as __exportAll, S as site, T as createComponent, a as $$Base, r as $$Header, t as $$Footer, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Directions } from "./Directions_aTyBd7D0.mjs";
// source/src/pages/micro.astro
var micro_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Micro,
	file: () => $$file,
	url: () => $$url
});
var $$Micro = createComponent(($$result, $$props, $$slots) => {
	const benefits = [
		{
			title: "Консультация перед процедурой",
			text: "Врач оценит состояние кожи, подберёт программу и расскажет о противопоказаниях."
		},
		{
			title: "Слабые электрические импульсы",
			text: "Микротоки воздействуют на мышцы и ткани через электроды."
		},
		{
			title: "Сертифицированное оборудование",
			text: "Аппарат Bio-Ultimate Platinum, Micro Current Technology (США)."
		},
		{
			title: "Сочетание с другими методами",
			text: "Врач может включить микротоки в комплексный уход за кожей."
		}
	];
	const how = [{
		title: "Что это",
		text: "Микротоковая терапия — метод, при котором на кожу и мышцы воздействуют слабые электрические импульсы. Их передают через электроды специального аппарата."
	}, {
		title: "Как это работает",
		text: "Импульсы стимулируют мышцы и ткани, улучшают кровообращение и обмен веществ в тканях. Программу и количество процедур подбирает врач."
	}];
	const tasks = [
		{
			title: "Тонус мышц",
			text: "Поддержка тонуса мышц лица и шеи."
		},
		{
			title: "Отёчность",
			text: "Помогает уменьшить отёчность и усталый вид."
		},
		{
			title: "Цвет лица",
			text: "Улучшение кровообращения в тканях, более свежий цвет лица."
		},
		{
			title: "Упругость кожи",
			text: "Поддержка эластичности и упругости кожи."
		},
		{
			title: "Возрастные изменения",
			text: "Применяют в программах ухода за возрастной кожей."
		},
		{
			title: "В комплексе с другими процедурами",
			text: "Применяют вместе с другими методами ухода за кожей, в том числе при акне и пигментации. Решение принимает врач после осмотра."
		}
	];
	const zones = [
		{
			title: "Лицо",
			text: "Тонус, отёчность, цвет лица."
		},
		{
			title: "Шея",
			text: "Тонус и упругость кожи шеи."
		},
		{
			title: "Волосистая часть головы",
			text: "Улучшение кровообращения в тканях."
		}
	];
	const whenList = [
		"Лицо выглядит уставшим, заметна отёчность",
		"Хочется поддержать тонус мышц лица и шеи",
		"Нужно освежить цвет лица",
		"Врач рекомендовал микротоки в комплексе с другими процедурами"
	];
	const steps = [
		{
			title: "Консультация",
			text: "Врач осмотрит кожу, определит зоны и расскажет о противопоказаниях и подготовке."
		},
		{
			title: "Процедура",
			text: "Специалист подберёт программу и проведёт воздействие микротоками через электроды аппарата."
		},
		{
			title: "После процедуры",
			text: "Врач объяснит, как ухаживать за кожей, и назначит повторный визит, если он нужен."
		}
	];
	const faq = [
		{
			q: "Что я почувствую?",
			a: "Ощущения индивидуальны: обычно чувствуется лёгкое покалывание или вибрация. Если что-то беспокоит, скажите специалисту во время процедуры."
		},
		{
			q: "Когда виден результат?",
			a: "Это зависит от состояния кожи и задачи. Результат у каждого пациента свой, оценить его можно будет после курса."
		},
		{
			q: "Нужно ли восстановление?",
			a: "Как правило, длительного восстановления не требуется. Что можно и нельзя делать после процедуры, врач расскажет подробно."
		},
		{
			q: "Сколько нужно процедур?",
			a: "Количество процедур и интервалы назначает врач после осмотра."
		},
		{
			q: "Можно ли сочетать с другими процедурами?",
			a: "Да, микротоки часто включают в комплексный уход. Какие процедуры подойдут именно вам и в каком порядке, решит врач на консультации."
		},
		{
			q: "Микротоки и микротоковая терапия — это одно и то же?",
			a: "Да. Микротоками в обиходе называют микротоковую терапию: воздействие на кожу и мышцы слабыми электрическими токами. В клинике A&J — аппарат Bio-Ultimate Platinum."
		},
		{
			q: "Где сделать микротоки для лица в Мурманске?",
			a: "В клинике эстетической косметологии A&J. Запишитесь онлайн или по номеру 78-70-30, администратор подскажет, в каком филиале проводится процедура."
		}
	];
	const contra = [
		"беременность",
		"кардиостимулятор и другие электронные импланты",
		"металлические импланты и золотые нити в зоне процедуры",
		"эпилепсия",
		"онкологические заболевания",
		"воспаление, повреждения кожи, герпес в стадии обострения в зоне процедуры",
		"острые инфекционные заболевания, повышенная температура",
		"непереносимость электрического тока"
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Микротоковая терапия лица в Мурманске: Bio-Ultimate — клиника A&J",
		"description": "Микротоковая терапия лица в Мурманске в клинике A&J: аппарат Bio-Ultimate Platinum (США) для тонуса мышц лица и шеи, отёчности и цвета лица. Запись: 78-70-30",
		"data-astro-cid-rehp7wo6": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero" data-astro-cid-rehp7wo6> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-rehp7wo6": true })} <div class="container" data-astro-cid-rehp7wo6> <nav class="cs-crumbs" aria-label="Хлебные крошки" data-astro-cid-rehp7wo6> <a href="/" data-astro-cid-rehp7wo6>Главная</a><span aria-hidden="true" data-astro-cid-rehp7wo6>/</span><a href="/cosmetology" data-astro-cid-rehp7wo6>Аппаратная косметология</a><span class="cs-crumbs__sep" aria-hidden="true" data-astro-cid-rehp7wo6>/</span><span aria-current="page" data-astro-cid-rehp7wo6>Микротоковая терапия</span> </nav> </div> <div class="container in-hero" data-astro-cid-rehp7wo6> <div class="in-hero__text" data-astro-cid-rehp7wo6> <p class="cs-eyebrow" data-astro-cid-rehp7wo6>Аппаратная косметология</p> <h1 class="cs-hero__title" data-astro-cid-rehp7wo6>Микротоковая терапия <span data-astro-cid-rehp7wo6>на аппарате Bio-Ultimate Platinum</span></h1> <p class="cs-hero__lead" data-astro-cid-rehp7wo6>Слабые электрические импульсы стимулируют мышцы и ткани лица и шеи: тонус, отёчность, цвет лица. Врач подберёт программу и количество процедур на консультации.</p> <div class="cs-actions" data-astro-cid-rehp7wo6> <a class="cs-btn" href="#contact" data-astro-cid-rehp7wo6>Записаться на консультацию</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")} data-astro-cid-rehp7wo6> <span class="cs-phone__label" data-astro-cid-rehp7wo6>или позвоните</span> <span class="cs-phone__num" data-astro-cid-rehp7wo6>${site.phone.display}</span> </a> </div> </div> <div class="in-hero__visual" aria-hidden="true" data-astro-cid-rehp7wo6> <img class="in-hero__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" aria-hidden="true" data-astro-cid-rehp7wo6> <img class="in-hero__woman"${addAttribute(img("promoWoman"), "src")} alt="" width="700" height="700" fetchpriority="high" aria-hidden="true" data-astro-cid-rehp7wo6> </div> </div> <div class="cs-benefits" data-astro-cid-rehp7wo6> <ul class="container cs-benefits__list" data-astro-cid-rehp7wo6> ${benefits.map((b) => renderTemplate`<li data-astro-cid-rehp7wo6> <img${addAttribute(img("star"), "src")} alt="" width="15" height="15" data-astro-cid-rehp7wo6> <div data-astro-cid-rehp7wo6><strong data-astro-cid-rehp7wo6>${b.title}</strong><span data-astro-cid-rehp7wo6>${b.text}</span></div> </li>`)} </ul> </div> </section> <main data-astro-cid-rehp7wo6> <section class="container cs-intro" data-astro-cid-rehp7wo6> <p class="cs-eyebrow" data-astro-cid-rehp7wo6>О процедуре</p> <h2 class="cs-title" data-astro-cid-rehp7wo6>Что такое микротоковая терапия</h2> <p class="cs-intro__text" data-astro-cid-rehp7wo6>Микротоковая терапия — аппаратная процедура, в которой слабые электрические импульсы стимулируют мышцы и ткани. Она помогает улучшить кровообращение и обмен веществ в тканях, поддержать тонус мышц и эластичность кожи. Микротоки часто сочетают с другими процедурами ухода. Результат у каждого свой: он зависит от состояния кожи и программы, которую подбирает врач.</p> </section> <section class="container dv" data-astro-cid-rehp7wo6> <div class="dv__card" data-astro-cid-rehp7wo6> <div class="dv__pic" data-astro-cid-rehp7wo6><img class="dv__img--wide"${addAttribute(img("deviceMicro"), "src")} alt="Аппарат Bio-Ultimate Platinum для микротоковой терапии" width="700" height="391" loading="lazy" data-astro-cid-rehp7wo6></div> <div class="dv__text" data-astro-cid-rehp7wo6> <p class="cs-eyebrow" data-astro-cid-rehp7wo6>Об аппарате</p> <h2 data-astro-cid-rehp7wo6>Bio-Ultimate Platinum</h2> <p data-astro-cid-rehp7wo6>Аппарат для микротоковой терапии лица и тела: передаёт слабые электрические импульсы на кожу через электроды. Специалист подбирает программу под вашу задачу.</p> <dl class="dv__list" data-astro-cid-rehp7wo6> <div data-astro-cid-rehp7wo6><dt data-astro-cid-rehp7wo6>Название</dt><dd data-astro-cid-rehp7wo6>Bio-Ultimate Platinum Face and Body</dd></div> <div data-astro-cid-rehp7wo6><dt data-astro-cid-rehp7wo6>Производитель</dt><dd data-astro-cid-rehp7wo6>Micro Current Technology, Inc., США</dd></div> <div data-astro-cid-rehp7wo6><dt data-astro-cid-rehp7wo6>Технология</dt><dd data-astro-cid-rehp7wo6>Микротоки (слабые электрические импульсы)</dd></div> <div data-astro-cid-rehp7wo6><dt data-astro-cid-rehp7wo6>Зоны</dt><dd data-astro-cid-rehp7wo6>Лицо, шея, волосистая часть головы</dd></div> <div data-astro-cid-rehp7wo6><dt data-astro-cid-rehp7wo6>Регистрация</dt><dd data-astro-cid-rehp7wo6>РЗН 2016/3648 от 09.02.2016</dd></div> </dl> </div> </div> </section> <section class="container bio-block" data-astro-cid-rehp7wo6> <p class="cs-eyebrow" data-astro-cid-rehp7wo6>Принцип действия</p> <h2 class="cs-title" data-astro-cid-rehp7wo6>Как работает аппарат</h2> <ul class="bio-pair" data-astro-cid-rehp7wo6> ${how.map((x) => renderTemplate`<li data-astro-cid-rehp7wo6><h3 data-astro-cid-rehp7wo6>${x.title}</h3><p data-astro-cid-rehp7wo6>${x.text}</p></li>`)} </ul> </section> <section class="container bio-block" data-astro-cid-rehp7wo6> <p class="cs-eyebrow" data-astro-cid-rehp7wo6>Задачи</p> <h2 class="cs-title" data-astro-cid-rehp7wo6>С чем работает процедура</h2> <ul class="bio-zones" data-astro-cid-rehp7wo6> ${tasks.map((z) => renderTemplate`<li data-astro-cid-rehp7wo6><h3 data-astro-cid-rehp7wo6>${z.title}</h3><p data-astro-cid-rehp7wo6>${z.text}</p></li>`)} </ul> </section> <section class="container bio-block" data-astro-cid-rehp7wo6> <p class="cs-eyebrow" data-astro-cid-rehp7wo6>Зоны</p> <h2 class="cs-title" data-astro-cid-rehp7wo6>Где проводят процедуру</h2> <ul class="bio-zones" data-astro-cid-rehp7wo6> ${zones.map((z) => renderTemplate`<li data-astro-cid-rehp7wo6><h3 data-astro-cid-rehp7wo6>${z.title}</h3><p data-astro-cid-rehp7wo6>${z.text}</p></li>`)} </ul> </section> <section class="cs-results bio-results" data-astro-cid-rehp7wo6> <div class="container cs-results__inner" data-astro-cid-rehp7wo6> <div data-astro-cid-rehp7wo6> <h2 class="cs-results__title" data-astro-cid-rehp7wo6>Когда стоит задуматься о процедуре</h2> <p class="cs-results__note" data-astro-cid-rehp7wo6>Нужна ли процедура именно вам, решит специалист.</p> </div> <ul class="cs-results__list" data-astro-cid-rehp7wo6> ${whenList.map((r) => renderTemplate`<li data-astro-cid-rehp7wo6>${r}</li>`)} </ul> </div> </section> <section class="container cs-steps" data-astro-cid-rehp7wo6> <h2 class="section-title" data-astro-cid-rehp7wo6>Как проходит процедура</h2> <ol class="cs-steps__list" data-astro-cid-rehp7wo6> ${steps.map((s, i) => renderTemplate`<li data-astro-cid-rehp7wo6> <span class="cs-steps__num" data-astro-cid-rehp7wo6>${i + 1}</span> <h3 data-astro-cid-rehp7wo6>${s.title}</h3> <p data-astro-cid-rehp7wo6>${s.text}</p> </li>`)} </ol> </section> <section class="container in-faq" data-astro-cid-rehp7wo6> <p class="cs-eyebrow" data-astro-cid-rehp7wo6>Вопросы и ответы</p> <h2 class="cs-title" data-astro-cid-rehp7wo6>Что обычно спрашивают</h2> <div class="in-faq__list" data-astro-cid-rehp7wo6> ${faq.map((f, i) => renderTemplate`<details${addAttribute(i === 0, "open")} data-astro-cid-rehp7wo6> <summary data-astro-cid-rehp7wo6>${f.q}</summary> <p data-astro-cid-rehp7wo6>${f.a}</p> </details>`)} </div> </section> <section class="container cs-med" data-astro-cid-rehp7wo6> <div class="cs-med__card" data-astro-cid-rehp7wo6> <h2 data-astro-cid-rehp7wo6>Когда процедура может быть невозможна</h2> <ul data-astro-cid-rehp7wo6> ${contra.map((c) => renderTemplate`<li style="font-size:var(--fs-body)" data-astro-cid-rehp7wo6>${c}</li>`)} </ul> <p style="font-size:var(--fs-body)" data-astro-cid-rehp7wo6>Это общий перечень, окончательное решение принимает врач. Имеются противопоказания. Необходима консультация специалиста.</p> </div> <div class="cs-med__card cs-med__card--alt" data-astro-cid-rehp7wo6> <h2 data-astro-cid-rehp7wo6>Другие процедуры для кожи</h2> <p class="in-cross__text" data-astro-cid-rehp7wo6>Врач может сочетать методы. Посмотрите, что ещё есть в клинике.</p> <p class="in-cross__links" data-astro-cid-rehp7wo6> <a href="/cosmetology" data-astro-cid-rehp7wo6>Аппаратная косметология →</a> <a href="/heleo4" data-astro-cid-rehp7wo6>LED-терапия Heleo4 →</a> <a href="/volnewmer" data-astro-cid-rehp7wo6>RF-лифтинг Volnewmer →</a> <a href="/lpg" data-astro-cid-rehp7wo6>LPG-массаж →</a> <a href="/massage" data-astro-cid-rehp7wo6>Массаж лица и тела →</a> <a href="/biorevitalization" data-astro-cid-rehp7wo6>Биоревитализация →</a> <a href="/estetica" data-astro-cid-rehp7wo6>Эстетическая косметология →</a> <a href="/sale" data-astro-cid-rehp7wo6>Акции →</a> </p> </div> </section> ${renderComponent($$result, "Directions", $$Directions, {
		"current": "/cosmetology",
		"data-astro-cid-rehp7wo6": true
	})} <section class="cs-cta" data-astro-cid-rehp7wo6> <div class="container cs-cta__inner" data-astro-cid-rehp7wo6> <div data-astro-cid-rehp7wo6> <h2 class="cs-cta__title" data-astro-cid-rehp7wo6>Хотите узнать, подойдут ли вам микротоки?</h2> <p class="cs-cta__sub" data-astro-cid-rehp7wo6>Приходите на консультацию: осмотрим кожу и подберём программу процедур.</p> <p class="cs-cta__warn" data-astro-cid-rehp7wo6>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-rehp7wo6>Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-rehp7wo6": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-rehp7wo6": true })} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/micro.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/micro.astro";
var $$url = "/micro.html";
// \0virtual:astro:page:src/pages/micro@_@astro
var page = () => micro_exports;
export { page };
