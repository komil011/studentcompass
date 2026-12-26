/**
 * StudentCompass — University Catalog & Explorer Module
 * Handles search, regional filters, sorting, partner placements, and detail modal dialogs.
 */

let currentModalUniv = null;
let catalogDebounceTimer = null;

function cleanStr(s) {
  return (s || '').toLowerCase().replace(/['`’‘ʻʼ]/g, '').trim();
}

function getCatalogDb() {
  if (typeof UNIVERSITIES_DATABASE !== 'undefined' && Array.isArray(UNIVERSITIES_DATABASE) && UNIVERSITIES_DATABASE.length > 0) {
    return UNIVERSITIES_DATABASE;
  }
  if (typeof window !== 'undefined' && Array.isArray(window.UNIVERSITIES_DATABASE) && window.UNIVERSITIES_DATABASE.length > 0) {
    return window.UNIVERSITIES_DATABASE;
  }
  if (typeof DEFAULT_UNIVERSITIES_DATABASE !== 'undefined' && Array.isArray(DEFAULT_UNIVERSITIES_DATABASE)) {
    return DEFAULT_UNIVERSITIES_DATABASE;
  }
  return [];
}

/**
 * Filter and render university cards (with debounce and batch DOM insertion for 0 lag)
 */
function filterUniversities(immediate = false) {
  if (catalogDebounceTimer) {
    clearTimeout(catalogDebounceTimer);
  }
  if (immediate) {
    executeFilterUniversities();
  } else {
    catalogDebounceTimer = setTimeout(executeFilterUniversities, 80);
  }
}
window.filterUniversities = filterUniversities;

function executeFilterUniversities() {
  const grid = document.getElementById('universitiesGrid');
  if (!grid) return;

  const searchInput = document.getElementById('univSearchInput');
  const regionSelect = document.getElementById('regionSelect');
  const typeSelect = document.getElementById('typeSelect');
  const studyModeSelect = document.getElementById('studyModeSelect');
  const sortSelect = document.getElementById('sortSelect');

  const search = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const region = regionSelect ? regionSelect.value : 'all';
  const type = typeSelect ? typeSelect.value : 'all';
  const studyMode = studyModeSelect ? studyModeSelect.value : 'all';
  const sort = sortSelect ? sortSelect.value : 'grant_desc';

  const db = getCatalogDb();
  if (!db || db.length === 0) return;

  const cleanSearch = cleanStr(search);
  const cleanReg = cleanStr(region);

  let filtered = db.filter(u => {
    const sName = cleanStr(u.name);
    const sShort = cleanStr(u.shortName);
    const sCode = (u.code || '').toLowerCase();
    const sDir = cleanStr(u.direction);
    const sReg = cleanStr(u.region);
    const sFacs = Array.isArray(u.faculties) ? cleanStr(u.faculties.map(f => f.name).join(' ')) : '';
    const sDistDirs = Array.isArray(u.distanceDirections) ? cleanStr(u.distanceDirections.join(' ')) : '';

    const matchesSearch = !cleanSearch ||
      sName.includes(cleanSearch) ||
      sShort.includes(cleanSearch) ||
      sCode.includes(cleanSearch) ||
      sDir.includes(cleanSearch) ||
      sReg.includes(cleanSearch) ||
      sFacs.includes(cleanSearch) ||
      sDistDirs.includes(cleanSearch);

    const matchesRegion = region === 'all' ||
      sReg === cleanReg ||
      sReg.includes(cleanReg) ||
      cleanReg.includes(sReg);

    const matchesType = type === 'all' ||
      u.type === type ||
      (type === 'davlat' && (u.type === 'Davlat OTM' || u.type === 'davlat')) ||
      (type === 'xalqaro' && (u.type === 'Xalqaro filial' || u.type === 'xalqaro')) ||
      (type === 'nodavlat' && (u.type === 'Nodavlat' || u.type === 'nodavlat' || u.type === 'Nodavlat / Xususiy'));

    const matchesMode = studyMode === 'all' ||
      (studyMode === 'masofaviy' && u.distanceAvailable) ||
      (Array.isArray(u.studyModes) && u.studyModes.includes(studyMode));

    return matchesSearch && matchesRegion && matchesType && matchesMode;
  });

  // Sorting (with safe numeric extraction)
  if (sort === 'grant_desc') {
    filtered.sort((a, b) => (Number(b.minGrant ?? b.grantScore) || 0) - (Number(a.minGrant ?? a.grantScore) || 0));
  } else if (sort === 'grant_asc') {
    filtered.sort((a, b) => (Number(a.minGrant ?? a.grantScore) || 0) - (Number(b.minGrant ?? b.grantScore) || 0));
  } else if (sort === 'contract_asc') {
    const parsePrice = u => parseInt(String(u.contractPrice || u.avgContractCost || '0').replace(/\D/g, ''), 10) || 0;
    filtered.sort((a, b) => parsePrice(a) - parsePrice(b));
  } else if (sort === 'partner_first') {
    filtered.sort((a, b) => {
      const pA = a.type !== 'Davlat OTM' ? 1 : 0;
      const pB = b.type !== 'Davlat OTM' ? 1 : 0;
      return pB - pA || (Number(b.minGrant ?? b.grantScore) || 0) - (Number(a.minGrant ?? a.grantScore) || 0);
    });
  }

  const countBadge = document.getElementById('filteredCount');
  if (countBadge) countBadge.innerText = filtered.length;

  const emptyState = document.getElementById('noResultsState');

  grid.innerHTML = '';
  if (filtered.length === 0) {
    if (emptyState) emptyState.classList.remove('hidden');
  } else {
    if (emptyState) emptyState.classList.add('hidden');
    const savedUnivIds = window.getSavedUnivIds ? window.getSavedUnivIds() : [];
    const fragment = document.createDocumentFragment();

    const t = window.getTranslation || (k => k);
    filtered.forEach(univ => {
      const isSaved = savedUnivIds.includes(univ.id);
      const isPartner = false;
      const typeBadge = (univ.type === 'davlat' || univ.type === 'Davlat OTM')
        ? t('filter_gov')
        : ((univ.type === 'xalqaro' || univ.type === 'Xalqaro filial') ? t('filter_intl') : t('filter_private'));
      const typeBadgeStyle = (univ.type === 'davlat' || univ.type === 'Davlat OTM')
        ? 'bg-brand-indigo/15 text-brand-indigoLight border-brand-indigo/30'
        : ((univ.type === 'xalqaro' || univ.type === 'Xalqaro filial')
            ? 'bg-brand-cyan/15 text-brand-cyan border-brand-cyan/30'
            : 'bg-brand-amber/15 text-brand-amber border-brand-amber/30');

      const minGrantVal = univ.minGrant !== undefined ? univ.minGrant : univ.grantScore;
      const minContractVal = univ.minContract !== undefined ? univ.minContract : univ.contractScore;
      const costText = String(univ.avgContractCost || univ.contractPrice || '').replace(/\s*so'm$/i, '');

      const card = document.createElement('div');
      card.className = 'glass-card rounded-2xl p-6 flex flex-col justify-between transition-all group hover:border-brand-indigo/50';
      card.innerHTML = `
        <div class="space-y-4">
          <!-- Top Row -->
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-3">
              ${window.renderUnivThumbHtml
                ? window.renderUnivThumbHtml(univ, 'w-12 h-12 rounded-2xl')
                : `<div class="w-12 h-12 rounded-2xl bg-brand-card border border-white/10 flex items-center justify-center font-bold text-white text-sm font-mono group-hover:scale-105 transition-transform flex-shrink-0">${univ.shortName}</div>`
              }
              <div>
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="text-[10px] font-mono px-2 py-0.5 rounded-full border ${typeBadgeStyle}">${typeBadge}</span>
                  ${isPartner ? `<span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border bg-amber-500/15 text-amber-300 border-amber-500/30">⭐ Hamkor TOP</span>` : ''}
                  ${univ.distanceAvailable ? `<span class="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border bg-brand-cyan/15 text-brand-cyan border-brand-cyan/30 inline-flex items-center gap-1"><i data-lucide="wifi" class="w-2.5 h-2.5"></i> Masofaviy</span>` : ''}
                </div>
                <h3 class="font-bold text-white text-base leading-snug mt-1 group-hover:text-brand-indigoLight transition-colors cursor-pointer" onclick="openUnivModal('${univ.id}')">
                  ${univ.name}
                </h3>
              </div>
            </div>
            <button onclick="toggleSaveUniv('${univ.id}')" class="text-gray-400 hover:text-white p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer flex-shrink-0" title="5 talikka saqlash">
              <i data-lucide="bookmark" class="w-4 h-4 ${isSaved ? 'fill-brand-indigo text-brand-indigo' : ''}"></i>
            </button>
          </div>

          <!-- Meta Pills -->
          <div class="flex flex-wrap items-center gap-2 text-xs text-gray-400">
            <span class="flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5 text-gray-500"></i> ${univ.region}</span>
            <span>•</span>
            <span class="flex items-center gap-1"><i data-lucide="layers" class="w-3.5 h-3.5 text-gray-500"></i> ${Array.isArray(univ.faculties) ? univ.faculties.length : (univ.directionsCount || 3)} yo'nalish</span>
            <span>•</span>
            <span class="font-mono text-gray-400">Kodi: ${univ.code}</span>
          </div>

          <!-- Cutoff Stats Box -->
          <div class="p-3.5 rounded-xl bg-black/25 border border-white/5 grid grid-cols-2 gap-2 text-xs">
            <div>
              <span class="text-gray-400 block text-[10px]">${t('card_min_grant')}</span>
              <span class="font-mono font-bold text-brand-emerald text-sm">${minGrantVal} ball</span>
            </div>
            <div>
              <span class="text-gray-400 block text-[10px]">${t('card_min_contract')}</span>
              <span class="font-mono font-bold text-brand-indigoLight text-sm">${minContractVal} ball</span>
            </div>
          </div>

          ${univ.distanceAvailable ? `
          <!-- Distance Learning Mini Highlight -->
          <div class="px-3 py-2 rounded-xl bg-brand-cyan/5 border border-brand-cyan/15 flex items-center justify-between text-xs text-cyan-300">
            <span class="flex items-center gap-1.5">
              <i data-lucide="wifi" class="w-3.5 h-3.5 text-brand-cyan"></i>
              <span>Masofaviy o'tish: <strong class="text-white font-mono">${univ.distanceScore} ball</strong></span>
            </span>
            <span class="font-mono font-bold text-white">${univ.distanceCost}</span>
          </div>` : ''}

          <!-- Contract Cost -->
          <div class="flex items-center justify-between text-xs pt-1">
            <span class="text-gray-400">${t('card_avg_cost')}</span>
            <span class="font-mono font-bold text-white">${costText} so'm</span>
          </div>
        </div>

        <!-- Card Bottom Action -->
        <div class="pt-5 mt-4 border-t border-white/5 flex items-center justify-between gap-2">
          <button onclick="openUnivModal('${univ.id}')" class="text-xs font-semibold text-brand-indigoLight hover:text-white inline-flex items-center gap-1 transition-colors cursor-pointer">
            ${t('card_details_btn')} <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
          </button>
          <div class="flex items-center gap-1.5">
            ${isPartner ? `
            <button onclick="openPartnerApplyModal('${univ.id}')" class="px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500 hover:text-black text-amber-300 border border-amber-500/30 text-xs font-semibold transition-all cursor-pointer">
              Ariza
            </button>` : ''}
            <button onclick="quickSelectForCalc('${univ.id}')" class="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-brand-indigo hover:text-white text-xs text-gray-300 font-medium transition-all cursor-pointer">
              ${t('card_test_btn')}
            </button>
          </div>
        </div>
      `;
      fragment.appendChild(card);
    });
    grid.appendChild(fragment);
  }

  if (window.safeInitLucide) window.safeInitLucide(grid);
}

/**
 * Reset all filter inputs cleanly
 */
function resetFilters() {
  const searchInput = document.getElementById('univSearchInput');
  const regionSelect = document.getElementById('regionSelect');
  const typeSelect = document.getElementById('typeSelect');
  const studyModeSelect = document.getElementById('studyModeSelect');
  const sortSelect = document.getElementById('sortSelect');

  if (searchInput) searchInput.value = '';
  if (regionSelect) regionSelect.value = 'all';
  if (typeSelect) typeSelect.value = 'all';
  if (studyModeSelect) studyModeSelect.value = 'all';
  if (sortSelect) sortSelect.value = 'grant_desc';
  filterUniversities(true);
}
window.resetFilters = resetFilters;

/**
 * Open detailed university faculty modal
 */
function openUnivModal(id) {
  const db = getCatalogDb();
  const univ = db.find(u => u.id === id);
  if (!univ) return;
  currentModalUniv = univ;

  const logoEl = document.getElementById('modalLogo');
  const nameEl = document.getElementById('modalUnivName');
  const metaEl = document.getElementById('modalUnivMeta');
  const listContainer = document.getElementById('modalDirectionsList');
  const modal = document.getElementById('univDetailModal');

  if (logoEl) {
    if (window.renderUnivThumbHtml) {
      logoEl.className = 'w-12 h-12 rounded-2xl flex-shrink-0';
      logoEl.innerHTML = window.renderUnivThumbHtml(univ, 'w-12 h-12 rounded-2xl');
    } else {
      logoEl.innerText = univ.shortName;
    }
  }
  if (nameEl) nameEl.innerText = univ.name;
  if (metaEl) metaEl.innerText = `${univ.region} • ${univ.type} • Kod: ${univ.code}`;

  if (listContainer) {
    listContainer.innerHTML = '';

    // Study Modes Summary Header
    const modesContainer = document.createElement('div');
    modesContainer.className = "p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2 mb-3";
    const modesList = Array.isArray(univ.studyModes) ? univ.studyModes : ['kunduzgi'];
    modesContainer.innerHTML = `
      <div class="text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center justify-between gap-2 flex-wrap">
        <span>Mavjud ta'lim shakllari:</span>
        <div class="flex items-center gap-1 flex-wrap">
          ${modesList.map(m => {
            if (m === 'masofaviy') return '<span class="px-2 py-0.5 rounded-md bg-brand-cyan/20 text-brand-cyan font-semibold text-[10px] border border-brand-cyan/30 flex items-center gap-1"><i data-lucide="wifi" class="w-2.5 h-2.5"></i> Masofaviy (Online)</span>';
            if (m === 'kunduzgi') return '<span class="px-2 py-0.5 rounded-md bg-brand-indigo/20 text-brand-indigoLight font-semibold text-[10px] border border-brand-indigo/30">Kunduzgi</span>';
            if (m === 'sirtqi') return '<span class="px-2 py-0.5 rounded-md bg-brand-amber/20 text-brand-amber font-semibold text-[10px] border border-brand-amber/30">Sirtqi</span>';
            if (m === 'kechki') return '<span class="px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 font-semibold text-[10px] border border-purple-500/30">Kechki</span>';
            return '<span class="px-2 py-0.5 rounded-md bg-white/10 text-white text-[10px]">' + m + '</span>';
          }).join('')}
        </div>
      </div>
      ${univ.distanceAvailable ? `
      <div class="pt-2 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div class="flex items-center gap-2 text-cyan-300">
          <i data-lucide="wifi" class="w-4 h-4 text-brand-cyan flex-shrink-0"></i>
          <span>Masofaviy o'tish bali: <strong class="text-white font-mono">${univ.distanceScore} ball</strong> (Kvota: ${univ.distanceQuota} ta)</span>
        </div>
        <div class="font-mono font-bold text-white bg-brand-cyan/15 border border-brand-cyan/30 px-2.5 py-1 rounded-lg self-start sm:self-auto">
          ${univ.distanceCost} / yil
        </div>
      </div>
      ${univ.distanceDirections && univ.distanceDirections.length > 0 ? `
      <div class="pt-1.5 flex flex-wrap gap-1">
        ${univ.distanceDirections.map(d => `<span class="px-2 py-0.5 rounded-md bg-cyan-950/40 text-cyan-200 border border-cyan-500/20 text-[10px] font-medium">${d}</span>`).join('')}
      </div>` : ''}
      ` : ''}
    `;
    listContainer.appendChild(modesContainer);

    const facultiesList = Array.isArray(univ.faculties) ? univ.faculties : [];
    const isProCatalog = typeof window.hasActiveProAccess === 'function' && window.hasActiveProAccess();
    const FREE_FAC_LIMIT = 2;
    const visibleFaculties = (!isProCatalog && facultiesList.length > FREE_FAC_LIMIT)
      ? facultiesList.slice(0, FREE_FAC_LIMIT)
      : facultiesList;

    visibleFaculties.forEach(fac => {
      const item = document.createElement('div');
      item.className = "p-3 rounded-xl bg-brand-card/70 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs";
      item.innerHTML = `
        <div>
          <div class="font-bold text-white">${fac.name}</div>
          <div class="text-[11px] text-gray-400">Kvota: Grant ${fac.quotaGrant} ta | Kontrakt ${fac.quotaContract} ta</div>
        </div>
        <div class="flex items-center gap-3 font-mono">
          <span class="px-2 py-1 rounded bg-brand-emerald/15 text-brand-emerald font-bold">Grant: ${fac.grant}</span>
          <span class="px-2 py-1 rounded bg-brand-indigo/15 text-brand-indigoLight font-bold">Kontrakt: ${fac.contract}</span>
        </div>
      `;
      listContainer.appendChild(item);
    });

    if (!isProCatalog && facultiesList.length > FREE_FAC_LIMIT) {
      const lockedFacs = facultiesList.length - FREE_FAC_LIMIT;
      const lockBox = document.createElement('div');
      lockBox.className = "p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-center space-y-2 mt-2";
      lockBox.innerHTML = `
        <div class="text-xs font-bold text-amber-300">🔒 Yana ${lockedFacs} ta fakultetning 2026 o'tish ballari va kvotalari</div>
        <p class="text-[11px] text-gray-300">Ushbu OTMning barcha yo'nalishlari kesimidagi grant/kontrakt ballarini Compass PRO bilan oching.</p>
        <button type="button" onclick="closeUnivModal(); window.triggerProUpgrade && window.triggerProUpgrade('Barcha fakultet ballari PRO tarifida!');" class="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-extrabold text-xs cursor-pointer">
          ⚡ Compass PRO bilan ochish
        </button>
      `;
      listContainer.appendChild(lockBox);
    }
  }

  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.style.setProperty('display', 'flex', 'important');
    if (window.safeInitLucide) window.safeInitLucide(modal);
  }
}
window.openUnivModal = openUnivModal;

/**
 * Close university modal
 */
function closeUnivModal() {
  const modal = document.getElementById('univDetailModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.setProperty('display', 'none', 'important');
  }
}
window.closeUnivModal = closeUnivModal;

/**
 * Transition from modal to smart calculator (NO auth wall)
 */
function selectUnivForPrognosis() {
  if (currentModalUniv && currentModalUniv.subjects && currentModalUniv.subjects.length > 0) {
    const subj = currentModalUniv.subjects[0];
    closeUnivModal();
    const subjectSelect = document.getElementById('subjectBlockSelect');
    if (subjectSelect) {
      subjectSelect.value = subj;
      if (window.handleSubjectChange) window.handleSubjectChange();
      const calcEl = document.getElementById('calculator') || document.getElementById('subjectBlockSelect');
      if (calcEl) calcEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `prognosis.html?subject=${subj}&univ=${currentModalUniv.id}`;
    }
  }
}
window.selectUnivForPrognosis = selectUnivForPrognosis;

/**
 * Quick select university from card button to calculator (NO auth wall)
 */
function quickSelectForCalc(id) {
  const db = getCatalogDb();
  const univ = db.find(u => u.id === id);
  if (univ && univ.subjects && univ.subjects.length > 0) {
    const subj = univ.subjects[0];
    const subjectSelect = document.getElementById('subjectBlockSelect');
    if (subjectSelect) {
      subjectSelect.value = subj;
      if (window.handleSubjectChange) window.handleSubjectChange();
      const calcEl = document.getElementById('calculator') || document.getElementById('subjectBlockSelect');
      if (calcEl) calcEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `prognosis.html?subject=${subj}&univ=${univ.id}`;
    }
  }
}
window.quickSelectForCalc = quickSelectForCalc;

/**
 * Quick search shortcut used by pill filters
 */
function setQuickSearch(term) {
  const searchInput = document.getElementById('univSearchInput');
  const regionSelect = document.getElementById('regionSelect');
  const typeSelect = document.getElementById('typeSelect');
  const studyModeSelect = document.getElementById('studyModeSelect');

  if (regionSelect) regionSelect.value = 'all';
  if (typeSelect) typeSelect.value = 'all';
  if (studyModeSelect) studyModeSelect.value = 'all';

  if (searchInput) {
    searchInput.value = term;
    filterUniversities(true);
  }
}
window.setQuickSearch = setQuickSearch;

/**
 * Partner Private University Admission Lead Modal (Monetization)
 */
function openPartnerApplyModal(univId) {
  const db = getCatalogDb();
  const univ = db.find(u => u.id === univId);
  if (!univ) return;

  let modal = document.getElementById('partnerApplyModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'partnerApplyModal';
    modal.className = "fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/75 backdrop-blur-md";
    modal.innerHTML = `
      <div class="relative w-full max-w-md glass-card rounded-3xl p-6 sm:p-7 border border-amber-500/30 shadow-2xl space-y-4">
        <div class="flex items-start justify-between pb-3 border-b border-white/10">
          <div>
            <span class="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">Hamkor OTM Qabuli</span>
            <h3 id="partnerModalTitle" class="font-bold text-white text-base mt-1.5">Qabulga ariza</h3>
          </div>
          <button type="button" onclick="closePartnerApplyModal()" class="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>
        <form onsubmit="submitPartnerApplication(event)" class="space-y-3 text-xs">
          <input type="hidden" id="partnerApplyUnivId">
          <div>
            <label class="block text-gray-300 font-semibold mb-1">Ism-sharifingiz:</label>
            <input type="text" id="partnerApplicantName" required placeholder="Masalan: Jasur Aliyev" class="w-full bg-brand-slate text-white px-3.5 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-amber-400">
          </div>
          <div>
            <label class="block text-gray-300 font-semibold mb-1">Telefon raqamingiz:</label>
            <input type="tel" id="partnerApplicantPhone" required placeholder="+998 90 123 45 67" class="w-full bg-brand-slate text-white px-3.5 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-amber-400">
          </div>
          <div>
            <label class="block text-gray-300 font-semibold mb-1">Yo'nalish / Ta'lim shakli:</label>
            <input type="text" id="partnerApplicantDir" required class="w-full bg-brand-slate text-white px-3.5 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-amber-400">
          </div>
          <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200">
            StudentCompass orqali yuborilgan arizalar uchun qabul komissiyasi bepul konsultatsiya va grant/chegirma shartlarini taqdim etadi.
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" onclick="closePartnerApplyModal()" class="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 cursor-pointer">Bekor</button>
            <button type="submit" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold cursor-pointer hover:brightness-110">Ariza yuborish</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);
  }

  document.getElementById('partnerModalTitle').innerText = `${univ.name} — Qabul komissiyasi`;
  document.getElementById('partnerApplyUnivId').value = univ.id;
  document.getElementById('partnerApplicantDir').value = univ.direction || 'Bakalavriat (Kunduzgi / Masofaviy)';

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.style.setProperty('display', 'flex', 'important');
  if (window.safeInitLucide) window.safeInitLucide(modal);
}
window.openPartnerApplyModal = openPartnerApplyModal;

function closePartnerApplyModal() {
  const modal = document.getElementById('partnerApplyModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.setProperty('display', 'none', 'important');
  }
}
window.closePartnerApplyModal = closePartnerApplyModal;

function submitPartnerApplication(e) {
  e.preventDefault();
  const univId = document.getElementById('partnerApplyUnivId').value;
  const name = document.getElementById('partnerApplicantName').value.trim();
  const phone = document.getElementById('partnerApplicantPhone').value.trim();
  const dir = document.getElementById('partnerApplicantDir').value.trim();

  const leads = JSON.parse(localStorage.getItem('sc_partner_leads') || '[]');
  leads.push({ type: 'university', targetId: univId, name, phone, direction: dir, createdAt: new Date().toISOString() });
  localStorage.setItem('sc_partner_leads', JSON.stringify(leads));

  closePartnerApplyModal();
  if (window.showToast) {
    window.showToast("Arizangiz qabul qilindi!", "Hamkor OTM qabul bo'limi tez orada siz bilan bog'lanadi.");
  }
}
window.submitPartnerApplication = submitPartnerApplication;

// Ensure clean default filters & immediate render on page ready
function initCatalogOnReady() {
  const searchInput = document.getElementById('univSearchInput');
  const regionSelect = document.getElementById('regionSelect');
  const typeSelect = document.getElementById('typeSelect');
  const studyModeSelect = document.getElementById('studyModeSelect');

  if (searchInput && !searchInput.value) searchInput.value = '';
  if (regionSelect && !regionSelect.querySelector(`option[value="${regionSelect.value}"]`)) regionSelect.value = 'all';
  if (typeSelect && !typeSelect.querySelector(`option[value="${typeSelect.value}"]`)) typeSelect.value = 'all';
  if (studyModeSelect && !studyModeSelect.querySelector(`option[value="${studyModeSelect.value}"]`)) studyModeSelect.value = 'all';

  executeFilterUniversities();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCatalogOnReady);
} else {
  initCatalogOnReady();
}
