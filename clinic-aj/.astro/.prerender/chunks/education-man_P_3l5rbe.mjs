import { E as __exportAll, T as createComponent } from "./Footer_DcLxRKSq.mjs";
import { a as renderComponent, f as renderTemplate, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
import { t as $$CoursePage } from "./CoursePage_Cg5qJEZm.mjs";
// source/src/pages/education-man.astro
var education_man_exports = /* @__PURE__ */ __exportAll({
	default: () => $$EducationMan,
	file: () => $$file,
	url: () => $$url
});
var $$EducationMan = createComponent(($$result, $$props, $$slots) => {
	const benefits = [
		{
			title: "1 день",
			text: "Длительность обучения."
		},
		{
			title: "Один на один",
			text: "Преподаватель работает только с вами."
		},
		{
			title: "Удостоверение",
			text: "Сведения вносятся в ФИС ФРДО."
		},
		{
			title: "Для мастеров",
			text: "Для действующих мастеров маникюра."
		}
	];
	const facts = [
		{
			value: "1 день",
			text: "длительность обучения"
		},
		{
			value: "1 человек",
			text: "в группе: преподаватель один на один с вами"
		},
		{
			value: "ФИС ФРДО",
			text: "удостоверение о повышении квалификации вносится в реестр"
		}
	];
	const features = [
		{
			title: "Гипоаллергенный состав",
			text: "По информации производителя, PRO STYLE GEL изготовлен из гипоаллергенных материалов и не содержит акрилов, мономеров и кислот."
		},
		{
			title: "Бережное снятие",
			text: "Специальный размачивающий компонент помогает снимать покрытие бережно к ногтевой пластине."
		},
		{
			title: "Широкая палитра",
			text: "Много цветов и оттенков для разных дизайнов."
		},
		{
			title: "Тонкое покрытие",
			text: "За счёт тонкого нанесения маникюр выглядит естественно и при этом долго держится."
		}
	];
	const photos = [
		{
			key: "eduMan1",
			alt: "Ногти до и после покрытия PRO STYLE GEL"
		},
		{
			key: "eduMan2",
			alt: "Маникюр с покрытием PRO STYLE GEL"
		},
		{
			key: "eduMan3",
			alt: "Витрина с покрытием PRO STYLE GEL в клинике A&J"
		}
	];
	const faq = [
		{
			q: "Для кого курс?",
			a: "Для действующих мастеров маникюра, которые хотят освоить работу с покрытием PRO STYLE GEL."
		},
		{
			q: "Как проходит обучение?",
			a: "Один день, один на один с преподавателем: он объяснит все тонкости и нюансы нанесения покрытия и ответит на вопросы."
		},
		{
			q: "Какой документ выдают?",
			a: "Официальное удостоверение о повышении квалификации, сведения о нём вносятся в ФИС ФРДО."
		}
	];
	return renderTemplate`${renderComponent($$result, "CoursePage", $$CoursePage, {
		"metaTitle": "Курс PRO STYLE GEL для мастеров маникюра в Мурманске — учебный центр A&J",
		"description": "Повышение квалификации для мастеров маникюра в учебном центре клиники A&J: покрытие PRO STYLE GEL, индивидуально, удостоверение с внесением в ФИС ФРДО.",
		"crumb": "Повышение квалификации для мастеров маникюра",
		"title": "PRO STYLE GEL",
		"subtitle": "для мастеров маникюра",
		"lead": "Курс повышения квалификации для действующих мастеров маникюра на базе клиники A&J: методика работы с гипоаллергенным покрытием PRO STYLE GEL. По окончании выдаётся удостоверение о повышении квалификации.",
		"benefits": benefits,
		"facts": facts,
		"photos": [...photos],
		"faq": faq
	}, { "default": ($$result) => renderTemplate` ${maybeRenderHead($$result)}<section class="container bio-block"> <p class="cs-eyebrow">О покрытии</p> <h2 class="cs-title">Особенности PRO STYLE GEL</h2> <ul class="bio-zones lm-zones">${features.map((f) => renderTemplate`<li><h3>${f.title}</h3><p>${f.text}</p></li>`)}</ul> </section> ` })}`;
}, "/home/user/project/clinic-aj/source/src/pages/education-man.astro", void 0);
var $$file = "/home/user/project/clinic-aj/source/src/pages/education-man.astro";
var $$url = "/education-man.html";
// \0virtual:astro:page:src/pages/education-man@_@astro
var page = () => education_man_exports;
export { page };
