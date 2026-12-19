/* ===== НАСТРОЙКИ: замените на свои данные ===== */
const CONFIG = {
  telegramUsername: "Multiplem",   // без @
  phone: "+995 598 20 26 52",
  greeting: "Здравствуйте! Хочу заказать услугу в BELIKX PC SERVICE." // текст, который появится в чате, если клиент перешёл в Telegram без формы
};
/* =============================================== */
const $ = id => document.getElementById(id);
$("yr").textContent = new Date().getFullYear();
$("tgText").textContent = "@" + CONFIG.telegramUsername;
$("tgLink").href = "https://t.me/" + CONFIG.telegramUsername + "?text=" + encodeURIComponent(CONFIG.greeting);
$("phText").textContent = CONFIG.phone;
$("phLink").href = "tel:" + CONFIG.phone.replace(/[^+\d]/g, "");

function check() {
  const v = { name: $("name").value.trim(), contact: $("contact").value.trim(), service: $("service").value, msg: $("msg").value.trim() };
  const e = {};
  if (v.name.length < 2) e.name = "Укажите имя, минимум 2 символа.";
  if (!(/^@?[A-Za-z0-9_]{5,32}$/.test(v.contact) || /^\+?[\d\s()-]{7,18}$/.test(v.contact))) e.contact = "Укажите Telegram (@username) или телефон.";
  if (!v.service) e.service = "Выберите услугу.";
  if (v.msg.length < 10) e.msg = "Опишите задачу хотя бы в нескольких словах (от 10 символов).";
  ["name", "contact", "service", "msg"].forEach(k => $("e-" + k).textContent = e[k] || "");
  return Object.keys(e).length ? null : v;
}
$("f").addEventListener("submit", ev => {
  ev.preventDefault();
  const v = check();
  if (!v) return;
  const text = "Заявка BELIKX PC SERVICE\nИмя: " + v.name + "\nКонтакт: " + v.contact + "\nУслуга: " + v.service + "\nЗадача: " + v.msg;
  const url = "https://t.me/" + CONFIG.telegramUsername + "?text=" + encodeURIComponent(text);
  const ok = $("ok");
  ok.textContent = "Открываем Telegram с готовой заявкой. Нажмите «Отправить» в чате, чтобы заявка дошла до нас.";
  ok.classList.add("show");
  window.open(url, "_blank", "noopener");
});
["name", "contact", "service", "msg"].forEach(k => $(k).addEventListener("input", () => $("e-" + k).textContent = ""));

/* ===== Меню, кнопка «Наверх», футер, портфолио ===== */
const menu = $("menu"), burger = $("burger"), up = $("up");
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", menu.classList.toggle("open")));
menu.addEventListener("click", e => { if (e.target.closest("a")) { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });
addEventListener("scroll", () => up.classList.toggle("show", scrollY > 700), { passive: true });
up.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
$("fTg").textContent = "@" + CONFIG.telegramUsername;
$("fTg").href = $("tgLink").href;
$("fPh").textContent = CONFIG.phone;
$("fPh").href = $("phLink").href;

/* Портфолио: добавляйте реальные работы сюда, фото кладите в images/portfolio/ */
const PORTFOLIO = [
  // { src: "images/portfolio/work-1.jpg", title: "Переустановка Windows" },
];
if (PORTFOLIO.length) {
  const box = $("worksBox");
  box.className = "works";
  box.textContent = "";
  PORTFOLIO.forEach(w => {
    const f = document.createElement("figure"), i = new Image(), c = document.createElement("figcaption");
    i.src = w.src; i.alt = w.title; i.loading = "lazy"; c.textContent = w.title;
    f.append(i, c); box.append(f);
  });
}

