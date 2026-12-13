import { C as renderScript, S as site, T as createComponent, _ as getLang, n as $$Socials, r as $$Header, w as createAstro, y as img } from "./Footer_DcLxRKSq.mjs";
import { C as unescapeHTML, a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
// source/src/components/Hero.astro
createAstro("https://clinic-aj.ru");
var $$Hero = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Hero;
	const en = getLang(Astro.url) === "en";
	const benefitsRu = [
		"> 30 видов услуг",
		"Ведущие специалисты в&nbsp;области косметологии",
		"Современное проф. оборудование",
		"Индивидуальный подход для&nbsp;каждого пациента"
	];
	const linksRu = [
		{
			label: "Контакты",
			href: "#contact"
		},
		{
			label: "Наши врачи",
			href: "/vrachi"
		},
		{
			label: "Блог",
			href: "/blog"
		}
	];
	const benefits = en ? [
		"30+ types of services",
		"Leading specialists in&nbsp;cosmetology",
		"Modern professional equipment",
		"An individual approach to&nbsp;every patient"
	] : benefitsRu;
	const links = en ? [
		{
			label: "Contacts",
			href: "#contact"
		},
		{
			label: "Our doctors",
			href: "/vrachi"
		},
		{
			label: "Blog",
			href: "/blog"
		}
	] : linksRu;
	const t = en ? {
		eyebrow: "Medicine &amp;&nbsp;cosmetology · Murmansk",
		title: "Aesthetic cosmetology clinic",
		city: "in&nbsp;Murmansk",
		lead: "A licensed medical clinic. Highly qualified specialists and&nbsp;certified equipment.",
		book: "Book online",
		or: "or call us",
		doctorsAlt: "A&J clinic specialists",
		blogNote: "Our blog (in Russian) answers your most popular questions"
	} : {
		eyebrow: "Медицина и&nbsp;косметология · Мурманск",
		title: "Клиника эстетической косметологии",
		city: "в&nbsp;Мурманске",
		lead: "Клиника с медицинской лицензией. Высококвалифицированные специалисты и&nbsp;сертифицированное оборудование.",
		book: "Записаться онлайн",
		or: "или позвоните",
		doctorsAlt: "Специалисты клиники A&J",
		blogNote: "В блоге отвечаем на&nbsp;ваши популярные вопросы"
	};
	return renderTemplate`${maybeRenderHead($$result)}<section class="hero" data-astro-cid-ge2uvauf> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-ge2uvauf": true })} <div class="hero__top container" data-astro-cid-ge2uvauf> <div class="hero__text" data-astro-cid-ge2uvauf> <p class="hero__eyebrow" data-astro-cid-ge2uvauf>${unescapeHTML(t.eyebrow)}</p> <h1 class="hero__title" data-astro-cid-ge2uvauf>${t.title} <span class="hero__city" data-astro-cid-ge2uvauf>${unescapeHTML(t.city)}</span></h1> <p class="hero__lead" data-astro-cid-ge2uvauf>${unescapeHTML(t.lead)}</p> <div class="hero__actions" data-astro-cid-ge2uvauf> <a class="hero__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-ge2uvauf>${t.book}</a> <a class="hero__phone"${addAttribute(site.phone.href, "href")} data-astro-cid-ge2uvauf> <span class="hero__phone-label" data-astro-cid-ge2uvauf>${t.or}</span> <span class="hero__phone-num" data-astro-cid-ge2uvauf>${site.phone.display}</span> </a> </div> <ul class="hero__benefits" data-astro-cid-ge2uvauf> ${benefits.map((b) => renderTemplate`<li data-astro-cid-ge2uvauf><img${addAttribute(img("star"), "src")} alt="" width="15" height="15" data-astro-cid-ge2uvauf><span data-astro-cid-ge2uvauf>${unescapeHTML(b)}</span></li>`)} </ul> </div> <div class="hero__visual" data-astro-cid-ge2uvauf> <img class="hero__letters"${addAttribute(img("heroLetters"), "src")} alt="" aria-hidden="true" width="1200" height="608" data-astro-cid-ge2uvauf> <img class="hero__doctors"${addAttribute(img("heroDoctors"), "src")}${addAttribute(t.doctorsAlt, "alt")} width="600" height="838" fetchpriority="high" data-astro-cid-ge2uvauf> </div> </div> <div class="hero__band" data-astro-cid-ge2uvauf> <div class="container hero__band-inner" data-astro-cid-ge2uvauf> <div class="hero__links" data-astro-cid-ge2uvauf> ${links.map((l) => renderTemplate`<a class="arrow-link"${addAttribute(l.href, "href")} data-astro-cid-ge2uvauf> <span class="arrow-link__text" data-astro-cid-ge2uvauf>${l.label}</span> <img class="arrow-link__arrow"${addAttribute(img("arrow"), "src")} alt="" width="50" height="6" data-astro-cid-ge2uvauf> </a>`)} <p class="hero__blog-note" data-astro-cid-ge2uvauf>${unescapeHTML(t.blogNote)}</p> </div> ${renderComponent($$result, "Socials", $$Socials, {
		"class": "hero__socials",
		"size": 36,
		"gap": 24,
		"data-astro-cid-ge2uvauf": true
	})} </div> </div> </section>`;
}, "/home/user/project/clinic-aj/source/src/components/Hero.astro", void 0);
// source/src/components/Promo.astro
createAstro("https://clinic-aj.ru");
var $$Promo = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Promo;
	const t = getLang(Astro.url) === "en" ? {
		eyebrow: "First in Murmansk",
		lead: "A new-generation device for non-surgical facial lifting and improving skin quality.",
		more: "About the procedure (in Russian)",
		deviceAlt: "Volnewmer RF lifting device",
		bandTitle: "Lab tests right at the clinic",
		bandSub: "Body check-up before a course of procedures · Helix laboratory · 28 Karla Libknekhta St · Tuesday, Thursday, Saturday from 9:00 to 11:00",
		bandBtn: "Book a check-up",
		warn: "Contraindications apply. Specialist consultation required."
	} : {
		eyebrow: "Впервые в Мурманске",
		lead: "Аппарат нового поколения для безоперационной подтяжки лица и улучшения качества кожи.",
		more: "Узнать о процедуре",
		deviceAlt: "Аппарат Volnewmer для RF-лифтинга",
		bandTitle: "Анализы прямо в клинике",
		bandSub: "Чек-ап организма перед курсом процедур · лаборатория «Хеликс» · Карла Либкнехта, 28 · вторник, четверг, суббота с 09:00 до 11:00",
		bandBtn: "Записаться на чек-ап",
		warn: "Имеются противопоказания. Необходима консультация специалиста."
	};
	return renderTemplate`${maybeRenderHead($$result)}<section class="promo" data-astro-cid-pmzrowo5> <div class="promo__top" data-astro-cid-pmzrowo5> <div class="container promo__top-inner" data-astro-cid-pmzrowo5> <div class="promo__text" data-astro-cid-pmzrowo5> <p class="promo__eyebrow" data-astro-cid-pmzrowo5>${t.eyebrow}</p> <h2 class="promo__title" data-astro-cid-pmzrowo5>Volnewmer</h2> <p class="promo__lead" data-astro-cid-pmzrowo5>${t.lead}</p> <a class="promo__btn" href="/volnewmer" data-astro-cid-pmzrowo5>${t.more}</a> <!-- 38-ФЗ, ст. 24 (19.11): та же строка, что в полосе записи на страницах услуг --> <p class="promo__warn" data-astro-cid-pmzrowo5>${t.warn}</p> </div> <div class="promo__visual" data-astro-cid-pmzrowo5> <img class="promo__woman"${addAttribute(img("promoWoman"), "src")} alt="" aria-hidden="true" width="700" height="700" loading="lazy" data-astro-cid-pmzrowo5> <img class="promo__device"${addAttribute(img("promoDevice"), "src")}${addAttribute(t.deviceAlt, "alt")} width="800" height="800" loading="lazy" data-astro-cid-pmzrowo5> </div> </div> </div> <div class="promo__band" data-astro-cid-pmzrowo5> <div class="container promo__band-inner" data-astro-cid-pmzrowo5> <div class="promo__band-text" data-astro-cid-pmzrowo5> <h3 class="promo__band-title" data-astro-cid-pmzrowo5>${t.bandTitle}</h3> <p class="promo__band-sub" data-astro-cid-pmzrowo5>${t.bandSub}</p> </div> <a class="promo__band-btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-pmzrowo5>${t.bandBtn}</a> </div> </div> </section>`;
}, "/home/user/project/clinic-aj/source/src/components/Promo.astro", void 0);
// source/src/data/services.ts
var services = [
	{
		title: "Прием анализов крови",
		body: `
<p>Теперь сдать анализы можно прямо в клинике на <u>Карла Либкнехта, 28.</u><br>
Забор проводим у нас, материалы отправляем в лабораторию Хеликс.</p>
<p>График:<br>- вторник<br>- четверг<br>- суббота<br>с 9:00 до 11:00</p>
<p>При выпадении волос, высыпаниях, тусклой коже, дефицитах, отёчности, слабости и других жалобах важно смотреть глубже. Если причина внутри организма, только процедурами вопрос не решить.<br>
Поэтому для пациентов, которые хотят подойти к работе системно, мы рекомендуем <u>первичный чек-ап организма.</u></p>
<p>Что в него входит и зачем:</p>
<ul>
  <li>ОАК с лейкоцитарной формулой - показывает общее состояние организма, воспаление, признаки анемии</li>
  <li>ОАМ - помогает оценить работу почек и мочевыводящей системы</li>
  <li>Копрограмма - показывает, как работает пищеварение и насколько хорошо усваиваются питательные вещества</li>
  <li>ТТГ, Т3 свободный, Т4 свободный, антитела к ТПО и ТГ - оценка работы щитовидной железы</li>
  <li>АЛТ, АСТ, билирубин - показатели работы печени</li>
  <li>Липидный профиль - помогает оценить жировой обмен и сердечно-сосудистые риски</li>
  <li>Ферритин, трансферрин - показывают запасы и транспорт железа</li>
  <li>Витамин D3 - важен для иммунитета, энергии, костной ткани и общего самочувствия</li>
  <li>Глюкоза, инсулин, гликированный гемоглобин - оценка углеводного обмена и рисков инсулинорезистентности</li>
  <li>С-реактивный белок, гомоцистеин - маркеры системного воспаления и сосудистых рисков</li>
</ul>
<p>Если Вы планируете не разовую процедуру, а комплексную и длительную работу с кожей, волосами и общим состоянием, такой чек-ап помогает понять, с чего начать.</p>`
	},
	{
		title: "Аппаратная косметология",
		body: `
<p>Современные аппараты для омоложения, подтяжки и ухода за кожей лица и тела. Врач-косметолог подберёт аппарат и программу под вашу задачу.</p>
<p>В категорию услуг входит:</p>
<ul>
  <li><a href="/volnewmer">RF-лифтинг Volnewmer</a></li>
  <li><a href="/heleo4">LED терапия на аппаратах Heleo4 и Revixan</a></li>
  <li><a href="/smas">Ультразвуковой SMAS лифтинг. Подтяжка кожи с помощью высокочастотных ультразвуковых волн</a></li>
  <li><a href="/lumecca">Фотоомоложение IPL. Устранение возрастных изменений</a></li>
  <li><a href="/rf">Игольчатый RF-лифтинг. Нехирургическая подтяжка лица, шеи, декольте</a></li>
  <li><a href="/micro">Микротоковая терапия. Омоложение и профилактика старения кожи лица, шеи, декольте</a></li>
  <li><a href="/cosmetology#acne">Аппаратное лечение акне, сосудистой патологии</a></li>
  <li><a href="/rubcy-posle-akne">Лечение рубцов после акне</a></li>
  <li><a href="/lpg">LPG массаж лица и тела</a></li>
  <li><a href="/neogen">Плазменное омоложение NeoGen</a></li>
  <li><a href="/mediostar">Лазерное омоложение MeDioStar Monolith</a></li>
  <li><a href="/lifting">Подтяжка лица без хирургии</a></li>
</ul>
<p><a href="/cosmetology">Подробнее →</a></p>`
	},
	{
		title: "Инъекционная косметология",
		body: `
<p>Процедуры для увлажнения и тонуса кожи и коррекции контуров лица на сертифицированных препаратах. Методику и препарат врач подбирает на консультации.</p>
<p>В категорию услуг входит:</p>
<ul>
  <li><a href="/biorevitalization">Биоревитализация</a></li>
  <li><a href="/mezoterapiya">Мезотерапия</a></li>
  <li><a href="/konturnaya-plastika">Контурная пластика лица</a></li>
  <li><a href="/plazma">Плазмолифтинг. PRP терапия</a></li>
  <li><a href="/lipolitiki">Инъекции липолитиков</a></li>
  <li><a href="/kollagenoterapiya">Коллагенотерапия</a></li>
  <li><a href="/kollagenostimulyatory">Коллагеностимуляторы</a></li>
  <li><a href="/nitevoy-lifting">Нитевой лифтинг</a></li>
  <li><a href="/botulino">Ботулинотерапия</a></li>
  <li><a href="/ozonoterapiya">Озонотерапия</a></li>
</ul>
<p><a href="/injections">Подробнее →</a></p>`
	},
	{
		title: "Эстетическая косметология",
		body: `
<p>Чистки, пилинги и массажи, чтобы ухаживать за кожей лица и тела регулярно. Специалист подберёт процедуры под вашу задачу.</p>
<p>В категорию услуг входит:</p>
<ul>
  <li><a href="/massage">Массажи. Классический и медицинский</a></li>
  <li><a href="/lpg">LPG-массажи лица и тела</a></li>
  <li><a href="/estetica#peel">Пилинги</a></li>
  <li><a href="/intim-piling">Интимный пилинг</a></li>
  <li><a href="/clean">Чистки лица</a></li>
  <li><a href="/micro">Микротоковая терапия</a></li>
</ul>
<p><a href="/estetica">Подробнее →</a></p>`
	},
	{
		title: "Перманентный макияж",
		body: `
<p>Перманентный макияж бровей и губ. До процедуры мастер рисует эскиз прямо на лице и подбирает пигмент, чтобы вы заранее видели форму и оттенок.</p>
<p><a href="/permanent">Подробнее →</a></p>`
	},
	{
		title: "Лечение Гипергидроза",
		body: `
<p>Повышенная потливость мешает чувствовать себя уверенно. Запишитесь на консультацию: врач расскажет, какое лечение подойдёт именно вам.</p>
<p><a href="/#contact">Записаться на консультацию →</a></p>`
	},
	{
		title: "Прокол ушей",
		body: `
<p>Прокол мочек ушей по системе Inverness для детей и взрослых. Используем стерильные одноразовые картриджи, а для маленьких гостей есть игровая зона и мультики.</p>
<p><a href="/piercing">Подробнее →</a></p>`
	},
	{
		title: "Лазерная эпиляция",
		body: `
<p>Лазерная эпиляция в трёх филиалах клиники, в каждом свой лазер. Специалист подберёт аппарат и параметры с учётом фототипа кожи и структуры волос.</p>
<p>В категорию услуг входит:</p>
<ul>
  <li><a href="/lazer_aleksandrit">Александритовый лазер IXTRON-SPRINT</a></li>
  <li><a href="/mediostar">Диодный и александритовый лазер MeDioStar Monolith</a></li>
  <li><a href="/lazer#magic">Диодный лазер Magic One 4000W</a></li>
</ul>
<p><a href="/lazer">Подробнее →</a></p>`
	},
	{
		title: "Подология",
		body: `
<p>Подолог поможет при вросшем ногте, грибке ногтей, мозолях и натоптышах. Также делаем медицинский и гигиенический педикюр.</p>
<p><a href="/pedikur">Подробнее →</a></p>`
	},
	{
		title: "Создание индивидуальных ортопедических стелек",
		body: `
<p>Стельки делаем на заказ по вашей стопе. Перед изготовлением специалист осматривает и измеряет стопу и оценивает ходьбу.</p>
<p><a href="/orto">Подробнее →</a></p>`
	},
	{
		title: "Укрепление мышц тазового дня на аппарате BTL Emsella",
		body: `
<p>Укрепление мышц тазового дна для женщин и мужчин на кресле BTL Emsella. Процедура проходит в одежде.</p>
<p><strong>Решение для женщин:</strong></p>
<ul>
  <li>Лечение недержания мочи</li>
  <li>Сексуальная дисфункция</li>
  <li>Несостоятельность мышц тазового дна</li>
  <li>Восстановление после родов</li>
</ul>
<p><strong>Решение для мужчин:</strong></p>
<ul>
  <li>Лечение недержания мочи</li>
  <li>Профилактика и лечение простатита</li>
  <li>Улучшение качества интимной жизни</li>
  <li>Тазовая боль</li>
</ul>
<p><a href="/emsella">Подробнее →</a></p>`
	}
];
var servicesEn = [
	{
		title: "Blood tests",
		body: `
<p>You can now have your tests taken right at the clinic at <u>28 Karla Libknekhta St.</u><br>
Samples are collected here and sent to the Helix laboratory.</p>
<p>Schedule:<br>- Tuesday<br>- Thursday<br>- Saturday<br>from 9:00 to 11:00</p>
<p>Hair loss, breakouts, dull skin, deficiencies, puffiness, fatigue and other complaints call for a deeper look. If the cause lies inside the body, procedures alone will not solve it.<br>
That is why, for patients who want a systematic approach, we recommend a <u>baseline body check-up.</u></p>
<p>What it includes and why:</p>
<ul>
  <li>Complete blood count with differential: general health, inflammation, signs of anaemia</li>
  <li>Urinalysis: helps assess kidney and urinary tract function</li>
  <li>Coprogram (stool analysis): shows how digestion works and how well nutrients are absorbed</li>
  <li>TSH, free T3, free T4, anti-TPO and anti-TG antibodies: thyroid function</li>
  <li>ALT, AST, bilirubin: liver function</li>
  <li>Lipid profile: fat metabolism and cardiovascular risks</li>
  <li>Ferritin, transferrin: iron stores and transport</li>
  <li>Vitamin D3: important for immunity, energy, bone tissue and overall well-being</li>
  <li>Glucose, insulin, glycated haemoglobin: carbohydrate metabolism and insulin resistance risks</li>
  <li>C-reactive protein, homocysteine: markers of systemic inflammation and vascular risks</li>
</ul>
<p>If you are planning not a one-off procedure but long-term, comprehensive care for your skin, hair and general condition, this check-up helps you understand where to start.</p>`
	},
	{
		title: "Device-based cosmetology",
		body: `
<p>Modern devices for rejuvenation, lifting and skin care for the face and body. A cosmetologist will choose the device and programme for your goal.</p>
<p>This category includes (pages in Russian):</p>
<ul>
  <li><a href="/volnewmer" hreflang="ru">Volnewmer RF lifting</a></li>
  <li><a href="/heleo4" hreflang="ru">LED therapy on Heleo4 and Revixan devices</a></li>
  <li><a href="/smas" hreflang="ru">Ultrasound SMAS lifting: skin tightening with high-frequency ultrasound waves</a></li>
  <li><a href="/lumecca" hreflang="ru">IPL photorejuvenation: addressing age-related changes</a></li>
  <li><a href="/rf" hreflang="ru">Microneedle RF lifting: non-surgical lifting of the face, neck and décolleté</a></li>
  <li><a href="/micro" hreflang="ru">Microcurrent therapy: rejuvenation and prevention of skin ageing on the face, neck and décolleté</a></li>
  <li><a href="/cosmetology#acne" hreflang="ru">Device-based treatment of acne and vascular conditions</a></li>
  <li><a href="/rubcy-posle-akne" hreflang="ru">Acne scar treatment</a></li>
  <li><a href="/lpg" hreflang="ru">LPG massage for the face and body</a></li>
  <li><a href="/neogen" hreflang="ru">NeoGen plasma rejuvenation</a></li>
  <li><a href="/mediostar" hreflang="ru">MeDioStar Monolith laser rejuvenation</a></li>
  <li><a href="/lifting" hreflang="ru">Non-surgical facelift</a></li>
</ul>
<p><a href="/cosmetology" hreflang="ru">Learn more (in Russian) →</a></p>`
	},
	{
		title: "Injectable cosmetology",
		body: `
<p>Procedures for skin hydration and tone and for facial contouring with certified products. The doctor chooses the technique and product at the consultation.</p>
<p>This category includes (pages in Russian):</p>
<ul>
  <li><a href="/biorevitalization" hreflang="ru">Biorevitalization</a></li>
  <li><a href="/mezoterapiya" hreflang="ru">Mesotherapy</a></li>
  <li><a href="/konturnaya-plastika" hreflang="ru">Facial contouring</a></li>
  <li><a href="/plazma" hreflang="ru">Plasma lifting (PRP therapy)</a></li>
  <li><a href="/lipolitiki" hreflang="ru">Lipolytic injections</a></li>
  <li><a href="/kollagenoterapiya" hreflang="ru">Collagen therapy</a></li>
  <li><a href="/kollagenostimulyatory" hreflang="ru">Collagen stimulators</a></li>
  <li><a href="/nitevoy-lifting" hreflang="ru">Thread lifting</a></li>
  <li><a href="/botulino" hreflang="ru">Botulinum therapy</a></li>
  <li><a href="/ozonoterapiya" hreflang="ru">Ozone therapy</a></li>
</ul>
<p><a href="/injections" hreflang="ru">Learn more (in Russian) →</a></p>`
	},
	{
		title: "Aesthetic cosmetology",
		body: `
<p>Facial cleansing, peels and massages for regular care of the skin of the face and body. A specialist will choose procedures for your goal.</p>
<p>This category includes (pages in Russian):</p>
<ul>
  <li><a href="/massage" hreflang="ru">Massages: classic and medical</a></li>
  <li><a href="/lpg" hreflang="ru">LPG massage for the face and body</a></li>
  <li><a href="/estetica#peel" hreflang="ru">Peels</a></li>
  <li><a href="/intim-piling" hreflang="ru">Intimate peel</a></li>
  <li><a href="/clean" hreflang="ru">Facial cleansing</a></li>
  <li><a href="/micro" hreflang="ru">Microcurrent therapy</a></li>
</ul>
<p><a href="/estetica" hreflang="ru">Learn more (in Russian) →</a></p>`
	},
	{
		title: "Permanent make-up",
		body: `
<p>Permanent make-up for brows and lips. Before the procedure, the artist draws a sketch right on your face and selects the pigment, so you can see the shape and shade in advance.</p>
<p><a href="/permanent" hreflang="ru">Learn more (in Russian) →</a></p>`
	},
	{
		title: "Hyperhidrosis treatment",
		body: `
<p>Excessive sweating can make it hard to feel confident. Book a consultation: the doctor will explain which treatment is right for you.</p>
<p><a href="/en/#contact">Book a consultation →</a></p>`
	},
	{
		title: "Ear piercing",
		body: `
<p>Earlobe piercing with the Inverness system for children and adults. We use sterile single-use cartridges, and for our youngest guests there is a play area and cartoons.</p>
<p><a href="/piercing" hreflang="ru">Learn more (in Russian) →</a></p>`
	},
	{
		title: "Laser hair removal",
		body: `
<p>Laser hair removal at all three branches of the clinic, each with its own laser. A specialist will choose the device and settings based on your skin phototype and hair structure.</p>
<p>This category includes (pages in Russian):</p>
<ul>
  <li><a href="/lazer_aleksandrit" hreflang="ru">IXTRON-SPRINT alexandrite laser</a></li>
  <li><a href="/mediostar" hreflang="ru">MeDioStar Monolith diode and alexandrite laser</a></li>
  <li><a href="/lazer#magic" hreflang="ru">Magic One 4000W diode laser</a></li>
</ul>
<p><a href="/lazer" hreflang="ru">Learn more (in Russian) →</a></p>`
	},
	{
		title: "Podology",
		body: `
<p>A podologist can help with ingrown nails, nail fungus, calluses and corns. We also offer medical and hygienic pedicures.</p>
<p><a href="/pedikur" hreflang="ru">Learn more (in Russian) →</a></p>`
	},
	{
		title: "Custom orthopaedic insoles",
		body: `
<p>Insoles are made to order for your feet. Before making them, the specialist examines and measures your feet and assesses your gait.</p>
<p><a href="/orto" hreflang="ru">Learn more (in Russian) →</a></p>`
	},
	{
		title: "Pelvic floor muscle strengthening with BTL Emsella",
		body: `
<p>Pelvic floor muscle strengthening for women and men on the BTL Emsella chair. You stay fully clothed during the procedure.</p>
<p><strong>For women:</strong></p>
<ul>
  <li>Treatment of urinary incontinence</li>
  <li>Sexual dysfunction</li>
  <li>Pelvic floor muscle weakness</li>
  <li>Postpartum recovery</li>
</ul>
<p><strong>For men:</strong></p>
<ul>
  <li>Treatment of urinary incontinence</li>
  <li>Prevention and treatment of prostatitis</li>
  <li>Improving the quality of intimate life</li>
  <li>Pelvic pain</li>
</ul>
<p><a href="/emsella" hreflang="ru">Learn more (in Russian) →</a></p>`
	}
];
// source/src/components/Services.astro
createAstro("https://clinic-aj.ru");
var $$Services = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Services;
	const en = getLang(Astro.url) === "en";
	const services$1 = en ? servicesEn : services;
	return renderTemplate`${maybeRenderHead($$result)}<section class="services" id="uslugi" data-astro-cid-lesv7jgp> <div class="container" data-astro-cid-lesv7jgp> <h2 class="section-title services__title" data-astro-cid-lesv7jgp>${en ? "Our services" : "Наши услуги"}</h2> <div class="services__list" data-astro-cid-lesv7jgp> ${services$1.map((s) => renderTemplate`<details class="svc"${addAttribute(s.open, "open")} data-astro-cid-lesv7jgp> <summary class="svc__head" data-astro-cid-lesv7jgp> <span class="svc__name" data-astro-cid-lesv7jgp>→ ${s.title}</span> <span class="svc__icon" aria-hidden="true" data-astro-cid-lesv7jgp></span> </summary> ${s.body.trim() && renderTemplate`<div class="svc__body" data-astro-cid-lesv7jgp>${unescapeHTML(s.body)}</div>`} </details>`)} </div> <!-- 38-ФЗ, ст. 24 (19.11): та же строка, что в полосе записи на страницах услуг --> <p class="services__warn" data-astro-cid-lesv7jgp>${en ? "Contraindications apply. Specialist consultation required." : "Имеются противопоказания. Необходима консультация специалиста."}</p> </div> </section>`;
}, "/home/user/project/clinic-aj/source/src/components/Services.astro", void 0);
// source/src/components/Education.astro
createAstro("https://clinic-aj.ru");
var $$Education = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Education;
	const en = getLang(Astro.url) === "en";
	const t = en ? {
		text: "Dreaming of becoming a cosmetologist and making the world more beautiful? A&amp;J aesthetic cosmetology clinic has opened its own Training Centre! Training takes place on the clinic’s medical devices, with models and under doctors’ supervision.",
		link: "Training centre in Murmansk (in Russian)"
	} : {
		text: "Мечтаете стать косметологом и делать мир прекраснее? На базе клиники эстетической косметологии A&amp;J открыт Учебный центр! Обучение проходит на медицинских аппаратах клиники, с моделями и под контролем врачей.",
		link: "Учебный центр в Мурманске"
	};
	return renderTemplate`${maybeRenderHead($$result)}<section class="edu" data-astro-cid-ew4vagfh> <div class="container" data-astro-cid-ew4vagfh> <p class="edu__text" data-astro-cid-ew4vagfh>${unescapeHTML(t.text)}</p> <a${addAttribute(["arrow-link edu__link", { "edu__link--long": en }], "class:list")} href="/education"${addAttribute(en ? "ru" : void 0, "hreflang")} data-astro-cid-ew4vagfh> <span class="arrow-link__text" data-astro-cid-ew4vagfh>${t.link}</span> <img class="arrow-link__arrow"${addAttribute(img("arrow"), "src")} alt="" width="50" height="6" data-astro-cid-ew4vagfh> </a> </div> </section>`;
}, "/home/user/project/clinic-aj/source/src/components/Education.astro", void 0);
// source/src/components/Gallery.astro
createAstro("https://clinic-aj.ru");
var $$Gallery = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Gallery;
	const en = getLang(Astro.url) === "en";
	const branches = [{
		id: "libknekhta",
		tab: en ? "28 Karla Libknekhta St" : "Карла Либкнехта, 28",
		photos: [
			{
				key: "clinicLounge",
				alt: en ? "Waiting area with mirrors" : "Зона ожидания с зеркалами"
			},
			{
				key: "clinicLogo",
				alt: en ? "A&J logo and flowers at the reception" : "Логотип A&J и цветы на ресепшене"
			},
			{
				key: "clinicVolnewmer",
				alt: en ? "Volnewmer device in the treatment room" : "Аппарат Volnewmer в кабинете"
			},
			{
				key: "clinicWashbasins",
				alt: en ? "Washbasins and lighting" : "Раковины и подсветка"
			},
			{
				key: "clinicTeam",
				alt: en ? "Administrators at the reception" : "Администраторы на ресепшене"
			},
			{
				key: "clinicBalloons",
				alt: en ? "Celebration at A&J clinic" : "Праздник в клинике A&J"
			},
			{
				key: "clinicHall",
				alt: en ? "Clinic hall" : "Холл клиники"
			},
			{
				key: "clinicTerminal",
				alt: en ? "Reception with the A&J logo" : "Ресепшен с логотипом A&J"
			}
		]
	}, {
		id: "kolsky",
		tab: en ? "97/3 Kolsky Ave" : "Кольский, 97/3",
		photos: [
			{
				key: "kolskyReception",
				alt: en ? "Reception with a wall clock" : "Ресепшен с настенными часами"
			},
			{
				key: "kolskyShowcase",
				alt: en ? "Showcase with skincare products" : "Витрина с косметикой"
			},
			{
				key: "kolskyPodology",
				alt: en ? "Podology room" : "Кабинет подологии"
			},
			{
				key: "kolskyArmchair",
				alt: en ? "Armchair and table in the waiting area" : "Кресло и столик в зоне ожидания"
			},
			{
				key: "kolskyMirror",
				alt: en ? "Mirrored doors and showcase" : "Зеркальные двери и витрина"
			},
			{
				key: "kolskyHall",
				alt: en ? "Hall and reception" : "Холл и ресепшен"
			},
			{
				key: "kolskyCosmetics",
				alt: en ? "Skincare products on the shelves" : "Косметика на полках"
			},
			{
				key: "kolskyPosters",
				alt: en ? "Podology room: foot anatomy posters" : "Кабинет подологии: плакаты об анатомии стопы"
			},
			{
				key: "kolskyMirrorWide",
				alt: en ? "Hall with mirrored doors" : "Холл с зеркальными дверями"
			},
			{
				key: "kolskyCabinet",
				alt: en ? "Specialist at work" : "Специалист за работой"
			}
		]
	}];
	const t = en ? {
		title: "A clinic you want to come back&nbsp;to",
		tabs: "Clinic branches",
		prev: "Previous photo",
		next: "Next photo",
		role: "carousel",
		region: "Clinic photos, swipe left and right"
	} : {
		title: "Клиника, в&nbsp;которую хочется возвращаться",
		tabs: "Филиалы клиники",
		prev: "Предыдущее фото",
		next: "Следующее фото",
		role: "карусель",
		region: "Фото клиники, листайте влево и вправо"
	};
	return renderTemplate`${maybeRenderHead($$result)}<section class="stories" id="gallery" aria-labelledby="stories-title" data-astro-cid-rj65ajc3> <div class="container" data-astro-cid-rj65ajc3> <div class="stories__head" data-astro-cid-rj65ajc3> <div data-astro-cid-rj65ajc3> <h2 class="stories__title" id="stories-title" data-astro-cid-rj65ajc3>${unescapeHTML(t.title)}</h2> <div class="stories__tabs" role="tablist"${addAttribute(t.tabs, "aria-label")} data-astro-cid-rj65ajc3> ${branches.map((b, i) => renderTemplate`<button class="stories__tab" type="button" role="tab"${addAttribute(`st-tab-${b.id}`, "id")}${addAttribute(`st-panel-${b.id}`, "aria-controls")}${addAttribute(i === 0 ? "true" : "false", "aria-selected")}${addAttribute(i === 0 ? 0 : -1, "tabindex")} data-astro-cid-rj65ajc3> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" data-astro-cid-rj65ajc3><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" data-astro-cid-rj65ajc3></path><circle cx="12" cy="9.5" r="2.5" data-astro-cid-rj65ajc3></circle></svg> ${b.tab} </button>`)} </div> </div> <div class="stories__nav" data-astro-cid-rj65ajc3> <button class="stories__btn" type="button" data-prev${addAttribute(t.prev, "aria-label")} data-astro-cid-rj65ajc3> <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" data-astro-cid-rj65ajc3><path d="M15 5l-7 7 7 7" data-astro-cid-rj65ajc3></path></svg> </button> <button class="stories__btn" type="button" data-next${addAttribute(t.next, "aria-label")} data-astro-cid-rj65ajc3> <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" data-astro-cid-rj65ajc3><path d="M9 5l7 7-7 7" data-astro-cid-rj65ajc3></path></svg> </button> </div> </div> </div> ${branches.map((b, i) => renderTemplate`<div class="stories__panel" role="tabpanel"${addAttribute(`st-panel-${b.id}`, "id")}${addAttribute(`st-tab-${b.id}`, "aria-labelledby")}${addAttribute(i !== 0, "hidden")} data-panel data-astro-cid-rj65ajc3> <div class="container" data-astro-cid-rj65ajc3> <div class="stories__progress" aria-hidden="true" data-astro-cid-rj65ajc3> ${b.photos.map(() => renderTemplate`<span class="stories__seg" data-astro-cid-rj65ajc3><span class="stories__fill" data-astro-cid-rj65ajc3></span></span>`)} </div> </div> <div class="stories__viewport" tabindex="0" role="region"${addAttribute(t.role, "aria-roledescription")}${addAttribute(`${t.region}: ${b.tab}`, "aria-label")} data-viewport data-astro-cid-rj65ajc3> <ul class="stories__track" data-track data-astro-cid-rj65ajc3> ${b.photos.map((p, j) => renderTemplate`<li class="story"${addAttribute(j, "data-index")} data-astro-cid-rj65ajc3> <img${addAttribute(img(p.key), "src")}${addAttribute(p.alt, "alt")} width="640" height="1138" loading="lazy" draggable="false" data-astro-cid-rj65ajc3> </li>`)} </ul> </div> </div>`)} </section>${renderScript($$result, "/home/user/project/clinic-aj/source/src/components/Gallery.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/user/project/clinic-aj/source/src/components/Gallery.astro", void 0);
export { $$Hero as a, $$Promo as i, $$Education as n, $$Services as r, $$Gallery as t };
