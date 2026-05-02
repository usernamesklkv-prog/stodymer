/**
 * STODYMER — автосервис (Дымер, Киевская область)
 * Локализация RU/UA, цены в гривнах, карта Leaflet, GSAP
 */

/* eslint-disable no-undef */

const STORAGE_LANG = "stodymer-lang";

/** Текущий язык интерфейса */
let currentLang = localStorage.getItem(STORAGE_LANG) || "ru";

/** Маркеры карты — для обновления подписей при смене языка */
let garageMarker = null;
let entryMarker = null;

/** Экземпляр карты и слой маршрута */
let mapInstance = null;
let routePolyline = null;
let routeLayerGroup = null;

/**
 * Локализация: весь видимый текст и сообщения валидации
 */
const STRINGS = {
  ru: {
    meta_title: "STODYMER — премиальный автосервис · Дымер",
    meta_desc:
      "STODYMER — автосервис в Дымере, Киевская область. Диагностика, ремонт, детейлинг. Запись онлайн. Цены в гривнах.",

    nav_aria: "Основная навигация",
    nav_open: "Открыть меню",
    nav_home: "Главная",
    nav_services: "Услуги",
    nav_pricing: "Прайс",
    nav_booking: "Записаться",
    nav_contacts: "Контакты",
    nav_route: "Как добраться",
    nav_cta: "Запись",

    hero_eyebrow: "Премиальный автосервис · Дымер, Киевская область",
    hero_title_html:
      '<span class="gradient-text">Технологии</span> и забота<br /> о вашем автомобиле',
    hero_lead:
      "Диагностика с отчётом в приложении, прозрачные сроки и фиксированные этапы ремонта. Мы говорим на языке цифр — без сюрпризов в чеке.",
    hero_cta_primary: "Записаться на сервис",
    hero_cta_secondary: "Смотреть услуги",
    hero_stat_years: "лет опыта",
    hero_stat_clients: "довольных клиентов",
    hero_stat_support: "ч поддержка",

    badge_warranty: "Гарантия на работы",

    services_title: "Услуги",
    services_subtitle: "Выберите категорию — карточки подстроятся под ваш запрос.",
    filter_all: "Все",
    filter_diag: "Диагностика",
    filter_repair: "Ремонт",
    filter_care: "Уход",

    pricing_title: "Прайс",
    pricing_subtitle: "Ориентировочные цены в гривнах. Итог после осмотра и согласования.",
    pricing_col_service: "Услуга",
    pricing_col_term: "Срок",
    pricing_col_from: "От, ₴",
    pricing_note: "* Указаны стартовые значения. Сложные случаи — отдельная смета до начала работ.",

    booking_title: "Записаться",
    booking_subtitle_html:
      'Оставьте заявку — перезвоним и подтвердим слот. Поля с <span class="req">*</span> обязательны.',
    form_name_label: 'Имя <span class="req">*</span>',
    form_phone_label: 'Телефон <span class="req">*</span>',
    form_email_label: "Email",
    form_service_label: 'Услуга <span class="req">*</span>',
    form_date_label: 'Дата <span class="req">*</span>',
    form_time_label: 'Время <span class="req">*</span>',
    form_comment_label: "Комментарий",
    form_agree_label: 'Согласен на обработку персональных данных <span class="req">*</span>',
    form_submit: "Отправить заявку",
    booking_select_service: "Выберите услугу",
    booking_select_time: "Время",
    placeholder_name: "Алексей",
    placeholder_phone: "+380 (67) 000-00-00",
    placeholder_email: "you@mail.ua",
    placeholder_comment: "Марка, модель, симптомы…",

    success_title: "Заявка принята",
    success_text: "Мы свяжемся с вами в ближайшее время для подтверждения времени.",
    success_reset: "Новая заявка",

    contacts_title: "Контакты",
    contacts_subtitle: "Звоните, пишите в мессенджеры или на почту — ответим быстро.",
    contact_phone_label: "Телефон",
    contact_social_label: "Соцсети",
    social_tg_aria: "Telegram",
    social_ig_aria: "Instagram",
    social_wa_aria: "WhatsApp",

    route_title: "Как добраться",
    route_subtitle: "Интерактивная карта и ориентиры. Маршрут появляется по кнопке.",
    route_hint_default:
      'Нажмите «Показать маршрут», чтобы увидеть анимацию пути от ориентира в городе.',
    route_hint_done:
      "Маршрут отображён. Можно приблизить карту колёсиком мыши после клика по карте.",
    route_btn: "Показать маршрут от ориентира",
    route_address: "г. Дымер, Киевская область, ул. Сервисная, 7",
    route_hours: "Пн–Сб 9:00–21:00 · Вс по записи",
    route_map_aria: "Карта расположения автосервиса в Дымере",
    route_popup_garage: "STODYMER Lab · Дымер",
    route_popup_entry: "Ориентир — центр Дымера",

    footer_copy: "© 2026 · Премиальный автосервис · Дымер. Демо-лендинг.",

    err_name: "Укажите имя (минимум 2 символа)",
    err_phone: "Введите полный номер Украины (+380 и 9 цифр)",
    err_email: "Некорректный email",
    err_service: "Выберите услугу",
    err_date: "Укажите дату",
    err_time: "Выберите время",
    err_agree: "Необходимо согласие",

    svc: {
      fullDiag: {
        title: "Комплексная диагностика",
        desc: "Считывание кодов, проверка электрики, отчёт в PDF.",
        tag: "Диагностика",
        dur: "2–3 ч",
      },
      engineScan: {
        title: "Диагностика ДВС",
        desc: "Компрессия, утечки, анализ параметров в реальном времени.",
        tag: "Диагностика",
        dur: "3–4 ч",
      },
      suspension: {
        title: "Подвеска и рулевое",
        desc: "Стойки, сайлентблоки, сход-развал на стенде.",
        tag: "Ремонт",
        dur: "от 1 дня",
      },
      brakes: {
        title: "Тормозная система",
        desc: "Диски, колодки, прокачка, диагностика ABS.",
        tag: "Ремонт",
        dur: "3–6 ч",
      },
      ac: {
        title: "Кондиционер и климат",
        desc: "Заправка, поиск утечек, замена компрессора.",
        tag: "Ремонт",
        dur: "2–5 ч",
      },
      detailing: {
        title: "Детейлинг и защита",
        desc: "Керамика, полировка, химчистка салона.",
        tag: "Уход",
        dur: "1–2 дня",
      },
      to: {
        title: "ТО по регламенту",
        desc: "Масло, фильтры, контрольный осмотр узлов.",
        tag: "Уход",
        dur: "2–4 ч",
      },
      electric: {
        title: "Автоэлектрика",
        desc: "Поиск КЗ, ремонт проводки, блоков управления.",
        tag: "Ремонт",
        dur: "от 3 ч",
      },
    },
  },

  uk: {
    meta_title: "STODYMER — преміум автосервіс · Димер",
    meta_desc:
      "STODYMER — автосервіс у м. Димер, Київська область. Діагностика, ремонт, детейлінг. Онлайн-запис. Ціни в гривнях.",

    nav_aria: "Головна навігація",
    nav_open: "Відкрити меню",
    nav_home: "Головна",
    nav_services: "Послуги",
    nav_pricing: "Прайс",
    nav_booking: "Записатися",
    nav_contacts: "Контакти",
    nav_route: "Як дістатися",
    nav_cta: "Запис",

    hero_eyebrow: "Преміум автосервіс · Димер, Київська область",
    hero_title_html:
      '<span class="gradient-text">Технології</span> та турбота<br /> про ваш автомобіль',
    hero_lead:
      "Діагностика зі звітом у застосунку, прозорі терміни та фіксовані етапи ремонту. Говоримо мовою цифр — без сюрпризів у чеку.",
    hero_cta_primary: "Записатися на сервіс",
    hero_cta_secondary: "Дивитися послуги",
    hero_stat_years: "років досвіду",
    hero_stat_clients: "задоволених клієнтів",
    hero_stat_support: "год підтримки",

    badge_warranty: "Гарантія на роботи",

    services_title: "Послуги",
    services_subtitle: "Оберіть категорію — картки підлаштуються під ваш запит.",
    filter_all: "Усі",
    filter_diag: "Діагностика",
    filter_repair: "Ремонт",
    filter_care: "Догляд",

    pricing_title: "Прайс",
    pricing_subtitle: "Орієнтовні ціни в гривнях. Підсумок після огляду та узгодження.",
    pricing_col_service: "Послуга",
    pricing_col_term: "Термін",
    pricing_col_from: "Від, ₴",
    pricing_note:
      "* Вказані стартові значення. Складні випадки — окрема кошторис до початку робіт.",

    booking_title: "Записатися",
    booking_subtitle_html:
      'Залиште заявку — передзвонимо й підтвердимо слот. Поля з <span class="req">*</span> обовʼязкові.',
    form_name_label: "Імʼя <span class=\"req\">*</span>",
    form_phone_label: "Телефон <span class=\"req\">*</span>",
    form_email_label: "Email",
    form_service_label: "Послуга <span class=\"req\">*</span>",
    form_date_label: "Дата <span class=\"req\">*</span>",
    form_time_label: "Час <span class=\"req\">*</span>",
    form_comment_label: "Коментар",
    form_agree_label: "Згоден на обробку персональних даних <span class=\"req\">*</span>",
    form_submit: "Надіслати заявку",
    booking_select_service: "Оберіть послугу",
    booking_select_time: "Час",
    placeholder_name: "Олексій",
    placeholder_phone: "+380 (67) 000-00-00",
    placeholder_email: "you@mail.ua",
    placeholder_comment: "Марка, модель, симптоми…",

    success_title: "Заявку прийнято",
    success_text: "Ми звʼяжемося з вами найближчим часом для підтвердження часу.",
    success_reset: "Нова заявка",

    contacts_title: "Контакти",
    contacts_subtitle: "Телефонуйте, пишіть у месенджери чи на пошту — швидко відповімо.",
    contact_phone_label: "Телефон",
    contact_social_label: "Соцмережі",
    social_tg_aria: "Telegram",
    social_ig_aria: "Instagram",
    social_wa_aria: "WhatsApp",

    route_title: "Як дістатися",
    route_subtitle: "Інтерактивна карта та орієнтири. Маршрут зʼявляється за кнопкою.",
    route_hint_default:
      "Натисніть «Показати маршрут», щоб побачити анімацію шляху від орієнтиру в місті.",
    route_hint_done:
      "Маршрут відображено. Можна наблизити карту коліщатком після кліку по карті.",
    route_btn: "Показати маршрут від орієнтиру",
    route_address: "м. Димер, Київська область, вул. Сервісна, 7",
    route_hours: "Пн–Сб 9:00–21:00 · Нд за записом",
    route_map_aria: "Карта розташування автосервісу в Димері",
    route_popup_garage: "STODYMER Lab · Димер",
    route_popup_entry: "Орієнтир — центр Димера",

    footer_copy: "© 2026 · Преміум автосервіс · Димер. Демо-лендинг.",

    err_name: "Вкажіть імʼя (мінімум 2 символи)",
    err_phone: "Введіть повний номер України (+380 та 9 цифр)",
    err_email: "Некоректний email",
    err_service: "Оберіть послугу",
    err_date: "Вкажіть дату",
    err_time: "Оберіть час",
    err_agree: "Потрібна згода",

    svc: {
      fullDiag: {
        title: "Комплексна діагностика",
        desc: "Зчитування кодів, перевірка електрики, звіт у PDF.",
        tag: "Діагностика",
        dur: "2–3 год",
      },
      engineScan: {
        title: "Діагностика ДВЗ",
        desc: "Компресія, витоки, аналіз параметрів у реальному часі.",
        tag: "Діагностика",
        dur: "3–4 год",
      },
      suspension: {
        title: "Підвіска та рульове",
        desc: "Стійки, сайлентблоки, розвал-збіг на стенді.",
        tag: "Ремонт",
        dur: "від 1 дня",
      },
      brakes: {
        title: "Гальмівна система",
        desc: "Диски, колодки, прокачування, діагностика ABS.",
        tag: "Ремонт",
        dur: "3–6 год",
      },
      ac: {
        title: "Кондиціонер та клімат",
        desc: "Заправка, пошук витоків, заміна компресора.",
        tag: "Ремонт",
        dur: "2–5 год",
      },
      detailing: {
        title: "Детейлінг та захист",
        desc: "Кераміка, полірування, хімчистка салону.",
        tag: "Догляд",
        dur: "1–2 дні",
      },
      to: {
        title: "ТО за регламентом",
        desc: "Олива, фільтри, контрольний огляд вузлів.",
        tag: "Догляд",
        dur: "2–4 год",
      },
      electric: {
        title: "Автоелектрика",
        desc: "Пошук КЗ, ремонт проводки, блоків керування.",
        tag: "Ремонт",
        dur: "від 3 год",
      },
    },
  },
};

