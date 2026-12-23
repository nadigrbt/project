// Блок «Наши услуги» на главной (раскрывающийся список).
// body — обычный HTML: списки <ul><li>, ссылки <a>, переносы <br>.

export interface ServiceGroup {
  title: string;
  body: string;
  open?: boolean; // раскрыт при загрузке страницы
}

export const services: ServiceGroup[] = [
  {
    title: 'Прием анализов крови',
    body: `
<p>Теперь сдать анализы можно прямо в клинике на <u>Карла Либкнехта, 28.</u><br>
Забор проводим у нас, материалы отправляем в лабораторию Хеликс.</p>
<p>График:<br>- вторник<br>- четверг<br>- суббота<br>с 9:00 до 11:00</p>
<p>При выпадении волос, высыпаниях, тусклой коже, дефицитах, отёчности, слабости и других жалобах важно смотреть глубже. Если причина внутри организма, только процедурами вопрос не решить.<br>
Поэтому для пациентов, которые хотят подойти к работе системно, мы рекомендуем <u>первичный чек-ап организма.</u></p>
<p>Что в него входит и зачем:</p>
<ul>
  <li>ОАК с лейкоцитарной формулой - показывает общее состояние организма, воспаление, признаки анемии</li>
  <li>ОАМ - помогает оценить работу почек и мочевыводящей системы</li>
  <li>Копрограмма - показывает, как работает пищеварение и насколько хорошо усваиваются питательные вещества</li>
  <li>ТТГ, Т3 свободный, Т4 свободный, антитела к ТПО и ТГ - оценка работы щитовидной железы</li>
  <li>АЛТ, АСТ, билирубин - показатели работы печени</li>
  <li>Липидный профиль - помогает оценить жировой обмен и сердечно-сосудистые риски</li>
  <li>Ферритин, трансферрин - показывают запасы и транспорт железа</li>
  <li>Витамин D3 - важен для иммунитета, энергии, костной ткани и общего самочувствия</li>
  <li>Глюкоза, инсулин, гликированный гемоглобин - оценка углеводного обмена и рисков инсулинорезистентности</li>
  <li>С-реактивный белок, гомоцистеин - маркеры системного воспаления и сосудистых рисков</li>
</ul>
<p>Если Вы планируете не разовую процедуру, а комплексную и длительную работу с кожей, волосами и общим состоянием, такой чек-ап помогает понять, с чего начать.</p>`,
  },
  {
    title: 'Аппаратная косметология',
    body: `
<p>Современные аппараты для омоложения, подтяжки и ухода за кожей лица и тела. Врач-косметолог подберёт аппарат и программу под вашу задачу.</p>
<p>В категорию услуг входит:</p>
<ul>
  <li><a href="/volnewmer">RF-лифтинг Volnewmer</a></li>
  <li><a href="/heleo4">LED терапия на аппаратах Heleo4 и Revixan</a></li>
  <li><a href="/smas">Ультразвуковой SMAS лифтинг. Подтяжка кожи с помощью высокочастотных ультразвуковых волн</a></li>
  <li><a href="/lumecca">Фотоомоложение IPL. Устранение возрастных изменений</a></li>
  <li><a href="/rf">Игольчатый RF-лифтинг. Нехирургическая подтяжка лица, шеи, декольте</a></li>
  <li><a href="/micro">Микротоковая терапия. Омоложение и профилактика старения кожи лица, шеи, декольте</a></li>
  <li><a href="/cosmetology#acne">Аппаратное лечение акне, сосудистой патологии</a></li>
  <li><a href="/rubcy-posle-akne">Лечение рубцов после акне</a></li>
  <li><a href="/lpg">LPG массаж лица и тела</a></li>
  <li><a href="/neogen">Плазменное омоложение NeoGen</a></li>
  <li><a href="/mediostar">Лазерное омоложение MeDioStar Monolith</a></li>
  <li><a href="/lifting">Подтяжка лица без хирургии</a></li>
</ul>
<p><a href="/cosmetology">Подробнее →</a></p>`,
  },
  {
    title: 'Инъекционная косметология',
    body: `
<p>Процедуры для увлажнения и тонуса кожи и коррекции контуров лица на сертифицированных препаратах. Методику и препарат врач подбирает на консультации.</p>
<p>В категорию услуг входит:</p>
<ul>
  <li><a href="/biorevitalization">Биоревитализация</a></li>
  <li><a href="/belaya-koza">Протокол «Белая коза»</a></li>
  <li><a href="/mezoterapiya">Мезотерапия</a></li>
  <li><a href="/konturnaya-plastika">Контурная пластика лица</a></li>
  <li><a href="/plazma">Плазмолифтинг. PRP терапия</a></li>
  <li><a href="/lipolitiki">Инъекции липолитиков</a></li>
  <li><a href="/kollagenoterapiya">Коллагенотерапия</a></li>
  <li><a href="/kollagenostimulyatory">Коллагеностимуляторы</a></li>
  <li><a href="/nitevoy-lifting">Нитевой лифтинг</a></li>
  <li><a href="/botulino">Ботулинотерапия</a></li>
  <li><a href="/ozonoterapiya">Озонотерапия</a></li>
</ul>
<p><a href="/injections">Подробнее →</a></p>`,
  },
  {
    title: 'Эстетическая косметология',
    body: `
<p>Чистки, пилинги и массажи, чтобы ухаживать за кожей лица и тела регулярно. Специалист подберёт процедуры под вашу задачу.</p>
<p>В категорию услуг входит:</p>
<ul>
  <li><a href="/massage">Массажи. Классический и медицинский</a></li>
  <li><a href="/lpg">LPG-массажи лица и тела</a></li>
  <li><a href="/estetica#peel">Пилинги</a></li>
  <li><a href="/intim-piling">Интимный пилинг</a></li>
  <li><a href="/clean">Чистки лица</a></li>
  <li><a href="/micro">Микротоковая терапия</a></li>
</ul>
<p><a href="/estetica">Подробнее →</a></p>`,
  },
  {
    title: 'Перманентный макияж',
    body: `
<p>Перманентный макияж бровей и губ. До процедуры мастер рисует эскиз прямо на лице и подбирает пигмент, чтобы вы заранее видели форму и оттенок.</p>
<p><a href="/permanent">Подробнее →</a></p>`,
  },
  {
    title: 'Лечение Гипергидроза',
    body: `
<p>Повышенная потливость мешает чувствовать себя уверенно. Запишитесь на консультацию: врач расскажет, какое лечение подойдёт именно вам.</p>
<p><a href="/#contact">Записаться на консультацию →</a></p>`,
  },
  {
    title: 'Прокол ушей',
    body: `
<p>Прокол мочек ушей по системе Inverness для детей и взрослых. Используем стерильные одноразовые картриджи, а для маленьких гостей есть игровая зона и мультики.</p>
<p><a href="/piercing">Подробнее →</a></p>`,
  },
  {
    title: 'Лазерная эпиляция',
    body: `
<p>Лазерная эпиляция в трёх филиалах клиники, в каждом свой лазер. Специалист подберёт аппарат и параметры с учётом фототипа кожи и структуры волос.</p>
<p>В категорию услуг входит:</p>
<ul>
  <li><a href="/lazer_aleksandrit">Александритовый лазер IXTRON-SPRINT</a></li>
  <li><a href="/mediostar">Диодный и александритовый лазер MeDioStar Monolith</a></li>
  <li><a href="/lazer#magic">Диодный лазер Magic One 4000W</a></li>
</ul>
<p><a href="/lazer">Подробнее →</a></p>`,
  },
  {
    title: 'Подология',
    body: `
<p>Подолог поможет при вросшем ногте, грибке ногтей, мозолях и натоптышах. Также делаем медицинский и гигиенический педикюр.</p>
<p><a href="/pedikur">Подробнее →</a></p>`,
  },
  {
    title: 'Создание индивидуальных ортопедических стелек',
    body: `
<p>Стельки делаем на заказ по вашей стопе. Перед изготовлением специалист осматривает и измеряет стопу и оценивает ходьбу.</p>
<p><a href="/orto">Подробнее →</a></p>`,
  },
  {
    title: 'Укрепление мышц тазового дня на аппарате BTL Emsella',
    body: `
<p>Укрепление мышц тазового дна для женщин и мужчин на кресле BTL Emsella. Процедура проходит в одежде.</p>
<p><strong>Решение для женщин:</strong></p>
<ul>
  <li>Лечение недержания мочи</li>
  <li>Сексуальная дисфункция</li>
  <li>Несостоятельность мышц тазового дна</li>
  <li>Восстановление после родов</li>
</ul>
<p><strong>Решение для мужчин:</strong></p>
<ul>
  <li>Лечение недержания мочи</li>
  <li>Профилактика и лечение простатита</li>
  <li>Улучшение качества интимной жизни</li>
  <li>Тазовая боль</li>
</ul>
<p><a href="/emsella">Подробнее →</a></p>`,
  },
];

