import { E as __exportAll, S as site, T as createComponent, a as $$Base, r as $$Header, t as $$Footer, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, o as Fragment, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Directions } from "./Directions_aTyBd7D0.mjs";
// source/src/pages/emsella.astro
var emsella_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Emsella,
	file: () => $$file,
	url: () => $$url
});
var $$Emsella = createComponent(($$result, $$props, $$slots) => {
	const benefits = [
		{
			title: "Консультация врача",
			text: "Врач соберёт анамнез, оценит показания и противопоказания."
		},
		{
			title: "Процедура в одежде",
			text: "Вы просто располагаетесь на кресле аппарата."
		},
		{
			title: "Технология HIFEM",
			text: "Сфокусированное электромагнитное поле высокой интенсивности."
		},
		{
			title: "Для женщин и мужчин",
			text: "Программу подбирает врач под вашу задачу."
		}
	];
	const how = [{
		title: "Что это",
		text: "BTL Emsella — медицинский аппарат в виде кресла. Он использует высокоинтенсивное сфокусированное электромагнитное поле (HIFEM) для стимуляции мышц тазового дна."
	}, {
		title: "Как это работает",
		text: "Электромагнитное поле вызывает сокращения всей области мышц тазового дна, тренирует их и помогает восстановить нервно-мышечный контроль. Количество и частоту процедур назначает врач."
	}];
	const women = [
		{
			title: "Недержание мочи",
			text: "Применяют при недержании мочи, в том числе стрессовом."
		},
		{
			title: "Слабость мышц тазового дна",
			text: "Укрепление мышц тазового дна."
		},
		{
			title: "После родов",
			text: "Восстановление мышц тазового дна после родов. Приступить к курсу можно через 3 месяца после родов, грудное вскармливание не является противопоказанием."
		}
	];
	const men = [{
		title: "Недержание мочи",
		text: "Применяют при недержании мочи."
	}, {
		title: "Мышцы тазового дна",
		text: "Укрепление мышц и улучшение кровообращения в области малого таза."
	}];
	const whenList = [
		"Беспокоит подтекание мочи при кашле, смехе или нагрузке",
		"Нужно восстановить мышцы тазового дна после родов",
		"Врач рекомендовал укрепить мышцы тазового дна"
	];
	const steps = [
		{
			title: "Консультация",
			text: "Врач расспросит о жалобах и здоровье, расскажет о противопоказаниях и составит план."
		},
		{
			title: "Процедура",
			text: "Вы садитесь на кресло аппарата в одежде, врач настраивает интенсивность. Во время процедуры чувствуются сокращения мышц."
		},
		{
			title: "Курс",
			text: "Количество и частоту процедур назначает врач. После курса он оценит результат и даст рекомендации."
		}
	];
	const faq = [
		{
			q: "Что я почувствую?",
			a: "Сокращения мышц тазового дна и покалывание. Интенсивность настраивают под вас, если что-то беспокоит, скажите врачу во время процедуры."
		},
		{
			q: "Когда можно начинать после родов?",
			a: "Приступить к курсу можно через 3 месяца после родов. Грудное вскармливание не является противопоказанием. Окончательное решение примет врач на консультации."
		},
		{
			q: "Нужно ли раздеваться?",
			a: "Нет, процедура проходит в одежде: вы просто располагаетесь на кресле."
		},
		{
			q: "Сколько нужно процедур?",
			a: "Количество процедур и интервалы назначает врач после консультации."
		},
		{
			q: "Когда виден результат?",
			a: "Результат у каждого свой, обычно его оценивают после курса процедур."
		},
		{
			q: "Можно ли при эндометриозе или аденомиозе?",
			a: "Нет, при этих диагнозах процедура противопоказана. Подробно об этом рассказывает главный врач клиники в статье блога.",
			link: {
				href: "/blog-ems1",
				text: "Читать статью →"
			}
		},
		{
			q: "Эмселла, Emsella, кресло для тазового дна — это одно и то же?",
			a: "Да. BTL Emsella (по-русски пишут «Эмселла» или «Эмсела») — это кресло, которое воздействует на мышцы тазового дна электромагнитным полем. Процедура проходит сидя, в одежде."
		},
		{
			q: "Где пройти процедуру на кресле Emsella в Мурманске?",
			a: "В клинике эстетической косметологии A&J. Запишитесь онлайн или по номеру 78-70-30, администратор подскажет, в каком филиале проводится процедура."
		}
	];
	const contra = ["эндометриоз и аденомиоз (по статье главного врача клиники)"];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "BTL Emsella в Мурманске: укрепление мышц тазового дна — клиника A&J",
		"description": "BTL Emsella в Мурманске: укрепление мышц тазового дна на кресле Эмселла для женщин и мужчин в клинике A&J, процедура проходит в одежде. Запись: 78-70-30",
		"data-astro-cid-ixftewvo": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero" data-astro-cid-ixftewvo> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-ixftewvo": true })} <div class="container" data-astro-cid-ixftewvo> <nav class="cs-crumbs" aria-label="Хлебные крошки" data-astro-cid-ixftewvo> <a href="/" data-astro-cid-ixftewvo>Главная</a><span aria-hidden="true" data-astro-cid-ixftewvo>/</span><span aria-current="page" data-astro-cid-ixftewvo>Укрепление мышц тазового дна</span> </nav> </div> <div class="container in-hero" data-astro-cid-ixftewvo> <div class="in-hero__text" data-astro-cid-ixftewvo> <p class="cs-eyebrow" data-astro-cid-ixftewvo>Тазовое дно</p> <h1 class="cs-hero__title" data-astro-cid-ixftewvo>Укрепление мышц тазового дна <span data-astro-cid-ixftewvo>на аппарате BTL Emsella</span></h1> <p class="cs-hero__lead" data-astro-cid-ixftewvo>Электромагнитная стимуляция мышц тазового дна для женщин и мужчин. Процедура проходит в одежде, вы просто располагаетесь на кресле. Программу подбирает врач на консультации.</p> <div class="cs-actions" data-astro-cid-ixftewvo> <a class="cs-btn" href="#contact" data-astro-cid-ixftewvo>Записаться на консультацию</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")} data-astro-cid-ixftewvo> <span class="cs-phone__label" data-astro-cid-ixftewvo>или позвоните</span> <span class="cs-phone__num" data-astro-cid-ixftewvo>${site.phone.display}</span> </a> </div> </div> <div class="in-hero__visual" aria-hidden="true" data-astro-cid-ixftewvo> <img class="in-hero__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" aria-hidden="true" data-astro-cid-ixftewvo> <img class="in-hero__woman"${addAttribute(img("promoWoman"), "src")} alt="" width="700" height="700" fetchpriority="high" aria-hidden="true" data-astro-cid-ixftewvo> </div> </div> <div class="cs-benefits" data-astro-cid-ixftewvo> <ul class="container cs-benefits__list" data-astro-cid-ixftewvo> ${benefits.map((b) => renderTemplate`<li data-astro-cid-ixftewvo> <img${addAttribute(img("star"), "src")} alt="" width="15" height="15" data-astro-cid-ixftewvo> <div data-astro-cid-ixftewvo><strong data-astro-cid-ixftewvo>${b.title}</strong><span data-astro-cid-ixftewvo>${b.text}</span></div> </li>`)} </ul> </div> </section> <main data-astro-cid-ixftewvo> <section class="container cs-intro" data-astro-cid-ixftewvo> <p class="cs-eyebrow" data-astro-cid-ixftewvo>О процедуре</p> <h2 class="cs-title" data-astro-cid-ixftewvo>Что такое BTL Emsella</h2> <p class="cs-intro__text" data-astro-cid-ixftewvo>BTL Emsella — медицинская технология, а не косметологическая услуга. За одну процедуру аппарат вызывает тысячи сокращений мышц тазового дна. Её применяют, чтобы укрепить эти мышцы и восстановить контроль над ними. Подходит ли процедура вам, решает врач после консультации, результат у каждого свой.</p> </section> <section class="container dv" data-astro-cid-ixftewvo> <div class="dv__card" data-astro-cid-ixftewvo> <div class="dv__pic" data-astro-cid-ixftewvo><img class="dv__img--wide"${addAttribute(img("deviceBtl"), "src")} alt="Аппарат BTL Emsella: кресло и консоль управления" width="800" height="613" loading="lazy" data-astro-cid-ixftewvo></div> <div class="dv__text" data-astro-cid-ixftewvo> <p class="cs-eyebrow" data-astro-cid-ixftewvo>Об аппарате</p> <h2 data-astro-cid-ixftewvo>BTL Emsella</h2> <p data-astro-cid-ixftewvo>Кресло с электромагнитной стимуляцией мышц тазового дна. Вы сидите в одежде, а врач настраивает интенсивность под вас.</p> <dl class="dv__list" data-astro-cid-ixftewvo> <div data-astro-cid-ixftewvo><dt data-astro-cid-ixftewvo>Название</dt><dd data-astro-cid-ixftewvo>BTL Emsella</dd></div> <div data-astro-cid-ixftewvo><dt data-astro-cid-ixftewvo>Производитель</dt><dd data-astro-cid-ixftewvo>BTL Industries Limited, Великобритания</dd></div> <div data-astro-cid-ixftewvo><dt data-astro-cid-ixftewvo>Технология</dt><dd data-astro-cid-ixftewvo>HIFEM, высокоинтенсивное сфокусированное электромагнитное поле</dd></div> <div data-astro-cid-ixftewvo><dt data-astro-cid-ixftewvo>Для кого</dt><dd data-astro-cid-ixftewvo>Женщины и мужчины</dd></div> <div data-astro-cid-ixftewvo><dt data-astro-cid-ixftewvo>Регистрация</dt><dd data-astro-cid-ixftewvo>№ РЗН 2019/8608 от 16 июля 2019 года (BTL-6000 Super Inductive System с аппликатором-креслом)</dd></div> </dl> </div> </div> </section> <section class="container bio-block" data-astro-cid-ixftewvo> <p class="cs-eyebrow" data-astro-cid-ixftewvo>Принцип действия</p> <h2 class="cs-title" data-astro-cid-ixftewvo>Как работает аппарат</h2> <ul class="bio-pair" data-astro-cid-ixftewvo> ${how.map((x) => renderTemplate`<li data-astro-cid-ixftewvo><h3 data-astro-cid-ixftewvo>${x.title}</h3><p data-astro-cid-ixftewvo>${x.text}</p></li>`)} </ul> </section> <section class="container bio-block" data-astro-cid-ixftewvo> <p class="cs-eyebrow" data-astro-cid-ixftewvo>Для женщин</p> <h2 class="cs-title" data-astro-cid-ixftewvo>С чем работает процедура у женщин</h2> <ul class="bio-zones lm-zones lm-tasks" data-astro-cid-ixftewvo> ${women.map((z) => renderTemplate`<li data-astro-cid-ixftewvo><h3 data-astro-cid-ixftewvo>${z.title}</h3><p data-astro-cid-ixftewvo>${z.text}</p></li>`)} </ul> </section> <section class="container bio-block" data-astro-cid-ixftewvo> <p class="cs-eyebrow" data-astro-cid-ixftewvo>Для мужчин</p> <h2 class="cs-title" data-astro-cid-ixftewvo>С чем работает процедура у мужчин</h2> <ul class="bio-zones lm-zones lm-tasks" data-astro-cid-ixftewvo> ${men.map((z) => renderTemplate`<li data-astro-cid-ixftewvo><h3 data-astro-cid-ixftewvo>${z.title}</h3><p data-astro-cid-ixftewvo>${z.text}</p></li>`)} </ul> </section> <section class="cs-results bio-results" data-astro-cid-ixftewvo> <div class="container cs-results__inner" data-astro-cid-ixftewvo> <div data-astro-cid-ixftewvo> <h2 class="cs-results__title" data-astro-cid-ixftewvo>Когда стоит обратиться к врачу</h2> <p class="cs-results__note" data-astro-cid-ixftewvo>Нужна ли процедура именно вам, решит врач.</p> </div> <ul class="cs-results__list" data-astro-cid-ixftewvo> ${whenList.map((r) => renderTemplate`<li data-astro-cid-ixftewvo>${r}</li>`)} </ul> </div> </section> <section class="container cs-steps" data-astro-cid-ixftewvo> <h2 class="section-title" data-astro-cid-ixftewvo>Как проходит процедура</h2> <ol class="cs-steps__list" data-astro-cid-ixftewvo> ${steps.map((s, i) => renderTemplate`<li data-astro-cid-ixftewvo> <span class="cs-steps__num" data-astro-cid-ixftewvo>${i + 1}</span> <h3 data-astro-cid-ixftewvo>${s.title}</h3> <p data-astro-cid-ixftewvo>${s.text}</p> </li>`)} </ol> </section> <section class="container in-faq" data-astro-cid-ixftewvo> <p class="cs-eyebrow" data-astro-cid-ixftewvo>Вопросы и ответы</p> <h2 class="cs-title" data-astro-cid-ixftewvo>Что обычно спрашивают</h2> <div class="in-faq__list" data-astro-cid-ixftewvo> ${faq.map((f, i) => renderTemplate`<details${addAttribute(i === 0, "open")} data-astro-cid-ixftewvo> <summary data-astro-cid-ixftewvo>${f.q}</summary> <p data-astro-cid-ixftewvo>${f.a}${f.link && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate` <a class="in-faq__link"${addAttribute(f.link.href, "href")} data-astro-cid-ixftewvo>${f.link.text}</a>` })}`}</p> </details>`)} </div> </section> <section class="container cs-med" data-astro-cid-ixftewvo> <div class="cs-med__card" data-astro-cid-ixftewvo> <h2 data-astro-cid-ixftewvo>Когда процедура может быть невозможна</h2> <ul data-astro-cid-ixftewvo> ${contra.map((c) => renderTemplate`<li style="font-size:var(--fs-body)" data-astro-cid-ixftewvo>${c}</li>`)} </ul> <p style="font-size:var(--fs-body)" data-astro-cid-ixftewvo>Это не полный перечень: остальные противопоказания врач называет на консультации после осмотра. Имеются противопоказания. Необходима консультация специалиста.</p> </div> <div class="cs-med__card cs-med__card--alt" data-astro-cid-ixftewvo> <h2 data-astro-cid-ixftewvo>Полезно почитать</h2> <p class="in-cross__text" data-astro-cid-ixftewvo>Ответы главного врача и другие направления клиники.</p> <p class="in-cross__links" data-astro-cid-ixftewvo> <a href="/blog-ems1" data-astro-cid-ixftewvo>Можно ли Emsella при эндометриозе и аденомиозе →</a> <a href="/blog" data-astro-cid-ixftewvo>Блог клиники →</a> <a href="/intim-piling" data-astro-cid-ixftewvo>Интимный пилинг →</a> <a href="/cosmetology" data-astro-cid-ixftewvo>Аппаратная косметология →</a> <a href="/sale" data-astro-cid-ixftewvo>Акции →</a> </p> </div> </section> ${renderComponent($$result, "Directions", $$Directions, {
		"current": "/emsella",
		"data-astro-cid-ixftewvo": true
	})} <section class="cs-cta" data-astro-cid-ixftewvo> <div class="container cs-cta__inner" data-astro-cid-ixftewvo> <div data-astro-cid-ixftewvo> <h2 class="cs-cta__title" data-astro-cid-ixftewvo>Хотите узнать, подойдёт ли вам Emsella?</h2> <p class="cs-cta__sub" data-astro-cid-ixftewvo>Приходите на консультацию: врач расспросит о жалобах и составит план процедур.</p> <p class="cs-cta__warn" data-astro-cid-ixftewvo>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-ixftewvo>Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-ixftewvo": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-ixftewvo": true })} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/emsella.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/emsella.astro";
var $$url = "/emsella.html";
// \0virtual:astro:page:src/pages/emsella@_@astro
var page = () => emsella_exports;
export { page };