/** Опис услуг: связь id формы и ключа локализации + цена в UAH */
const SERVICES = [
  { id: "full-diag", svcKey: "fullDiag", category: "diag", icon: "diag", priceUah: 1800 },
  { id: "engine-scan", svcKey: "engineScan", category: "diag", icon: "engine", priceUah: 2200 },
  { id: "suspension", svcKey: "suspension", category: "repair", icon: "susp", priceUah: 6500 },
  { id: "brakes", svcKey: "brakes", category: "repair", icon: "brake", priceUah: 4500 },
  { id: "ac", svcKey: "ac", category: "repair", icon: "ac", priceUah: 2800 },
  { id: "detailing", svcKey: "detailing", category: "care", icon: "shine", priceUah: 12000 },
  { id: "to", svcKey: "to", category: "care", icon: "maint", priceUah: 4500 },
  { id: "electric", svcKey: "electric", category: "repair", icon: "bolt", priceUah: 3000 },
];

const ICONS = {
  diag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6v6H9zM12 4v4M12 16v4M4 12h4M16 12h4"/></svg>`,
  engine: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 14h3l2 3h4l2-3h5v-4h-3l-1.5-3H10l-1.5 3H7"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>`,
  susp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 20h12M8 20V10l4-6 4 6v10"/><path d="M10 14h4"/></svg>`,
  brake: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg>`,
  ac: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 3v18M6 8l6-4 6 4M6 16l6 4 6-4"/><path d="M9 12h6"/></svg>`,
  shine: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><circle cx="12" cy="12" r="4"/></svg>`,
  maint: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M14.7 6.3a4 4 0 000 5.6l1 1-4 4-4-4 1-1a4 4 0 015.6-5.6z"/><path d="M8.5 15.5L6 18"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z"/></svg>`,
};

