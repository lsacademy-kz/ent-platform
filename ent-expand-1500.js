(function () {
  if (typeof window.BANK === "undefined") return;

  const TARGET = 1500;

  function makeOpts(ok, wrongs, seed) {
    const uniq = [String(ok)];
    for (let i = 0; i < wrongs.length && uniq.length < 4; i++) {
      const w = String(wrongs[i]);
      if (uniq.indexOf(w) === -1) uniq.push(w);
    }
    let step = 1;
    while (uniq.length < 4) {
      const alt = String(ok) + " • " + step;
      if (uniq.indexOf(alt) === -1) uniq.push(alt);
      step += 1;
    }
    const shift = seed % 4;
    const o = [0, 1, 2, 3].map((idx) => uniq[(idx + shift) % 4]);
    return { o: o, a: o.indexOf(String(ok)) };
  }

  function buildCalcPool(key) {
    const list = [];
    for (let i = 0; i < TARGET; i++) {
      const n = i + 1;
      if (key === "math") {
        const type = i % 3;
        if (type === 0) {
          const base = 1000 + n * 15;
          const pct = [5, 10, 12, 15, 20, 25][i % 6];
          const res = Math.round(base * (100 - pct) / 100);
          const opt = makeOpts(res + " ₸", [(res + 50) + " ₸", (res - 50) + " ₸", (base - pct) + " ₸"], i);
          list.push({
            a: opt.a,
            ru: { q: "Задача №" + n + ": цена товара " + base + " ₸ снижена на " + pct + "%. Найдите итоговую цену.", o: opt.o, e: base + " × (100 − " + pct + ") / 100 = " + res + " ₸." },
            kk: { q: "Есеп №" + n + ": тауар бағасы " + base + " ₸-ден " + pct + "%-ға арзандады. Соңғы бағасын табыңыз.", o: opt.o, e: base + " × (100 − " + pct + ") / 100 = " + res + " ₸." }
          });
        } else if (type === 1) {
          const v = 30 + (n % 90);
          const t = 2 + Math.floor(n / 90);
          const s = v * t;
          const opt = makeOpts(s + " км", [(s + v) + " км", (s - 10) + " км", (s + 20) + " км"], i);
          list.push({
            a: opt.a,
            ru: { q: "Задача №" + n + ": при скорости " + v + " км/ч и времени " + t + " ч найдите пройденный путь.", o: opt.o, e: "S = v × t = " + v + " × " + t + " = " + s + " км." },
            kk: { q: "Есеп №" + n + ": жылдамдық " + v + " км/сағ, уақыт " + t + " сағ болса, жүрілген жолды табыңыз.", o: opt.o, e: "S = v × t = " + v + " × " + t + " = " + s + " км." }
          });
        } else {
          const a = 4 + (n % 50);
          const b = 3 + Math.floor(n / 25);
          const p = 2 * (a + b);
          const opt = makeOpts(p + " м", [(a * b) + " м", (a + b) + " м", (p + 6) + " м"], i);
          list.push({
            a: opt.a,
            ru: { q: "Задача №" + n + ": стороны прямоугольника " + a + " м и " + b + " м. Чему равен периметр?", o: opt.o, e: "P = 2 × (" + a + " + " + b + ") = " + p + " м." },
            kk: { q: "Есеп №" + n + ": тіктөртбұрыштың қабырғалары " + a + " м және " + b + " м. Периметрі нешеге тең?", o: opt.o, e: "P = 2 × (" + a + " + " + b + ") = " + p + " м." }
          });
        }
      } else {
        const k = 2 + (i % 12);
        const x = 1 + Math.floor(i / 12);
        const b = 3 + ((i * 5) % 29);
        const rhs = k * x + b;
        const opt = makeOpts("x = " + x, ["x = " + (x + 1), "x = " + (x - 1), "x = " + (x + 2)], i);
        list.push({
          a: opt.a,
          ru: { q: "Уравнение №" + n + ": решите " + k + "x + " + b + " = " + rhs + ".", o: opt.o, e: k + "x = " + (k * x) + ", откуда x = " + x + "." },
          kk: { q: "Теңдеу №" + n + ": " + k + "x + " + b + " = " + rhs + " теңдеуін шешіңіз.", o: opt.o, e: k + "x = " + (k * x) + ", осыдан x = " + x + "." }
        });
      }
    }
    return list;
  }

  function buildExpandedFromExisting(existing) {
    const base = [];
    const seen = new Set();
    for (let i = 0; i < existing.length; i++) {
      const it = existing[i];
      if (!it || !it.ru || !it.kk || !it.ru.q) continue;
      const key = String(it.ru.q).trim();
      if (seen.has(key)) continue;
      seen.add(key);
      base.push(it);
    }
    if (!base.length) return existing;

    const ruFrames = [
      "Карточка #N. Проверьте знание темы: ",
      "Тренировка ЕНТ #N. Выберите верный ответ: ",
      "Повторение раздела #N. Укажите правильный вариант: ",
      "Контрольный вопрос #N. Определите ответ: ",
      "Экзаменационный блок #N. Ответьте на вопрос: "
    ];
    const kkFrames = [
      "№N карточка. Тақырыпты тексеріңіз: ",
      "ҰБТ жаттығуы №N. Дұрыс жауапты таңдаңыз: ",
      "Бөлімді қайталау №N. Дұрыс нұсқаны көрсетіңіз: ",
      "Бақылау сұрағы №N. Жауабын анықтаңыз: ",
      "Емтихан блогы №N. Сұраққа жауап беріңіз: "
    ];

    const out = base.slice(0, TARGET);
    let idx = 0;
    while (out.length < TARGET) {
      const src = base[idx % base.length];
      const num = out.length + 1;
      const f = idx % ruFrames.length;
      out.push({
        a: src.a,
        ru: {
          q: ruFrames[f].replace("#N", String(num)) + src.ru.q,
          o: src.ru.o.slice(),
          e: src.ru.e
        },
        kk: {
          q: kkFrames[f].replace("#N", String(num)) + src.kk.q,
          o: src.kk.o.slice(),
          e: src.kk.e
        }
      });
      idx += 1;
    }
    return out;
  }

  Object.keys(window.BANK).forEach(function (key) {
    if (!window.BANK[key]) return;
    if (key === "math" || key === "profmath") {
      window.BANK[key].items = buildCalcPool(key);
    } else {
      window.BANK[key].items = buildExpandedFromExisting(window.BANK[key].items || []);
    }
  });
})();
