(function () {
  if (typeof window.BANK === "undefined") return;

  const SEEN_KEY = "ent_seen_v2";
  const LIMITS = {
    history: 20,
    math: 10,
    reading: 10
  };

  function getLimit(key) {
    return LIMITS[key] || 40;
  }

  function readSeen() {
    try {
      const raw = JSON.parse(localStorage.getItem(SEEN_KEY) || "{}");
      return raw && typeof raw === "object" ? raw : {};
    } catch {
      return {};
    }
  }

  function writeSeen(map) {
    try {
      localStorage.setItem(SEEN_KEY, JSON.stringify(map));
    } catch {}
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function shuffleOptions(item) {
    const order = shuffle([0, 1, 2, 3]);
    return {
      a: order.indexOf(item.a),
      ru: {
        q: item.ru.q,
        o: order.map((idx) => item.ru.o[idx]),
        e: item.ru.e
      },
      kk: {
        q: item.kk.q,
        o: order.map((idx) => item.kk.o[idx]),
        e: item.kk.e
      }
    };
  }

  const FULL = {};
  Object.keys(window.BANK).forEach((key) => {
    const list = window.BANK[key] && Array.isArray(window.BANK[key].items) ? window.BANK[key].items : [];
    FULL[key] = list.slice();
  });

  function dealVariant(key) {
    const pool = FULL[key] || [];
    if (!pool.length || !window.BANK[key]) return;
    const need = Math.min(getLimit(key), pool.length);
    const seenMap = readSeen();
    let used = Array.isArray(seenMap[key]) ? seenMap[key].filter((n) => n >= 0 && n < pool.length) : [];
    const usedSet = new Set(used);

    const fresh = [];
    for (let i = 0; i < pool.length; i++) {
      if (!usedSet.has(i)) fresh.push(i);
    }

    let chosenIdx;
    if (fresh.length >= need) {
      chosenIdx = shuffle(fresh).slice(0, need);
      seenMap[key] = used.concat(chosenIdx);
    } else {
      const restNeed = need - fresh.length;
      const recycled = shuffle(used).slice(0, restNeed);
      chosenIdx = shuffle(fresh.concat(recycled));
      seenMap[key] = recycled.slice();
    }

    writeSeen(seenMap);
    window.BANK[key].items = chosenIdx.map((i) => shuffleOptions(pool[i]));
  }

  Object.keys(FULL).forEach(dealVariant);

  const startBtn = document.getElementById("startBtn");
  const subjSel = document.getElementById("subj");
  if (startBtn && subjSel) {
    startBtn.addEventListener("click", function () {
      dealVariant(subjSel.value || "history");
    }, true);
  }

  if (typeof window.renderUI === "function") {
    window.renderUI();
  }
})();
