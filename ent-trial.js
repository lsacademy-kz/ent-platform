(function () {
  const FREE_SUBJECTS = ["history", "math", "reading"];
  const FREE_PER_SUBJECT = 3;
  const CODE_KEY = "ls_ent_only_code_v1";
  const PAY_PHONE = "77471794788";
  const PAY_URL = "https://" + "wa.me/" + PAY_PHONE;

  const gate = document.getElementById("gate");
  const app = document.getElementById("app");
  const startBtn = document.getElementById("startBtn");
  const subjSel = document.getElementById("subj");
  const langSel = document.getElementById("lang");
  if (!gate || !app || !startBtn || !subjSel) return;

  const isKk = () => Boolean(langSel && langSel.value === "kk");
  const hasPaidCode = () => {
    try {
      return Boolean((localStorage.getItem(CODE_KEY) || "").trim());
    } catch {
      return false;
    }
  };

  function getWaHref(kk) {
    const waMsg = kk
      ? "Сәлеметсіз бе! ҰБТ платформасына толық қолжетімділік кодын алғым келеді."
      : "Здравствуйте! Хочу приобрести полный доступ (код) к платформе ЕНТ.";
    return PAY_URL + "?text=" + encodeURIComponent(waMsg);
  }

  function trimFreeBank() {
    if (hasPaidCode() || !window.BANK) return;
    FREE_SUBJECTS.forEach(function (k) {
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
  payNote.style.cssText = "padding:10px 12px;border-radius:10px;background:#fefce8;border:1px solid #fde047;color:#713f12;font-size:13.5px;display:grid;gap:8px";
  const payText = document.createElement("div");
  const payLink = document.createElement("a");
  payLink.target = "_blank";
  payLink.rel = "noopener noreferrer";
  payLink.style.cssText = "display:inline-block;text-align:center;padding:9px 12px;border-radius:10px;background:#0f2347;color:#fde68a;font-weight:700;text-decoration:none";
  payNote.append(payText, payLink);
  gate.insertBefore(payNote, gate.firstChild);

  function refreshLabels() {
    const kk = isKk();
    payLink.href = getWaHref(kk);
    payLink.textContent = kk ? "Толық нұсқаны сатып алу (WhatsApp)" : "Приобрести полный доступ (WhatsApp)";
    openCodeBtn.textContent = kk ? "Менде код бар" : "У меня уже есть код";
    if (hasPaidCode()) {
      badge.classList.add("hide");
      payNote.classList.add("hide");
      return;
    }
    badge.classList.remove("hide");
    badgeText.textContent = kk
      ? "Тегін режим: 3 негізгі пән, әрқайсысында 3 сұрақтан"
      : "Бесплатный режим: 3 обязательных предмета по 3 вопроса";
  }

  function showPaywall(reason) {
    const kk = isKk();
    if (reason === "code") {
      payText.textContent = kk
        ? "Толық қолжетімділікті ашу үшін ҰБТ кодын енгізіңіз (код жоқ болса, WhatsApp-қа жазыңыз):"
        : "Введите код ЕНТ для полного доступа (если кода ещё нет, напишите в WhatsApp):";
    } else if (reason === "profile") {
      payText.textContent = kk
        ? "Бейіндік пәндер тек толық нұсқада ашылады. Толық қолжетімділікті сатып алғыңыз келе ме? WhatsApp-қа жазып, ҰБТ кодын енгізіңіз:"
        : "Профильные предметы доступны только в полной версии. Хотите приобрести полный доступ? Напишите в WhatsApp и введите код ЕНТ:";
    } else {
      payText.textContent = kk
        ? "3 тегін сұрақ аяқталды. Толық нұсқаны (20 / 10 / 40 сұрақ және барлық пәндер) сатып алғыңыз келе ме?"
        : "3 бесплатных вопроса пройдены. Хотите приобрести полный доступ (20 / 10 / 40 вопросов и все предметы)?";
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

  startBtn.addEventListener("click", function (ev) {
    if (hasPaidCode()) return;
    const key = subjSel.value || "history";
    if (FREE_SUBJECTS.indexOf(key) === -1) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      showPaywall("profile");
      return;
    }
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
            ? "Осы пәннің 3 тегін сұрағы аяқталды. Толық қолжетімділікті сатып алғыңыз келе ме?"
            : "3 бесплатных вопроса по этому предмету пройдены. Хотите приобрести полный доступ?";
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "primary";
          btn.textContent = kk ? "Толық қолжетімділікті ашу" : "Приобрести полный доступ";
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
