(function () {
  const FREE_PER_SUBJECT = 3;
  const CODE_KEY = "ls_ent_only_code_v1";
  const PAY_PHONE = "77471794788";
  const PAY_URL = "https://" + "wa.me/" + PAY_PHONE;
  const PRICE_6M = "5 990 ₸";
  const PRICE_12M = "11 990 ₸";

  const gate = document.getElementById("gate");
  const app = document.getElementById("app");
  const startBtn = document.getElementById("startBtn");
  const subjSel = document.getElementById("subj");
  const langSel = document.getElementById("lang");
  if (!gate || !app || !startBtn || !subjSel) return;

  let selectedPlan = "6m";

  const isKk = () => Boolean(langSel && langSel.value === "kk");
  const hasPaidCode = () => {
    try {
      return Boolean((localStorage.getItem(CODE_KEY) || "").trim());
    } catch {
      return false;
    }
  };

  function getWaHref(kk) {
    const planLabel = selectedPlan === "12m"
      ? (kk ? "12 ай (" + PRICE_12M + ")" : "12 месяцев (" + PRICE_12M + ")")
      : (kk ? "6 ай (" + PRICE_6M + ")" : "6 месяцев (" + PRICE_6M + ")");
    const waMsg = kk
      ? "Сәлеметсіз бе! ҰБТ платформасына толық қолжетімділік кодын алғым келеді. Тариф: " + planLabel + "."
      : "Здравствуйте! Хочу приобрести полный доступ (код) к платформе ЕНТ. Тариф: " + planLabel + ".";
    return PAY_URL + "?text=" + encodeURIComponent(waMsg);
  }

  function trimFreeBank() {
    if (hasPaidCode() || !window.BANK) return;
    Object.keys(window.BANK).forEach(function (k) {
      if (window.BANK[k] && Array.isArray(window.BANK[k].items)) {
        window.BANK[k].items = window.BANK[k].items.slice(0, FREE_PER_SUBJECT);
      }
    });
  }

  const badge = document.createElement("div");
  badge.style.cssText = "padding:8px 12px;border-radius:10px;background:#eff6ff;border:1px solid #bfdbfe;color:#1e3a8a;font-size:13px;font-weight:700;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px";
  const badgeText = document.createElement("span");
  const openCodeBtn = document.createElement("button");
  openCodeBtn.type = "button";
  openCodeBtn.style.cssText = "padding:0;border:0;background:transparent;color:#1d4ed8;font-size:13px;font-weight:700;text-decoration:underline;cursor:pointer";
  badge.append(badgeText, openCodeBtn);
  app.insertBefore(badge, app.firstChild);

  const payNote = document.createElement("div");
  payNote.style.cssText = "padding:12px;border-radius:12px;background:#fefce8;border:1px solid #fde047;color:#713f12;font-size:13.5px;display:grid;gap:10px";
  const payText = document.createElement("div");

  const plansRow = document.createElement("div");
  plansRow.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px";

  const btn6m = document.createElement("button");
  btn6m.type = "button";
  const btn12m = document.createElement("button");
  btn12m.type = "button";
  plansRow.append(btn6m, btn12m);

  const payLink = document.createElement("a");
  payLink.target = "_blank";
  payLink.rel = "noopener noreferrer";
  payLink.style.cssText = "display:inline-block;text-align:center;padding:10px 12px;border-radius:10px;background:#0f2347;color:#fde68a;font-weight:700;text-decoration:none";
  payNote.append(payText, plansRow, payLink);
  gate.insertBefore(payNote, gate.firstChild);

  function stylePlanBtn(btn, active) {
    btn.style.cssText = active
      ? "padding:10px 8px;border-radius:10px;border:2px solid #0f2347;background:#0f2347;color:#fde68a;font-weight:800;cursor:pointer;line-height:1.3"
      : "padding:10px 8px;border-radius:10px;border:1.5px solid #cbd5e1;background:#ffffff;color:#0f172a;font-weight:700;cursor:pointer;line-height:1.3";
  }

  function refreshLabels() {
    const kk = isKk();
    btn6m.textContent = (kk ? "6 ай — " : "6 месяцев — ") + PRICE_6M;
    btn12m.textContent = (kk ? "12 ай — " : "12 месяцев — ") + PRICE_12M;
    stylePlanBtn(btn6m, selectedPlan === "6m");
    stylePlanBtn(btn12m, selectedPlan === "12m");

    payLink.href = getWaHref(kk);
    const chosenPrice = selectedPlan === "12m" ? PRICE_12M : PRICE_6M;
    payLink.textContent = kk
      ? ("WhatsApp арқылы төлеу — " + chosenPrice)
      : ("Оплатить через WhatsApp — " + chosenPrice);
    openCodeBtn.textContent = kk ? "Менде код бар" : "У меня уже есть код";

    if (hasPaidCode()) {
      badge.classList.add("hide");
      payNote.classList.add("hide");
      return;
    }
    badge.classList.remove("hide");
    badgeText.textContent = kk
      ? "Тегін режим: барлық пәндер бойынша 3 сұрақтан"
      : "Бесплатный режим: по 3 вопроса в каждом предмете";
  }

  btn6m.onclick = function () {
    selectedPlan = "6m";
    refreshLabels();
  };

  btn12m.onclick = function () {
    selectedPlan = "12m";
    refreshLabels();
  };

  function showPaywall(reason) {
    const kk = isKk();
    if (reason === "code") {
      payText.textContent = kk
        ? "Толық қолжетімділікті ашу үшін ҰБТ кодын енгізіңіз немесе тарифті таңдап WhatsApp-қа жазыңыз:"
        : "Введите код ЕНТ для полного доступа или выберите тариф и напишите в WhatsApp:";
    } else {
      payText.textContent = kk
        ? "3 тегін сұрақ аяқталды. Толық нұсқа (20 / 10 / 40 сұрақ) үшін тарифті таңдаңыз:"
        : "3 бесплатных вопроса пройдены. Выберите тариф для полного доступа (20 / 10 / 40 вопросов):";
    }
    refreshLabels();
    payNote.classList.remove("hide");
    app.classList.add("hide");
    gate.classList.remove("hide");
  }

  openCodeBtn.onclick = () => showPaywall("code");

  if (!hasPaidCode()) {
    trimFreeBank();
    gate.classList.add("hide");
    app.classList.remove("hide");
    if (typeof window.renderUI === "function") window.renderUI();
  }

  startBtn.addEventListener("click", function () {
    if (hasPaidCode()) return;
    trimFreeBank();
  }, true);

  const quizBox = document.getElementById("quiz");
  if (quizBox) {
    const obs = new MutationObserver(function () {
      if (hasPaidCode()) return;
      const doneText = quizBox.querySelector("b");
      const txt = doneText ? (doneText.textContent || "").trim() : "";
      if (txt.indexOf("Результат:") === 0 || txt.indexOf("Нәтиже:") === 0) {
        if (!quizBox.querySelector("[data-ent-upsell='1']")) {
          const card = document.createElement("div");
          card.setAttribute("data-ent-upsell", "1");
          card.style.cssText = "padding:10px 12px;border-radius:10px;background:#fefce8;border:1px solid #fde047;color:#713f12;font-size:13.5px;display:grid;gap:8px";
          const kk = isKk();
          const t = document.createElement("div");
          t.textContent = kk
            ? ("Осы пәннің 3 тегін сұрағы аяқталды. Тарифтер: 6 ай — " + PRICE_6M + ", 12 ай — " + PRICE_12M + ".")
            : ("3 бесплатных вопроса по этому предмету пройдены. Тарифы: 6 месяцев — " + PRICE_6M + ", 12 месяцев — " + PRICE_12M + ".");
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "primary";
          btn.textContent = kk ? "Тарифті таңдау және ашу" : "Выбрать тариф и открыть доступ";
          btn.onclick = () => showPaywall("limit");
          card.append(t, btn);
          quizBox.appendChild(card);
        }
      }
    });
    obs.observe(quizBox, { childList: true });
  }

  if (langSel) langSel.addEventListener("change", refreshLabels);
  refreshLabels();
})();
