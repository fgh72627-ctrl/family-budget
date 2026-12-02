// Мега Дорого Багато — семейный бюджет (Supabase + PWA)
{
const cfg = window.APP_CONFIG || {};
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtE = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money = n => fmtE.format(n || 0);
const pad = n => String(n).padStart(2, "0");
const ymd = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const today = () => ymd(new Date());
const str = (v, n) => String(v ?? "").slice(0, n);
const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- icons ----------
const IC = {
  food: "M3 4h2l2.4 10.2a2 2 0 0 0 2 1.6h7.5a2 2 0 0 0 2-1.5L21 8H6.2M9 20h.01M18 20h.01",
  home: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  car: "M5 17h14v-4l-2-5H7l-2 5zM7 17v2M17 17v2M5 13h14M8 15h.01M16 15h.01",
  cafe: "M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h2a2 2 0 0 1 0 4h-2M8 3v2M12 3v2",
  health: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
  cloth: "M8 4l4 2 4-2 4 4-3 3v9H7v-9L4 8z",
  fun: "M6 9h12a3 3 0 0 1 3 3v3a3 3 0 0 1-5 2l-1-1H9l-1 1a3 3 0 0 1-5-2v-3a3 3 0 0 1 3-3zM8 11v3M6.5 12.5h3M15 12h.01M17 14h.01",
  other: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12h.01M12 12h.01M16 12h.01",
  salary: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  gift: "M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0",
  iother: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v8M8 12h8",
  tx: "M7 7h13l-3-3M17 17H4l3 3",
  ana: "M5 20V10M12 20V4M19 20v-7",
  cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  menu: "M7 3v8a2 2 0 0 0 2 2v8M11 3v8a2 2 0 0 1-2 2M9 3v6M17 21V3c-2 1-3 4-3 8h3",
  goal: "M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 11a1 1 0 1 0 1 1M21 3l-8 8M16 3h5v5",
  plan: "M5 4h14v16H5zM9 8h6M9 12h6M9 16h3",
  rates: "M4 8h13l-3-3M20 16H7l3 3",
  rec: "M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5",
  gear: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM19 13.5l1.8 1.4-2 3.4-2.2-.8a7 7 0 0 1-1.7 1l-.4 2.3h-4l-.4-2.3a7 7 0 0 1-1.7-1l-2.2.8-2-3.4L5 13.5a7 7 0 0 1 0-2L3.2 10l2-3.4 2.2.8a7 7 0 0 1 1.7-1L9.5 4h4l.4 2.4a7 7 0 0 1 1.7 1l2.2-.8 2 3.4L19 11.5a7 7 0 0 1 0 2z",
  minus: "M12 5v14M6 13l6 6 6-6",
  up: "M12 19V5M6 11l6-6 6 6",
  wallet: "M3 7h15a3 3 0 0 1 3 3v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l12-3v3M16 13h2",
  piggy: "M5 11a7 6 0 0 1 12-3l3-1-1 4a6 6 0 0 1 0 4l-2 1v3h-3v-2H9v2H6v-3a6 6 0 0 1-1-5zM15 10h.01",
  report: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5",
  more: "M5 12h.01M12 12h.01M19 12h.01"
};
const icon = (k, color) => `<svg viewBox="0 0 24 24"${color ? ` style="stroke:${color}"` : ""}><path d="${IC[k] || IC.other}"/></svg>`;

const EXP = [["food","Продукты","#f1c45c"],["home","Жильё","#2fd08b"],["car","Транспорт","#f59e3b"],["cafe","Кафе","#ff7a59"],["health","Здоровье","#4fd1e8"],["cloth","Одежда","#c06bff"],["fun","Развлечения","#ff4d8a"],["other","Другое","#b8a6d9"]];
const INC = [["salary","Зарплата","#2fd08b"],["gift","Подарок","#f1c45c"],["iother","Другое","#8fd3ff"]];
const CAT = {}; [...EXP, ...INC].forEach(c => CAT[c[0]] = { n: c[1], c: c[2] });
const PRESETS = {
  eco:  { n: "Экономно", save: 15, p: { food: 25, home: 32, car: 8, cafe: 3, health: 5, cloth: 4, fun: 3, other: 5 } },
  std:  { n: "Стандарт", save: 10, p: { food: 22, home: 30, car: 10, cafe: 6, health: 5, cloth: 6, fun: 6, other: 5 } },
  free: { n: "Свободно", save: 5,  p: { food: 20, home: 28, car: 10, cafe: 10, health: 5, cloth: 8, fun: 10, other: 4 } }
};
const GROUPS = ["Мясо и рыба","Молочное и яйца","Крупы и макароны","Овощи и фрукты","Хлеб","Бакалея","Напитки","Бытовое"];
const SCHEMES = [["royal","Королевская","#8b3dff","#f1c45c"],["emerald","Изумрудная","#10b981","#f1c45c"],["ruby","Рубиновая","#e11d48","#f1c45c"],["sapphire","Сапфировая","#3b6cff","#cfd8ea"]];
const NAV = [["home","Главная","home"],["tx","Транзакции","tx"],["cal","Календарь","cal"],["ana","Аналитика","ana"],["goals","Цели и накопления","goal"],["plan","План бюджета","plan"],["rec","Регулярные платежи","rec"],["shop","Покупки","food"],["menu","Меню на неделю","menu"],["rates","Курсы валют","rates"],["set","Настройки","gear"]];
const BNAV = [["home","Главная","home"],["tx","Транзакции","tx"],["cal","Календарь","cal"],["shop","Покупки","food"],["more","Ещё","more"]];
const GOAL_ART = ["car","house","plane","phone","gem"];

// ---------- 3D crown ----------
let crownN = 0;
function crownSVG() {
  const i = "c" + (++crownN);
  return `<svg viewBox="0 0 120 100" aria-hidden="true"><defs>
  <linearGradient id="${i}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--goldl)"/><stop offset=".45" style="stop-color:var(--gold)"/><stop offset="1" style="stop-color:var(--gold2)"/></linearGradient>
  <linearGradient id="${i}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--gold2)"/><stop offset="1" stop-color="#3a2404"/></linearGradient>
  <linearGradient id="${i}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--goldl)"/><stop offset=".5" style="stop-color:var(--gold)"/><stop offset="1" stop-color="#6b430a"/></linearGradient>
  <radialGradient id="${i}r" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#ffd0da"/><stop offset=".4" stop-color="#ff3b5c"/><stop offset="1" stop-color="#6d0718"/></radialGradient>
  <radialGradient id="${i}p" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#f0d8ff"/><stop offset=".4" stop-color="#9b4dff"/><stop offset="1" stop-color="#330a66"/></radialGradient>
  <radialGradient id="${i}o" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fffbe8"/><stop offset=".5" style="stop-color:var(--gold)"/><stop offset="1" stop-color="#7a4d0c"/></radialGradient>
  <clipPath id="${i}k"><path d="M14 72L20 30 39 52 60 16 81 52 100 30 106 72z M10 68h100v17H10z"/></clipPath></defs>
  <g class="c3d">
  <ellipse cx="60" cy="95" rx="44" ry="4" fill="#000" opacity=".45"/>
  <path d="M18 70L25 33 42 52 63 19 84 52 104 33 110 70z" fill="url(#${i}s)"/>
  <path d="M14 72L20 30 39 52 60 16 81 52 100 30 106 72z" fill="url(#${i}f)"/>
  <path d="M20 30L39 52 60 16 81 52 100 30" fill="none" stroke="#fff8d8" stroke-opacity=".7" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M39 52L60 16 60 70z" fill="#fff" opacity=".14"/>
  <path d="M81 52L60 16 60 70z" fill="#000" opacity=".12"/>
  <rect x="14" y="72" width="96" height="16" rx="4" fill="#4a2e06" opacity=".7"/>
  <rect x="10" y="68" width="100" height="17" rx="4" fill="url(#${i}b)"/>
  <rect x="12" y="69.5" width="96" height="3" rx="1.5" fill="#fff" opacity=".45"/>
  <ellipse cx="60" cy="76.5" rx="7" ry="5.4" fill="url(#${i}r)" stroke="#5a3a06" stroke-width="1"/>
  <ellipse cx="36" cy="76.5" rx="5" ry="4" fill="url(#${i}p)" stroke="#5a3a06" stroke-width="1"/>
  <ellipse cx="84" cy="76.5" rx="5" ry="4" fill="url(#${i}p)" stroke="#5a3a06" stroke-width="1"/>
  <circle cx="20" cy="29" r="5.5" fill="url(#${i}o)"/><circle cx="100" cy="29" r="5.5" fill="url(#${i}o)"/><circle cx="60" cy="14" r="7" fill="url(#${i}r)"/>
  <circle cx="58" cy="11.5" r="2" fill="#fff" opacity=".8"/>
  <path d="M60 44l4 8-4 8-4-8z" fill="url(#${i}p)" stroke="#5a3a06" stroke-width=".8"/>
  <g clip-path="url(#${i}k)"><rect class="shine" x="0" y="0" width="18" height="100" fill="#fff" opacity=".45" transform="skewX(-20)"/></g>
  </g></svg>`;
}
function mountCrowns(root) { (root || document).querySelectorAll("[data-crown]").forEach(el => { if (!el.firstChild) el.innerHTML = crownSVG(); }); }

function buildCity() {
  let s = 7, x = 0, b = "", w = "";
  const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  while (x < 900) {
    const bw = 18 + r() * 34, bh = 30 + r() * 110, y = 160 - bh;
    b += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}"/>`;
    if (r() > .7) b += `<rect x="${(x + bw / 2 - 1).toFixed(1)}" y="${(y - 14).toFixed(1)}" width="2" height="14"/>`;
    for (let yy = y + 8; yy < 154; yy += 9) for (let xx = x + 4; xx < x + bw - 5; xx += 7) if (r() > .72) w += `<rect x="${xx.toFixed(1)}" y="${yy.toFixed(1)}" width="3" height="4" opacity="${(.35 + r() * .6).toFixed(2)}"/>`;
    x += bw + 2 + r() * 6;
  }
  $("city").innerHTML = b; $("cityw").innerHTML = w;
}

