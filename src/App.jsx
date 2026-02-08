import { useMemo, useState, useRef, useEffect } from "react";

const MONTHS_RU = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
];

const setGoogleLang = (lang) => {
  const trySet = () => {
    const select = document.querySelector("select.goog-te-combo");
    if (!select) return false;
    select.value = lang;
    select.dispatchEvent(new Event("change"));
    return true;
  };

  if (trySet()) return;
  let tries = 0;
  const timer = setInterval(() => {
    tries += 1;
    if (trySet() || tries > 40) clearInterval(timer);
  }, 100);
};

const I18N = {
  ru: {
    nav_home: "Главная",
    nav_pricing: "Тарифы",
    nav_security: "Безопасность",
    nav_analysis: "Анализ финансов",
    nav_target: "Financial Target",
    nav_budget: "Контроль бюджета",
    btn_login: "Войти",
    btn_register: "Регистрация",
    btn_about: "О проекте",
    footer_faq: "FAQ",
    footer_contacts: "Контакты",
    about_text: "Это шаблон фронтенда Nexora Bank на чистом React.",
  },
  uz: {
    nav_home: "Bosh sahifa",
    nav_pricing: "Tariflar",
    nav_security: "Xavfsizlik",
    nav_analysis: "Moliyaviy tahlil",
    nav_target: "Moliyaviy maqsad",
    nav_budget: "Byudjet nazorati",
    btn_login: "Kirish",
    btn_register: "Ro‘yxatdan o‘tish",
    btn_about: "Loyiha haqida",
    footer_faq: "FAQ",
    footer_contacts: "Kontaktlar",
    about_text: "Bu Nexora Bank uchun React’da tayyorlangan demo frontend shablon.",
  },
  en: {
    nav_home: "Home",
    nav_pricing: "Pricing",
    nav_security: "Security",
    nav_analysis: "Finance analysis",
    nav_target: "Financial target",
    nav_budget: "Budget control",
    btn_login: "Sign in",
    btn_register: "Sign up",
    btn_about: "About",
    footer_faq: "FAQ",
    footer_contacts: "Contacts",
    about_text: "This is a Nexora Bank demo frontend template built with pure React.",
  },
};

/* --- UI COMPONENTS --- */

function Card({ children, className = "" }) {
  return <div className={"card " + className}>{children}</div>;
}

function Modal({ open, title, children, onClose, actionText = "Ок", onAction }) {
  if (!open) return null;
  const close = () => onClose?.();
  return (
    <div className="modal">
      <button className="backdrop" onClick={close} aria-label="Закрыть" />
      <div className="modalBox" role="dialog" aria-modal="true">
        <div className="modalHead">
          <h3 className="modalTitle">{title}</h3>
          <button className="iconBtn" onClick={close} type="button" aria-label="Закрыть">✕</button>
        </div>
        <div className="modalBody">{children}</div>
        <div className="modalFoot">
          <button className="btn ghost" onClick={close} type="button">Закрыть</button>
          <button className="btn primary" onClick={() => (onAction ? onAction() : close())} type="button">
            {actionText}
          </button>
        </div>
      </div>
    </div>
  );
}

function Input({ label, error, ...props }) {
  return (
    <label className="field">
      <span className="fieldLabel">{label}</span>
      <input className={"input " + (error ? "inputErr" : "")} {...props} />
      <small className="fieldErr">{error || ""}</small>
    </label>
  );
}

