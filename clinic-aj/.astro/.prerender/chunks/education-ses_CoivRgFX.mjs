import { E as __exportAll, T as createComponent } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$CoursePage } from "./CoursePage_Cg5qJEZm.mjs";
// source/src/pages/education-ses.astro
var education_ses_exports = /* @__PURE__ */ __exportAll({
	default: () => $$EducationSes,
	file: () => $$file,
	url: () => $$url
});
var $$EducationSes = createComponent(($$result, $$props, $$slots) => {
	const benefits = [
		{
			title: "Переподготовка",
			text: "Профессиональная переподготовка."
		},
		{
			title: "Диплом",
			text: "Диплом государственного образца."
		},
		{
			title: "Для медсестёр",
			text: "Работа медицинской сестры в косметологии."
		},
		{
			title: "На базе клиники",
			text: "Обучение в клинике эстетической косметологии A&J."
		}
	];
	const facts = [
		{
			value: "Диплом",
			text: "государственного образца по окончании"
		},
		{
			value: "9",
			text: "видов косметологических процедур в программе"
		},
		{
			value: "8",
			text: "изучаемых предметов"
		}
	];
	const procedures = [
		"Инъекционные методики",
		"Аппаратные методики",
		"Массажи лица и тела",
		"Косметический комплексный уход",
		"Процедуры по уходу за бровями и ресницами",
		"Химические пилинги",
		"Чистки (механические, аппаратные и комбинированные)",
		"Депиляция (шугаринг, ваксинг)",
		"Маникюр и педикюр"
	];
	const subjects = [
		"Организационно-правовые основы деятельности сестринского персонала",
		"Профессиональные стандарты в сфере здравоохранения",
		"История развития сестринского дела",
		"Теория и философия сестринского дела, стандарты медицинской помощи",
		"Особенности организации лекарственного обеспечения в системе медико-санитарной помощи",
		"Сестринская помощь в косметологии",
		"Особенности организации и оказания сестринской помощи в косметологии",
		"Современные сестринские технологии в косметологии"
	];
	const photos = [
		{
			key: "eduSes1",
			alt: "Аппаратная процедура в кабинете клиники A&J"
		},
		{
			key: "eduSes2",
			alt: "Специалист клиники проводит процедуру для лица"
		},
		{
			key: "eduSes3",
			alt: "Кабинет клиники A&J во время процедуры"
		}
	];
	const faq = [
		{
			q: "Какой документ выдают?",
			a: "Диплом государственного образца о профессиональной переподготовке по программе «Сестринское дело в косметологии»."
		},
		{
			q: "Какие процедуры может выполнять медицинская сестра?",
			a: "Медицинским сёстрам разрешено выполнять многие виды косметологических процедур по назначению главного врача. Список видов процедур — выше на странице."
		},
		{
			q: "Кто может поступить?",
			a: "Требования к поступающим уточняйте у администраторов."
		}
	];
	return renderTemplate`${renderComponent($$result, "CoursePage", $$CoursePage, {
		"metaTitle": "Сестринское дело в косметологии: переподготовка в Мурманске",
		"description": "Профессиональная переподготовка «Сестринское дело в косметологии» в учебном центре клиники A&J: диплом государственного образца, программа и процедуры курса.",
		"crumb": "Сестринское дело в косметологии",
		"title": "Сестринское дело",
		"subtitle": "в косметологии",
		"lead": "На базе клиники эстетической косметологии A&J можно пройти профессиональную переподготовку по программе «Сестринское дело в косметологии» и получить диплом государственного образца.",
		"benefits": benefits,
		"facts": facts,
		"photos": [...photos],
		"faq": faq
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="container bio-block"> <p class="cs-eyebrow">О программе</p> <h2 class="cs-title">Виды косметологических процедур</h2> <p>Курс помогает получить знания и навыки, необходимые для работы в косметологии. Медицинским сёстрам разрешено выполнять многие виды косметологических процедур по назначению главного врача. К ним относятся:</p> <ul class="ed-list">${procedures.map((p) => renderTemplate`<li>${p}</li>`)}</ul> </section> <section class="container bio-block"> <p class="cs-eyebrow">Программа</p> <h2 class="cs-title">Изучаемые предметы</h2> <ul class="bio-zones lm-zones ed-subjects">${subjects.map((s, i) => renderTemplate`<li><h3>${String(i + 1).padStart(2, "0")}</h3><p>${s}</p></li>`)}</ul> </section> ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/education-ses.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/education-ses.astro";
var $$url = "/education-ses.html";
// \0virtual:astro:page:src/pages/education-ses@_@astro
var page = () => education_ses_exports;
export { page };
