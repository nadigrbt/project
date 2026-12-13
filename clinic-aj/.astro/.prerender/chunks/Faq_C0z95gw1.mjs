import { T as createComponent, w as createAstro } from "./Footer_DcLxRKSq.mjs";
import { f as renderTemplate, h as addAttribute, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
// source/src/components/Faq.astro
createAstro("https://clinic-aj.ru");
var $$Faq = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Faq;
	const { items, eyebrow = "Вопросы и ответы", title = "Что обычно спрашивают" } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<section class="container in-faq" data-astro-cid-hemr5th4> <p class="faq-eyebrow" data-astro-cid-hemr5th4>${eyebrow}</p> <h2 class="faq-title" data-astro-cid-hemr5th4>${title}</h2> <div class="in-faq__list" data-astro-cid-hemr5th4> ${items.map((f, i) => renderTemplate`<details${addAttribute(i === 0, "open")} data-astro-cid-hemr5th4> <summary data-astro-cid-hemr5th4>${f.q}</summary> <p data-astro-cid-hemr5th4>${f.a}</p> ${f.links?.length ? renderTemplate`<p class="faq-links" data-astro-cid-hemr5th4> ${f.links.map((l) => renderTemplate`<a${addAttribute(l.href, "href")} data-astro-cid-hemr5th4>${l.label} →</a>`)} </p>` : null} </details>`)} </div> </section>`;
}, "/home/user/project/clinic-aj/source/src/components/Faq.astro", void 0);
export { $$Faq as t };