let activeFilter = "all";

function t(key) {
  const pack = STRINGS[currentLang];
  if (!pack) return key;
  const parts = key.split(".");
  let cur = pack;
  for (const p of parts) {
    if (cur && typeof cur === "object" && p in cur) cur = cur[p];
    else return key;
  }
  return typeof cur === "string" ? cur : key;
}

function svcField(svcKey, field) {
  const pack = STRINGS[currentLang]?.svc?.[svcKey];
  return pack?.[field] || "";
}

function formatPriceUah(n) {
  const loc = currentLang === "uk" ? "uk-UA" : "ru-UA";
  return new Intl.NumberFormat(loc, {
    style: "currency",
    currency: "UAH",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Применение переводов к элементам с data-i18n*
 */
function applyStaticI18n() {
  document.documentElement.lang = currentLang === "uk" ? "uk" : "ru";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key) el.innerHTML = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) el.setAttribute("placeholder", t(key));
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria-label");
    if (key) el.setAttribute("aria-label", t(key));
  });

  document.querySelectorAll("[data-i18n-content]").forEach((el) => {
    const key = el.getAttribute("data-i18n-content");
    if (key) el.setAttribute("content", t(key));
  });

  const nav = document.getElementById("navbar");
  if (nav && nav.hasAttribute("data-i18n-aria-label")) {
    nav.setAttribute("aria-label", t("nav_aria"));
  }

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (key) el.textContent = t(key);
  });

  const btnRu = document.getElementById("langRu");
  const btnUk = document.getElementById("langUk");
  if (btnRu && btnUk) {
    btnRu.classList.toggle("is-active", currentLang === "ru");
    btnUk.classList.toggle("is-active", currentLang === "uk");
    btnRu.setAttribute("aria-pressed", currentLang === "ru" ? "true" : "false");
    btnUk.setAttribute("aria-pressed", currentLang === "uk" ? "true" : "false");
  }

  updateMapPopups();
}

