import { C as renderScript, S as site, T as createComponent, _ as getLang, b as branchUrl, g as branchAddressEn, w as createAstro } from "./Footer_DcLxRKSq.mjs";
import { C as unescapeHTML, a as renderComponent, f as renderTemplate, h as addAttribute, l as renderSlot, o as Fragment, p as maybeRenderHead } from "./server_DpyS-Tlx.mjs";
// source/src/data/reviews.ts
var reviews = [
	{
		branch: 0,
		tab: "Карла Либкнехта, 28",
		reviews: [
			{
				source: "yandex",
				author: "Татьяна Т.",
				date: "21 июля 2025",
				text: "Приятный, грамотный мастер и персонал в целом. Отдельно хочется отметить сам салон: все очень чисто, красиво и стильно, хочется возвращаться в это место снова и снова"
			},
			{
				source: "2gis",
				author: "Мюшвига А.",
				date: "11 сентября 2026",
				text: "Здравствуйте 🤗 очень люблю Ваш салон❤ Мастер С. Юлечка -золотые ручки🤗❤ администратор Лейла - сама доброта,просто солнышко салона,насколько человек солнечный и доброжелательный🌼🔥 все понравилось,буду приходить снова и снова."
			},
			{
				source: "yandex",
				author: "Елена П.",
				date: "26 сентября 2025",
				text: "Была сегодня в косметологии на Карла Либкнехта. Просто замечательное место добрый и отзывчивый персонал. А косметолог Ирина Дугужева очень чуткий и отзывчивый человек все доступно и просто объяснила. Вернусь ли я туда еще раз с уверенностью могу сказать, что да и не один раз."
			},
			{
				source: "2gis",
				author: "Катя М.",
				date: "7 августа 2025",
				text: "Классный ремонт, сервис, специалисты! Обязательно вернусь в эту студию еще"
			}
		]
	},
	{
		branch: 1,
		tab: "Воровского, 5/23",
		reviews: [
			{
				source: "yandex",
				author: "Светлана И.",
				date: "12 сентября",
				text: "Хожу в этот салон не первый год. Девочки-администраторы вежливые, атмосфера приятная. Но особенно хочется отметить специалиста Наталью Фомину. Чуткий, отзывчивый человек. Делает свою работу предельно внимательно и аккуратно"
			},
			{
				source: "yandex",
				author: "Анастасия К.",
				date: "30 августа 2025",
				text: "Очень хороший мастер Нина, всё с профессиональным подходом и доброжелательностью. Всегда улыбчивая и приветливая.☺️"
			},
			{
				source: "2gis",
				author: "Елена",
				date: "29 июня 2025",
				text: "Квалифицированные специалисты, современное оборудование, заботливый персонал, чистота."
			},
			{
				source: "2gis",
				author: "Мария П.",
				date: "1 декабря 2024",
				text: "Клиника понравилась. Оформлено эргономично, все аккуратно. Персонал вежливый, грамотный, оказывает качественные услуги. Пользуюсь регулярно, рекомендую знакомым."
			},
			{
				source: "2gis",
				author: "Юлия И.",
				date: "24 ноября 2024",
				text: "Удобное расположение клиники! Грамотные специалисты. Мне понравился индивидуальный подход. Проконсультировали, всё рассказали ♥️"
			},
			{
				source: "yandex",
				author: "Евгения А.",
				date: "16 октября 2024",
				text: "Уже не первый год являюсь клиентом этого прекрасного салона!Замечательный специалист Анна, всегда все объяснит расскажет! А новое пространство, такое классное, уютное, много света, воздуха, теперь во много раз приятней приходить!!!!!! Процветания и успехов, любимому салону😍"
			},
			{
				source: "2gis",
				author: "Алёна А.",
				date: "22 января 2024",
				text: "Рекомендую клинику, работают прекрасные специалисты, мастера своего дела! Очень довольна оказанными услугами. Посетив однажды, стала постоянным клиентом."
			}
		]
	},
	{
		branch: 2,
		tab: "Кольский, 97/3",
		reviews: [
			{
				source: "2gis",
				author: "Халисат Н.",
				date: "19 января 2026",
				text: "была в данной клинике , все очень понравилось , особенно мастер Севилья 🤍очень приятная девушка и знает свою работу 🤍"
			},
			{
				source: "2gis",
				author: "Srt S.",
				date: "19 января 2026",
				text: "Хороший салон, отличные мастера, все понравилось! 👍🏻🔥"
			},
			{
				source: "yandex",
				author: "Марина Г.",
				date: "9 сентября",
				text: "Отличное расположение, вежливый персонал. Чистое, уютное место. Всё очень понравилось. Запись через сайт не вызвала никаких трудностей, по записи приходит напоминание в сообщениях. Все мастера доброжелательны и отлично разбираются в своем деле!"
			},
			{
				source: "2gis",
				author: "Кристина Щ.",
				date: "24 мая 2025",
				text: "Все как всегда супер! Хожу именно к Ларисе Ануфриевой! Отличный специалист и замечательный человек ❤️⚘️\nРекомендую!"
			},
			{
				source: "yandex",
				author: "Андрей",
				date: "17 мая 2025",
				text: "Вежливый персонал, прекрасное обслуживание! Рекомендую!)"
			},
			{
				source: "2gis",
				author: "Лариса А.",
				date: "18 декабря 2023",
				text: "Хожу регулярно, хорошие мастера, работу свою знают. Мне все нравится. Моя дочка тоже теперь постоянная клиентка. Рада, что мы узнали об этом месте!"
			}
		]
	}
];
// source/src/components/Reviews.astro
var $$Reviews = createComponent(($$result, $$props, $$slots) => {
	const groups = reviews.filter((g) => g.reviews.length && site.branches[g.branch]).map((g) => {
		const b = site.branches[g.branch];
		const links = [
			{
				label: "Яндекс Картах",
				href: b.yandex ? b.yandex.replace(/\/?$/, "/") + "reviews/" : branchUrl(b)
			},
			...b.twogis ? [{
				label: "2ГИС",
				href: b.twogis
			}] : [],
			...site.prodoctorovUrl ? [{
				label: "ПроДокторов",
				href: site.prodoctorovUrl
			}] : []
		];
		return {
			...g,
			address: b.address.replace(/^Мурманск,\s*/, ""),
			links
		};
	});
	const star = "M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z";
	return renderTemplate`${groups.length > 0 && renderTemplate`${maybeRenderHead($$result)}<div class="reviews" id="reviews" data-reviews data-astro-cid-4bjs7uhz> <h2 class="section-title reviews__title" data-astro-cid-4bjs7uhz>Отзывы</h2> <div class="reviews__head" data-astro-cid-4bjs7uhz> <p class="reviews__sub" data-astro-cid-4bjs7uhz>Отзывы наших пациентов на&nbsp;Яндекс Картах и&nbsp;в&nbsp;2ГИС. Выберите филиал:</p> <div class="reviews__tabs" role="tablist" aria-label="Филиалы" data-astro-cid-4bjs7uhz> ${groups.map((g, i) => renderTemplate`<button class="reviews__tab" type="button" role="tab"${addAttribute(`rv-tab-${i}`, "id")}${addAttribute(`rv-panel-${i}`, "aria-controls")}${addAttribute(i === 0 ? "true" : "false", "aria-selected")}${addAttribute(i === 0 ? 0 : -1, "tabindex")} data-astro-cid-4bjs7uhz>${g.tab}</button>`)} </div> </div> ${groups.map((g, i) => renderTemplate`<div class="reviews__panel" role="tabpanel"${addAttribute(`rv-panel-${i}`, "id")}${addAttribute(`rv-tab-${i}`, "aria-labelledby")}${addAttribute(i !== 0, "hidden")} data-astro-cid-4bjs7uhz> <div class="reviews__bar" data-astro-cid-4bjs7uhz> <p class="reviews__addr" data-astro-cid-4bjs7uhz> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" data-astro-cid-4bjs7uhz><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" data-astro-cid-4bjs7uhz></path><circle cx="12" cy="9.5" r="2.5" data-astro-cid-4bjs7uhz></circle></svg> ${g.address} </p> <div class="reviews__nav" data-astro-cid-4bjs7uhz> <button class="reviews__btn" type="button" data-prev aria-label="Предыдущие отзывы" data-astro-cid-4bjs7uhz> <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" data-astro-cid-4bjs7uhz><path d="M15 5l-7 7 7 7" data-astro-cid-4bjs7uhz></path></svg> </button> <button class="reviews__btn" type="button" data-next aria-label="Следующие отзывы" data-astro-cid-4bjs7uhz> <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" data-astro-cid-4bjs7uhz><path d="M9 5l7 7-7 7" data-astro-cid-4bjs7uhz></path></svg> </button> </div> </div> <ul class="reviews__track" data-track tabindex="0"${addAttribute(`Отзывы о филиале ${g.address}, листайте вправо`, "aria-label")} data-astro-cid-4bjs7uhz> ${g.reviews.map((r) => renderTemplate`<li${addAttribute(["review", { "review--stub": r.placeholder }], "class:list")} data-astro-cid-4bjs7uhz> <div class="review__top" data-astro-cid-4bjs7uhz> <span class="review__avatar" aria-hidden="true" data-astro-cid-4bjs7uhz>${r.placeholder ? "?" : r.author.trim().charAt(0).toUpperCase()}</span> <div data-astro-cid-4bjs7uhz> <p class="review__author" data-astro-cid-4bjs7uhz>${r.author}</p> <p class="review__date" data-astro-cid-4bjs7uhz>${r.date}${r.source && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate` · ${r.source === "2gis" ? "2ГИС" : "Яндекс Карты"}` })}`}</p> </div> </div> <p class="review__stars" role="img" aria-label="Оценка 5 из 5" data-astro-cid-4bjs7uhz> ${[
		0,
		1,
		2,
		3,
		4
	].map(() => renderTemplate`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" data-astro-cid-4bjs7uhz><path${addAttribute(star, "d")} data-astro-cid-4bjs7uhz></path></svg>`)} </p> <p class="review__text" data-text data-astro-cid-4bjs7uhz>${r.text}</p> <button class="review__more" type="button" data-more hidden aria-expanded="false" data-astro-cid-4bjs7uhz>Читать полностью</button> </li>`)} </ul> <ul class="reviews__links" data-astro-cid-4bjs7uhz> ${g.links.map((l) => renderTemplate`<li data-astro-cid-4bjs7uhz> <a class="arrow-link"${addAttribute(l.href, "href")} target="_blank" rel="noopener" data-astro-cid-4bjs7uhz> <span class="arrow-link__text" data-astro-cid-4bjs7uhz>Все отзывы на&nbsp;${l.label}</span> <svg class="arrow-link__arrow" viewBox="0 0 50 6" aria-hidden="true" data-astro-cid-4bjs7uhz><path d="M0 3h48M45 0.5L49 3l-4 2.5" fill="none" stroke="currentColor" stroke-width="1" data-astro-cid-4bjs7uhz></path></svg> <span class="visually-hidden" data-astro-cid-4bjs7uhz> (откроется в новом окне)</span> </a> </li>`)} </ul> </div>`)} </div>`}${renderScript($$result, "/home/user/project/clinic-aj/source/src/components/Reviews.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/user/project/clinic-aj/source/src/components/Reviews.astro", void 0);
// source/src/components/Contacts.astro
createAstro("https://clinic-aj.ru");
var $$Contacts = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Contacts;
	const en = getLang(Astro.url) === "en";
	const { reviews: reviewsProp = true } = Astro.props;
	const reviews = reviewsProp && !en;
	const t = en ? {
		title: "Contacts",
		sub: "Three locations in Murmansk, one high standard of care.",
		newTab: " (Yandex Maps listing, opens in a new window)",
		askTitle: "Have a question?",
		askSub: "Leave your contact details and our administrator will get back to you as soon as possible.",
		name: "Your name",
		phone: "Phone",
		message: "Your question",
		consent: [
			"I agree to the ",
			"processing of my personal data",
			" and accept the ",
			"privacy policy",
			" (documents in Russian)"
		],
		send: "Send",
		bookingTitle: "Online booking",
		bookingText: "You can book on your own by choosing a branch, specialist, procedure and date.",
		book: "Book now",
		mapText: "Three branches on the map of Murmansk",
		mapBtn: "Show map",
		msg: {
			phone: "Please enter the full phone number",
			consent: "Consent to personal data processing is required",
			ok: "Thank you! Our administrator will contact you shortly.",
			fail: "Could not send the form. Please call us: 78-70-30"
		},
		map: {
			zoomIn: "Zoom in",
			zoomOut: "Zoom out",
			osm: "OpenStreetMap contributors",
			branch: "Branch",
			open: "open in Yandex Maps"
		}
	} : {
		title: "Контакты",
		sub: "Три локации в Мурманске — один высокий стандарт заботы.",
		newTab: " (карточка в Яндекс Картах, откроется в новом окне)",
		askTitle: "Хотите задать вопрос?",
		askSub: "Оставьте ваши контактные данные и наш администратор свяжется с вами в самое ближайшее время",
		name: "Ваше имя",
		phone: "Телефон",
		message: "Ваш вопрос",
		consent: [
			"Я согласен на ",
			"обработку персональных данных",
			" и принимаю условия ",
			"политики конфиденциальности",
			""
		],
		send: "Отправить",
		bookingTitle: "Онлайн запись",
		bookingText: "Вы можете записаться самостоятельно, выбрав филиал, специалиста, процедуру и&nbsp;дату.",
		book: "Записаться",
		mapText: "Три филиала на карте Мурманска",
		mapBtn: "Показать карту",
		msg: {
			phone: "Укажите номер телефона полностью",
			consent: "Нужно согласие на обработку персональных данных",
			ok: "Спасибо! Администратор свяжется с вами в ближайшее время.",
			fail: "Не получилось отправить. Позвоните нам: 78-70-30"
		},
		map: {
			zoomIn: "Приблизить",
			zoomOut: "Отдалить",
			osm: "участники OpenStreetMap",
			branch: "Филиал",
			open: "открыть в Яндекс Картах"
		}
	};
	const address = (i) => en ? branchAddressEn[i] : site.branches[i].address;
	const pins = site.branches.flatMap((b, i) => b.coords ? [{
		n: i + 1,
		coords: b.coords,
		href: branchUrl(b),
		label: address(i).replace(/^(Мурманск|Murmansk),\s*/, "")
	}] : []);
	return renderTemplate`${maybeRenderHead($$result)}<section class="contacts" id="contact" data-astro-cid-xd5echp7> <div class="container" data-astro-cid-xd5echp7> <h2 class="section-title" data-astro-cid-xd5echp7>${t.title}</h2> <div class="contacts__grid" data-astro-cid-xd5echp7> <div class="contacts__info" data-astro-cid-xd5echp7> <p class="contacts__sub" data-astro-cid-xd5echp7>${t.sub}</p> <ul class="contacts__list" data-astro-cid-xd5echp7> <li class="contacts__phone" data-astro-cid-xd5echp7><a${addAttribute(site.phone.href, "href")} data-astro-cid-xd5echp7>${site.phone.display}</a></li> ${site.branches.map((b, i) => renderTemplate`<li data-astro-cid-xd5echp7><a class="contacts__addr"${addAttribute(branchUrl(b), "href")} target="_blank" rel="noopener" data-astro-cid-xd5echp7>${address(i)}<span class="visually-hidden" data-astro-cid-xd5echp7>${t.newTab}</span></a></li>`)} </ul> </div> <div class="contacts__ask" data-astro-cid-xd5echp7> <h3 class="contacts__ask-title" data-astro-cid-xd5echp7>${t.askTitle}</h3> <p class="contacts__ask-sub" data-astro-cid-xd5echp7>${t.askSub}</p> <form class="form" action="/api/send.php" method="post" data-form novalidate${addAttribute(JSON.stringify(t.msg), "data-msg")} data-astro-cid-xd5echp7> <label class="form__field" data-astro-cid-xd5echp7> <span class="visually-hidden" data-astro-cid-xd5echp7>${t.name}</span> <input type="text" name="name"${addAttribute(t.name, "placeholder")} autocomplete="name" maxlength="80" data-astro-cid-xd5echp7> </label> <label class="form__field form__field--phone" data-astro-cid-xd5echp7> <span class="visually-hidden" data-astro-cid-xd5echp7>${t.phone}</span> <span class="form__prefix" aria-hidden="true" data-astro-cid-xd5echp7><span class="form__flag" data-astro-cid-xd5echp7></span>+7</span> <input type="tel" name="phone" placeholder="(000) 000-00-00" autocomplete="tel-national" inputmode="tel" required data-phone data-astro-cid-xd5echp7> </label> <label class="form__field" data-astro-cid-xd5echp7> <span class="visually-hidden" data-astro-cid-xd5echp7>${t.message}</span> <textarea name="message"${addAttribute(t.message, "placeholder")} rows="1" maxlength="2000" data-astro-cid-xd5echp7></textarea> </label> <!-- ловушка для спам-ботов: люди это поле не видят --> <input class="form__trap" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" data-astro-cid-xd5echp7> <label class="form__consent" data-astro-cid-xd5echp7> <input type="checkbox" name="consent" value="1" required data-astro-cid-xd5echp7> <span class="form__check" aria-hidden="true" data-astro-cid-xd5echp7></span> <span data-astro-cid-xd5echp7>${t.consent[0]}<a href="/agreement" target="_blank" data-astro-cid-xd5echp7>${t.consent[1]}</a>${t.consent[2]}<a href="/policy" target="_blank" data-astro-cid-xd5echp7>${t.consent[3]}</a>${t.consent[4]}</span> </label> <button class="btn-outline form__submit" type="submit" data-astro-cid-xd5echp7>${t.send}</button> <p class="form__status" role="status" aria-live="polite" data-astro-cid-xd5echp7></p> </form> </div> </div> <h2 class="section-title contacts__booking-title" data-astro-cid-xd5echp7>${t.bookingTitle}</h2> <div class="contacts__booking" data-astro-cid-xd5echp7> <p data-astro-cid-xd5echp7>${unescapeHTML(t.bookingText)}</p> <a class="btn-outline"${addAttribute(site.bookingUrl, "href")} target="_blank" rel="noopener" data-astro-cid-xd5echp7>${t.book}</a> </div> <!-- Карта OpenStreetMap (Leaflet, без рекламы). Грузится, только когда посетитель
         докрутил до неё или нажал кнопку. Метки открывают карточки в Яндекс Картах в новом окне. --> <div class="contacts__map"${addAttribute(JSON.stringify(pins), "data-osm")}${addAttribute(JSON.stringify(t.map), "data-map-text")} data-astro-cid-xd5echp7> <div class="contacts__map-stub" data-astro-cid-xd5echp7> <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true" data-astro-cid-xd5echp7><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" data-astro-cid-xd5echp7></path><circle cx="12" cy="9.5" r="2.5" data-astro-cid-xd5echp7></circle></svg> <p data-astro-cid-xd5echp7>${t.mapText}</p> <button class="btn-outline" type="button" data-astro-cid-xd5echp7>${t.mapBtn}</button> </div> </div> <!-- Отзывы с Яндекс Карт и 2ГИС — под картой на всех страницах с «Контактами» (решение владельца 15.11) --> ${reviews && renderTemplate`${renderComponent($$result, "Reviews", $$Reviews, { "data-astro-cid-xd5echp7": true })}`} <!-- Сюда страница может вставить свой блок под отзывами --> ${renderSlot($$result, $$slots["default"])} </div> </section>${renderScript($$result, "/home/user/project/clinic-aj/source/src/components/Contacts.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/user/project/clinic-aj/source/src/components/Contacts.astro", void 0);
export { $$Contacts as t };
