import { S as site, T as createComponent, _ as getLang, n as $$Socials, v as scheduleEn, w as createAstro, y as img } from "./Footer_DcLxRKSq.mjs";
import { C as unescapeHTML, a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
// source/src/components/About.astro
createAstro("https://clinic-aj.ru");
var $$About = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$About;
	const en = getLang(Astro.url) === "en";
	const photos = [
		{
			key: "about4",
			alt: en ? "A procedure at A&J clinic" : "Процедура в клинике A&J"
		},
		{
			key: "about1",
			alt: en ? "A&J clinic treatment room" : "Кабинет клиники A&J"
		},
		{
			key: "about3",
			alt: en ? "A consultation at A&J clinic" : "Консультация в клинике A&J"
		},
		{
			key: "about2",
			alt: en ? "Device-based facial procedure" : "Аппаратная процедура на лицо"
		},
		{
			key: "about5",
			alt: en ? "A&J clinic interior" : "Интерьер клиники A&J"
		}
	];
	const t = en ? {
		title: "About our clinic",
		intro: "A licensed medical clinic with medically trained specialists and&nbsp;certified equipment",
		schedule: "Opening hours:",
		schedValue: scheduleEn,
		legalName: "Estetika LLC",
		inn: "TIN",
		license: "Medical licence:",
		cta: "Book a procedure yourself"
	} : {
		title: "О нашей клинике",
		intro: "Клиника с медицинской лицензией, со специалистами с медицинским образованием и&nbsp;сертифицированным оборудованием",
		schedule: "График работы клиники:",
		schedValue: site.schedule,
		legalName: site.legalName,
		inn: "ИНН",
		license: "Медицинская лицензия:",
		cta: "Самостоятельно записаться на процедуру"
	};
	return renderTemplate`${maybeRenderHead($$result)}<section class="about" id="about" data-astro-cid-oxgmilyn> <img class="about__bg"${addAttribute(img("aboutBg"), "src")} alt="" width="805" height="672" loading="lazy" aria-hidden="true" data-astro-cid-oxgmilyn> <div class="container about__inner" data-astro-cid-oxgmilyn> <div class="about__text" data-astro-cid-oxgmilyn> <h2 class="section-title about__title" data-astro-cid-oxgmilyn>${t.title}</h2> <p class="about__intro" data-astro-cid-oxgmilyn>${unescapeHTML(t.intro)}</p> <p class="about__schedule" data-astro-cid-oxgmilyn>${t.schedule}<br data-astro-cid-oxgmilyn>${t.schedValue}</p> <p class="about__legal" data-astro-cid-oxgmilyn> ${t.legalName}<br data-astro-cid-oxgmilyn> ${t.inn} ${site.inn}<br data-astro-cid-oxgmilyn> ${t.license}<br data-astro-cid-oxgmilyn> ${site.license} </p> ${renderComponent($$result, "Socials", $$Socials, {
		"variant": "beige",
		"size": 42,
		"gap": 32,
		"class": "about__socials",
		"data-astro-cid-oxgmilyn": true
	})} <a class="arrow-link about__cta" href="#contact" data-astro-cid-oxgmilyn> <span class="arrow-link__text" data-astro-cid-oxgmilyn>${t.cta}</span> <img class="arrow-link__arrow"${addAttribute(img("arrow"), "src")} alt="" width="50" height="6" data-astro-cid-oxgmilyn> </a> </div> <ul class="about__photos" data-astro-cid-oxgmilyn> ${photos.map((p) => renderTemplate`<li data-astro-cid-oxgmilyn><img${addAttribute(img(p.key), "src")}${addAttribute(p.alt, "alt")} width="200" height="200" loading="lazy" data-astro-cid-oxgmilyn></li>`)} </ul> </div> </section>`;
}, "/home/user/project/clinic-aj/source/src/components/About.astro", void 0);
export { $$About as t };
