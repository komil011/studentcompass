/**
 * StudentCompass — DTM Standart Blok Testlar va Kunlik Mashqlar Simulyatori (v2.0)
 * 315+ savolli DTM bazasi (js/question-bank.js), 90/45/30 savolli rejimlar,
 * 10 ta fanlar majmuasi, OMR titul varaqasi navigatsiyasi va localStorage tarixi.
 */

(function () {
  'use strict';

  function getBank() {
    return window.DTM_QUESTION_BANK || {};
  }

  var SUBJECT_META = {
    math: { name: 'Matematika', short: 'Matematika' },
    physics: { name: 'Fizika', short: 'Fizika' },
    bio: { name: 'Biologiya', short: 'Biologiya' },
    chem: { name: 'Kimyo', short: 'Kimyo' },
    history: { name: 'Tarix', short: 'Tarix' },
    law: { name: 'Huquqshunoslik', short: 'Huquq' },
    english: { name: 'Ingliz tili', short: 'Ingliz tili' },
    uzbek: { name: 'Ona tili va adabiyot', short: 'Ona tili' },
    geo: { name: 'Geografiya', short: 'Geografiya' },
    comp_uzbek: { name: 'Ona tili (Majburiy)', short: 'Ona tili (M)' },
    comp_math: { name: 'Matematika (Majburiy)', short: 'Matematika (M)' },
    comp_history: { name: "O'zbekiston tarixi (Majburiy)", short: 'Tarix (M)' }
  };

  var CLUSTER_DEFS = {
    math_physics: { title: 'Matematika + Fizika', sub1: 'math', sub2: 'physics' },
    bio_chem: { title: 'Biologiya + Kimyo', sub1: 'bio', sub2: 'chem' },
    math_foreign: { title: 'Matematika + Ingliz tili', sub1: 'math', sub2: 'english' },
    history_law: { title: 'Tarix + Huquqshunoslik', sub1: 'history', sub2: 'law' },
    history_foreign: { title: 'Tarix + Ingliz tili', sub1: 'history', sub2: 'english' },
    lang_foreign: { title: 'Ona tili + Ingliz tili', sub1: 'uzbek', sub2: 'english' },
    lang_history: { title: 'Ona tili + Tarix', sub1: 'uzbek', sub2: 'history' },
    chem_physics: { title: 'Kimyo + Fizika', sub1: 'chem', sub2: 'physics' },
    math_geo: { title: 'Matematika + Geografiya', sub1: 'math', sub2: 'geo' },
    bio_lang: { title: 'Biologiya + Ona tili', sub1: 'bio', sub2: 'uzbek' }
  };

  var SINGLE_TO_CLUSTER_MAP = {
    math: 'math_physics',
    physics: 'math_physics',
    bio: 'bio_chem',
    chem: 'bio_chem',
    history: 'history_law',
    law: 'history_law',
    english: 'math_foreign',
    uzbek: 'lang_foreign',
    geo: 'math_geo'
  };

  var EXAM_MODES = {
    full_90: {
      key: 'full_90',
      badge: "TO'LIQ DTM",
      btnLabel: "To'liq DTMni Boshlash (180 daq)",
      sub1Count: 30,
      sub2Count: 30,
      compEach: 10,
      minutes: 180
    },
    sprint_45: {
      key: 'sprint_45',
      badge: 'TEZKOR BLOK',
      btnLabel: 'Tezkor Blokni Boshlash (60 daq)',
      sub1Count: 15,
      sub2Count: 15,
      compEach: 5,
      minutes: 60
    },
    single_30: {
      key: 'single_30',
      badge: 'YAKKA FAN',
      btnLabel: 'Fan Mashqini Boshlash (45 daq)',
      singleCount: 30,
      minutes: 45
    }
  };

  var STORAGE_STREAK = 'sc_daily_streak';
  var STORAGE_SOLVED = 'sc_daily_solved';
  var STORAGE_HISTORY = 'sc_test_history';
  var OPTION_LETTERS = ['A', 'B', 'C', 'D'];

  var dailyQuestions = [];
  var dailyUserAnswers = {};
  var dailySubmitted = false;

  var blockQuestions = [];
  var blockUserAnswers = {};
  var blockFlagged = {};
  var blockSubmitted = false;
  var blockTimerInterval = null;
  var blockSecondsTotal = 0;
  var blockSecondsLeft = 0;
  var activeCluster = 'math_physics';
  var activeMode = 'full_90';
  var activeSingleSubject = 'math';
  var activeSectionTab = 'all';
  var activeReviewFilter = 'all';

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleArray(arr, rng) {
    var copy = arr.slice();
    var rand = rng || Math.random;
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function createSeededRng(seedStr) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return function () {
      h += 0x6D2B79F5;
      var t = Math.imul(h ^ (h >>> 15), 1 | h);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleWithCorrectIndex(item, rng) {
    var indexed = item.opts.map(function (opt, idx) {
      return { text: opt, isCorrect: idx === item.ans };
    });
    var shuffled = shuffleArray(indexed, rng);
    var newAns = 0;
    for (var i = 0; i < shuffled.length; i++) {
      if (shuffled[i].isCorrect) {
        newAns = i;
        break;
      }
    }
    return {
      q: item.q,
      opts: shuffled.map(function (x) { return x.text; }),
      ans: newAns,
      exp: item.exp
    };
  }

  function takeQuestions(subjectKey, count, rng) {
    var bank = getBank();
    var pool = Array.isArray(bank[subjectKey]) ? bank[subjectKey] : [];
    if (pool.length === 0) return [];
    var shuffled = shuffleArray(pool, rng);
    return shuffled.slice(0, Math.min(count, shuffled.length)).map(function (q) {
      return shuffleWithCorrectIndex(q, rng);
    });
  }

  function formatDuration(totalSeconds) {
    var s = Math.max(0, Math.floor(totalSeconds));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var sec = s % 60;
    if (h > 0) {
      return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
    }
    return String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
  }

  function safeSetText(id, val) {
    var el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function updateStatsBadges() {
    try {
      var streak = parseInt(localStorage.getItem(STORAGE_STREAK) || '0', 10);
      var solved = parseInt(localStorage.getItem(STORAGE_SOLVED) || '0', 10);
      safeSetText('dailyStreakDisplay', (isNaN(streak) ? 0 : streak) + ' kun');
      safeSetText('dailySolvedDisplay', (isNaN(solved) ? 0 : solved) + ' ta');
    } catch (e) {}
  }

  function getTodayIso() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  /* ================= SECTION 1: DAILY 5-QUESTION SPRINT ================= */
  function initDailyChallenge() {
    updateStatsBadges();
    var container = document.getElementById('dailyQuestionsContainer');
    if (!container) return;

    var bank = getBank();
    var availableKeys = Object.keys(bank).filter(function (k) {
      return Array.isArray(bank[k]) && bank[k].length > 0;
    });

    if (availableKeys.length === 0) {
      container.innerHTML = '<div class="p-4 rounded-2xl bg-brand-rose/10 border border-brand-rose/30 text-sm text-brand-rose">Savollar bazasi yuklanmadi. Sahifani qayta yuklang.</div>';
      return;
    }

    var todaySeed = 'daily-' + getTodayIso();
    var rng = createSeededRng(todaySeed);
    var chosenSubjects = shuffleArray(availableKeys, rng).slice(0, 5);

    dailyQuestions = [];
    for (var i = 0; i < chosenSubjects.length; i++) {
      var sKey = chosenSubjects[i];
      var subPool = bank[sKey];
      var pickIdx = Math.floor(rng() * subPool.length);
      var item = shuffleWithCorrectIndex(subPool[pickIdx], rng);
      item.subName = (SUBJECT_META[sKey] && SUBJECT_META[sKey].name) || sKey;
      dailyQuestions.push(item);
    }

    dailyUserAnswers = {};
    dailySubmitted = false;
    var banner = document.getElementById('dailyResultBanner');
    if (banner) banner.classList.add('hidden');
    renderDailyQuestions();
  }

  function renderDailyQuestions() {
    var container = document.getElementById('dailyQuestionsContainer');
    if (!container) return;

    container.innerHTML = dailyQuestions.map(function (item, qIdx) {
      var picked = dailyUserAnswers[qIdx];
      var optsHtml = item.opts.map(function (opt, oIdx) {
        var btnClass = 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10';
        if (dailySubmitted) {
          if (oIdx === item.ans) {
            btnClass = 'bg-brand-emerald/20 border-brand-emerald text-white font-semibold';
          } else if (picked === oIdx && oIdx !== item.ans) {
            btnClass = 'bg-brand-rose/20 border-brand-rose text-rose-200';
          }
        } else if (picked === oIdx) {
          btnClass = 'bg-brand-cyan/20 border-brand-cyan text-white font-semibold';
        }
        return (
          '<button type="button" ' + (dailySubmitted ? 'disabled' : '') +
          ' onclick="selectDailyAnswer(' + qIdx + ', ' + oIdx + ')"' +
          ' class="w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2.5 ' + btnClass + '">' +
          '<span class="w-6 h-6 rounded-lg bg-black/30 flex items-center justify-center font-mono text-xs font-bold flex-shrink-0">' + OPTION_LETTERS[oIdx] + '</span>' +
          '<span>' + escapeHtml(opt) + '</span>' +
          '</button>'
        );
      }).join('');

      var expHtml = dailySubmitted
        ? '<div class="mt-3 p-3 rounded-xl bg-black/30 border border-white/10 text-xs text-gray-300"><strong class="text-brand-cyan">Izoh:</strong> ' + escapeHtml(item.exp) + '</div>'
        : '';

      return (
        '<div class="p-4 sm:p-5 rounded-2xl bg-brand-slate/60 border border-white/10 space-y-3">' +
        '<div class="flex items-center justify-between gap-2">' +
        '<span class="text-[11px] font-mono font-bold text-brand-cyan uppercase">' + (qIdx + 1) + '-savol • ' + escapeHtml(item.subName) + '</span>' +
        '</div>' +
        '<p class="text-sm sm:text-base font-semibold text-white leading-relaxed">' + escapeHtml(item.q) + '</p>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' + optsHtml + '</div>' +
        expHtml +
        '</div>'
      );
    }).join('');
  }

  function selectDailyAnswer(qIdx, oIdx) {
    if (dailySubmitted) return;
    dailyUserAnswers[qIdx] = oIdx;
    renderDailyQuestions();
  }

  function submitDailyChallenge() {
    if (dailySubmitted) return;
    var answeredCount = Object.keys(dailyUserAnswers).length;
    if (answeredCount < dailyQuestions.length) {
      if (typeof window.showToast === 'function') {
        window.showToast('Diqqat!', "Iltimos, avval barcha 5 ta savolga javob belgilang (" + answeredCount + "/5).", true);
      }
      return;
    }

    dailySubmitted = true;
    var correct = 0;
    for (var i = 0; i < dailyQuestions.length; i++) {
      if (dailyUserAnswers[i] === dailyQuestions[i].ans) correct++;
    }

    try {
      var prevSolved = parseInt(localStorage.getItem(STORAGE_SOLVED) || '0', 10) || 0;
      localStorage.setItem(STORAGE_SOLVED, String(prevSolved + dailyQuestions.length));

      var lastDay = localStorage.getItem('sc_last_daily_date');
      var today = getTodayIso();
      if (lastDay !== today) {
        var streak = parseInt(localStorage.getItem(STORAGE_STREAK) || '0', 10) || 0;
        localStorage.setItem(STORAGE_STREAK, String(streak + 1));
        localStorage.setItem('sc_last_daily_date', today);
      }
      updateStatsBadges();
    } catch (e) {}

    var banner = document.getElementById('dailyResultBanner');
    if (banner) {
      banner.classList.remove('hidden');
      banner.innerHTML =
        '<div class="flex flex-wrap items-center justify-between gap-3">' +
        '<div><span class="text-xs font-mono text-brand-emerald font-bold uppercase">Kunlik Sprint Yakunlandi</span>' +
        '<div class="text-lg font-bold text-white">' + dailyQuestions.length + ' tadan ' + correct + ' ta to\'g\'ri javob!</div></div>' +
        '<button type="button" onclick="resetDailyChallenge()" class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer">Yangi 5 ta savol</button>' +
        '</div>';
    }
    renderDailyQuestions();
  }

  function resetDailyChallenge() {
    var bank = getBank();
    var availableKeys = Object.keys(bank).filter(function (k) {
      return Array.isArray(bank[k]) && bank[k].length > 0;
    });
    if (availableKeys.length === 0) return;

    var chosenSubjects = shuffleArray(availableKeys).slice(0, 5);
    dailyQuestions = chosenSubjects.map(function (sKey) {
      var pool = bank[sKey];
      var pick = pool[Math.floor(Math.random() * pool.length)];
      var shuffled = shuffleWithCorrectIndex(pick);
      shuffled.subName = (SUBJECT_META[sKey] && SUBJECT_META[sKey].name) || sKey;
      return shuffled;
    });
    dailyUserAnswers = {};
    dailySubmitted = false;
    var banner = document.getElementById('dailyResultBanner');
    if (banner) banner.classList.add('hidden');
    renderDailyQuestions();
  }

  /* ================= SECTION 2: FULL DTM BLOCK TEST SIMULATOR ================= */
  function getSelectedMode() {
    var checked = document.querySelector('input[name="testExamMode"]:checked');
    return checked ? checked.value : 'full_90';
  }

  function onTestModeChange() {
    var mode = getSelectedMode();
    var modeCfg = EXAM_MODES[mode] || EXAM_MODES.full_90;
    var clusterWrap = document.getElementById('clusterSelectWrapper');
    var singleWrap = document.getElementById('singleSubjectWrapper');
    if (clusterWrap && singleWrap) {
      if (mode === 'single_30') {
        clusterWrap.classList.add('hidden');
        singleWrap.classList.remove('hidden');
      } else {
        clusterWrap.classList.remove('hidden');
        singleWrap.classList.add('hidden');
      }
    }
    safeSetText('startBlockTestBtnLabel', modeCfg.btnLabel);
  }

  function startBlockTest() {
    var bank = getBank();
    if (Object.keys(bank).length === 0) {
      if (typeof window.showToast === 'function') {
        window.showToast('Xatolik', "Savollar bazasi topilmadi. Sahifani qayta yuklang.", true);
      }
      return;
    }

    activeMode = getSelectedMode();
    var modeCfg = EXAM_MODES[activeMode] || EXAM_MODES.full_90;
    var clusterSel = document.getElementById('testClusterSelect');
    var singleSel = document.getElementById('testSingleSubjectSelect');
    activeCluster = clusterSel ? clusterSel.value : 'math_physics';
    activeSingleSubject = singleSel ? singleSel.value : 'math';

    blockQuestions = [];
    blockUserAnswers = {};
    blockFlagged = {};
    blockSubmitted = false;
    activeSectionTab = 'all';
    activeReviewFilter = 'all';

    var testTitle = '';
    if (activeMode === 'single_30') {
      var sName = (SUBJECT_META[activeSingleSubject] && SUBJECT_META[activeSingleSubject].name) || activeSingleSubject;
      testTitle = sName + ' (' + modeCfg.singleCount + ' savol)';
      var singleItems = takeQuestions(activeSingleSubject, modeCfg.singleCount);
      singleItems.forEach(function (q) {
        blockQuestions.push({
          index: blockQuestions.length,
          q: q.q,
          opts: q.opts,
          ans: q.ans,
          exp: q.exp,
          sectionKey: 'sub1',
          subName: sName,
          weight: '3.1 ball (Yakka fan)',
          ptsPerCorrect: 3.1
        });
      });
    } else {
      var def = CLUSTER_DEFS[activeCluster] || CLUSTER_DEFS.math_physics;
      testTitle = def.title;

      var sub1Name = (SUBJECT_META[def.sub1] && SUBJECT_META[def.sub1].name) || def.sub1;
      var sub2Name = (SUBJECT_META[def.sub2] && SUBJECT_META[def.sub2].name) || def.sub2;

      takeQuestions(def.sub1, modeCfg.sub1Count).forEach(function (q) {
        blockQuestions.push({
          index: blockQuestions.length,
          q: q.q,
          opts: q.opts,
          ans: q.ans,
          exp: q.exp,
          sectionKey: 'sub1',
          subName: '1-Blok: ' + sub1Name,
          weight: '3.1 ball',
          ptsPerCorrect: 3.1
        });
      });

      takeQuestions(def.sub2, modeCfg.sub2Count).forEach(function (q) {
        blockQuestions.push({
          index: blockQuestions.length,
          q: q.q,
          opts: q.opts,
          ans: q.ans,
          exp: q.exp,
          sectionKey: 'sub2',
          subName: '2-Blok: ' + sub2Name,
          weight: '2.1 ball',
          ptsPerCorrect: 2.1
        });
      });

      var compKeys = ['comp_uzbek', 'comp_math', 'comp_history'];
      compKeys.forEach(function (cKey) {
        var cName = (SUBJECT_META[cKey] && SUBJECT_META[cKey].name) || cKey;
        takeQuestions(cKey, modeCfg.compEach).forEach(function (q) {
          blockQuestions.push({
            index: blockQuestions.length,
            q: q.q,
            opts: q.opts,
            ans: q.ans,
            exp: q.exp,
            sectionKey: 'comp',
            subName: 'Majburiy: ' + cName,
            weight: '1.1 ball',
            ptsPerCorrect: 1.1
          });
        });
      });
    }

    var setupPanel = document.getElementById('testSetupPanel');
    var activePanel = document.getElementById('testActivePanel');
    var resultPanel = document.getElementById('testResultPanel');
    var finishBtn = document.getElementById('finishBlockTestBtn');
    if (setupPanel) setupPanel.classList.add('hidden');
    if (activePanel) activePanel.classList.remove('hidden');
    if (resultPanel) resultPanel.classList.add('hidden');
    if (finishBtn) finishBtn.classList.remove('hidden');

    safeSetText('activeTestModeBadge', modeCfg.badge);
    safeSetText('activeTestTitle', testTitle);
    updateCountersUI();

    blockSecondsTotal = modeCfg.minutes * 60;
    blockSecondsLeft = blockSecondsTotal;
    updateTimerUI();
    if (blockTimerInterval) clearInterval(blockTimerInterval);
    blockTimerInterval = setInterval(function () {
      blockSecondsLeft--;
      updateTimerUI();
      if (blockSecondsLeft <= 0) {
        finishBlockTest();
      }
    }, 1000);

    renderSectionTabs();
    renderOmrNavigator();
    renderBlockTestQuestions();

    if (typeof window.safeInitLucide === 'function') {
      window.safeInitLucide(activePanel);
    }
  }

  function updateTimerUI() {
    var el = document.getElementById('testTimerDisplay');
    if (!el) return;
    el.textContent = formatDuration(blockSecondsLeft);
    if (blockSecondsLeft <= 300) {
      el.classList.add('text-brand-rose');
      el.classList.remove('text-amber-300');
    } else {
      el.classList.remove('text-brand-rose');
      el.classList.add('text-amber-300');
    }
  }

  function updateCountersUI() {
    var answered = Object.keys(blockUserAnswers).length;
    var flagged = Object.keys(blockFlagged).filter(function (k) { return blockFlagged[k]; }).length;
    safeSetText('testAnsweredCount', answered + ' / ' + blockQuestions.length);
    safeSetText('testFlaggedCount', String(flagged));
  }

  function renderSectionTabs() {
    var tabsEl = document.getElementById('testSectionTabs');
    if (!tabsEl) return;

    var tabs = [{ key: 'all', label: 'Barchasi (' + blockQuestions.length + ')' }];
    if (activeMode !== 'single_30') {
      var def = CLUSTER_DEFS[activeCluster] || CLUSTER_DEFS.math_physics;
      var c1 = blockQuestions.filter(function (q) { return q.sectionKey === 'sub1'; }).length;
      var c2 = blockQuestions.filter(function (q) { return q.sectionKey === 'sub2'; }).length;
      var c3 = blockQuestions.filter(function (q) { return q.sectionKey === 'comp'; }).length;
      tabs.push({ key: 'sub1', label: '1-Blok: ' + SUBJECT_META[def.sub1].short + ' (' + c1 + ')' });
      tabs.push({ key: 'sub2', label: '2-Blok: ' + SUBJECT_META[def.sub2].short + ' (' + c2 + ')' });
      tabs.push({ key: 'comp', label: 'Majburiy (' + c3 + ')' });
    }

    tabsEl.innerHTML = tabs.map(function (t) {
      var isActive = activeSectionTab === t.key;
      var cls = isActive
        ? 'bg-brand-indigo text-white border-brand-indigo'
        : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/10';
      return (
        '<button type="button" onclick="setTestSectionTab(\'' + t.key + '\')" ' +
        'class="px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ' + cls + '">' +
        escapeHtml(t.label) + '</button>'
      );
    }).join('');
  }

  function setTestSectionTab(tabKey) {
    activeSectionTab = tabKey;
    renderSectionTabs();
    renderBlockTestQuestions();
  }

  function setReviewFilter(mode) {
    activeReviewFilter = mode;
    var allBtn = document.getElementById('reviewFilterAllBtn');
    var wrongBtn = document.getElementById('reviewFilterWrongBtn');
    if (allBtn && wrongBtn) {
      if (mode === 'wrong') {
        wrongBtn.className = 'px-3 py-1.5 rounded-lg bg-brand-rose text-white text-xs font-semibold cursor-pointer';
        allBtn.className = 'px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-semibold cursor-pointer';
      } else {
        allBtn.className = 'px-3 py-1.5 rounded-lg bg-brand-indigo text-white text-xs font-semibold cursor-pointer';
        wrongBtn.className = 'px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-semibold cursor-pointer';
      }
    }
    renderBlockTestQuestions();
  }

  function getOmrButtonClass(item) {
    var idx = item.index;
    var picked = blockUserAnswers[idx];
    if (blockSubmitted) {
      if (picked === item.ans) {
        return 'bg-brand-emerald/25 border-brand-emerald text-emerald-200 font-bold';
      }
      if (picked !== undefined) {
        return 'bg-brand-rose/25 border-brand-rose text-rose-200 font-bold';
      }
      return 'bg-white/5 border-white/15 text-gray-500';
    }
    if (blockFlagged[idx]) {
      return picked !== undefined
        ? 'bg-amber-500/30 border-amber-400 text-amber-200 font-bold ring-1 ring-amber-400/50'
        : 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold';
    }
    if (picked !== undefined) {
      return 'bg-brand-indigo border-brand-indigo text-white font-bold';
    }
    return 'bg-white/5 hover:bg-white/15 border-white/15 text-gray-400';
  }

  function renderOmrNavigator() {
    var grid = document.getElementById('omrNavigatorGrid');
    if (!grid) return;
    grid.innerHTML = blockQuestions.map(function (item) {
      return (
        '<button type="button" id="omr-btn-' + item.index + '" onclick="scrollToQuestion(' + item.index + ')" ' +
        'title="' + (item.index + 1) + '-savol (' + escapeHtml(item.subName) + ')" ' +
        'class="h-8 rounded-lg border text-[11px] font-mono transition-all cursor-pointer flex items-center justify-center ' +
        getOmrButtonClass(item) + '">' + (item.index + 1) + '</button>'
      );
    }).join('');
  }

  function toggleOmrNavigator() {
    var panel = document.getElementById('omrNavigatorPanel');
    if (panel) panel.classList.toggle('hidden');
  }

  function scrollToQuestion(idx) {
    var item = blockQuestions[idx];
    if (!item) return;
    var needsRerender = false;
    if (activeSectionTab !== 'all' && activeSectionTab !== item.sectionKey) {
      activeSectionTab = 'all';
      renderSectionTabs();
      needsRerender = true;
    }
    if (activeReviewFilter === 'wrong') {
      activeReviewFilter = 'all';
      needsRerender = true;
    }
    if (needsRerender) {
      renderBlockTestQuestions();
    }
    var card = document.getElementById('q-card-' + idx);
    if (card && typeof card.scrollIntoView === 'function') {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function renderBlockTestQuestions() {
    var listEl = document.getElementById('blockTestQuestionsList');
    if (!listEl) return;

    var visible = blockQuestions.filter(function (item) {
      if (activeSectionTab !== 'all' && item.sectionKey !== activeSectionTab) return false;
      if (blockSubmitted && activeReviewFilter === 'wrong') {
        return blockUserAnswers[item.index] !== item.ans;
      }
      return true;
    });

    if (visible.length === 0) {
      listEl.innerHTML =
        '<div class="p-8 rounded-2xl bg-brand-slate/40 border border-white/10 text-center space-y-2">' +
        '<div class="text-lg font-bold text-white">Ajoyib natija!</div>' +
        '<p class="text-xs text-gray-400">Tanlangan bo\'limda xato yoki belgilanmagan savol yo\'q.</p>' +
        '</div>';
      return;
    }

    var isProUser = typeof window.hasActiveProAccess === 'function' && window.hasActiveProAccess();
    var lockedAfterIdx = 3;
    var hasLockedQuestions = blockSubmitted && !isProUser && visible.length > lockedAfterIdx;
    var renderedItems = hasLockedQuestions ? visible.slice(0, lockedAfterIdx) : visible;

    var cardsHtml = renderedItems.map(function (item) {
      var idx = item.index;
      var picked = blockUserAnswers[idx];
      var isFlagged = !!blockFlagged[idx];

      var optsHtml = item.opts.map(function (opt, oIdx) {
        var btnClass = 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10';
        if (blockSubmitted) {
          if (oIdx === item.ans) {
            btnClass = 'bg-brand-emerald/20 border-brand-emerald text-white font-semibold';
          } else if (picked === oIdx && oIdx !== item.ans) {
            btnClass = 'bg-brand-rose/20 border-brand-rose text-rose-200';
          }
        } else if (picked === oIdx) {
          btnClass = 'bg-brand-indigo/25 border-brand-indigo text-white font-semibold';
        }
        return (
          '<button type="button" ' + (blockSubmitted ? 'disabled' : '') +
          ' onclick="selectBlockAnswer(' + idx + ', ' + oIdx + ')"' +
          ' class="w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2.5 ' + btnClass + '">' +
          '<span class="w-6 h-6 rounded-lg bg-black/30 flex items-center justify-center font-mono text-xs font-bold flex-shrink-0">' + OPTION_LETTERS[oIdx] + '</span>' +
          '<span>' + escapeHtml(opt) + '</span>' +
          '</button>'
        );
      }).join('');

      var flagBtnHtml = !blockSubmitted
        ? '<button type="button" onclick="toggleFlagQuestion(' + idx + ')" class="px-2.5 py-1 rounded-lg border text-[11px] font-mono cursor-pointer transition-colors ' +
          (isFlagged ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold' : 'bg-white/5 border-white/10 text-gray-400 hover:text-white') + '">' +
          (isFlagged ? '⚑ Shubhali' : '⚐ Belgilash') + '</button>'
        : '';

      var statusBadge = '';
      if (blockSubmitted) {
        if (picked === item.ans) {
          statusBadge = '<span class="px-2 py-0.5 rounded-md bg-brand-emerald/20 text-brand-emerald text-[10px] font-mono font-bold">TO\'G\'RI (+' + item.ptsPerCorrect + ')</span>';
        } else if (picked === undefined) {
          statusBadge = '<span class="px-2 py-0.5 rounded-md bg-white/10 text-gray-400 text-[10px] font-mono font-bold">BELGILANMAGAN</span>';
        } else {
          statusBadge = '<span class="px-2 py-0.5 rounded-md bg-brand-rose/20 text-brand-rose text-[10px] font-mono font-bold">XATO</span>';
        }
      }

      var expHtml = blockSubmitted
        ? '<div class="mt-3 p-3.5 rounded-xl bg-black/35 border border-white/10 text-xs text-gray-300 leading-relaxed"><strong class="text-brand-cyan">DTM Yechimi / Izoh:</strong> ' + escapeHtml(item.exp) + '</div>'
        : '';

      return (
        '<div id="q-card-' + idx + '" class="p-4 sm:p-5 rounded-2xl bg-brand-slate/60 border border-white/10 space-y-3">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<div class="flex items-center gap-2">' +
        '<span class="text-xs font-mono font-bold text-brand-indigoLight">' + (idx + 1) + '-savol</span>' +
        '<span class="text-xs text-gray-400">• ' + escapeHtml(item.subName) + '</span>' +
        statusBadge +
        '</div>' +
        '<div class="flex items-center gap-2">' +
        '<span class="text-[11px] font-mono text-gray-400 bg-white/5 px-2.5 py-0.5 rounded-md">' + escapeHtml(item.weight) + '</span>' +
        flagBtnHtml +
        '</div>' +
        '</div>' +
        '<p class="text-sm sm:text-base font-semibold text-white leading-relaxed whitespace-pre-line">' + escapeHtml(item.q) + '</p>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' + optsHtml + '</div>' +
        expHtml +
        '</div>'
      );
    }).join('');

    if (hasLockedQuestions) {
      var remainingCount = visible.length - lockedAfterIdx;
      cardsHtml +=
        '<div class="p-6 rounded-2xl bg-gradient-to-b from-amber-500/10 to-brand-dark/95 border border-amber-500/35 text-center space-y-3">' +
        '<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-[11px] font-mono font-bold">🔒 Qolgan ' + remainingCount + ' ta savol yechimi & tahlili PRO\'da</span>' +
        '<h4 class="text-base font-extrabold text-white">Barcha xato savollar, to\'g\'ri javoblar va DTM yechimlarini oching</h4>' +
        '<p class="text-xs text-gray-300 max-w-md mx-auto">Bepul rejimda faqat umumiy ball va dastlabki 3 ta savol izohi ochiladi. To\'liq xatolar tahlili uchun Compass PRO faollashtiring.</p>' +
        '<button type="button" onclick="window.triggerProUpgrade && window.triggerProUpgrade(\'Xato savollar tahlili Compass PRO tarifida ochiladi!\')" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-extrabold text-xs hover:brightness-110 transition-all cursor-pointer shadow-lg shadow-amber-500/25">⚡ Compass PRO bilan ochish</button>' +
        '</div>';
    }

    listEl.innerHTML = cardsHtml;
  }

  function selectBlockAnswer(qIdx, oIdx) {
    if (blockSubmitted) return;
    blockUserAnswers[qIdx] = oIdx;
    updateCountersUI();
    renderOmrNavigator();
    renderBlockTestQuestions();
  }

  function toggleFlagQuestion(qIdx) {
    if (blockSubmitted) return;
    blockFlagged[qIdx] = !blockFlagged[qIdx];
    updateCountersUI();
    renderOmrNavigator();
    renderBlockTestQuestions();
  }

  function calculateResults() {
    var sub1Total = 0, sub1Right = 0;
    var sub2Total = 0, sub2Right = 0;
    var compTotal = 0, compRight = 0;
    var totalRight = 0;

    for (var i = 0; i < blockQuestions.length; i++) {
      var item = blockQuestions[i];
      var isRight = blockUserAnswers[item.index] === item.ans;
      if (isRight) totalRight++;

      if (item.sectionKey === 'sub1') {
        sub1Total++;
        if (isRight) sub1Right++;
      } else if (item.sectionKey === 'sub2') {
        sub2Total++;
        if (isRight) sub2Right++;
      } else {
        compTotal++;
        if (isRight) compRight++;
      }
    }

    var sub1Pts, sub2Pts, compPts, totalScore, maxScale;
    var progScore;

    if (activeMode === 'single_30') {
      sub1Pts = Number((sub1Right * 3.1).toFixed(1));
      sub2Pts = 0;
      compPts = 0;
      maxScale = Number((sub1Total * 3.1).toFixed(1));
      totalScore = sub1Pts;
      progScore = Number(((sub1Right / Math.max(1, sub1Total)) * 189).toFixed(1));
    } else if (activeMode === 'sprint_45') {
      // Scale 45 questions (15*3.1 + 15*2.1 + 15*1.1 = 94.5) cleanly x2 to 189.0 DTM scale
      sub1Pts = Number((sub1Right * 2 * 3.1).toFixed(1));
      sub2Pts = Number((sub2Right * 2 * 2.1).toFixed(1));
      compPts = Number((compRight * 2 * 1.1).toFixed(1));
      maxScale = 189.0;
      totalScore = Number((sub1Pts + sub2Pts + compPts).toFixed(1));
      progScore = totalScore;
    } else {
      sub1Pts = Number((sub1Right * 3.1).toFixed(1));
      sub2Pts = Number((sub2Right * 2.1).toFixed(1));
      compPts = Number((compRight * 1.1).toFixed(1));
      maxScale = 189.0;
      totalScore = Number((sub1Pts + sub2Pts + compPts).toFixed(1));
      progScore = totalScore;
    }

    return {
      totalRight: totalRight,
      totalCount: blockQuestions.length,
      sub1Right: sub1Right,
      sub1Total: sub1Total,
      sub1Pts: sub1Pts,
      sub2Right: sub2Right,
      sub2Total: sub2Total,
      sub2Pts: sub2Pts,
      compRight: compRight,
      compTotal: compTotal,
      compPts: compPts,
      totalScore: totalScore,
      maxScale: maxScale,
      progScore: progScore
    };
  }

  function saveTestHistory(summary) {
    try {
      var raw = localStorage.getItem(STORAGE_HISTORY);
      var list = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(list)) list = [];
      list.unshift(summary);
      if (list.length > 9) list = list.slice(0, 9);
      localStorage.setItem(STORAGE_HISTORY, JSON.stringify(list));
    } catch (e) {}
  }

  function renderTestHistory() {
    var sec = document.getElementById('testHistorySection');
    var listEl = document.getElementById('testHistoryList');
    if (!sec || !listEl) return;

    var list = [];
    try {
      var raw = localStorage.getItem(STORAGE_HISTORY);
      list = raw ? JSON.parse(raw) : [];
    } catch (e) { list = []; }

    if (!Array.isArray(list) || list.length === 0) {
      sec.classList.add('hidden');
      return;
    }

    sec.classList.remove('hidden');
    listEl.innerHTML = list.slice(0, 6).map(function (entry) {
      return (
        '<div class="p-3.5 rounded-2xl bg-brand-slate/60 border border-white/10 space-y-1.5">' +
        '<div class="flex items-center justify-between gap-2">' +
        '<span class="px-2 py-0.5 rounded-md bg-brand-indigo/20 text-brand-indigoLight text-[10px] font-mono font-bold">' + escapeHtml(entry.modeBadge) + '</span>' +
        '<span class="text-[11px] font-mono text-gray-500">' + escapeHtml(entry.date) + '</span>' +
        '</div>' +
        '<div class="font-bold text-white text-xs truncate">' + escapeHtml(entry.title) + '</div>' +
        '<div class="flex items-center justify-between text-xs pt-1">' +
        '<span class="font-mono font-bold text-brand-emerald">' + escapeHtml(entry.scoreLabel) + '</span>' +
        '<span class="text-gray-400 font-mono">' + entry.correct + '/' + entry.total + ' (' + entry.pct + '%)</span>' +
        '</div>' +
        '</div>'
      );
    }).join('');
  }

  function clearTestHistory() {
    try {
      localStorage.removeItem(STORAGE_HISTORY);
    } catch (e) {}
    renderTestHistory();
  }

  function finishBlockTest() {
    if (blockSubmitted) return;
    blockSubmitted = true;
    if (blockTimerInterval) {
      clearInterval(blockTimerInterval);
      blockTimerInterval = null;
    }

    var res = calculateResults();
    var pct = Math.round((res.totalRight / Math.max(1, res.totalCount)) * 100);
    var elapsedSec = Math.max(0, blockSecondsTotal - blockSecondsLeft);

    var finishBtn = document.getElementById('finishBlockTestBtn');
    if (finishBtn) finishBtn.classList.add('hidden');

    var resultPanel = document.getElementById('testResultPanel');
    if (resultPanel) resultPanel.classList.remove('hidden');

    safeSetText(
      'resScoreBadgeLabel',
      activeMode === 'single_30' ? 'Yakka Fan Natijasi:' : 'Yakuniy DTM Natijangiz:'
    );
    safeSetText('resTotalScore', res.totalScore.toFixed(1) + ' / ' + res.maxScale.toFixed(1) + ' ball');
    safeSetText(
      'resMetaLine',
      "To'g'ri javoblar: " + res.totalRight + ' / ' + res.totalCount + ' (' + pct + '%) • Sarflangan vaqt: ' + formatDuration(elapsedSec)
    );

    safeSetText('resSub1Breakdown', res.sub1Right + ' / ' + res.sub1Total + ' (' + res.sub1Pts.toFixed(1) + ' ball)');
    if (activeMode === 'single_30') {
      safeSetText('resSub2Breakdown', 'Yakka fan rejimida faol emas');
      safeSetText('resCompBreakdown', 'Yakka fan rejimida faol emas');
    } else {
      safeSetText('resSub2Breakdown', res.sub2Right + ' / ' + res.sub2Total + ' (' + res.sub2Pts.toFixed(1) + ' ball)');
      safeSetText('resCompBreakdown', res.compRight + ' / ' + res.compTotal + ' (' + res.compPts.toFixed(1) + ' ball)');
    }

    var progBtn = document.getElementById('sendScoreToPrognosisBtn');
    if (progBtn) {
      var targetCluster = activeMode === 'single_30'
        ? (SINGLE_TO_CLUSTER_MAP[activeSingleSubject] || 'math_physics')
        : activeCluster;
      progBtn.href = 'prognosis.html?score=' + res.progScore.toFixed(1) + '&subject=' + encodeURIComponent(targetCluster);
    }

    var titleText = activeMode === 'single_30'
      ? ((SUBJECT_META[activeSingleSubject] && SUBJECT_META[activeSingleSubject].name) || activeSingleSubject)
      : ((CLUSTER_DEFS[activeCluster] && CLUSTER_DEFS[activeCluster].title) || activeCluster);

    saveTestHistory({
      modeBadge: (EXAM_MODES[activeMode] && EXAM_MODES[activeMode].badge) || 'DTM',
      title: titleText,
      scoreLabel: res.totalScore.toFixed(1) + ' / ' + res.maxScale.toFixed(1),
      correct: res.totalRight,
      total: res.totalCount,
      pct: pct,
      date: getTodayIso()
    });

    try {
      var prevSolved = parseInt(localStorage.getItem(STORAGE_SOLVED) || '0', 10) || 0;
      localStorage.setItem(STORAGE_SOLVED, String(prevSolved + Object.keys(blockUserAnswers).length));
      updateStatsBadges();
    } catch (e) {}

    renderOmrNavigator();
    setReviewFilter('all');

    if (typeof window.showToast === 'function') {
      window.showToast('Imtihon yakunlandi!', 'Siz ' + res.totalScore.toFixed(1) + ' / ' + res.maxScale.toFixed(1) + ' ball to\'pladingiz.');
    }

    if (resultPanel && typeof resultPanel.scrollIntoView === 'function') {
      resultPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function resetBlockTestSetup() {
    if (blockTimerInterval) {
      clearInterval(blockTimerInterval);
      blockTimerInterval = null;
    }
    var activePanel = document.getElementById('testActivePanel');
    var setupPanel = document.getElementById('testSetupPanel');
    if (activePanel) activePanel.classList.add('hidden');
    if (setupPanel) setupPanel.classList.remove('hidden');
    renderTestHistory();
  }

  window.initDailyChallenge = initDailyChallenge;
  window.selectDailyAnswer = selectDailyAnswer;
  window.submitDailyChallenge = submitDailyChallenge;
  window.resetDailyChallenge = resetDailyChallenge;
  window.onTestModeChange = onTestModeChange;
  window.startBlockTest = startBlockTest;
  window.setTestSectionTab = setTestSectionTab;
  window.setReviewFilter = setReviewFilter;
  window.toggleOmrNavigator = toggleOmrNavigator;
  window.scrollToQuestion = scrollToQuestion;
  window.selectBlockAnswer = selectBlockAnswer;
  window.toggleFlagQuestion = toggleFlagQuestion;
  window.finishBlockTest = finishBlockTest;
  window.resetBlockTestSetup = resetBlockTestSetup;
  window.clearTestHistory = clearTestHistory;

  document.addEventListener('DOMContentLoaded', function () {
    initDailyChallenge();
    onTestModeChange();
    renderTestHistory();
  });
})();