let artN = 0;
function goalArt(kind) {
  const g = "gs" + (++artN);
  const sky = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0618"/><stop offset="1" style="stop-color:var(--glow)" stop-opacity=".55"/></linearGradient></defs><rect width="300" height="130" fill="url(#${g})"/><circle cx="250" cy="28" r="12" fill="#fff6d0" opacity=".85"/>`;
  const stars = [20, 60, 110, 150, 200, 280].map((x, i) => `<circle cx="${x}" cy="${10 + (i * 13) % 40}" r="1" fill="#fff" opacity=".7"/>`).join("");
  const art = {
    house: `<path d="M60 104V62l50-30 50 30v42z" fill="#120a1e"/><path d="M50 64l60-38 60 38" fill="none" style="stroke:var(--gold)" stroke-width="3"/><rect x="160" y="70" width="80" height="34" fill="#170d26"/><g style="fill:var(--gold)"><rect x="76" y="70" width="16" height="12"/><rect x="128" y="70" width="16" height="12"/><rect x="100" y="82" width="20" height="22"/><rect x="172" y="78" width="22" height="10"/><rect x="206" y="78" width="22" height="10"/></g><rect x="40" y="108" width="220" height="10" rx="5" fill="#4fd1e8" opacity=".7"/>`,
    car: `<path d="M40 100c4-14 20-22 46-24l30-16c18-6 60-6 84 4l28 14c16 2 30 8 32 22z" fill="#0d0716" style="stroke:var(--glow2)" stroke-width="1.5"/><path d="M124 64l-22 14h104l-20-12c-18-6-46-6-62-2z" style="fill:var(--glow)" opacity=".45"/><circle cx="92" cy="102" r="13" fill="#05030a" style="stroke:var(--gold)" stroke-width="3"/><circle cx="214" cy="102" r="13" fill="#05030a" style="stroke:var(--gold)" stroke-width="3"/><path d="M262 92h10" stroke="#ff4d5e" stroke-width="4"/><path d="M42 92h12" stroke="#fff6d0" stroke-width="4"/><rect x="30" y="116" width="250" height="3" style="fill:var(--glow2)" opacity=".5"/>`,
    plane: `<path d="M40 84l210-34c14-2 16 8 4 12L60 100z" fill="#e9e3f5"/><path d="M130 70l-30-36h16l44 30zM120 88l-18 26h14l32-30zM46 84l-10-18h10l18 14z" style="fill:var(--gold)"/><path d="M10 112c60-10 120-6 280-20" style="stroke:var(--glow2)" stroke-dasharray="4 6" fill="none"/>`,
    phone: `<rect x="115" y="14" width="70" height="108" rx="12" fill="#0d0716" style="stroke:var(--gold)" stroke-width="3"/><rect x="122" y="26" width="56" height="84" rx="6" style="fill:var(--glow)" opacity=".6"/><circle cx="150" cy="70" r="16" fill="none" style="stroke:var(--goldl)" stroke-width="3"/>`,
    gem: `<path d="M110 40h80l26 26-66 52-66-52z" style="fill:var(--glow)"/><path d="M110 40l40 78 40-78M84 66h132M130 40l-16 26 36 52 36-52-16-26" fill="none" stroke="#fff" stroke-opacity=".5"/>`
  };
  return `<svg viewBox="0 0 300 130" preserveAspectRatio="xMidYMid slice">${sky}${stars}${art[kind] || art.gem}</svg>`;
}

const flag = k => ({
  EUR: `<svg class="flag" viewBox="0 0 30 20" style="width:34px;height:24px;border-radius:5px"><rect width="30" height="20" fill="#1f3fbf"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${(15 + 6 * Math.cos(i * Math.PI / 6)).toFixed(2)}" cy="${(10 + 6 * Math.sin(i * Math.PI / 6)).toFixed(2)}" r=".9" fill="#ffd700"/>`).join("")}</svg>`,
  USD: `<svg class="flag" viewBox="0 0 30 20" style="width:34px;height:24px;border-radius:5px"><rect width="30" height="20" fill="#fff"/>${[0, 2, 4, 6, 8, 10, 12].map(i => `<rect y="${(i * 20 / 13).toFixed(2)}" width="30" height="${(20 / 13).toFixed(2)}" fill="#b22234"/>`).join("")}<rect width="13" height="10.8" fill="#3c3b6e"/></svg>`,
  UAH: `<svg class="flag" viewBox="0 0 30 20" style="width:34px;height:24px;border-radius:5px"><rect width="30" height="10" fill="#0057b7"/><rect y="10" width="30" height="10" fill="#ffd700"/></svg>`
}[k]);

// ---------- state ----------
const st = { page: "home", m: today().slice(0, 7), ana: "m", type: "exp", cat: "food", confirm: null, buying: false, income: 0, incTouched: false, preset: null,
  days: 7, mday: 0, unpick: new Set(), prefs: {}, prefsSet: false, authMode: "in", busy: false, calSel: today(), txFilter: "all", txQ: "", alerts: false };
let sb = null, me = null, curUid, hh = null, members = [], tx = [], shop = [], settings = {}, loaded = false, chan = null, rates = null;

function toast(t) { const e = $("toast"); e.textContent = t; e.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => e.hidden = true, 2800); }
function errText(e) {
  const m = (e && (e.message || e.error_description)) || "";
  if (/Invalid login/i.test(m)) return "Неверная почта или пароль";
  if (/already registered/i.test(m)) return "Эта почта уже зарегистрирована, просто войди";
  if (/Password should be/i.test(m)) return "Пароль должен быть не короче 6 символов";
  if (/Email not confirmed/i.test(m)) return "Подтверди почту по ссылке из письма";
  if (/Failed to fetch|NetworkError/i.test(m)) return "Нет интернета";
  return m || "Что-то пошло не так";
}
async function run(q, ok) { const { error } = await q; if (error) { toast(errText(error)); return false; } if (ok) toast(ok); return true; }
const limits = () => (settings.budget && settings.budget.limits) || {};
const plan = () => settings.plan || null;
const goals = () => (Array.isArray(settings.goals) ? settings.goals : []);
const recs = () => (Array.isArray(settings.recurring) ? settings.recurring : []);
const monthTx = m => tx.filter(t => (t.date || "").slice(0, 7) === m);
const sumT = (l, t) => l.filter(x => x.type === t).reduce((a, x) => a + x.amount, 0);
function shiftM(m, k) { const [y, mo] = m.split("-").map(Number); const d = new Date(y, mo - 1 + k, 1); return d.getFullYear() + "-" + pad(d.getMonth() + 1); }
function mLabel(m, short) { const [y, mo] = m.split("-").map(Number); return new Date(y, mo - 1, 1).toLocaleDateString("ru-RU", short ? { month: "short" } : { month: "long", year: "numeric" }).replace(".", "").replace(" г", ""); }
function sumBy(list) { const o = {}; list.filter(t => t.type === "exp").forEach(t => o[t.cat] = (o[t.cat] || 0) + t.amount); return o; }
function who(id) { if (id === me) return "Я"; const m = members.find(x => x.user_id === id); return (m && m.display_name) || "Партнёр"; }
function myName() { const m = members.find(x => x.user_id === me); return (m && m.display_name) || "Бро"; }
function parseAmt(v) { const n = parseFloat(String(v).replace(/\s/g, "").replace(",", ".")); return isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : 0; }
const pct = (a, b) => b ? Math.round((a - b) / Math.abs(b) * 1000) / 10 : 0;
const uid = () => Math.random().toString(36).slice(2, 10);
const cssv = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

// ---------- theme ----------
function setScheme(k) { document.documentElement.dataset.scheme = k; try { localStorage.setItem("scheme", k); } catch (e) {} const mt = document.querySelector("meta[name=theme-color]"); const c = cssv("--bg"); if (mt && c) mt.content = c; }
try { setScheme(localStorage.getItem("scheme") || "royal"); } catch (e) { setScheme("royal"); }

// ---------- gate ----------
function showGate(kind, msg) {
  $("app").hidden = true; $("gate").hidden = false;
  let h = `<div class="crown-wrap big" data-crown></div><h1>МЕГА ДОРОГО<br>БАГАТО</h1>`;
  if (kind === "setup") h += `<p class="note">Открой файл <b>config.js</b> и вставь URL и anon key из Supabase.</p>`;
  else if (kind === "auth") h += `<p class="note">${st.authMode === "in" ? "Войди в свой аккаунт" : "Создай аккаунт, это бесплатно"}</p>
    <form id="authForm" class="card gold"><label for="aEmail" style="margin-top:0">Почта</label><input id="aEmail" type="email" autocomplete="email" required>
    <label for="aPass">Пароль</label><input id="aPass" type="password" autocomplete="${st.authMode === "in" ? "current-password" : "new-password"}" minlength="6" required>
    <button class="btn w100" style="margin-top:18px" type="submit">${st.authMode === "in" ? "Войти" : "Зарегистрироваться"}</button></form>
    <button class="lnk" style="margin-top:14px;padding:10px" data-act="authSwitch">${st.authMode === "in" ? "Нет аккаунта? Регистрация" : "Уже есть аккаунт? Войти"}</button>`;
  else if (kind === "hh") h += `<p class="note">Один создаёт кошелёк, второй подключается по коду.</p>
    <form id="createForm" class="card gold"><div class="ch"><h2>Создать кошелёк</h2></div><label for="cMe" style="margin-top:0">Как тебя звать</label><input id="cMe" placeholder="Например: Саша" required><button class="btn w100" style="margin-top:16px" type="submit">Создать</button></form>
    <form id="joinForm" class="card"><div class="ch"><h2>Подключиться по коду</h2></div><label for="jCode" style="margin-top:0">Код приглашения</label><input id="jCode" placeholder="A1B2C3" autocapitalize="characters" required><label for="jMe">Как тебя звать</label><input id="jMe" placeholder="Например: Катя" required><button class="btn out w100" style="margin-top:16px" type="submit">Подключиться</button></form>
    <button class="lnk" style="margin-top:12px;padding:10px" data-act="logout">Выйти из аккаунта</button>`;
  else h += `<p class="note">Загружаю…</p>`;
  if (msg) h += `<p class="note">${esc(msg)}</p>`;
  $("gate").innerHTML = `<div class="gbox">${h}</div>`; mountCrowns($("gate"));
}

// ---------- data ----------
async function loadTx() { const { data, error } = await sb.from("tx").select("*").eq("household_id", hh.id).order("date", { ascending: false }).order("created_at", { ascending: false }).limit(5000); if (!error) tx = (data || []).map(r => ({ ...r, amount: +r.amount })); }
async function loadShop() { const { data, error } = await sb.from("shop").select("*").eq("household_id", hh.id).order("created_at"); if (!error) shop = data || []; }
async function loadSettings() { const { data, error } = await sb.from("settings").select("key,value").eq("household_id", hh.id); if (!error) { settings = {}; (data || []).forEach(r => settings[r.key] = r.value); if (!st.prefsSet && settings.menu && settings.menu.prefs && typeof settings.menu.prefs === "object") { st.prefs = { ...settings.menu.prefs }; st.prefsSet = true; } } }
async function loadMembers() { const { data, error } = await sb.from("members").select("user_id,display_name").eq("household_id", hh.id); if (!error) members = data || []; }
const LOADERS = { tx: loadTx, shop: loadShop, settings: loadSettings, members: loadMembers };
async function loadAll() { await Promise.all(Object.values(LOADERS).map(f => f())); loaded = true; render(true); }
const pending = {};
function queue(t) { clearTimeout(pending[t]); pending[t] = setTimeout(async () => { await LOADERS[t](); render(); }, 250); }
async function saveSetting(key, value) { const ok = await run(sb.from("settings").upsert({ household_id: hh.id, key, value, updated_at: new Date().toISOString() })); if (ok) settings[key] = value; return ok; }
const hm = () => new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
function setSync(ok, t) { $("syncDot").className = "dot " + (ok ? "ok" : "bad"); $("syncTxt").textContent = t; }
function subscribe() {
  if (chan) sb.removeChannel(chan);
  chan = sb.channel("hh-" + hh.id);
  ["tx", "shop", "settings", "members"].forEach(t => chan.on("postgres_changes", { event: "*", schema: "public", table: t, filter: "household_id=eq." + hh.id }, () => { queue(t); setSync(true, "Синхронизировано • " + hm()); }));
  chan.subscribe(s => setSync(s === "SUBSCRIBED", s === "SUBSCRIBED" ? "Синхронизировано • " + hm() : "Нет связи с сервером"));
}
async function loadHH() {
  showGate("loading");
  const { data, error } = await sb.from("members").select("household_id").eq("user_id", me).limit(1);
  if (error) { showGate("auth", errText(error)); return; }
  if (!data.length) { showGate("hh"); return; }
  const r = await sb.from("households").select("*").eq("id", data[0].household_id).single();
  if (r.error) { showGate("hh", errText(r.error)); return; }
  hh = r.data; loaded = false; $("gate").hidden = true; $("app").hidden = false; render(true); await loadAll(); subscribe(); loadRates();
}

// ---------- rates ----------
async function loadRates(force) {
  try { const c = JSON.parse(localStorage.getItem("rates") || "null"); if (c) rates = c; } catch (e) {}
  if (!force && rates && Date.now() - rates.at < 6 * 3600e3) return;
  try {
    const r = await fetch("https://open.er-api.com/v6/latest/EUR").then(r => r.json());
    if (r && r.rates && r.rates.USD && r.rates.UAH) { rates = { USD: r.rates.USD, UAH: r.rates.UAH, at: Date.now() }; try { localStorage.setItem("rates", JSON.stringify(rates)); } catch (e) {} if (st.page === "rates" || st.page === "home") render(); }
  } catch (e) { if (force) toast("Не удалось обновить курсы, показаны сохранённые"); }
}

// ---------- charts ----------
function countUp(root) {
  root.querySelectorAll("[data-count]").forEach(el => {
    const to = +el.dataset.count;
    if (reduce) { el.textContent = money(to); return; }
    const t0 = performance.now(), d = 900;
    const step = t => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = money(to * e); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
function donutSVG(by, total, label) {
  const C = 2 * Math.PI * 42; let off = 0, segs = "";
  EXP.forEach(([k, , c]) => { const v = by[k] || 0; if (!v || !total) return; const len = v / total * C; segs += `<circle class="seg" cx="50" cy="50" r="42" fill="none" stroke="${c}" stroke-width="13" stroke-dasharray="0 ${C}" data-da="${Math.max(len - .8, .3)} ${C}" stroke-dashoffset="${-off}"/>`; off += len; });
  return `<div class="donut"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="13"/>${segs}<circle cx="50" cy="50" r="34" fill="none" style="stroke:var(--gold)" stroke-opacity=".25" stroke-width=".5"/></svg><div class="c"><b class="num" data-count="${total}">${money(total)}</b><span>${label}</span></div></div>`;
}
function animateDonuts(root) { requestAnimationFrame(() => requestAnimationFrame(() => root.querySelectorAll("circle.seg").forEach(c => c.setAttribute("stroke-dasharray", c.dataset.da)))); }
function legendHTML(by, total) {
  return `<div class="legend">${EXP.filter(c => by[c[0]]).sort((a, b) => by[b[0]] - by[a[0]]).map(([k, n, c]) => `<div class="li"><span class="dot" style="background:${c}"></span>${icon(k)}<span>${esc(n)}</span><span class="p">${(by[k] / total * 100).toFixed(1)}%</span><span class="a num">${esc(money(by[k]))}</span></div>`).join("") || `<div class="empty">Нет трат за период</div>`}</div>`;
}
const lineObs = new WeakMap();
function drawLine(box, labels, series, animate) {
  const svg = box.querySelector("svg"), tipEl = box.querySelector(".tip");
  const draw = anim => {
    const W = box.clientWidth, H = box.clientHeight, L = 40, R = 12, T = 14, B = 26;
    if (!W || !H) return;
    const mx = Math.max(10, ...series.flatMap(s => s.vals)) * 1.1, p10 = Math.pow(10, Math.floor(Math.log10(mx)));
    const step = p10 * (mx / p10 > 5 ? 2 : mx / p10 > 2 ? 1 : .5);
    const X = i => L + (labels.length < 2 ? 0 : i * (W - L - R) / (labels.length - 1)), Y = v => T + (1 - v / mx) * (H - T - B);
    let g = "";
    for (let v = 0; v <= mx; v += step) g += `<line x1="${L}" x2="${W - R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="rgba(255,255,255,.06)"/><text class="lbl" x="${L - 8}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${v >= 1000 ? +(v / 1000).toFixed(1) + "k" : Math.round(v)}</text>`;
    labels.forEach((l, i) => { if (W < 420 && labels.length > 7 && i % 2) return; g += `<text class="lbl" x="${X(i).toFixed(1)}" y="${H - 6}" text-anchor="middle">${esc(l)}</text>`; });
    series.forEach((s, si) => {
      const pts = s.vals.map((v, i) => [X(i), Y(v)]), d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join("");
      g += `<path d="${d}L${X(labels.length - 1).toFixed(1)} ${H - B}L${L} ${H - B}Z" fill="${s.color}" opacity=".08"/>`;
      g += `<path class="${anim ? "draw" : ""}" d="${d}" fill="none" stroke="${s.color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" style="filter:drop-shadow(0 0 6px ${s.color});animation-delay:${si * .2}s"/>`;
      g += pts.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="#0b0712" stroke="${s.color}" stroke-width="2.5"/>`).join("");
    });
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.innerHTML = g;
    svg.querySelectorAll("path.draw").forEach(p => p.style.setProperty("--len", p.getTotalLength()));
    box.onpointermove = ev => {
      const r = box.getBoundingClientRect(), x = ev.clientX - r.left;
      const i = Math.max(0, Math.min(labels.length - 1, Math.round((x - L) / ((W - L - R) / Math.max(1, labels.length - 1)))));
      tipEl.hidden = false; tipEl.style.left = X(i) + "px"; tipEl.style.top = Y(Math.max(...series.map(s => s.vals[i]))) + "px";
      tipEl.innerHTML = `<b>${esc(labels[i])}</b><br>` + series.map(s => `<span style="color:${s.color}">●</span> ${esc(s.name)}: ${esc(money(s.vals[i]))}`).join("<br>");
    };
    box.onpointerleave = () => tipEl.hidden = true;
  };
  draw(animate); let w = box.clientWidth;
  const ro = new ResizeObserver(() => { if (Math.abs(box.clientWidth - w) > 4) { w = box.clientWidth; draw(false); } }); ro.observe(box); lineObs.set(box, ro);
}
function months(n, end) { const a = []; for (let i = n - 1; i >= 0; i--) a.push(shiftM(end, -i)); return a; }
function sparkHTML(vals, color) { const mx = Math.max(1, ...vals.map(Math.abs)); return `<div class="spark">${vals.map((v, i) => `<i style="height:${Math.max(8, Math.abs(v) / mx * 100)}%;background:${color};opacity:${(.45 + i / vals.length * .55).toFixed(2)};transition-delay:${i * 60}ms"></i>`).join("")}</div>`; }

