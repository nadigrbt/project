import { T as createComponent, a as $$Base, r as $$Header, t as $$Footer, w as createAstro, x as legalLinks } from "./Footer_DcLxRKSq.mjs";
import { C as unescapeHTML, a as renderComponent, f as renderTemplate, h as addAttribute, l as renderSlot, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
/* empty css                */
// source/src/components/DocPage.astro
createAstro("https://clinic-aj.ru");
var $$DocPage = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DocPage;
	const { title, crumb, metaTitle, description, lead, path, blocks = [] } = Astro.props;
	const groups = [];
	for (const b of blocks) {
		const last = groups[groups.length - 1];
		const list = b.t === "li" ? "ul" : b.t === "oi" ? "ol" : null;
		if (list) {
			if (last && last.t === list) last.items.push(b.x);
			else groups.push({
				t: list,
				items: [b.x]
			});
		} else groups.push(b);
	}
	const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
	const link = (s) => esc(s).replace(/https?:\/\/[^\s<]+?(?=[.,;)]*(?:\s|$))|[\w.-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}/gi, (m) => {
		const href = m.includes("@") && !m.startsWith("http") ? `mailto:${m}` : m.replace(/^https:\/\/clinic-aj\.ru(?=\/|$)/, "") || "/";
		return `<a href="${href}"${/^https?:/.test(href) ? " target=\"_blank\" rel=\"noopener\"" : ""}>${m}</a>`;
	});
	const others = legalLinks.filter((l) => l.href !== path);
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": metaTitle,
		"description": description
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-hero"> ${renderComponent($$result, "Header", $$Header, {})} <div class="container"> <nav class="cs-crumbs" aria-label="Хлебные крошки"> <a href="/">Главная</a><span aria-hidden="true">/</span><span aria-current="page">${crumb}</span> </nav> </div> <div class="container doc-hero"> <p class="cs-eyebrow">Документы клиники</p> <h1 class="cs-hero__title">${title}</h1> ${lead && renderTemplate`<p class="cs-hero__lead">${lead}</p>`} </div> </section> <main> <section class="container doc"> <div class="doc__body"> ${renderSlot($$result, $$slots["default"])} ${groups.map((g) => g.t === "ul" ? renderTemplate`<ul>${g.items.map((i) => renderTemplate`<li>${unescapeHTML(link(i))}</li>`)}</ul>` : g.t === "ol" ? renderTemplate`<ol>${g.items.map((i) => renderTemplate`<li>${unescapeHTML(link(i))}</li>`)}</ol>` : g.t === "h2" ? renderTemplate`<h2>${g.x}</h2>` : g.t === "h3" ? renderTemplate`<h3>${g.x}</h3>` : g.t === "c" ? renderTemplate`<p class="doc__cite">${unescapeHTML(link(g.x))}</p>` : renderTemplate`<p>${unescapeHTML(link(g.x))}</p>`)} <nav class="doc__other" aria-label="Другие документы"> <h2>Другие документы клиники</h2> <p class="in-cross__links"> ${others.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}>${l.label} →</a>`)} </p> </nav> </div> </section> </main> ${renderComponent($$result, "Footer", $$Footer, {})} ` })}`;
}, "/home/user/project/clinic-aj/source/src/components/DocPage.astro", void 0);
export { $$DocPage as t };
