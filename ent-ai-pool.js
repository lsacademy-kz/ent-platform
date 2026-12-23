(function () {
  const CODE_KEY = "ls_ent_only_code_v1";
  const WORKER_URL = "https://" + "ent-worker" + "." + "aakauntov85" + "." + "workers.dev";
  const SKIP = { math: true, profmath: true };

  const subjSel = document.getElementById("subj");
  const startBtn = document.getElementById("startBtn");
  if (!subjSel || !window.BANK) return;

  function getCode() {
    try {
      return (localStorage.getItem(CODE_KEY) || "").trim();
    } catch {
      return "";
    }
  }

  function mergeIntoBank(key, extra) {
    if (!window.BANK[key] || !Array.isArray(extra) || !extra.length) return 0;
    const cur = Array.isArray(window.BANK[key].items) ? window.BANK[key].items : [];
    const seen = new Set(cur.map((x) => (x && x.ru && x.ru.q ? String(x.ru.q).trim() : "")));
    let added = 0;
    for (let i = 0; i < extra.length; i++) {
      const it = extra[i];
      const qText = it && it.ru && it.ru.q ? String(it.ru.q).trim() : "";
      if (qText && !seen.has(qText)) {
        seen.add(qText);
        cur.push(it);
        added += 1;
      }
    }
    window.BANK[key].items = cur;
    if (added > 0 && typeof window.renderUI === "function") {
      window.renderUI();
    }
    return added;
  }

  async function syncSubject(key, wantTopup) {
    const code = getCode();
    if (!code || SKIP[key] || !window.BANK[key]) return;
    const cur = Array.isArray(window.BANK[key].items) ? window.BANK[key].items : [];
    try {
      const res = await fetch(WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "pool",
          code: code,
          subject: key,
          topup: Boolean(wantTopup),
          avoid: cur.slice(-25).map((x) => (x && x.ru ? x.ru.q : ""))
        })
      });
      const data = await res.json();
      window.__ENT_POOL_LAST = { subject: key, status: res.status, error: data && data.error, got: data && data.items ? data.items.length : 0 };
      if (data && data.ok && Array.isArray(data.items) && data.items.length) {
        mergeIntoBank(key, data.items);
      }
    } catch (e) {
      window.__ENT_POOL_LAST = { subject: key, err: String(e) };
    }
  }

  subjSel.addEventListener("change", function () {
    const key = subjSel.value || "";
    const len = window.BANK[key] && Array.isArray(window.BANK[key].items) ? window.BANK[key].items.length : 0;
    syncSubject(key, len < 40);
  });

  if (startBtn) {
    startBtn.addEventListener("click", function () {
      const key = subjSel.value || "";
      const len = window.BANK[key] && Array.isArray(window.BANK[key].items) ? window.BANK[key].items.length : 0;
      syncSubject(key, len < 40);
    });
  }

  if (getCode()) {
    Object.keys(window.BANK).forEach(function (k) {
      if (!SKIP[k]) syncSubject(k, false);
    });
  }
})();
