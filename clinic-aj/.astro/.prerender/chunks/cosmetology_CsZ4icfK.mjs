import { E as __exportAll, S as site, T as createComponent, a as $$Base, r as $$Header, t as $$Footer, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Directions } from "./Directions_aTyBd7D0.mjs";
import { t as $$Faq } from "./Faq_C0z95gw1.mjs";
// source/src/pages/cosmetology.astro
var cosmetology_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Cosmetology,
	file: () => $$file,
	url: () => $$url
});
var $$Cosmetology = createComponent(($$result, $$props, $$slots) => {
	const benefits = [
		{
			title: "Подбор под вашу задачу",
			text: "Сначала консультация и анамнез, потом процедуры — а не наоборот."
		},
		{
			title: "Оригинальные аппараты",
			text: "Asclepion, LPG Systems, InMode, Classys, Asterasys, Energist — ведущие производители."
		},
		{
			title: "Врачи с медицинским образованием",
			text: "Специалисты постоянно проходят обучение и следят за новинками."
		},
		{
			title: "Три адреса в Мурманске",
			text: "Принимаем ежедневно с 9:00 до 21:00, без выходных."
		}
	];
	const goals = [
		{
			title: "Подтянуть кожу и овал лица",
			items: [
				["volnewmer", "Volnewmer"],
				["liftera", "Liftera"],
				["morpheus", "Morpheus 8"],
				["micro", "Микротоки"]
			]
		},
		{
			title: "Омолодить кожу и улучшить её качество",
			items: [
				["neogen", "NeoGen"],
				["lumecca", "Lumecca"],
				["mediostar", "MeDioStar"],
				["hydrafacial", "HydraFacial"]
			]
		},
		{
			title: "Пигментация и сосудистые проявления",
			items: [
				["lumecca", "Lumecca"],
				["mediostar", "MeDioStar"],
				["acne", "Консультация"]
			]
		},
		{
			title: "Акне и проблемная кожа",
			items: [
				["heleo", "Heleo4"],
				["/rubcy-posle-akne", "Рубцы постакне"],
				["acne", "Консультация"]
			]
		},
		{
			title: "Целлюлит, отёки и тонус тела",
			items: [["lpg", "LPG-массаж"], ["morpheus", "Morpheus 8"]]
		},
		{
			title: "Не знаю, что мне подойдёт",
			items: [["acne", "Записаться на консультацию"]]
		}
	];
	const devices = [
		{
			id: "volnewmer",
			href: "/volnewmer",
			title: "RF-лифтинг Volnewmer",
			forWhat: "Подтяжка и уплотнение кожи лица и шеи без операции.",
			text: "Монополярная радиочастотная энергия прогревает глубокие слои кожи и запускает выработку коллагена. Аппарат Classys (Корея), насадка с водяным охлаждением, восстановление минимальное.",
			rzn: "№ РЗН 2024/23175 от 24 июля 2024 года"
		},
		{
			id: "liftera",
			href: "/smas",
			title: "SMAS-лифтинг Liftera",
			forWhat: "Подтяжка овала лица и шеи.",
			text: "Фокусированный ультразвук (HIFU) воздействует на глубокие слои кожи без разрезов. Аппарат Asterasys (Корея). Эффект нарастает постепенно, в течение нескольких месяцев; во время процедуры возможен лёгкий дискомфорт.",
			rzn: "№ РЗН 2022/18925 от 23 июля 2025 года"
		},
		{
			id: "morpheus",
			href: "/rf",
			title: "Игольчатый RF-лифтинг Morpheus 8",
			forWhat: "Тонус и упругость кожи лица и тела, морщины, рубцы и постакне.",
			text: "Аппарат InMode: радиочастотные микроиглы стимулируют коллаген и эластин. Процедура минимально инвазивная — проводится с местной анестезией, в первые дни возможны покраснение и отёчность. Для тела есть насадка с иглами до 7 мм.",
			rzn: "№ РЗН 2022/17192 от 17 мая 2022 года"
		},
		{
			id: "neogen",
			href: "/neogen",
			title: "Плазменное омоложение NeoGen",
			forWhat: "Подтяжка, разглаживание морщин, улучшение рельефа кожи.",
			text: "Аппарат Energist (Великобритания) создаёт азотную плазму — контролируемый нагрев тканей запускает регенерацию. Срок восстановления зависит от выбранного режима, врач расскажет об этом на консультации.",
			rzn: "№ РЗН 2018/7502 от 22 августа 2018 года"
		},
		{
			id: "lumecca",
			href: "/lumecca",
			title: "Фотоомоложение IPL InMode Lumecca",
			forWhat: "Пигментные пятна, сосудистые звёздочки, покраснения, тон и текстура кожи.",
			text: "Интенсивный импульсный свет. Обычно нужно несколько процедур; после — важна защита от солнца. Для комфорта возможна местная анестезия.",
			rzn: "№ РЗН 2016/3953 от 15 апреля 2016 года"
		},
		{
			id: "mediostar",
			href: "/mediostar",
			title: "Лазер MeDioStar Monolith",
			forWhat: "Эпиляция, осветление и омоложение кожи.",
			text: "Диодный двухволновой и александритовый лазеры в одном аппарате Asclepion (Германия) с контактным охлаждением кожи. Подбор параметров и количество процедур определяет врач на консультации.",
			rzn: "№ РЗН 2023/21739 от 19 декабря 2023 года"
		},
		{
			id: "ixtron",
			href: "/lazer_aleksandrit",
			title: "Александритовый лазер IXTRON-SPRINT",
			forWhat: "Лазерная эпиляция любых зон.",
			text: "Александритовый лазер с контактным охлаждением сапфировым кристаллом, параметры подбирают по фототипу кожи. Работает в филиале на Карла Либкнехта.",
			rzn: "ЕАЭС № МИ-RUBYKZ-000035 от 20 февраля 2023 года"
		},
		{
			id: "heleo",
			href: "/heleo4",
			title: "LED-терапия Heleo4",
			forWhat: "Акне, состояние и тон кожи.",
			text: "Аппарат Heleo Pro LED российского производства: лечение светом разных цветов спектра. Процедура не требует восстановления и подходит как самостоятельно, так и в комплексе с другими методами.",
			rzn: "№ РЗН 2022/18560 от 14 октября 2022 года"
		},
		{
			id: "lpg",
			href: "/lpg",
			title: "LPG-массаж Cellu M6 Alliance",
			forWhat: "Целлюлит, отёки, тонус кожи.",
			text: "Аппаратный массаж компании LPG Systems (Франция): вакуумные насадки улучшают кровообращение и тонус кожи, помогают уменьшить отёчность. Заметный результат обычно появляется после нескольких процедур.",
			rzn: "№ РЗН 2018/7929 от 9 апреля 2019 года"
		},
		{
			id: "micro",
			href: "/micro",
			title: "Микротоки Bio-Ultimate Platinum",
			forWhat: "Тонус мышц лица и шеи, отёчность, цвет лица.",
			text: "Аппарат Micro Current Technology (США): слабые токи стимулируют мышцы и кровообращение. Процедура комфортная и не требует длительного восстановления.",
			rzn: "№ РЗН 2016/3648 от 9 февраля 2016 года"
		},
		{
			id: "hydrafacial",
			href: "/clean",
			title: "HydraFacial Allegro",
			forWhat: "Очищение, увлажнение и свежесть кожи лица и тела.",
			text: "Аппарат Edge Systems (США): вакуумное очищение пор, мягкое отшелушивание и насыщение кожи увлажняющими сыворотками. Есть насадка для светотерапии. Обычно не требует длительного восстановления, насадки и сыворотки врач подбирает под состояние кожи.",
			rzn: "№ РЗН 2016/3600 от 28 января 2016 года"
		},
		{
			id: "profacial",
			href: "/clean",
			title: "Аппаратный уход PRO FACIAL",
			forWhat: "Очищение, увлажнение и тонус кожи лица.",
			text: "Четыре этапа ухода за один визит: аквапилинг, ионофорез, ультразвук и RF-лифтинг. Этапы и средства косметолог подбирает под состояние кожи.",
			rzn: "№ РЗН 2020/12201 от 7 октября 2020 года"
		},
		{
			id: "btl",
			href: "",
			title: "Магнитотерапия BTL-6000 Super Inductive",
			forWhat: "Воздействие на мышцы и ткани магнитным полем высокой интенсивности.",
			text: "Аппарат BTL Industries (Великобритания), производство в Болгарии. Показания и количество процедур определяет врач на консультации.",
			rzn: "№ РЗН 2019/8608 от 16 июля 2019 года"
		}
	];
	const slides = [
		{
			id: "lpg",
			name: "LPG-массаж Cellu M6 Alliance",
			text: "Аппаратный массаж лица и тела: кровообращение, тонус кожи, отёки, целлюлит.",
			key: "deviceLpg",
			w: 582,
			h: 760
		},
		{
			id: "volnewmer",
			name: "RF-лифтинг Volnewmer",
			text: "Подтяжка и уплотнение кожи лица и шеи без операции.",
			key: "deviceVolnewmer",
			w: 222,
			h: 760
		},
		{
			id: "liftera",
			name: "SMAS-лифтинг Liftera",
			text: "Ультразвуковая подтяжка овала лица и шеи.",
			key: "deviceLiftera",
			w: 380,
			h: 760
		},
		{
			id: "heleo",
			name: "LED-терапия Heleo4",
			text: "Свет разных цветов для кожи: акне и общее состояние.",
			key: "deviceHeleo",
			w: 555,
			h: 760
		},
		{
			id: "morpheus",
			name: "Morpheus 8",
			text: "Игольчатый RF-лифтинг: тонус и упругость кожи лица и тела.",
			key: "deviceMorpheus",
			w: 426,
			h: 760
		},
		{
			id: "lumecca",
			name: "InMode Lumecca",
			text: "Фотоомоложение: пигментация, покраснения, тон кожи.",
			key: "deviceLumecca",
			w: 429,
			h: 760
		},
		{
			id: "mediostar",
			name: "MeDioStar Monolith",
			text: "Диодный и александритовый лазеры: эпиляция и омоложение кожи.",
			key: "deviceMediostar",
			w: 430,
			h: 760
		},
		{
			id: "ixtron",
			name: "IXTRON-SPRINT",
			text: "Александритовый лазер для эпиляции.",
			key: "deviceIxtron",
			w: 343,
			h: 760
		},
		{
			id: "neogen",
			name: "NeoGen",
			text: "Плазменное омоложение: рельеф и упругость кожи.",
			key: "deviceNeogen",
			w: 334,
			h: 760
		},
		{
			id: "micro",
			name: "Bio-Ultimate Platinum",
			text: "Микротоки: тонус мышц лица, отёчность.",
			key: "deviceMicro",
			w: 700,
			h: 391
		},
		{
			id: "hydrafacial",
			name: "HydraFacial Allegro",
			text: "Очищение, увлажнение и свежесть кожи лица и тела.",
			key: "deviceHydrafacial",
			w: 640,
			h: 597
		},
		{
			id: "profacial",
			name: "PRO FACIAL",
			text: "Аппаратный уход: аквапилинг, ионофорез, ультразвук, RF-лифтинг.",
			key: "deviceProfacial",
			w: 800,
			h: 777
		},
		{
			id: "btl",
			name: "Магнитотерапия BTL-6000",
			text: "Воздействие на мышцы и ткани магнитным полем высокой интенсивности.",
			key: "deviceBtl",
			w: 800,
			h: 613
		}
	].map((x) => ({
		...x,
		href: ""
	}));
	slides.forEach((x) => {
		x.href = devices.find((d) => d.id === x.id).href;
	});
	const slideCta = (x) => x.href ? {
		href: x.href,
		label: "Подробнее о процедуре →",
		blank: false
	} : {
		href: "#contact",
		label: "Записаться на консультацию →",
		blank: false
	};
	const faq = [
		{
			q: "Что такое аппаратная косметология?",
			a: "Это процедуры для кожи лица и тела, которые проводят на медицинских аппаратах: радиочастотный (RF) и ультразвуковой лифтинг, лазеры, фотоомоложение IPL, плазма, LED-терапия, микротоки, LPG-массаж и аппаратные чистки. В клинике A&J в Мурманске аппарат и параметры подбирает специалист после консультации."
		},
		{
			q: "Какой аппарат выбрать для подтяжки лица: Volnewmer, Morpheus 8 или Liftera?",
			a: "Аппараты работают по-разному: Volnewmer прогревает кожу монополярной радиочастотой через поверхность кожи, Morpheus 8 сочетает микроиглы и радиочастоту, Liftera воздействует на глубокие слои фокусированным ультразвуком (SMAS-лифтинг). Что подойдёт именно вам, решает врач после осмотра.",
			links: [
				{
					href: "/volnewmer",
					label: "Volnewmer"
				},
				{
					href: "/rf",
					label: "Morpheus 8"
				},
				{
					href: "/smas",
					label: "Liftera"
				},
				{
					href: "/lifting",
					label: "Подтяжка лица без хирургии"
				}
			]
		},
		{
			q: "Что помогает при пигментации и сосудистых звёздочках?",
			a: "Для работы с пигментацией и сосудистыми проявлениями в клинике есть IPL-фотоомоложение Lumecca и лазер MeDioStar. Подходит ли процедура, врач определяет на консультации.",
			links: [{
				href: "/lumecca",
				label: "Lumecca"
			}, {
				href: "/mediostar",
				label: "MeDioStar"
			}]
		},
		{
			q: "Можно ли делать лазер и фотоомоложение летом?",
			a: "Перед процедурами со светом и лазером нельзя загорать и пользоваться автозагаром, после них важна защита от солнца. Как подготовиться к процедуре и что делать после неё, написано в памятках пациентам.",
			links: [{
				href: "/instructions",
				label: "Памятки пациентам"
			}, {
				href: "/blog-lazer",
				label: "Почему нельзя автозагар перед лазером"
			}]
		},
		{
			q: "Можно ли сочетать аппаратные и инъекционные процедуры?",
			a: "Процедуры часто сочетают, но порядок и интервалы между ними врач определяет индивидуально.",
			links: [{
				href: "/injections",
				label: "Инъекционная косметология"
			}]
		},
		{
			q: "В каком филиале проходят аппаратные процедуры?",
			a: "Клиника A&J принимает по трём адресам в Мурманске: улица Карла Либкнехта, 28, улица Воровского, 5/23, и Кольский проспект, 97/3. Не все аппараты есть в каждом филиале (например, NeoGen — на Карла Либкнехта), поэтому при записи по номеру 78-70-30 или онлайн администратор подскажет нужный адрес."
		}
	];
	const steps = [
		{
			title: "Консультация",
			text: "Врач соберёт анамнез, выслушает пожелания и оценит состояние кожи."
		},
		{
			title: "Индивидуальный план",
			text: "Подберём аппарат или сочетание процедур и домашний уход под вашу задачу."
		},
		{
			title: "Процедуры",
			text: "Проводим курс и следим за результатом. Если аппарат вам не подходит, скажем об этом сразу."
		}
	];
	const principles = [
		"Подчёркиваем вашу естественную красоту",
		"Специалисты постоянно учатся",
		"Следим за новинками в аппаратной косметологии",
		"Подбираем процедуры индивидуально"
	];
	const photos = [
		{
			key: "cosm1",
			alt: "Врач с насадкой аппарата во время процедуры"
		},
		{
			key: "cosm3",
			alt: "Аппарат Heleo4 в кабинете клиники A&J"
		},
		{
			key: "vol2",
			alt: "Насадка аппарата на линии подбородка"
		},
		{
			key: "vol4",
			alt: "Аппарат в кабинете клиники A&J"
		}
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Аппаратная косметология в Мурманске: RF, SMAS, лазер, LPG — клиника A&J",
		"description": "Аппаратная косметология в Мурманске: Volnewmer, Morpheus 8, Liftera, Lumecca, NeoGen, MeDioStar, Heleo4, LPG. Аппарат подберёт врач. Запись: 78-70-30",
		"data-astro-cid-74srqtar": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero" data-astro-cid-74srqtar> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-74srqtar": true })} <div class="container cs-hero__top" data-astro-cid-74srqtar> <nav class="cs-crumbs" aria-label="Хлебные крошки" data-astro-cid-74srqtar> <a href="/" data-astro-cid-74srqtar>Главная</a><span aria-hidden="true" data-astro-cid-74srqtar>/</span><span aria-current="page" data-astro-cid-74srqtar>Аппаратная косметология</span> </nav> <p class="cs-eyebrow" data-astro-cid-74srqtar>Лицо и тело</p> <h1 class="cs-hero__title" data-astro-cid-74srqtar>Аппаратная косметология <span data-astro-cid-74srqtar>современные аппараты под вашу задачу</span></h1> <p class="cs-hero__lead" data-astro-cid-74srqtar>Подтяжка, омоложение, работа с пигментацией, акне и целлюлитом. Врач подберёт процедуру на консультации, чтобы подчеркнуть вашу естественную красоту.</p> </div> <div class="cs-show" id="cs-show" data-astro-cid-74srqtar> <img class="cs-show__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" aria-hidden="true" data-astro-cid-74srqtar> <button type="button" class="cs-show__arr cs-show__arr--l" id="cs-prev" aria-label="Предыдущий аппарат" hidden data-astro-cid-74srqtar>&#8592;</button> <button type="button" class="cs-show__arr cs-show__arr--r" id="cs-next" aria-label="Следующий аппарат" hidden data-astro-cid-74srqtar>&#8594;</button> <div class="cs-show__track" id="cs-track" role="region" aria-roledescription="карусель" aria-label="Аппараты клиники" tabindex="0" data-astro-cid-74srqtar> ${slides.map((x, i) => renderTemplate`<a class="cs-show__slide"${addAttribute(slideCta(x).href, "href")}${addAttribute(slideCta(x).blank ? "_blank" : void 0, "target")}${addAttribute(slideCta(x).blank ? "noopener" : void 0, "rel")}${addAttribute(i, "data-i")}${addAttribute(x.name, "data-name")}${addAttribute(x.text, "data-text")}${addAttribute(slideCta(x).label, "data-label")}${addAttribute(slideCta(x).blank ? "1" : void 0, "data-blank")}${addAttribute(x.name, "aria-label")} data-astro-cid-74srqtar> <img${addAttribute(img(x.key), "src")}${addAttribute(x.name, "alt")}${addAttribute(x.w, "width")}${addAttribute(x.h, "height")}${addAttribute(i < 3 ? "eager" : "lazy", "loading")} data-astro-cid-74srqtar> </a>`)} </div> </div> <div class="container cs-hero__bottom" data-astro-cid-74srqtar> <div class="cs-cap" aria-live="polite" data-astro-cid-74srqtar> <p class="cs-cap__name" id="cs-name" data-astro-cid-74srqtar>${slides[1].name}</p> <p class="cs-cap__text" id="cs-text" data-astro-cid-74srqtar>${slides[1].text}</p> <a class="cs-card__link" id="cs-link"${addAttribute(slides[1].href, "href")} data-astro-cid-74srqtar>Подробнее о процедуре →</a> </div> <div class="cs-dots" id="cs-dots" data-astro-cid-74srqtar> ${slides.map((x, i) => renderTemplate`<button type="button"${addAttribute(x.name, "aria-label")}${addAttribute(i === 1 ? "true" : "false", "aria-current")}${addAttribute(i, "data-i")} data-astro-cid-74srqtar></button>`)} </div> <div class="cs-actions" data-astro-cid-74srqtar> <a class="cs-btn" href="#contact" data-astro-cid-74srqtar>Записаться на консультацию</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")} data-astro-cid-74srqtar> <span class="cs-phone__label" data-astro-cid-74srqtar>или позвоните</span> <span class="cs-phone__num" data-astro-cid-74srqtar>${site.phone.display}</span> </a> </div> </div> <div class="cs-benefits" data-astro-cid-74srqtar> <ul class="container cs-benefits__list" data-astro-cid-74srqtar> ${benefits.map((b) => renderTemplate`<li data-astro-cid-74srqtar> <img${addAttribute(img("star"), "src")} alt="" width="15" height="15" data-astro-cid-74srqtar> <div data-astro-cid-74srqtar><strong data-astro-cid-74srqtar>${b.title}</strong><span data-astro-cid-74srqtar>${b.text}</span></div> </li>`)} </ul> </div> </section> <main data-astro-cid-74srqtar> <!-- Что вы хотите изменить --><section class="container cs-nav" data-astro-cid-74srqtar> <p class="cs-eyebrow" data-astro-cid-74srqtar>Подбор по задаче</p> <h2 class="cs-title" data-astro-cid-74srqtar>Что вы хотите изменить?</h2> <ul class="cs-nav__list" data-astro-cid-74srqtar> ${goals.map((g) => renderTemplate`<li class="cs-nav__item" data-astro-cid-74srqtar> <h3 data-astro-cid-74srqtar>${g.title}</h3> <ul data-astro-cid-74srqtar>${g.items.map(([id, name]) => renderTemplate`<li data-astro-cid-74srqtar><a${addAttribute(id.startsWith("/") ? id : `#${id}`, "href")} data-astro-cid-74srqtar>${name}</a></li>`)}</ul> </li>`)} </ul> </section> <!-- Каталог аппаратов --> <section class="cs-devices" data-astro-cid-74srqtar> <div class="container" data-astro-cid-74srqtar> <h2 class="section-title" data-astro-cid-74srqtar>Наши аппараты и процедуры</h2> <p class="cs-devices__lead" data-astro-cid-74srqtar>В клинике A&amp;J работают на сертифицированных аппаратах ведущих производителей. Какой подойдёт именно вам — решит врач на консультации.</p> <ul class="cs-devices__grid" data-astro-cid-74srqtar> ${devices.map((d) => renderTemplate`<li class="cs-card"${addAttribute(d.id, "id")} data-astro-cid-74srqtar> <h3 data-astro-cid-74srqtar>${d.title}</h3> <p data-astro-cid-74srqtar>${d.forWhat} ${d.text}</p> ${d.rzn && renderTemplate`<p class="cs-card__reg" data-astro-cid-74srqtar>Регистрационное удостоверение Росздравнадзора ${d.rzn}</p>`} ${d.href ? renderTemplate`<a class="cs-card__link"${addAttribute(d.href, "href")} data-astro-cid-74srqtar>Подробнее о процедуре →</a>` : renderTemplate`<a class="cs-card__link" href="#contact" data-astro-cid-74srqtar>Записаться на консультацию →</a>`} </li>`)} <li class="cs-card cs-card--soft" id="acne" data-astro-cid-74srqtar> <h3 data-astro-cid-74srqtar>Аппаратное лечение акне и сосудистых проявлений</h3> <p data-astro-cid-74srqtar>Здесь нет одного «лучшего» метода: у каждого свои преимущества, и подходит он не всем. Врач соберёт анамнез, подберёт процедуры и индивидуальный уход за кожей. Если после акне остались рубцы, посмотрите, <a href="/rubcy-posle-akne" data-astro-cid-74srqtar>как мы работаем с рубцами постакне</a>.</p> <a class="cs-card__link" href="#contact" data-astro-cid-74srqtar>Записаться на консультацию →</a> </li> </ul> <p class="cs-all" data-astro-cid-74srqtar>Все процедуры клиники — <a href="/" data-astro-cid-74srqtar>на главной странице</a></p> </div> </section> <!-- Принципы (винная полоса) --> <section class="cs-results" data-astro-cid-74srqtar> <div class="container cs-results__inner" data-astro-cid-74srqtar> <div data-astro-cid-74srqtar> <h2 class="cs-results__title" data-astro-cid-74srqtar>Наша задача — подчеркнуть вашу естественную красоту и сохранить молодость</h2> </div> <ul class="cs-results__list" data-astro-cid-74srqtar> ${principles.map((r) => renderTemplate`<li data-astro-cid-74srqtar>${r}</li>`)} </ul> </div> </section> <!-- Как проходит --> <section class="container cs-steps" data-astro-cid-74srqtar> <h2 class="section-title" data-astro-cid-74srqtar>Как мы работаем</h2> <ol class="cs-steps__list" data-astro-cid-74srqtar> ${steps.map((s, i) => renderTemplate`<li data-astro-cid-74srqtar> <span class="cs-steps__num" data-astro-cid-74srqtar>${i + 1}</span> <h3 data-astro-cid-74srqtar>${s.title}</h3> <p data-astro-cid-74srqtar>${s.text}</p> </li>`)} </ol> </section> <!-- Фото --> <section class="cs-photos" aria-label="Фото из клиники" data-astro-cid-74srqtar> <ul class="container cs-photos__list" data-astro-cid-74srqtar> ${photos.map((p) => renderTemplate`<li data-astro-cid-74srqtar><img${addAttribute(img(p.key), "src")}${addAttribute(p.alt, "alt")} width="600" height="800" loading="lazy" data-astro-cid-74srqtar></li>`)} </ul> </section> ${renderComponent($$result, "Faq", $$Faq, {
		"items": faq,
		"data-astro-cid-74srqtar": true
	})} ${renderComponent($$result, "Directions", $$Directions, {
		"current": "/cosmetology",
		"data-astro-cid-74srqtar": true
	})} <!-- Запись --> <section class="cs-cta" data-astro-cid-74srqtar> <div class="container cs-cta__inner" data-astro-cid-74srqtar> <div data-astro-cid-74srqtar> <h2 class="cs-cta__title" data-astro-cid-74srqtar>Не знаете, что подойдёт вашей коже?</h2> <p class="cs-cta__sub" data-astro-cid-74srqtar>Приходите на консультацию: соберём анамнез, выслушаем пожелания и подберём процедуры.</p> <p class="cs-cta__warn" data-astro-cid-74srqtar>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-74srqtar>Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-74srqtar": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-74srqtar": true })} <script src="/cosmetology-carousel.js?v=2" defer><\/script> ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/cosmetology.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/cosmetology.astro";
var $$url = "/cosmetology.html";
// \0virtual:astro:page:src/pages/cosmetology@_@astro
var page = () => cosmetology_exports;
export { page };