// ---------- header & alerts ----------
function alertsList() {
  const a = [], L = limits(), m = today().slice(0, 7), by = sumBy(monthTx(m)), dnow = new Date().getDate();
  EXP.forEach(([k, n]) => { const lim = +L[k] || 0, sp = by[k] || 0; if (lim && sp >= lim) a.push(["exp", `Лимит «${n}» превышен: ${money(sp)} из ${money(lim)}`]); else if (lim && sp >= lim * .85) a.push(["gold", `«${n}»: потрачено ${Math.round(sp / lim * 100)}% лимита`]); });
  recs().forEach(r => { if (!(r.paid && r.paid[m]) && dnow >= r.day - 2) a.push(["gold", `Платёж «${r.name}» ${money(r.amount)} — ${r.day <= dnow ? "пора оплатить" : r.day + "-го числа"}`]); });
  goals().forEach(g => { if (g.target && g.saved >= g.target) a.push(["inc", `Цель «${g.name}» достигнута! 🎉`]); });
  return a;
}
function renderHead() {
  $("mname").textContent = mLabel(st.m);
  $("hello").textContent = "Привет, " + myName() + "!";
  const al = alertsList(); $("bellN").hidden = !al.length; $("bellN").textContent = al.length;
  const box = $("alerts"); box.hidden = !st.alerts;
  if (st.alerts) box.innerHTML = `<div class="ch"><h2>${icon("rec")}Уведомления</h2><button class="x" data-act="closeAlerts" aria-label="Закрыть">×</button></div>` + (al.map(([c, t]) => `<div class="al"><span class="dot" style="background:var(--${c});margin-top:5px"></span><span>${esc(t)}</span></div>`).join("") || `<div class="note">Всё спокойно, новых уведомлений нет.</div>`);
  const L = monthTx(st.m), inc = sumT(L, "inc"), exp = sumT(L, "exp"), g = $("growth");
  if (inc) { const v = (inc - exp) / inc * 100; g.textContent = (v >= 0 ? "+" : "") + v.toFixed(1) + "%"; g.style.color = v >= 0 ? "var(--inc)" : "var(--exp)"; } else { g.textContent = "—"; g.style.color = ""; }
  document.querySelectorAll("#snav button,#bnav button").forEach(b => b.setAttribute("aria-current", b.dataset.page === st.page));
}

