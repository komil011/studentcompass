/**
 * StudentCompass — Smart Ball Prognostikasi Module
 * Handles mathematical probability models for DTM/Bilimni baholash agentligi cutoffs,
 * interactive university selection, region filters, live search, and official 5-university target ranking.
 */

let currentScore = 145.5;
let effectiveScore = 145.5;
let currentSelectedSubject = 'all';
let progActiveTab = 'all';
let progRegion = 'all';
let progSearchQuery = '';

// Load saved 5 target universities from localStorage
let my5SelectedUnivIds = [];
try {
  my5SelectedUnivIds = JSON.parse(localStorage.getItem('sc_target_5_univs') || '[]');
  if (!Array.isArray(my5SelectedUnivIds)) my5SelectedUnivIds = [];
} catch (e) {
  my5SelectedUnivIds = [];
}

/**
 * Synchronize range slider and number input with requestAnimationFrame for smooth 60fps interaction
 */
let progRafId = null;
function syncScore(val) {
  let num = parseFloat(val);
  if (isNaN(num)) num = 0;
  if (num > 189) num = 189;
  if (num < 0) num = 0;
  
  currentScore = Math.round(num * 10) / 10;
  const scoreInput = document.getElementById('scoreInput');
  const scoreRange = document.getElementById('scoreRange');
  if (scoreInput && parseFloat(scoreInput.value) !== currentScore) scoreInput.value = currentScore;
  if (scoreRange && parseFloat(scoreRange.value) !== currentScore) scoreRange.value = currentScore;
  
  if (progRafId) cancelAnimationFrame(progRafId);
  progRafId = requestAnimationFrame(() => {
    calculatePrognosis();
  });
}
window.syncScore = syncScore;

/**
 * Handle quick preset button clicks
 */
function setScorePreset(val) {
  syncScore(val);
}
window.setScorePreset = setScorePreset;

/**
 * Subject block definitions with exact DTM 1st and 2nd subject weights and certificate eligibility
 */
const SUBJECT_CONFIGS = {
  all: {
    title: "Barcha yo'nalishlar va fanlar majmuasi (Barcha OTMlar)",
    sub1: { name: "1-Asosiy mutaxassislik fani", max: 93.0, mult: 3.1, isLang: false },
    sub2: { name: "2-Asosiy mutaxassislik fani", max: 63.0, mult: 2.1, isLang: false }
  },
  math_physics: {
    title: "Matematika va Fizika",
    sub1: { name: "Matematika", max: 93.0, mult: 3.1, isLang: false },
    sub2: { name: "Fizika", max: 63.0, mult: 2.1, isLang: false }
  },
  bio_chem: {
    title: "Biologiya va Kimyo",
    sub1: { name: "Biologiya", max: 93.0, mult: 3.1, isLang: false },
    sub2: { name: "Kimyo", max: 63.0, mult: 2.1, isLang: false }
  },
  math_foreign: {
    title: "Matematika va Chet tili",
    sub1: { name: "Matematika", max: 93.0, mult: 3.1, isLang: false },
    sub2: { name: "Chet tili (Ingliz/Nemis/Fransuz)", max: 63.0, mult: 2.1, isLang: true }
  },
  history_law: {
    title: "Tarix va Huquq",
    sub1: { name: "Tarix", max: 93.0, mult: 3.1, isLang: false },
    sub2: { name: "Huquqshunoslik", max: 63.0, mult: 2.1, isLang: false }
  },
  history_foreign: {
    title: "Tarix va Chet tili",
    sub1: { name: "Tarix", max: 93.0, mult: 3.1, isLang: false },
    sub2: { name: "Chet tili (Ingliz/Nemis/Fransuz)", max: 63.0, mult: 2.1, isLang: true }
  },
  lang_foreign: {
    title: "Ona tili va Chet tili",
    sub1: { name: "Ona tili va adabiyot", max: 93.0, mult: 3.1, isLang: false },
    sub2: { name: "Chet tili (Ingliz/Nemis/Fransuz)", max: 63.0, mult: 2.1, isLang: true }
  },
  lang_history: {
    title: "Ona tili va Tarix",
    sub1: { name: "Ona tili va adabiyot", max: 93.0, mult: 3.1, isLang: false },
    sub2: { name: "Tarix", max: 63.0, mult: 2.1, isLang: false }
  },
  chem_physics: {
    title: "Kimyo va Fizika",
    sub1: { name: "Kimyo", max: 93.0, mult: 3.1, isLang: false },
    sub2: { name: "Fizika", max: 63.0, mult: 2.1, isLang: false }
  },
  math_geo: {
    title: "Matematika va Geografiya",
    sub1: { name: "Matematika", max: 93.0, mult: 3.1, isLang: false },
    sub2: { name: "Geografiya", max: 63.0, mult: 2.1, isLang: false }
  },
  bio_lang: {
    title: "Biologiya va Ona tili",
    sub1: { name: "Biologiya", max: 93.0, mult: 3.1, isLang: false },
    sub2: { name: "Ona tili va adabiyot", max: 63.0, mult: 2.1, isLang: false }
  },
  creative_arts: {
    title: "Kasbiy (Ijodiy) imtihon",
    sub1: { name: "Kasbiy (Ijodiy) imtihon 1", max: 93.0, mult: 3.1, isLang: false },
    sub2: { name: "Kasbiy (Ijodiy) imtihon 2", max: 63.0, mult: 2.1, isLang: false }
  },
  pedagogy_math: {
    title: "Matematika va Pedagogika",
    sub1: { name: "Matematika", max: 93.0, mult: 3.1, isLang: false },
    sub2: { name: "Pedagogika / Kasbiy fan", max: 63.0, mult: 2.1, isLang: false }
  },
  pedagogy_lang: {
    title: "Ona tili va Pedagogika",
    sub1: { name: "Ona tili va adabiyot", max: 93.0, mult: 3.1, isLang: false },
    sub2: { name: "Pedagogika / Kasbiy fan", max: 63.0, mult: 2.1, isLang: false }
  }
};

let activeScoreMode = 'quick'; // 'quick' | 'subjects'

/**
 * Switch between Quick Score Slider and Detailed Subject/Certificate Calculator
 */
function switchScoreMode(mode) {
  activeScoreMode = mode;
  const quickBtn = document.getElementById('calcModeQuickBtn');
  const subjBtn = document.getElementById('calcModeSubjectsBtn');
  const quickBox = document.getElementById('scoreModeQuick');
  const subjBox = document.getElementById('scoreModeSubjects');

  if (mode === 'quick') {
    if (quickBtn) {
      quickBtn.className = "py-2 rounded-lg text-white bg-brand-indigo shadow-md shadow-indigo-600/30 transition-all cursor-pointer flex items-center justify-center gap-1.5 font-bold";
    }
    if (subjBtn) {
      subjBtn.className = "py-2 rounded-lg text-gray-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5 font-medium";
    }
    if (quickBox) quickBox.classList.remove('hidden');
    if (subjBox) subjBox.classList.add('hidden');
  } else {
    if (quickBtn) {
      quickBtn.className = "py-2 rounded-lg text-gray-400 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5 font-medium";
    }
    if (subjBtn) {
      subjBtn.className = "py-2 rounded-lg text-white bg-gradient-to-r from-amber-500 to-amber-600 shadow-md shadow-amber-600/30 transition-all cursor-pointer flex items-center justify-center gap-1.5 font-bold";
    }
    if (quickBox) quickBox.classList.add('hidden');
    if (subjBox) subjBox.classList.remove('hidden');

    updateSubjectCalculatorUI();
    calculateSubjectsAndCertificates();
  }
  const parentBox = document.getElementById('scoreModeQuick')?.parentElement;
  if (window.safeInitLucide && parentBox) window.safeInitLucide(parentBox);
}
window.switchScoreMode = switchScoreMode;

/**
 * Handle subject block dropdown switch
 */
function handleSubjectChange() {
  const select = document.getElementById('subjectBlockSelect');
  if (select) {
    currentSelectedSubject = select.value;
    updateSubjectCalculatorUI();
    if (activeScoreMode === 'subjects') {
      calculateSubjectsAndCertificates();
    } else {
      calculatePrognosis();
    }
  }
}
window.handleSubjectChange = handleSubjectChange;

/**
 * Updates names, labels, and certificate options of 1st and 2nd subjects based on selected block
 */
