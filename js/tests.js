/**
 * StudentCompass — Online Block Tests & Daily Practice Engine (Yil bo'yi trafik moduli)
 * Features:
 * - Daily 5-Question Sprint with streak tracking (localStorage)
 * - Subject-cluster DTM Mock Exam Simulator (Matematika+Fizika, Biologiya+Kimyo, Tarix+Huquq, Matematika+Chet tili, Ona tili+Chet tili)
 * - Instant DTM weighted scoring (3.1 / 2.1 / 1.1 -> 189.0 scale), answer explanations, and 1-click transition to prognosis.html
 */

(function () {
  const QUESTION_BANK = {
    math: [
      { q: "Agar 3x - 7 = 14 bo'lsa, 2x + 5 ning qiymatini toping.", opts: ["19", "17", "21", "15"], ans: 0, exp: "3x = 21 => x = 7. Demak, 2(7) + 5 = 19." },
      { q: "Teng yonli uchburchakning uchidagi burchagi 40° ga teng. Asosidagi burchaklardan birini toping.", opts: ["70°", "60°", "80°", "50°"], ans: 0, exp: "(180° - 40°) / 2 = 70°." },
      { q: "log₂(32) + log₃(27) ifodaning qiymatini hisoblang.", opts: ["8", "7", "9", "6"], ans: 0, exp: "log₂(2⁵) = 5, log₃(3³) = 3. Jami: 5 + 3 = 8." },
      { q: "Arifmetik progressiyada a₁ = 4, d = 3 bo'lsa, a₁₀ ni toping.", opts: ["31", "34", "28", "30"], ans: 0, exp: "a₁₀ = a₁ + 9d = 4 + 9×3 = 31." },
      { q: "Kvadratning diagonali 6√2 sm bo'lsa, uning yuzini toping.", opts: ["36 sm²", "18 sm²", "24 sm²", "72 sm²"], ans: 0, exp: "Tomoni a = 6 sm, yuzi S = a² = 36 sm²." },
      { q: "f(x) = x³ - 4x funksiyaning x = 2 nuqtadagi hosilasini toping.", opts: ["8", "12", "4", "6"], ans: 0, exp: "f'(x) = 3x² - 4. f'(2) = 3(4) - 4 = 8." },
      { q: "sin²(30°) + cos²(30°) + tg(45°) qiymatini toping.", opts: ["2", "1", "1.5", "2.5"], ans: 0, exp: "Asosiy trigonometrik ayniyatga ko'ra sin²α + cos²α = 1, tg(45°) = 1. Jami: 2." },
      { q: "Ikki sonning yig'indisi 45, ayirmasi 11 ga teng. Kichik sonni toping.", opts: ["17", "28", "16", "19"], ans: 0, exp: "a+b=45, a-b=11 => 2b=34 => b=17." },
      { q: "Radiusi 5 sm bo'lgan doiraning uzunligini toping (π ≈ 3.14).", opts: ["31.4 sm", "15.7 sm", "78.5 sm", "25.12 sm"], ans: 0, exp: "C = 2πR = 2 × 3.14 × 5 = 31.4 sm." },
      { q: "x² - 5x + 6 = 0 tenglama ildizlari ko'paytmasini toping.", opts: ["6", "5", "-6", "1"], ans: 0, exp: "Viyet teoremasiga ko'ra x₁ · x₂ = q = 6." }
    ],
    physics: [
      { q: "Jism 20 m/s tezlik bilan yuqoriga otildi. Necha sekunddan keyin eng yuqori nuqtaga chiqadi? (g = 10 m/s²)", opts: ["2 s", "4 s", "1 s", "2.5 s"], ans: 0, exp: "t = v₀ / g = 20 / 10 = 2 sekund." },
      { q: "Massasi 4 kg bo'lgan jismga 12 N kuch ta'sir qilmoqda. Jismning tezlanishini toping.", opts: ["3 m/s²", "48 m/s²", "0.33 m/s²", "8 m/s²"], ans: 0, exp: "Nyutonning 2-qonuni: a = F / m = 12 / 4 = 3 m/s²." },
      { q: "Kuchlanishi 220 V va qarshiligi 44 Om bo'lgan zanjirdagi tok kuchini toping.", opts: ["5 A", "10 A", "4 A", "2.5 A"], ans: 0, exp: "Om qonuni: I = U / R = 220 / 44 = 5 A." },
      { q: "Yorug'likning vakuumdagi tarqalish tezligi taxminan nechaga teng?", opts: ["300 000 km/s", "150 000 km/s", "340 m/s", "30 000 km/s"], ans: 0, exp: "c ≈ 3 × 10⁸ m/s = 300 000 km/s." },
      { q: "1 kVt·soat energiya necha Joulga teng?", opts: ["3.6 MJ", "1000 J", "360 kJ", "36 MJ"], ans: 0, exp: "1000 Vt × 3600 s = 3 600 000 J = 3.6 MJ." },
      { q: "Izotermik jarayonda ideal gazning qaysi parametri o'zgarmas qoladi?", opts: ["Temperatura (T)", "Bosim (P)", "Hajm (V)", "Zichlik (ρ)"], ans: 0, exp: "Izotermik jarayon — T = const sharoitida kechadi." }
    ],
    bio: [
      { q: "Inson yuragi nechta kameradan iborat?", opts: ["4 ta (2 bo'lmacha, 2 qorincha)", "3 ta", "2 ta", "5 ta"], ans: 0, exp: "Sutemizuvchilar va odam yuragi 4 kamerali: o'ng/chap bo'lmacha va o'ng/chap qorincha." },
      { q: "O'simlik hujayrasida fotosintez jarayoni qaysi organoidda sodir bo'ladi?", opts: ["Xloroplastda", "Mitoxondriyada", "Ribosomada", "Golji majmuasida"], ans: 0, exp: "Xloroplastlar xlorofill pigmenti yordamida fotosintezni amalga oshiradi." },
      { q: "DNK molekulasida Adenin (A) nukleotidiga komplementar asos qaysi?", opts: ["Timin (T)", "Sitozin (S)", "Guanin (G)", "Uratsil (U)"], ans: 0, exp: "Chargaff qoidasiga ko'ra A=T, G=S." },
      { q: "Qonning qaysi shaklli elementlari kislorod tashish vazifasini bajaradi?", opts: ["Eritrotsitlar", "Leykotsitlar", "Trombotsitlar", "Limfotsitlar"], ans: 0, exp: "Eritrotsitlar tarkibidagi gemoglobin oqsili kislorodni tashiydi." },
      { q: "Odam tanasidagi eng katta bez qaysi?", opts: ["Jigar", "Oshqozon osti bezi", "Qalqonsimon bez", "Buyrak usti bezi"], ans: 0, exp: "Jigar inson organizmidagi eng yirik hazm bezi hisoblanadi." },
      { q: "Mitoz bo'linish natijasida bitta ona hujayradan nechta qiz hujayra hosil bo'ladi?", opts: ["2 ta diploid", "4 ta gaploid", "2 ta gaploid", "4 ta diploid"], ans: 0, exp: "Mitozda xromosomalar soni saqlangan 2 ta diploid hujayra hosil bo'ladi." }
    ],
    chem: [
      { q: "Suv (H₂O) molekulasining molyar massasi nechaga teng?", opts: ["18 g/mol", "16 g/mol", "20 g/mol", "10 g/mol"], ans: 0, exp: "Ar(H)=1, Ar(O)=16. M(H₂O) = 2×1 + 16 = 18 g/mol." },
      { q: "Mendeleyev davriy jadvalida 6-tartib raqamli element qaysi?", opts: ["Uglerod (C)", "Azot (N)", "Kislorod (O)", "Bor (B)"], ans: 0, exp: "Uglerodning tartib raqami Z = 6." },
      { q: "Qaysi modda ishqoriy metallar guruhiga kiradi?", opts: ["Natriy (Na)", "Kalsiy (Ca)", "Alyuminiy (Al)", "Temir (Fe)"], ans: 0, exp: "IA guruh elementlari (Li, Na, K, Rb, Cs) ishqoriy metallardir." },
      { q: "Oddiy sharoitda (n.sh.) 1 mol har qanday gaz qancha hajm egallaydi?", opts: ["22.4 litr", "11.2 litr", "44.8 litr", "24.0 litr"], ans: 0, exp: "Avogadro qonuniga ko'ra Vm = 22.4 l/mol." },
      { q: "pH ko'rsatkichi 7 dan kichik bo'lgan muhit qanday muhit hisoblanadi?", opts: ["Kislotali muhit", "Ishqoriy muhit", "Neytral muhit", "Tuzli muhit"], ans: 0, exp: "pH < 7 — kislotali, pH = 7 — neytral, pH > 7 — ishqoriy." },
      { q: "Metan (CH₄) molekulasida uglerod atomi qanday gibridlanish holatida bo'ladi?", opts: ["sp³", "sp²", "sp", "gibridlanmagan"], ans: 0, exp: "Alkanlarda uglerod atomi 4 ta sigma-bog' hosil qilib sp³ gibridlanadi." }
    ],
    history: [
      { q: "Amir Temur davlati (Movarounnahr)ga nechanchi yilda asos solingan?", opts: ["1370-yil", "1365-yil", "1405-yil", "1395-yil"], ans: 0, exp: "1370-yil aprel oyida Balxda Amir Temur Movarounnahr amiri deb e'lon qilindi." },
      { q: "O'zbekiston Respublikasining Davlat mustaqilligi qachon e'lon qilingan?", opts: ["1991-yil 31-avgust", "1991-yil 1-sentabr", "1992-yil 8-dekabr", "1991-yil 29-dekabr"], ans: 0, exp: "1991-yil 31-avgustda Oliy Kengash sessiyasida mustaqillik e'lon qilindi (1-sentabr — Mustaqillik kuni)." },
      { q: "Buyuk Ipak yo'lining shakllanishiga asosiy turtki bergan Xitoy elchisi kim edi?", opts: ["Chjan Syan", "Ban Chao", "Syuan Szan", "Konfutsiy"], ans: 0, exp: "Miloddan avvalgi II asrda Chjan Syan g'arbga sayohat qilib Ipak yo'lini ochdi." },
      { q: "Mirzo Ulug'bekning mashhur astronomik asari qanday nomlanadi?", opts: ["Ziji jadidi Ko'ragoniy", "Al-qonun fit-tib", "Boburnoma", "Xamsa"], ans: 0, exp: "Mirzo Ulug'bek Samarqand rasadxonasida «Ziji jadidi Ko'ragoniy» yulduzlar jadvalini tuzdi." },
      { q: "O'zbekiston BMT (Birlashgan Millatlar Tashkiloti)ga qachon a'zo bo'lgan?", opts: ["1992-yil 2-mart", "1991-yil 18-noyabr", "1993-yil 1-iyul", "1992-yil 10-dekabr"], ans: 0, exp: "1992-yil 2-martda O'zbekiston BMTning to'la huquqli a'zosiga aylandi." },
      { q: "Jadidchilik harakatining Turkistondagi asosiy g'oyaviy rahnamolaridan biri kim?", opts: ["Mahmudxo'ja Behbudiy", "Alisher Navoiy", "Jaloliddin Manguberdi", "Ahmad Farg'oniy"], ans: 0, exp: "Mahmudxo'ja Behbudiy Turkiston jadidchiligining otasi sifatida tanilgan." }
    ],
    law: [
      { q: "O'zbekiston Respublikasining yangi tahrirdagi Konstitutsiyasi qachon referendumda qabul qilindi?", opts: ["2023-yil 30-aprel", "1992-yil 8-dekabr", "2022-yil 1-may", "2024-yil 1-yanvar"], ans: 0, exp: "2023-yil 30-aprelda o'tkazilgan umumxalq referendumida yangi tahrirdagi Konstitutsiya qabul qilindi." },
      { q: "O'zbekiston Respublikasida oliy qonun chiqaruvchi hokimiyat organi qaysi?", opts: ["Oliy Majlis", "Vazirlar Mahkamasi", "Oliy Sud", "Senat qo'mitasi"], ans: 0, exp: "Konstitutsiyaga ko'ra Oliy Majlis oliy davlat vakillik va qonun chiqaruvchi organdir." },
      { q: "Mehnat kodeksiga ko'ra normal ish vaqti haftasiga necha soatdan oshmasligi kerak?", opts: ["40 soatdan", "48 soatdan", "36 soatdan", "45 soatdan"], ans: 0, exp: "O'zbekiston Mehnat kodeksiga binoan haftalik normal ish vaqti 40 soat." },
      { q: "Fuqarolik huquqida to'liq muomala layoqati necha yoshdan boshlab yuzaga keladi?", opts: ["18 yoshdan", "16 yoshdan", "14 yoshdan", "21 yoshdan"], ans: 0, exp: "Voyaga yetish yoshi — 18 yosh to'liq muomala layoqatini beradi." },
      { q: "O'zbekiston Respublikasi Prezidentining vakolat muddati yangi Konstitutsiya bo'yicha necha yil?", opts: ["7 yil", "5 yil", "4 yil", "6 yil"], ans: 0, exp: "Yangi tahrirdagi Konstitutsiyaga ko'ra Prezident 7 yil muddatga saylanadi." },
      { q: "Jinoyat kodeksiga ko'ra umumiy jinoiy javobgarlik yoshi necha yoshdan boshlanadi?", opts: ["16 yoshdan", "18 yoshdan", "12 yoshdan", "20 yoshdan"], ans: 0, exp: "Umumiy jinoiy javobgarlik 16 yoshdan (ayrim og'ir jinoyatlar uchun 14 yoshdan) boshlanadi." }
    ],
    english: [
      { q: "Choose the correct form: If I ___ enough money, I would study abroad.", opts: ["had", "have", "will have", "am having"], ans: 0, exp: "2nd Conditional (Unreal present): If + Past Simple (had), would + V1." },
      { q: "She has been living in Tashkent ___ 2021.", opts: ["since", "for", "from", "during"], ans: 0, exp: "'since' aniq boshlanish nuqtasi (2021) bilan ishlatiladi." },
      { q: "Synonym of the word 'essential' is:", opts: ["vital", "optional", "minor", "useless"], ans: 0, exp: "'essential' va 'vital' — muhim, zarur degan ma'noni anglatadi." },
      { q: "The report ___ by the committee yesterday.", opts: ["was approved", "approved", "is approved", "has approved"], ans: 0, exp: "Past Simple Passive: was/were + V3 ('yesterday' ko'rsatkichi bilan)." },
      { q: "Neither Ali nor his friends ___ ready for the test yet.", opts: ["are", "is", "was", "has been"], ans: 0, exp: "'Neither... nor...' konstrukciyasida fe'l yaqinroq turgan ega ('his friends' — ko'plik) bilan moslashadi." },
      { q: "I look forward to ___ from you soon.", opts: ["hearing", "hear", "heard", "to hear"], ans: 0, exp: "'look forward to' iborasidan keyin gerund (V-ing) keladi." }
    ],
    uzbek: [
      { q: "Qaysi qatorda imlo qoidasiga muvofiq to'g'ri yozilgan so'z berilgan?", opts: ["taassurot", "tasurot", "taasurot", "tassurot"], ans: 0, exp: "Arab tilidan o'zlashgan 'taassurot' so'zida ikki 'a' va ikki 's' yoziladi." },
      { q: "'Xamsa' dostonlari muallifi Alisher Navoiyning birinchi dostoni qaysi?", opts: ["Hayrat ul-abror", "Farhod va Shirin", "Layli va Majnun", "Saddi Iskandariy"], ans: 0, exp: "«Hayrat ul-abror» — 1483-yilda yozilgan «Xamsa»ning birinchi dostoni." },
      { q: "Gapdagi eng muhim bo'laklar qaysilar?", opts: ["Ega va kesim", "Aniqlovchi va to'ldiruvchi", "Hol va kesim", "Undalma va kirish so'z"], ans: 0, exp: "Ega va kesim gapning bosh bo'laklari hisoblanadi." },
      { q: "O'zbek adabiy tilida nechta unli tovush mavjud?", opts: ["6 ta", "5 ta", "8 ta", "24 ta"], ans: 0, exp: "O'zbek tilida 6 ta unli (a, o, u, o', i, e) va 24 ta undosh tovush bor." },
      { q: "'Ko'ngli bo'sh' iborasi qanday ma'noni anglatadi?", opts: ["Rahmdil, ta'sirchan", "Qo'rqoq", "Xasis", "Jahldor"], ans: 0, exp: "Frazeologik ibora: rahmdil, tez ta'sirlanadigan inson." },
      { q: "Qaysi so'z turkumi harakat va holatni bildiradi?", opts: ["Fe'l", "Sifat", "Ravish", "Son"], ans: 0, exp: "Fe'l shaxs yoki narsaning harakati va holatini ifodalaydi." }
    ]
  };

  const CLUSTER_DEFS = {
    math_physics: { title: "Matematika + Fizika (IT, Muhandislik)", sub1: "math", sub1Name: "Matematika", sub2: "physics", sub2Name: "Fizika" },
    bio_chem: { title: "Biologiya + Kimyo (Tibbiyot, Farmatsiya)", sub1: "bio", sub1Name: "Biologiya", sub2: "chem", sub2Name: "Kimyo" },
    math_foreign: { title: "Matematika + Ingliz tili (Iqtisodiyot, Moliya)", sub1: "math", sub1Name: "Matematika", sub2: "english", sub2Name: "Ingliz tili" },
    history_law: { title: "Tarix + Huquqshunoslik (Yurisprudensiya)", sub1: "history", sub1Name: "Tarix", sub2: "law", sub2Name: "Huquqshunoslik" },
    lang_foreign: { title: "Ona tili + Ingliz tili (Filologiya, Tarjima)", sub1: "uzbek", sub1Name: "Ona tili va adabiyot", sub2: "english", sub2Name: "Ingliz tili" }
  };

  // Shuffle helper (non-mutating copy)
  function shuffleWithCorrectIndex(item) {
    const tagged = item.opts.map((text, idx) => ({ text, isCorrect: idx === item.ans }));
    for (let i = tagged.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
    }
    return {
      q: item.q,
      opts: tagged.map(t => t.text),
      ans: tagged.findIndex(t => t.isCorrect),
      exp: item.exp
    };
  }

  // ==================== 1. DAILY SPRINT ENGINE ====================
  let dailyQuestions = [];
  let dailyAnswers = {};
  let dailySubmitted = false;

  function initDailyChallenge() {
    const todayKey = new Date().toISOString().slice(0, 10);
    const streak = parseInt(localStorage.getItem('sc_daily_streak') || '0', 10);
    const totalSolved = parseInt(localStorage.getItem('sc_daily_total') || '0', 10);

    const streakEl = document.getElementById('dailyStreakDisplay');
    const solvedEl = document.getElementById('dailySolvedDisplay');
    if (streakEl) streakEl.innerText = `${streak} kun`;
    if (solvedEl) solvedEl.innerText = `${totalSolved} ta`;

    const pool = [
      ...QUESTION_BANK.math.slice(0, 2).map(q => ({ ...shuffleWithCorrectIndex(q), subject: "Matematika" })),
      ...QUESTION_BANK.english.slice(0, 1).map(q => ({ ...shuffleWithCorrectIndex(q), subject: "Ingliz tili" })),
      ...QUESTION_BANK.history.slice(0, 1).map(q => ({ ...shuffleWithCorrectIndex(q), subject: "Tarix" })),
      ...QUESTION_BANK.uzbek.slice(0, 1).map(q => ({ ...shuffleWithCorrectIndex(q), subject: "Ona tili" }))
    ];
    dailyQuestions = pool;
    dailyAnswers = {};
    dailySubmitted = false;
    renderDailyQuestions();
  }

  function renderDailyQuestions() {
    const container = document.getElementById('dailyQuestionsContainer');
    if (!container) return;
    container.innerHTML = '';

    dailyQuestions.forEach((item, qIdx) => {
      const card = document.createElement('div');
      card.className = "p-4 rounded-2xl bg-brand-card/70 border border-white/10 space-y-3";
      card.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-mono font-bold text-brand-cyan px-2.5 py-0.5 rounded-full bg-brand-cyan/15 border border-brand-cyan/30">${item.subject}</span>
          <span class="text-xs font-mono text-gray-400">${qIdx + 1} / ${dailyQuestions.length}</span>
        </div>
        <h4 class="font-semibold text-white text-sm leading-relaxed">${item.q}</h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${item.opts.map((opt, oIdx) => {
            const isSelected = dailyAnswers[qIdx] === oIdx;
            let btnStyle = isSelected
              ? 'bg-brand-indigo/25 border-brand-indigo text-white font-semibold'
              : 'bg-brand-slate/70 border-white/10 text-gray-300 hover:border-white/25';

            if (dailySubmitted) {
              if (oIdx === item.ans) {
                btnStyle = 'bg-brand-emerald/20 border-brand-emerald text-brand-emerald font-bold';
              } else if (isSelected && oIdx !== item.ans) {
                btnStyle = 'bg-brand-rose/20 border-brand-rose text-brand-rose';
              }
            }

            return `
              <button type="button" ${dailySubmitted ? 'disabled' : ''} onclick="selectDailyAnswer(${qIdx}, ${oIdx})" class="text-left px-3.5 py-2.5 rounded-xl border text-xs transition-all cursor-pointer ${btnStyle}">
                <span class="font-mono font-bold mr-1.5">${String.fromCharCode(65 + oIdx)})</span> ${opt}
              </button>
            `;
          }).join('')}
        </div>
        ${dailySubmitted ? `
          <div class="p-3 rounded-xl bg-black/30 border border-white/5 text-xs text-gray-300">
            <strong class="text-brand-emerald">Izoh:</strong> ${item.exp}
          </div>
        ` : ''}
      `;
      container.appendChild(card);
    });
  }

  window.selectDailyAnswer = function (qIdx, oIdx) {
    if (dailySubmitted) return;
    dailyAnswers[qIdx] = oIdx;
    renderDailyQuestions();
  };

  window.submitDailyChallenge = function () {
    if (Object.keys(dailyAnswers).length < dailyQuestions.length) {
      if (window.showToast) window.showToast("Barcha savollarga javob bering", "Kunlik mashqdagi 5 ta savolni to'liq belgilang.", true);
      return;
    }
    dailySubmitted = true;
    let correct = 0;
    dailyQuestions.forEach((q, idx) => {
      if (dailyAnswers[idx] === q.ans) correct++;
    });

    const todayKey = new Date().toISOString().slice(0, 10);
    const lastDay = localStorage.getItem('sc_daily_last_date');
    let streak = parseInt(localStorage.getItem('sc_daily_streak') || '0', 10);
    if (lastDay !== todayKey) {
      streak += 1;
      localStorage.setItem('sc_daily_streak', String(streak));
      localStorage.setItem('sc_daily_last_date', todayKey);
    }
    const totalSolved = parseInt(localStorage.getItem('sc_daily_total') || '0', 10) + dailyQuestions.length;
    localStorage.setItem('sc_daily_total', String(totalSolved));

    const streakEl = document.getElementById('dailyStreakDisplay');
    const solvedEl = document.getElementById('dailySolvedDisplay');
    if (streakEl) streakEl.innerText = `${streak} kun`;
    if (solvedEl) solvedEl.innerText = `${totalSolved} ta`;

    renderDailyQuestions();

    const resultBanner = document.getElementById('dailyResultBanner');
    if (resultBanner) {
      resultBanner.classList.remove('hidden');
      resultBanner.innerHTML = `
        <div class="flex items-center justify-between flex-wrap gap-3">
          <div>
            <div class="text-sm font-bold text-white">Kunlik mashq yakunlandi: <span class="text-brand-emerald">${correct} / ${dailyQuestions.length}</span> to'g'ri!</div>
            <div class="text-xs text-gray-300 mt-0.5">Ertaga yana kirib kunlik seriyangizni (Streak: ${streak} kun) davom ettiring!</div>
          </div>
          <button type="button" onclick="resetDailyChallenge()" class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white cursor-pointer">
            Yana mashq qilish
          </button>
        </div>
      `;
    }
  };

  window.resetDailyChallenge = function () {
    const resultBanner = document.getElementById('dailyResultBanner');
    if (resultBanner) resultBanner.classList.add('hidden');
    initDailyChallenge();
  };

  // ==================== 2. FULL BLOCK TEST SIMULATOR ====================
  let activeTestCluster = 'math_physics';
  let testItems = []; // { section, weight, subjectLabel, q, opts, ans, exp }
  let userAnswers = {};
  let testTimerInterval = null;
  let remainingSeconds = 1200; // 20 min sprint block test
  let testFinished = false;
  let lastComputedDtmScore = 0;

  window.startBlockTest = function () {
    const sel = document.getElementById('testClusterSelect');
    activeTestCluster = sel ? sel.value : 'math_physics';
    const def = CLUSTER_DEFS[activeTestCluster] || CLUSTER_DEFS.math_physics;

    testItems = [];
    userAnswers = {};
    testFinished = false;

    // 1st Main Subject (5 questions scaled to 93.0 ball -> each worth 18.6 in simulator, showing exact DTM formula)
    const s1Bank = (QUESTION_BANK[def.sub1] || QUESTION_BANK.math).slice(0, 6);
    s1Bank.forEach(item => {
      testItems.push({ ...shuffleWithCorrectIndex(item), section: 'sub1', subjectLabel: `1-Blok: ${def.sub1Name} (3.1 ball)` });
    });

    // 2nd Main Subject (6 questions scaled to 63.0 ball)
    const s2Bank = (QUESTION_BANK[def.sub2] || QUESTION_BANK.physics).slice(0, 6);
    s2Bank.forEach(item => {
      testItems.push({ ...shuffleWithCorrectIndex(item), section: 'sub2', subjectLabel: `2-Blok: ${def.sub2Name} (2.1 ball)` });
    });

    // Compulsory Subjects (6 questions: Ona tili + Math + History scaled to 33.0 ball)
    const compBank = [
      ...QUESTION_BANK.uzbek.slice(0, 2).map(q => ({ ...shuffleWithCorrectIndex(q), subjectLabel: "Majburiy: Ona tili (1.1 ball)" })),
      ...QUESTION_BANK.math.slice(6, 8).map(q => ({ ...shuffleWithCorrectIndex(q), subjectLabel: "Majburiy: Matematika (1.1 ball)" })),
      ...QUESTION_BANK.history.slice(0, 2).map(q => ({ ...shuffleWithCorrectIndex(q), subjectLabel: "Majburiy: O'zbekiston tarixi (1.1 ball)" }))
    ];
    compBank.forEach(item => testItems.push({ ...item, section: 'comp' }));

    document.getElementById('testSetupPanel')?.classList.add('hidden');
    document.getElementById('testResultPanel')?.classList.add('hidden');
    document.getElementById('testActivePanel')?.classList.remove('hidden');

    document.getElementById('activeTestTitle').innerText = def.title;
    renderBlockTestQuestions();

    remainingSeconds = 1200;
    updateTimerUI();
    if (testTimerInterval) clearInterval(testTimerInterval);
    testTimerInterval = setInterval(() => {
      remainingSeconds--;
      updateTimerUI();
      if (remainingSeconds <= 0) {
        clearInterval(testTimerInterval);
        finishBlockTest();
      }
    }, 1000);
  };

  function updateTimerUI() {
    const el = document.getElementById('testTimerDisplay');
    if (!el) return;
    const m = Math.floor(remainingSeconds / 60);
    const s = remainingSeconds % 60;
    el.innerText = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderBlockTestQuestions() {
    const container = document.getElementById('blockTestQuestionsList');
    if (!container) return;
    container.innerHTML = '';

    testItems.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = "p-4 sm:p-5 rounded-2xl bg-brand-card/75 border border-white/10 space-y-3";
      card.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-brand-indigo/15 text-brand-indigoLight border border-brand-indigo/30">${item.subjectLabel}</span>
          <span class="text-xs font-mono text-gray-400">Savol #${idx + 1}</span>
        </div>
        <h4 class="font-semibold text-white text-sm leading-relaxed">${item.q}</h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${item.opts.map((opt, oIdx) => {
            const selected = userAnswers[idx] === oIdx;
            let cls = selected
              ? 'bg-brand-indigo/30 border-brand-indigo text-white font-semibold'
              : 'bg-brand-slate/80 border-white/10 text-gray-300 hover:border-white/25';

            if (testFinished) {
              if (oIdx === item.ans) cls = 'bg-brand-emerald/20 border-brand-emerald text-brand-emerald font-bold';
              else if (selected && oIdx !== item.ans) cls = 'bg-brand-rose/20 border-brand-rose text-brand-rose';
            }

            return `
              <button type="button" ${testFinished ? 'disabled' : ''} onclick="selectBlockAnswer(${idx}, ${oIdx})" class="text-left px-3.5 py-2.5 rounded-xl border text-xs transition-all cursor-pointer ${cls}">
                <span class="font-mono font-bold mr-1.5">${String.fromCharCode(65 + oIdx)})</span> ${opt}
              </button>
            `;
          }).join('')}
        </div>
        ${testFinished ? `
          <div class="p-3 rounded-xl bg-black/30 border border-white/5 text-xs text-gray-300">
            <strong class="text-brand-emerald">To'g'ri javob izohi:</strong> ${item.exp}
          </div>
        ` : ''}
      `;
      container.appendChild(card);
    });

    const answeredEl = document.getElementById('testAnsweredCount');
    if (answeredEl) answeredEl.innerText = `${Object.keys(userAnswers).length} / ${testItems.length}`;
  }

  window.selectBlockAnswer = function (qIdx, oIdx) {
    if (testFinished) return;
    userAnswers[qIdx] = oIdx;
    renderBlockTestQuestions();
  };

  window.finishBlockTest = function () {
    if (testTimerInterval) clearInterval(testTimerInterval);
    testFinished = true;

    let sub1Total = 0, sub1Correct = 0;
    let sub2Total = 0, sub2Correct = 0;
    let compTotal = 0, compCorrect = 0;

    testItems.forEach((item, idx) => {
      const ok = userAnswers[idx] === item.ans;
      if (item.section === 'sub1') { sub1Total++; if (ok) sub1Correct++; }
      else if (item.section === 'sub2') { sub2Total++; if (ok) sub2Correct++; }
      else { compTotal++; if (ok) compCorrect++; }
    });

    // Scale accurately onto the official 189.0 DTM scale (93 + 63 + 33)
    const sub1Score = sub1Total ? Math.round((sub1Correct / sub1Total) * 93.0 * 10) / 10 : 0;
    const sub2Score = sub2Total ? Math.round((sub2Correct / sub2Total) * 63.0 * 10) / 10 : 0;
    const compScore = compTotal ? Math.round((compCorrect / compTotal) * 33.0 * 10) / 10 : 0;
    const totalDtm = Math.round((sub1Score + sub2Score + compScore) * 10) / 10;
    lastComputedDtmScore = totalDtm;

    // Save history in localStorage
    const hist = JSON.parse(localStorage.getItem('sc_test_history') || '[]');
    hist.unshift({
      cluster: activeTestCluster,
      score: totalDtm,
      correct: sub1Correct + sub2Correct + compCorrect,
      total: testItems.length,
      date: new Date().toLocaleDateString()
    });
    localStorage.setItem('sc_test_history', JSON.stringify(hist.slice(0, 10)));

    renderBlockTestQuestions();

    const resultPanel = document.getElementById('testResultPanel');
    if (resultPanel) {
      resultPanel.classList.remove('hidden');
      document.getElementById('resTotalScore').innerText = `${totalDtm.toFixed(1)} / 189.0 ball`;
      document.getElementById('resSub1Breakdown').innerText = `${sub1Correct}/${sub1Total} (${sub1Score.toFixed(1)} ball)`;
      document.getElementById('resSub2Breakdown').innerText = `${sub2Correct}/${sub2Total} (${sub2Score.toFixed(1)} ball)`;
      document.getElementById('resCompBreakdown').innerText = `${compCorrect}/${compTotal} (${compScore.toFixed(1)} ball)`;

      const progLink = document.getElementById('sendScoreToPrognosisBtn');
      if (progLink) {
        progLink.href = `prognosis.html?score=${totalDtm.toFixed(1)}&subject=${activeTestCluster}`;
      }
      resultPanel.scrollIntoView({ behavior: 'smooth' });
    }
  };

  window.resetBlockTestSetup = function () {
    if (testTimerInterval) clearInterval(testTimerInterval);
    document.getElementById('testActivePanel')?.classList.add('hidden');
    document.getElementById('testResultPanel')?.classList.add('hidden');
    document.getElementById('testSetupPanel')?.classList.remove('hidden');
  };

  document.addEventListener('DOMContentLoaded', () => {
    initDailyChallenge();
  });
})();
