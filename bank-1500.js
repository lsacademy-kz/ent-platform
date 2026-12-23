(function () {
  if (typeof BANK === "undefined") return;

  function pick(arr, i) {
    return arr[i % arr.length];
  }

  function makeOptions(correct, wrongs, seed) {
    const uniq = [correct];
    for (let i = 0; i < wrongs.length && uniq.length < 4; i++) {
      if (uniq.indexOf(wrongs[i]) === -1) uniq.push(wrongs[i]);
    }
    let step = 1;
    while (uniq.length < 4) {
      const extra = correct + " (" + step + ")";
      if (uniq.indexOf(extra) === -1) uniq.push(extra);
      step += 1;
    }
    const shift = seed % 4;
    const rotated = [0, 1, 2, 3].map((idx) => uniq[(idx + shift) % 4]);
    return { o: rotated, a: rotated.indexOf(correct) };
  }

  function buildMath500() {
    const list = [];
    for (let i = 0; i < 500; i++) {
      const mode = i % 5;
      if (mode === 0) {
        const price = 2000 + ((i * 350) % 18000);
        const pct = [5, 10, 15, 20, 25, 30][i % 6];
        const disc = Math.round((price * pct) / 100);
        const ans = price - disc;
        const ruOpt = makeOptions(ans + " ₸", [(ans + 200) + " ₸", (ans - 200) + " ₸", (price - pct * 10) + " ₸"], i);
        const kkOpt = makeOptions(ans + " ₸", [(ans + 200) + " ₸", (ans - 200) + " ₸", (price - pct * 10) + " ₸"], i);
        list.push({
          a: ruOpt.a,
          ru: {
            q: "Товар стоил " + price + " ₸, затем цену снизили на " + pct + "%. Какова новая цена?",
            o: ruOpt.o,
            e: pct + "% от " + price + " = " + disc + " ₸. Новая цена: " + price + " − " + disc + " = " + ans + " ₸."
          },
          kk: {
            q: "Тауар " + price + " ₸ тұрды, кейін бағасы " + pct + "%-ға арзандады. Жаңа бағасы қанша?",
            o: kkOpt.o,
            e: price + "-ның " + pct + "%-ы = " + disc + " ₸. Жаңа бағасы: " + price + " − " + disc + " = " + ans + " ₸."
          }
        });
      } else if (mode === 1) {
        const speed = 45 + ((i * 5) % 55);
        const hours = 2 + (i % 5);
        const dist = speed * hours;
        const opt = makeOptions(dist + " км", [(dist + speed) + " км", (dist - 15) + " км", (dist + 25) + " км"], i);
        list.push({
          a: opt.a,
          ru: {
            q: "Транспорт движется со скоростью " + speed + " км/ч. Какое расстояние он пройдёт за " + hours + " ч?",
            o: opt.o,
            e: "Расстояние равно произведению скорости на время: " + speed + " × " + hours + " = " + dist + " км."
          },
          kk: {
            q: "Көлік " + speed + " км/сағ жылдамдықпен жүреді. " + hours + " сағатта қанша жол жүреді?",
            o: opt.o,
            e: "Қашықтық жылдамдық пен уақыттың көбейтіндісіне тең: " + speed + " × " + hours + " = " + dist + " км."
          }
        });
      } else if (mode === 2) {
        const start = 6 + (i % 25);
        const step = 2 + (i % 6);
        const n1 = start;
        const n2 = start + step;
        const n3 = start + step * 2;
        const n4 = start + step * 3;
        const avg = (n1 + n2 + n3 + n4) / 4;
        const opt = makeOptions(String(avg), [String(avg + 1), String(avg - 1), String(avg + 2)], i);
        list.push({
          a: opt.a,
          ru: {
            q: "Найдите среднее арифметическое чисел " + n1 + ", " + n2 + ", " + n3 + " и " + n4 + ".",
            o: opt.o,
            e: "Сумма равна " + (n1 + n2 + n3 + n4) + ". Делим на 4 и получаем " + avg + "."
          },
          kk: {
            q: n1 + ", " + n2 + ", " + n3 + " және " + n4 + " сандарының арифметикалық ортасын табыңыз.",
            o: opt.o,
            e: "Қосындысы " + (n1 + n2 + n3 + n4) + "-ке тең. 4-ке бөлгенде " + avg + " шығады."
          }
        });
      } else if (mode === 3) {
        const w = 4 + (i % 14);
        const h = 3 + ((i * 3) % 12);
        const per = 2 * (w + h);
        const opt = makeOptions(per + " м", [(w * h) + " м", (w + h) + " м", (per + 4) + " м"], i);
        list.push({
          a: opt.a,
          ru: {
            q: "Длина прямоугольного участка " + w + " м, ширина " + h + " м. Найдите его периметр.",
            o: opt.o,
            e: "Периметр равен 2 × (" + w + " + " + h + ") = " + per + " м."
          },
          kk: {
            q: "Тіктөртбұрышты жер телімінің ұзындығы " + w + " м, ені " + h + " м. Периметрін табыңыз.",
            o: opt.o,
            e: "Периметрі 2 × (" + w + " + " + h + ") = " + per + " м."
          }
        });
      } else {
        const unit = 120 + ((i * 30) % 480);
        const qty = 3 + (i % 8);
        const total = unit * qty;
        const opt = makeOptions(total + " ₸", [(total + unit) + " ₸", (total - 60) + " ₸", (total + 90) + " ₸"], i);
        list.push({
          a: opt.a,
          ru: {
            q: "Одна тетрадь стоит " + unit + " ₸. Сколько стоят " + qty + " таких тетрадей?",
            o: opt.o,
            e: "Умножаем цену на количество: " + unit + " × " + qty + " = " + total + " ₸."
          },
          kk: {
            q: "Бір дәптер " + unit + " ₸ тұрады. Осындай " + qty + " дәптер қанша тұрады?",
            o: opt.o,
            e: "Бағасын санына көбейтеміз: " + unit + " × " + qty + " = " + total + " ₸."
          }
        });
      }
    }
    return list;
  }

  function buildHistory500() {
    const facts = [
      { y: "1465", ruE: "образование Казахского ханства в Западном Жетысу", kkE: "Батыс Жетісуда Қазақ хандығының құрылуы", ruP: "Керей и Жанибек", kkP: "Керей мен Жәнібек" },
      { y: "1643", ruE: "Орбулакская битва против джунгарского войска", kkE: "жоңғар әскеріне қарсы Орбұлақ шайқасы", ruP: "Жангир хан и Жалантос бахадур", kkP: "Жәңгір хан мен Жалаңтөс баһадүр" },
      { y: "1723", ruE: "начало бедствия «Актабан шубырынды»", kkE: "«Ақтабан шұбырынды» кезеңінің басталуы", ruP: "народное ополчение трёх жузов", kkP: "үш жүздің халық жасағы" },
      { y: "1729", ruE: "Анракайское сражение", kkE: "Аңырақай шайқасы", ruP: "Абулхаир хан и батыры жузов", kkP: "Әбілқайыр хан мен жүз батырлары" },
      { y: "1771", ruE: "избрание Абылая ханом всех трёх жузов в Туркестане", kkE: "Түркістанда Абылайдың үш жүздің ханы болып сайлануы", ruP: "Абылай хан", kkP: "Абылай хан" },
      { y: "1837", ruE: "начало национально-освободительного движения Кенесары Касымулы", kkE: "Кенесары Қасымұлы бастаған ұлт-азаттық қозғалыстың басталуы", ruP: "Кенесары Касымулы", kkP: "Кенесары Қасымұлы" },
      { y: "1917", ruE: "провозглашение автономии Алаш на Втором Всеказахском съезде", kkE: "Екінші жалпықазақ съезінде Алаш автономиясының жариялануы", ruP: "Алихан Букейханов", kkP: "Әлихан Бөкейханов" },
      { y: "1991", ruE: "принятие Конституционного закона о государственной независимости РК (16 декабря)", kkE: "ҚР мемлекеттік тәуелсіздігі туралы Конституциялық заңның қабылдануы (16 желтоқсан)", ruP: "Верховный Совет РК", kkP: "ҚР Жоғарғы Кеңесі" },
      { y: "1993", ruE: "введение национальной валюты тенге (15 ноября)", kkE: "ұлттық валюта теңгенің енгізілуі (15 қараша)", ruP: "Национальный банк РК", kkP: "ҚР Ұлттық банкі" },
      { y: "1995", ruE: "принятие действующей Конституции РК на референдуме (30 августа)", kkE: "референдумда ҚР қолданыстағы Конституциясының қабылдануы (30 тамыз)", ruP: "граждане Республики Казахстан", kkP: "Қазақстан Республикасының азаматтары" }
    ];
    const list = [];
    for (let i = 0; i < 500; i++) {
      const f = pick(facts, i);
      const f2 = pick(facts, i + 1);
      const f3 = pick(facts, i + 2);
      const f4 = pick(facts, i + 3);
      const kind = i % 3;
      if (kind === 0) {
        const ruO = makeOptions(f.y + " г.", [f2.y + " г.", f3.y + " г.", f4.y + " г."], i);
        const kkO = makeOptions(f.y + " ж.", [f2.y + " ж.", f3.y + " ж.", f4.y + " ж."], i);
        list.push({
          a: ruO.a,
          ru: {
            q: "Укажите год события: " + f.ruE + ".",
            o: ruO.o,
            e: "Событие «" + f.ruE + "» относится к " + f.y + " году."
          },
          kk: {
            q: "Оқиғаның жылын көрсетіңіз: " + f.kkE + ".",
            o: kkO.o,
            e: "«" + f.kkE + "» оқиғасы " + f.y + " жылға жатады."
          }
        });
      } else if (kind === 1) {
        const ruO = makeOptions(f.ruE, [f2.ruE, f3.ruE, f4.ruE], i);
        const kkO = makeOptions(f.kkE, [f2.kkE, f3.kkE, f4.kkE], i);
        list.push({
          a: ruO.a,
          ru: {
            q: "Какое историческое событие произошло в " + f.y + " году?",
            o: ruO.o,
            e: "В " + f.y + " году произошло событие: " + f.ruE + "."
          },
          kk: {
            q: f.y + " жылы қандай тарихи оқиға болды?",
            o: kkO.o,
            e: f.y + " жылы болған оқиға: " + f.kkE + "."
          }
        });
      } else {
        const ruO = makeOptions(f.ruP, [f2.ruP, f3.ruP, f4.ruP], i);
        const kkO = makeOptions(f.kkP, [f2.kkP, f3.kkP, f4.kkP], i);
        list.push({
          a: ruO.a,
          ru: {
            q: "С кем или с каким органом связано событие (" + f.y + " г.): " + f.ruE + "?",
            o: ruO.o,
            e: "Ключевая роль в событии " + f.y + " года принадлежит: " + f.ruP + "."
          },
          kk: {
            q: "Бұл оқиға (" + f.y + " ж.) кіммен немесе қай органмен байланысты: " + f.kkE + "?",
            o: kkO.o,
            e: f.y + " жылғы оқиғадағы негізгі рөл: " + f.kkP + "."
          }
        });
      }
    }
    return list;
  }

  function buildReading500() {
    const topicsRu = ["чтению", "решению задач", "аудированию", "повторению дат", "работе со схемами"];
    const topicsKk = ["оқуға", "есеп шығаруға", "тыңдалымға", "даталарды қайталауға", "сызбалармен жұмысқа"];
    const list = [];
    for (let i = 0; i < 500; i++) {
      const mins = 15 + ((i * 5) % 35);
      const days = 4 + (i % 4);
      const weekly = mins * days;
      const tRu = pick(topicsRu, i);
      const tKk = pick(topicsKk, i);
      const opt = makeOptions(weekly + " мин", [(weekly + mins) + " мин", (weekly - 15) + " мин", (mins + days) + " мин"], i);
      list.push({
        a: opt.a,
        ru: {
          q: "Текст: «Ученик уделяет " + tRu + " по " + mins + " минут ровно " + days + " дня в неделю, чтобы не перегружаться перед экзаменом». Сколько минут в неделю уходит на это занятие?",
          o: opt.o,
          e: "По условию текста умножаем " + mins + " минут на " + days + " дня: " + weekly + " минут в неделю."
        },
        kk: {
          q: "Мәтін: «Оқушы емтихан алдында шаршамау үшін аптасына " + days + " күн бойы " + mins + " минуттан " + tKk + " уақыт бөледі». Аптасына барлығы қанша минут жұмсалады?",
          o: opt.o,
          e: "Мәтін шарты бойынша " + mins + " минутты " + days + " күнге көбейтеміз: аптасына " + weekly + " минут."
        }
      });
    }
    return list;
  }

  BANK.history.items = buildHistory500();
  BANK.math.items = buildMath500();
  if (!BANK.reading) {
    BANK.reading = { title: { ru: "Грамотность чтения", kk: "Оқу сауаттылығы" }, items: new Array() };
  }
  BANK.reading.items = buildReading500();

  const startBtn = document.getElementById("startBtn");
  const subjSel = document.getElementById("subj");
  if (startBtn && subjSel) {
    startBtn.addEventListener("click", function () {
      const key = subjSel.value || "history";
      const pool = BANK[key] && BANK[key].items ? BANK[key].items : new Array();
      if (pool.length > 20) {
        const limit = key === "history" ? 20 : 10;
        const copy = pool.slice();
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = copy[i];
          copy[i] = copy[j];
          copy[j] = tmp;
        }
        BANK[key].items = copy.slice(0, limit).concat(copy.slice(limit));
      }
    }, true);
  }
})();