function updateMapPopups() {
  if (garageMarker) garageMarker.setPopupContent(t("route_popup_garage"));
  if (entryMarker) entryMarker.setPopupContent(t("route_popup_entry"));
  const hint = document.getElementById("routeHint");
  if (!hint) return;
  hint.textContent = hint.dataset.routeShown === "1" ? t("route_hint_done") : t("route_hint_default");
}

function setLang(lang) {
  if (lang !== "ru" && lang !== "uk") return;
  currentLang = lang;
  localStorage.setItem(STORAGE_LANG, lang);
  applyStaticI18n();
  renderServices();
  renderPricing();
  populateBookingSelects();
}

function initLangSwitcher() {
  document.getElementById("langRu")?.addEventListener("click", () => setLang("ru"));
  document.getElementById("langUk")?.addEventListener("click", () => setLang("uk"));
}

function renderServices() {
  const grid = document.getElementById("servicesGrid");
  if (!grid) return;

  grid.innerHTML = SERVICES.map((s) => {
    const hidden = activeFilter !== "all" && s.category !== activeFilter;
    const title = svcField(s.svcKey, "title");
    const desc = svcField(s.svcKey, "desc");
    const tag = svcField(s.svcKey, "tag");
    return `
      <article class="service-card${hidden ? " is-hidden" : ""}" data-category="${s.category}" data-service-id="${s.id}">
        <div class="service-card__icon">${ICONS[s.icon] || ICONS.diag}</div>
        <h3 class="service-card__title">${escapeHtml(title)}</h3>
        <p class="service-card__desc">${escapeHtml(desc)}</p>
        <span class="service-card__tag">${escapeHtml(tag)}</span>
      </article>
    `;
  }).join("");

  if (typeof gsap !== "undefined") {
    gsap.fromTo(
      ".service-card:not(.is-hidden)",
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "power2.out" }
    );
  }
}

