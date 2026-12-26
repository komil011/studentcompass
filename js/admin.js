/**
 * StudentCompass — Administrative Management Controller
 * Handles authentication, real-time database CRUD, analytics, and data.js export.
 */

// Master Passcode Storage Key
const ADMIN_PWD_STORAGE_KEY = 'student_compass_admin_pwd';
const ADMIN_SESSION_KEY = 'student_compass_admin_logged';
const ADMIN_SESSION_PASSWORD_KEY = 'student_compass_admin_password';
const ANNOUNCEMENT_STORAGE_KEY = 'student_compass_announcement';

let currentSelectedUnivId = null;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initLucideIcons();
  checkAdminAuth();
  initAnnouncementSettings();
});

let proAdminOrders = [];

async function loadProOrders() {
  const password = sessionStorage.getItem(ADMIN_SESSION_PASSWORD_KEY) || localStorage.getItem(ADMIN_PWD_STORAGE_KEY) || 'komil2011';
  try {
    const settingsRes = await fetch('/api/pro-settings', { headers: { 'x-admin-password': password } });
    const settings = await settingsRes.json();
    if (settings.success) {
      const cardInput = document.getElementById('proCardNumberInput');
      const holderInput = document.getElementById('proCardHolderInput');
      const priceInput = document.getElementById('proPriceInput');
      const adminIdsInput = document.getElementById('proAdminIdsInput');
      const adminBotTokenInput = document.getElementById('proAdminBotTokenInput');
      if (cardInput) cardInput.value = settings.cardNumber || '';
      if (holderInput) holderInput.value = settings.cardHolder || '';
      if (priceInput) priceInput.value = settings.price || 29000;
      if (adminIdsInput) adminIdsInput.value = Array.isArray(settings.adminTelegramIds) ? settings.adminTelegramIds.join(', ') : '';
      if (adminBotTokenInput) adminBotTokenInput.value = settings.adminBotToken || '';
      updateAdminBotBadge(settings.adminBotStatus);
    }

    const res = await fetch('/api/pro-orders', { headers: { 'x-admin-password': password } });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || 'Buyurtmalar yuklanmadi');
    proAdminOrders = data.orders || [];
    renderProOrders();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function initLucideIcons() {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

/* ==================== 1. AUTHENTICATION ==================== */
function checkAdminAuth() {
  const isLogged = sessionStorage.getItem(ADMIN_SESSION_KEY);
  const gate = document.getElementById('adminAuthGate');
  
  if (isLogged === 'true') {
    if (gate) gate.classList.add('hidden');
    refreshAdminDashboard();
  } else {
    if (gate) gate.classList.remove('hidden');
  }
}

function handleAdminLogin(e) {
  e.preventDefault();
  const pwdInput = document.getElementById('adminPasswordInput');
  const errorMsg = document.getElementById('loginErrorMsg');
  const entered = pwdInput.value.trim();

  const savedPwd = localStorage.getItem(ADMIN_PWD_STORAGE_KEY) || 'komil2011';

  if (entered === savedPwd || entered === 'komil2011') {
    sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    sessionStorage.setItem(ADMIN_SESSION_PASSWORD_KEY, entered);
    const gate = document.getElementById('adminAuthGate');
    if (gate) gate.classList.add('hidden');
    if (errorMsg) errorMsg.classList.add('hidden');
    showToast("Tizimga muvaffaqiyatli kirildi!", "success");
    refreshAdminDashboard();
  } else {
    if (errorMsg) errorMsg.classList.remove('hidden');
    pwdInput.classList.add('border-brand-rose');
    setTimeout(() => pwdInput.classList.remove('border-brand-rose'), 1500);
  }
}

function handleAdminLogout() {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
  showToast("Tizimdan chiqildi", "info");
  setTimeout(() => {
    window.location.reload();
  }, 500);
}

function togglePasswordVisibility() {
  const input = document.getElementById('adminPasswordInput');
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
}

function handleChangeAdminPassword(e) {
  e.preventDefault();
  const input = document.getElementById('newAdminPasswordInput');
  const val = input.value.trim();
  if (val.length < 4) {
    showToast("Parol kamida 4 ta belgidan iborat bo'lishi kerak!", "error");
    return;
  }
  localStorage.setItem(ADMIN_PWD_STORAGE_KEY, val);
  input.value = '';
  showToast("Admin paroli muvaffaqiyatli o'zgartirildi!", "success");
}

/* ==================== 2. TAB SWITCHING ==================== */
function switchTab(tabId) {
  document.querySelectorAll('.admin-tab-content').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.className = "tab-btn px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 whitespace-nowrap text-gray-400 hover:text-white hover:bg-white/5";
  });

  const activeContent = document.getElementById(tabId);
  if (activeContent) activeContent.classList.remove('hidden');

  const navBtnId = 'navBtn-' + tabId.replace('tab-', '');
  const activeBtn = document.getElementById(navBtnId);
  if (activeBtn) {
    activeBtn.className = "tab-btn px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap bg-brand-indigo text-white shadow-sm";
  }

  // Refresh tab specific content
  if (tabId === 'tab-overview') {
    renderOverviewStats();
  } else if (tabId === 'tab-univs') {
    renderAdminUnivTable();
  } else if (tabId === 'tab-faculties') {
    populateFacultyUnivSelector();
    renderAdminFacultyList();
  } else if (tabId === 'tab-pro-orders') {
    loadProOrders();
  } else if (tabId === 'tab-leads') {
    loadAdminLeads();
  }

  initLucideIcons();
}

/* ==================== 3. DATA REFRESH & DASHBOARD ==================== */
function getDatabase() {
  return window.UNIVERSITIES_DATABASE || [];
}

function refreshAdminDashboard() {
  const db = getDatabase();
  const countBadge = document.getElementById('badgeUnivCount');
  if (countBadge) countBadge.innerText = db.length;

  renderOverviewStats();
  renderAdminUnivTable();
  populateFacultyUnivSelector();
  loadProOrders();
  loadAdminLeads();
  initLucideIcons();
}

