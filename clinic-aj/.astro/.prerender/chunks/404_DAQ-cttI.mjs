import { E as __exportAll, T as createComponent, a as $$Base, r as $$Header, t as $$Footer } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
// source/src/pages/404.astro
var _404_exports = /* @__PURE__ */ __exportAll({
	default: () => $$404,
	file: () => $$file,
	url: () => $$url
});
var $$404 = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "Страница не найдена — клиника A&J",
		"description": "Такой страницы нет на сайте клиники A&J в Мурманске",
		"noindex": true,
		"data-astro-cid-ibpinaeu": true
	}, { "default": ($$result) => renderTemplate` ${renderComponent($$result, "Header", $$Header, { "data-astro-cid-ibpinaeu": true })} ${maybeRenderHead($$result)}<main class="nf container" data-astro-cid-ibpinaeu> <h1 data-astro-cid-ibpinaeu>Страница не найдена</h1> <p data-astro-cid-ibpinaeu>Возможно, она переехала. Начните с <a href="/" data-astro-cid-ibpinaeu>главной</a> или позвоните нам: <a href="tel:+78152787030" data-astro-cid-ibpinaeu>78-70-30</a>.</p> </main> ${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-ibpinaeu": true })} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/404.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/404.astro";
var $$url = "/404.html";
// \0virtual:astro:page:src/pages/404@_@astro
var page = () => _404_exports;
export { page };
