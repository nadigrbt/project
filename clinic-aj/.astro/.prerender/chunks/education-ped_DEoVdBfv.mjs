import { E as __exportAll, T as createComponent } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$CoursePage } from "./CoursePage_Cg5qJEZm.mjs";
// source/src/pages/education-ped.astro
var education_ped_exports = /* @__PURE__ */ __exportAll({
	default: () => $$EducationPed,
	file: () => $$file,
	url: () => $$url
});
var $$EducationPed = createComponent(($$result, $$props, $$slots) => {
	const benefits = [
		{
			title: "Очно",
			text: "Лекции и практика проходят в клинике."
		},
		{
			title: "Модели от клиники",
			text: "Практика на моделях, которых предоставляет клиника."
		},
		{
			title: "Группа до 2 человек",
			text: "Преподаватель уделяет внимание каждому."
		},
		{
			title: "Свидетельство",
			text: "Государственного образца, вносится в реестр."
		}
	];
	const facts = [
		{
			value: "30%",
			text: "теории — лекции очно"
		},
		{
			value: "70%",
			text: "практики на моделях"
		},
		{
			value: "до 2",
			text: "человек в группе"
		}
	];
	const photos = [
		{
			key: "eduPed1",
			alt: "Практика: работа со стопой"
		},
		{
			key: "eduPed2",
			alt: "Аппаратная обработка стоп"
		},
		{
			key: "eduPed3",
			alt: "Кабинет подологии клиники A&J"
		}
	];
	const faq = [
		{
			q: "Какой документ выдают?",
			a: "Официальное свидетельство о профессии государственного образца, сведения о нём вносятся в реестр."
		},
		{
			q: "Как проходит практика?",
			a: "Очно, с моделями от клиники: проблемные стопы, эстетический педикюр, подология."
		},
		{
			q: "Сколько человек в группе?",
			a: "До двух человек, поэтому преподаватель может уделить достаточно внимания каждому."
		}
	];
	return renderTemplate`${renderComponent($$result, "CoursePage", $$CoursePage, {
		"metaTitle": "Курсы педикюра с основами подологии в Мурманске — учебный центр A&J",
		"description": "Курс «Базовый педикюр с введением в подологию» в учебном центре клиники A&J: очно, 70% практики на моделях, группа до 2 человек, свидетельство о профессии.",
		"crumb": "Базовый педикюр с введением в подологию",
		"title": "Базовый педикюр",
		"subtitle": "с введением в подологию",
		"lead": "На базе клиники эстетической косметологии A&J можно пройти обучение по программе «Базовый педикюр с введением в подологию». По окончании выдаётся официальное свидетельство о профессии государственного образца, сведения вносятся в реестр.",
		"benefits": benefits,
		"facts": facts,
		"photos": [...photos],
		"faq": faq
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="cs-results bio-results"> <div class="container cs-results__inner"> <div> <h2 class="cs-results__title">Что отрабатывают на практике</h2> <p class="cs-results__note">Курс даёт знания и навыки для работы мастером педикюра с погружением в подологию. Всё обучение проходит очно, с моделями от клиники.</p> </div> <ul class="cs-results__list"> <li>Проблемные стопы</li> <li>Эстетический педикюр</li> <li>Подология</li> </ul> </div> </section> ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/education-ped.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/education-ped.astro";
var $$url = "/education-ped.html";
// \0virtual:astro:page:src/pages/education-ped@_@astro
var page = () => education_ped_exports;
export { page };