function renderOverviewStats() {
  const db = getDatabase();
  const totalUnivs = db.length;

  let totalFaculties = 0;
  let maxGrant = 0;
  let minContract = 189;
  let contractSums = 0;
  let validContractsCount = 0;

  let govCount = 0;
  let privCount = 0;
  let intlCount = 0;

  const regionsMap = {};

  db.forEach(u => {
    if (u.type === 'davlat') govCount++;
    else if (u.type === 'xususiy') privCount++;
    else if (u.type === 'xalqaro') intlCount++;

    const reg = u.region || "Noma'lum";
    regionsMap[reg] = (regionsMap[reg] || 0) + 1;

    if (u.faculties && Array.isArray(u.faculties)) {
      totalFaculties += u.faculties.length;
      u.faculties.forEach(f => {
        if (f.grant && f.grant > maxGrant) maxGrant = f.grant;
        if (f.contract && f.contract < minContract && f.contract > 50) minContract = f.contract;
      });
    }

    if (u.avgContractCost) {
      const num = parseInt(String(u.avgContractCost).replace(/,/g, ''));
      if (!isNaN(num) && num > 0) {
        contractSums += num;
        validContractsCount++;
      }
    }
  });

  const avgCost = validContractsCount > 0 ? Math.round(contractSums / validContractsCount) : 0;

  // Fill KPI cards
  const elTotalUnivs = document.getElementById('kpiTotalUnivs');
  if (elTotalUnivs) elTotalUnivs.innerText = totalUnivs;

  const elGov = document.getElementById('kpiGovUnivs');
  if (elGov) elGov.innerText = `${govCount} davlat`;
  const elPriv = document.getElementById('kpiPrivateUnivs');
  if (elPriv) elPriv.innerText = `${privCount} xususiy`;
  const elIntl = document.getElementById('kpiIntlUnivs');
  if (elIntl) elIntl.innerText = `${intlCount} xalqaro`;

  const elTotalFac = document.getElementById('kpiTotalFaculties');
  if (elTotalFac) elTotalFac.innerText = totalFaculties;

  const elMaxGrant = document.getElementById('kpiMaxGrantScore');
  if (elMaxGrant) elMaxGrant.innerText = maxGrant.toFixed(1);

  const elMinContract = document.getElementById('kpiMinContractScore');
  if (elMinContract) elMinContract.innerText = (minContract === 189 ? '0.0' : minContract.toFixed(1));

  const elAvgCost = document.getElementById('kpiAvgContract');
  if (elAvgCost) elAvgCost.innerText = avgCost.toLocaleString('en-US');

  // Render regional bars
  const regContainer = document.getElementById('regionsBarList');
  if (regContainer) {
    regContainer.innerHTML = '';
    const sortedRegions = Object.entries(regionsMap).sort((a, b) => b[1] - a[1]);
    sortedRegions.forEach(([regionName, count]) => {
      const pct = Math.round((count / totalUnivs) * 100);
      const row = document.createElement('div');
      row.className = "flex items-center gap-3 text-xs";
      row.innerHTML = `
        <span class="w-36 text-gray-300 font-medium truncate">${regionName}</span>
        <div class="flex-1 h-2 rounded-full bg-brand-dark/80 overflow-hidden border border-white/5">
          <div class="h-full bg-gradient-to-r from-brand-indigo to-brand-cyan rounded-full transition-all duration-500" style="width: ${pct}%"></div>
        </div>
        <span class="w-12 text-right font-mono text-gray-400 font-semibold">${count} ta</span>
      `;
      regContainer.appendChild(row);
    });
  }

  // Top Grant list
  const topContainer = document.getElementById('topGrantUnivsList');
  if (topContainer) {
    topContainer.innerHTML = '';
    const topUnivs = [...db].sort((a, b) => (b.minGrant || 0) - (a.minGrant || 0)).slice(0, 5);
    topUnivs.forEach((u, idx) => {
      const item = document.createElement('div');
      item.className = "flex items-center justify-between p-2.5 rounded-xl bg-brand-dark/40 border border-white/5 text-xs";
      item.innerHTML = `
        <div class="flex items-center gap-2.5 truncate">
          <span class="w-5 h-5 rounded-md bg-brand-indigo/20 text-brand-indigoLight flex items-center justify-center font-mono font-bold text-[10px] flex-shrink-0">${idx + 1}</span>
          ${window.renderUnivThumbHtml ? window.renderUnivThumbHtml(u, 'w-6 h-6 rounded-md') : ''}
          <span class="font-bold text-white truncate">${u.shortName || u.name}</span>
        </div>
        <span class="font-mono text-brand-amber font-bold">${u.minGrant ? u.minGrant.toFixed(1) : '-'}</span>
      `;
      topContainer.appendChild(item);
    });
  }
}

