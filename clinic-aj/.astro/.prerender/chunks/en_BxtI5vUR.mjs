import { E as __exportAll, S as site, T as createComponent, a as $$Base, t as $$Footer, v as scheduleEn } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { a as $$Hero, i as $$Promo, n as $$Education, r as $$Services, t as $$Gallery } from "./Gallery_B91sfmEz.mjs";
import { t as $$About } from "./About_DgiAxMeP.mjs";
import { t as $$Contacts } from "./Contacts_DL_IW892.mjs";
import { t as $$Faq } from "./Faq_C0z95gw1.mjs";
// source/src/pages/en/index.astro
var en_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const faq = [
		{
			q: "Where is A&J clinic located in Murmansk?",
			a: "The clinic has three branches: 28 Karla Libknekhta St (4th floor, office 411), 5/23 Vorovskogo St (4th floor, office 413) and 97/3 Kolsky Ave. You can find them on the map in the Contacts section at the bottom of the page."
		},
		{
			q: "What are the clinic’s opening hours?",
			a: `${scheduleEn}.`
		},
		{
			q: "How do I book an appointment?",
			a: "Online via the “Book online” button or by phone at 78-70-30. The administrator will help you choose a procedure, a specialist and a convenient branch."
		},
		{
			q: "Does the clinic have a medical licence?",
			a: `Yes. Estetika LLC (A&J clinic) operates under medical licence No. ${site.license}.`,
			links: [{
				href: "/license",
				label: "Clinic licence (in Russian)"
			}]
		},
		{
			q: "What services does the clinic offer?",
			a: "Device-based and injectable cosmetology, laser hair removal, aesthetic cosmetology (facial cleansing, peels, massage), pelvic floor muscle strengthening on the BTL Emsella chair, permanent make-up, ear piercing, podology and pedicure, custom orthopaedic insoles. Detailed service pages are in Russian for now.",
			links: [
				{
					href: "/cosmetology",
					label: "Device-based cosmetology"
				},
				{
					href: "/injections",
					label: "Injectable cosmetology"
				},
				{
					href: "/lazer",
					label: "Laser hair removal"
				},
				{
					href: "/estetica",
					label: "Aesthetic cosmetology"
				},
				{
					href: "/pedikur",
					label: "Podology"
				},
				{
					href: "/orto",
					label: "Orthopaedic insoles"
				},
				{
					href: "/vrachi",
					label: "Clinic doctors"
				}
			]
		},
		{
			q: "Can I train at the clinic?",
			a: "Yes, the clinic runs a training centre with courses for aesthetic cosmetologists, nursing in cosmetology, pedicure with an introduction to podology, and a course for manicurists. Courses are taught in Russian.",
			links: [{
				href: "/education",
				label: "Training centre"
			}]
		}
	];
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {
		"title": "A&J Aesthetic Cosmetology and Dermatology Clinic in Murmansk",
		"description": "A&J clinic in Murmansk: medical licence, medically trained specialists, modern devices and certified products. Three locations in Murmansk. Booking: 78-70-30",
		"ogTitle": "A&J medical clinic and aesthetic cosmetology in Murmansk",
		"ogDescription": "Medicine and cosmetology in Murmansk. Medically trained specialists. Licensed modern equipment"
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<main> ${renderComponent($$result, "Hero", $$Hero, {})} ${renderComponent($$result, "Promo", $$Promo, {})} ${renderComponent($$result, "Services", $$Services, {})} ${renderComponent($$result, "Education", $$Education, {})} ${renderComponent($$result, "Gallery", $$Gallery, {})} ${renderComponent($$result, "About", $$About, {})} ${renderComponent($$result, "Faq", $$Faq, {
		"items": faq,
		"eyebrow": "Questions and answers",
		"title": "Frequently asked questions"
	})} ${renderComponent($$result, "Contacts", $$Contacts, {})} </main> ${renderComponent($$result, "Footer", $$Footer, {})} ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/en/index.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/en/index.astro";
var $$url = "/en.html";
export { $$Index as default, $$file as file, en_exports as t, $$url as url };