function Textarea({ label, error, ...props }) {
  return (
    <label className="field">
      <span className="fieldLabel">{label}</span>
      <textarea className={"input textarea " + (error ? "inputErr" : "")} {...props} />
      <small className="fieldErr">{error || ""}</small>
    </label>
  );
}
function PasswordInput({ label, value, onChange, autoComplete }) {
  const [show, setShow] = useState(false);

  return (
    <label className="field passwordField">
      <span className="fieldLabel">{label}</span>

      <div className="passwordInner">
        <input
          className="input"
          type={show ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder="••••••••"
          autoComplete={autoComplete}
        />
        <button
          type="button"
          className="eyeBtn"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Скрыть пароль" : "Показать пароль"}
        >
          {show ? (
            // 👁 видно
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M1 12C3.5 7 7.5 4 12 4C16.5 4 20.5 7 23 12C20.5 17 16.5 20 12 20C7.5 20 3.5 17 1 12Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
            </svg>
          ) : (
            // 🚫👁 скрыто
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M1 12C3.5 7 7.5 4 12 4C16.5 4 20.5 7 23 12C20.5 17 16.5 20 12 20C7.5 20 3.5 17 1 12Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
              <line x1="3" y1="3" x2="21" y2="21" stroke="currentColor" strokeWidth="2" />
            </svg>
          )}
        </button>
      </div>
    </label>
  );
}
function AuthModal({ open, view, onClose, onSwitch }) {
  const [loginForm, setLoginForm] = useState({ identity: "", password: "" });
  const [regForm, setRegForm] = useState({ phone: "", email: "", password: "", username: "", birthDay: "", birthMonth: "" });
  if (!open) return null;
  const close = () => onClose?.();

  const submitLogin = (e) => {
    e.preventDefault();
    console.log("LOGIN", loginForm);
    alert("Вход отправлен (демо).");
    close();
  };

  const submitRegister = (e) => {
    e.preventDefault();
    console.log("REGISTER", regForm);
    alert("Регистрация отправлена (демо).");
    close();
  };
  return (
    <div className="modal">
      <button className="backdrop" onClick={close} aria-label="Закрыть" />
      <div className="modalBox" role="dialog" aria-modal="true">
        <div className="modalHead">
          <h3 className="modalTitle">{view === "login" ? "Вход" : "Регистрация"}</h3>
          <button className="iconBtn" onClick={close} type="button" aria-label="Закрыть">✕</button>
        </div>
        <div className="modalBody">
          {view === "login" ? (
            <form className="form" onSubmit={submitLogin}>
              <Input
                label="Логин или Email"
                value={loginForm.identity}
                onChange={(e) => setLoginForm((s) => ({ ...s, identity: e.target.value }))}
                placeholder="example@mail.com или login"
                autoComplete="username"
              />

              <PasswordInput
                label="Пароль"
                value={loginForm.password}
                onChange={(e) => setLoginForm((s) => ({ ...s, password: e.target.value }))}
                autoComplete="current-password"
              />

              <button className="btn primary" type="submit">Войти</button>
              <div className="authSwitch">
                Нет аккаунта?{" "}
                <button className="link" type="button" onClick={() => onSwitch?.("register")}>
                  Регистрация
                </button>
              </div>
            </form>
          ) :
            (
              <form className="form" onSubmit={submitRegister}>
                <Input label="Укажите номер телефона" value={regForm.phone} onChange={(e) => setRegForm((s) => ({ ...s, phone: e.target.value }))} placeholder="+998 __ ___ __ __" inputMode="tel" />
                <Input label="Введите электронную почту" type="email" value={regForm.email} onChange={(e) => setRegForm((s) => ({ ...s, email: e.target.value }))} placeholder="example@mail.com" autoComplete="email" />
                <Input label="Придумай логин" value={regForm.username} onChange={(e) => setRegForm((s) => ({ ...s, username: e.target.value }))} placeholder="nexora_user" autoComplete="username" />
                <PasswordInput
                  label="Придумайте пароль"
                  value={regForm.password}
                  onChange={(e) => setRegForm((s) => ({ ...s, password: e.target.value }))}
                  autoComplete="new-password"
                />
                <div className="authRow2">
                  <label className="field">
                    <span className="fieldLabel">День рождения</span>
                    <input className="input" value={regForm.birthDay} onChange={(e) => { const v = e.target.value.replace(/\D/g, "").slice(0, 2); setRegForm((s) => ({ ...s, birthDay: v })); }} placeholder="1-31" inputMode="numeric" />
                  </label>
                  <label className="field">
                    <span className="fieldLabel">Месяц рождения</span>
                    <select className="input" value={regForm.birthMonth} onChange={(e) => setRegForm((s) => ({ ...s, birthMonth: e.target.value }))}>
                      <option value="">Выбери месяц</option>
                      {MONTHS_RU.map((m, i) => (<option key={m} value={String(i + 1)}>{m}</option>))}
                    </select>
                  </label>
                </div>
                <button className="btn primary" type="submit">Создать аккаунт</button>
                <div className="authSwitch">Уже есть аккаунт? <button className="link" type="button" onClick={() => onSwitch?.("login")}>Войти</button></div>
              </form>
            )}
        </div>
      </div>
    </div >
  );
}
/* --- PAGE COMPONENTS --- */

function Home({ onOpenModal }) {
  const products = useMemo(() => [
    { key: "card", icon: "💳", title: "Nexora Card", text: "Виртуальная и пластиковая карта: переводы, кэшбэк и контроль расходов." },
    { key: "deposit", icon: "🏦", title: "Вклады", text: "Накопления с пополнением и гибкими сроками. Проценты — пример для демо." },
    { key: "loan", icon: "📈", title: "Кредиты", text: "Прозрачные условия и понятный график. В демо — без реальных расчётов." },
  ], []);

  return (
    <div className="stack">
      <section className="hero">
        <div className="heroLeft">
          <div className="badge">Надёжно • Быстро • Удобно</div>
          <h1 className="h1">Nexora Bank — <span className="soft">онлайн банк</span> для твоих денег</h1>
          <p className="lead">Переводы, карты, вклады и кредиты — в одном месте. Управляй финансами онлайн за пару кликов.</p>
          <div className="row">
            <button className="btn primary" type="button" onClick={() => onOpenModal("Открыть счёт", "Это демо фронтенд. В реальном проекте тут будет форма + запрос на сервер (API).")}>Открыть счёт</button>
            <button className="btn ghost" type="button" onClick={() => onOpenModal("Скачать приложение", "Можем добавить блок со ссылками на App Store / Google Play и QR-код.")}>Скачать приложение</button>
          </div>
          <div className="stats">
            <Card><div className="statNum">1.2M+</div><div className="statLabel">клиентов</div></Card>
            <Card><div className="statNum">24/7</div><div className="statLabel">поддержка</div></Card>
            <Card><div className="statNum">0%</div><div className="statLabel">P2P*</div></Card>
          </div>
          <div className="fine">*условно для демо</div>
        </div>
        <div className="heroRight">
          <Card className="cardPreview">
            <div className="cardTop"><div className="chip" /><div className="brandMark">NEXORA</div></div>
            <div className="cardNum">4000 •••• •••• 1234</div>
            <div className="cardBottom">
              <div><div className="muted">Баланс</div><div className="balance">xx xxx xxx UZS</div></div>
              <div className="cardName">Ф.И.О</div>
            </div>
          </Card>
          <div className="miniGrid">
            <Card><div className="miniTitle">Перевод</div><div className="muted">По номеру телефона</div></Card>
            <Card><div className="miniTitle">Вклад</div><div className="muted">до 22% годовых</div></Card>
            <Card><div className="miniTitle">Кредит</div><div className="muted">решение за 5 минут</div></Card>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="sectionHead"><h2 className="h2">Продукты</h2><p className="muted">Все основные банковские услуги — на одной платформе.</p></div>
        <div className="grid3">
          {products.map((p) => (
            <Card key={p.key} className="product">
              <div className="productIcon">{p.icon}</div>
              <div className="productTitle">{p.title}</div>
              <div className="muted">{p.text}</div>
              <button className="link" type="button" onClick={() => onOpenModal(p.title, p.text)}>Подробнее →</button>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
function Pricing({ onPick }) {
  const plans = [
    { name: "Start", price: "0 UZS/мес", transfers: "до 20/мес", cashback: "до 1%" },
    { name: "Plus", price: "15 000 UZS/мес", transfers: "безлимит", cashback: "до 3%", hot: true },
    { name: "Pro", price: "35 000 UZS/мес", transfers: "безлимит", cashback: "до 5%" },
  ];
  return (
    <div className="stack">
      <div className="sectionHead"><h2 className="h2">Тарифы</h2><p className="muted">Пример тарифов для витрины Nexora Bank.</p></div>
      <div className="grid3">
        {plans.map((p) => (
          <Card key={p.name} className={"plan " + (p.hot ? "planHot" : "")}>
            <div className="planHead">
              <div className="planName">{p.name} {p.hot && <span className="pill">Популярно</span>}</div>
              <div className="planPrice">{p.price}</div>
            </div>
            <div className="planInfo">
              <div>Переводы: <b>{p.transfers}</b></div>
              <div>Кэшбэк: <b>{p.cashback}</b></div>
            </div>
            <button className="btn primary" onClick={() => onPick(p)} type="button">Выбрать</button>
          </Card>
        ))}
      </div>
    </div>
  );
}
function Security() {
  return (
    <div className="stack">
      <div className="sectionHead"><h2 className="h2">Безопасность</h2><p className="muted">Простые и понятные принципы защиты.</p></div>
      <div className="grid2">
        <Card>
          <div className="h3">2FA и уведомления</div>
          <p className="muted">Подтверждение входа и операций, контроль устройств и быстрые уведомления.</p>
          <ul className="list"><li>Коды подтверждения</li><li>Лимиты и блокировка</li><li>Уведомления по операциям</li></ul>
        </Card>
        <Card>
          <div className="h3">Шифрование данных</div>
          <p className="muted">Передача данных защищена современными протоколами.</p>
          <ul className="list"><li>HTTPS и secure cookies</li><li>Защита сессий</li><li>Антифрод логика</li></ul>
        </Card>
      </div>
    </div>
  );
}
function FAQ() {
  const items = [
    { q: "Как открыть счёт?", a: "На главной нажми «Открыть счёт». В реальности это будет форма + API." },
    { q: "Есть ли комиссии за переводы?", a: "Зависит от тарифа. В демо — просто витрина тарифов." },
    { q: "Как восстановить доступ?", a: "Добавим «Забыли пароль» и подтверждение по SMS/Email." },
  ];
  const [open, setOpen] = useState(0);
  return (
    <div className="stack">
      <div className="sectionHead"><h2 className="h2">FAQ</h2><p className="muted">Частые вопросы клиентов.</p></div>
      <div className="stack">
        {items.map((it, idx) => (
          <Card key={it.q} className="acc">
            <button className="accBtn" onClick={() => setOpen(open === idx ? -1 : idx)} type="button">
              <span className="accQ">{it.q}</span>
              <span className="accIcon">{open === idx ? "−" : "+"}</span>
            </button>
            {open === idx && <div className="accA">{it.a}</div>}
          </Card>
        ))}
      </div>
    </div>
  );
}
function Contact() {
  const [toast, setToast] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [err, setErr] = useState({});
  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Введите имя (мин. 2 символа)";
    if (!/^\+?\d[\d\s()\-]{8,}$/.test(form.phone.trim())) e.phone = "Введите корректный телефон";
    if (form.message.trim().length < 10) e.message = "Сообщение минимум 10 символов";
    setErr(e);
    return Object.keys(e).length === 0;
  };
  const submit = (ev) => {
    ev.preventDefault();
    setToast("");
    if (!validate()) return;
    setToast("✅ Заявка отправлена (демо).");
    setForm({ name: "", phone: "", message: "" });
  };
  return (
    <div className="stack">
      <div className="sectionHead"><h2 className="h2">Контакты</h2><p className="muted">Оставь заявку — мы ответим.</p></div>
      <div className="grid2">
        <Card>
          <form className="form" onSubmit={submit} noValidate>
            <Input label="Имя" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Например, Имя" error={err.name} />
            <Input label="Телефон" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} placeholder="+998 (__) ___-__-__" error={err.phone} />
            <Textarea label="Сообщение" rows={4} value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} placeholder="Коротко опиши вопрос" error={err.message} />
            <button className="btn primary" type="submit">Отправить</button>
            {toast && <div className="toast">{toast}</div>}
          </form>
        </Card>
        <Card>
          <div className="h3">Nexora Bank</div>
          <p className="muted">Ташкент • Пн–Сб 9:00–18:00</p>
          <div className="contactList">
            <div><b>Телефон:</b> +998 (90) 000-00-00</div>
            <div><b>Email:</b> support@nexorabank.uz</div>
            <div><b>Адрес:</b> ул. Примерная, 1</div>
          </div>
          <div className="note">Это фронтенд-шаблон. Чтобы сделать “настоящий банк”, нужен бекенд + база данных + защита.</div>
        </Card>
      </div>
    </div>
  );
}
/* --- ВЫНЕСЕННЫЕ КОМПОНЕНТЫ (ИСПРАВЛЕНИЕ ОШИБКИ) --- */
function BudgetControl() {
  const summary = { income: 8_500_000, expense: 6_300_000, balance: 2_200_000 };
  const categories = [
    { name: "Еда", used: 1_200_000, limit: 1_500_000 },
    { name: "Транспорт", used: 600_000, limit: 500_000 },
    { name: "Развлечения", used: 900_000, limit: 1_200_000 },
  ];
  const operations = [
    { title: "Супермаркет", amount: -120_000, type: "expense", icon: "🛒" },
    { title: "Такси", amount: -45_000, type: "expense", icon: "🚕" },
    { title: "Зарплата", amount: +3_500_000, type: "income", icon: "💼" },
  ];

  return (
    <div className="stack">
      <div className="sectionHead">
        <h2 className="h2">Контроль бюджета</h2>
        <p className="muted">Следи за расходами и не выходи за лимиты</p>
      </div>
      <div className="grid3">
        <div className="card"><div className="muted">Доходы</div><div className="bigNum pos">{summary.income.toLocaleString()} UZS</div></div>
        <div className="card"><div className="muted">Расходы</div><div className="bigNum neg">{summary.expense.toLocaleString()} UZS</div></div>
        <div className="card"><div className="muted">Остаток</div><div className="bigNum">{summary.balance.toLocaleString()} UZS</div></div>
      </div>
      <div className="stack">
        <h3 className="h3">Категории</h3>
        <div className="budgetList">
          {categories.map((c) => {
            const percent = Math.min(100, Math.round((c.used / c.limit) * 100));
            const over = c.used > c.limit;
            return (
              <div key={c.name} className="budgetRow">
                <div className="budgetTop">
                  <div className="budgetCat">{c.name}</div>
                  <div className="budgetNums">{c.used.toLocaleString()} / {c.limit.toLocaleString()} UZS {over && <span className="pillWarn">Превышен</span>}</div>
                </div>
                <div className="budgetBar"><div className={over ? "budgetFillOver" : "budgetFill"} style={{ width: `${percent}%` }} /></div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="card">
        <h3 className="h3">Последние операции</h3>
        <table className="table">
          <thead><tr><th>Операция</th><th className="right">Сумма</th></tr></thead>
          <tbody>
            {operations.map((o, i) => (
              <tr key={i}>
                <td><span style={{ marginRight: 8 }}>{o.icon}</span>{o.title}</td>
                <td className={`right ${o.amount < 0 ? "neg" : "pos"}`}>{o.amount > 0 ? "+" : ""}{o.amount.toLocaleString()} UZS</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ marginTop: 10 }} className="muted">Итого за период: <b className="pos">+3 335 000 UZS</b></div>
      </div>
      <div className="note">💡 Совет: расходы на транспорт превышают лимит. Попробуй оптимизировать поездки.</div>
    </div>
  );
}

function FinancialTarget() {
  const LS_KEY = "nexora_target_v1";
  const [state, setState] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(LS_KEY) || "null");
      if (saved) return saved;
    } catch { }
    return {
      goalName: "Моя цель", goalAmount: 5000000, savedAmount: 0,
      salaryAmount: 3000000, saveMode: "percent", saveValue: 10, lastDepositAt: "",
    };
  });

  const fmt = (n) => new Intl.NumberFormat("ru-RU").format(Math.max(0, Math.round(n))) + " UZS";
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const percent = state.goalAmount > 0 ? clamp((state.savedAmount / state.goalAmount) * 100, 0, 100) : 0;

  const saveToLS = (next) => { setState(next); localStorage.setItem(LS_KEY, JSON.stringify(next)); };
  const setField = (key, value) => { const next = { ...state, [key]: value }; saveToLS(next); };

  const calcDeposit = () => {
    const salary = Number(state.salaryAmount) || 0;
    const v = Number(state.saveValue) || 0;
    if (salary <= 0) return 0;
    if (state.saveMode === "percent") return Math.round((salary * clamp(v, 0, 100)) / 100);
    return Math.round(clamp(v, 0, salary));
  };
  const deposit = calcDeposit();

  const doSalaryDeposit = () => {
    if (state.goalAmount <= 0) return alert("Укажи сумму цели больше 0");
    if (state.salaryAmount <= 0) return alert("Укажи зарплату больше 0");
    if (deposit <= 0) return alert("Сумма откладывания должна быть больше 0");
    const now = new Date().toISOString().slice(0, 10);
    const nextSaved = Math.min(state.goalAmount, state.savedAmount + deposit);
    saveToLS({ ...state, savedAmount: nextSaved, lastDepositAt: now });
  };
  const reset = () => { if (!confirm("Сбросить накопления?")) return; saveToLS({ ...state, savedAmount: 0, lastDepositAt: "" }); };

  return (
    <div className="stack">
      <div className="sectionHead"><h2 className="h2">Financial Target</h2><p className="muted">Цель накопления: укажи зарплату и сколько откладывать.</p></div>
      <div className="grid2">
        <Card>
          <div className="h3">Цель</div>
          <Input label="Название цели" value={state.goalName} onChange={(e) => setField("goalName", e.target.value)} placeholder="Например: Новый телефон" />
          <Input label="Сумма цели (UZS)" value={state.goalAmount} onChange={(e) => setField("goalAmount", Number(e.target.value || 0))} inputMode="numeric" />
          <Input label="Уже накоплено (UZS)" value={state.savedAmount} onChange={(e) => setField("savedAmount", Number(e.target.value || 0))} inputMode="numeric" />
          <div className="row">
            <button className="btn primary" type="button" onClick={doSalaryDeposit}>Начислить зарплату + отложить</button>
            <button className="btn ghost" type="button" onClick={reset}>Сброс</button>
          </div>
          <div className="muted" style={{ marginTop: 8 }}>Последнее начисление: <b>{state.lastDepositAt || "—"}</b></div>
        </Card>
        <Card>
          <div className="h3">Настройка откладывания</div>
          <Input label="Зарплата (UZS)" value={state.salaryAmount} onChange={(e) => setField("salaryAmount", Number(e.target.value || 0))} inputMode="numeric" />
          <label className="field">
            <span className="fieldLabel">Способ</span>
            <select className="input" value={state.saveMode} onChange={(e) => setField("saveMode", e.target.value)}>
              <option value="percent">Процент от зарплаты</option>
              <option value="fixed">Фиксированная сумма</option>
            </select>
          </label>
          {state.saveMode === "percent" ? (
            <Input label="Сколько откладывать (%)" value={state.saveValue} onChange={(e) => setField("saveValue", Number(e.target.value || 0))} inputMode="numeric" placeholder="10" />
          ) : (
            <Input label="Сколько откладывать (UZS)" value={state.saveValue} onChange={(e) => setField("saveValue", Number(e.target.value || 0))} inputMode="numeric" placeholder="300000" />
          )}
          <div className="targetSummary">
            <div className="targetRing" style={{ "--p": `${percent}` }}>
              <div className="targetRingInner"><div className="targetPercent">{Math.round(percent)}%</div><div className="muted">прогресс</div></div>
            </div>
            <div className="targetInfo">
              <div><span className="muted">Откладывается:</span> <b>{fmt(deposit)}</b></div>
              <div><span className="muted">Накоплено:</span> <b>{fmt(state.savedAmount)}</b></div>
              <div><span className="muted">Цель:</span> <b>{fmt(state.goalAmount)}</b></div>
              <div className="muted" style={{ marginTop: 6 }}>* В демо работает в браузере.</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function FinanceAnalysis() {
  const [items, setItems] = useState(() => [
    { id: 1, type: "income", amount: 2500000, title: "Зарплата", date: "2026-02-01" },
    { id: 2, type: "expense", amount: 420000, title: "Еда", date: "2026-02-03" },
    { id: 3, type: "expense", amount: 180000, title: "Транспорт", date: "2026-02-04" },
    { id: 4, type: "income", amount: 300000, title: "Фриланс", date: "2026-02-05" },
  ]);

  const [form, setForm] = useState({ type: "expense", amount: "", title: "", date: "" });
  const [err, setErr] = useState("");

  const totals = useMemo(() => {
    let income = 0; let expense = 0;
    for (const it of items) { if (it.type === "income") income += it.amount; else expense += it.amount; }
    return { income, expense, balance: income - expense };
  }, [items]);

  const byMonth = useMemo(() => {
    const map = new Map();
    for (const it of items) {
      const m = (it.date || "").slice(0, 7) || "unknown";
      if (!map.has(m)) map.set(m, { income: 0, expense: 0 });
      const obj = map.get(m);
      if (it.type === "income") obj.income += it.amount; else obj.expense += it.amount;
    }
    return Array.from(map.entries()).filter(([k]) => k !== "unknown").sort(([a], [b]) => (a > b ? 1 : -1)).map(([month, v]) => ({ month, ...v, net: v.income - v.expense }));
  }, [items]);

  const maxAbs = useMemo(() => {
    let m = 1;
    for (const r of byMonth) m = Math.max(m, Math.abs(r.net), r.income, r.expense);
    return m;
  }, [byMonth]);

  const addItem = (e) => {
    e.preventDefault();
    setErr("");
    const amountNum = Number(String(form.amount).replace(/\s+/g, ""));
    if (!form.title.trim()) return setErr("Введите название операции");
    if (!form.date) return setErr("Выберите дату");
    if (!Number.isFinite(amountNum) || amountNum <= 0) return setErr("Сумма должна быть больше 0");
    setItems((prev) => [{ id: Date.now(), type: form.type, amount: amountNum, title: form.title.trim(), date: form.date }, ...prev]);
    setForm({ type: "expense", amount: "", title: "", date: "" });
  };
  const removeItem = (id) => setItems((prev) => prev.filter((x) => x.id !== id));
  const fmt = (n) => new Intl.NumberFormat("ru-RU").format(n) + " UZS";

  return (
    <div className="stack">
      <div className="sectionHead"><h2 className="h2">Анализ финансов</h2><p className="muted">Демо-аналитика: доходы, расходы, баланс.</p></div>
      <div className="grid3">
        <Card><div className="muted">Доходы</div><div className="bigNum">{fmt(totals.income)}</div></Card>
        <Card><div className="muted">Расходы</div><div className="bigNum">{fmt(totals.expense)}</div></Card>
        <Card><div className="muted">Баланс</div><div className={"bigNum " + (totals.balance < 0 ? "neg" : "pos")}>{fmt(totals.balance)}</div></Card>
      </div>
      <div className="grid2">
        <Card>
          <div className="h3">Добавить операцию</div>
          <form className="form" onSubmit={addItem}>
            <label className="field">
              <span className="fieldLabel">Тип</span>
              <select className="input" value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}>
                <option value="expense">Расход</option>
                <option value="income">Доход</option>
              </select>
            </label>
            <Input label="Сумма (UZS)" value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} placeholder="Например 150000" />
            <Input label="Название" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="Например: Еда / Зарплата" />
            <Input label="Дата" type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
            <button className="btn primary" type="submit">Добавить</button>
            {err && <div className="toastErr">⚠ {err}</div>}
          </form>
        </Card>
        <Card>
          <div className="h3">Динамика по месяцам</div>
          {byMonth.length === 0 ? <p className="muted">Добавь операции, чтобы увидеть график.</p> : (
            <div className="barChart">
              {byMonth.map((r) => (
                <div className="barRow" key={r.month}>
                  <div className="barLabel">{r.month}</div>
                  <div className="bars">
                    <div className="barLine"><div className="bar income" style={{ width: Math.round((r.income / maxAbs) * 100) + "%" }} /><span className="barText">Доход: {fmt(r.income)}</span></div>
                    <div className="barLine"><div className="bar expense" style={{ width: Math.round((r.expense / maxAbs) * 100) + "%" }} /><span className="barText">Расход: {fmt(r.expense)}</span></div>
                    <div className="barLine"><div className={"bar net " + (r.net < 0 ? "expense" : "income")} style={{ width: Math.round((Math.abs(r.net) / maxAbs) * 100) + "%" }} /><span className="barText">Итог: {fmt(r.net)}</span></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
      <Card>
        <div className="h3">Операции</div>
        <div className="tableWrap">
          <table className="table">
            <thead><tr><th>Дата</th><th>Тип</th><th>Название</th><th className="right">Сумма</th><th></th></tr></thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.id}>
                  <td>{it.date}</td>
                  <td><span className={"tag " + (it.type === "income" ? "tagIn" : "tagOut")}>{it.type === "income" ? "Доход" : "Расход"}</span></td>
                  <td>{it.title}</td>
                  <td className={"right " + (it.type === "income" ? "pos" : "neg")}>{it.type === "income" ? "+" : "-"} {fmt(it.amount)}</td>
                  <td className="right"><button className="btnSmall" type="button" onClick={() => removeItem(it.id)}>Удалить</button></td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan="5" className="muted">Нет операций</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

/* --- MAIN APP --- */

export default function App() {
  const sendAi = () => {
    const text = aiText.trim();
    if (!text) return;
    setAiMessages((m) => [...m, { from: "user", text }]);
    setAiText("");
    setTimeout(() => {
      setAiMessages((m) => [...m, { from: "ai", text: "Понял 👍 (демо). Могу помочь: Тарифы, Financial Target, Контроль бюджета, Анализ финансов." }]);
    }, 400);
  };

  const [page, setPage] = useState("home");
  const [aiOpen, setAiOpen] = useState(false);
  const [aiText, setAiText] = useState("");
  const [aiMessages, setAiMessages] = useState([]);
  const aiBodyRef = useRef(null);

  useEffect(() => {
    if (!aiOpen) return;
    const el = aiBodyRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [aiMessages, aiOpen]);

  const LS_LANG = "nexora_lang";
  const [lang, setLang] = useState(() => localStorage.getItem(LS_LANG) || "ru");
  const t = (key) => I18N[lang]?.[key] ?? I18N.ru?.[key] ?? key;
  const changeLang = (l) => { setLang(l); localStorage.setItem(LS_LANG, l); };

  const [modal, setModal] = useState({ open: false, title: "", body: "" });
  const [auth, setAuth] = useState({ open: false, view: "login" });
  const openAuth = (view = "login") => setAuth({ open: true, view });
  const closeAuth = () => setAuth((a) => ({ ...a, open: false }));
  const switchAuth = (view) => setAuth((a) => ({ ...a, view }));
  const openModal = (title, body) => setModal({ open: true, title, body });
  const closeModal = () => setModal((m) => ({ ...m, open: false }));

  const Page = () => {
    if (page === "target") return <FinancialTarget />;
    if (page === "home") return <Home onOpenModal={openModal} />;
    if (page === "pricing") return <Pricing onPick={() => openModal("Тариф", "Вы выбрали тариф (демо).")} />;
    if (page === "security") return <Security />;
    if (page === "analysis") return <FinanceAnalysis />;
    if (page === "budget") return <BudgetControl />;
    if (page === "faq") return <FAQ />;
    if (page === "contact") return <Contact />;
    return <Home onOpenModal={openModal} />;
  };

  return (
    <div className="app">
      <header className="header">
        <div className="container headerRow">
          <button className="logo" onClick={() => setPage("home")} type="button">
            <img src="/1.png" alt="Nexora logo" className="logoIcon" />
            <img src="/2.png" alt="Nexora Bank" className="logoTextImg" />
          </button>
          <nav className="nav">
            <button className={"navLink " + (page === "home" ? "navLinkActive" : "")} onClick={() => setPage("home")} type="button">{t("nav_home")}</button>
            <button className={"navLink " + (page === "pricing" ? "navLinkActive" : "")} onClick={() => setPage("pricing")} type="button">{t("nav_pricing")}</button>
            <button className={"navLink " + (page === "security" ? "navLinkActive" : "")} onClick={() => setPage("security")} type="button">{t("nav_security")}</button>
            <button className={"navLink " + (page === "analysis" ? "navLinkActive" : "")} onClick={() => setPage("analysis")} type="button">{t("nav_analysis")}</button>
            <button className={"navLink " + (page === "target" ? "navLinkActive" : "")} onClick={() => setPage("target")} type="button">{t("nav_target")}</button>
            <button className={"navLink " + (page === "budget" ? "navLinkActive" : "")} onClick={() => setPage("budget")} type="button">{t("nav_budget")}</button>
          </nav>
          <div className="headerActions">
            <div className="lang notranslate" translate="no">
              {["ru", "uz", "en"].map((l) => (
                <button key={l} className={"langBtn notranslate " + (lang === l ? "langActive" : "")} type="button" translate="no" onClick={() => { changeLang(l); setGoogleLang(l); }}>{l.toUpperCase()}</button>
              ))}
            </div>
            <button className="btn ghost" type="button" onClick={() => openAuth("login")}>Войти</button>
            <button className="btn primary" type="button" onClick={() => openAuth("register")}>Регистрация</button>
            <button className="btn ghost" type="button" onClick={() => openModal(t("btn_about"), t("about_text"))}>ℹ️</button>
          </div>
        </div>
      </header>

      <main className="container main"><Page /></main>

      <footer className="footer">
        <div className="container footerRow">
          <div className="footerLeft">
            <div className="footerBrand">NEXORA BANK</div>
            <div className="footerLinks">
              <button onClick={() => setPage("faq")} type="button">FAQ</button>
              <button onClick={() => setPage("contact")} type="button">Контакты</button>
            </div>
            <div className="footerContacts">
              <span>📞 +998 (90) 000-00-00</span>
              <span>✉ support@nexorabank.uz</span>
            </div>
          </div>
          <div className="footerRight">
            © {new Date().getFullYear()} Nexora Bank
            <div className="muted">Demo UI • React only</div>
          </div>
        </div>
      </footer>

      {/* AI CHAT */}
      {aiOpen && (
        <div className="aiPanel" role="dialog" aria-modal="true">
          <div className="aiHead">
            <div className="aiTitle">ИИ помощник</div>
            <button className="iconBtn" type="button" onClick={() => setAiOpen(false)}>✕</button>
          </div>
          <div className="aiBody" ref={aiBodyRef}>
            {aiMessages.map((m, i) => (
              <div key={i} className={"aiMsg " + (m.from === "user" ? "aiUser" : "aiBot")}>{m.text}</div>
            ))}
          </div>
          <div className="aiFoot">
            <input className="input aiInput" value={aiText} onChange={(e) => setAiText(e.target.value)} placeholder="Напиши сообщение…" onKeyDown={(e) => { if (e.key === "Enter") sendAi(); }} />
            <button className="btn primary aiSend" type="button" onClick={sendAi}>Отправить</button>
          </div>
        </div>
      )}
      {!aiOpen && <button className="aiFab" type="button" onClick={() => setAiOpen(true)} aria-label="Открыть ИИ помощника">🤖</button>}

      <AuthModal open={auth.open} view={auth.view} onClose={closeAuth} onSwitch={switchAuth} />
      <Modal open={modal.open} title={modal.title} onClose={closeModal} onAction={closeModal} actionText="Понятно"><pre className="pre">{modal.body}</pre></Modal>
    </div>
  );
}