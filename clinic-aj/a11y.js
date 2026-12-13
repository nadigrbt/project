// Версия для слабовидящих (своя, вместо виджета lidrekon.ru).
// Кнопка с глазом стоит в шапке (data-a11y-toggle) и работает в обе стороны:
// включает версию для слабовидящих и возвращает обычную.
// В версии для слабовидящих сверху страницы появляется панель:
// размер шрифта, цвет и картинки. Вернуться — той же кнопкой с глазом в шапке
// (в этом режиме на ней написано «Обычная версия»).
// Настройки запоминаются в браузере (localStorage, ключ aj-a11y).
// При обновлении страницы (F5, «обновить») открываем её сверху, а не там, где браузер запомнил прокрутку.
// Переходы «назад» и ссылки с #якорем не затрагиваем.
try {
  var navEntry = performance.getEntriesByType('navigation')[0];
  if ('scrollRestoration' in history && navEntry && navEntry.type === 'reload' && !location.hash) {
    history.scrollRestoration = 'manual';
    var toTop = function () { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }; // без плавной прокрутки
    toTop();
    window.addEventListener('load', toTop);
    window.addEventListener('pagehide', function () { history.scrollRestoration = 'auto'; });
  }
} catch (e) {}

(function () {
  var KEY = 'aj-a11y';
  var html = document.documentElement;
  var defaults = { on: false, size: 1, theme: 'bw', img: true };

  function load() {
    try { return Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY) || '{}')); }
    catch (e) { return Object.assign({}, defaults); }
  }
  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  }

  var state = load();
  // Английская версия сайта (/en/): надписи по-английски по <html lang="en">
  var EN = html.lang === 'en';
  function T(ru, en) { return EN ? en : ru; }

  function panel() {
    var p = document.createElement('div');
    p.className = 'a11y-panel';
    p.setAttribute('role', 'region');
    p.setAttribute('aria-label', T('Настройки версии для слабовидящих', 'Low vision settings'));
    p.innerHTML =
      '<div class="a11y-panel__in">' +
        '<div class="a11y-panel__group"><span>' + T('Шрифт:', 'Text size:') + '</span>' +
          '<button type="button" data-a11y-size="1" aria-label="' + T('Обычный размер шрифта', 'Normal text') + '">' + T('А', 'A') + '</button>' +
          '<button type="button" data-a11y-size="2" aria-label="' + T('Крупный шрифт', 'Large text') + '">' + T('А+', 'A+') + '</button>' +
          '<button type="button" data-a11y-size="3" aria-label="' + T('Очень крупный шрифт', 'Extra large text') + '">' + T('А++', 'A++') + '</button>' +
        '</div>' +
        '<div class="a11y-panel__group"><span>' + T('Цвет:', 'Colour:') + '</span>' +
          '<button type="button" data-a11y-theme="bw" class="a11y-sw a11y-sw--bw" aria-label="' + T('Чёрным по белому', 'Black on white') + '">' + T('Ц', 'C') + '</button>' +
          '<button type="button" data-a11y-theme="wb" class="a11y-sw a11y-sw--wb" aria-label="' + T('Белым по чёрному', 'White on black') + '">' + T('Ц', 'C') + '</button>' +
          '<button type="button" data-a11y-theme="blue" class="a11y-sw a11y-sw--blue" aria-label="' + T('Тёмно-синим по голубому', 'Dark blue on light blue') + '">' + T('Ц', 'C') + '</button>' +
        '</div>' +
        '<div class="a11y-panel__group"><span>' + T('Изображения:', 'Images:') + '</span>' +
          '<button type="button" data-a11y-img aria-label="' + T('Показывать изображения', 'Show images') + '">' + T('Вкл', 'On') + '</button>' +
        '</div>' +
      '</div>';
    document.body.insertBefore(p, document.body.firstChild);
    return p;
  }

  var p;
  function apply() {
    html.classList.toggle('a11y', state.on);
    html.setAttribute('data-a11y-size', state.size);
    html.setAttribute('data-a11y-theme', state.theme);
    html.classList.toggle('a11y-noimg', state.on && !state.img);
    if (state.on && !p) p = panel();
    if (p) {
      p.hidden = !state.on;
      p.querySelectorAll('[data-a11y-size]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.a11ySize === +state.size)); });
      p.querySelectorAll('[data-a11y-theme]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.a11yTheme === state.theme)); });
      var ib = p.querySelector('[data-a11y-img]');
      ib.textContent = state.img ? T('Вкл', 'On') : T('Выкл', 'Off');
      ib.setAttribute('aria-pressed', String(state.img));
    }
    document.querySelectorAll('.a11y-btn').forEach(function (b) {
      var label = state.on ? T('Обычная версия сайта', 'Standard version') : T('Версия для слабовидящих', 'Low vision version');
      b.setAttribute('aria-label', label);
      b.title = label;
      b.querySelector('.a11y-btn__text').textContent = state.on ? T('Обычная версия', 'Standard version') : T('Для слабовидящих', 'Low vision');
    });
  }

  document.addEventListener('click', function (e) {
    // Только кнопки: у <html> тоже есть data-a11y-size/theme, его ловить нельзя,
    // иначе перестают работать все ссылки на странице.
    var t = e.target.closest('button[data-a11y-toggle],button[data-a11y-size],button[data-a11y-theme],button[data-a11y-img]');
    if (!t) return;
    e.preventDefault();
    if (t.hasAttribute('data-a11y-toggle')) {
      state.on = !state.on;
      window.scrollTo(0, 0);
    } else if (t.dataset.a11ySize) state.size = +t.dataset.a11ySize;
    else if (t.dataset.a11yTheme) state.theme = t.dataset.a11yTheme;
    else if (t.hasAttribute('data-a11y-img')) state.img = !state.img;
    save(state);
    apply();
  });

  apply();
})();