function updateSubjectCalculatorUI() {
  const cfg = SUBJECT_CONFIGS[currentSelectedSubject] || SUBJECT_CONFIGS.math_physics;
  
  const sub1Label = document.getElementById('calcSub1Name');
  const sub2Label = document.getElementById('calcSub2Name');
  const sub1CertSelect = document.getElementById('calcSub1Cert');
  const sub2CertSelect = document.getElementById('calcSub2Cert');

  if (sub1Label) sub1Label.innerText = cfg.sub1.name;
  if (sub2Label) sub2Label.innerText = cfg.sub2.name;

  // Populate Sub 1 Certificate Options (Dynamic based on whether subject is foreign language)
  if (sub1CertSelect) {
    const curVal = sub1CertSelect.value;
    sub1CertSelect.innerHTML = cfg.sub1.isLang ? getLanguageCertOptions(93.0) : getGeneralCertOptions(93.0);
    if ([...sub1CertSelect.options].some(o => o.value === curVal)) {
      sub1CertSelect.value = curVal;
    } else {
      sub1CertSelect.value = 'none';
    }
  }

  // Populate Sub 2 Certificate Options (Dynamic based on whether subject is foreign language)
  if (sub2CertSelect) {
    const curVal = sub2CertSelect.value;
    sub2CertSelect.innerHTML = cfg.sub2.isLang ? getLanguageCertOptions(63.0) : getGeneralCertOptions(63.0);
    if ([...sub2CertSelect.options].some(o => o.value === curVal)) {
      sub2CertSelect.value = curVal;
    } else {
      sub2CertSelect.value = 'none';
    }
  }

  toggleCertOrScoreInputs();
}
window.updateSubjectCalculatorUI = updateSubjectCalculatorUI;

function getGeneralCertOptions(maxScore = 93.0) {
  const is93 = maxScore === 93.0;
  const bScore = is93 ? '79.1' : '53.6';
  const cScore = is93 ? '65.1' : '44.1';
  return `
    <option value="none">Sertifikatim yo'q (Test savollari bo'yicha)</option>
    <option value="milliy_a">Milliy sertifikat (A+, A) — 100% Maksimal ball (${maxScore.toFixed(1)} ball)</option>
    <option value="milliy_b">Milliy sertifikat (B+, B) — 85% Proporsional ball (${bScore} ball)</option>
    <option value="milliy_c">Milliy sertifikat (C+, C) — 70% Proporsional ball (${cScore} ball)</option>
  `;
}

function getLanguageCertOptions(maxScore = 93.0) {
  return `
    <option value="none">Sertifikatim yo'q (Test savollari bo'yicha)</option>
    <option value="ielts_max">IELTS 5.5 - 9.0 (100% Maksimal ball — ${maxScore.toFixed(1)} ball)</option>
    <option value="cefr_b2">CEFR / Milliy B2, C1 (100% Maksimal ball — ${maxScore.toFixed(1)} ball)</option>
    <option value="toefl_max">TOEFL iBT 72+ (100% Maksimal ball — ${maxScore.toFixed(1)} ball)</option>
  `;
}

function toggleCertOrScoreInputs() {
  const sub1Cert = document.getElementById('calcSub1Cert');
  const sub1QuestionsBox = document.getElementById('calcSub1QuestionsBox');
  if (sub1Cert && sub1QuestionsBox) {
    if (sub1Cert.value === 'none') {
      sub1QuestionsBox.classList.remove('hidden');
    } else {
      sub1QuestionsBox.classList.add('hidden');
    }
  }

  const sub2Cert = document.getElementById('calcSub2Cert');
  const sub2QuestionsBox = document.getElementById('calcSub2QuestionsBox');
  if (sub2Cert && sub2QuestionsBox) {
    if (sub2Cert.value === 'none') {
      sub2QuestionsBox.classList.remove('hidden');
    } else {
      sub2QuestionsBox.classList.add('hidden');
    }
  }
}
window.toggleCertOrScoreInputs = toggleCertOrScoreInputs;

/**
 * Main Calculation Engine for Subject-by-Subject and Certificates
 */
function calculateSubjectsAndCertificates() {
  toggleCertOrScoreInputs();
  const cfg = SUBJECT_CONFIGS[currentSelectedSubject] || SUBJECT_CONFIGS.math_physics;

  // 1. First main subject (Max: 93.0)
  const sub1Cert = document.getElementById('calcSub1Cert') ? document.getElementById('calcSub1Cert').value : 'none';
  const sub1CorrectInput = document.getElementById('calcSub1Correct');
  let sub1Score = 0;

  if (sub1Cert === 'none') {
    let correct = parseFloat(sub1CorrectInput ? sub1CorrectInput.value : 0) || 0;
    if (correct > 30) correct = 30;
    if (correct < 0) correct = 0;
    sub1Score = Math.round(correct * 3.1 * 10) / 10;
  } else if (sub1Cert === 'milliy_a' || sub1Cert === 'ielts_max' || sub1Cert === 'cefr_b2' || sub1Cert === 'toefl_max') {
    sub1Score = 93.0; // 100%
  } else if (sub1Cert === 'milliy_b') {
    sub1Score = 79.1; // 85%
  } else if (sub1Cert === 'milliy_c') {
    sub1Score = 65.1; // 70%
  }

  const sub1Display = document.getElementById('calcSub1ScoreDisplay');
  if (sub1Display) sub1Display.innerText = sub1Score.toFixed(1) + ' / 93.0 ball';

  // 2. Second main subject (Max: 63.0)
  const sub2Cert = document.getElementById('calcSub2Cert') ? document.getElementById('calcSub2Cert').value : 'none';
  const sub2CorrectInput = document.getElementById('calcSub2Correct');
  let sub2Score = 0;

  if (sub2Cert === 'none') {
    let correct = parseFloat(sub2CorrectInput ? sub2CorrectInput.value : 0) || 0;
    if (correct > 30) correct = 30;
    if (correct < 0) correct = 0;
    sub2Score = Math.round(correct * 2.1 * 10) / 10;
  } else if (sub2Cert === 'milliy_a' || sub2Cert === 'ielts_max' || sub2Cert === 'cefr_b2' || sub2Cert === 'toefl_max') {
    sub2Score = 63.0; // 100%
  } else if (sub2Cert === 'milliy_b') {
    sub2Score = 53.6; // 85%
  } else if (sub2Cert === 'milliy_c') {
    sub2Score = 44.1; // 70%
  }

  const sub2Display = document.getElementById('calcSub2ScoreDisplay');
  if (sub2Display) sub2Display.innerText = sub2Score.toFixed(1) + ' / 63.0 ball';

  // 3. Compulsory subjects (Each max: 11.0, Total max: 33.0)
  // Ona tili
  const compLangCert = document.getElementById('calcCompLangCert') ? document.getElementById('calcCompLangCert').checked : false;
  const compLangInput = document.getElementById('calcCompLangCorrect');
  let compLangScore = 0;
  if (compLangCert) {
    compLangScore = 11.0;
  } else {
    let c = parseFloat(compLangInput ? compLangInput.value : 0) || 0;
    if (c > 10) c = 10;
    if (c < 0) c = 0;
    compLangScore = Math.round(c * 1.1 * 10) / 10;
  }

  // Matematika (majburiy)
  const compMathCert = document.getElementById('calcCompMathCert') ? document.getElementById('calcCompMathCert').checked : false;
  const compMathInput = document.getElementById('calcCompMathCorrect');
  let compMathScore = 0;
  if (compMathCert) {
    compMathScore = 11.0;
  } else {
    let c = parseFloat(compMathInput ? compMathInput.value : 0) || 0;
    if (c > 10) c = 10;
    if (c < 0) c = 0;
    compMathScore = Math.round(c * 1.1 * 10) / 10;
  }

  // O'zbekiston tarixi (majburiy)
  const compHistCert = document.getElementById('calcCompHistCert') ? document.getElementById('calcCompHistCert').checked : false;
  const compHistInput = document.getElementById('calcCompHistCorrect');
  let compHistScore = 0;
  if (compHistCert) {
    compHistScore = 11.0;
  } else {
    let c = parseFloat(compHistInput ? compHistInput.value : 0) || 0;
    if (c > 10) c = 10;
    if (c < 0) c = 0;
    compHistScore = Math.round(c * 1.1 * 10) / 10;
  }

  const compTotal = Math.round((compLangScore + compMathScore + compHistScore) * 10) / 10;
  const compDisplay = document.getElementById('calcCompScoreDisplay');
  if (compDisplay) compDisplay.innerText = compTotal.toFixed(1) + ' / 33.0 ball';

  // Total Computed Score
  const totalScore = Math.round((sub1Score + sub2Score + compTotal) * 10) / 10;
  const totalDisplay = document.getElementById('calcTotalScoreSummary');
  if (totalDisplay) totalDisplay.innerText = totalScore.toFixed(1) + ' ball';

  // Sync to main application score and recalculate university cutoffs
  currentScore = totalScore;
  const scoreInput = document.getElementById('scoreInput');
  const scoreRange = document.getElementById('scoreRange');
  if (scoreInput) scoreInput.value = currentScore;
  if (scoreRange) scoreRange.value = currentScore;

  calculatePrognosis();
}
window.calculateSubjectsAndCertificates = calculateSubjectsAndCertificates;

/**
 * Handle privilege checkboxes with authentication check
 */
function handlePrivilegeToggle(el) {
  calculatePrognosis();
}
window.handlePrivilegeToggle = handlePrivilegeToggle;

/**
 * Save calculated score directly to applicant's logged-in profile
 */