function renderPricing() {
  const tbody = document.getElementById("pricingBody");
  if (!tbody) return;
  tbody.innerHTML = SERVICES.map((s) => {
    const title = svcField(s.svcKey, "title");
    const dur = svcField(s.svcKey, "dur");
    return `
    <tr>
      <td>${escapeHtml(title)}</td>
      <td>${escapeHtml(dur)}</td>
      <td>${escapeHtml(formatPriceUah(s.priceUah))}</td>
    </tr>
  `;
  }).join("");
}

function populateBookingSelects() {
  const serviceSelect = document.getElementById("service");
  const optPlaceholder = t("booking_select_service");
  if (serviceSelect) {
    const opts = SERVICES.map((s) => {
      const title = svcField(s.svcKey, "title");
      return `<option value="${escapeHtml(s.id)}">${escapeHtml(title)} — ${currentLang === "uk" ? "від" : "от"} ${formatPriceUah(s.priceUah)}</option>`;
    }).join("");
    serviceSelect.innerHTML = `<option value="">${escapeHtml(optPlaceholder)}</option>${opts}`;
  }

  const timeSelect = document.getElementById("time");
  if (timeSelect) {
    const slots = [];
    for (let h = 9; h <= 20; h++) {
      for (const m of [0, 30]) {
        if (h === 20 && m === 30) break;
        const label = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
        slots.push(`<option value="${label}">${label}</option>`);
      }
    }
    timeSelect.innerHTML = `<option value="">${escapeHtml(t("booking_select_time"))}</option>${slots.join("")}`;
  }

  const dateInput = document.getElementById("date");
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }
}

