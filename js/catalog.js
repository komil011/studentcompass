/**
 * StudentCompass — University Catalog & Explorer Module
 * Handles search, regional filters, sorting, and detail modal dialogs.
 */

let currentModalUniv = null;

let catalogDebounceTimer = null;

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

  const db = (typeof UNIVERSITIES_DATABASE !== 'undefined' && Array.isArray(UNIVERSITIES_DATABASE) && UNIVERSITIES_DATABASE.length > 0)
    ? UNIVERSITIES_DATABASE
    : ((typeof window !== 'undefined' && window.UNIVERSITIES_DATABASE && window.UNIVERSITIES_DATABASE.length > 0)
        ? window.UNIVERSITIES_DATABASE
        : (typeof DEFAULT_UNIVERSITIES_DATABASE !== 'undefined' ? DEFAULT_UNIVERSITIES_DATABASE : []));

  if (!db || db.length === 0) return;

  function cleanStr(s) {
    return (s || '').toLowerCase().replace(/['`’‘]/g, '').trim();
  }

  const cleanSearch = cleanStr(search);
  const cleanReg = cleanStr(region);

  let filtered = db.filter(u => {
    const sName = cleanStr(u.name);
    const sShort = cleanStr(u.shortName);
    const sCode = (u.code || '').toLowerCase();

    const matchesSearch = !cleanSearch || sName.includes(cleanSearch) || sShort.includes(cleanSearch) || sCode.includes(cleanSearch);

    const cleanUReg = cleanStr(u.region);
    const matchesRegion = region === 'all' || 
                          cleanUReg === cleanReg ||
                          cleanUReg.includes(cleanReg) ||
                          cleanReg.includes(cleanUReg);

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

  // Sorting
  if (sort === 'grant_desc') {
    filtered.sort((a, b) => b.minGrant - a.minGrant);
  } else if (sort === 'grant_asc') {
    filtered.sort((a, b) => a.minGrant - b.minGrant);
  } else if (sort === 'contract_asc') {
    filtered.sort((a, b) => parseInt(a.avgContractCost.replace(/,/g, '')) - parseInt(b.avgContractCost.replace(/,/g, '')));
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
      const typeBadge = (univ.type === 'davlat' || univ.type === 'Davlat OTM') ? t('filter_gov') : ((univ.type === 'xalqaro' || univ.type === 'Xalqaro filial') ? t('filter_intl') : t('filter_private'));
      const typeBadgeStyle = (univ.type === 'davlat' || univ.type === 'Davlat OTM') 
        ? 'bg-brand-indigo/15 text-brand-indigoLight border-brand-indigo/30' 
        : (univ.type === 'xalqaro' ? 'bg-brand-cyan/15 text-brand-cyan border-brand-cyan/30' : 'bg-brand-amber/15 text-brand-amber border-brand-amber/30');

      const card = document.createElement('div');
      card.className = "glass-card rounded-2xl p-6 flex flex-col justify-between hover:border-brand-indigo/50 transition-all group";
      card.innerHTML = `
        <div class="space-y-4">
          <!-- Top Row -->
          <div class="flex items-start justify-between">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-2xl bg-brand-card border border-white/10 flex items-center justify-center font-bold text-white text-base font-mono group-hover:scale-105 transition-transform">
                ${univ.shortName}
              </div>
              <div>
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="text-[10px] font-mono px-2 py-0.5 rounded-full border ${typeBadgeStyle}">${typeBadge}</span>
                  ${univ.distanceAvailable ? `<span class="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border bg-brand-cyan/15 text-brand-cyan border-brand-cyan/30 inline-flex items-center gap-1"><i data-lucide="wifi" class="w-2.5 h-2.5"></i> Masofaviy</span>` : ''}
                </div>
                <h3 class="font-bold text-white text-base leading-snug mt-1 group-hover:text-brand-indigoLight transition-colors cursor-pointer" onclick="openUnivModal('${univ.id}')">
                  ${univ.name}
                </h3>
              </div>
            </div>
            <button onclick="toggleSaveUniv('${univ.id}')" class="text-gray-400 hover:text-white p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors" title="Saqlash">
              <i data-lucide="bookmark" class="w-4 h-4 ${isSaved ? 'fill-brand-indigo text-brand-indigo' : ''}"></i>
            </button>
          </div>

          <!-- Meta Pills -->
          <div class="flex flex-wrap items-center gap-2 text-xs text-gray-400">
            <span class="flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5 text-gray-500"></i> ${univ.region}</span>
            <span>•</span>
            <span class="flex items-center gap-1"><i data-lucide="layers" class="w-3.5 h-3.5 text-gray-500"></i> ${univ.directionsCount} yo'nalish</span>
            <span>•</span>
            <span class="font-mono text-gray-400">Kodi: ${univ.code}</span>
          </div>

          <!-- Cutoff Stats Box -->
          <div class="p-3.5 rounded-xl bg-black/25 border border-white/5 grid grid-cols-2 gap-2 text-xs">
            <div>
              <span class="text-gray-400 block text-[10px]">${t('card_min_grant')}</span>
              <span class="font-mono font-bold text-brand-emerald text-sm">${univ.minGrant}</span>
            </div>
            <div>
              <span class="text-gray-400 block text-[10px]">${t('card_min_contract')}</span>
              <span class="font-mono font-bold text-brand-indigoLight text-sm">${univ.minContract}</span>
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
            <span class="font-mono font-bold text-white">${univ.avgContractCost} so'm</span>
          </div>
        </div>

        <!-- Card Bottom Action -->
        <div class="pt-5 mt-4 border-t border-white/5 flex items-center justify-between">
          <button onclick="openUnivModal('${univ.id}')" class="text-xs font-semibold text-brand-indigoLight hover:text-white inline-flex items-center gap-1 transition-colors cursor-pointer">
            ${t('card_details_btn')} <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
          </button>
          <button onclick="quickSelectForCalc('${univ.id}')" class="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-brand-indigo hover:text-white text-xs text-gray-300 font-medium transition-all cursor-pointer">
            ${t('card_test_btn')}
          </button>
        </div>
      `;
      fragment.appendChild(card);
    });
    grid.appendChild(fragment);
  }

  if (window.safeInitLucide) window.safeInitLucide(grid);
}

/**
 * Reset all filter inputs
 */
function resetFilters() {
  const searchInput = document.getElementById('univSearchInput');
  const regionSelect = document.getElementById('regionSelect');
  const typeSelect = document.getElementById('typeSelect');
  const sortSelect = document.getElementById('sortSelect');

  if (searchInput) searchInput.value = '';
  if (regionSelect) regionSelect.value = 'all';
  if (typeSelect) typeSelect.value = 'all';
  if (sortSelect) sortSelect.value = 'grant_desc';
  filterUniversities();
}
window.resetFilters = resetFilters;

/**
 * Open detailed university faculty modal
 */
function openUnivModal(id) {
  if (typeof UNIVERSITIES_DATABASE === 'undefined') return;
  const univ = UNIVERSITIES_DATABASE.find(u => u.id === id);
  if (!univ) return;
  currentModalUniv = univ;

  const logoEl = document.getElementById('modalLogo');
  const nameEl = document.getElementById('modalUnivName');
  const metaEl = document.getElementById('modalUnivMeta');
  const listContainer = document.getElementById('modalDirectionsList');
  const modal = document.getElementById('univDetailModal');

  if (logoEl) logoEl.innerText = univ.shortName;
  if (nameEl) nameEl.innerText = univ.name;
  if (metaEl) metaEl.innerText = `${univ.region} • ${univ.type === 'davlat' ? 'Davlat OTM' : 'Xalqaro/Nodavlat'} • Kod: ${univ.code}`;

  if (listContainer) {
    listContainer.innerHTML = '';

    // Study Modes Summary Header
    const modesContainer = document.createElement('div');
    modesContainer.className = "p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2 mb-3";
    const modesList = Array.isArray(univ.studyModes) ? univ.studyModes : ['kunduzgi'];
    modesContainer.innerHTML = `
      <div class="text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center justify-between">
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
    univ.faculties.forEach(fac => {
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
  }

  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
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
  }
}
window.closeUnivModal = closeUnivModal;

/**
 * Transition from modal to smart calculator
 */
function selectUnivForPrognosis() {
  if (window.requireAuth && !window.requireAuth("Ushbu OTM bo'yicha tahlil qilish uchun avval ro'yxatdan o'ting!")) {
    return;
  }
  if (currentModalUniv && currentModalUniv.subjects.length > 0) {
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
 * Quick select university from card button to calculator
 */
function quickSelectForCalc(id) {
  if (window.requireAuth && !window.requireAuth("OTM bo'yicha hisoblash uchun avval ro'yxatdan o'ting!")) {
    return;
  }
  if (typeof UNIVERSITIES_DATABASE === 'undefined') return;
  const univ = UNIVERSITIES_DATABASE.find(u => u.id === id);
  if (univ && univ.subjects.length > 0) {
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
  if (searchInput) {
    searchInput.value = term;
    filterUniversities(true);
  }
}
window.setQuickSearch = setQuickSearch;

// Run immediate filter on ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    executeFilterUniversities();
  });
} else {
  executeFilterUniversities();
}