function saveCalculatedScoreToProfile() {
  if (window.requireAuth && !window.requireAuth("Ballni profilingizga saqlash uchun avval ro'yxatdan o'ting!")) {
    return;
  }
  const user = window.getCurrentUser ? window.getCurrentUser() : null;
  if (!user) {
    if (window.openLoginModal) window.openLoginModal('login');
    return;
  }

  user.testScore = currentScore;
  localStorage.setItem('sc_current_user', JSON.stringify(user));

  // Also update registered users db
  let db = JSON.parse(localStorage.getItem('sc_users_db') || '[]');
  const idx = db.findIndex(u => u.username && u.username.toLowerCase() === (user.username || '').toLowerCase());
  if (idx !== -1) {
    db[idx].testScore = currentScore;
    localStorage.setItem('sc_users_db', JSON.stringify(db));
  }

  if (window.showToast) {
    window.showToast("Muvaffaqiyatli saqlandi!", `Hisoblangan ${currentScore} ball shaxsiy profilingizga saqlandi.`);
  }
}
window.saveCalculatedScoreToProfile = saveCalculatedScoreToProfile;

/**
 * Filter tabs: 'all', 'grant', 'contract', 'my5'
 */
function setPrognosisTab(tab) {
  
  progActiveTab = tab;
  
  const tabs = ['all', 'grant', 'contract', 'masofaviy', 'my5'];
  tabs.forEach(t => {
    const btn = document.getElementById(`progTab_${t}`);
    if (!btn) return;
    if (t === tab) {
      btn.className = "px-3 py-1.5 rounded-lg text-xs font-semibold bg-brand-indigo text-white shadow-sm transition-all whitespace-nowrap cursor-pointer";
    } else if (t === 'my5') {
      btn.className = "px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/10 text-amber-300 hover:text-amber-200 transition-all whitespace-nowrap flex items-center gap-1 border border-amber-500/20 cursor-pointer";
    } else {
      btn.className = "px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all whitespace-nowrap flex items-center gap-1 cursor-pointer";
    }
  });

  calculatePrognosis();
}
window.setPrognosisTab = setPrognosisTab;

/**
 * Live search and region filter handler
 */
let progFilterDebounceTimer = null;
function handlePrognosisFilters(immediate = false) {
  const searchInput = document.getElementById('progUnivSearch');
  const regionSelect = document.getElementById('progRegionFilter');
  const clearBtn = document.getElementById('progClearSearchBtn');

  if (searchInput) {
    progSearchQuery = (searchInput.value || '').trim().toLowerCase();
    if (clearBtn) {
      if (progSearchQuery.length > 0) {
        clearBtn.classList.remove('hidden');
      } else {
        clearBtn.classList.add('hidden');
      }
    }
  }

  if (regionSelect) {
    progRegion = regionSelect.value || 'all';
  }

  if (progFilterDebounceTimer) clearTimeout(progFilterDebounceTimer);
  if (immediate) {
    calculatePrognosis();
  } else {
    progFilterDebounceTimer = setTimeout(calculatePrognosis, 60);
  }
}
window.handlePrognosisFilters = handlePrognosisFilters;

/**
 * Clear university search input
 */
function clearPrognosisSearch() {
  const searchInput = document.getElementById('progUnivSearch');
  const clearBtn = document.getElementById('progClearSearchBtn');
  if (searchInput) searchInput.value = '';
  if (clearBtn) clearBtn.classList.add('hidden');
  progSearchQuery = '';
  calculatePrognosis();
}
window.clearPrognosisSearch = clearPrognosisSearch;

/**
 * Toggle university in user's Top 5 choices (Official DTM 5 OTM selection limit)
 */
function toggleTarget5Univ(univId) {
  if (window.requireAuth && !window.requireAuth("5 ta OTMni saqlash uchun avval ro'yxatdan o'ting!")) {
    return;
  }
  const index = my5SelectedUnivIds.indexOf(univId);

  if (index > -1) {
    my5SelectedUnivIds.splice(index, 1);
    if (window.showToast) {
      window.showToast("5 talik ro'yxatdan chiqarildi", "info");
    }
  } else {
    const isPro = window.hasActiveProAccess ? window.hasActiveProAccess() : false;
    const maxFreeSlots = isPro ? 5 : 2;
    if (my5SelectedUnivIds.length >= maxFreeSlots) {
      if (!isPro) {
        if (window.showToast) {
          window.showToast("Compass PRO talab qilinadi", "Bepul tarifda 2 tagacha OTM tanlash mumkin. To'liq 5 talik strategiya uchun PRO faollashtiring!", true);
        }
        if (typeof openProAnalysisModal === 'function') openProAnalysisModal();
        return;
      }
      if (window.showToast) {
        window.showToast("Maksimal 5 ta OTM tanlashingiz mumkin (DTM qoidasi)", "alert", true);
      }
      return;
    }
    my5SelectedUnivIds.push(univId);
    if (window.showToast) {
      window.showToast(`5 talikka qo'shildi (#${my5SelectedUnivIds.length})!`, "Tanlovingiz muvaffaqiyatli saqlandi.");
    }
  }

  localStorage.setItem('sc_target_5_univs', JSON.stringify(my5SelectedUnivIds));
  localStorage.setItem('sc_saved_univs', JSON.stringify(my5SelectedUnivIds));
  if (typeof savedUnivIds !== 'undefined') {
    savedUnivIds = [...my5SelectedUnivIds];
  }
  if (window.updateSavedBadge) window.updateSavedBadge();
  if (window.renderSavedDrawer) window.renderSavedDrawer();
  calculatePrognosis();
}
window.toggleTarget5Univ = toggleTarget5Univ;

/**
 * Core probability calculation algorithm and dynamic render
 */