function initServiceFilter() {
  document.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activeFilter = btn.getAttribute("data-filter") || "all";

      document.querySelectorAll(".service-card").forEach((card) => {
        const cat = card.getAttribute("data-category");
        const show = activeFilter === "all" || cat === activeFilter;
        card.classList.toggle("is-hidden", !show);
      });

      if (typeof gsap !== "undefined") {
        gsap.fromTo(
          ".service-card:not(.is-hidden)",
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.4, stagger: 0.05, ease: "back.out(1.4)" }
        );
      }
    });
  });
}

function validateField(name, value, el) {
  switch (name) {
    case "name":
      if (!value || value.trim().length < 2) return t("err_name");
      break;
    case "phone": {
      const digits = value.replace(/\D/g, "");
      if (!digits.startsWith("380") || digits.length < 12) return t("err_phone");
      break;
    }
    case "email":
      if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return t("err_email");
      break;
    case "service":
      if (!value) return t("err_service");
      break;
    case "date":
      if (!value) return t("err_date");
      break;
    case "time":
      if (!value) return t("err_time");
      break;
    case "agree":
      if (!el.checked) return t("err_agree");
      break;
    default:
      break;
  }
  return "";
}

function showFieldError(fieldName, message) {
  const errEl = document.querySelector(`[data-for="${fieldName}"]`);

  if (fieldName === "agree") {
    const check = document.getElementById("agree")?.closest(".form__check");
    if (check) check.classList.toggle("has-error", !!message);
    if (errEl) errEl.textContent = message || "";
    return;
  }

  const fieldWrap = document.getElementById(fieldName)?.closest(".form__field");
  if (fieldWrap) fieldWrap.classList.toggle("has-error", !!message);
  if (errEl) errEl.textContent = message || "";
}

/**
 * Маска телефона Украины +380 (XX) XXX-XX-XX
 */
function initPhoneMask() {
  const phone = document.getElementById("phone");
  if (!phone) return;

  phone.addEventListener("input", () => {
    let d = phone.value.replace(/\D/g, "");
    if (d.startsWith("380")) {
      d = d.slice(0, 12);
    } else if (d.startsWith("0")) {
      d = ("380" + d.slice(1)).slice(0, 12);
    } else if (d.length > 0) {
      d = ("380" + d).slice(0, 12);
    }

    if (d.length === 0) {
      phone.value = "";
      return;
    }

    let out = "+380";
    if (d.length > 3) out += " (" + d.slice(3, 5);
    if (d.length >= 5) out += ") " + d.slice(5, 8);
    if (d.length >= 8) out += "-" + d.slice(8, 10);
    if (d.length >= 10) out += "-" + d.slice(10, 12);
    phone.value = out;
  });
}

function initBookingForm() {
  const form = document.getElementById("bookingForm");
  const success = document.getElementById("bookingSuccess");
  const resetBtn = document.getElementById("resetFormBtn");
  const bookingSection = document.querySelector(".booking__grid");

  if (!form) return;

  ["name", "phone", "email", "service", "date", "time"].forEach((fieldName) => {
    const el = document.getElementById(fieldName);
    if (!el) return;
    el.addEventListener("blur", () => {
      const msg = validateField(fieldName, el.value, el);
      showFieldError(fieldName, msg);
    });
  });

  const agree = document.getElementById("agree");
  if (agree) {
    agree.addEventListener("change", () => {
      const msg = validateField("agree", "", agree);
      showFieldError("agree", msg);
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = {
      name: document.getElementById("name")?.value?.trim() || "",
      phone: document.getElementById("phone")?.value || "",
      email: document.getElementById("email")?.value?.trim() || "",
      service: document.getElementById("service")?.value || "",
      date: document.getElementById("date")?.value || "",
      time: document.getElementById("time")?.value || "",
      agree: agree?.checked,
    };

    let valid = true;
    const fields = ["name", "phone", "email", "service", "date", "time", "agree"];
    fields.forEach((fn) => {
      const el = document.getElementById(fn);
      const val = fn === "agree" ? "" : data[fn];
      const msg = validateField(fn, val, el);
      showFieldError(fn, msg);
      if (msg) valid = false;
    });

    if (!valid) return;

    form.setAttribute("hidden", "");
    if (success) {
      success.hidden = false;
      if (typeof gsap !== "undefined") {
        gsap.fromTo(
          success.querySelector(".success-card"),
          { opacity: 0, y: 40, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "elastic.out(1, 0.65)" }
        );
      }
    }
    if (bookingSection) bookingSection.classList.add("is-success");
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      form.removeAttribute("hidden");
      if (success) success.hidden = true;
      if (bookingSection) bookingSection.classList.remove("is-success");
      populateBookingSelects();
      applyStaticI18n();
      document.querySelectorAll(".form__error").forEach((el) => {
        el.textContent = "";
      });
      document.querySelectorAll(".has-error").forEach((el) => el.classList.remove("has-error"));
    });
  }
}

