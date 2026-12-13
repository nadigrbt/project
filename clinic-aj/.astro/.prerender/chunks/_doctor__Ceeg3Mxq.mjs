import { E as __exportAll, S as site, T as createComponent, a as $$Base, c as breadcrumbsLd, d as doctorUrl, f as doctors, h as specialtyLine, m as isIndexable, p as experience, r as $$Header, s as abs, t as $$Footer, u as doctorLd, w as createAstro, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, o as Fragment, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$DoctorCard } from "./DoctorCard_DSBWV4U_.mjs";
/* empty css                */
// source/src/pages/[doctor].astro
var _doctor__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Doctor,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://clinic-aj.ru");
function getStaticPaths() {
	return doctors.map((d) => ({
		params: { doctor: `vrach-${d.slug}` },
		props: { d }
	}));
}
var $$Doctor = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Doctor;
	const { d } = Astro.props;
	const spec = specialtyLine(d);
	const exp = experience(d);
	const photo = d.photo ? img(d.photo) : void 0;
	const initials = d.name.split(" ").filter((w) => !w.startsWith("(")).slice(0, 2).map((w) => w[0]).join("");
	const others = doctors.filter((x) => x.slug !== d.slug);
	const role = spec ? spec.toLowerCase() : d.position ? d.position.toLowerCase() : "специалист";
	const title = spec || d.position ? `${d.name} — ${role} | A&J, Мурманск` : `${d.name} — специалист клиники A&J в Мурманске`;
	const description = [
		`${d.name}${d.position ? `, ${d.position.toLowerCase()}` : ""}${spec ? `, ${role}` : d.position ? "" : ", специалист"} клиники эстетической косметологии A&J в Мурманске.`,
		exp ? `${exp}.` : "",
		"Запишитесь онлайн или по номеру 78-70-30"
	].filter(Boolean).join(" ");
	const jsonLd = [{
		"@context": "https://schema.org",
		"@type": "ProfilePage",
		url: abs(doctorUrl(d)),
		name: title,
		mainEntity: doctorLd(d, photo)
	}, breadcrumbsLd([
		{
			name: "Главная",
			href: "/"
		},
		{
			name: "Врачи",
			href: "/vrachi"
		},
		{
			name: d.name,
			href: doctorUrl(d)
		}
	])];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": title,
		"description": description,
		"jsonLd": jsonLd,
		"ogType": "profile",
		"ogImage": photo ? abs(photo) : void 0,
		"noindex": !isIndexable(d),
		"data-astro-cid-hpxyzl55": true
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero" data-astro-cid-hpxyzl55> ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-hpxyzl55": true })} <div class="container" data-astro-cid-hpxyzl55> <nav class="cs-crumbs" aria-label="Хлебные крошки" data-astro-cid-hpxyzl55> <a href="/" data-astro-cid-hpxyzl55>Главная</a><span aria-hidden="true" data-astro-cid-hpxyzl55>/</span><a href="/vrachi" data-astro-cid-hpxyzl55>Врачи</a><span aria-hidden="true" data-astro-cid-hpxyzl55>/</span><span aria-current="page" data-astro-cid-hpxyzl55>${d.name}</span> </nav> </div> <div class="container in-hero" data-astro-cid-hpxyzl55> <div class="in-hero__text" data-astro-cid-hpxyzl55> <p class="cs-eyebrow" data-astro-cid-hpxyzl55>${spec && d.position ? d.position : "Специалист клиники A&J"}</p> <h1 class="cs-hero__title" data-astro-cid-hpxyzl55>${d.name} <span data-astro-cid-hpxyzl55>${spec || d.position || "[специальность — уточнить у клиники]"}</span></h1> ${(exp || d.category) && renderTemplate`<ul class="dr-facts" data-astro-cid-hpxyzl55> ${exp && renderTemplate`<li data-astro-cid-hpxyzl55>${exp}</li>`} ${d.category && renderTemplate`<li data-astro-cid-hpxyzl55>${d.category}</li>`} </ul>`} <p class="cs-hero__lead" data-astro-cid-hpxyzl55>${d.lead ?? "Ведёт приём в клинике эстетической косметологии A&J в Мурманске."}</p> <div class="cs-actions" data-astro-cid-hpxyzl55> <a class="cs-btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-hpxyzl55>Записаться онлайн</a> <a class="cs-phone"${addAttribute(site.phone.href, "href")} data-astro-cid-hpxyzl55> <span class="cs-phone__label" data-astro-cid-hpxyzl55>или позвоните</span> <span class="cs-phone__num" data-astro-cid-hpxyzl55>${site.phone.display}</span> </a> </div> </div> <div class="in-hero__visual" data-astro-cid-hpxyzl55> <img class="in-hero__letters"${addAttribute(img("cosmLetters"), "src")} alt="" width="1183" height="821" aria-hidden="true" data-astro-cid-hpxyzl55> ${photo ? renderTemplate`<img class="in-hero__arch in-hero__arch--round dr-photo"${addAttribute(photo, "src")}${addAttribute(`${d.name}, ${role} клиники A&J в Мурманске`, "alt")} width="720" height="900" fetchpriority="high" data-astro-cid-hpxyzl55>` : renderTemplate`<span class="dr-initials" aria-hidden="true" data-astro-cid-hpxyzl55>${initials}</span>`} </div> </div> </section> <main data-astro-cid-hpxyzl55> ${!!d.about?.length && renderTemplate`<section class="container cs-intro" data-astro-cid-hpxyzl55> <p class="cs-eyebrow" data-astro-cid-hpxyzl55>О специалисте</p> <h2 class="cs-title" data-astro-cid-hpxyzl55>${d.name}</h2> ${d.about.map((p) => renderTemplate`<p class="cs-intro__text" data-astro-cid-hpxyzl55>${p}</p>`)} </section>`} ${!!(d.education?.length || d.courses?.length) && renderTemplate`<section class="container bio-block" data-astro-cid-hpxyzl55> <p class="cs-eyebrow" data-astro-cid-hpxyzl55>Образование</p> <h2 class="cs-title" data-astro-cid-hpxyzl55>Образование и квалификация</h2> <ul class="bio-pair" data-astro-cid-hpxyzl55> ${d.education?.map((e) => renderTemplate`<li data-astro-cid-hpxyzl55><h3 data-astro-cid-hpxyzl55>${e.title}</h3>${(e.year || e.text) && renderTemplate`<p data-astro-cid-hpxyzl55>${[e.year, e.text].filter(Boolean).join(" · ")}</p>`}</li>`)} ${d.courses?.map((c) => renderTemplate`<li data-astro-cid-hpxyzl55><h3 data-astro-cid-hpxyzl55>${c.title}</h3>${c.year && renderTemplate`<p data-astro-cid-hpxyzl55>${c.year}</p>`}</li>`)} </ul> </section>`} ${!!d.services?.length && renderTemplate`<section class="container bio-block" data-astro-cid-hpxyzl55> <p class="cs-eyebrow" data-astro-cid-hpxyzl55>Услуги</p> <h2 class="cs-title" data-astro-cid-hpxyzl55>Услуги</h2> <ul class="bio-zones dr-services" data-astro-cid-hpxyzl55> ${d.services.map((s) => renderTemplate`<li data-astro-cid-hpxyzl55><a${addAttribute(s.href, "href")} data-astro-cid-hpxyzl55>${s.label} →</a></li>`)} </ul> </section>`} ${!!d.articles?.length && renderTemplate`<section class="container bio-block" data-astro-cid-hpxyzl55> <p class="cs-eyebrow" data-astro-cid-hpxyzl55>Блог</p> <h2 class="cs-title" data-astro-cid-hpxyzl55>Статьи в блоге клиники</h2> <ul class="bio-pair" data-astro-cid-hpxyzl55> ${d.articles.map((a) => renderTemplate`<li data-astro-cid-hpxyzl55><h3 data-astro-cid-hpxyzl55><a class="dr-link"${addAttribute(a.href, "href")} data-astro-cid-hpxyzl55>${a.label}</a></h3></li>`)} </ul> </section>`} <section class="container cs-med dr-med" data-astro-cid-hpxyzl55> <div class="cs-med__card" data-astro-cid-hpxyzl55> <h2 data-astro-cid-hpxyzl55>Отзывы пациентов</h2> ${d.prodoctorovUrl ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<p class="in-cross__text" data-astro-cid-hpxyzl55>Отзывы о специалисте собраны на независимом сайте ПроДокторов.</p> <p class="in-cross__links" data-astro-cid-hpxyzl55><a${addAttribute(d.prodoctorovUrl, "href")} target="_blank" rel="noopener" data-astro-cid-hpxyzl55>Отзывы на ПроДокторов →</a></p>` })}` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<p class="in-cross__text" data-astro-cid-hpxyzl55>Отзывы о специалистах клиники собраны на независимом сайте ПроДокторов.</p> <p class="in-cross__links" data-astro-cid-hpxyzl55><a href="https://prodoctorov.ru/murmansk/lpu/113320-aj/" target="_blank" rel="noopener" data-astro-cid-hpxyzl55>Отзывы о клинике на ПроДокторов →</a></p>` })}`} <p data-astro-cid-hpxyzl55>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <div class="cs-med__card cs-med__card--alt" data-astro-cid-hpxyzl55> <h2 data-astro-cid-hpxyzl55>Направления клиники</h2> <p class="in-cross__links" data-astro-cid-hpxyzl55> <a href="/vrachi" data-astro-cid-hpxyzl55>Все специалисты клиники →</a> <a href="/cosmetology" data-astro-cid-hpxyzl55>Аппаратная косметология →</a> <a href="/injections" data-astro-cid-hpxyzl55>Инъекционная косметология →</a> <a href="/estetica" data-astro-cid-hpxyzl55>Эстетическая косметология →</a> </p> </div> </section> ${others.length > 0 && renderTemplate`<section class="container dr-others" data-astro-cid-hpxyzl55> <p class="cs-eyebrow" data-astro-cid-hpxyzl55>Команда</p> <h2 class="cs-title" data-astro-cid-hpxyzl55>Другие специалисты клиники</h2> <ul class="dr-others__grid" data-astro-cid-hpxyzl55> ${others.map((x) => renderTemplate`${renderComponent($$result, "DoctorCard", $$DoctorCard, {
		"doctor": x,
		"headingLevel": "h3",
		"data-astro-cid-hpxyzl55": true
	})}`)} </ul> </section>`} <section class="cs-cta" data-astro-cid-hpxyzl55> <div class="container cs-cta__inner" data-astro-cid-hpxyzl55> <div data-astro-cid-hpxyzl55> <h2 class="cs-cta__title" data-astro-cid-hpxyzl55>Запишитесь на приём</h2> <p class="cs-cta__sub" data-astro-cid-hpxyzl55>Выберите удобное время онлайн или позвоните, администратор ответит на вопросы.</p> <p class="cs-cta__warn" data-astro-cid-hpxyzl55>Имеются противопоказания. Необходима консультация специалиста.</p> </div> <a class="cs-cta__btn"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-hpxyzl55>Записаться онлайн</a> </div> </section> ${renderComponent($$result, "Contacts", $$Contacts, { "data-astro-cid-hpxyzl55": true })} </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-hpxyzl55": true })} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/[doctor].astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/[doctor].astro";
var $$url = "/[doctor].html";
// \0virtual:astro:page:src/pages/[doctor]@_@astro
var page = () => _doctor__exports;
export { page };