// ---------- views ----------
const endOf = m => tx.filter(t => t.date.slice(0, 7) <= m).reduce((a, t) => a + (t.type === "inc" ? t.amount : -t.amount), 0);
function viewHome() {
  const L = monthTx(st.m), P = monthTx(shiftM(st.m, -1)), inc = sumT(L, "inc"), exp = sumT(L, "exp");
  const bal = endOf(st.m), pbal = endOf(shiftM(st.m, -1)), saved = goals().reduce((a, g) => a + (+g.saved || 0), 0);
  const ms = months(8, st.m), incS = ms.map(m => sumT(monthTx(m), "inc")), expS = ms.map(m => sumT(monthTx(m), "exp")), balS = ms.map(endOf);
  const d = v => `<span class="d ${v >= 0 ? "pos" : "neg"}">${v >= 0 ? "↑ +" : "↓ "}${v}%</span>`;
  const n = goals().length;
  return `<section class="kpis">
    <div class="card kpi gold k-bal"><div class="ico">${icon("wallet")}</div><div><small>Общий баланс</small><div class="v num" data-count="${bal}">${money(bal)}</div>${d(pct(bal, pbal))}</div>${sparkHTML(balS, "var(--gold)")}</div>
    <div class="card kpi k-inc"><div class="ico">${icon("minus")}</div><div><small>Доходы</small><div class="v num" data-count="${inc}">${money(inc)}</div>${d(pct(inc, sumT(P, "inc")))}</div>${sparkHTML(incS, "var(--inc)")}</div>
    <div class="card kpi k-exp"><div class="ico">${icon("up")}</div><div><small>Расходы</small><div class="v num" data-count="${exp}">${money(exp)}</div>${d(pct(exp, sumT(P, "exp")))}</div>${sparkHTML(expS, "var(--exp)")}</div>
    <div class="card kpi k-sav"><div class="ico">${icon("piggy")}</div><div><small>Накопления</small><div class="v num" data-count="${saved}">${money(saved)}</div><span class="d" style="color:var(--save)">${n} ${n === 1 ? "цель" : n > 1 && n < 5 ? "цели" : "целей"}</span></div>${sparkHTML(n ? goals().map(g => +g.saved || 0) : [1, 2, 3, 4], "var(--save)")}</div>
  </section>
  <section class="row">${anaCard()}${goalCard(goals()[0])}</section>
  <section class="row2">
    <div class="card"><div class="ch"><h2>${icon("tx")}Последние транзакции</h2><button class="lnk" data-page="tx">Все →</button></div>${tx.length ? tx.slice(0, 6).map(txRow).join("") : emptyTx()}</div>
    <div class="card"><div class="ch"><h2>${icon("plan")}Бюджет по категориям</h2><button class="lnk" data-page="plan">Лимиты →</button></div>${limitBars()}</div>
    <div class="card"><div class="ch"><h2>${icon("ana")}Быстрые действия</h2></div><div class="qa">
      <button data-act="add" data-type="exp">${icon("up")}Добавить расход</button><button data-act="add" data-type="inc">${icon("minus")}Добавить доход</button>
      <button data-act="goalNew">${icon("goal")}Новая цель</button><button data-act="report">${icon("report")}Отчёт CSV</button>
      <button data-page="cal">${icon("cal")}Календарь</button><button data-page="rates">${icon("rates")}Курсы валют</button></div>
      ${rates ? `<div class="note" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">${flag("USD")} 1 € = ${rates.USD.toFixed(3)} $ ${flag("UAH")} 1 € = ${rates.UAH.toFixed(2)} ₴</div>` : ""}</div>
  </section>`;
}
const emptyTx = () => `<div class="empty"><b>${loaded ? "Пока пусто" : "Загружаю…"}</b>${loaded ? "Нажми золотой «+», чтобы добавить первую запись." : ""}</div>`;
function txRow(t) {
  const c = CAT[t.cat] || CAT.other, s = st.confirm === t.id, dt = new Date(t.date + "T12:00").toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" });
  const tm = t.created_at ? new Date(t.created_at).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }) : "";
  return `<div class="tx"><div class="ti">${icon(t.cat, c.c)}</div><div><div class="t">${esc(c.n)}</div><div class="s">${esc(t.note || who(t.by))}</div></div><div class="w">${dt} ${tm}</div><div style="display:flex;align-items:center;gap:4px;justify-content:flex-end"><span class="amt num ${t.type === "inc" ? "pos" : "neg"}">${t.type === "inc" ? "+ " : "− "}${esc(money(t.amount))}</span><button class="x${s ? " sure" : ""}" data-del="${esc(t.id)}" aria-label="Удалить">${s ? "Удалить" : "×"}</button></div></div>`;
}
function anaCard() {
  const span = st.ana === "m" ? 1 : st.ana === "q" ? 3 : 12, ms = months(span, st.m), L = tx.filter(t => ms.includes(t.date.slice(0, 7)));
  const by = sumBy(L), total = sumT(L, "exp");
  return `<div class="card"><div class="ch"><h2>${icon("ana")}Финансовая аналитика</h2><div class="tabs">${[["m", "Месяц"], ["q", "Квартал"], ["y", "Год"]].map(([k, n]) => `<button data-ana="${k}" aria-pressed="${st.ana === k}">${n}</button>`).join("")}</div></div>
  <div class="ana">${donutSVG(by, total, "Расходы")}${legendHTML(by, total)}<div class="line" id="lineBox"><svg></svg><div class="tip" hidden></div></div></div></div>`;
}
function goalCard(g) {
  if (!g) return `<div class="card gold"><div class="ch"><h2>${icon("goal")}Цель</h2></div><div class="goal-art">${goalArt("house")}</div><div class="gname">Поставьте общую цель</div><div class="note">Дом, машина, отпуск — копите вместе и следите за прогрессом.</div><button class="btn out w100" style="margin-top:14px" data-act="goalNew">Добавить цель +</button></div>`;
  const p = g.target ? Math.min(100, (g.saved || 0) / g.target * 100) : 0;
  return `<div class="card gold"><div class="ch"><h2>${icon("goal")}Цель</h2><button class="lnk" data-page="goals">Все →</button></div><div class="goal-art">${goalArt(g.art)}</div>
  <div class="gname">${esc(g.name)}</div><div class="gsum num">${esc(money(g.target))}</div>
  <div style="display:flex;align-items:center;gap:10px"><div class="prog" style="flex:1"><i data-w="${p}"></i></div><b>${Math.round(p)}%</b></div>
  <div class="note">Осталось: ${esc(money(Math.max(0, g.target - (g.saved || 0))))}</div>
  <div class="two" style="margin-top:12px"><button class="btn out" data-act="goalDep" data-id="${esc(g.id)}">Пополнить</button><button class="btn out" data-act="goalNew">Новая +</button></div></div>`;
}
function limitBars() {
  const by = sumBy(monthTx(st.m)), L = limits(), rows = EXP.filter(([k]) => L[k] || by[k]);
  if (!rows.length) return `<div class="empty"><b>Лимитов нет</b>Задай их во вкладке «План бюджета».</div>`;
  return rows.map(([k, n, c]) => { const lim = +L[k] || 0, sp = by[k] || 0, p = lim ? Math.min(100, sp / lim * 100) : 100, over = lim && sp > lim;
    return `<div style="padding:7px 0"><div style="display:flex;justify-content:space-between;gap:10px;font-size:14px"><span style="display:flex;align-items:center;gap:8px"><span class="dot" style="background:${c}"></span>${esc(n)}</span><span class="num"><b>${esc(money(sp))}</b>${lim ? ` <span style="color:var(--mute)">/ ${esc(money(lim))}</span>` : ""}</span></div><div class="prog ${over ? "red" : ""}"><i data-w="${p}" style="${over ? "" : `background:${c};box-shadow:none`}"></i></div></div>`; }).join("");
}

function viewTx() {
  let L = tx.slice();
  if (st.txFilter !== "all") L = L.filter(t => t.type === st.txFilter);
  if (st.txQ) { const q = st.txQ.toLowerCase(); L = L.filter(t => ((t.note || "") + " " + (CAT[t.cat] || CAT.other).n).toLowerCase().includes(q)); }
  const g = {}; L.slice(0, 400).forEach(t => (g[t.date] = g[t.date] || []).push(t));
  return `<div class="card"><div class="ch"><h2>${icon("tx")}Все транзакции</h2><div class="tabs">${[["all", "Все"], ["exp", "Расходы"], ["inc", "Доходы"]].map(([k, n]) => `<button data-txf="${k}" aria-pressed="${st.txFilter === k}">${n}</button>`).join("")}</div></div>
  <input id="txQ" placeholder="Поиск по заметке или категории" value="${esc(st.txQ)}" autocomplete="off">
  ${Object.keys(g).length ? Object.keys(g).sort().reverse().map(d => `<div class="note" style="margin-top:16px;text-transform:capitalize;font-weight:700">${esc(new Date(d + "T12:00").toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long" }))}</div>${g[d].map(txRow).join("")}`).join("") : emptyTx()}</div>`;
}

function viewCal() {
  const [y, mo] = st.m.split("-").map(Number), first = new Date(y, mo - 1, 1), start = (first.getDay() + 6) % 7, dim = new Date(y, mo, 0).getDate();
  const byD = {}; monthTx(st.m).forEach(t => { const o = byD[t.date] = byD[t.date] || { e: 0, i: 0 }; o[t.type === "exp" ? "e" : "i"] += t.amount; });
  const mx = Math.max(1, ...Object.values(byD).map(o => o.e));
  if (st.calSel.slice(0, 7) !== st.m) st.calSel = st.m === today().slice(0, 7) ? today() : st.m + "-01";
  let cells = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map(d => `<div class="h">${d}</div>`).join("");
  for (let i = 0; i < start; i++) cells += `<div></div>`;
  for (let d = 1; d <= dim; d++) { const ds = st.m + "-" + pad(d), o = byD[ds], rr = recs().some(r => r.day === d);
    cells += `<button class="d${ds === today() ? " today" : ""}${ds === st.calSel ? " sel" : ""}" data-day="${ds}"><b>${d}${rr ? ' <span style="color:var(--gold)">●</span>' : ""}</b>${o && o.e ? `<span class="e">−${Math.round(o.e)}€</span>` : ""}${o && o.i ? `<span class="i">+${Math.round(o.i)}€</span>` : ""}${o && o.e ? `<span class="heat" style="opacity:${(.25 + o.e / mx * .75).toFixed(2)}"></span>` : ""}</button>`; }
  const sel = tx.filter(t => t.date === st.calSel), selRecs = recs().filter(r => +st.calSel.slice(8) === r.day);
  return `<div class="row"><div class="card"><div class="ch"><h2>${icon("cal")}Календарь финансов</h2><span class="note" style="margin:0">● — регулярный платёж</span></div><div class="cal">${cells}</div></div>
  <div class="card gold"><div class="ch"><h2 style="text-transform:capitalize">${esc(new Date(st.calSel + "T12:00").toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long" }))}</h2></div>
  <div class="two"><div><small class="note">Расходы</small><div class="gsum neg num">${esc(money(sumT(sel, "exp")))}</div></div><div><small class="note">Доходы</small><div class="gsum pos num">${esc(money(sumT(sel, "inc")))}</div></div></div>
  ${selRecs.map(r => `<div class="tipl">Регулярный платёж: ${esc(r.name)} — ${esc(money(r.amount))}</div>`).join("")}
  <div style="margin-top:10px">${sel.length ? sel.map(txRow).join("") : `<div class="note">Записей за этот день нет.</div>`}</div>
  <div class="two" style="margin-top:14px"><button class="btn red" data-act="add" data-type="exp" data-date="${st.calSel}">− Расход</button><button class="btn green" data-act="add" data-type="inc" data-date="${st.calSel}">+ Доход</button></div></div></div>`;
}

function viewAna() {
  const ms = months(12, st.m), incS = ms.map(m => sumT(monthTx(m), "inc")), expS = ms.map(m => sumT(monthTx(m), "exp"));
  const pp = {}; monthTx(st.m).filter(t => t.type === "exp").forEach(t => pp[t.by] = (pp[t.by] || 0) + t.amount);
  const ti = incS.reduce((a, b) => a + b, 0), te = expS.reduce((a, b) => a + b, 0);
  return `${anaCard()}<div class="grid3">
  <div class="card"><small class="note">Доход за 12 месяцев</small><div class="gsum pos num" data-count="${ti}">${money(ti)}</div></div>
  <div class="card"><small class="note">Расход за 12 месяцев</small><div class="gsum neg num" data-count="${te}">${money(te)}</div></div>
  <div class="card gold"><small class="note">Осталось за 12 месяцев</small><div class="gsum num" style="color:var(--goldl)" data-count="${ti - te}">${money(ti - te)}</div></div></div>
  <div class="grid2"><div class="card"><div class="ch"><h2>${icon("ana")}Средние траты в месяц</h2></div>${EXP.map(([k, n, c]) => { const avg = ms.reduce((a, m) => a + (sumBy(monthTx(m))[k] || 0), 0) / 12; return avg ? `<div class="who"><span><span class="dot" style="background:${c};margin-right:8px"></span>${esc(n)}</span><b class="num">${esc(money(avg))}</b></div>` : ""; }).join("") || `<div class="note">Пока мало данных</div>`}</div>
  <div class="card"><div class="ch"><h2>${icon("tx")}Кто сколько потратил</h2></div>${Object.keys(pp).map(id => `<div class="who"><span>${esc(who(id))}</span><b class="num">${esc(money(pp[id]))}</b></div>`).join("") || `<div class="note">За этот месяц трат нет</div>`}
  <button class="btn out w100" style="margin-top:14px" data-act="report">Скачать отчёт CSV</button></div></div>`;
}

function monthsLeft(d) { const a = new Date(), b = new Date(d + "T12:00"); return Math.max(1, (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth()); }
function viewGoals() {
  const G = goals();
  return `<div class="ch"><h2>${icon("goal")}Цели и накопления</h2><button class="btn" data-act="goalNew">Новая цель +</button></div>
  ${G.length ? `<div class="grid3">${G.map(g => { const p = g.target ? Math.min(100, (g.saved || 0) / g.target * 100) : 0; return `<div class="card gold"><div class="goal-art">${goalArt(g.art)}</div><div class="gname">${esc(g.name)}</div>
  <div class="num" style="margin-top:4px"><b style="font-size:20px">${esc(money(g.saved || 0))}</b> <span class="note">из ${esc(money(g.target))}</span></div>
  <div style="display:flex;align-items:center;gap:10px"><div class="prog" style="flex:1"><i data-w="${p}"></i></div><b>${Math.round(p)}%</b></div>
  ${g.deadline ? `<div class="note">Срок: ${esc(new Date(g.deadline + "T12:00").toLocaleDateString("ru-RU"))} · откладывать ~${esc(money(Math.max(0, g.target - (g.saved || 0)) / monthsLeft(g.deadline)))} в месяц</div>` : ""}
  <div class="two" style="margin-top:12px"><button class="btn" data-act="goalDep" data-id="${esc(g.id)}">Пополнить</button><button class="btn out" data-act="goalDel" data-id="${esc(g.id)}">${st.confirm === "g" + g.id ? "Точно удалить?" : "Удалить"}</button></div></div>`; }).join("")}</div>`
  : `<div class="card empty"><b>Целей пока нет</b>Добавьте общую мечту: машина, дом, отпуск. Я посчитаю, сколько откладывать в месяц.</div>`}`;
}

function monthIncome() { return sumT(monthTx(today().slice(0, 7)), "inc"); }
function curIncome() { if (!st.incTouched) return (plan() && plan().income) || monthIncome(); return st.income; }
function curPreset() { return st.preset || (plan() && PRESETS[plan().preset] && plan().preset) || "std"; }
function split(inc, pk) { const p = PRESETS[pk]; const o = {}; EXP.forEach(([k]) => o[k] = Math.round(inc * p.p[k]) / 100); o.save = Math.round(inc * p.save) / 100; return o; }
function foodBudget() { return +limits().food || split(curIncome(), curPreset()).food || 0; }

function viewPlan() {
  const inc = curIncome(), pk = curPreset(), p = PRESETS[pk], sp = split(inc, pk), by = sumBy(monthTx(st.m)), L = limits();
  return `<div class="grid2"><div class="card gold"><div class="ch"><h2>${icon("plan")}Автораспределение</h2></div>
  <label for="pInc" style="margin-top:0">Общий доход за месяц, €</label><input id="pInc" inputmode="decimal" value="${inc || ""}" placeholder="например 2400">
  <div class="chips" style="margin-top:12px">${Object.entries(PRESETS).map(([k, v]) => `<button class="chip" data-preset="${k}" aria-pressed="${pk === k}">${v.n}</button>`).join("")}</div>
  <div style="margin-top:12px">${EXP.map(([k, n, c]) => `<div class="who"><span><span class="dot" style="background:${c};margin-right:8px"></span>${esc(n)} <span class="note">${p.p[k]}%</span></span><b class="num" data-pk="${k}">${esc(money(sp[k]))}</b></div>`).join("")}
  <div class="who"><span style="color:var(--goldl);font-weight:800">Накопления ${p.save}%</span><b class="num" data-pk="save" style="color:var(--goldl)">${esc(money(sp.save))}</b></div></div>
  <button class="btn w100" style="margin-top:14px" data-act="applyPlan" ${inc ? "" : "disabled"}>Применить как лимиты</button></div>
  <div class="card"><div class="ch"><h2>${icon("ana")}Лимиты на месяц</h2></div>${EXP.map(([k, n, c]) => { const lim = +L[k] || 0, s = by[k] || 0, pr = lim ? Math.min(s / lim * 100, 100) : 0;
    return `<div class="bud"><div><div style="font-weight:700"><span class="dot" style="background:${c};margin-right:8px"></span>${esc(n)}</div><div class="note" style="margin:2px 0 0">${esc(money(s))}${lim ? " из " + esc(money(lim)) : ""}</div>${lim ? `<div class="prog ${s > lim ? "red" : ""}"><i data-w="${pr}" style="${s > lim ? "" : `background:${c};box-shadow:none`}"></i></div>` : ""}</div><input inputmode="decimal" data-lim="${k}" value="${lim || ""}" placeholder="лимит" aria-label="Лимит ${esc(n)}"></div>`; }).join("")}
  <p class="note">Сохраняется, когда уходишь из поля. Лимиты общие для вас обоих.</p></div></div>`;
}

function viewRec() {
  const m = today().slice(0, 7), R = recs().slice().sort((a, b) => a.day - b.day), tot = R.reduce((a, r) => a + r.amount, 0);
  return `<div class="ch"><h2>${icon("rec")}Регулярные платежи</h2><button class="btn" data-act="recNew">Добавить +</button></div>
  <div class="card gold"><small class="note">Обязательные платежи в месяц</small><div class="gsum num">${esc(money(tot))}</div></div>
  <div class="card">${R.length ? R.map(r => { const paid = r.paid && r.paid[m], c = CAT[r.cat] || CAT.other, s = st.confirm === "r" + r.id; return `<div class="tx"><div class="ti">${icon(r.cat, c.c)}</div><div><div class="t">${esc(r.name)}</div><div class="s">${r.day}-го числа · ${esc(c.n)}</div></div><b class="num w" style="color:var(--ink)">${esc(money(r.amount))}</b>
  <div style="display:flex;gap:6px;align-items:center;justify-content:flex-end">${paid ? `<span class="pos" style="font-weight:800;white-space:nowrap">Оплачено ✓</span>` : `<button class="btn" style="height:38px;padding:0 14px" data-act="recPay" data-id="${esc(r.id)}">Оплатить</button>`}<button class="x${s ? " sure" : ""}" data-act="recDel" data-id="${esc(r.id)}">${s ? "Удалить" : "×"}</button></div></div>`; }).join("")
  : `<div class="empty"><b>Платежей нет</b>Добавьте аренду, связь, подписки. Колокольчик напомнит за 2 дня, а «Оплатить» сразу запишет расход.</div>`}</div>`;
}

function viewShop() {
  const done = shop.filter(s => s.done), list = shop.slice().sort((a, b) => (a.done - b.done) || String(a.created_at).localeCompare(String(b.created_at)));
  return `<div class="card"><div class="ch"><h2>${icon("food")}Список покупок</h2><span class="note" style="margin:0">${shop.length - done.length} осталось</span></div>
  <form class="addrow" id="shopForm"><input id="shopIn" placeholder="Что купить? Например: молоко" autocomplete="off"><button class="btn" type="submit">Добавить</button></form>
  <div style="margin-top:12px">${list.length ? list.map(s => `<div class="shop ${s.done ? "done" : ""}"><button class="ck ${s.done ? "on" : ""}" data-ck="${esc(s.id)}" aria-label="Отметить">${s.done ? "✓" : ""}</button><div class="t">${esc(s.name)}</div><button class="x" data-sdel="${esc(s.id)}" aria-label="Убрать">×</button></div>`).join("") : `<div class="empty"><b>Список пуст</b>Добавляйте вдвоём или возьмите список из «Меню на неделю».</div>`}</div>
  ${done.length ? (st.buying ? `<form id="buyForm" style="margin-top:14px"><label for="buyAmt">Сумма чека за отмеченное (${done.length} шт.), €</label><div class="addrow"><input id="buyAmt" inputmode="decimal" placeholder="0,00"><button class="btn" type="submit">В расходы</button></div></form>` : `<button class="btn w100" style="margin-top:14px" data-act="buy">Купили отмеченное → записать чек</button>`) : ""}</div>`;
}

const PREFS = [["noPork", "Без свинины"], ["noFish", "Без рыбы"], ["noMeat", "Без мяса"], ["quick", "Быстро, до 30 мин"]];
function viewMenu() {
  const m = settings.menu, budget = Math.round(foodBudget() * st.days / 30);
  let out = `<div class="card gold"><div class="ch"><h2>${icon("menu")}Меню и закупка</h2></div>
    <div class="chips">${[3, 7].map(d => `<button class="chip" data-days="${d}" aria-pressed="${st.days === d}">${d === 3 ? "На 3 дня" : "На неделю"}</button>`).join("")}</div>
    <div class="who" style="border:0;margin-top:8px"><span>Бюджет на продукты</span><b class="num">${budget ? "≈ " + esc(money(budget)) : "не задан"}</b></div>
    <label style="margin-top:2px">Пожелания</label><div class="chips">${PREFS.map(([k, n]) => `<button class="chip" data-pref="${k}" aria-pressed="${!!st.prefs[k]}">${n}</button>`).join("")}</div>
    <button class="btn w100" style="margin-top:16px" data-act="genMenu">${m ? "Составить новое меню" : "Составить меню"}</button>
    ${budget ? "" : `<p class="note">Сначала задай доход в «План бюджета».</p>`}</div>`;
  if (!m || !m.days || !m.days.length) return out + `<div class="card empty"><b>Меню пока нет</b>Распишу завтрак, обед и ужин на каждый день с рецептами и соберу список покупок под ваш бюджет.</div>`;
  const di = Math.min(st.mday, m.days.length - 1), day = m.days[di];
  out += `<div class="chips scroll">${m.days.map((d, i) => `<button class="chip" data-mday="${i}" aria-pressed="${i === di}">${esc(d.day)}</button>`).join("")}</div>
  <div class="grid2"><div class="card">${(day.meals || []).map(ml => `<div class="meal"><div class="mt"><span>${esc(ml.type)}</span>${ml.time ? `<span style="color:var(--mute);font-family:Manrope">${esc(ml.time)} мин</span>` : ""}</div><div class="mn">${esc(ml.name)}</div>
    ${ml.ingredients && ml.ingredients.length ? `<ul>${ml.ingredients.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    ${ml.steps && ml.steps.length ? `<details><summary>Как готовить</summary><ol>${ml.steps.map(x => `<li>${esc(x)}</li>`).join("")}</ol></details>` : ""}</div>`).join("")}</div>`;
  const items = m.shopping || [], tot = items.reduce((a, i) => a + (+i.price || 0), 0), picked = items.filter((_, ix) => !st.unpick.has(ix)).length, by = {};
  items.forEach((it, ix) => (by[it.group] = by[it.group] || []).push([it, ix]));
  out += `<div class="card"><div class="ch"><h2>${icon("food")}Что купить</h2><b class="num" style="color:var(--goldl)">≈ ${esc(money(tot))}</b></div>
    ${Object.keys(by).sort((a, b) => GROUPS.indexOf(a) - GROUPS.indexOf(b)).map(gr => `<div class="grp">${esc(gr)}</div>${by[gr].map(([it, ix]) => { const on = !st.unpick.has(ix); return `<div class="shop"><button class="ck ${on ? "on" : ""}" data-pick="${ix}" aria-label="Выбрать">${on ? "✓" : ""}</button><div><div>${esc(it.name)}</div><div class="note" style="margin:0">${esc(it.qty)}</div></div><span class="num">~${esc(money(it.price))}</span></div>`; }).join("")}`).join("")}
    ${(m.tips || []).map(t => `<div class="tipl">${esc(t)}</div>`).join("")}
    <button class="btn w100" style="margin-top:14px" data-act="addMenu" ${picked ? "" : "disabled"}>Добавить выбранное в Покупки (${picked})</button>
    <p class="note">Цены примерные, по средним ценам в магазинах Эстонии.</p></div></div>`;
  return out;
}

function viewRates() {
  const r = rates;
  if (!r) return `<div class="card empty"><b>Загружаю курсы…</b>Нужен интернет.</div>`;
  const pairs = [["EUR", "USD", r.USD, "$"], ["EUR", "UAH", r.UAH, "₴"], ["USD", "UAH", r.UAH / r.USD, "₴"]];
  return `<div class="ch"><h2>${icon("rates")}Курсы валют</h2><button class="btn out" data-act="ratesRefresh">Обновить</button></div>
  <div class="grid3">${pairs.map(([a, b, v, s]) => `<div class="card gold rate"><div class="pair">${flag(a)}<span>${a}</span><span style="color:var(--mute)">→</span>${flag(b)}<span>${b}</span></div><div class="val num">${v.toFixed(b === "USD" ? 4 : 2)} ${s}</div><div class="note" style="margin:0">за 1 ${a}</div></div>`).join("")}</div>
  <div class="card"><div class="ch"><h2>${icon("tx")}Конвертер</h2></div>
  <div class="two"><div><label for="cvA" style="margin-top:0">Сумма</label><input id="cvA" inputmode="decimal" value="100"></div><div><label for="cvF" style="margin-top:0">Из валюты</label><select id="cvF"><option>EUR</option><option>USD</option><option>UAH</option></select></div></div>
  <div id="cvOut" class="grid3" style="margin-top:14px"></div>
  <p class="note">Источник: open.er-api.com · обновлено ${esc(new Date(r.at).toLocaleString("ru-RU"))}. Курс справочный, в банке будет немного другой.</p></div>`;
}
function updConv() { if (!rates || !$("cvA")) return; const a = parseAmt($("cvA").value) || 0, f = $("cvF").value, inEur = f === "EUR" ? a : a / rates[f];
  $("cvOut").innerHTML = [["EUR", "€", 1], ["USD", "$", rates.USD], ["UAH", "₴", rates.UAH]].map(([k, s, v]) => `<div class="card" style="padding:12px 14px"><div style="display:flex;gap:8px;align-items:center;font-weight:800">${flag(k)}${k}</div><div class="gsum num">${(inEur * v).toLocaleString("ru-RU", { maximumFractionDigits: 2 })} ${s}</div></div>`).join(""); }

function viewSet() {
  const cur = document.documentElement.dataset.scheme;
  return `<div class="card gold"><div class="ch"><h2>${icon("gear")}Цветовая схема</h2></div><div class="schemes">${SCHEMES.map(([k, n, a, b]) => `<button data-scheme="${k}" aria-pressed="${cur === k}"><i style="background:linear-gradient(135deg,${a},#05030a 75%);box-shadow:inset -16px 0 0 ${b}"></i>${n}</button>`).join("")}</div></div>
  <div class="grid2"><div class="card"><div class="ch"><h2>${icon("home")}Кошелёк</h2></div><div class="note" style="margin:0">Код приглашения для второго человека</div><div class="code">${esc(hh && hh.code)}</div>
  <div style="margin-top:10px">${members.map(m => `<div class="who"><span>${esc(m.display_name || "Без имени")}${m.user_id === me ? " (я)" : ""}</span></div>`).join("")}</div></div>
  <div class="card"><div class="ch"><h2>${icon("report")}Данные</h2></div><button class="btn out w100" data-act="report">Скачать все транзакции (CSV)</button>
  <button class="btn out w100" style="margin-top:10px" data-act="logout">Выйти из аккаунта</button><p class="note">Мега Дорого Багато v1.0.0 · данные хранятся в вашей базе Supabase.</p></div></div>`;
}

const VIEWS = { home: viewHome, tx: viewTx, cal: viewCal, ana: viewAna, goals: viewGoals, plan: viewPlan, rec: viewRec, shop: viewShop, menu: viewMenu, rates: viewRates, set: viewSet };
let lastPage = null;
function render(anim) {
  if ($("app").hidden) return;
  renderHead();
  const v = $("view"), a = document.activeElement, aid = a && a.id && v.contains(a) ? a.id : null, av = aid ? a.value : null;
  const fresh = lastPage !== st.page || !!anim; lastPage = st.page;
  const old = $("lineBox"); if (old && lineObs.get(old)) lineObs.get(old).disconnect();
  if (fresh) { v.style.animation = "none"; void v.offsetWidth; v.style.animation = ""; }
  v.innerHTML = VIEWS[st.page]();
  if (aid) { const n = $(aid); if (n) { if (av != null) n.value = av; n.focus(); } }
  const finish = () => { v.querySelectorAll(".kpi").forEach(k => k.classList.add("on")); v.querySelectorAll("[data-w]").forEach(i => i.style.width = i.dataset.w + "%"); v.querySelectorAll("circle.seg").forEach(c => c.setAttribute("stroke-dasharray", c.dataset.da)); };
  if (fresh) { countUp(v); requestAnimationFrame(() => requestAnimationFrame(finish)); } else { v.querySelectorAll(".kpi").forEach(k => k.style.transition = "none"); v.querySelectorAll(".spark i,[data-w],circle.seg").forEach(x => x.style.transition = "none"); finish(); }
  const lb = $("lineBox");
  if (lb) { const n = st.ana === "y" || st.page === "ana" ? 12 : 6, ms = months(n, st.m); drawLine(lb, ms.map(m => mLabel(m, true)), [{ name: "Доходы", color: cssv("--inc") || "#2fd08b", vals: ms.map(m => sumT(monthTx(m), "inc")) }, { name: "Расходы", color: cssv("--glow2") || "#c26bff", vals: ms.map(m => sumT(monthTx(m), "exp")) }], fresh && !reduce); }
  if (st.page === "rates") updConv();
}
function go(p) { if (p === "more") { openSide(); return; } st.page = p; st.confirm = null; st.alerts = false; closeSide(); render(); window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); }
function lockScroll() { document.body.classList.toggle("lock", $("side").classList.contains("open") || !$("ov").hidden); }
function openSide() { $("side").classList.add("open"); $("scrim").hidden = false; $("side").scrollTop = 0; lockScroll(); }
function closeSide() { $("side").classList.remove("open"); $("scrim").hidden = true; lockScroll(); }

// ---------- modals ----------
function openModal(html) { $("modal").innerHTML = html; $("ov").hidden = false; lockScroll(); mountCrowns($("modal")); const f = $("modal").querySelector("input"); if (f && matchMedia("(pointer:fine)").matches) setTimeout(() => f.focus(), 80); }
function closeModal() { $("ov").hidden = true; $("modal").innerHTML = ""; lockScroll(); }
function txModal(type, date) { st.type = type || "exp"; st.cat = st.type === "exp" ? "food" : "salary"; st.mdate = date || today(); drawTxModal(""); setTimeout(() => $("fAmt") && $("fAmt").focus(), 100); }
function drawTxModal(amt) {
  const L = st.type === "exp" ? EXP : INC;
  openModal(`<h2><span class="crown-wrap xs" data-crown></span>${st.type === "exp" ? "Новый расход" : "Новый доход"}</h2>
  <div class="seg"><button data-mtype="exp" ${st.type === "exp" ? 'data-on="exp"' : ""}>Расход</button><button data-mtype="inc" ${st.type === "inc" ? 'data-on="inc"' : ""}>Доход</button></div>
  <div class="amtbox"><input id="fAmt" inputmode="decimal" placeholder="0,00" autocomplete="off" value="${esc(amt)}"><span>€</span></div>
  <label>Категория</label><div class="cgrid">${L.map(([k, n, c]) => `<button data-mcat="${k}" aria-pressed="${st.cat === k}">${icon(k, c)}${esc(n)}</button>`).join("")}</div>
  <label for="fNote">Заметка</label><input id="fNote" placeholder="${st.type === "exp" ? "Например: Rimi, продукты" : "Например: зарплата за ноябрь"}" autocomplete="off">
  <label for="fDate">Дата</label><input id="fDate" type="date" value="${st.mdate}">
  <div class="acts"><button class="btn out" data-act="close">Отмена</button><button class="btn ${st.type === "exp" ? "red" : "green"}" data-act="saveTx">Сохранить</button></div>`);
}
function goalModal() {
  st.gart = "car";
  openModal(`<h2><span class="crown-wrap xs" data-crown></span>Новая цель</h2>
  <label for="gN">Название</label><input id="gN" placeholder="Например: Новая машина">
  <div class="two"><div><label for="gT">Нужно, €</label><input id="gT" inputmode="decimal" placeholder="20000"></div><div><label for="gS">Уже есть, €</label><input id="gS" inputmode="decimal" placeholder="0"></div></div>
  <label for="gD">Срок (необязательно)</label><input id="gD" type="date">
  <label>Картинка</label><div class="cgrid" style="grid-template-columns:repeat(5,minmax(0,1fr))">${GOAL_ART.map(k => `<button data-gart="${k}" aria-pressed="${k === "car"}" style="padding:0;overflow:hidden;height:56px">${goalArt(k)}</button>`).join("")}</div>
  <div class="acts"><button class="btn out" data-act="close">Отмена</button><button class="btn" data-act="saveGoal">Создать цель</button></div>`);
}
function depModal(id) { const g = goals().find(x => x.id === id); if (!g) return; st.gid = id;
  openModal(`<h2><span class="crown-wrap xs" data-crown></span>${esc(g.name)}</h2><div class="note">Накоплено ${esc(money(g.saved || 0))} из ${esc(money(g.target))}</div>
  <div class="amtbox"><input id="dA" inputmode="decimal" placeholder="0,00"><span>€</span></div>
  <div class="acts"><button class="btn out" data-act="close">Отмена</button><button class="btn" data-act="saveDep">Пополнить</button></div><p class="note">Чтобы снять деньги с цели, введи сумму с минусом.</p>`); }
function recModal() {
  st.rcat = "home";
  openModal(`<h2><span class="crown-wrap xs" data-crown></span>Регулярный платёж</h2>
  <label for="rN">Название</label><input id="rN" placeholder="Например: Аренда">
  <div class="two"><div><label for="rA">Сумма, €</label><input id="rA" inputmode="decimal" placeholder="500"></div><div><label for="rD">Число месяца</label><input id="rD" inputmode="numeric" placeholder="15"></div></div>
  <label>Категория</label><div class="cgrid">${EXP.map(([k, n, c]) => `<button data-rcat="${k}" aria-pressed="${k === "home"}">${icon(k, c)}${esc(n)}</button>`).join("")}</div>
  <div class="acts"><button class="btn out" data-act="close">Отмена</button><button class="btn" data-act="saveRec">Сохранить</button></div>`);
}

// ---------- actions ----------
async function saveTx() {
  const amount = parseAmt($("fAmt").value); if (!amount) { toast("Введи сумму"); $("fAmt").focus(); return; }
  const date = $("fDate").value || today();
  if (await run(sb.from("tx").insert({ household_id: hh.id, type: st.type, amount, cat: st.cat, note: str($("fNote").value.trim(), 120), date }), st.type === "exp" ? "Расход записан" : "Доход записан 💰")) {
    closeModal(); st.m = date.slice(0, 7); st.calSel = date; await loadTx(); render(true);
  }
}
async function applyPlan() {
  const inc = curIncome(), pk = curPreset(); if (!inc) return;
  const sp = split(inc, pk), nl = {}; EXP.forEach(([k]) => { if (sp[k]) nl[k] = sp[k]; });
  if (await saveSetting("budget", { limits: nl }) && await saveSetting("plan", { income: inc, preset: pk })) { toast("Лимиты обновлены по плану «" + PRESETS[pk].n + "»"); render(true); }
}
async function genMenu() {
  const budget = Math.round(foodBudget() * st.days / 30);
  if (!budget) { toast("Сначала задай доход в «План бюджета»"); return; }
  const prefs = {}; PREFS.forEach(([k]) => { if (st.prefs[k]) prefs[k] = true; });
  const menu = window.makeMenu(Object.assign({ days: st.days, budget, seed: Date.now() }, prefs));
  Object.assign(menu, { prefs, budget, ts: new Date().toISOString() });
  st.unpick = new Set(); st.mday = 0;
  if (await saveSetting("menu", menu)) toast("Меню готово 🍽");
  render(true);
}
async function addMenuToShop() {
  const items = ((settings.menu && settings.menu.shopping) || []).filter((_, ix) => !st.unpick.has(ix)); if (!items.length) return;
  if (await run(sb.from("shop").insert(items.map(i => ({ household_id: hh.id, name: str(i.name + (i.qty ? " — " + i.qty : ""), 80) }))), "Добавлено в Покупки: " + items.length)) { await loadShop(); go("shop"); }
}
function report() {
  const rows = [["Дата", "Тип", "Категория", "Сумма EUR", "Заметка", "Кто"]].concat(tx.map(t => [t.date, t.type === "exp" ? "Расход" : "Доход", (CAT[t.cat] || CAT.other).n, String(t.amount).replace(".", ","), t.note || "", who(t.by)]));
  const csv = "﻿" + rows.map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(";")).join("\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); a.download = "bagato-" + today() + ".csv"; document.body.appendChild(a); a.click(); a.remove();
  toast("Отчёт сформирован");
}
async function logout() { if (chan) sb.removeChannel(chan); chan = null; hh = null; tx = []; shop = []; settings = {}; members = []; await sb.auth.signOut(); }

document.addEventListener("click", async e => {
  const t = e.target.closest("button"); if (!t) { if (e.target.id === "ov") closeModal(); if (e.target.id === "scrim") closeSide(); return; }
  const a = t.dataset.act, d = t.dataset;
  if (d.page) return go(d.page);
  if (a === "authSwitch") { st.authMode = st.authMode === "in" ? "up" : "in"; showGate("auth"); return; }
  if (a === "logout") return logout();
  if (a === "close") return closeModal();
  if (a === "add") return txModal(d.type, d.date);
  if (a === "saveTx") return saveTx();
  if (d.mtype) { const amt = $("fAmt").value; st.mdate = $("fDate").value; st.type = d.mtype; st.cat = st.type === "exp" ? "food" : "salary"; drawTxModal(amt); return; }
  if (d.mcat) { st.cat = d.mcat; $("modal").querySelectorAll("[data-mcat]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mcat === st.cat)); return; }
  if (d.ana) { st.ana = d.ana; render(true); return; }
  if (d.txf) { st.txFilter = d.txf; render(); return; }
  if (d.day) { st.calSel = d.day; render(); return; }
  if (d.del) { if (st.confirm !== d.del) { st.confirm = d.del; render(); return; } st.confirm = null; if (await run(sb.from("tx").delete().eq("id", d.del), "Удалено")) { await loadTx(); render(); } return; }
  if (d.ck) { const s = shop.find(x => x.id === d.ck); if (s) { s.done = !s.done; render(); await run(sb.from("shop").update({ done: s.done }).eq("id", s.id)); } return; }
  if (d.sdel) { if (await run(sb.from("shop").delete().eq("id", d.sdel))) { await loadShop(); render(); } return; }
  if (a === "buy") { st.buying = true; render(); setTimeout(() => $("buyAmt") && $("buyAmt").focus(), 30); return; }
  if (d.preset) { st.preset = d.preset; render(); return; }
  if (a === "applyPlan") return applyPlan();
  if (d.days) { st.days = +d.days; render(); return; }
  if (d.mday) { st.mday = +d.mday; render(); return; }
  if (d.pref) { st.prefs[d.pref] = !st.prefs[d.pref]; render(); return; }
  if (a === "genMenu") return genMenu();
  if (d.pick) { const i = +d.pick; st.unpick.has(i) ? st.unpick.delete(i) : st.unpick.add(i); render(); return; }
  if (a === "addMenu") return addMenuToShop();
  if (a === "goalNew") return goalModal();
  if (d.gart) { st.gart = d.gart; $("modal").querySelectorAll("[data-gart]").forEach(b => b.setAttribute("aria-pressed", b.dataset.gart === st.gart)); return; }
  if (a === "saveGoal") { const name = str($("gN").value.trim(), 60), target = parseAmt($("gT").value), saved = Math.max(0, parseFloat(String($("gS").value).replace(/\s/g, "").replace(",", ".")) || 0);
    if (!name || !target) { toast("Укажи название и сумму"); return; }
    if (await saveSetting("goals", goals().concat([{ id: uid(), name, target, saved, art: st.gart, deadline: $("gD").value || "" }]))) { closeModal(); toast("Цель создана 🎯"); render(true); } return; }
  if (a === "goalDep") return depModal(d.id);
  if (a === "saveDep") { const v = parseFloat(String($("dA").value).replace(/\s/g, "").replace(",", ".")); if (!v) { toast("Введи сумму"); return; }
    const G = goals().map(g => g.id === st.gid ? { ...g, saved: Math.max(0, Math.round(((+g.saved || 0) + v) * 100) / 100) } : g);
    if (await saveSetting("goals", G)) { closeModal(); toast(v > 0 ? "Цель пополнена 💜" : "Сумма снята"); render(true); } return; }
  if (a === "goalDel") { if (st.confirm !== "g" + d.id) { st.confirm = "g" + d.id; render(); return; } st.confirm = null; if (await saveSetting("goals", goals().filter(g => g.id !== d.id))) render(); return; }
  if (a === "recNew") return recModal();
  if (d.rcat) { st.rcat = d.rcat; $("modal").querySelectorAll("[data-rcat]").forEach(b => b.setAttribute("aria-pressed", b.dataset.rcat === st.rcat)); return; }
  if (a === "saveRec") { const name = str($("rN").value.trim(), 50), amount = parseAmt($("rA").value), day = Math.min(28, Math.max(1, parseInt($("rD").value) || 1));
    if (!name || !amount) { toast("Укажи название и сумму"); return; }
    if (await saveSetting("recurring", recs().concat([{ id: uid(), name, amount, day, cat: st.rcat, paid: {} }]))) { closeModal(); toast("Платёж добавлен"); render(); } return; }
  if (a === "recPay") { const r = recs().find(x => x.id === d.id), m = today().slice(0, 7); if (!r) return; t.disabled = true;
    if (await run(sb.from("tx").insert({ household_id: hh.id, type: "exp", amount: r.amount, cat: r.cat, note: r.name, date: today() }))) { await saveSetting("recurring", recs().map(x => x.id === r.id ? { ...x, paid: { ...(x.paid || {}), [m]: true } } : x)); await loadTx(); toast("Оплачено и записано в расходы"); render(); } else t.disabled = false; return; }
  if (a === "recDel") { if (st.confirm !== "r" + d.id) { st.confirm = "r" + d.id; render(); return; } st.confirm = null; if (await saveSetting("recurring", recs().filter(r => r.id !== d.id))) render(); return; }
  if (a === "report") return report();
  if (a === "ratesRefresh") { await loadRates(true); render(); return; }
  if (a === "closeAlerts") { st.alerts = false; renderHead(); return; }
  if (d.scheme) { setScheme(d.scheme); render(true); return; }
  if (t.id === "prev" || t.id === "next") { st.m = shiftM(st.m, t.id === "prev" ? -1 : 1); render(true); return; }
  if (t.id === "fab") return txModal("exp");
  if (t.id === "burger") return openSide();
  if (t.id === "bell") { st.alerts = !st.alerts; renderHead(); return; }
  if (t.id === "avatar") return go("set");
  if (t.id === "themeBtn") { const i = SCHEMES.findIndex(s => s[0] === document.documentElement.dataset.scheme), n = SCHEMES[(i + 1) % SCHEMES.length]; setScheme(n[0]); toast("Схема: " + n[1]); render(true); return; }
});

document.addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target.id;
  if (f === "authForm") {
    const email = $("aEmail").value.trim(), password = $("aPass").value; const b = e.target.querySelector("button"); b.disabled = true;
    if (st.authMode === "in") { const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) { showGate("auth", errText(error)); $("aEmail").value = email; } }
    else { const { data, error } = await sb.auth.signUp({ email, password });
      if (error) { showGate("auth", errText(error)); $("aEmail").value = email; }
      else if (!data.session) { st.authMode = "in"; showGate("auth", "Мы отправили письмо. Подтверди почту и войди."); $("aEmail").value = email; } }
    return;
  }
  if (f === "createForm") { const { data, error } = await sb.rpc("create_household", { p_name: "Мега Дорого Багато", p_display: $("cMe").value.trim() }); if (error) { toast(errText(error)); return; } toast("Кошелёк создан. Код: " + data.code); loadHH(); return; }
  if (f === "joinForm") { const { error } = await sb.rpc("join_household", { p_code: $("jCode").value.trim(), p_display: $("jMe").value.trim() }); if (error) { toast(errText(error)); return; } toast("Ты в кошельке! 👑"); loadHH(); return; }
  if (f === "shopForm") { const v = $("shopIn").value.trim(); if (!v) return; $("shopIn").value = ""; if (await run(sb.from("shop").insert({ household_id: hh.id, name: str(v, 80) }))) { await loadShop(); render(); } setTimeout(() => $("shopIn") && $("shopIn").focus(), 30); return; }
  if (f === "buyForm") {
    const amount = parseAmt($("buyAmt").value); if (!amount) { toast("Введи сумму чека"); return; }
    const done = shop.filter(s => s.done);
    if (!await run(sb.from("tx").insert({ household_id: hh.id, type: "exp", amount, cat: "food", note: str("Покупки: " + done.map(s => s.name).join(", "), 120), date: today() }))) return;
    await run(sb.from("shop").delete().in("id", done.map(s => s.id)), "Чек записан в расходы");
    st.buying = false; await Promise.all([loadTx(), loadShop()]); render();
  }
});
document.addEventListener("change", async e => {
  if (e.target.id === "cvF") return updConv();
  const k = e.target.dataset && e.target.dataset.lim; if (!k) return;
  const v = parseAmt(e.target.value), nl = { ...limits() }; if (v) nl[k] = v; else delete nl[k];
  if (await saveSetting("budget", { limits: nl })) { toast("Лимит сохранён"); render(); }
});
document.addEventListener("input", e => {
  if (e.target.id === "pInc") { st.incTouched = true; st.income = parseAmt(e.target.value); const sp = split(curIncome(), curPreset()); document.querySelectorAll("[data-pk]").forEach(x => x.textContent = money(sp[x.dataset.pk])); const b = document.querySelector('[data-act="applyPlan"]'); if (b) b.disabled = !curIncome(); }
  if (e.target.id === "txQ") { st.txQ = e.target.value; clearTimeout(st.qh); st.qh = setTimeout(render, 200); }
  if (e.target.id === "cvA") updConv();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeModal(); closeSide(); }
  if (e.key === "Enter" && !$("ov").hidden && e.target.tagName === "INPUT" && e.target.type !== "date") { const b = $("modal").querySelector(".acts .btn:last-child"); if (b) b.click(); }
});
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && hh) loadAll(); });

// ---------- start ----------
$("snav").innerHTML = NAV.map(([p, n, i]) => `<button data-page="${p}">${icon(i)}${n}</button>`).join("");
$("bnav").innerHTML = BNAV.map(([p, n, i]) => `<button data-page="${p}">${icon(i)}${n}</button>`).join("");
mountCrowns(); buildCity();
if (!window.supabase || !cfg.SUPABASE_URL || /YOUR/.test(cfg.SUPABASE_URL + cfg.SUPABASE_ANON_KEY)) showGate(window.supabase ? "setup" : "loading", window.supabase ? "" : "Нет интернета. Открой приложение, когда появится связь.");
else {
  sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
  sb.auth.onAuthStateChange((_ev, session) => {
    const id = (session && session.user && session.user.id) || null;
    if (id === curUid) return; curUid = id;
    if (!id) { me = null; hh = null; showGate("auth"); return; }
    me = id; setTimeout(loadHH, 0);
  });
}
}
