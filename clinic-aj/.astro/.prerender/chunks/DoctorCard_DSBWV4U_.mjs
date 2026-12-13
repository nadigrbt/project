import { T as createComponent, d as doctorUrl, h as specialtyLine, p as experience, w as createAstro, y as img } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
// source/src/components/DoctorCard.astro
createAstro("https://clinic-aj.ru");
var $$DoctorCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DoctorCard;
	const { doctor: d, headingLevel = "h2" } = Astro.props;
	const H = headingLevel;
	const initials = d.name.split(" ").filter((w) => !w.startsWith("(")).slice(0, 2).map((w) => w[0]).join("");
	const photo = d.photo ? img(d.photo) : void 0;
	const spec = specialtyLine(d);
	const exp = experience(d);
	return renderTemplate`${maybeRenderHead($$result)}<li class="dc" data-astro-cid-ikxs3v7z> <a class="dc__link"${addAttribute(doctorUrl(d), "href")} data-astro-cid-ikxs3v7z> <span class="dc__photo" data-astro-cid-ikxs3v7z> ${photo ? renderTemplate`<img${addAttribute(photo, "src")}${addAttribute(`${d.name}${spec ? `, ${spec.toLowerCase()}` : ""} — клиника A&J, Мурманск`, "alt")} width="400" height="500" loading="lazy" data-astro-cid-ikxs3v7z>` : renderTemplate`<span class="dc__initials" aria-hidden="true" data-astro-cid-ikxs3v7z>${initials}</span>`} </span> ${renderComponent($$result, "H", H, {
		"class": "dc__name",
		"data-astro-cid-ikxs3v7z": true
	}, { "default": ($$result) => renderTemplate`${d.name}` })} ${d.position && renderTemplate`<span class="dc__pos" data-astro-cid-ikxs3v7z>${d.position}</span>`} ${spec && renderTemplate`<span class="dc__spec" data-astro-cid-ikxs3v7z>${spec}</span>`} ${exp && renderTemplate`<span class="dc__exp" data-astro-cid-ikxs3v7z>${exp}</span>`} <span class="dc__more" data-astro-cid-ikxs3v7z>Подробнее →</span> </a> </li>`;
}, "/home/user/project/clinic-aj/source/src/components/DoctorCard.astro", void 0);
export { $$DoctorCard as t };
