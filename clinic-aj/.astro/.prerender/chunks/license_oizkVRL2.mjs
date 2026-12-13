import { E as __exportAll, T as createComponent, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$DocPage } from "./DocPage_1bb-1ZFn.mjs";
// source/src/pages/license.astro
var license_exports = /* @__PURE__ */ __exportAll({
	default: () => $$License,
	file: () => $$file,
	url: () => $$url
});
var $$License = createComponent(($$result, $$props, $$slots) => {
	const pages = [{
		key: "license1",
		alt: "Выписка из реестра лицензий ООО «Эстетика», страница 1"
	}, {
		key: "license2",
		alt: "Выписка из реестра лицензий ООО «Эстетика», страница 2"
	}];
	return renderTemplate`${renderComponent($$result, "DocPage", $$DocPage, {
		"path": "/license",
		"title": "Лицензия клиники",
		"lead": "Выписка из реестра лицензий на медицинскую деятельность ООО «Эстетика» (клиника A&J). Нажмите на страницу, чтобы открыть её целиком.",
		"crumb": "Лицензия клиники",
		"metaTitle": "Лицензия на медицинскую деятельность | Клиника эстетической косметологии A&J",
		"description": "Лицензия на медицинскую деятельность ООО «Эстетика» (клиника эстетической косметологии A&J, Мурманск): выписка из реестра лицензий."
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<ul class="doc__imgs"> ${pages.map((p) => renderTemplate`<li><a${addAttribute(img(p.key), "href")} target="_blank" rel="noopener"><img${addAttribute(img(p.key), "src")}${addAttribute(p.alt, "alt")} width="1038" height="1460" loading="lazy"></a></li>`)} </ul> ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/license.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/license.astro";
var $$url = "/license.html";
// \0virtual:astro:page:src/pages/license@_@astro
var page = () => license_exports;
export { page };