function initSmoothNav() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const id = this.getAttribute("href");
      if (id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navHeight = document.querySelector(".nav-wrap")?.offsetHeight || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 12;
      window.scrollTo({ top, behavior: "smooth" });

      const menu = document.getElementById("navMenu");
      const toggle = document.getElementById("navToggle");
      if (menu?.classList.contains("is-open")) {
        menu.classList.remove("is-open");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      }
    });
  });
}

function initNavbarScroll() {
  const wrap = document.querySelector(".nav-wrap");
  if (!wrap) return;

  const onScroll = () => {
    wrap.classList.toggle("is-scrolled", window.scrollY > 32);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (typeof gsap !== "undefined") {
    gsap.from(".nav", { y: -12, opacity: 0, duration: 0.6, ease: "power2.out" });
  }
}

function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const open = !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
  });
}

function initScrollReveal() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  gsap.utils.toArray("[data-reveal]").forEach((el) => {
    const delay = parseFloat(el.getAttribute("data-reveal-delay") || "0", 10);
    gsap.fromTo(
      el,
      { opacity: 0, y: 48 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      }
    );
  });

  const heroVisual = document.querySelector(".hero__visual");
  if (heroVisual) {
    gsap.to(heroVisual, {
      y: 80,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });
  }
}

function animateCounters() {
  if (typeof gsap === "undefined") return;

  const loc = currentLang === "uk" ? "uk-UA" : "ru-RU";

  document.querySelectorAll("[data-count]").forEach((el) => {
    const end = parseInt(el.getAttribute("data-count"), 10);
    const obj = { val: 0 };
    gsap.to(obj, {
      val: end,
      duration: 2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
      },
      onUpdate: () => {
        el.textContent = Math.round(obj.val).toLocaleString(loc);
      },
    });
  });
}