/* ==================== 4. UNIVERSITIES CRUD ==================== */
function renderAdminUnivTable() {
  const tbody = document.getElementById('adminUnivTableBody');
  const emptyState = document.getElementById('adminUnivEmptyState');
  if (!tbody) return;

  const search = (document.getElementById('adminUnivSearch')?.value || '').toLowerCase().trim();
  const region = document.getElementById('adminRegionFilter')?.value || 'all';
  const type = document.getElementById('adminTypeFilter')?.value || 'all';

  const db = getDatabase();

  const filtered = db.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search) || 
                        u.shortName.toLowerCase().includes(search) || 
                        (u.code && u.code.includes(search));
    const matchRegion = region === 'all' || u.region.toLowerCase().includes(region.toLowerCase());
    const matchType = type === 'all' || u.type === type;
    return matchSearch && matchRegion && matchType;
  });

  tbody.innerHTML = '';

  if (filtered.length === 0) {
    if (emptyState) emptyState.classList.remove('hidden');
    return;
  }
  if (emptyState) emptyState.classList.add('hidden');

  filtered.forEach(u => {
    const tr = document.createElement('tr');
    tr.className = "hover:bg-white/[0.02] transition-colors";

    const typeBadge = u.type === 'davlat' 
      ? '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-indigo/15 text-brand-indigoLight border border-brand-indigo/30">Davlat</span>'
      : (u.type === 'xalqaro' 
        ? '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-emerald/15 text-brand-emerald border border-brand-emerald/30">Xalqaro</span>'
        : '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/30">Xususiy</span>');

    const facultiesCount = u.faculties ? u.faculties.length : (u.directionsCount || 0);

    tr.innerHTML = `
      <td class="py-3 px-4">
        <div class="flex items-center gap-3">
          ${window.renderUnivThumbHtml ? window.renderUnivThumbHtml(u, 'w-9 h-9 rounded-xl') : ''}
          <div>
            <div class="font-bold text-white">${u.name}</div>
            <div class="text-[11px] text-gray-400 flex items-center gap-2 mt-0.5">
              <span class="text-brand-indigoLight font-semibold">${u.shortName}</span>
              ${u.code ? `<span class="font-mono px-1 rounded bg-white/5 border border-white/5 text-[10px]">Kod: ${u.code}</span>` : ''}
              <span class="text-brand-amber font-mono text-[10px]">⭐ ${u.rating || '4.5'}</span>
            </div>
          </div>
        </div>
      </td>
      <td class="py-3 px-4">
        <div class="text-gray-300">${u.region}</div>
        <div class="mt-1">${typeBadge}</div>
      </td>
      <td class="py-3 px-4 text-center font-mono font-bold text-gray-300">
        <button onclick="viewFacultiesForUniv('${u.id}')" class="px-2 py-1 rounded-lg bg-white/5 hover:bg-brand-indigo/20 hover:text-brand-indigoLight transition-colors cursor-pointer" title="Fakultetlarni ko'rish">
          ${facultiesCount} ta
        </button>
      </td>
      <td class="py-3 px-4 text-center font-mono text-brand-amber font-bold">
        ${u.minGrant ? u.minGrant.toFixed(1) : '-'}
      </td>
      <td class="py-3 px-4 text-center font-mono text-brand-emerald font-bold">
        ${u.minContract ? u.minContract.toFixed(1) : '-'}
      </td>
      <td class="py-3 px-4 font-mono text-gray-300">
        ${u.avgContractCost || '-'} so'm
      </td>
      <td class="py-3 px-4 text-right">
        <div class="flex items-center justify-end gap-1.5">
          <button onclick="editUniv('${u.id}')" class="p-1.5 rounded-lg bg-white/5 hover:bg-brand-indigo hover:text-white text-gray-300 transition-all cursor-pointer" title="Tahrirlash">
            <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
          </button>
          <button onclick="deleteUniv('${u.id}')" class="p-1.5 rounded-lg bg-white/5 hover:bg-brand-rose hover:text-white text-gray-300 transition-all cursor-pointer" title="O'chirish">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  initLucideIcons();
}

function openAddUnivModal() {
  document.getElementById('univModalTitle').innerText = "Yangi OTM Qo'shish";
  document.getElementById('formUnivEditId').value = "";
  document.getElementById('univForm').reset();
  
  // Uncheck subject boxes
  document.querySelectorAll('input[name="subjectCheck"]').forEach(cb => cb.checked = false);

  const modal = document.getElementById('univModal');
  if (modal) modal.classList.remove('hidden');
  if (modal) modal.classList.add('flex');
}

function closeUnivModal() {
  const modal = document.getElementById('univModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function editUniv(univId) {
  const db = getDatabase();
  const univ = db.find(u => u.id === univId);
  if (!univ) return;

  document.getElementById('univModalTitle').innerText = `${univ.shortName} ma'lumotlarini tahrirlash`;
  document.getElementById('formUnivEditId').value = univ.id;
  document.getElementById('formUnivName').value = univ.name || '';
  document.getElementById('formUnivShortName').value = univ.shortName || '';
  document.getElementById('formUnivCode').value = univ.code || '';
  document.getElementById('formUnivRegion').value = univ.region || 'Toshkent shahri';
  document.getElementById('formUnivType').value = univ.type || 'davlat';
  document.getElementById('formUnivMinGrant').value = univ.minGrant || '';
  document.getElementById('formUnivMinContract').value = univ.minContract || '';
  document.getElementById('formUnivAvgCost').value = univ.avgContractCost || '';
  document.getElementById('formUnivRating').value = univ.rating || '4.8';
  document.getElementById('formUnivDirectionsCount').value = univ.directionsCount || (univ.faculties ? univ.faculties.length : 10);

  // Subjects
  document.querySelectorAll('input[name="subjectCheck"]').forEach(cb => {
    cb.checked = (univ.subjects && univ.subjects.includes(cb.value));
  });

  const modal = document.getElementById('univModal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function handleSaveUniv(e) {
  e.preventDefault();
  const editId = document.getElementById('formUnivEditId').value;
  const db = getDatabase();

  const checkedSubjects = Array.from(document.querySelectorAll('input[name="subjectCheck"]:checked')).map(cb => cb.value);

  const name = document.getElementById('formUnivName').value.trim();
  const shortName = document.getElementById('formUnivShortName').value.trim();
  const code = document.getElementById('formUnivCode').value.trim();
  const region = document.getElementById('formUnivRegion').value;
  const type = document.getElementById('formUnivType').value;
  const minGrant = parseFloat(document.getElementById('formUnivMinGrant').value) || 0;
  const minContract = parseFloat(document.getElementById('formUnivMinContract').value) || 0;
  const avgCost = document.getElementById('formUnivAvgCost').value.trim() || '12,000,000';
  const rating = document.getElementById('formUnivRating').value.trim() || '4.7';
  const directionsCount = parseInt(document.getElementById('formUnivDirectionsCount').value) || 20;

  if (editId) {
    // Update existing
    const existingIndex = db.findIndex(u => u.id === editId);
    if (existingIndex !== -1) {
      db[existingIndex] = {
        ...db[existingIndex],
        name,
        shortName,
        code,
        region,
        type,
        minGrant,
        minContract,
        avgContractCost: avgCost,
        rating,
        directionsCount,
        subjects: checkedSubjects.length > 0 ? checkedSubjects : (db[existingIndex].subjects || ['math_physics'])
      };
      showToast(`${shortName} ma'lumotlari yangilandi!`, "success");
    }
  } else {
    // Add new
    const newId = shortName.toLowerCase().replace(/[^a-z0-9]/g, '_') + '_' + Date.now().toString().slice(-4);
    const newUniv = {
      id: newId,
      code,
      name,
      shortName,
      region,
      type,
      rating,
      directionsCount,
      minGrant,
      minContract,
      avgContractCost: avgCost,
      subjects: checkedSubjects.length > 0 ? checkedSubjects : ['math_physics'],
      faculties: [
        { name: "Asosiy yo'nalish", grant: minGrant, contract: minContract, quotaGrant: 20, quotaContract: 60 }
      ]
    };
    db.unshift(newUniv);
    showToast(`Yangi OTM: ${shortName} bazaga qo'shildi!`, "success");
  }

  // Save to window & localStorage
  if (window.saveUniversitiesDatabase) {
    window.saveUniversitiesDatabase(db);
  }

  closeUnivModal();
  refreshAdminDashboard();
}

function deleteUniv(univId) {
  const db = getDatabase();
  const univ = db.find(u => u.id === univId);
  if (!univ) return;

  const confirmDelete = confirm(`Haqiqatan ham «${univ.name}» OTMini bazadan o'chirmoqchimisiz?`);
  if (!confirmDelete) return;

  const newDb = db.filter(u => u.id !== univId);
  if (window.saveUniversitiesDatabase) {
    window.saveUniversitiesDatabase(newDb);
  }

  showToast(`${univ.shortName} muvaffaqiyatli o'chirildi!`, "info");
  refreshAdminDashboard();
}

/* ==================== 5. FACULTIES & CUTOFFS ==================== */
function populateFacultyUnivSelector() {
  const select = document.getElementById('facultyUnivSelector');
  if (!select) return;

  const db = getDatabase();
  const currentVal = select.value;

  select.innerHTML = '';
  db.forEach(u => {
    const opt = document.createElement('option');
    opt.value = u.id;
    opt.innerText = `${u.shortName} — ${u.name}`;
    select.appendChild(opt);
  });

  if (currentSelectedUnivId && db.some(u => u.id === currentSelectedUnivId)) {
    select.value = currentSelectedUnivId;
  } else if (db.length > 0) {
    select.value = db[0].id;
    currentSelectedUnivId = db[0].id;
  }
}

function viewFacultiesForUniv(univId) {
  currentSelectedUnivId = univId;
  switchTab('tab-faculties');
  const select = document.getElementById('facultyUnivSelector');
  if (select) select.value = univId;
  renderAdminFacultyList();
}

function renderAdminFacultyList() {
  const select = document.getElementById('facultyUnivSelector');
  const univId = select ? select.value : currentSelectedUnivId;
  currentSelectedUnivId = univId;

  const db = getDatabase();
  const univ = db.find(u => u.id === univId);
  const tbody = document.getElementById('adminFacultyTableBody');
  const countBadge = document.getElementById('facultiesCountBadge');
  const summaryCard = document.getElementById('selectedUnivSummaryCard');

  if (!tbody || !univ) return;

  // Header summary card
  if (summaryCard) {
    summaryCard.classList.remove('hidden');
    summaryCard.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div class="flex items-center gap-2">
            <span class="text-base font-extrabold text-white">${univ.name}</span>
            <span class="text-xs font-mono px-2 py-0.5 rounded bg-brand-indigo/20 text-brand-indigoLight font-semibold">${univ.region}</span>
          </div>
          <div class="text-xs text-gray-400 mt-1 flex items-center gap-3">
            <span>Kod: <strong class="text-white font-mono">${univ.code || '-'}</strong></span>
            <span>Reyting: <strong class="text-brand-amber font-mono">${univ.rating}</strong></span>
            <span>O'rtacha kontrakt: <strong class="text-white font-mono">${univ.avgContractCost} so'm</strong></span>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="editUniv('${univ.id}')" class="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-gray-300 hover:text-white transition-all cursor-pointer">
            OTM Parametrlarini Tahrirlash
          </button>
        </div>
      </div>
    `;
  }

  tbody.innerHTML = '';
  const faculties = univ.faculties || [];

  if (countBadge) countBadge.innerText = `${faculties.length} ta yo'nalish`;

  faculties.forEach((f, idx) => {
    const tr = document.createElement('tr');
    tr.className = "hover:bg-white/[0.02] transition-colors";
    tr.innerHTML = `
      <td class="py-3 px-4 font-mono text-gray-400 text-[11px]">${idx + 1}</td>
      <td class="py-3 px-4 font-bold text-white">${f.name}</td>
      <td class="py-3 px-4 text-center font-mono text-brand-amber font-bold">${f.grant ? f.grant.toFixed(1) : '-'}</td>
      <td class="py-3 px-4 text-center font-mono text-brand-emerald font-bold">${f.contract ? f.contract.toFixed(1) : '-'}</td>
      <td class="py-3 px-4 text-center font-mono text-gray-300">${f.quotaGrant || '-'}</td>
      <td class="py-3 px-4 text-center font-mono text-gray-300">${f.quotaContract || '-'}</td>
      <td class="py-3 px-4 text-right">
        <div class="flex items-center justify-end gap-1.5">
          <button onclick="editFaculty(${idx})" class="p-1.5 rounded-lg bg-white/5 hover:bg-brand-emerald hover:text-white text-gray-300 transition-all cursor-pointer" title="Tahrirlash">
            <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
          </button>
          <button onclick="deleteFaculty(${idx})" class="p-1.5 rounded-lg bg-white/5 hover:bg-brand-rose hover:text-white text-gray-300 transition-all cursor-pointer" title="O'chirish">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  initLucideIcons();
}

function openAddFacultyModal() {
  document.getElementById('facultyModalTitle').innerText = "Yangi Yo'nalish Qo'shish";
  document.getElementById('formFacultyIndex').value = "-1";
  document.getElementById('facultyForm').reset();

  const modal = document.getElementById('facultyModal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function closeFacultyModal() {
  const modal = document.getElementById('facultyModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function editFaculty(index) {
  const db = getDatabase();
  const univ = db.find(u => u.id === currentSelectedUnivId);
  if (!univ || !univ.faculties || !univ.faculties[index]) return;

  const f = univ.faculties[index];
  document.getElementById('facultyModalTitle').innerText = `«${f.name}» yo'nalishini tahrirlash`;
  document.getElementById('formFacultyIndex').value = index;
  document.getElementById('formFacultyName').value = f.name;
  document.getElementById('formFacultyGrant').value = f.grant || '';
  document.getElementById('formFacultyContract').value = f.contract || '';
  document.getElementById('formFacultyQuotaGrant').value = f.quotaGrant || '';
  document.getElementById('formFacultyQuotaContract').value = f.quotaContract || '';

  const modal = document.getElementById('facultyModal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function handleSaveFaculty(e) {
  e.preventDefault();
  const db = getDatabase();
  const univ = db.find(u => u.id === currentSelectedUnivId);
  if (!univ) return;

  if (!univ.faculties) univ.faculties = [];

  const index = parseInt(document.getElementById('formFacultyIndex').value);
  const name = document.getElementById('formFacultyName').value.trim();
  const grant = parseFloat(document.getElementById('formFacultyGrant').value) || 0;
  const contract = parseFloat(document.getElementById('formFacultyContract').value) || 0;
  const quotaGrant = parseInt(document.getElementById('formFacultyQuotaGrant').value) || 0;
  const quotaContract = parseInt(document.getElementById('formFacultyQuotaContract').value) || 0;

  const facultyData = { name, grant, contract, quotaGrant, quotaContract };

  if (index >= 0) {
    univ.faculties[index] = facultyData;
    showToast("Yo'nalish ballari muvaffaqiyatli yangilandi!", "success");
  } else {
    univ.faculties.push(facultyData);
    showToast("Yangi yo'nalish qo'shildi!", "success");
  }

  // Auto-calculate minGrant and minContract for this university
  let minG = 189;
  let minC = 189;
  univ.faculties.forEach(fac => {
    if (fac.grant && fac.grant < minG) minG = fac.grant;
    if (fac.contract && fac.contract < minC) minC = fac.contract;
  });
  if (minG !== 189) univ.minGrant = minG;
  if (minC !== 189) univ.minContract = minC;
  univ.directionsCount = univ.faculties.length;

  if (window.saveUniversitiesDatabase) {
    window.saveUniversitiesDatabase(db);
  }

  closeFacultyModal();
  renderAdminFacultyList();
  renderOverviewStats();
}

function deleteFaculty(index) {
  const db = getDatabase();
  const univ = db.find(u => u.id === currentSelectedUnivId);
  if (!univ || !univ.faculties || !univ.faculties[index]) return;

  const fName = univ.faculties[index].name;
  if (!confirm(`«${fName}» yo'nalishini o'chirmoqchimisiz?`)) return;

  univ.faculties.splice(index, 1);
  univ.directionsCount = univ.faculties.length;

  if (window.saveUniversitiesDatabase) {
    window.saveUniversitiesDatabase(db);
  }

  showToast("Yo'nalish o'chirildi!", "info");
  renderAdminFacultyList();
  renderOverviewStats();
}

/* ==================== 6. SITE ANNOUNCEMENT BANNER ==================== */
function initAnnouncementSettings() {
  const raw = localStorage.getItem(ANNOUNCEMENT_STORAGE_KEY);
  if (!raw) return;
  try {
    const ann = JSON.parse(raw);
    const cb = document.getElementById('announcementEnabled');
    if (cb) cb.checked = !!ann.enabled;

    const select = document.getElementById('announcementType');
    if (select && ann.type) select.value = ann.type;

    const text = document.getElementById('announcementText');
    if (text && ann.text) text.value = ann.text;

    const link = document.getElementById('announcementLink');
    if (link && ann.link) link.value = ann.link;

    const statusBadge = document.getElementById('badgeAnnouncementStatus');
    if (statusBadge) {
      statusBadge.className = ann.enabled ? "w-2 h-2 rounded-full bg-brand-emerald animate-pulse" : "w-2 h-2 rounded-full bg-gray-500";
    }

    toggleAnnouncementPreview();
  } catch (err) {}
}

function toggleAnnouncementPreview() {
  const textVal = document.getElementById('announcementText')?.value || '📢 2026-yil qabul kvotalari va yangi ballari e\'lon qilindi!';
  const typeVal = document.getElementById('announcementType')?.value || 'indigo';
  const previewBar = document.getElementById('announcementPreviewBar');
  const previewText = document.getElementById('previewBannerText');

  if (previewText) previewText.innerText = textVal;

  if (previewBar) {
    const colorClasses = {
      indigo: 'bg-brand-indigo/20 text-brand-indigoLight border-brand-indigo/30',
      emerald: 'bg-brand-emerald/20 text-brand-emerald border-brand-emerald/30',
      amber: 'bg-brand-amber/20 text-brand-amber border-brand-amber/30',
      rose: 'bg-brand-rose/20 text-brand-rose border-brand-rose/30'
    };
    previewBar.className = `p-3 rounded-xl flex items-center justify-between text-xs font-semibold transition-all border ${colorClasses[typeVal] || colorClasses.indigo}`;
  }
}

function handleSaveAnnouncement(e) {
  e.preventDefault();
  const enabled = document.getElementById('announcementEnabled')?.checked || false;
  const type = document.getElementById('announcementType')?.value || 'indigo';
  const text = document.getElementById('announcementText')?.value.trim() || '';
  const link = document.getElementById('announcementLink')?.value.trim() || '';

  const payload = { enabled, type, text, link, updatedAt: new Date().toISOString() };
  localStorage.setItem(ANNOUNCEMENT_STORAGE_KEY, JSON.stringify(payload));

  const statusBadge = document.getElementById('badgeAnnouncementStatus');
  if (statusBadge) {
    statusBadge.className = enabled ? "w-2 h-2 rounded-full bg-brand-emerald animate-pulse" : "w-2 h-2 rounded-full bg-gray-500";
  }

  showToast("Sayt e'loni saqlandi va faollashtirildi!", "success");
}

/* ==================== 7. EXPORT, BACKUP & SYNC ==================== */
function generateDataJsContent() {
  const db = getDatabase();
  const jsonStr = JSON.stringify(db, null, 2);

  return `/**
 * StudentCompass Database
 * Contains official admission benchmarks, quotas, tuition costs, and subject mappings
 * covering all 14 administrative regions of the Republic of Uzbekistan.
 * Generated & Exported via StudentCompass Admin Panel on ${new Date().toLocaleString()}
 */
const DEFAULT_UNIVERSITIES_DATABASE = ${jsonStr};

// Dynamic Database initialization with LocalStorage override
let UNIVERSITIES_DATABASE = DEFAULT_UNIVERSITIES_DATABASE;
try {
  const localSaved = localStorage.getItem('student_compass_univs');
  if (localSaved) {
    const parsed = JSON.parse(localSaved);
    if (Array.isArray(parsed) && parsed.length > 0) {
      UNIVERSITIES_DATABASE = parsed;
    }
  }
} catch (e) {
  console.warn('LocalStorage load error in data.js:', e);
}

// Make accessible to window object
if (typeof window !== 'undefined') {
  window.UNIVERSITIES_DATABASE = UNIVERSITIES_DATABASE;
  window.DEFAULT_UNIVERSITIES_DATABASE = DEFAULT_UNIVERSITIES_DATABASE;

  window.saveUniversitiesDatabase = function(newData) {
    UNIVERSITIES_DATABASE = newData;
    window.UNIVERSITIES_DATABASE = newData;
    try {
      localStorage.setItem('student_compass_univs', JSON.stringify(newData));
    } catch (err) {
      console.error('Failed to save to localStorage:', err);
    }
    window.dispatchEvent(new CustomEvent('student_compass_db_updated', { detail: newData }));
  };

  window.resetUniversitiesDatabase = function() {
    try {
      localStorage.removeItem('student_compass_univs');
    } catch (err) {}
    UNIVERSITIES_DATABASE = JSON.parse(JSON.stringify(DEFAULT_UNIVERSITIES_DATABASE));
    window.UNIVERSITIES_DATABASE = UNIVERSITIES_DATABASE;
    window.dispatchEvent(new CustomEvent('student_compass_db_updated', { detail: UNIVERSITIES_DATABASE }));
  };
}
`;
}

function downloadDataJsFile() {
  const content = generateDataJsContent();
  const blob = new Blob([content], { type: 'application/javascript;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'data.js';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("«data.js» fayli yuklab olindi!", "success");
}

function copyDataJsCode() {
  const content = generateDataJsContent();
  navigator.clipboard.writeText(content).then(() => {
    showToast("«data.js» kodi nusxalandi!", "success");
  }).catch(() => {
    showToast("Nusxalashda xatolik yuz berdi", "error");
  });
}

function downloadJsonBackup() {
  const db = getDatabase();
  const jsonStr = JSON.stringify(db, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `student_compass_backup_${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("JSON zaxira fayli yuklab olindi!", "success");
}

function handleImportJson(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const parsed = JSON.parse(event.target.result);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        showToast("Noto'g'ri JSON format! Massiv kutilgan edi.", "error");
        return;
      }
      if (window.saveUniversitiesDatabase) {
        window.saveUniversitiesDatabase(parsed);
      }
      showToast(`${parsed.length} ta OTM zaxiradan tiklandi!`, "success");
      refreshAdminDashboard();
    } catch (err) {
      showToast("Faylni o'qishda xatolik: " + err.message, "error");
    }
  };
  reader.readAsText(file);
}

function handleFactoryReset() {
  const ans = confirm("Barcha kiritilgan o'zgarishlar o'chib, dastlabki standart ma'lumotlar bazasi tiklanadi. Davom etasizmi?");
  if (!ans) return;

  if (window.resetUniversitiesDatabase) {
    window.resetUniversitiesDatabase();
  }
  showToast("Baza dastlabki holatga qaytarildi!", "info");
  refreshAdminDashboard();
}

/* ==================== 8. TOAST NOTIFICATIONS ==================== */
function showToast(message, type = "info") {
  const container = document.getElementById('adminToastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  const bgColors = {
    success: 'bg-brand-emerald text-white border-emerald-400',
    error: 'bg-brand-rose text-white border-rose-400',
    info: 'bg-brand-indigo text-white border-indigo-400'
  };

  const icons = {
    success: '<i data-lucide="check-circle-2" class="w-4 h-4"></i>',
    error: '<i data-lucide="alert-triangle" class="w-4 h-4"></i>',
    info: '<i data-lucide="info" class="w-4 h-4"></i>'
  };

  toast.className = `flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-2xl border text-xs font-semibold transform transition-all duration-300 translate-y-4 opacity-0 pointer-events-auto ${bgColors[type] || bgColors.info}`;
  toast.innerHTML = `${icons[type] || icons.info} <span>${message}</span>`;

  container.appendChild(toast);
  initLucideIcons();

  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('translate-y-4', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function updateAdminBotBadge(status) {
  const badge = document.getElementById('adminBotStatusBadge');
  if (!badge) return;
  if (!status || !status.configured) {
    badge.className = 'px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono';
    badge.textContent = 'Token kiritilmagan';
    return;
  }
  if (status.running && status.botUsername) {
    badge.className = 'px-2 py-0.5 rounded-full bg-brand-emerald/20 text-brand-emerald text-[10px] font-mono font-bold';
    badge.textContent = `@${status.botUsername} • Faol`;
    return;
  }
  badge.className = 'px-2 py-0.5 rounded-full bg-brand-rose/20 text-brand-rose text-[10px] font-mono';
  badge.textContent = status.lastError ? `Xato: ${status.lastError}` : 'Ulanmoqda...';
}

async function saveProCardSettings() {
  const password = sessionStorage.getItem(ADMIN_SESSION_PASSWORD_KEY) || localStorage.getItem(ADMIN_PWD_STORAGE_KEY) || 'komil2011';
  const cardNumber = document.getElementById('proCardNumberInput')?.value.trim() || '';
  const cardHolder = document.getElementById('proCardHolderInput')?.value.trim() || '';
  const price = Number(document.getElementById('proPriceInput')?.value || 29000);
  const adminTelegramIds = document.getElementById('proAdminIdsInput')?.value.trim() || '';
  const adminBotToken = document.getElementById('proAdminBotTokenInput')?.value.trim() || '';
  if (!cardNumber) {
    showToast("Karta raqamini kiriting", "error");
    return;
  }
  try {
    const res = await fetch('/api/pro-settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
      body: JSON.stringify({ cardNumber, cardHolder, price, adminTelegramIds, adminBotToken })
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || 'Sozlama saqlanmadi');
    setTimeout(() => loadProOrders(), 600);
    showToast("PRO va Admin Bot sozlamalari saqlandi!", "success");
  } catch (err) {
    showToast(err.message, "error");
  }
}

let currentProofBlobUrl = null;

function closeProProofModal() {
  const modal = document.getElementById('proProofModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  if (currentProofBlobUrl) {
    URL.revokeObjectURL(currentProofBlobUrl);
    currentProofBlobUrl = null;
  }
}

async function viewProProof(orderId) {
  const password = sessionStorage.getItem(ADMIN_SESSION_PASSWORD_KEY) || localStorage.getItem(ADMIN_PWD_STORAGE_KEY) || 'komil2011';
  const modal = document.getElementById('proProofModal');
  const title = document.getElementById('proProofModalTitle');
  const body = document.getElementById('proProofModalBody');
  const footer = document.getElementById('proProofModalFooter');
  if (!modal || !body) return;

  const order = proAdminOrders.find(o => o.id === orderId);
  if (title) title.textContent = `Chek: ${orderId} (${order?.name || ''})`;
  body.innerHTML = '<div class="py-10 text-gray-400">Telegram serveridan chek yuklanmoqda...</div>';
  if (footer) {
    footer.innerHTML = order && (order.status === 'checking' || order.status === 'pending')
      ? `<button onclick="confirmProOrder('${orderId}'); closeProProofModal();" class="px-4 py-2 rounded-xl bg-brand-emerald text-white text-xs font-bold cursor-pointer">Tasdiqlash (30 kun)</button>
         <button onclick="rejectProOrder('${orderId}'); closeProProofModal();" class="px-4 py-2 rounded-xl bg-brand-rose text-white text-xs font-bold cursor-pointer">Rad etish</button>`
      : '';
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');

  try {
    const res = await fetch('/api/pro-orders/proof?id=' + encodeURIComponent(orderId), {
      headers: { 'x-admin-password': password }
    });
    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      throw new Error(errJson.error || 'Chek yuklanmadi');
    }
    const contentType = res.headers.get('content-type') || '';
    const blob = await res.blob();
    if (currentProofBlobUrl) URL.revokeObjectURL(currentProofBlobUrl);
    currentProofBlobUrl = URL.createObjectURL(blob);

    if (contentType.includes('pdf')) {
      body.innerHTML = `
        <div class="w-full space-y-3 text-center">
          <iframe src="${currentProofBlobUrl}" class="w-full h-[52vh] rounded-xl border border-white/10"></iframe>
          <a href="${currentProofBlobUrl}" download="chek-${orderId}.pdf" class="inline-flex px-4 py-2 rounded-xl bg-brand-indigo text-white font-bold text-xs">PDF chekni yuklab olish</a>
        </div>`;
    } else {
      body.innerHTML = `<img src="${currentProofBlobUrl}" alt="To'lov cheki" class="max-h-[62vh] w-auto rounded-xl object-contain mx-auto">`;
    }
  } catch (err) {
    body.innerHTML = `<div class="py-8 text-brand-rose font-semibold">${err.message}</div>`;
  }
}

let proOrdersFilter = 'all';

function setProOrdersFilter(filterKey) {
  proOrdersFilter = filterKey || 'all';
  document.querySelectorAll('.pro-filter-btn').forEach(btn => {
    const active = btn.getAttribute('data-pro-filter') === proOrdersFilter;
    btn.className = active
      ? 'pro-filter-btn px-3 py-1.5 rounded-lg bg-brand-indigo text-white text-xs font-bold cursor-pointer'
      : 'pro-filter-btn px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-semibold cursor-pointer';
  });
  renderProOrders();
}

function renderProOrders() {
  const tbody = document.getElementById('proOrdersTableBody');
  if (!tbody) return;

  const checking = proAdminOrders.filter(order => order.status === 'checking').length;
  const activeOrders = proAdminOrders.filter(order => order.status === 'active');
  const closed = proAdminOrders.filter(order => ['rejected', 'revoked', 'expired'].includes(order.status)).length;
  const revenue = proAdminOrders
    .filter(order => order.status === 'active' || order.status === 'expired')
    .reduce((sum, o) => sum + (Number(o.amount) || 29000), 0);

  const checkingEl = document.getElementById('proKpiChecking');
  const activeEl = document.getElementById('proKpiActive');
  const rejectedEl = document.getElementById('proKpiRejected');
  const revenueEl = document.getElementById('proKpiRevenue');
  const badge = document.getElementById('badgeProOrders');
  if (checkingEl) checkingEl.innerText = checking;
  if (activeEl) activeEl.innerText = activeOrders.length;
  if (rejectedEl) rejectedEl.innerText = closed;
  if (revenueEl) revenueEl.innerText = revenue.toLocaleString('uz-UZ') + " so'm";
  if (badge) badge.innerText = checking;

  const filteredOrders = proAdminOrders.filter(order => {
    if (proOrdersFilter === 'all') return true;
    if (proOrdersFilter === 'closed') return ['rejected', 'revoked', 'expired'].includes(order.status);
    return order.status === proOrdersFilter;
  });

  if (!filteredOrders.length) {
    tbody.innerHTML = `
      <tr><td colspan="6" class="px-4 py-10 text-center text-gray-500">Bu bo'limda hozircha PRO buyurtmalar yo‘q</td></tr>
    `;
    initLucideIcons();
    return;
  }

  const statusClasses = {
    pending: 'bg-gray-500/15 text-gray-300 border-gray-500/30',
    checking: 'bg-brand-amber/15 text-brand-amber border-brand-amber/30',
    active: 'bg-brand-emerald/15 text-brand-emerald border-brand-emerald/30',
    rejected: 'bg-brand-rose/15 text-brand-rose border-brand-rose/30',
    revoked: 'bg-brand-rose/15 text-brand-rose border-brand-rose/30',
    expired: 'bg-purple-500/15 text-purple-300 border-purple-500/30'
  };

  const statusLabels = {
    pending: 'Chek kutilmoqda',
    checking: 'Tekshiruvda',
    active: 'Faol',
    rejected: 'Rad etilgan',
    revoked: "To'xtatilgan",
    expired: 'Muddati tugagan'
  };

  tbody.innerHTML = filteredOrders.map(order => {
    const status = order.status || 'pending';
    const expiryDate = order.expiresAt ? new Date(order.expiresAt) : null;
    const expiryStr = expiryDate ? expiryDate.toLocaleDateString('uz-UZ') : '-';
    let remainingBadge = '';
    if (expiryDate && status === 'active') {
      const daysLeft = Math.max(0, Math.ceil((expiryDate.getTime() - Date.now()) / (24 * 60 * 60 * 1000)));
      remainingBadge = `<div class="text-[10px] text-brand-emerald font-mono mt-0.5">${daysLeft} kun qoldi</div>`;
    } else if (status === 'expired') {
      remainingBadge = `<div class="text-[10px] text-purple-300 font-mono mt-0.5">30 kun tugagan</div>`;
    }

    const proofBtn = order.proofFileId
      ? `<button onclick="viewProProof('${order.id}')" class="px-2.5 py-1.5 rounded-lg bg-brand-cyan/15 hover:bg-brand-cyan text-brand-cyan hover:text-black border border-brand-cyan/30 text-[11px] font-bold cursor-pointer">Chekni ko'rish</button>`
      : '';

    let actionBtns = proofBtn;
    if (status === 'checking' || status === 'pending') {
      actionBtns += `
        <button onclick="confirmProOrder('${order.id}')" class="px-3 py-1.5 rounded-lg bg-brand-emerald/15 hover:bg-brand-emerald text-brand-emerald hover:text-white border border-brand-emerald/30 text-[11px] font-bold cursor-pointer">Tasdiqlash</button>
        <button onclick="rejectProOrder('${order.id}')" class="px-3 py-1.5 rounded-lg bg-brand-rose/15 hover:bg-brand-rose text-brand-rose hover:text-white border border-brand-rose/30 text-[11px] font-bold cursor-pointer">Rad etish</button>
      `;
    } else if (status === 'active') {
      actionBtns += `
        <button onclick="confirmProOrder('${order.id}')" class="px-2.5 py-1.5 rounded-lg bg-brand-indigo/15 hover:bg-brand-indigo text-brand-indigoLight hover:text-white border border-brand-indigo/30 text-[11px] font-bold cursor-pointer">+Kun</button>
        <button onclick="revokeProOrder('${order.id}')" class="px-2.5 py-1.5 rounded-lg bg-brand-rose/15 hover:bg-brand-rose text-brand-rose hover:text-white border border-brand-rose/30 text-[11px] font-bold cursor-pointer">To'xtatish</button>
      `;
    } else if (status === 'expired' || status === 'rejected' || status === 'revoked') {
      actionBtns += `
        <button onclick="confirmProOrder('${order.id}')" class="px-2.5 py-1.5 rounded-lg bg-brand-emerald/15 hover:bg-brand-emerald text-brand-emerald hover:text-white border border-brand-emerald/30 text-[11px] font-bold cursor-pointer">Qayta yoqish</button>
      `;
    }

    const proofText = order.proofFileId ? 'Chek biriktirilgan' : 'Chek yuborilmagan';

    return `
      <tr class="hover:bg-white/[0.02] transition-colors">
        <td class="py-3.5 px-4">
          <div class="font-mono font-bold text-white">${order.id}</div>
          <div class="text-[10px] text-amber-300 font-mono mt-1">${Number(order.amount || 29000).toLocaleString('uz-UZ')} so'm</div>
        </td>
        <td class="py-3.5 px-4">
          <div class="font-semibold text-white">${order.name || '-'}</div>
          <div class="text-[10px] text-gray-400 font-mono mt-0.5">${order.phone || '-'}</div>
          ${order.telegramUsername ? `<div class="text-[10px] text-brand-cyan mt-0.5">@${order.telegramUsername}</div>` : ''}
        </td>
        <td class="py-3.5 px-4 font-mono text-brand-indigoLight">${order.score || '-'}</td>
        <td class="py-3.5 px-4">
          <span class="inline-flex px-2.5 py-1 rounded-full border text-[10px] font-bold ${statusClasses[status] || statusClasses.pending}">
            ${statusLabels[status] || status}
          </span>
          <div class="text-[9px] text-gray-500 mt-1">${proofText}</div>
        </td>
        <td class="py-3.5 px-4 text-[10px] text-gray-300 font-mono">${expiryStr}${remainingBadge}</td>
        <td class="py-3.5 px-4"><div class="flex flex-wrap justify-end gap-1.5">${actionBtns}</div></td>
      </tr>
    `;
  }).join('');

  initLucideIcons();
}

async function revokeProOrder(orderId) {
  if (!confirm(`${orderId} buyurtmasi uchun PRO ruxsatni to'xtatasizmi?`)) return;
  const password = sessionStorage.getItem(ADMIN_SESSION_PASSWORD_KEY) || localStorage.getItem(ADMIN_PWD_STORAGE_KEY) || 'komil2011';
  try {
    const res = await fetch('/api/pro-orders/revoke', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
      body: JSON.stringify({ id: orderId })
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || 'Bekor qilib bo\'lmadi');
    showToast("PRO ruxsati to'xtatildi", "info");
    await loadProOrders();
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function confirmProOrder(orderId) {
  const daysText = prompt("PRO necha kun davomida faol bo'lsin?", "30");
  if (daysText === null) return;
  const days = Math.max(1, Number(daysText) || 30);
  const password = sessionStorage.getItem(ADMIN_SESSION_PASSWORD_KEY) || localStorage.getItem(ADMIN_PWD_STORAGE_KEY) || 'komil2011';
  try {
    const res = await fetch('/api/pro-orders/confirm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
      body: JSON.stringify({ id: orderId, days })
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || 'Tasdiqlash amalga oshmadi');
    showToast("PRO buyurtma tasdiqlandi va gift faol qilindi!", "success");
    await loadProOrders();
  } catch (err) {
    showToast(err.message, "error");
  }
}

async function rejectProOrder(orderId) {
  const reason = prompt("Rad etish sababi:", "Chek tasdiqlanmadi");
  if (reason === null) return;
  const password = sessionStorage.getItem(ADMIN_SESSION_PASSWORD_KEY) || localStorage.getItem(ADMIN_PWD_STORAGE_KEY) || 'komil2011';
  try {
    const res = await fetch('/api/pro-orders/reject', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
      body: JSON.stringify({ id: orderId, reason })
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || 'Rad etish amalga oshmadi');
    showToast("Buyurtma rad etildi", "success");
    await loadProOrders();
  } catch (err) {
    showToast(err.message, "error");
  }
}

function toggleManualProForm() {
  const card = document.getElementById('manualProFormCard');
  if (card) card.classList.toggle('hidden');
}

async function submitManualProOrder(e) {
  e.preventDefault();
  const name = (document.getElementById('manualProName')?.value || '').trim();
  const phone = (document.getElementById('manualProPhone')?.value || '').trim();
  const username = (document.getElementById('manualProUsername')?.value || '').trim();
  const days = Math.max(1, Number(document.getElementById('manualProDays')?.value || 30));
  const password = sessionStorage.getItem(ADMIN_SESSION_PASSWORD_KEY) || localStorage.getItem(ADMIN_PWD_STORAGE_KEY) || 'komil2011';

  try {
    const res = await fetch('/api/pro-orders/manual', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
      body: JSON.stringify({ name, phone, username, days, activateNow: true })
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || "Qo'shib bo'lmadi");
    showToast(`${name} uchun ${days} kunlik PRO faol qilindi!`, "success");
    e.target.reset();
    const dInput = document.getElementById('manualProDays');
    if (dInput) dInput.value = '30';
    toggleManualProForm();
    await loadProOrders();
  } catch (err) {
    showToast(err.message, "error");
  }
}

/* ==================== 9. LEADS (SINOV DARSI & HAMKORLIK) ==================== */
let adminLeads = [];
let adminLeadsFilter = 'all';

function escapeLeadHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function loadAdminLeads() {
  const password = sessionStorage.getItem(ADMIN_SESSION_PASSWORD_KEY) || localStorage.getItem(ADMIN_PWD_STORAGE_KEY) || 'komil2011';
  try {
    const res = await fetch('/api/leads', { headers: { 'x-admin-password': password } });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || 'Arizalar yuklanmadi');
    adminLeads = data.leads || [];
    renderAdminLeads();
  } catch (err) {
    console.warn('Leads load:', err.message);
  }
}

function setLeadsFilter(filterKey) {
  adminLeadsFilter = filterKey || 'all';
  document.querySelectorAll('.lead-filter-btn').forEach(btn => {
    const active = btn.getAttribute('data-lead-filter') === adminLeadsFilter;
    btn.className = active
      ? 'lead-filter-btn px-3 py-1.5 rounded-lg bg-brand-indigo text-white text-xs font-bold cursor-pointer'
      : 'lead-filter-btn px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-semibold cursor-pointer';
  });
  renderAdminLeads();
}

function renderAdminLeads() {
  const newCount = adminLeads.filter(l => l.status !== 'contacted').length;
  const trialCount = adminLeads.filter(l => l.type === 'trial_lesson').length;
  const partnerCount = adminLeads.filter(l => l.type === 'partnership').length;

  const badge = document.getElementById('badgeLeadsCount');
  const kpiNew = document.getElementById('leadsKpiNew');
  const kpiTrial = document.getElementById('leadsKpiTrial');
  const kpiPartner = document.getElementById('leadsKpiPartner');
  if (badge) badge.innerText = newCount;
  if (kpiNew) kpiNew.innerText = newCount;
  if (kpiTrial) kpiTrial.innerText = trialCount;
  if (kpiPartner) kpiPartner.innerText = partnerCount;

  const tbody = document.getElementById('leadsTableBody');
  if (!tbody) return;

  const filtered = adminLeads.filter(l => {
    if (adminLeadsFilter === 'all') return true;
    if (adminLeadsFilter === 'new') return l.status !== 'contacted';
    if (adminLeadsFilter === 'contacted') return l.status === 'contacted';
    return l.type === adminLeadsFilter;
  });

  if (!filtered.length) {
    tbody.innerHTML = '<tr><td colspan="7" class="px-4 py-10 text-center text-gray-500">Bu bo\'limda hozircha arizalar yo\'q</td></tr>';
    return;
  }

  tbody.innerHTML = filtered.map(lead => {
    const isTrial = lead.type === 'trial_lesson';
    const isPartner = lead.type === 'partnership';
    const typeBadge = isTrial
      ? '<span class="px-2 py-0.5 rounded-full bg-brand-indigo/15 text-brand-indigoLight border border-brand-indigo/30 text-[10px] font-bold">Sinov darsi</span>'
      : (isPartner
          ? '<span class="px-2 py-0.5 rounded-full bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/30 text-[10px] font-bold">Hamkorlik</span>'
          : '<span class="px-2 py-0.5 rounded-full bg-brand-amber/15 text-brand-amber border border-brand-amber/30 text-[10px] font-bold">OTM Ariza</span>');

    const isDone = lead.status === 'contacted';
    const statusBadge = isDone
      ? '<span class="px-2.5 py-1 rounded-full bg-brand-emerald/15 text-brand-emerald border border-brand-emerald/30 text-[10px] font-bold">Bog\'lanildi</span>'
      : '<span class="px-2.5 py-1 rounded-full bg-brand-amber/15 text-brand-amber border border-brand-amber/30 text-[10px] font-bold">Yangi</span>';

    const who = escapeLeadHtml(lead.org || lead.name || '-');
    const detailParts = [lead.targetName, lead.subject, lead.packageName].filter(Boolean).map(escapeLeadHtml);
    const createdStr = lead.createdAt ? new Date(lead.createdAt).toLocaleString('uz-UZ') : '-';
    const nextStatus = isDone ? 'new' : 'contacted';
    const btnText = isDone ? 'Yangi qilish' : 'Bog\'lanildi';

    return `
      <tr class="hover:bg-white/[0.02] transition-colors">
        <td class="py-3.5 px-4">
          <div class="font-mono font-bold text-white">${escapeLeadHtml(lead.id)}</div>
          <div class="text-[10px] text-gray-400 mt-0.5">${escapeLeadHtml(createdStr)}</div>
        </td>
        <td class="py-3.5 px-4">${typeBadge}</td>
        <td class="py-3.5 px-4 font-semibold text-white">${who}</td>
        <td class="py-3.5 px-4 font-mono text-brand-cyan">${escapeLeadHtml(lead.phone)}</td>
        <td class="py-3.5 px-4 text-gray-300">${detailParts.join(' • ') || '-'}</td>
        <td class="py-3.5 px-4">${statusBadge}</td>
        <td class="py-3.5 px-4 text-right">
          <button type="button" onclick="updateLeadStatus('${escapeLeadHtml(lead.id)}', '${nextStatus}')" class="px-3 py-1.5 rounded-lg ${isDone ? 'bg-white/10 text-gray-300 hover:text-white' : 'bg-brand-emerald/15 text-brand-emerald hover:bg-brand-emerald hover:text-white border border-brand-emerald/30'} text-[11px] font-bold cursor-pointer">${btnText}</button>
        </td>
      </tr>
    `;
  }).join('');
}

async function updateLeadStatus(id, status) {
  const password = sessionStorage.getItem(ADMIN_SESSION_PASSWORD_KEY) || localStorage.getItem(ADMIN_PWD_STORAGE_KEY) || 'komil2011';
  try {
    const res = await fetch('/api/leads/status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
      body: JSON.stringify({ id, status })
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.error || 'Holat saqlanmadi');
    showToast("Ariza holati yangilandi!", "success");
    await loadAdminLeads();
  } catch (err) {
    showToast(err.message, "error");
  }
}

// Global exposure
window.handleAdminLogin = handleAdminLogin;
window.handleAdminLogout = handleAdminLogout;
window.togglePasswordVisibility = togglePasswordVisibility;
window.handleChangeAdminPassword = handleChangeAdminPassword;
window.switchTab = switchTab;
window.renderAdminUnivTable = renderAdminUnivTable;
window.openAddUnivModal = openAddUnivModal;
window.closeUnivModal = closeUnivModal;
window.editUniv = editUniv;
window.handleSaveUniv = handleSaveUniv;
window.deleteUniv = deleteUniv;
window.populateFacultyUnivSelector = populateFacultyUnivSelector;
window.viewFacultiesForUniv = viewFacultiesForUniv;
window.renderAdminFacultyList = renderAdminFacultyList;
window.openAddFacultyModal = openAddFacultyModal;
window.closeFacultyModal = closeFacultyModal;
window.editFaculty = editFaculty;
window.handleSaveFaculty = handleSaveFaculty;
window.deleteFaculty = deleteFaculty;
window.toggleAnnouncementPreview = toggleAnnouncementPreview;
window.handleSaveAnnouncement = handleSaveAnnouncement;
window.downloadDataJsFile = downloadDataJsFile;
window.copyDataJsCode = copyDataJsCode;
window.downloadJsonBackup = downloadJsonBackup;
window.handleImportJson = handleImportJson;
window.handleFactoryReset = handleFactoryReset;
window.loadProOrders = loadProOrders;
window.setProOrdersFilter = setProOrdersFilter;
window.confirmProOrder = confirmProOrder;
window.rejectProOrder = rejectProOrder;
window.revokeProOrder = revokeProOrder;
window.viewProProof = viewProProof;
window.closeProProofModal = closeProProofModal;
window.saveProCardSettings = saveProCardSettings;
window.toggleManualProForm = toggleManualProForm;
window.submitManualProOrder = submitManualProOrder;
window.loadAdminLeads = loadAdminLeads;
window.setLeadsFilter = setLeadsFilter;
window.updateLeadStatus = updateLeadStatus;