function calculatePrognosis() {
  const container = document.getElementById('predictionResultsList');
  const displayEl = document.getElementById('effectiveScoreDisplay');
  if (!container && !displayEl) return;

  const armyEl = document.getElementById('privilegeArmy');
  const hasArmy = armyEl ? armyEl.checked : false;

  // Effective score calculation:
  // Exactly equal to currentScore unless specific percentage privileges (e.g. +50% military recommendation) are selected
  let score = currentScore;
  if (hasArmy) {
    score = Math.min(189.0, score * 1.5);
  }
  effectiveScore = Math.round(score * 10) / 10;
  if (displayEl) displayEl.innerText = effectiveScore.toFixed(1) + ' ball';

  // Synchronize the total score summary display in the calculator as well
  const totalDisplay = document.getElementById('calcTotalScoreSummary');
  if (totalDisplay && activeScoreMode === 'quick') {
    totalDisplay.innerText = currentScore.toFixed(1) + ' ball';
  }

  const t = window.getTranslation || (k => k);

  // Status badge update
  const statusEl = document.getElementById('qualificationStatus');
  if (statusEl) {
    if (effectiveScore >= 165) {
      statusEl.className = "text-xs font-bold px-2.5 py-0.5 rounded-full bg-brand-emerald/20 text-brand-emerald border border-brand-emerald/30";
      statusEl.innerText = t('prog_status_grant') || "Davlat Granti";
    } else if (effectiveScore >= 130) {
      statusEl.className = "text-xs font-bold px-2.5 py-0.5 rounded-full bg-brand-indigo/20 text-brand-indigoLight border border-brand-indigo/30";
      statusEl.innerText = t('prog_status_contract') || "To'lov-Kontrakt";
    } else if (effectiveScore >= 95) {
      statusEl.className = "text-xs font-bold px-2.5 py-0.5 rounded-full bg-brand-amber/20 text-brand-amber border border-brand-amber/30";
      statusEl.innerText = t('prog_status_super') || "Tabaqalashtirilgan (Super)";
    } else {
      statusEl.className = "text-xs font-bold px-2.5 py-0.5 rounded-full bg-brand-rose/20 text-brand-rose border border-brand-rose/30";
      statusEl.innerText = t('prog_status_low') || "Minimal ball yetarli emas";
    }
  }

  // Update Top 5 counter badge
  const my5Badge = document.getElementById('progMy5CounterBadge');
  if (my5Badge) {
    my5Badge.innerText = `${my5SelectedUnivIds.length}/5`;
  }

  const db = (typeof UNIVERSITIES_DATABASE !== 'undefined' && Array.isArray(UNIVERSITIES_DATABASE) && UNIVERSITIES_DATABASE.length > 0)
    ? UNIVERSITIES_DATABASE
    : ((typeof window !== 'undefined' && window.UNIVERSITIES_DATABASE && window.UNIVERSITIES_DATABASE.length > 0)
        ? window.UNIVERSITIES_DATABASE
        : (typeof DEFAULT_UNIVERSITIES_DATABASE !== 'undefined' ? DEFAULT_UNIVERSITIES_DATABASE : []));

  if (!db || db.length === 0) return;

  function cleanStr(s) {
    return (s || '').toLowerCase().replace(/['`’‘]/g, '').trim();
  }

  // 1. Filter by subject
  let matchedUnivs = [];
  if (!currentSelectedSubject || currentSelectedSubject === 'all') {
    matchedUnivs = [...db];
  } else {
    matchedUnivs = db.filter(u => u.subjects && u.subjects.includes(currentSelectedSubject));
    // If no university specifically matches subject code, fallback to all so 0 is never returned
    if (matchedUnivs.length === 0) {
      matchedUnivs = [...db];
    }
  }

  // Update total subject matches count
  const countEl = document.getElementById('progUnivCount');
  if (countEl) countEl.innerText = matchedUnivs.length;

  // 2. Filter by Region if selected
  if (progRegion !== 'all') {
    const cleanReg = cleanStr(progRegion);
    matchedUnivs = matchedUnivs.filter(u => {
      const uReg = cleanStr(u.region);
      return uReg === cleanReg || uReg.includes(cleanReg) || cleanReg.includes(uReg);
    });
  }

  // 3. Filter by search query
  if (progSearchQuery) {
    const cleanQuery = cleanStr(progSearchQuery);
    matchedUnivs = matchedUnivs.filter(u => 
      cleanStr(u.name).includes(cleanQuery) ||
      cleanStr(u.shortName).includes(cleanQuery) ||
      cleanStr(u.direction).includes(cleanQuery) ||
      (Array.isArray(u.faculties) && cleanStr(u.faculties.map(f => f.name).join(' ')).includes(cleanQuery)) ||
      (u.code && u.code.includes(cleanQuery))
    );
  }

  // 4. Compute probability metrics for each
  const computedList = matchedUnivs.map(univ => {
    let grantDiff = effectiveScore - (univ.grantScore !== undefined ? univ.grantScore : univ.minGrant);
    let grantChance = 0;
    if (grantDiff >= 10) grantChance = 96;
    else if (grantDiff >= 0) grantChance = Math.min(94, 60 + Math.round(grantDiff * 3.4));
    else if (grantDiff >= -10) grantChance = Math.max(10, 50 + Math.round(grantDiff * 4));
    else grantChance = Math.max(3, 10 + Math.round(grantDiff));

    let contractDiff = effectiveScore - (univ.contractScore !== undefined ? univ.contractScore : univ.minContract);
    let contractChance = 0;
    if (contractDiff >= 8) contractChance = 99;
    else if (contractDiff >= 0) contractChance = Math.min(98, 70 + Math.round(contractDiff * 3.5));
    else if (contractDiff >= -12) contractChance = Math.max(15, 60 + Math.round(contractDiff * 4));
    else contractChance = Math.max(5, 15 + Math.round(contractDiff));

    return {
      ...univ,
      grantChance,
      contractChance
    };
  });

  // 5. Filter by active tab
  let finalList = computedList;
  if (progActiveTab === 'grant') {
    finalList = computedList.filter(u => u.grantChance >= 50);
    // If strict 50% gives 0, show top grant chances
    if (finalList.length === 0) {
      finalList = [...computedList].sort((a, b) => b.grantChance - a.grantChance).slice(0, 5);
    }
  } else if (progActiveTab === 'contract') {
    finalList = computedList.filter(u => u.contractChance >= 60);
    if (finalList.length === 0) {
      finalList = [...computedList].sort((a, b) => b.contractChance - a.contractChance).slice(0, 5);
    }
  } else if (progActiveTab === 'my5') {
    finalList = computedList.filter(u => my5SelectedUnivIds.includes(u.id));
    // Sort in order of selection
    finalList.sort((a, b) => my5SelectedUnivIds.indexOf(a.id) - my5SelectedUnivIds.indexOf(b.id));
  }

  // Update active count text
  const activeCountEl = document.getElementById('progActiveCountText');
  if (activeCountEl) {
    activeCountEl.innerText = `Ko'rsatilmoqda: ${finalList.length} ta OTM`;
  }

  if (!container) return;
  container.innerHTML = '';

  // Handle empty state for "My 5 choices" tab
  if (progActiveTab === 'my5' && finalList.length === 0) {
    container.innerHTML = `
      <div class="p-8 text-center text-gray-400 glass-card rounded-2xl border border-dashed border-white/10 space-y-3">
        <div class="w-12 h-12 mx-auto rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
          <i data-lucide="check-square" class="w-6 h-6"></i>
        </div>
        <h4 class="font-bold text-white text-sm">${t('prog_my5_empty_title')}</h4>
        <p class="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">${t('prog_my5_empty_desc')}</p>
        <button onclick="setPrognosisTab('all')" class="px-4 py-2 rounded-xl bg-brand-indigo hover:bg-indigo-600 text-xs font-semibold text-white transition-all cursor-pointer">
          Barcha OTMlarni ko'rish va tanlash
        </button>
      </div>
    `;
    if (window.safeInitLucide) window.safeInitLucide(container);
    return;
  }

  // Handle general empty state
  if (finalList.length === 0) {
    container.innerHTML = `
      <div class="p-8 text-center text-gray-400 glass-card rounded-2xl border border-white/5 space-y-3">
        <div class="w-10 h-10 mx-auto rounded-xl bg-white/5 text-gray-400 flex items-center justify-center">
          <i data-lucide="search-x" class="w-5 h-5"></i>
        </div>
        <p class="text-xs text-gray-300">Belgilangan mezonlar bo'yicha mos OTM topilmadi.</p>
        <div class="flex justify-center gap-2">
          <button onclick="clearPrognosisSearch(); setPrognosisTab('all');" class="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs text-white transition-all cursor-pointer">
            Filtrlarni tozalash
          </button>
        </div>
      </div>
    `;
    if (window.safeInitLucide) window.safeInitLucide(container);
    return;
  }

  const savedUnivIds = window.getSavedUnivIds ? window.getSavedUnivIds() : [];
  const isPro = window.hasActiveProAccess ? window.hasActiveProAccess() : false;
  const FREE_PROGNOSIS_LIMIT = 5;
  const isGatedList = !isPro && progActiveTab !== 'my5' && finalList.length > FREE_PROGNOSIS_LIMIT;
  const visibleList = isGatedList ? finalList.slice(0, FREE_PROGNOSIS_LIMIT) : finalList;
  const lockedCount = isGatedList ? (finalList.length - FREE_PROGNOSIS_LIMIT) : 0;

  if (activeCountEl) {
    activeCountEl.innerText = isGatedList
      ? `Ko'rsatilmoqda: ${FREE_PROGNOSIS_LIMIT} / ${finalList.length} ta OTM (qolgani PRO'da)`
      : `Ko'rsatilmoqda: ${finalList.length} ta OTM`;
  }

  const fragment = document.createDocumentFragment();

  // Render university prognosis cards
  visibleList.forEach(univ => {
    const isTarget5 = my5SelectedUnivIds.includes(univ.id);
    const targetRank = isTarget5 ? (my5SelectedUnivIds.indexOf(univ.id) + 1) : null;

    const grantColor = univ.grantChance >= 70 
      ? 'text-brand-emerald bg-emerald-500' 
      : (univ.grantChance >= 40 ? 'text-brand-amber bg-amber-500' : 'text-gray-400 bg-gray-600');
    
    const contractColor = univ.contractChance >= 70 
      ? 'text-brand-indigoLight bg-indigo-500' 
      : (univ.contractChance >= 40 ? 'text-brand-amber bg-amber-500' : 'text-brand-rose bg-rose-500');

    const card = document.createElement('div');
    card.className = `p-3.5 sm:p-4 rounded-2xl transition-all space-y-3 border ${
      isTarget5 
        ? 'bg-amber-500/[0.04] border-amber-500/30 shadow-lg shadow-amber-500/5' 
        : 'bg-white/[0.03] border-white/5 hover:border-brand-indigo/30'
    }`;
    
    card.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <div class="flex items-center gap-3">
          ${window.renderUnivThumbHtml
            ? window.renderUnivThumbHtml(
                univ,
                'w-11 h-11 rounded-xl',
                isTarget5 ? `<span class="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-amber-500 text-black font-extrabold text-[10px] flex items-center justify-center shadow z-10">#${targetRank}</span>` : ''
              )
            : `<div class="w-10 h-10 rounded-xl bg-brand-card flex items-center justify-center font-bold text-xs text-white border border-white/10 font-mono relative flex-shrink-0">
                ${univ.shortName}
                ${isTarget5 ? `<span class="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-amber-500 text-black font-extrabold text-[10px] flex items-center justify-center shadow">#${targetRank}</span>` : ''}
              </div>`
          }
          <div>
            <div class="flex items-center gap-1.5">
              <h4 class="font-bold text-white text-sm hover:text-brand-indigoLight cursor-pointer transition-colors leading-snug" onclick="openUnivModal('${univ.id}')">
                ${univ.name}
              </h4>
            </div>
            <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-gray-400 mt-0.5">
              <span class="text-gray-300">${univ.region}</span>
              <span>•</span>
              <span>Kontrakt: <strong class="text-gray-200">${univ.avgContractCost}</strong> so'm</span>
            </div>
          </div>
        </div>

        <!-- Action Controls: Target 5 Toggle & Bookmark -->
        <div class="flex items-center gap-1 flex-shrink-0">
          <button 
            type="button" 
            onclick="toggleTarget5Univ('${univ.id}')" 
            title="${isTarget5 ? 'Tanlovdan chiqarish' : 'DTM 5 talik tanloviga qo\'shish'}"
            class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer ${
              isTarget5 
                ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20' 
                : 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-amber-300 border border-white/10'
            }"
          >
            <i data-lucide="${isTarget5 ? 'check-check' : 'plus'}" class="w-3.5 h-3.5"></i>
            <span class="hidden sm:inline">${isTarget5 ? `#${targetRank} ${t('prog_btn_in_my5')}` : t('prog_btn_add_my5')}</span>
          </button>

          <button 
            type="button" 
            onclick="toggleSaveUniv('${univ.id}')" 
            class="text-gray-400 hover:text-white p-1.5 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer" 
            title="Saqlab qo'yish"
          >
            <i data-lucide="bookmark" class="w-4 h-4 ${savedUnivIds.includes(univ.id) ? 'fill-brand-indigo text-brand-indigo' : ''}"></i>
          </button>
        </div>
      </div>

      <!-- Probability Bars -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5">
        <!-- Grant Chance -->
        <div class="p-2.5 rounded-xl bg-black/25 border border-white/5 space-y-1">
          <div class="flex justify-between items-center text-[11px]">
            <span class="text-gray-300 font-medium">${t('prog_grant_chance')}</span>
            <span class="font-mono font-bold ${grantColor.split(' ')[0]}">${univ.grantChance}%</span>
          </div>
          <div class="w-full bg-brand-slate h-1.5 rounded-full overflow-hidden">
            <div class="${grantColor.split(' ')[1]} h-full rounded-full transition-all duration-700" style="width: ${univ.grantChance}%"></div>
          </div>
          <div class="text-[10px] text-gray-500 flex justify-between">
            <span>${t('prog_cutoff_grant')} <strong class="text-gray-300 font-mono">${univ.minGrant}</strong></span>
            <span>${univ.grantChance >= 65 ? t('prog_high_chance') : t('prog_avg_chance')}</span>
          </div>
        </div>

        <!-- Contract Chance -->
        <div class="p-2.5 rounded-xl bg-black/25 border border-white/5 space-y-1">
          <div class="flex justify-between items-center text-[11px]">
            <span class="text-gray-300 font-medium">${t('prog_contract_chance')}</span>
            <span class="font-mono font-bold ${contractColor.split(' ')[0]}">${univ.contractChance}%</span>
          </div>
          <div class="w-full bg-brand-slate h-1.5 rounded-full overflow-hidden">
            <div class="${contractColor.split(' ')[1]} h-full rounded-full transition-all duration-700" style="width: ${univ.contractChance}%"></div>
          </div>
          <div class="text-[10px] text-gray-500 flex justify-between">
            <span>${t('prog_cutoff_contract')} <strong class="text-gray-300 font-mono">${univ.minContract}</strong></span>
            <span>${univ.contractChance >= 75 ? t('prog_guaranteed_chance') : t('prog_risky_chance')}</span>
          </div>
        </div>
      </div>
    `;

    fragment.appendChild(card);
  });

  if (isGatedList && lockedCount > 0) {
    const lockedPreview = finalList.slice(FREE_PROGNOSIS_LIMIT, FREE_PROGNOSIS_LIMIT + 2);
    const gateCard = document.createElement('div');
    gateCard.className = 'relative rounded-2xl overflow-hidden border border-amber-500/35 bg-gradient-to-b from-amber-500/10 to-brand-dark/95 p-5 space-y-4';
    gateCard.innerHTML = `
      <div class="space-y-2.5 blur-[4px] select-none pointer-events-none opacity-60">
        ${lockedPreview.map(u => `
          <div class="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
            <span class="font-bold text-white">${u.name}</span>
            <span class="font-mono text-brand-emerald">${u.grantChance}% grant • ${u.contractChance}% kontrakt</span>
          </div>
        `).join('')}
      </div>
      <div class="relative z-10 text-center space-y-2.5 pt-1">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-[11px] font-mono font-bold">
          🔒 Yana ${lockedCount} ta mos OTM & To'liq 5 talik Strategiya
        </span>
        <h4 class="text-sm sm:text-base font-extrabold text-white">Barcha ${finalList.length} ta mos OTM va Super-Kontrakt hisobini oching</h4>
        <p class="text-[11px] text-gray-300 max-w-md mx-auto">Compass PRO bilan barcha OTMlar reytingi, 5 ta xatosiz tanlov portfeli va PDF hisobotga ega bo'lasiz.</p>
        <button type="button" onclick="openProAnalysisModal()" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-extrabold text-xs hover:brightness-110 transition-all cursor-pointer shadow-lg shadow-amber-500/25">
          ⚡ Compass PRO bilan ochish
        </button>
      </div>
    `;
    fragment.appendChild(gateCard);
  }

  container.appendChild(fragment);
  if (window.safeInitLucide) window.safeInitLucide(container);
}
window.calculatePrognosis = calculatePrognosis;

// Initial execution & URL parameter support
function initPrognosisOnLoad() {
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const subjectParam = urlParams.get('subject');
    const univParam = urlParams.get('univ');
    const scoreParam = urlParams.get('score');

    if (scoreParam !== null && !isNaN(parseFloat(scoreParam))) {
      const parsedScore = Math.max(0, Math.min(189, Math.round(parseFloat(scoreParam) * 10) / 10));
      currentScore = parsedScore;
      const scoreInput = document.getElementById('scoreInput');
      const scoreRange = document.getElementById('scoreRange');
      if (scoreInput) scoreInput.value = parsedScore;
      if (scoreRange) scoreRange.value = parsedScore;
    }

    if (subjectParam) {
      const subjectSelect = document.getElementById('subjectBlockSelect');
      if (subjectSelect) {
        subjectSelect.value = subjectParam;
        currentSelectedSubject = subjectParam;
      }
    }

    if (typeof updateSubjectCalculatorUI === 'function') {
      updateSubjectCalculatorUI();
    }

    if (univParam && typeof UNIVERSITIES_DATABASE !== 'undefined') {
      const targetUniv = UNIVERSITIES_DATABASE.find(u => u.id === univParam);
      if (targetUniv) {
        const searchInput = document.getElementById('progUnivSearch') || document.getElementById('progSearchUniv');
        if (searchInput) {
          searchInput.value = targetUniv.shortName;
          progSearchQuery = targetUniv.shortName.toLowerCase();
        }
      }
    }

    if (urlParams.get('buyPro') === '1') {
      setTimeout(() => {
        if (typeof openProAnalysisModal === 'function') openProAnalysisModal();
      }, 250);
    }
  } catch (e) {
    console.error("Error reading URL parameters:", e);
  }

  calculatePrognosis();
}

if (document.readyState === 'loading') {
  document.addEventListener("DOMContentLoaded", initPrognosisOnLoad);
} else {
  initPrognosisOnLoad();
}


/**
 * Compass PRO Deep Analysis & Payment Flow (Monetization Feature)
 * Grounded in the 33-university DB with persistent activation, Telegram receipt verification & PDF print.
 */
let proStatusPollInterval = null;
let cachedProPrice = 29000;

function getProApiUrl(path) {
  if (typeof window !== 'undefined' && window.location && window.location.protocol.startsWith('http')) {
    return path;
  }
  return 'http://localhost:3000' + path;
}

function isProValid(pro) {
  if (!pro || pro.status !== 'active') return false;
  if (!pro.expiresAt) return true;
  return new Date(pro.expiresAt).getTime() > Date.now();
}

function getStoredProAccess() {
  try {
    const user = window.getCurrentUser ? window.getCurrentUser() : null;
    if (user && isProValid(user.pro)) return user.pro;
    const saved = JSON.parse(localStorage.getItem('sc_pro_access') || 'null');
    if (isProValid(saved)) return saved;
  } catch {}
  return null;
}

function saveProAccess(proObj) {
  if (!proObj) return;
  try {
    localStorage.setItem('sc_pro_access', JSON.stringify(proObj));
    const userStr = localStorage.getItem('sc_current_user');
    if (userStr) {
      const u = JSON.parse(userStr);
      u.pro = proObj;
      localStorage.setItem('sc_current_user', JSON.stringify(u));
    }
  } catch {}
}

async function syncProAccessFromServer() {
  try {
    const user = window.getCurrentUser ? window.getCurrentUser() : null;
    const lastOrder = JSON.parse(localStorage.getItem('sc_last_pro_order') || 'null');
    const params = new URLSearchParams();
    if (lastOrder && lastOrder.id) params.set('orderId', lastOrder.id);
    if (user && user.phone) params.set('phone', user.phone);
    if (user && user.username) params.set('username', user.username);
    if (user && user.telegramId) params.set('telegramId', user.telegramId);
    if (!params.toString()) return getStoredProAccess();

    const res = await fetch(getProApiUrl('/api/pro-orders/check-access?' + params.toString()));
    const data = await res.json();
    if (data && data.active && data.pro) {
      saveProAccess(data.pro);
      return data.pro;
    }
    if (data && data.active === false) {
      localStorage.removeItem('sc_pro_access');
      const userStr = localStorage.getItem('sc_current_user');
      if (userStr) {
        const u = JSON.parse(userStr);
        u.pro = null;
        localStorage.setItem('sc_current_user', JSON.stringify(u));
      }
      return null;
    }
  } catch {}
  return getStoredProAccess();
}

function computeProAnalysisData() {
  const db = (typeof UNIVERSITIES_DATABASE !== 'undefined' && Array.isArray(UNIVERSITIES_DATABASE)) ? UNIVERSITIES_DATABASE : [];
  const score = typeof effectiveScore !== 'undefined' ? effectiveScore : 145.5;
  const subj = typeof currentSelectedSubject !== 'undefined' ? currentSelectedSubject : 'all';

  let matched = (subj && subj !== 'all') ? db.filter(u => u.subjects && u.subjects.includes(subj)) : [...db];
  if (matched.length === 0) matched = [...db];

  const grantList = matched.filter(u => score >= (u.grantScore ?? u.minGrant)).sort((a, b) => (b.grantScore ?? b.minGrant) - (a.grantScore ?? a.minGrant));
  const contractList = matched.filter(u => score >= (u.contractScore ?? u.minContract) && score < (u.grantScore ?? u.minGrant)).sort((a, b) => (b.contractScore ?? b.minContract) - (a.contractScore ?? a.minContract));
  const safeDistList = matched.filter(u => u.distanceAvailable && score >= u.distanceScore);

  const dream = matched.find(u => (u.grantScore ?? u.minGrant) > score && (u.grantScore ?? u.minGrant) <= score + 14) || matched[0];
  const realGrant = grantList[0] || matched[1] || matched[0];
  const solidContract = contractList[0] || matched[2] || matched[0];
  const safeContract = contractList[1] || matched.find(u => (u.contractScore ?? u.minContract) <= score) || matched[3] || matched[0];
  const backupDist = safeDistList[0] || db.find(u => u.distanceAvailable) || matched[4] || matched[0];

  return { db, score, subj, matched, grantList, contractList, safeDistList, dream, realGrant, solidContract, safeContract, backupDist };
}

function parseBaseContractMillions(costStr) {
  const digits = String(costStr || '').replace(/[^\d]/g, '');
  if (!digits) return 10;
  const num = Number(digits);
  if (num > 100000) return num / 1e6;
  return num;
}

function estimateSuperContractHint(score, minContract, avgContractCost = '') {
  const diff = Number(minContract || 0) - Number(score || 0);
  const baseMln = parseBaseContractMillions(avgContractCost);
  const fmtMln = (mult) => ` (~${(baseMln * mult).toFixed(1)} mln)`;
  if (diff <= 0) return 'Oddiy kontrakt (1.0x)';
  if (diff <= 1.05) return `Super-kontrakt 1.5x${avgContractCost ? fmtMln(1.5) : ''}`;
  if (diff <= 2.05) return `Super-kontrakt 2.0x${avgContractCost ? fmtMln(2.0) : ''}`;
  if (diff <= 3.05) return `Super-kontrakt 2.5x${avgContractCost ? fmtMln(2.5) : ''}`;
  if (diff <= 4.05) return `Super-kontrakt 3.0x${avgContractCost ? fmtMln(3.0) : ''}`;
  return `Oshirilgan super-kontrakt${avgContractCost ? fmtMln(4.0) : ''}`;
}

function ensureProModalContainer() {
  let modal = document.getElementById('compassProModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'compassProModal';
    modal.className = "fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/80 backdrop-blur-md";
    document.body.appendChild(modal);
  }
  return modal;
}

function renderUnlockedProModal(modal, proInfo) {
  const data = computeProAnalysisData();
  const expiryText = proInfo && proInfo.expiresAt ? new Date(proInfo.expiresAt).toLocaleDateString('uz-UZ') : 'Faol';
  const strategyRows = [
    { tag: '1-ustuvor (Orzu)', badgeClass: 'text-amber-300', u: data.dream },
    { tag: '2-ustuvor (Real Grant)', badgeClass: 'text-brand-emerald', u: data.realGrant },
    { tag: '3-ustuvor (Kontrakt)', badgeClass: 'text-brand-indigoLight', u: data.solidContract },
    { tag: '4-ustuvor (Ishonchli)', badgeClass: 'text-brand-indigoLight', u: data.safeContract },
    { tag: '5-ustuvor (100% Zaxira)', badgeClass: 'text-brand-cyan', u: data.backupDist }
  ];

  const allTableRows = data.matched.slice(0, 15).map(u => {
    const g = u.grantScore ?? u.minGrant;
    const c = u.contractScore ?? u.minContract;
    let statusBadge = '';
    if (data.score >= g) statusBadge = '<span class="text-brand-emerald font-bold">Grant</span>';
    else if (data.score >= c) statusBadge = '<span class="text-brand-indigoLight font-bold">Kontrakt</span>';
    else statusBadge = `<span class="text-amber-300">${estimateSuperContractHint(data.score, c, u.avgContractCost)}</span>`;

    return `
      <tr class="border-b border-white/5 text-xs">
        <td class="py-2 pr-2 font-semibold text-white">${u.shortName || u.name}</td>
        <td class="py-2 px-2 font-mono text-brand-emerald">${g}</td>
        <td class="py-2 px-2 font-mono text-gray-300">${c}</td>
        <td class="py-2 px-2 text-gray-300">${u.avgContractCost || '-'}</td>
        <td class="py-2 pl-2">${statusBadge}</td>
      </tr>
    `;
  }).join('');

  modal.innerHTML = `
    <div class="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-card rounded-3xl p-6 sm:p-8 border border-brand-emerald/40 shadow-2xl space-y-5">
      <div class="flex items-start justify-between pb-4 border-b border-white/10">
        <div>
          <span class="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-brand-emerald/20 text-brand-emerald border border-brand-emerald/30">
            ✅ Compass PRO Faol • Muddat: ${expiryText}
          </span>
          <h3 class="text-xl font-extrabold text-white mt-2">To'liq Shaxsiy Qabul Strategiyasi (${data.score.toFixed(1)} ball)</h3>
        </div>
        <button type="button" onclick="closeProAnalysisModal()" class="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>
      </div>

      <div class="grid grid-cols-3 gap-3 text-center">
        <div class="p-3 rounded-2xl bg-brand-emerald/10 border border-brand-emerald/25">
          <div class="text-lg font-mono font-extrabold text-brand-emerald">${data.grantList.length} ta</div>
          <div class="text-[11px] text-gray-300">Grant imkoniyati</div>
        </div>
        <div class="p-3 rounded-2xl bg-brand-indigo/10 border border-brand-indigo/25">
          <div class="text-lg font-mono font-extrabold text-brand-indigoLight">${data.contractList.length} ta</div>
          <div class="text-[11px] text-gray-300">Kontrakt kafolati</div>
        </div>
        <div class="p-3 rounded-2xl bg-brand-cyan/10 border border-brand-cyan/25">
          <div class="text-lg font-mono font-extrabold text-brand-cyan">${data.safeDistList.length} ta</div>
          <div class="text-[11px] text-gray-300">Masofaviy zaxira</div>
        </div>
      </div>

      <div class="space-y-2 text-xs">
        <div class="font-bold text-white text-sm">Optimal 5 bosqichli PRO tanlov portfeli:</div>
        ${strategyRows.map(r => {
          const u = r.u;
          const g = u ? (u.grantScore ?? u.minGrant) : '-';
          const c = u ? (u.contractScore ?? u.minContract) : '-';
          return `
            <div class="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex flex-wrap justify-between items-center gap-2">
              <span><strong class="${r.badgeClass}">${r.tag}:</strong> ${u ? u.name : '-'} <span class="text-gray-400">(${u ? (u.avgContractCost || '-') : '-'})</span></span>
              <span class="font-mono text-gray-200">Grant: ${g} • Kontrakt: ${c}</span>
            </div>
          `;
        }).join('')}
      </div>

      <div class="space-y-2">
        <div class="font-bold text-white text-sm">Xavf matritsasi va super-kontrakt tahlili (TOP-${Math.min(15, data.matched.length)}):</div>
        <div class="overflow-x-auto rounded-2xl bg-black/30 border border-white/10 p-3">
          <table class="w-full text-left">
            <thead class="text-[10px] font-mono uppercase text-gray-400 border-b border-white/10">
              <tr>
                <th class="pb-2 pr-2">OTM</th>
                <th class="pb-2 px-2">Grant</th>
                <th class="pb-2 px-2">Kontrakt</th>
                <th class="pb-2 px-2">Narxi</th>
                <th class="pb-2 pl-2">Prognoz</th>
              </tr>
            </thead>
            <tbody>${allTableRows}</tbody>
          </table>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
        <button type="button" onclick="downloadProPdfReport()" class="px-5 py-3 rounded-xl bg-gradient-to-r from-brand-emerald to-teal-500 text-black font-extrabold text-xs hover:brightness-110 cursor-pointer flex items-center gap-2">
          <i data-lucide="printer" class="w-4 h-4"></i> PDF / Chop etish
        </button>
        <button type="button" onclick="closeProAnalysisModal()" class="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white cursor-pointer">
          Yopish
        </button>
      </div>
    </div>
  `;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.style.setProperty('display', 'flex', 'important');
  if (window.safeInitLucide) window.safeInitLucide(modal);
}

function downloadProPdfReport() {
  const data = computeProAnalysisData();
  const win = window.open('', '_blank', 'width=900,height=700');
  if (!win) {
    window.print();
    return;
  }
  const rows = data.matched.map((u, idx) => {
    const g = u.grantScore ?? u.minGrant;
    const c = u.contractScore ?? u.minContract;
    const status = data.score >= g ? 'Grant' : data.score >= c ? 'Kontrakt' : estimateSuperContractHint(data.score, c, u.avgContractCost);
    return `<tr><td>${idx + 1}</td><td>${u.name}</td><td>${g}</td><td>${c}</td><td>${u.avgContractCost || '-'}</td><td>${status}</td></tr>`;
  }).join('');

  win.document.write(`
    <!doctype html>
    <html lang="uz">
    <head>
      <meta charset="utf-8">
      <title>Compass PRO Strategik Hisobot (${data.score.toFixed(1)} ball)</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 28px; color: #111827; }
        h1 { font-size: 22px; margin-bottom: 4px; }
        .meta { color: #4b5563; font-size: 13px; margin-bottom: 18px; }
        .cards { display: flex; gap: 12px; margin-bottom: 18px; }
        .card { flex: 1; border: 1px solid #d1d5db; border-radius: 8px; padding: 12px; }
        table { width: 100%; border-collapse: collapse; font-size: 12px; }
        th, td { border: 1px solid #d1d5db; padding: 7px 8px; text-align: left; }
        th { background: #f3f4f6; }
      </style>
    </head>
    <body>
      <h1>StudentCompass PRO — Shaxsiy Qabul Strategiyasi</h1>
      <div class="meta">Ball: <b>${data.score.toFixed(1)} / 189.0</b> • Fan majmuasi: <b>${data.subj}</b> • Sana: ${new Date().toLocaleDateString('uz-UZ')}</div>
      <div class="cards">
        <div class="card"><b>Grant imkoniyati:</b> ${data.grantList.length} ta OTM</div>
        <div class="card"><b>Kontrakt kafolati:</b> ${data.contractList.length} ta OTM</div>
        <div class="card"><b>Masofaviy zaxira:</b> ${data.safeDistList.length} ta OTM</div>
      </div>
      <table>
        <thead><tr><th>#</th><th>OTM nomi</th><th>Grant</th><th>Kontrakt</th><th>Kontrakt narxi</th><th>Holat</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <script>window.onload = function() { window.print(); };<\/script>
    </body>
    </html>
  `);
  win.document.close();
}
window.downloadProPdfReport = downloadProPdfReport;

function renderProPaymentStep(order, botUrlOverride) {
  const modal = ensureProModalContainer();
  const botUrl = botUrlOverride || `https://t.me/studentcompass_bot?start=pro_${order.id}`;
  const priceText = Number(order.amount || cachedProPrice || 29000).toLocaleString('uz-UZ');

  modal.innerHTML = `
    <div class="relative w-full max-w-lg glass-card rounded-3xl p-6 sm:p-8 border border-amber-500/40 shadow-2xl space-y-5 text-center">
      <div class="w-14 h-14 mx-auto rounded-2xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
        <i data-lucide="credit-card" class="w-7 h-7"></i>
      </div>
      <div>
        <p class="text-[11px] font-mono text-amber-300">BUYURTMA ${order.id}</p>
        <h3 class="text-xl font-extrabold text-white mt-1">To'lovni amalga oshiring (${priceText} so'm)</h3>
        <p class="text-xs text-gray-400 mt-2">1) Kartaga pul o'tkazing → 2) Chekni Telegram botga yuboring → 3) PRO avtomatik ochiladi.</p>
      </div>
      <div id="proCardDetails" class="p-4 rounded-2xl bg-brand-slate border border-white/10 space-y-2">
        <div class="text-[10px] text-gray-400">Karta ma'lumoti</div>
        <div class="text-base font-mono font-bold text-white">Yuklanmoqda...</div>
      </div>
      <button type="button" id="proTelegramProofButton" class="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-extrabold text-sm hover:brightness-110 transition-all cursor-pointer flex items-center justify-center gap-2">
        <i data-lucide="send" class="w-4 h-4"></i> Chekni Telegram botga yuborish
      </button>
      <div id="proOrderStatus" class="text-xs text-gray-300 bg-white/5 px-3 py-2 rounded-xl border border-white/10">
        Tasdiqlanish holati: <strong class="text-amber-300">${order.status === 'checking' ? 'Administrator tekshirmoqda...' : 'Chek kutilmoqda'}</strong>
      </div>
      <div class="flex items-center justify-center gap-4 text-xs">
        <button type="button" onclick="checkProOrderNow('${order.id}')" class="text-brand-cyan hover:underline cursor-pointer">Holatni tekshirish</button>
        <button type="button" onclick="resetPendingProOrder()" class="text-gray-400 hover:text-amber-300 cursor-pointer">Yangi buyurtma</button>
        <button type="button" onclick="closeProAnalysisModal()" class="text-gray-400 hover:text-white cursor-pointer">Yopish</button>
      </div>
    </div>
  `;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.style.setProperty('display', 'flex', 'important');
  if (window.safeInitLucide) window.safeInitLucide(modal);

  fetch(getProApiUrl('/api/pro-settings'))
    .then(r => r.json())
    .then(settings => {
      const cardEl = document.getElementById('proCardDetails');
      if (!cardEl) return;
      if (settings.cardNumber) {
        const cleanCard = String(settings.cardNumber).replace(/\s+/g, '');
        const formatted = cleanCard.replace(/(.{4})/g, '$1 ').trim();
        cardEl.innerHTML = `
          <div class="text-[10px] text-gray-400 uppercase font-mono">To'lov kartasi</div>
          <div class="flex items-center justify-center gap-2">
            <span class="text-lg font-mono font-bold text-white tracking-wider">${formatted}</span>
            <button type="button" onclick="copyProCardNumber('${cleanCard}')" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-amber-300 cursor-pointer">Nusxalash</button>
          </div>
          <div class="text-xs text-amber-300 font-semibold">${settings.cardHolder || 'StudentCompass'}</div>
        `;
      } else {
        cardEl.innerHTML = `<div class="text-xs text-amber-300">Karta raqami administrator tomonidan sozlanmagan</div>`;
      }
    })
    .catch(() => {});

  const proofButton = document.getElementById('proTelegramProofButton');
  if (proofButton) {
    proofButton.addEventListener('click', () => {
      window.open(botUrl, '_blank');
    });
  }

  if (proStatusPollInterval) clearInterval(proStatusPollInterval);
  proStatusPollInterval = setInterval(() => {
    checkProOrderNow(order.id, true);
  }, 3000);
}

window.copyProCardNumber = function (cardNum) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(cardNum).then(() => {
      if (window.showToast) window.showToast('Nusxalandi', 'Karta raqami buferga olindi!');
    }).catch(() => {});
  }
};

window.resetPendingProOrder = function () {
  if (proStatusPollInterval) {
    clearInterval(proStatusPollInterval);
    proStatusPollInterval = null;
  }
  localStorage.removeItem('sc_last_pro_order');
  openProAnalysisModal();
};

async function checkProOrderNow(orderId, silent = false) {
  try {
    const statusRes = await fetch(getProApiUrl('/api/pro-orders/status?id=' + encodeURIComponent(orderId)));
    const statusData = await statusRes.json();
    if (!statusData.success || !statusData.order) return;

    const order = statusData.order;
    localStorage.setItem('sc_last_pro_order', JSON.stringify(order));
    const statusElement = document.getElementById('proOrderStatus');

    if (order.status === 'checking' && statusElement) {
      statusElement.innerHTML = 'Tasdiqlanish holati: <strong class="text-brand-cyan">Administrator chekingizni tekshirmoqda...</strong>';
    }
    if (order.status === 'active') {
      if (proStatusPollInterval) {
        clearInterval(proStatusPollInterval);
        proStatusPollInterval = null;
      }
      const proObj = {
        status: 'active',
        orderId: order.id,
        expiresAt: order.expiresAt,
        activatedAt: order.confirmedAt
      };
      saveProAccess(proObj);
      if (window.showToast) window.showToast('Compass PRO faol!', 'Shaxsiy strategik hisobotingiz ochildi.');
      const modal = ensureProModalContainer();
      renderUnlockedProModal(modal, proObj);
      return;
    }
    if (order.status === 'rejected') {
      if (proStatusPollInterval) {
        clearInterval(proStatusPollInterval);
        proStatusPollInterval = null;
      }
      if (statusElement) {
        statusElement.innerHTML = `<span class="text-brand-rose font-bold">Chek rad etildi (${order.rejectReason || 'aniq emas'}) — qayta yuboring</span>`;
      }
    } else if (!silent && window.showToast) {
      window.showToast('Holat yangilandi', order.status === 'checking' ? 'Chek tekshiruvda' : 'Hali chek kutilmoqda');
    }
  } catch {}
}
window.checkProOrderNow = checkProOrderNow;

async function openProAnalysisModal() {
  const modal = ensureProModalContainer();

  const existingPro = await syncProAccessFromServer();
  if (existingPro) {
    renderUnlockedProModal(modal, existingPro);
    return;
  }

  try {
    const lastOrder = JSON.parse(localStorage.getItem('sc_last_pro_order') || 'null');
    if (lastOrder && lastOrder.id && (lastOrder.status === 'pending' || lastOrder.status === 'checking')) {
      const sRes = await fetch(getProApiUrl('/api/pro-orders/status?id=' + encodeURIComponent(lastOrder.id)));
      const sData = await sRes.json();
      if (sData.success && sData.order) {
        localStorage.setItem('sc_last_pro_order', JSON.stringify(sData.order));
        if (sData.order.status === 'active') {
          const proObj = { status: 'active', orderId: sData.order.id, expiresAt: sData.order.expiresAt, activatedAt: sData.order.confirmedAt };
          saveProAccess(proObj);
          renderUnlockedProModal(modal, proObj);
          return;
        }
        if (sData.order.status === 'pending' || sData.order.status === 'checking') {
          renderProPaymentStep(sData.order);
          return;
        }
      }
    }
  } catch {}

  try {
    const setRes = await fetch(getProApiUrl('/api/pro-settings'));
    const setData = await setRes.json();
    if (setData && setData.price) cachedProPrice = Number(setData.price);
  } catch {}

  const data = computeProAnalysisData();
  const currentUser = window.getCurrentUser ? window.getCurrentUser() : null;
  const priceLabel = Number(cachedProPrice || 29000).toLocaleString('uz-UZ') + " so'm";

  modal.innerHTML = `
    <div class="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card rounded-3xl p-6 sm:p-8 border border-amber-500/40 shadow-2xl space-y-5">
      <div class="flex items-start justify-between pb-4 border-b border-white/10">
        <div>
          <span class="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
            ⚡ Compass PRO • Chuqurlashtirilgan AI Tahlil
          </span>
          <h3 class="text-xl font-extrabold text-white mt-2">Shaxsiy Qabul Strategiyasi Hisoboti (${data.score.toFixed(1)} ball)</h3>
        </div>
        <button type="button" onclick="closeProAnalysisModal()" class="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>
      </div>

      <div class="grid grid-cols-3 gap-3 text-center">
        <div class="p-3 rounded-2xl bg-brand-emerald/10 border border-brand-emerald/25">
          <div class="text-lg font-mono font-extrabold text-brand-emerald">${data.grantList.length} ta</div>
          <div class="text-[11px] text-gray-300">Grant imkoniyati</div>
        </div>
        <div class="p-3 rounded-2xl bg-brand-indigo/10 border border-brand-indigo/25">
          <div class="text-lg font-mono font-extrabold text-brand-indigoLight">${data.contractList.length} ta</div>
          <div class="text-[11px] text-gray-300">Kontrakt kafolati</div>
        </div>
        <div class="p-3 rounded-2xl bg-brand-cyan/10 border border-brand-cyan/25">
          <div class="text-lg font-mono font-extrabold text-brand-cyan">${data.safeDistList.length} ta</div>
          <div class="text-[11px] text-gray-300">Masofaviy zaxira</div>
        </div>
      </div>

      <div class="space-y-2.5 text-xs">
        <div class="flex items-center justify-between">
          <div class="font-bold text-white text-sm">5 bosqichli Optimal OTM Tanlov Portfeli:</div>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">🔒 PRO da ochiladi</span>
        </div>
        <div class="relative space-y-2">
          <div class="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex justify-between items-center gap-2">
            <span><strong class="text-amber-300">1-ustuvor (Orzu):</strong> <span class="blur-[5px] select-none text-white">${data.dream ? data.dream.name : 'Top Universitet #1'}</span></span>
            <span class="font-mono text-gray-300">🔒 Grant: ${data.dream ? (data.dream.grantScore ?? data.dream.minGrant) : '-'}</span>
          </div>
          <div class="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex justify-between items-center gap-2">
            <span><strong class="text-brand-emerald">2-ustuvor (Real Grant):</strong> <span class="blur-[5px] select-none text-white">${data.realGrant ? data.realGrant.name : 'Top Universitet #2'}</span></span>
            <span class="font-mono text-brand-emerald">🔒 Grant mos</span>
          </div>
          <div class="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex justify-between items-center gap-2">
            <span><strong class="text-brand-indigoLight">3-ustuvor (Kontrakt):</strong> <span class="blur-[5px] select-none text-white">${data.solidContract ? data.solidContract.name : 'Top Universitet #3'}</span></span>
            <span class="font-mono text-gray-300">🔒 Super-kontrakt hisobi</span>
          </div>
          <div class="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex justify-between items-center gap-2">
            <span><strong class="text-brand-indigoLight">4-ustuvor (Ishonchli):</strong> <span class="blur-[5px] select-none text-white">${data.safeContract ? data.safeContract.name : 'Top Universitet #4'}</span></span>
            <span class="font-mono text-gray-300">🔒 Xavf darajasi: Past</span>
          </div>
          <div class="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex justify-between items-center gap-2">
            <span><strong class="text-brand-cyan">5-ustuvor (100% Zaxira):</strong> <span class="blur-[5px] select-none text-white">${data.backupDist ? data.backupDist.name : 'Top Universitet #5'}</span></span>
            <span class="font-mono text-brand-cyan">🔒 Kafolatlangan</span>
          </div>
        </div>
      </div>

      <div class="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-brand-indigo/15 to-brand-emerald/15 border border-amber-500/30 space-y-3">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h4 class="font-bold text-white text-sm">Compass PRO bilan nimalar ochiladi?</h4>
            <p class="text-[11px] text-gray-300 mt-0.5">✅ Barcha 5 ta aniq OTM tartibi • ✅ Super-kontrakt aniq summasi (mln) • ✅ TOP-15 xavf matritsasi & PDF • ✅ Test xatolari tahlili • ✅ Cheksiz AI maslahatchi</p>
          </div>
          <div class="text-right">
            <span class="text-lg font-mono font-extrabold text-amber-300">${priceLabel}</span>
            <span class="block text-[10px] text-gray-400">30 kunlik to'liq PRO</span>
          </div>
        </div>
        <form onsubmit="submitProOrder(event)" class="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
          <input type="text" id="proOrderName" required placeholder="Ismingiz" value="${currentUser && currentUser.name ? currentUser.name : ''}" class="bg-brand-slate text-white text-xs px-3 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-amber-400">
          <input type="tel" id="proOrderPhone" required placeholder="+998 90 ..." value="${currentUser && currentUser.phone ? currentUser.phone : ''}" class="bg-brand-slate text-white text-xs px-3 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-amber-400">
          <button type="submit" class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-xs hover:brightness-110 cursor-pointer">
            PRO Hisobot olish
          </button>
        </form>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.style.setProperty('display', 'flex', 'important');
  if (window.safeInitLucide) window.safeInitLucide(modal);
}
window.openProAnalysisModal = openProAnalysisModal;

function closeProAnalysisModal() {
  if (proStatusPollInterval) {
    clearInterval(proStatusPollInterval);
    proStatusPollInterval = null;
  }
  const modal = document.getElementById('compassProModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.setProperty('display', 'none', 'important');
  }
}
window.closeProAnalysisModal = closeProAnalysisModal;

function submitProOrder(e) {
  e.preventDefault();
  const name = document.getElementById('proOrderName').value.trim();
  const phone = document.getElementById('proOrderPhone').value.trim();
  const currentUser = window.getCurrentUser ? window.getCurrentUser() : null;

  fetch(getProApiUrl('/api/pro-orders'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name,
      phone,
      username: (currentUser && currentUser.username) || '',
      telegramId: (currentUser && currentUser.telegramId) || null,
      score: typeof effectiveScore !== 'undefined' ? effectiveScore : 145.5,
      subject: typeof currentSelectedSubject !== 'undefined' ? currentSelectedSubject : 'all',
      tariff: '30_kun',
      amount: cachedProPrice || 29000
    })
  }).then(async res => {
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || 'Buyurtma yaratilmadi');

    const order = data.order;
    localStorage.setItem('sc_last_pro_order', JSON.stringify(order));
    renderProPaymentStep(order, data.botUrl);
  }).catch(err => {
    if (window.showToast) window.showToast('Xatolik', err.message, true);
  });
}
window.submitProOrder = submitProOrder;

document.addEventListener('DOMContentLoaded', () => {
  syncProAccessFromServer();
});
