import { C as unescapeHTML, P as InvalidComponentArgs, Q as UnavailableAstroGlobal, _ as createRenderInstruction, a as renderComponent, et as AstroError, f as renderTemplate, g as defineScriptVars, h as addAttribute, l as renderSlot, m as renderHead, o as Fragment, p as maybeRenderHead, rt as ASTRO_GENERATOR } from "./server_DpyS-Tlx.mjs";
import { existsSync } from "node:fs";
import { join } from "node:path";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
// source/node_modules/astro/dist/runtime/server/astro-component.js
function validateArgs(args) {
	if (args.length !== 3) return false;
	if (!args[0] || typeof args[0] !== "object") return false;
	return true;
}
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = (...args) => {
		if (!validateArgs(args)) throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(...args);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// source/node_modules/astro/dist/runtime/server/astro-global.js
function createError(name) {
	return new AstroError({
		...UnavailableAstroGlobal,
		message: UnavailableAstroGlobal.message(name)
	});
}
function createAstro(site) {
	return {
		get site() {
			console.warn(`Astro.site inside getStaticPaths is deprecated and will be removed in a future major version of Astro. Use import.meta.env.SITE instead`);
			return site ? new URL(site) : void 0;
		},
		get generator() {
			console.warn(`Astro.generator inside getStaticPaths is deprecated and will be removed in a future major version of Astro.`);
			return ASTRO_GENERATOR;
		},
		get callAction() {
			throw createError("callAction");
		},
		get clientAddress() {
			throw createError("clientAddress");
		},
		get cookies() {
			throw createError("cookies");
		},
		get csp() {
			throw createError("csp");
		},
		get currentLocale() {
			throw createError("currentLocale");
		},
		get getActionResult() {
			throw createError("getActionResult");
		},
		get isPrerendered() {
			throw createError("isPrerendered");
		},
		get locals() {
			throw createError("locals");
		},
		get originPathname() {
			throw createError("originPathname");
		},
		get params() {
			throw createError("params");
		},
		get preferredLocale() {
			throw createError("preferredLocale");
		},
		get preferredLocaleList() {
			throw createError("preferredLocaleList");
		},
		get props() {
			throw createError("props");
		},
		get redirect() {
			throw createError("redirect");
		},
		get request() {
			throw createError("request");
		},
		get response() {
			throw createError("response");
		},
		get rewrite() {
			throw createError("rewrite");
		},
		get routePattern() {
			throw createError("routePattern");
		},
		get self() {
			throw createError("self");
		},
		get slots() {
			throw createError("slots");
		},
		get url() {
			throw createError("url");
		},
		get session() {
			throw createError("session");
		},
		get cache() {
			throw createError("cache");
		},
		get logger() {
			throw createError("logger");
		}
	};
}
// source/node_modules/astro/dist/runtime/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// source/node_modules/@fontsource/jost/files/jost-cyrillic-200-normal.woff2?url
var jost_cyrillic_200_normal_default = "/_astro/jost-cyrillic-200-normal.Bi8Nep7E.woff2";
// source/node_modules/@fontsource/commissioner/files/commissioner-cyrillic-300-normal.woff2?url
var commissioner_cyrillic_300_normal_default = "/_astro/commissioner-cyrillic-300-normal.5OE8viJR.woff2";
// source/src/data/site.ts
var site = {
	name: "A&J",
	legalName: "ООО «Эстетика»",
	inn: "5190085150",
	license: "Л041-01163-51/00563410",
	schedule: "Ежедневно с 09:00 до 21:00 без выходных",
	phone: {
		display: "78-70-30",
		href: "tel:+78152787030"
	},
	branches: [
		{
			address: "Мурманск, улица Карла Либкнехта, 28, 4 этаж, 411",
			yandex: "https://yandex.ru/maps/org/a_j/58572006858/",
			twogis: "https://2gis.ru/murmansk/firm/70000001095077248/tab/reviews",
			coords: [68.979153, 33.088186]
		},
		{
			address: "Мурманск, улица Воровского, 5/23, 4 этаж, 413",
			yandex: "https://yandex.ru/maps/org/a_j/120331577389/",
			twogis: "https://2gis.ru/murmansk/firm/70000001039797440/tab/reviews",
			coords: [68.969792, 33.072352]
		},
		{
			address: "Мурманск, Кольский проспект, 97/3",
			yandex: "https://yandex.ru/maps/org/a_j/183161304221/",
			twogis: "https://2gis.ru/murmansk/firm/70000001060599072/tab/reviews",
			coords: [68.915565, 33.088608]
		}
	],
	prodoctorovUrl: "https://prodoctorov.ru/murmansk/set/5869-aj/",
	bookingUrl: "https://taplink.cc/estetic.aj",
	social: {
		instagram: "https://instagram.com/clinica_a.j",
		vk: "https://vk.com/a.j_clinica",
		telegram: "https://t.me/clinica_aj",
		max: "https://max.ru/u/f9LHodD0cOJrncCLRSLuxA-jaXg6gouEtdVsS0FoMy7ko6h10gQiI3LEobw"
	},
	metrikaId: 94733259,
	developer: {
		label: "Разработка и маркетинговая поддержка",
		url: "https://t.me/nadigrb"
	}
};
var mainNav = [
	{
		label: "Услуги",
		href: "/#uslugi"
	},
	{
		label: "О клинике",
		href: "/#about"
	},
	{
		label: "Врачи",
		href: "/vrachi"
	},
	{
		label: "Акции",
		href: "/sale"
	},
	{
		label: "Контакты",
		href: "/#contact"
	}
];
var legalLinks = [
	{
		label: "Лицензия клиники",
		href: "/license"
	},
	{
		label: "Политика конфиденциальности",
		href: "/policy"
	},
	{
		label: "Правила внутреннего распорядка",
		href: "/rules"
	},
	{
		label: "Согласие на обработку персональных данных",
		href: "/agreement"
	},
	{
		label: "Права и обязанности граждан в сфере здравоохранения",
		href: "/rights"
	}
];
/** Адреса филиалов строками (для разметки schema.org) */
var addresses = site.branches.map((b) => b.address);
/** Ссылка на филиал в Яндекс Картах: карточка, а если её нет — поиск по адресу */
var branchUrl = (b) => b.yandex || `https://yandex.ru/maps/?text=${encodeURIComponent(b.address)}`;
// source/src/data/images.ts
var T = "https://static.tildacdn.com";
var images = {
	logo: {
		file: "logo.webp",
		remote: `${T}/tild6661-6166-4336-a436-386130373361/aj.png`,
		width: 400
	},
	footerLogo: {
		file: "logo-footer.webp",
		remote: `${T}/tild3365-6664-4664-a136-663565646437/AJ_logo_2_3.svg`,
		width: 320
	},
	cosmLetters: { file: "cosmetology-letters.webp" },
	heroLetters: {
		file: "hero-letters.webp",
		remote: `${T}/tild3434-3831-4561-b634-643362643334/AJ_logo_2_2-min.png`,
		width: 1200
	},
	heroDoctors: {
		file: "hero-doctors.webp",
		remote: `${T}/tild3730-3761-4564-b761-623765656663/photo.png`,
		width: 600
	},
	star: {
		file: "star.svg",
		remote: `${T}/tild3432-6162-4235-b237-343630373565/ph_star-four-fill.svg`
	},
	arrow: {
		file: "arrow.svg",
		remote: `${T}/tild3466-6561-4335-a465-316232336332/Line_20.svg`
	},
	ig: {
		file: "ig.svg",
		remote: `${T}/tild3832-6464-4437-b634-383964373261/ph_instagram-logo-fi.svg`
	},
	vk: {
		file: "vk.svg",
		remote: `${T}/tild3631-3835-4963-b836-333835303934/uil_vk.svg`
	},
	tg: {
		file: "tg.svg",
		remote: `${T}/tild3163-6264-4833-a434-393564333839/fontisto_telegram.svg`
	},
	promoWoman: {
		file: "volnewmer-woman.webp",
		remote: `${T}/tild3361-3462-4338-b063-363935386237/__-33.png`,
		width: 700
	},
	cleanWoman: { file: "clean-woman.webp" },
	handHero: { file: "hand-hero.webp" },
	intimHero: { file: "intim-hero.webp" },
	permHero: { file: "perm-hero.webp" },
	pierHero: { file: "pier-hero.webp" },
	perm1: { file: "perm-1.webp" },
	perm2: { file: "perm-2.webp" },
	perm3: { file: "perm-3.webp" },
	perm4: { file: "perm-4.webp" },
	perm5: { file: "perm-5.webp" },
	permWork1: { file: "perm-work-1.webp" },
	permWork2: { file: "perm-work-2.webp" },
	permWork3: { file: "perm-work-3.webp" },
	permWork4: { file: "perm-work-4.webp" },
	permWork5: { file: "perm-work-5.webp" },
	permWork6: { file: "perm-work-6.webp" },
	permWork7: { file: "perm-work-7.webp" },
	permWork8: { file: "perm-work-8.webp" },
	pedHero: { file: "ped-hero.webp" },
	ped1: { file: "ped-1.webp" },
	ped2: { file: "ped-2.webp" },
	ped3: { file: "ped-3.webp" },
	ped4: { file: "ped-4.webp" },
	edu1: { file: "edu-1.webp" },
	edu2: { file: "edu-2.webp" },
	edu3: { file: "edu-3.webp" },
	edu4: { file: "edu-4.webp" },
	eduCos1: { file: "edu-cos-1.webp" },
	eduCos2: { file: "edu-cos-2.webp" },
	eduCos3: { file: "edu-cos-3.webp" },
	eduMan1: { file: "edu-man-1.webp" },
	eduMan2: { file: "edu-man-2.webp" },
	eduMan3: { file: "edu-man-3.webp" },
	eduPed1: { file: "edu-ped-1.webp" },
	eduPed2: { file: "edu-ped-2.webp" },
	eduPed3: { file: "edu-ped-3.webp" },
	eduSes1: { file: "edu-ses-1.webp" },
	eduSes2: { file: "edu-ses-2.webp" },
	eduSes3: { file: "edu-ses-3.webp" },
	license1: { file: "license-1.webp" },
	license2: { file: "license-2.webp" },
	lift1: { file: "lift-1.webp" },
	lift2: { file: "lift-2.webp" },
	lift3: { file: "lift-3.webp" },
	lift4: { file: "lift-4.webp" },
	liftHeroArch: { file: "lift-hero-arch.webp" },
	massHeroArch: { file: "mass-hero-arch.webp" },
	promoDevice: {
		file: "volnewmer-device.webp",
		remote: `${T}/tild3337-3638-4465-b334-666364396330/__-19.png`,
		width: 800
	},
	aboutBg: {
		file: "about-bg.webp",
		remote: `${T}/tild3862-3939-4532-a464-616232666134/13.png`,
		width: 1600
	},
	about1: {
		file: "about-1.webp",
		remote: `${T}/tild3233-3333-4139-b431-346332313361/IMG_2960.jpg`,
		width: 500
	},
	about2: {
		file: "about-2.webp",
		remote: `${T}/tild6133-6630-4137-b163-636638663736/1ff.png`,
		width: 500
	},
	about3: {
		file: "about-3.webp",
		remote: `${T}/tild6363-3761-4432-b838-653531626565/3ff.png`,
		width: 500
	},
	about4: {
		file: "about-4.webp",
		remote: `${T}/tild3239-3738-4438-b832-656466326434/2ff.png`,
		width: 500
	},
	about5: {
		file: "about-5.webp",
		remote: `${T}/tild3062-6564-4866-a438-353834626136/noroot.png`,
		width: 500
	},
	aboutIg: {
		file: "about-ig.svg",
		remote: `${T}/tild3565-3962-4564-b935-666439336331/11.svg`
	},
	aboutVk: {
		file: "about-vk.svg",
		remote: `${T}/tild3136-6330-4132-b639-326661666365/14.svg`
	},
	aboutTg: {
		file: "about-tg.svg",
		remote: `${T}/tild3130-3462-4839-a135-303035366161/15.svg`
	},
	developer: {
		file: "polar-digital.webp",
		remote: `${T}/tild3635-3666-4336-a563-363964326632/photo.png`,
		width: 200
	},
	favicon: { file: "favicon-96.png" },
	appleIcon: {
		file: "apple-touch-icon.png",
		remote: `${T}/tild6237-3737-4130-b965-373233396138/kosmetologiya_murman.png`,
		width: 192
	},
	doctorBorovkova: { file: "doctor-borovkova.webp" },
	doctorSmykova: { file: "doctor-smykova.webp" },
	doctorAgaeva: { file: "doctor-agaeva.webp" },
	doctorSokolec: { file: "doctor-sokolec.webp" },
	doctorKogut: { file: "doctor-kogut.webp" },
	doctorMatveeva: { file: "doctor-matveeva.webp" },
	doctorPogorelova: { file: "doctor-pogorelova.webp" },
	doctorHarinova: { file: "doctor-harinova.webp" },
	doctorVeriya: { file: "doctor-veriya.webp" },
	doctorDuguzheva: { file: "doctor-duguzheva.webp" },
	doctorMingaleva: { file: "doctor-mingaleva.webp" },
	doctorBordzilovskaya: { file: "doctor-bordzilovskaya.webp" },
	og: {
		file: "og.jpg",
		remote: `${T}/tild3133-3666-4639-b434-376539316537/AJ_logo.jpg`,
		width: 1200
	},
	volBanner: {
		file: "volnewmer-banner.webp",
		remote: `${T}/tild3134-6538-4434-b462-663963316666/__2026-06-17_121952.png`,
		width: 1680
	},
	vol1: {
		file: "volnewmer-1.webp",
		remote: `${T}/tild6166-3566-4461-b735-643638343133/IMG_5018.JPG`,
		width: 900
	},
	vol2: {
		file: "volnewmer-2.webp",
		remote: `${T}/tild6234-3438-4633-a164-656436633931/IMG_5025.JPG`,
		width: 600
	},
	vol3: {
		file: "volnewmer-3.webp",
		remote: `${T}/tild3066-3930-4166-a531-633030333064/IMG_5046.JPG`,
		width: 600
	},
	vol4: {
		file: "volnewmer-4.webp",
		remote: `${T}/tild3761-6233-4666-a137-386631646231/IMG_5108.JPG`,
		width: 600
	},
	vol5: {
		file: "volnewmer-5.webp",
		remote: `${T}/tild6330-6332-4832-b432-666131653736/__2026-07-08_220054.png`,
		width: 600
	},
	cosmBanner: {
		file: "cosmetology-banner.webp",
		remote: `${T}/tild3865-3133-4632-a265-653833636133/__2023-05-26__145152.png`,
		width: 1480
	},
	cosm1: {
		file: "cosmetology-1.webp",
		remote: `${T}/tild6433-6665-4439-b738-633664303839/2026-05-10_133744HEI.jpeg`,
		width: 900
	},
	cosm2: {
		file: "cosmetology-2.webp",
		remote: `${T}/tild6434-3765-4237-a132-626633663530/__2023-05-26__144420.png`,
		width: 1100
	},
	cosm3: {
		file: "cosmetology-3.webp",
		remote: `${T}/tild3661-6666-4432-a339-393436383762/__2026-06-24_154829.png`,
		width: 700
	},
	inj1: {
		file: "injections-1.webp",
		remote: `${T}/tild3363-6161-4463-b833-643132643532/__2023-05-09__195654.png`,
		width: 900
	},
	inj2: {
		file: "injections-2.webp",
		remote: `${T}/tild3466-6237-4735-b635-343134333865/__2023-05-09__194359.png`,
		width: 900
	},
	inj3: {
		file: "injections-3.webp",
		remote: `${T}/tild6435-3632-4466-b734-316436653563/__2023-06-29__214616.png`,
		width: 900
	},
	inj4: {
		file: "injections-4.webp",
		remote: `${T}/tild6538-6530-4338-b630-306335653064/__2023-05-08__173605.png`,
		width: 900
	},
	inj5: {
		file: "injections-5.webp",
		remote: `${T}/tild3366-3565-4864-a631-666235366364/__2023-06-29__215122.png`,
		width: 1200
	},
	inj6: {
		file: "injections-6.webp",
		remote: `${T}/tild6436-3733-4933-a530-366265613362/photo.png`,
		width: 700
	},
	sfero1: { file: "sfero-1.webp" },
	sfero2: { file: "sfero-2.webp" },
	clinicLounge: { file: "clinic-lounge.webp" },
	clinicLogo: { file: "clinic-logo-flowers.webp" },
	deviceLpg: { file: "device-lpg.webp" },
	deviceVolnewmer: { file: "device-volnewmer.webp" },
	deviceLiftera: { file: "device-liftera.webp" },
	deviceHeleo: { file: "device-heleo.webp" },
	deviceMorpheus: { file: "device-morpheus.webp" },
	deviceLumecca: { file: "device-lumecca.webp" },
	deviceMediostar: { file: "device-mediostar.webp" },
	deviceIxtron: { file: "device-ixtron.webp" },
	deviceNeogen: { file: "device-neogen.webp" },
	deviceMicro: { file: "device-micro.webp" },
	deviceHydrafacial: { file: "device-hydrafacial.webp" },
	deviceProfacial: { file: "device-profacial.webp" },
	deviceScrubber: { file: "device-scrubber.webp" },
	deviceBtl: { file: "device-btl.webp" },
	clinicVolnewmer: { file: "clinic-volnewmer-room.webp" },
	clinicWashbasins: { file: "clinic-washbasins.webp" },
	clinicTeam: { file: "clinic-reception-team.webp" },
	clinicBalloons: { file: "clinic-balloons.webp" },
	clinicMirrors: { file: "clinic-mirrors.webp" },
	clinicHall: { file: "clinic-hall.webp" },
	clinicTerminal: { file: "clinic-logo-terminal.webp" },
	kolskyReception: { file: "clinic-kolsky-reception.webp" },
	kolskyHall: { file: "clinic-kolsky-hall.webp" },
	kolskyArmchair: { file: "clinic-kolsky-armchair.webp" },
	kolskyShowcase: { file: "clinic-kolsky-showcase.webp" },
	kolskyCosmetics: { file: "clinic-kolsky-cosmetics.webp" },
	kolskyMirror: { file: "clinic-kolsky-mirror.webp" },
	kolskyMirrorWide: { file: "clinic-kolsky-mirror-wide.webp" },
	kolskyPodology: { file: "clinic-kolsky-podology.webp" },
	kolskyPosters: { file: "clinic-kolsky-posters.webp" },
	kolskyCabinet: { file: "clinic-kolsky-cabinet.webp" }
};
var useRemote = Object.assign({
	"ASSETS_PREFIX": void 0,
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SITE": "https://clinic-aj.ru",
	"SSR": true
}, { _: "/opt/node22/bin/npx" })?.REMOTE_IMAGES === "1" || process.env.REMOTE_IMAGES === "1";
function img(key) {
	const i = images[key];
	return useRemote && i.remote ? i.remote : `/images/${i.file}`;
}
// source/src/i18n/index.ts
var EN_SLUGS = new Set(Object.keys(/* @__PURE__ */ Object.assign({ "../pages/en/index.astro": () => import("./en_BxtI5vUR.mjs").then((n) => n.t) })).map((p) => p.replace(/^\.\.\/pages\/en\//, "").replace(/\.astro$/, "").replace(/(^|\/)index$/, "")));
/** Язык страницы по адресу */
var getLang = (url) => /^\/en(\/|\.html$|$)/.test(url.pathname) ? "en" : "ru";
/** «/en/lpg.html» → «lpg», «/» → «», «/index.html» → «» */
var slugOf = (pathname) => pathname.replace(/^\/en(?=\/|\.html$|$)/, "").replace(/\.html$/, "").replace(/^\/+|\/+$/g, "").replace(/(^|\/)index$/, "");
var hasEn = (slug) => EN_SLUGS.has(slug);
var ruPath = (slug) => slug ? `/${slug}` : "/";
var enPath = (slug) => slug ? `/en/${slug}` : "/en/";
/** Адреса страницы на обоих языках; en = null, если английской версии ещё нет */
var alternates = (url) => {
	const slug = slugOf(url.pathname);
	return {
		slug,
		ru: ruPath(slug),
		en: hasEn(slug) ? enPath(slug) : null
	};
};
/**
* Ссылка внутри сайта на нужном языке: на английской странице «/lpg» → «/en/lpg»,
* если английская версия есть, иначе остаётся русская. «/#contact» → «/en/#contact».
*/
var localize = (href, lang) => {
	if (lang === "ru" || !href.startsWith("/") || href.startsWith("//") || href.startsWith("/en/")) return href;
	const m = href.match(/^\/([^#?]*)([#?].*)?$/);
	if (!m) return href;
	const [, slug, rest = ""] = m;
	return hasEn(slug) ? enPath(slug) + rest : href;
};
/** Общие надписи шапки, меню, подвала, контактов и плашки cookie */
var ui = {
	ru: {
		home: "A&J — на главную",
		logoAlt: "A&J — медицина, косметология",
		mainMenu: "Основное меню",
		book: "Записаться",
		search: "Поиск по сайту",
		closeSearch: "Закрыть поиск",
		a11y: "Версия для слабовидящих",
		a11yShort: "Для слабовидящих",
		openMenu: "Открыть меню",
		menu: "Меню",
		closeMenu: "Закрыть меню",
		vk: "ВКонтакте",
		langLabel: "Язык сайта",
		footerLogoAlt: "A&J — эстетическая косметология",
		footerNote: "Все фото, видео и другие персональные данные, размещены на сайте с разрешением, условий запрета не установлено.",
		sections: "Разделы",
		documents: "Документы",
		developer: "Разработка и маркетинговая поддержка",
		cookieRegion: "Уведомление о файлах cookie",
		cookieText: "Мы используем файлы cookie для анализа посещаемости сайта. Подробнее:",
		cookiePolicy: "Политика конфиденциальности",
		cookieOk: "Понятно"
	},
	en: {
		home: "A&J — home page",
		logoAlt: "A&J — medicine, cosmetology",
		mainMenu: "Main menu",
		nav: [
			{
				label: "Services",
				href: "/#uslugi"
			},
			{
				label: "About",
				href: "/#about"
			},
			{
				label: "Doctors",
				href: "/vrachi"
			},
			{
				label: "Offers",
				href: "/sale"
			},
			{
				label: "Contacts",
				href: "/#contact"
			}
		],
		book: "Book now",
		search: "Search the site",
		closeSearch: "Close search",
		a11y: "Low vision version",
		a11yShort: "Low vision",
		openMenu: "Open menu",
		menu: "Menu",
		closeMenu: "Close menu",
		vk: "VK",
		langLabel: "Site language",
		footerNav: [
			{
				label: "Services",
				href: "/#uslugi"
			},
			{
				label: "About the clinic",
				href: "/#about"
			},
			{
				label: "Our doctors",
				href: "/vrachi"
			},
			{
				label: "Patient guides",
				href: "/instructions"
			},
			{
				label: "Training centre",
				href: "/education"
			},
			{
				label: "Ask a question",
				href: "/#contact",
				underline: true
			}
		],
		footerLogoAlt: "A&J — aesthetic cosmetology",
		footerNote: "All photos, videos and other personal data are published on the site with permission; no restrictions have been set.",
		sections: "Sections",
		documents: "Documents (in Russian)",
		developer: "Development and marketing support",
		cookieRegion: "Cookie notice",
		cookieText: "We use cookies to analyse site traffic. Learn more:",
		cookiePolicy: "Privacy policy (in Russian)",
		cookieOk: "OK"
	}
};
/** Юридические документы есть только на русском — на английских страницах подписываем их по-английски */
var legalLabelsEn = {
	"/license": "Medical licence",
	"/policy": "Privacy policy",
	"/rules": "Clinic rules",
	"/agreement": "Consent to personal data processing",
	"/rights": "Patients’ rights and obligations"
};
/** Адреса филиалов по-английски (порядок как в site.branches) */
var branchAddressEn = [
	"Murmansk, 28 Karla Libknekhta St, 4th floor, office 411",
	"Murmansk, 5/23 Vorovskogo St, 4th floor, office 413",
	"Murmansk, 97/3 Kolsky Ave"
];
var scheduleEn = "Daily from 9:00 to 21:00, no days off";
var $$LangSwitch = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$LangSwitch;
	const { class: cls } = Astro.props;
	const lang = getLang(Astro.url);
	const alt = alternates(Astro.url);
	const items = [{
		code: "ru",
		label: "RU",
		title: "Русская версия",
		href: alt.ru
	}, {
		code: "en",
		label: "EN",
		title: "English version",
		href: alt.en ?? "/en/"
	}];
	return renderTemplate`${maybeRenderHead($$result)}<nav${addAttribute(["lang-sw", cls], "class:list")}${addAttribute(ui[lang].langLabel, "aria-label")} data-astro-cid-lemdd452> ${items.map((i, n) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate` ${n > 0 && renderTemplate`<span class="lang-sw__sep" aria-hidden="true" data-astro-cid-lemdd452>/</span>`} ${i.code === lang ? renderTemplate`<span class="lang-sw__item is-current"${addAttribute(i.code, "lang")} aria-current="true" data-astro-cid-lemdd452>${i.label}</span>` : renderTemplate`<a class="lang-sw__item"${addAttribute(i.href, "href")}${addAttribute(i.code, "lang")}${addAttribute(i.code, "hreflang")}${addAttribute(i.title, "title")} data-astro-cid-lemdd452>${i.label}</a>`} ` })}`)} </nav>`;
}, "/home/user/project/clinic-aj/source/src/components/LangSwitch.astro", void 0);
var $$MobileMenu = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MobileMenu;
	const lang = getLang(Astro.url);
	const t = ui[lang];
	const nav = lang === "en" ? ui.en.nav.map((l) => ({
		...l,
		href: localize(l.href, "en")
	})) : mainNav;
	return renderTemplate`${maybeRenderHead($$result)}<div class="mmenu" id="mobile-menu" hidden data-astro-cid-xlat7obg> <div class="mmenu__overlay" data-menu-close data-astro-cid-xlat7obg></div> <aside class="mmenu__panel" role="dialog" aria-modal="true"${addAttribute(t.menu, "aria-label")} data-astro-cid-xlat7obg> <button class="mmenu__close" type="button"${addAttribute(t.closeMenu, "aria-label")} data-menu-close data-astro-cid-xlat7obg></button> <nav class="mmenu__nav" data-astro-cid-xlat7obg> ${nav.map((l) => renderTemplate`<a${addAttribute(l.href, "href")} data-menu-close data-astro-cid-xlat7obg>${l.label}</a>`)} </nav> ${renderComponent($$result, "LangSwitch", $$LangSwitch, {
		"class": "mmenu__lang",
		"data-astro-cid-xlat7obg": true
	})} <a class="mmenu__phone"${addAttribute(site.phone.href, "href")} data-astro-cid-xlat7obg>${site.phone.display}</a> <ul class="socials mmenu__socials" data-astro-cid-xlat7obg> <li data-astro-cid-xlat7obg><a${addAttribute(site.social.instagram, "href")} target="_blank" rel="noopener" aria-label="Instagram" data-astro-cid-xlat7obg><img${addAttribute(img("ig"), "src")} alt="" width="30" height="30" data-astro-cid-xlat7obg></a></li> <li data-astro-cid-xlat7obg><a${addAttribute(site.social.vk, "href")} target="_blank" rel="noopener"${addAttribute(t.vk, "aria-label")} data-astro-cid-xlat7obg><img${addAttribute(img("vk"), "src")} alt="" width="30" height="30" data-astro-cid-xlat7obg></a></li> <li data-astro-cid-xlat7obg><a${addAttribute(site.social.telegram, "href")} target="_blank" rel="noopener" aria-label="Telegram" data-astro-cid-xlat7obg><img${addAttribute(img("tg"), "src")} alt="" width="30" height="30" data-astro-cid-xlat7obg></a></li> <li data-astro-cid-xlat7obg><a class="mmenu__max"${addAttribute(site.social.max, "href")} target="_blank" rel="noopener" aria-label="MAX" data-astro-cid-xlat7obg>MAX</a></li> </ul> <a class="btn-outline mmenu__cta"${addAttribute(localize("/#contact", lang), "href")} data-menu-close data-astro-cid-xlat7obg>${t.book}</a> </aside> </div>${renderScript($$result, "/home/user/project/clinic-aj/source/src/components/MobileMenu.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/user/project/clinic-aj/source/src/components/MobileMenu.astro", void 0);
var $$CookieBanner = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CookieBanner;
	const t = ui[getLang(Astro.url)];
	return renderTemplate`${maybeRenderHead($$result)}<div class="cookie" id="cookie" role="region"${addAttribute(t.cookieRegion, "aria-label")} hidden data-astro-cid-hq3mgpmn> <p data-astro-cid-hq3mgpmn>${t.cookieText} <a href="/policy" data-astro-cid-hq3mgpmn>${t.cookiePolicy}</a>.</p> <button type="button" data-cookie-ok data-astro-cid-hq3mgpmn>${t.cookieOk}</button> </div>${renderScript($$result, "/home/user/project/clinic-aj/source/src/components/CookieBanner.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/user/project/clinic-aj/source/src/components/CookieBanner.astro", void 0);
// source/src/data/doctors.ts
var AJ = "Учебный центр A&J (ООО «Эстетика»), Мурманск";
var MMK = "Мурманский медицинский колледж";
var NURSE = "Медицинская сестра в косметологии";
var procedures = [
	{
		href: "/rf",
		label: "Игольчатый RF-лифтинг Morpheus 8"
	},
	{
		href: "/lumecca",
		label: "Фотоомоложение Lumecca"
	},
	{
		href: "/smas",
		label: "SMAS-лифтинг"
	},
	{
		href: "/konturnaya-plastika",
		label: "Контурная пластика"
	},
	{
		href: "/kollagenostimulyatory",
		label: "Коллагеностимуляторы"
	},
	{
		href: "/injections",
		label: "Инъекционная косметология"
	}
];
var doctors = [
	{
		slug: "rashitova-anna",
		name: "Рашитова Анна",
		specialties: []
	},
	{
		slug: "sokolec-yuliya",
		name: "Соколец Юлия Викторовна",
		group: "nurse",
		specialties: [NURSE],
		position: "Руководитель Учебного центра",
		lead: "Ведёт приём в клинике эстетической косметологии A&J в Мурманске и руководит Учебным центром.",
		photo: "doctorSokolec",
		education: [{
			title: MMK,
			year: "2018",
			text: "Сестринское дело, медицинская сестра"
		}],
		courses: [
			{
				title: `Профессиональная переподготовка «Сестринское дело в косметологии», ${MMK}, 288 ч`,
				year: "2018"
			},
			{
				title: "Аккредитация специалиста по специальности «Сестринское дело»",
				year: "2018"
			},
			{
				title: "Повышение квалификации «Сестринское дело в косметологии», ООО «Центр профессионального образования», Омск, 144 ч",
				year: "2020"
			}
		],
		services: [
			{
				href: "/estetica",
				label: "Эстетическая косметология"
			},
			{
				href: "/injections",
				label: "Инъекционная косметология"
			},
			{
				href: "/lazer",
				label: "Лазерная эпиляция"
			},
			{
				href: "/mediostar",
				label: "Лазер MeDioStar"
			},
			{
				href: "/lazer_aleksandrit",
				label: "Александритовый лазер IXTRON"
			},
			{
				href: "/lumecca",
				label: "Фотоомоложение Lumecca"
			},
			{
				href: "/heleo4",
				label: "LED-терапия Heleo4"
			},
			{
				href: "/micro",
				label: "Микротоковая терапия"
			},
			{
				href: "/lpg",
				label: "LPG-массаж"
			},
			{
				href: "/smas",
				label: "SMAS-лифтинг Liftera"
			},
			{
				href: "/clean",
				label: "Чистка лица и HydraFacial"
			},
			{
				href: "/estetica#peel",
				label: "Пилинги"
			},
			{
				href: "/intim-piling",
				label: "Интимный пилинг"
			},
			{
				href: "/massage",
				label: "Массаж лица и тела"
			},
			{
				href: "/plazma",
				label: "Плазмолифтинг"
			},
			{
				href: "/ozonoterapiya",
				label: "Озонотерапия"
			},
			{
				href: "/mezoterapiya",
				label: "Мезотерапия"
			},
			{
				href: "/biorevitalization",
				label: "Биоревитализация"
			},
			{
				href: "/hand-biorevitalization",
				label: "Биоревитализация рук"
			},
			{
				href: "/pedikur",
				label: "Подология и педикюр"
			},
			{
				href: "/orto",
				label: "Ортопедические стельки"
			},
			{
				href: "/permanent",
				label: "Перманентный макияж"
			},
			{
				href: "/education",
				label: "Учебный центр A&J: курсы"
			}
		]
	},
	{
		slug: "smykova-valeriya",
		name: "Смыкова Валерия Викторовна",
		group: "doctor",
		specialties: ["Врач-косметолог", "Врач-дерматовенеролог"],
		position: "Главный врач",
		practiceSince: 2014,
		photo: "doctorSmykova",
		about: [
			"Ведёт приём пациентов с 12 лет. Диагностика и лечение заболеваний кожи и волос, в том числе аллергических реакций, дерматитов, розацеа и купероза. Удаление новообразований кожи.",
			"Занимается контурной пластикой, коррекцией морщин и улучшением качества кожи. Из аппаратных методик — игольчатый RF-лифтинг Morpheus 8, фотоомоложение и коагуляция сосудов на IPL-системе Lumecca, SMAS-лифтинг, малоинвазивный RF-лифтинг FaceTite.",
			"Проводит биоармирование полимолочной кислотой, безоперационный лифтинг, коррекцию морщин и восполнение объёмов препаратами гидроксиапатита кальция (Радиесс) и другие инъекционные процедуры.",
			"Также имеет специальности «Анестезиология-реаниматология» и «Трансфузиология»."
		],
		education: [{
			title: "Курский государственный медицинский университет",
			year: "2014",
			text: "Лечебное дело, квалификация «Врач»"
		}, {
			title: "Российский университет дружбы народов им. Патриса Лумумбы",
			year: "2023",
			text: "Ординатура: дерматовенерология, врач-дерматовенеролог"
		}],
		courses: [
			{
				title: "Сертификат специалиста «Анестезиология-реаниматология», Санкт-Петербургский государственный педиатрический медицинский университет",
				year: "2015"
			},
			{
				title: "Профессиональная переподготовка «Трансфузиология», ПСПбГМУ им. И. П. Павлова, 502 ч",
				year: "2015"
			},
			{
				title: "Профессиональная переподготовка «Организация здравоохранения и общественное здоровье», АНО ДПО «Гуманитарно-технический институт»",
				year: "2019"
			},
			{
				title: "Профессиональная переподготовка «Косметология», АНО ДПО «Академия профессиональных стандартов», 576 ч",
				year: "2022"
			}
		],
		services: procedures,
		articles: [
			{
				href: "/blog-botulino",
				label: "Сколько держится ботулотоксин?"
			},
			{
				href: "/blog-lazer",
				label: "Почему нельзя пользоваться автозагаром перед лазерной эпиляцией?"
			},
			{
				href: "/blog-ems1",
				label: "Можно ли проходить процедуры на аппарате BTL EMSELLA при эндометриозе или аденомиозе?"
			}
		]
	},
	{
		slug: "borovkova-yuliya",
		name: "Боровкова (Чернова) Юлия Витальевна",
		group: "doctor",
		specialties: ["Врач-нейрохирург", "Косметолог"],
		practiceSince: 2017,
		photo: "doctorBorovkova",
		about: ["Ведёт приём пациентов с 12 лет. Занимается контурной пластикой, коррекцией морщин и улучшением качества кожи.", "Из аппаратных методик — игольчатый RF-лифтинг Morpheus 8, фотоомоложение и коагуляция сосудов на IPL-системе Lumecca, SMAS-лифтинг. Проводит биоармирование полимолочной кислотой, безоперационный лифтинг, коррекцию морщин, восполнение объёмов и другие инъекционные процедуры."],
		education: [{
			title: "Северный государственный медицинский университет, Архангельск",
			year: "2017",
			text: "Лечебное дело, врач-лечебник"
		}, {
			title: "Северный государственный медицинский университет, Архангельск",
			year: "2019",
			text: "Ординатура: нейрохирургия, врач-нейрохирург"
		}],
		services: procedures
	},
	{
		slug: "bordzilovskaya-elvira",
		name: "Бордзиловская Эльвира Владимировна",
		group: "doctor",
		specialties: ["Врач-дерматовенеролог"],
		photo: "doctorBordzilovskaya",
		education: [{
			title: "Петрозаводский государственный университет",
			year: "2019",
			text: "Лечебное дело, врач-лечебник"
		}, {
			title: "Уральский научно-исследовательский институт дерматовенерологии и иммунопатологии, Екатеринбург",
			year: "2026",
			text: "Ординатура: дерматовенерология, врач-дерматовенеролог"
		}]
	},
	{
		slug: "harinova-oksana",
		name: "Харинова Оксана Юрьевна",
		group: "nurse",
		specialties: [NURSE],
		practiceSince: 2012,
		photo: "doctorHarinova",
		education: [{
			title: "Кольский медицинский колледж, Апатиты",
			year: "2012",
			text: "Сестринское дело, медицинская сестра"
		}],
		courses: [{
			title: "Профессиональная переподготовка «Сестринское дело», Мурманский областной центр повышения квалификации специалистов здравоохранения",
			year: "2023"
		}, {
			title: `Профессиональная переподготовка «Сестринское дело в косметологии», ${AJ}, 288 ч`,
			year: "2023"
		}]
	},
	{
		slug: "kogut-natalya",
		name: "Когут Наталья Сергеевна",
		group: "nurse",
		specialties: [NURSE, "Массажист"],
		practiceSince: 2005,
		photo: "doctorKogut",
		education: [{
			title: MMK,
			year: "2005",
			text: "Сестринское дело, медицинская сестра"
		}],
		courses: [
			{
				title: `Медицинский массаж, ${MMK}`,
				year: "2005"
			},
			{
				title: `Профессиональная переподготовка «Сестринское дело в косметологии», ${AJ}, 288 ч`,
				year: "2024"
			},
			{ title: "Семинары «Косметический массаж лица», «Классический массаж. Баночный массаж», «Обёртывание»" }
		],
		services: [{
			href: "/massage",
			label: "Массаж лица и тела"
		}]
	},
	{
		slug: "pogorelova-yuliya",
		name: "Погорелова Юлия Евгеньевна",
		group: "nurse",
		specialties: [NURSE, "Косметик-эстетист"],
		practiceSince: 2021,
		photo: "doctorPogorelova",
		education: [{
			title: MMK,
			year: "2021",
			text: "Лечебное дело, фельдшер"
		}],
		courses: [
			{
				title: "Профессиональная подготовка «Косметик-эстетист», учебный центр «Профстудио» (ООО «Селена Норд»), 132 ч",
				year: "2021"
			},
			{
				title: "Курс «Школа инъекционных технологий»: мезотерапия, биоревитализация, 24 ч",
				year: "2021"
			},
			{
				title: `Профессиональная переподготовка «Сестринское дело в косметологии», ${AJ}, 288 ч`,
				year: "2023"
			}
		]
	},
	{
		slug: "agaeva-sevil",
		name: "Агаева Севиль Шаиговна",
		group: "nurse",
		specialties: [NURSE],
		practiceSince: 2022,
		photo: "doctorAgaeva",
		education: [{
			title: MMK,
			year: "2022",
			text: "Сестринское дело, медицинская сестра"
		}],
		courses: [{
			title: `Профессиональная переподготовка «Сестринское дело в косметологии», ${AJ}, 288 ч`,
			year: "2025"
		}]
	},
	{
		slug: "matveeva-nina",
		name: "Матвеева Нина Викторовна",
		group: "nurse",
		specialties: [NURSE, "Косметик-эстетист"],
		practiceSince: 2024,
		photo: "doctorMatveeva",
		education: [{
			title: MMK,
			year: "2024",
			text: "Сестринское дело"
		}],
		courses: [
			{
				title: "Профессиональная подготовка «Косметик-эстетист», учебный центр «Профстудио», 208 ч",
				year: "2020"
			},
			{
				title: `Профессиональная переподготовка «Сестринское дело в косметологии», ${AJ}, 288 ч`,
				year: "2024"
			},
			{
				title: "Курс «Школа инъекционных технологий»: мезотерапия, биоревитализация, 24 ч",
				year: "2024"
			}
		]
	},
	{
		slug: "veriya-yana",
		name: "Верия Яна Робертиновна",
		group: "nurse",
		specialties: [NURSE],
		photo: "doctorVeriya",
		education: [{
			title: "Петрозаводский базовый медицинский колледж",
			year: "2012",
			text: "Лечебное дело, фельдшер"
		}],
		courses: [
			{
				title: "Медицинский массаж, Петрозаводский базовый медицинский колледж",
				year: "2012"
			},
			{
				title: "Профессиональная переподготовка «Анестезиология и реаниматология», ЧОУ ДПО «Региональная академия делового образования», 432 ч",
				year: "2022"
			},
			{
				title: `Профессиональная переподготовка «Сестринское дело в косметологии», ${AJ}, 288 ч`,
				year: "2023"
			},
			{
				title: `Профессиональная переподготовка «Педагог дополнительного образования», ${AJ}, 520 ч`,
				year: "2023"
			}
		]
	},
	{
		slug: "duguzheva-irina",
		name: "Дугужева Ирина Расуловна",
		group: "nurse",
		specialties: [NURSE, "Нутрициолог"],
		photo: "doctorDuguzheva",
		education: [
			{
				title: MMK,
				year: "2019",
				text: "Акушерское дело"
			},
			{
				title: "Мурманский государственный технический университет",
				year: "2012",
				text: "Социальная работа"
			},
			{
				title: "Мурманский арктический университет",
				text: "Лечебное дело, обучается"
			}
		],
		courses: [
			{
				title: `Профессиональная переподготовка «Медицинская сестра в косметологии», ${MMK}`,
				year: "2019"
			},
			{
				title: "Профессиональная переподготовка «Функциональный нутрициолог», Институт функциональной интегративной диетологии и нутрициологии",
				year: "2022"
			},
			{
				title: "Профессиональная переподготовка «Специалист по практической и клинической нутрициологии», Институт функциональной интегративной диетологии и нутрициологии",
				year: "2023"
			},
			{
				title: "Профессиональная переподготовка «Сестринское дело», ООО «Институт дополнительного профессионального образования»",
				year: "2023"
			}
		]
	},
	{
		slug: "mingaleva-tatyana",
		name: "Мингалева Татьяна Николаевна",
		group: "nurse",
		specialties: [NURSE],
		photo: "doctorMingaleva",
		education: [{
			title: MMK,
			year: "2017",
			text: "Сестринское дело, медицинская сестра, диплом с отличием"
		}],
		courses: [{
			title: "Повышение квалификации «Актуальные вопросы косметологии. Топографо-анатомическое обоснование выполнения косметологических манипуляций на голове и шее», Медицинский университет «Реавиз», 72 ч",
			year: "2019"
		}, {
			title: "Повышение квалификации «Сестринское дело в косметологии», учебный центр «Центр развития», Санкт-Петербург, 144 ч",
			year: "2022"
		}]
	}
];
var doctorUrl = (d) => `/vrach-${d.slug}`;
/** Страница готова для поиска: есть специальность или подтверждённая должность */
var isIndexable = (d) => d.specialties.length > 0 || !!d.position;
/** «Косметолог, дерматолог» */
var specialtyLine = (d) => d.specialties.map((s, i) => i ? s.toLowerCase() : s).join(", ");
/** «Стаж 12 лет» по году начала практики; меньше MIN_EXPERIENCE_YEARS — не показываем */
function experience(d, now = /* @__PURE__ */ new Date()) {
	if (!d.practiceSince) return void 0;
	const n = now.getFullYear() - d.practiceSince;
	if (n < 9) return void 0;
	const m10 = n % 10, m100 = n % 100;
	return `Стаж ${n} ${m10 === 1 && m100 !== 11 ? "год" : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? "года" : "лет"}`;
}
// source/src/data/schema.ts
var SITE_URL = "https://clinic-aj.ru";
var abs = (path) => new URL(path, SITE_URL).href;
var CLINIC_ID = `${SITE_URL}/#clinic`;
var CLINIC_NAME = "Клиника эстетической косметологии A&J";
var PHONE = site.phone.href.replace("tel:", "");
var hours = {
	"@type": "OpeningHoursSpecification",
	dayOfWeek: [
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday",
		"Sunday"
	],
	opens: "09:00",
	closes: "21:00"
};
var postal = (address) => ({
	"@type": "PostalAddress",
	streetAddress: address.replace(/^Мурманск,\s*/, ""),
	addressLocality: "Мурманск",
	addressRegion: "Мурманская область",
	addressCountry: "RU"
});
/** Филиал: отдельная точка на карте (для локальной выдачи «… рядом», «… на Кольском»). Только факты из data/site.ts. */
var branchLd = (b, i) => ({
	"@type": "MedicalClinic",
	"@id": `${SITE_URL}/#branch-${i + 1}`,
	name: `${CLINIC_NAME} — ${b.address.replace(/^Мурманск,\s*/, "").replace(/,\s*\d+\s*этаж.*$/, "")}`,
	url: `${SITE_URL}/`,
	telephone: PHONE,
	image: abs("/images/og.jpg"),
	address: postal(b.address),
	...b.coords ? { geo: {
		"@type": "GeoCoordinates",
		latitude: b.coords[0],
		longitude: b.coords[1]
	} } : {},
	...b.yandex ? { hasMap: b.yandex } : {},
	openingHoursSpecification: hours,
	parentOrganization: { "@id": CLINIC_ID },
	sameAs: [b.yandex, b.twogis?.replace(/\/tab\/reviews$/, "")].filter(Boolean)
});
/** Клиника (сеть из трёх филиалов): на всех страницах через layouts/Base.astro. Данные — data/site.ts */
var clinicLd = () => ({
	"@type": "MedicalClinic",
	"@id": CLINIC_ID,
	name: CLINIC_NAME,
	alternateName: [
		"A&J",
		"Клиника A&J",
		"Эй энд Джей"
	],
	legalName: site.legalName,
	taxID: site.inn,
	url: `${SITE_URL}/`,
	telephone: PHONE,
	logo: abs("/images/logo.webp"),
	image: abs("/images/og.jpg"),
	description: "Клиника эстетической косметологии и дерматологии в Мурманске: аппаратная и инъекционная косметология, лазерная эпиляция, эстетические процедуры, подология, перманентный макияж, учебный центр.",
	medicalSpecialty: "Dermatologic",
	isAcceptingNewPatients: true,
	openingHoursSpecification: hours,
	address: addresses.map(postal),
	areaServed: {
		"@type": "City",
		name: "Мурманск"
	},
	department: site.branches.map(branchLd),
	sameAs: [
		site.social.vk,
		site.social.telegram,
		site.prodoctorovUrl
	]
});
/** Ссылка на клинику внутри другой разметки */
var clinicRef = {
	"@type": "MedicalClinic",
	"@id": CLINIC_ID,
	name: CLINIC_NAME,
	url: `${SITE_URL}/`
};
var breadcrumbsLd = (items) => ({
	"@context": "https://schema.org",
	"@type": "BreadcrumbList",
	itemListElement: items.map((x, i) => ({
		"@type": "ListItem",
		position: i + 1,
		name: x.name,
		item: abs(x.href)
	}))
});
/** Врач: Person с должностью и специальностями, работает в клинике, профиль на ПроДокторов — в sameAs */
function doctorLd(d, photoUrl) {
	const url = abs(doctorUrl(d));
	const isPhysician = d.specialties.some((s) => /врач|дерматолог/i.test(s));
	return {
		"@type": isPhysician ? ["Person", "Physician"] : "Person",
		...isPhysician && /дерматолог/i.test(d.specialties.join(" ")) ? { medicalSpecialty: "Dermatologic" } : {},
		"@id": `${url}#doctor`,
		name: d.name,
		url,
		...photoUrl ? { image: abs(photoUrl) } : {},
		jobTitle: d.position ?? (d.specialties[0] || void 0),
		...d.specialties.length ? { hasOccupation: d.specialties.map((s) => ({
			"@type": "Occupation",
			name: s
		})) } : {},
		...d.education?.length ? { alumniOf: d.education.map((e) => ({
			"@type": "EducationalOrganization",
			name: e.title
		})) } : {},
		worksFor: clinicRef,
		...d.prodoctorovUrl ? { sameAs: [d.prodoctorovUrl] } : {}
	};
}
var $$Base = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Base;
	const { title, description, ogTitle = title, ogDescription = description, ogImage, ogImageAlt, ogType = "website", noindex = false, jsonLd } = Astro.props;
	const extraLd = jsonLd ? Array.isArray(jsonLd) ? jsonLd : [jsonLd] : [];
	const lang = getLang(Astro.url);
	const alt = alternates(Astro.url);
	const selfPath = lang === "en" ? alt.en ?? alt.ru : alt.ru;
	const canonical = new URL(selfPath, Astro.site).href;
	const hreflang = alt.en ? [
		{
			lang: "ru",
			href: new URL(alt.ru, Astro.site).href
		},
		{
			lang: "en",
			href: new URL(alt.en, Astro.site).href
		},
		{
			lang: "x-default",
			href: new URL(alt.ru, Astro.site).href
		}
	] : [];
	const en = lang === "en";
	const og = ogImage ?? new URL(img("og"), Astro.site).href;
	const isHome = alt.slug === "";
	const robots = noindex || false ? "noindex, nofollow" : "index, follow, max-image-preview:large";
	const hasGtEesti = existsSync(join(process.cwd(), "public", "fonts"));
	const gtEestiCss = [
		["Thin", 100],
		["UltraLight", 200],
		["Light", 300],
		["Regular", 400],
		["Medium", 500]
	].map(([n, w]) => `@font-face{font-family:'GT Eesti Pro';src:url('/fonts/GTEestiPro-${n}.woff2') format('woff2');font-weight:${w};font-display:swap}`).join("");
	const websiteLd = {
		"@context": "https://schema.org",
		"@type": "WebSite",
		"@id": `${SITE_URL}/#website`,
		name: en ? "A&J Clinic" : "Клиника A&J",
		alternateName: en ? "A&J Aesthetic Cosmetology Clinic" : "Клиника эстетической косметологии A&J",
		url: en ? `${SITE_URL}/en/` : `${SITE_URL}/`,
		inLanguage: lang,
		publisher: { "@id": CLINIC_ID }
	};
	const ld = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
	return renderTemplate`<html${addAttribute(lang, "lang")}${addAttribute(noindex ? "" : void 0, "data-page-noindex")}> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots"${addAttribute(robots, "content")}><meta name="format-detection" content="telephone=no"><title>${title}</title><meta name="description"${addAttribute(description, "content")}><link rel="canonical"${addAttribute(canonical, "href")}>${hreflang.map((h) => renderTemplate`<link rel="alternate"${addAttribute(h.lang, "hreflang")}${addAttribute(h.href, "href")}>`)}<meta name="theme-color" content="#F1EAE0"><link rel="preload"${addAttribute(jost_cyrillic_200_normal_default, "href")} as="font" type="font/woff2" crossorigin><link rel="preload"${addAttribute(commissioner_cyrillic_300_normal_default, "href")} as="font" type="font/woff2" crossorigin>${hasGtEesti && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${unescapeHTML(`<style>${gtEestiCss}</style>`)}` })}`}${hasGtEesti && renderTemplate`<script>
        document.fonts && document.fonts.load('200 16px "GT Eesti Pro"').then(function (f) {
          if (f.length) document.documentElement.classList.add('gt-eesti');
        });
      <\/script>`}<meta property="og:type"${addAttribute(ogType, "content")}><meta property="og:site_name"${addAttribute(en ? "A&J Clinic" : "Клиника A&J", "content")}><meta property="og:locale"${addAttribute(en ? "en_US" : "ru_RU", "content")}>${alt.en && renderTemplate`<meta property="og:locale:alternate"${addAttribute(en ? "ru_RU" : "en_US", "content")}>`}<meta property="og:url"${addAttribute(canonical, "content")}><meta property="og:title"${addAttribute(ogTitle, "content")}><meta property="og:description"${addAttribute(ogDescription, "content")}><meta property="og:image"${addAttribute(og, "content")}>${!ogImage && renderTemplate`<meta property="og:image:width" content="1200">`}${!ogImage && renderTemplate`<meta property="og:image:height" content="985">`}<meta property="og:image:alt"${addAttribute(ogImageAlt ?? (ogImage ? ogTitle : en ? "A&J aesthetic cosmetology clinic logo" : "Логотип клиники эстетической косметологии A&J"), "content")}><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" type="image/png" sizes="96x96"${addAttribute(img("favicon"), "href")}><link rel="apple-touch-icon"${addAttribute(img("appleIcon"), "href")}><script type="application/ld+json">${unescapeHTML(ld({
		"@context": "https://schema.org",
		...clinicLd()
	}))}<\/script>${isHome && renderTemplate`<script type="application/ld+json">${unescapeHTML(ld(websiteLd))}<\/script>`}${extraLd.map((x) => renderTemplate`<script type="application/ld+json">${unescapeHTML(ld(x))}<\/script>`)}<link rel="stylesheet" href="/a11y.css?v=2"><script>
      try { var a = JSON.parse(localStorage.getItem('aj-a11y') || '{}'); if (a.on) { var h = document.documentElement; h.classList.add('a11y'); h.setAttribute('data-a11y-size', a.size || 1); h.setAttribute('data-a11y-theme', a.theme || 'bw'); if (a.img === false) h.classList.add('a11y-noimg'); } } catch (e) {}
    <\/script>${renderHead($$result)}</head> <body> ${renderSlot($$result, $$slots["default"])} ${renderComponent($$result, "MobileMenu", $$MobileMenu, {})} ${renderComponent($$result, "CookieBanner", $$CookieBanner, {})} <!-- Версия для слабовидящих: кнопка с глазом в шапке, панель и настройки — public/a11y.js --> <script src="/a11y.js?v=4" defer><\/script> <!-- Яндекс.Метрика (с задержкой 2 с, как было на Тильде) --> <script>(function(){${defineScriptVars({ id: site.metrikaId })}
      window.METRIKA_ID = id;
      setTimeout(function () {
        (function (m, e, t, r, i, k, a) {
          m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
          m[i].l = 1 * new Date();
          k = e.createElement(t); a = e.getElementsByTagName(t)[0];
          k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
        })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');
        ym(id, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
      }, 2000);
    })();<\/script> <noscript><div><img${addAttribute(`https://mc.yandex.ru/watch/${site.metrikaId}`, "src")} style="position:absolute; left:-9999px;" alt=""></div></noscript> </body> </html>`;
}, "/home/user/project/clinic-aj/source/src/layouts/Base.astro", void 0);
var $$SiteSearch = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SiteSearch;
	const { class: cls = "", id = "site-search", placeholder = "Найти процедуру, аппарат или врача", placeholderShort = "Процедура, аппарат или врач" } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<form${addAttribute(["ssearch", cls], "class:list")} role="search" data-site-search autocomplete="off" action="#"> <label class="visually-hidden"${addAttribute(id, "for")}>Поиск по сайту</label> <div class="ssearch__field"> <svg class="ssearch__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"> <circle cx="10.5" cy="10.5" r="6.5"></circle> <path d="M15.5 15.5L21 21" stroke-linecap="round"></path> </svg> <input${addAttribute(id, "id")} class="ssearch__input" type="search" enterkeyhint="search"${addAttribute(placeholder, "placeholder")}${addAttribute(placeholderShort !== placeholder ? placeholderShort : void 0, "data-placeholder-short")} role="combobox" aria-autocomplete="list" aria-expanded="false"${addAttribute(`${id}-list`, "aria-controls")} data-search-input> <button class="ssearch__clear" type="button" aria-label="Очистить поиск" hidden data-search-clear> <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke-linecap="round"></path></svg> </button> </div> <div class="ssearch__panel" hidden data-search-panel> <div class="ssearch__hint" hidden data-search-hint> <p class="ssearch__label">Часто ищут</p> <ul class="ssearch__chips" data-search-popular></ul> </div> <ul class="ssearch__list"${addAttribute(`${id}-list`, "id")} role="listbox" aria-label="Результаты поиска" data-search-list></ul> <div class="ssearch__empty" hidden data-search-empty> <p>По запросу «<span data-search-empty-q></span>» ничего не нашли.</p> <p>Позвоните <a${addAttribute(site.phone.href, "href")}>${site.phone.display}</a> или <a${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener">запишитесь онлайн</a>: администратор подскажет процедуру.</p> </div> </div> <p class="visually-hidden" aria-live="polite" data-search-status></p> </form> <script src="/search.js?v=5" defer><\/script>`;
}, "/home/user/project/clinic-aj/source/src/components/SiteSearch.astro", void 0);
var $$Header = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Header;
	const lang = getLang(Astro.url);
	const t = ui[lang];
	const { search: searchProp = true } = Astro.props;
	const search = searchProp && lang === "ru";
	const nav = lang === "en" ? ui.en.nav.map((l) => ({
		...l,
		href: localize(l.href, "en")
	})) : mainNav;
	const homeHref = lang === "en" ? "/en/" : "/";
	return renderTemplate`${maybeRenderHead($$result)}<header${addAttribute(["header container", search && "header--search"], "class:list")} data-astro-cid-nen7h5rs> <a class="header__logo"${addAttribute(homeHref, "href")}${addAttribute(t.home, "aria-label")} data-astro-cid-nen7h5rs> <img${addAttribute(img("logo"), "src")}${addAttribute(t.logoAlt, "alt")} width="172" height="64" data-astro-cid-nen7h5rs> </a> <nav class="header__nav"${addAttribute(t.mainMenu, "aria-label")} data-astro-cid-nen7h5rs> ${nav.map((l) => renderTemplate`<a${addAttribute(l.href, "href")} data-astro-cid-nen7h5rs>${l.label}</a>`)} <a class="header__cta"${addAttribute(localize("/#contact", lang), "href")} data-astro-cid-nen7h5rs>${t.book}</a> </nav> <a class="header__phone"${addAttribute(site.phone.href, "href")} data-astro-cid-nen7h5rs>${site.phone.display}</a> ${renderComponent($$result, "LangSwitch", $$LangSwitch, {
		"class": "header__lang",
		"data-astro-cid-nen7h5rs": true
	})} ${search && renderTemplate`<button class="header__search-btn" type="button" aria-label="Поиск по сайту" title="Поиск по сайту" aria-expanded="false" aria-controls="hsearch" data-hsearch-open data-astro-cid-nen7h5rs> <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" data-astro-cid-nen7h5rs><circle cx="10.5" cy="10.5" r="6.5" data-astro-cid-nen7h5rs></circle><path d="M15.5 15.5L21 21" stroke-linecap="round" data-astro-cid-nen7h5rs></path></svg> </button>`} <!-- Версия для слабовидящих: та же кнопка возвращает обычную версию (public/a11y.js, a11y.css) --> <button class="a11y-btn" type="button" data-a11y-toggle${addAttribute(t.a11y, "aria-label")}${addAttribute(t.a11y, "title")} data-astro-cid-nen7h5rs> <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-nen7h5rs><path d="M1.5 12S5.5 4.5 12 4.5 22.5 12 22.5 12 18.5 19.5 12 19.5 1.5 12 1.5 12z" data-astro-cid-nen7h5rs></path><circle cx="12" cy="12" r="3.2" data-astro-cid-nen7h5rs></circle></svg> <span class="a11y-btn__text" data-astro-cid-nen7h5rs>${t.a11yShort}</span> </button> <button class="header__burger" type="button"${addAttribute(t.openMenu, "aria-label")} aria-controls="mobile-menu" aria-expanded="false" data-menu-open data-astro-cid-nen7h5rs> <span data-astro-cid-nen7h5rs></span><span data-astro-cid-nen7h5rs></span><span data-astro-cid-nen7h5rs></span> </button> </header> <!-- Вне <header>: у шапки свой z-index, строка должна быть поверх всей страницы --> ${search && renderTemplate`<div class="hsearch" id="hsearch" hidden data-hsearch data-astro-cid-nen7h5rs> <div class="hsearch__backdrop" data-hsearch-close data-astro-cid-nen7h5rs></div> <div class="hsearch__bar" data-astro-cid-nen7h5rs> <div class="container hsearch__inner" data-astro-cid-nen7h5rs> ${renderComponent($$result, "SiteSearch", $$SiteSearch, {
		"class": "ssearch--compact",
		"id": "site-search-top",
		"placeholder": "Процедура, аппарат или врач",
		"data-astro-cid-nen7h5rs": true
	})} <button class="hsearch__close" type="button" aria-label="Закрыть поиск" data-hsearch-close data-astro-cid-nen7h5rs> <svg width="16" height="16" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true" data-astro-cid-nen7h5rs><path d="M2 2l10 10M12 2L2 12" stroke-linecap="round" data-astro-cid-nen7h5rs></path></svg> </button> </div> </div> </div>`} ${search && renderTemplate`<script>
    (() => {
      const box = document.querySelector('[data-hsearch]');
      const btn = document.querySelector('[data-hsearch-open]');
      if (!box || !btn) return;
      const input = box.querySelector('[data-search-input]');
      const toggle = (on) => {
        box.hidden = !on;
        btn.setAttribute('aria-expanded', String(on));
        document.documentElement.classList.toggle('hsearch-open', on);
        if (on) input.focus();
        else btn.focus();
      };
      btn.addEventListener('click', () => toggle(box.hidden));
      box.querySelectorAll('[data-hsearch-close]').forEach((el) => el.addEventListener('click', () => toggle(false)));
      // Esc: сначала search.js закрывает список, следующий Esc — закрывает строку
      let listWasOpen = false;
      input.addEventListener('keydown', (e) => { if (e.key === 'Escape') listWasOpen = !box.querySelector('[data-search-panel]').hidden; }, true);
      document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || box.hidden) return;
        if (listWasOpen) { listWasOpen = false; return; }
        toggle(false);
      });
    })();
  <\/script>`}`;
}, "/home/user/project/clinic-aj/source/src/components/Header.astro", void 0);
var $$Socials = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Socials;
	const { variant = "dark", size = 36, gap = 24, class: cls } = Astro.props;
	const icons = variant === "dark" ? {
		ig: img("ig"),
		vk: img("vk"),
		tg: img("tg")
	} : {
		ig: img("aboutIg"),
		vk: img("aboutVk"),
		tg: img("aboutTg")
	};
	const items = [
		{
			href: site.social.instagram,
			src: icons.ig,
			label: "Instagram"
		},
		{
			href: site.social.vk,
			src: icons.vk,
			label: ui[getLang(Astro.url)].vk
		},
		{
			href: site.social.telegram,
			src: icons.tg,
			label: "Telegram"
		}
	];
	return renderTemplate`${maybeRenderHead($$result)}<ul${addAttribute(["socials", cls], "class:list")}${addAttribute(`gap:${gap}px`, "style")}> ${items.map((i) => renderTemplate`<li> <a${addAttribute(i.href, "href")} target="_blank" rel="noopener"${addAttribute(i.label, "aria-label")}> <img${addAttribute(i.src, "src")} alt=""${addAttribute(size, "width")}${addAttribute(size, "height")} loading="lazy"> </a> </li>`)} </ul>`;
}, "/home/user/project/clinic-aj/source/src/components/Socials.astro", void 0);
var $$Footer = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Footer;
	const lang = getLang(Astro.url);
	const t = ui[lang];
	const nav = lang === "en" ? ui.en.footerNav.map((l) => ({
		...l,
		href: localize(l.href, "en")
	})) : [
		{
			label: "Услуги",
			href: "/#uslugi"
		},
		{
			label: "О клинике",
			href: "/#about"
		},
		{
			label: "Наши врачи",
			href: "/vrachi"
		},
		{
			label: "Памятки пациентам",
			href: "/instructions"
		},
		{
			label: "Пациентам из других городов",
			href: "/medicinskiy-turizm"
		},
		{
			label: "Учебный центр",
			href: "/education"
		},
		{
			label: "Задать вопрос",
			href: "/#contact",
			underline: true
		}
	];
	const legal = lang === "en" ? legalLinks.map((l) => ({
		...l,
		label: legalLabelsEn[l.href] ?? l.label
	})) : legalLinks;
	return renderTemplate`${maybeRenderHead($$result)}<footer class="footer" data-astro-cid-jo6i4kqk> <div class="container footer__grid" data-astro-cid-jo6i4kqk> <div class="footer__brand" data-astro-cid-jo6i4kqk> <a${addAttribute(lang === "en" ? "/en/" : "/", "href")}${addAttribute(t.home, "aria-label")} data-astro-cid-jo6i4kqk> <img${addAttribute(img("footerLogo"), "src")}${addAttribute(t.footerLogoAlt, "alt")} width="160" height="117" loading="lazy" data-astro-cid-jo6i4kqk> </a> ${renderComponent($$result, "Socials", $$Socials, {
		"size": 30,
		"gap": 20,
		"class": "footer__socials",
		"data-astro-cid-jo6i4kqk": true
	})} <p class="footer__note" data-astro-cid-jo6i4kqk>${t.footerNote}</p> </div> <nav class="footer__nav"${addAttribute(t.sections, "aria-label")} data-astro-cid-jo6i4kqk> ${nav.map((l) => renderTemplate`<a${addAttribute({ "is-underlined": l.underline }, "class:list")}${addAttribute(l.href, "href")} data-astro-cid-jo6i4kqk>${l.label}</a>`)} </nav> <div class="footer__legal" data-astro-cid-jo6i4kqk> <nav${addAttribute(t.documents, "aria-label")} data-astro-cid-jo6i4kqk> ${legal.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}${addAttribute(lang === "en" ? "ru" : void 0, "hreflang")} data-astro-cid-jo6i4kqk>${l.label}</a>`)} </nav> <p class="footer__dev" data-astro-cid-jo6i4kqk> <a${addAttribute(site.developer.url, "href")} target="_blank" rel="noopener" data-astro-cid-jo6i4kqk>${lang === "en" ? t.developer : site.developer.label}</a> <img${addAttribute(img("developer"), "src")} alt="" width="81" height="81" loading="lazy" data-astro-cid-jo6i4kqk> </p> </div> </div> </footer>`;
}, "/home/user/project/clinic-aj/source/src/components/Footer.astro", void 0);
export { renderScript as C, __exportAll as E, site as S, createComponent as T, getLang as _, $$Base as a, branchUrl as b, breadcrumbsLd as c, doctorUrl as d, doctors as f, branchAddressEn as g, specialtyLine as h, $$SiteSearch as i, clinicRef as l, isIndexable as m, $$Socials as n, CLINIC_ID as o, experience as p, $$Header as r, abs as s, $$Footer as t, doctorLd as u, scheduleEn as v, createAstro as w, legalLinks as x, img as y };