function initWaveCanvas() {
  const canvas = document.getElementById("waveCanvas");
  if (!canvas || !canvas.getContext) return;

  const ctx = canvas.getContext("2d");
  let t = 0;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function draw() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;

    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      const baseY = h * (0.35 + i * 0.12);
      const hue = 190 + i * 25;
      ctx.strokeStyle = `hsla(${hue}, 80%, 55%, ${0.08 + i * 0.04})`;
      for (let x = 0; x <= w; x += 6) {
        const y = baseY + Math.sin((x + t * (40 + i * 10)) * 0.004 + i) * (12 + i * 4);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    t += 0.016;
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  draw();
}

/** Дымер, Киевская область — центр населённого пункта и точка сервиса */
const MAP_GARAGE = [50.7833, 30.8833];
const MAP_ENTRY = [50.7795, 30.8765];

function initMap() {
  const el = document.getElementById("map");
  if (!el || typeof L === "undefined") return;

  mapInstance = L.map(el, { scrollWheelZoom: false }).setView(MAP_GARAGE, 14);

  el.addEventListener("click", () => {
    mapInstance.scrollWheelZoom.enable();
  });
  el.setAttribute("tabindex", "0");
  el.addEventListener("focus", () => {
    mapInstance.scrollWheelZoom.enable();
  });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
  }).addTo(mapInstance);

  const garageIcon = L.divIcon({
    className: "map-marker map-marker--garage",
    html: "<span></span>",
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
  const entryIcon = L.divIcon({
    className: "map-marker map-marker--metro",
    html: "<span></span>",
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });

  garageMarker = L.marker(MAP_GARAGE, { icon: garageIcon }).addTo(mapInstance);
  entryMarker = L.marker(MAP_ENTRY, { icon: entryIcon }).addTo(mapInstance);
  updateMapPopups();

  routeLayerGroup = L.layerGroup().addTo(mapInstance);

  const routeCoords = [MAP_ENTRY, [50.7812, 30.8795], [50.7825, 30.8815], MAP_GARAGE];

  document.getElementById("routeBtn")?.addEventListener("click", () => {
    animateRoute(routeCoords);
    const hint = document.getElementById("routeHint");
    if (hint) {
      hint.textContent = t("route_hint_done");
      hint.dataset.routeShown = "1";
    }
  });

  if (!document.getElementById("leaflet-custom-css")) {
    const style = document.createElement("style");
    style.id = "leaflet-custom-css";
    style.textContent = `
      .map-marker span {
        display:block;width:100%;height:100%;border-radius:50%;
        box-shadow:0 0 12px currentColor;
      }
      .map-marker--garage span { background:#22d3ee;border:2px solid #a855f7;color:#22d3ee; }
      .map-marker--metro span { background:#6366f1;border:2px solid #fff;color:#6366f1; }
    `;
    document.head.appendChild(style);
  }

  /** После поворота экрана / изменения ширины — корректный размер тайлов карты */
  let resizeTimer;
  window.addEventListener(
    "resize",
    () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => mapInstance?.invalidateSize(), 180);
    },
    { passive: true }
  );
}

function animateRoute(latlngs) {
  if (!mapInstance || typeof L === "undefined") return;

  if (routePolyline) {
    routeLayerGroup.removeLayer(routePolyline);
    routePolyline = null;
  }

  const full = latlngs.map((c) => L.latLng(c[0], c[1]));
  routePolyline = L.polyline([], {
    color: "#22d3ee",
    weight: 4,
    opacity: 0.85,
    dashArray: "8 12",
    lineCap: "round",
  }).addTo(routeLayerGroup);

  let step = 0;
  const totalSteps = 48;

  const segmentLengths = [];
  let totalLen = 0;
  for (let i = 0; i < full.length - 1; i++) {
    const a = full[i];
    const b = full[i + 1];
    const d = a.distanceTo(b);
    segmentLengths.push(d);
    totalLen += d;
  }

  function interpolateAlong(targetDist) {
    let acc = 0;
    for (let i = 0; i < full.length - 1; i++) {
      const a = full[i];
      const b = full[i + 1];
      const segLen = segmentLengths[i];
      if (acc + segLen >= targetDist) {
        const tt = (targetDist - acc) / segLen;
        return [a.lat + (b.lat - a.lat) * tt, a.lng + (b.lng - a.lng) * tt];
      }
      acc += segLen;
    }
    return [full[full.length - 1].lat, full[full.length - 1].lng];
  }

  function tick() {
    step++;
    const pts = [];
    for (let j = 0; j <= step; j++) {
      const d = (j / totalSteps) * totalLen;
      pts.push(interpolateAlong(d));
    }
    routePolyline.setLatLngs(pts);
    if (step < totalSteps) {
      requestAnimationFrame(tick);
    } else {
      mapInstance.fitBounds(routePolyline.getBounds(), { padding: [40, 40] });
    }
  }

  tick();
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  initLangSwitcher();
  applyStaticI18n();

  renderServices();
  renderPricing();
  populateBookingSelects();
  initServiceFilter();
  initPhoneMask();
  initBookingForm();
  initSmoothNav();
  initMobileNav();
  initWaveCanvas();
  initMap();
  initNavbarScroll();

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    initScrollReveal();
    animateCounters();
  } else {
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      el.style.opacity = "1";
    });
  }
});