// Английская версия блока для /en/ (13.12). Подробные страницы пока только на русском,
// поэтому ссылки ведут на русские страницы с пометкой «in Russian».
// Когда появится английская страница — поменять ссылку на /en/<адрес>.
export const servicesEn: ServiceGroup[] = [
  {
    title: 'Blood tests',
    body: `
<p>You can now have your tests taken right at the clinic at <u>28 Karla Libknekhta St.</u><br>
Samples are collected here and sent to the Helix laboratory.</p>
<p>Schedule:<br>- Tuesday<br>- Thursday<br>- Saturday<br>from 9:00 to 11:00</p>
<p>Hair loss, breakouts, dull skin, deficiencies, puffiness, fatigue and other complaints call for a deeper look. If the cause lies inside the body, procedures alone will not solve it.<br>
That is why, for patients who want a systematic approach, we recommend a <u>baseline body check-up.</u></p>
<p>What it includes and why:</p>
<ul>
  <li>Complete blood count with differential: general health, inflammation, signs of anaemia</li>
  <li>Urinalysis: helps assess kidney and urinary tract function</li>
  <li>Coprogram (stool analysis): shows how digestion works and how well nutrients are absorbed</li>
  <li>TSH, free T3, free T4, anti-TPO and anti-TG antibodies: thyroid function</li>
  <li>ALT, AST, bilirubin: liver function</li>
  <li>Lipid profile: fat metabolism and cardiovascular risks</li>
  <li>Ferritin, transferrin: iron stores and transport</li>
  <li>Vitamin D3: important for immunity, energy, bone tissue and overall well-being</li>
  <li>Glucose, insulin, glycated haemoglobin: carbohydrate metabolism and insulin resistance risks</li>
  <li>C-reactive protein, homocysteine: markers of systemic inflammation and vascular risks</li>
</ul>
<p>If you are planning not a one-off procedure but long-term, comprehensive care for your skin, hair and general condition, this check-up helps you understand where to start.</p>`,
  },
  {
    title: 'Device-based cosmetology',
    body: `
<p>Modern devices for rejuvenation, lifting and skin care for the face and body. A cosmetologist will choose the device and programme for your goal.</p>
<p>This category includes (pages in Russian):</p>
<ul>
  <li><a href="/volnewmer" hreflang="ru">Volnewmer RF lifting</a></li>
  <li><a href="/heleo4" hreflang="ru">LED therapy on Heleo4 and Revixan devices</a></li>
  <li><a href="/smas" hreflang="ru">Ultrasound SMAS lifting: skin tightening with high-frequency ultrasound waves</a></li>
  <li><a href="/lumecca" hreflang="ru">IPL photorejuvenation: addressing age-related changes</a></li>
  <li><a href="/rf" hreflang="ru">Microneedle RF lifting: non-surgical lifting of the face, neck and décolleté</a></li>
  <li><a href="/micro" hreflang="ru">Microcurrent therapy: rejuvenation and prevention of skin ageing on the face, neck and décolleté</a></li>
  <li><a href="/cosmetology#acne" hreflang="ru">Device-based treatment of acne and vascular conditions</a></li>
  <li><a href="/rubcy-posle-akne" hreflang="ru">Acne scar treatment</a></li>
  <li><a href="/lpg" hreflang="ru">LPG massage for the face and body</a></li>
  <li><a href="/neogen" hreflang="ru">NeoGen plasma rejuvenation</a></li>
  <li><a href="/mediostar" hreflang="ru">MeDioStar Monolith laser rejuvenation</a></li>
  <li><a href="/lifting" hreflang="ru">Non-surgical facelift</a></li>
</ul>
<p><a href="/cosmetology" hreflang="ru">Learn more (in Russian) →</a></p>`,
  },
  {
    title: 'Injectable cosmetology',
    body: `
<p>Procedures for skin hydration and tone and for facial contouring with certified products. The doctor chooses the technique and product at the consultation.</p>
<p>This category includes (pages in Russian):</p>
<ul>
  <li><a href="/biorevitalization" hreflang="ru">Biorevitalization</a></li>
  <li><a href="/belaya-koza" hreflang="ru">“White Goat” biorevitalization protocol</a></li>
  <li><a href="/mezoterapiya" hreflang="ru">Mesotherapy</a></li>
  <li><a href="/konturnaya-plastika" hreflang="ru">Facial contouring</a></li>
  <li><a href="/plazma" hreflang="ru">Plasma lifting (PRP therapy)</a></li>
  <li><a href="/lipolitiki" hreflang="ru">Lipolytic injections</a></li>
  <li><a href="/kollagenoterapiya" hreflang="ru">Collagen therapy</a></li>
  <li><a href="/kollagenostimulyatory" hreflang="ru">Collagen stimulators</a></li>
  <li><a href="/nitevoy-lifting" hreflang="ru">Thread lifting</a></li>
  <li><a href="/botulino" hreflang="ru">Botulinum therapy</a></li>
  <li><a href="/ozonoterapiya" hreflang="ru">Ozone therapy</a></li>
</ul>
<p><a href="/injections" hreflang="ru">Learn more (in Russian) →</a></p>`,
  },
  {
    title: 'Aesthetic cosmetology',
    body: `
<p>Facial cleansing, peels and massages for regular care of the skin of the face and body. A specialist will choose procedures for your goal.</p>
<p>This category includes (pages in Russian):</p>
<ul>
  <li><a href="/massage" hreflang="ru">Massages: classic and medical</a></li>
  <li><a href="/lpg" hreflang="ru">LPG massage for the face and body</a></li>
  <li><a href="/estetica#peel" hreflang="ru">Peels</a></li>
  <li><a href="/intim-piling" hreflang="ru">Intimate peel</a></li>
  <li><a href="/clean" hreflang="ru">Facial cleansing</a></li>
  <li><a href="/micro" hreflang="ru">Microcurrent therapy</a></li>
</ul>
<p><a href="/estetica" hreflang="ru">Learn more (in Russian) →</a></p>`,
  },
  {
    title: 'Permanent make-up',
    body: `
<p>Permanent make-up for brows and lips. Before the procedure, the artist draws a sketch right on your face and selects the pigment, so you can see the shape and shade in advance.</p>
<p><a href="/permanent" hreflang="ru">Learn more (in Russian) →</a></p>`,
  },
  {
    title: 'Hyperhidrosis treatment',
    body: `
<p>Excessive sweating can make it hard to feel confident. Book a consultation: the doctor will explain which treatment is right for you.</p>
<p><a href="/en/#contact">Book a consultation →</a></p>`,
  },
  {
    title: 'Ear piercing',
    body: `
<p>Earlobe piercing with the Inverness system for children and adults. We use sterile single-use cartridges, and for our youngest guests there is a play area and cartoons.</p>
<p><a href="/piercing" hreflang="ru">Learn more (in Russian) →</a></p>`,
  },
  {
    title: 'Laser hair removal',
    body: `
<p>Laser hair removal at all three branches of the clinic, each with its own laser. A specialist will choose the device and settings based on your skin phototype and hair structure.</p>
<p>This category includes (pages in Russian):</p>
<ul>
  <li><a href="/lazer_aleksandrit" hreflang="ru">IXTRON-SPRINT alexandrite laser</a></li>
  <li><a href="/mediostar" hreflang="ru">MeDioStar Monolith diode and alexandrite laser</a></li>
  <li><a href="/lazer#magic" hreflang="ru">Magic One 4000W diode laser</a></li>
</ul>
<p><a href="/lazer" hreflang="ru">Learn more (in Russian) →</a></p>`,
  },
  {
    title: 'Podology',
    body: `
<p>A podologist can help with ingrown nails, nail fungus, calluses and corns. We also offer medical and hygienic pedicures.</p>
<p><a href="/pedikur" hreflang="ru">Learn more (in Russian) →</a></p>`,
  },
  {
    title: 'Custom orthopaedic insoles',
    body: `
<p>Insoles are made to order for your feet. Before making them, the specialist examines and measures your feet and assesses your gait.</p>
<p><a href="/orto" hreflang="ru">Learn more (in Russian) →</a></p>`,
  },
  {
    title: 'Pelvic floor muscle strengthening with BTL Emsella',
    body: `
<p>Pelvic floor muscle strengthening for women and men on the BTL Emsella chair. You stay fully clothed during the procedure.</p>
<p><strong>For women:</strong></p>
<ul>
  <li>Treatment of urinary incontinence</li>
  <li>Sexual dysfunction</li>
  <li>Pelvic floor muscle weakness</li>
  <li>Postpartum recovery</li>
</ul>
<p><strong>For men:</strong></p>
<ul>
  <li>Treatment of urinary incontinence</li>
  <li>Prevention and treatment of prostatitis</li>
  <li>Improving the quality of intimate life</li>
  <li>Pelvic pain</li>
</ul>
<p><a href="/emsella" hreflang="ru">Learn more (in Russian) →</a></p>`,
  },
];
