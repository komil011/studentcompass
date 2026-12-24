/**
 * StudentCompass — Main Application Controller
 * Handles application lifecycle, bookmarks, authentication (Login & Registration),
 * session state, and toast notifications.
 */

function getApiUrl(path) {
  if (typeof window !== 'undefined' && window.location && window.location.protocol.startsWith('http')) {
    return path;
  }
  return 'http://localhost:3000' + path;
}

// Target 5 Universities State (Unified with saved universities)
let savedUnivIds = [];
try {
  savedUnivIds = JSON.parse(localStorage.getItem('sc_target_5_univs') || localStorage.getItem('sc_saved_univs') || '[]');
  if (!Array.isArray(savedUnivIds)) savedUnivIds = [];
} catch (e) {
  savedUnivIds = [];
}

// Current logged in user session
let currentUser = JSON.parse(localStorage.getItem('sc_current_user') || 'null');

// Registered accounts database
let registeredUsers = JSON.parse(localStorage.getItem('sc_users_db') || '[]');

function isClientProValid(pro) {
  if (!pro || pro.status !== 'active') return false;
  if (!pro.expiresAt) return true;
  return new Date(pro.expiresAt).getTime() > Date.now();
}

window.hasActiveProAccess = function() {
  try {
    if (currentUser && isClientProValid(currentUser.pro)) return true;
    const saved = JSON.parse(localStorage.getItem('sc_pro_access') || 'null');
    if (isClientProValid(saved)) return true;
  } catch {}
  return false;
};

window.triggerProUpgrade = function(reasonText = '') {
  if (typeof window.openProAnalysisModal === 'function') {
    window.openProAnalysisModal();
    return;
  }
  if (reasonText && typeof window.showToast === 'function') {
    window.showToast('Compass PRO', reasonText, true);
  }
  window.location.href = 'prognosis.html?buyPro=1';
};

window.syncGlobalProAccess = async function() {
  try {
    const lastOrder = JSON.parse(localStorage.getItem('sc_last_pro_order') || 'null');
    const params = new URLSearchParams();
    if (lastOrder && lastOrder.id) params.set('orderId', lastOrder.id);
    if (currentUser && currentUser.phone) params.set('phone', currentUser.phone);
    if (currentUser && currentUser.username) params.set('username', currentUser.username);
    if (currentUser && currentUser.telegramId) params.set('telegramId', currentUser.telegramId);
    if (!params.toString()) return window.hasActiveProAccess();

    const res = await fetch(getApiUrl('/api/pro-orders/check-access?' + params.toString()));
    const data = await res.json();
    if (data && data.active && data.pro) {
      localStorage.setItem('sc_pro_access', JSON.stringify(data.pro));
      if (currentUser) {
        currentUser.pro = data.pro;
        localStorage.setItem('sc_current_user', JSON.stringify(currentUser));
      }
    } else if (data && data.active === false) {
      localStorage.removeItem('sc_pro_access');
      if (currentUser) {
        currentUser.pro = null;
        localStorage.setItem('sc_current_user', JSON.stringify(currentUser));
      }
    }
    if (typeof renderAuthUI === 'function') renderAuthUI();
    if (typeof window.calculatePrognosis === 'function') window.calculatePrognosis();
  } catch {}
  return window.hasActiveProAccess();
};

window.getSavedUnivIds = function() {
  return savedUnivIds;
};

window.getCurrentUser = function() {
  return currentUser;
};

function updateUserCountUI(animated = false) {
  // Real metrics only (no synthetic live user counts)
  const univCountEl = document.getElementById('realUnivCountMetric');
  if (univCountEl && typeof UNIVERSITIES_DATABASE !== 'undefined') {
    univCountEl.innerText = UNIVERSITIES_DATABASE.length + ' ta';
  }
}
window.updateUserCountUI = updateUserCountUI;

function checkIsAuthenticated() {
  const isAuth = (sessionStorage.getItem('sc_authenticated') === 'true' || localStorage.getItem('sc_authenticated') === 'true') && currentUser !== null;
  return isAuth;
}
window.checkIsAuthenticated = checkIsAuthenticated;

/**
 * Check authentication before allowing interactive actions
 * @param {string} customMessage - Notification text for the user
 * @returns {boolean} true if authenticated, false otherwise
 */
function requireAuth(customMessage = null) {
  if (!checkIsAuthenticated()) {
    const msg = customMessage || "Ushbu imkoniyatdan to'liq foydalanish uchun avval ro'yxatdan o'ting!";
    showToast("Ro'yxatdan o'ting", msg, true);
    openLoginModal('register');
    return false;
  }
  return true;
}
window.requireAuth = requireAuth;

/**
 * Initialize application on page ready
 */
document.addEventListener("DOMContentLoaded", () => {
  safeInitLucide();
  updateSavedBadge();
  updateUserCountUI(false);
  renderAuthUI();
  if (window.calculatePrognosis) window.calculatePrognosis();
  if (window.filterUniversities) window.filterUniversities();

  // Do not force registration modal on page load
  closeLoginModal(true);
});

function safeInitLucide(root = null) {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    try {
      if (root && root.nodeType === 1) {
        window.lucide.createIcons({ root: root });
      } else {
        window.lucide.createIcons();
      }
    } catch (err) {
      console.warn("Lucide icon init warning:", err);
    }
  }
}
window.safeInitLucide = safeInitLucide;

/**
 * ==================== AUTHENTICATION & REGISTRATION LOGIC ====================
 */

/**
 * Open modal with a specific active tab ('register' | 'login')
 * @param {string} tab - 'register' or 'login'
 * @param {boolean} isEnforced - true when registration/login is strictly required
 */
function openLoginModal(tab = 'register', isEnforced = false) {
  const modal = document.getElementById('loginModal') || document.getElementById('authGateModal');
  const closeBtn = document.getElementById('closeLoginModalBtn') || document.getElementById('closeAuthGateBtn');

  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.style.setProperty('display', 'flex', 'important');
    modal.style.setProperty('display', 'flex', 'important');
    document.body.classList.add('overflow-hidden');

    if (closeBtn) {
      if (isEnforced) {
        closeBtn.classList.add('hidden');
      } else {
        closeBtn.classList.remove('hidden');
      }
    }
    switchAuthTab(tab);
  }
}
window.openLoginModal = openLoginModal;

function closeLoginModal(force = false) {
  const modal = document.getElementById('loginModal') || document.getElementById('authGateModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.setProperty('display', 'none', 'important');
    modal.style.setProperty('display', 'none', 'important');
    document.body.classList.remove('overflow-hidden');
  }
}
window.closeLoginModal = closeLoginModal;

function handleBackdropClick() {
  closeLoginModal();
}
window.handleBackdropClick = handleBackdropClick;

// Close modals on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLoginModal();
    if (typeof closeEditProfileModal === 'function') {
      closeEditProfileModal();
    }
  }
});

/**
 * Switch tabs between Kirish and Ro'yxatdan o'tish
 */
function switchAuthTab(tab) {
  const tabBtnLogin = document.getElementById('tabBtnLogin');
  const tabBtnRegister = document.getElementById('tabBtnRegister');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const forgotForm = document.getElementById('forgotForm');
  const title = document.getElementById('authModalTitle');
  const subtitle = document.getElementById('authModalSubtitle');

  const t = window.getTranslation || (k => k);

  if (tab === 'forgot') {
    if (tabBtnLogin) tabBtnLogin.className = "py-2.5 text-xs font-bold rounded-lg transition-all text-gray-400 hover:text-white";
    if (tabBtnRegister) tabBtnRegister.className = "py-2.5 text-xs font-bold rounded-lg transition-all text-gray-400 hover:text-white";
    if (loginForm) loginForm.classList.add('hidden');
    if (registerForm) registerForm.classList.add('hidden');
    if (forgotForm) forgotForm.classList.remove('hidden');
    if (title) title.innerText = "Parolni tiklash & yangilash";
    if (subtitle) subtitle.innerText = "Loginingizni tasdiqlang va yangi parol o'rnating";

    // Auto-populate username if previously typed in login
    const loginUser = document.getElementById('loginUsernameInput');
    const forgotUser = document.getElementById('forgotUsernameInput');
    if (loginUser && forgotUser && loginUser.value.trim() && !forgotUser.value.trim()) {
      forgotUser.value = loginUser.value.trim();
    }
  } else if (tab === 'login') {
    if (tabBtnLogin) {
      tabBtnLogin.className = "py-2.5 text-xs font-bold rounded-lg transition-all text-white bg-brand-indigo shadow-md shadow-indigo-500/20";
    }
    if (tabBtnRegister) {
      tabBtnRegister.className = "py-2.5 text-xs font-bold rounded-lg transition-all text-gray-400 hover:text-white";
    }
    if (loginForm) loginForm.classList.remove('hidden');
    if (registerForm) registerForm.classList.add('hidden');
    if (forgotForm) forgotForm.classList.add('hidden');
    if (title) title.innerText = t('auth_portal_title') || "Abituriyent Portali";
    if (subtitle) subtitle.innerText = t('auth_portal_sub') || "Platformaga kirish uchun login va parolingizni kiriting";
  } else {
    if (tabBtnLogin) {
      tabBtnLogin.className = "py-2.5 text-xs font-bold rounded-lg transition-all text-gray-400 hover:text-white";
    }
    if (tabBtnRegister) {
      tabBtnRegister.className = "py-2.5 text-xs font-bold rounded-lg transition-all text-white bg-brand-emerald shadow-md shadow-emerald-500/20";
    }
    if (loginForm) loginForm.classList.add('hidden');
    if (registerForm) registerForm.classList.remove('hidden');
    if (forgotForm) forgotForm.classList.add('hidden');
    if (title) title.innerText = t('tab_register') || "Abituriyent Ro'yxati";
    if (subtitle) subtitle.innerText = "Shaxsiy kabinet oching va 100% bepul foydalaning";
  }
  const modal = document.getElementById('loginModal') || document.getElementById('authGateModal');
  if (modal) safeInitLucide(modal);
}
window.switchAuthTab = switchAuthTab;

/**
 * Show / Hide password toggle
 */
function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    btn.innerText = "Yashirish";
  } else {
    input.type = 'password';
    btn.innerText = "Ko'rsatish";
  }
}
window.togglePasswordVisibility = togglePasswordVisibility;

/**
 * Check password strength meter
 */
function checkPasswordStrength(val) {
  const bar = document.getElementById('passStrengthBar');
  const label = document.getElementById('passStrengthLabel');
  if (!bar || !label) return;

  if (!val || val.length === 0) {
    bar.style.width = '0%';
    bar.className = 'h-full bg-brand-rose transition-all duration-300';
    label.innerText = 'Oddiy';
    return;
  }

  let strength = 0;
  if (val.length >= 6) strength += 30;
  if (val.length >= 8) strength += 25;
  if (/[0-9]/.test(val)) strength += 20;
  if (/[A-Z]/.test(val) || /[!@#$%^&*]/.test(val)) strength += 25;

  bar.style.width = strength + '%';
  if (strength < 50) {
    bar.className = 'h-full bg-brand-rose transition-all duration-300';
    label.innerText = 'Kuchsiz';
    label.className = 'text-[10px] text-brand-rose font-mono';
  } else if (strength < 80) {
    bar.className = 'h-full bg-brand-amber transition-all duration-300';
    label.innerText = "O'rtacha";
    label.className = 'text-[10px] text-brand-amber font-mono';
  } else {
    bar.className = 'h-full bg-brand-emerald transition-all duration-300';
    label.innerText = 'Kuchli';
    label.className = 'text-[10px] text-brand-emerald font-mono';
  }
}
window.checkPasswordStrength = checkPasswordStrength;

/**
 * Handle new User Registration (Username + Password)
 */
function handleRegisterSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('regFullName').value.trim();
  const username = document.getElementById('regUsername').value.trim().toLowerCase();
  const region = document.getElementById('regRegion').value;
  const targetDirection = document.getElementById('regTargetDirection').value;
  const pass = document.getElementById('regPassInput').value;

  if (name.length < 3) {
    showToast("Xatolik", "Iltimos, to'liq ism-sharifingizni kiriting", true);
    return;
  }
  if (!username || username.length < 3) {
    showToast("Xatolik", "Login kamida 3 ta belgidan iborat bo'lishi kerak", true);
    return;
  }
  if (!/^[a-zA-Z0-9_.-]+$/.test(username)) {
    showToast("Xatolik", "Login faqat lotin harflari, raqamlar va _ belgilaridan iborat bo'lishi mumkin", true);
    return;
  }
  if (!pass || pass.length < 6) {
    showToast("Xatolik", "Parol kamida 6 ta belgidan iborat bo'lishi kerak", true);
    return;
  }

  // Check if username already exists
  const isExisting = registeredUsers.some(u => u.username && u.username.toLowerCase() === username);
  if (isExisting) {
    showToast("Xatolik", `"${username}" logini allaqachon band! Iltimos, boshqa login tanlang.`, true);
    return;
  }

  // Create User Object
  const newUser = {
    name: name,
    username: username,
    password: pass,
    region: region,
    targetDirection: targetDirection,
    registeredAt: new Date().toISOString()
  };

  registeredUsers.push(newUser);
  localStorage.setItem('sc_users_db', JSON.stringify(registeredUsers));

  // Async sync with backend users.json
  try {
    fetch(getApiUrl('/api/register'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser)
    }).catch(() => {});
  } catch {}

  currentUser = newUser;
  sessionStorage.setItem('sc_authenticated', 'true');
  localStorage.setItem('sc_authenticated', 'true');
  localStorage.setItem('sc_current_user', JSON.stringify(currentUser));
  
  closeLoginModal(true);
  renderAuthUI();

  

  showToast("Tabriklaymiz!", `Xush kelibsiz, ${name}! Shaxsiy kabinetingiz muvaffaqiyatli yaratildi.`);
}
window.handleRegisterSubmit = handleRegisterSubmit;

/**
 * Handle Telegram Bot One-Click Authentication & Polling
 */
let tgPollingInterval = null;

async function startTelegramAuth() {
  try {
    const res = await fetch(getApiUrl('/api/create-telegram-session'));
    const data = await res.json();
    if (data.success && data.botUrl) {
      window.open(data.botUrl, '_blank');
      showToast("Telegram ochilmoqda...", "Botda «Raqamni yuborish» va «Tasdiqlash» tugmasini bosing");

      if (tgPollingInterval) clearInterval(tgPollingInterval);
      tgPollingInterval = setInterval(async () => {
        try {
          const checkRes = await fetch(getApiUrl(`/api/check-telegram-session?token=${data.token}`));
          const checkData = await checkRes.json();
          if (checkData.authenticated && checkData.user) {
            clearInterval(tgPollingInterval);
            currentUser = checkData.user;
            sessionStorage.setItem('sc_authenticated', 'true');
            localStorage.setItem('sc_authenticated', 'true');
            localStorage.setItem('sc_current_user', JSON.stringify(currentUser));
            closeLoginModal(true);
            renderAuthUI();
            showToast("Muvaffaqiyatli!", `Xush kelibsiz, ${checkData.user.name}!`);
          }
        } catch {}
      }, 2500);
      return;
    }
  } catch (err) {
    console.warn("Direct session creation failed, opening bot directly:", err);
  }
  window.open('https://t.me/studentcompass_bot', '_blank');
}
window.startTelegramAuth = startTelegramAuth;

/**
 * Handle User Login (Username, @Username, or Phone + Password)
 */
async function handleLoginSubmit(e) {
  if (e) e.preventDefault();
  const usernameInput = document.getElementById('loginUsernameInput');
  const passInput = document.getElementById('loginPassInput');
  const rawUsername = usernameInput ? usernameInput.value.trim() : '';
  const pass = passInput ? passInput.value : '';

  if (!rawUsername) {
    showToast("Xatolik", "Iltimos, login yoki telefon raqamingizni kiriting", true);
    return;
  }
  if (!pass) {
    showToast("Xatolik", "Iltimos, parolingizni kiriting", true);
    return;
  }

  // 1. Try Backend API first (Checks Telegram-registered users and centralized users.json)
  try {
    const res = await fetch(getApiUrl('/api/login'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: rawUsername, password: pass })
    });
    const data = await res.json();
    if (data.success && data.user) {
      currentUser = data.user;
      sessionStorage.setItem('sc_authenticated', 'true');
      localStorage.setItem('sc_authenticated', 'true');
      localStorage.setItem('sc_current_user', JSON.stringify(currentUser));
      closeLoginModal(true);
      renderAuthUI();
      showToast("Muvaffaqiyatli!", `Xush kelibsiz, ${data.user.name}!`);
      return;
    } else if (res.status === 401) {
      showToast("Xatolik", data.error || "Kiritilgan parol noto'g'ri!", true);
      return;
    }
  } catch (err) {
    console.warn("Server login error, checking local fallback:", err);
  }

  // 2. Fallback to browser LocalStorage database
  const cleanInput = rawUsername.toLowerCase().replace(/^@/, '');
  const cleanPhone = rawUsername.replace(/[\s\-()]/g, '');

  const foundUser = registeredUsers.find(u => {
    const uName = (u.username || '').toLowerCase();
    const uPhone = (u.phone || '').replace(/[\s\-()]/g, '');
    return uName === cleanInput || uPhone === cleanPhone || (uPhone && cleanPhone && uPhone.endsWith(cleanPhone));
  });

  if (!foundUser) {
    showToast("Xatolik", `"${rawUsername}" topilmadi! Iltimos, Telegram orqali yoki saytda ro'yxatdan o'ting.`, true);
    return;
  }

  if (foundUser.password !== pass) {
    showToast("Xatolik", "Kiritilgan parol noto'g'ri! Iltimos, qaytadan tekshirib kiring.", true);
    return;
  }

  currentUser = foundUser;
  sessionStorage.setItem('sc_authenticated', 'true');
  localStorage.setItem('sc_authenticated', 'true');
  localStorage.setItem('sc_current_user', JSON.stringify(currentUser));
  closeLoginModal(true);
  renderAuthUI();
  showToast("Muvaffaqiyatli!", `Xush kelibsiz, ${foundUser.name}!`);
}
window.handleLoginSubmit = handleLoginSubmit;

/**
 * Handle User Logout
 */
function handleLogout() {
  currentUser = null;
  localStorage.removeItem('sc_current_user');
  localStorage.removeItem('sc_authenticated');
  sessionStorage.removeItem('sc_authenticated');
  if (typeof closeEditProfileModal === 'function') {
    closeEditProfileModal();
  }
  renderAuthUI();
  showToast("Tizimdan chiqildi", "Siz shaxsiy kabinetdan chiqdingiz.");
}
window.handleLogout = handleLogout;

/**
 * Profile Edit Modal Controls
 */
function openEditProfileModal() {
  if (!currentUser) {
    openLoginModal('login');
    return;
  }
  const modal = document.getElementById('editProfileModal');
  const avatar = document.getElementById('profileEditAvatar');
  const nameInput = document.getElementById('editFullName');
  const usernameInput = document.getElementById('editUsername');
  const regionSelect = document.getElementById('editRegion');
  const directionSelect = document.getElementById('editTargetDirection');
  const scoreInput = document.getElementById('editTestScore');

  if (avatar) {
    const parts = currentUser.name.split(' ');
    const initials = parts.map(p => p[0]).join('').slice(0, 2).toUpperCase() || 'U';
    avatar.innerText = initials;
  }

  if (nameInput) nameInput.value = currentUser.name || '';
  if (usernameInput) usernameInput.value = currentUser.username || '';
  if (regionSelect && currentUser.region) regionSelect.value = currentUser.region;
  if (directionSelect && currentUser.targetDirection) directionSelect.value = currentUser.targetDirection;
  if (scoreInput) scoreInput.value = currentUser.testScore || currentScore || 145.5;

  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    safeInitLucide(modal);
  }
}
window.openEditProfileModal = openEditProfileModal;

function closeEditProfileModal() {
  const modal = document.getElementById('editProfileModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}
window.closeEditProfileModal = closeEditProfileModal;

function handleProfileUpdateSubmit(e) {
  e.preventDefault();
  if (!currentUser) return;

  const name = document.getElementById('editFullName').value.trim();
  const username = document.getElementById('editUsername').value.trim().toLowerCase();
  const region = document.getElementById('editRegion').value;
  const direction = document.getElementById('editTargetDirection').value;
  const score = parseFloat(document.getElementById('editTestScore').value);

  if (name.length < 3) {
    showToast("Xatolik", "Ism-sharifingizni to'liq kiriting", true);
    return;
  }
  if (!username || username.length < 3) {
    showToast("Xatolik", "Login kamida 3 ta belgidan iborat bo'lishi kerak", true);
    return;
  }

  // Update inside registered database
  const userIdx = registeredUsers.findIndex(u => u.username && u.username.toLowerCase() === (currentUser.username || '').toLowerCase());
  if (userIdx !== -1) {
    registeredUsers[userIdx].name = name;
    registeredUsers[userIdx].username = username;
    registeredUsers[userIdx].region = region;
    registeredUsers[userIdx].targetDirection = direction;
    if (!isNaN(score) && score >= 0) registeredUsers[userIdx].testScore = score;
    localStorage.setItem('sc_users_db', JSON.stringify(registeredUsers));
  }

  currentUser.name = name;
  currentUser.username = username;
  currentUser.region = region;
  currentUser.targetDirection = direction;
  if (!isNaN(score) && score >= 0) {
    currentUser.testScore = score;
    if (window.syncScore) window.syncScore(score);
  }

  localStorage.setItem('sc_current_user', JSON.stringify(currentUser));

  

  renderAuthUI();
  closeEditProfileModal();
  showToast("Saqlandi!", "Profilingiz muvaffaqiyatli yangilandi.");
}
window.handleProfileUpdateSubmit = handleProfileUpdateSubmit;

/**
 * Update UI for authenticated user state in Navbar & Drawer
 */
function renderAuthUI() {
  const desktopContainer = document.getElementById('navAuthContainer') || document.getElementById('authHeaderContainer');
  const mobileContainer = document.getElementById('mobileAuthContainer');
  const t = window.getTranslation || (k => k);

  if (currentUser) {
    // Generate initials (e.g. Jasur Aliyev -> JA)
    const parts = currentUser.name.split(' ');
    const initials = parts.map(p => p[0]).join('').slice(0, 2).toUpperCase() || 'U';
    const editLabel = t('nav_profile_edit') || "Profilni tahrirlash";
    const logoutLabel = t('nav_logout') || "Chiqish";

    const userHtml = `
      <div class="flex items-center gap-1 p-0.5 sm:p-1 rounded-xl bg-brand-card border border-brand-indigo/30 shadow-md flex-shrink-0">
        <button onclick="openEditProfileModal()" class="flex items-center gap-1.5 sm:gap-2 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-lg hover:bg-white/5 transition-all text-left cursor-pointer" title="${editLabel}">
          <div class="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-gradient-to-tr from-brand-indigo to-brand-cyan flex items-center justify-center font-bold text-[11px] sm:text-xs text-white flex-shrink-0">
            ${initials}
          </div>
          <div class="flex flex-col min-w-0">
            <span class="text-xs font-bold text-white leading-tight max-w-[75px] sm:max-w-[95px] xl:max-w-[125px] truncate whitespace-nowrap flex items-center gap-1">${currentUser.name} ${(window.hasActiveProAccess && window.hasActiveProAccess()) ? '<span class="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-400/30 text-[8px] sm:text-[9px] font-mono font-bold">PRO</span>' : ''}</span>
            <span class="text-[8px] sm:text-[9px] text-brand-emerald flex items-center gap-1 leading-none mt-0.5 whitespace-nowrap">
              <span class="w-1.5 h-1.5 rounded-full bg-brand-emerald"></span> Online
            </span>
          </div>
        </button>
        <button onclick="openEditProfileModal()" class="p-1 sm:p-1.5 rounded-lg text-gray-400 hover:text-brand-indigoLight hover:bg-white/5 transition-colors cursor-pointer" title="${editLabel}">
          <i data-lucide="edit-3" class="w-3 h-3 sm:w-3.5 sm:h-3.5"></i>
        </button>
        <button onclick="handleLogout()" class="p-1 sm:p-1.5 rounded-lg text-gray-400 hover:text-brand-rose hover:bg-white/5 transition-colors cursor-pointer" title="${logoutLabel}">
          <i data-lucide="log-out" class="w-3 h-3 sm:w-3.5 sm:h-3.5"></i>
        </button>
      </div>
    `;

    const mobileHtml = `
      <div class="w-full flex items-center justify-between p-3 rounded-xl bg-brand-card border border-brand-indigo/30">
        <div class="flex items-center gap-2.5 cursor-pointer" onclick="openEditProfileModal(); toggleMobileMenu();">
          <div class="w-8 h-8 rounded-lg bg-brand-indigo flex items-center justify-center font-bold text-xs text-white">
            ${initials}
          </div>
          <div>
            <div class="text-xs font-bold text-white flex items-center gap-1.5">
              ${currentUser.name}
              <i data-lucide="edit-3" class="w-3 h-3 text-brand-indigoLight"></i>
            </div>
            <div class="text-[10px] text-brand-emerald">${currentUser.username ? '@' + currentUser.username + ' • ' : ''}${currentUser.region || "O'zbekiston"} • ${editLabel}</div>
          </div>
        </div>
        <button onclick="handleLogout()" class="px-3 py-1.5 rounded-lg bg-brand-rose/15 text-brand-rose text-xs font-semibold cursor-pointer">
          ${logoutLabel}
        </button>
      </div>
    `;

    if (desktopContainer) desktopContainer.innerHTML = userHtml;
    if (mobileContainer) mobileContainer.innerHTML = mobileHtml;
  } else {
    const loginText = t('nav_login') || "Kabinetga kirish";
    const defaultDesktop = `
      <button onclick="openLoginModal('login')" class="relative inline-flex items-center justify-center px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all duration-300 rounded-xl bg-gradient-to-r from-brand-indigo to-indigo-600 hover:from-indigo-500 hover:to-brand-indigo glow-indigo active:scale-95 cursor-pointer">
        <i data-lucide="user-check" class="w-4 h-4 mr-1.5 sm:mr-2"></i>
        <span>${loginText}</span>
      </button>
    `;
    const defaultMobile = `
      <button onclick="openLoginModal('login'); toggleMobileMenu();" class="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-indigo text-white font-semibold glow-indigo cursor-pointer">
        <i data-lucide="log-in" class="w-4 h-4"></i> <span>${loginText}</span>
      </button>
    `;

    if (desktopContainer) desktopContainer.innerHTML = defaultDesktop;
    if (mobileContainer) mobileContainer.innerHTML = defaultMobile;
  }

  safeInitLucide(desktopContainer);
}
window.renderAuthUI = renderAuthUI;
window.logoutUser = handleLogout;
window.closeProfileModal = closeEditProfileModal;
window.openProfileModal = openEditProfileModal;

/**
 * Global Toast Notification
 */
let toastTimeout = null;
function showToast(title, message, isError = false) {
  const toast = document.getElementById('toastNotification');
  const toastTitle = document.getElementById('toastTitle');
  const toastMessage = document.getElementById('toastMessage');
  const toastIcon = document.getElementById('toastIcon');

  if (!toast) return;

  if (toastTitle) toastTitle.innerText = title;
  if (toastMessage) toastMessage.innerText = message;

  if (toastIcon) {
    if (isError) {
      toastIcon.className = "w-8 h-8 rounded-xl bg-brand-rose/20 text-brand-rose flex items-center justify-center flex-shrink-0";
      toastIcon.innerHTML = `<i data-lucide="alert-circle" class="w-5 h-5"></i>`;
    } else {
      toastIcon.className = "w-8 h-8 rounded-xl bg-brand-emerald/20 text-brand-emerald flex items-center justify-center flex-shrink-0";
      toastIcon.innerHTML = `<i data-lucide="check-circle" class="w-5 h-5"></i>`;
    }
  }

  safeInitLucide(toast);

  toast.classList.remove('hidden');
  toast.style.setProperty('display', 'flex', 'important');
  setTimeout(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
  }, 10);

  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-4', 'opacity-0');
    setTimeout(() => {
      toast.classList.add('hidden');
      toast.style.setProperty('display', 'none', 'important');
    }, 300);
  }, 4000);
}
window.showToast = showToast;

/**
 * ==================== BOOKMARKS / DRAWER LOGIC ====================
 */

function toggleSaveUniv(id) {
  if (!requireAuth("5 ta OTMni saqlash uchun avval ro'yxatdan o'ting!")) {
    return;
  }
  const index = savedUnivIds.indexOf(id);
  if (index > -1) {
    savedUnivIds.splice(index, 1);
    showToast("O'chirildi", "OTM 5 talik tanlovdan chiqarildi.");
  } else {
    if (savedUnivIds.length >= 5) {
      showToast("Maksimal 5 ta OTM", "DTM qoidasiga ko'ra ko'pi bilan 5 ta OTM tanlashingiz mumkin.", true);
      return;
    }
    savedUnivIds.push(id);
    showToast("5 talikka qo'shildi!", `Tanlovingiz (#${savedUnivIds.length}) saqlandi.`);
  }

  localStorage.setItem('sc_saved_univs', JSON.stringify(savedUnivIds));
  localStorage.setItem('sc_target_5_univs', JSON.stringify(savedUnivIds));

  updateSavedBadge();
  if (window.calculatePrognosis) window.calculatePrognosis();
  if (window.filterUniversities) window.filterUniversities();
  renderSavedDrawer();
}
window.toggleSaveUniv = toggleSaveUniv;

function updateSavedBadge() {
  const badge = document.getElementById('savedCountBadge');
  if (!badge) return;
  badge.innerText = `${savedUnivIds.length}/5`;
  badge.classList.remove('hidden');
  badge.classList.add('flex');
}
window.updateSavedBadge = updateSavedBadge;

function openSavedDrawer() {
  renderSavedDrawer();
  const drawer = document.getElementById('savedDrawer');
  if (drawer) {
    drawer.classList.remove('hidden');
    drawer.classList.add('flex');
    drawer.style.setProperty('display', 'flex', 'important');
  }
}
window.openSavedDrawer = openSavedDrawer;

function closeSavedDrawer() {
  const drawer = document.getElementById('savedDrawer');
  if (drawer) {
    drawer.classList.add('hidden');
    drawer.classList.remove('flex');
    drawer.style.setProperty('display', 'none', 'important');
  }
}
window.closeSavedDrawer = closeSavedDrawer;

function renderSavedDrawer() {
  const container = document.getElementById('savedDrawerList') || document.getElementById('savedUnivsList');
  if (!container) return;
  container.innerHTML = '';

  if (savedUnivIds.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12 text-gray-400">
        <i data-lucide="bookmark" class="w-10 h-10 mx-auto mb-2 text-gray-600"></i>
        <p class="text-sm font-semibold text-white">5 talik tanlov ro'yxati bo'sh</p>
        <p class="text-xs text-gray-500 mt-1">Katalog yoki prognozdan 5 tagacha OTM tanlang (0/5)</p>
      </div>
    `;
    safeInitLucide(container);
    return;
  }

  const db = (typeof UNIVERSITIES_DATABASE !== 'undefined' && Array.isArray(UNIVERSITIES_DATABASE) && UNIVERSITIES_DATABASE.length > 0)
    ? UNIVERSITIES_DATABASE
    : ((typeof window !== 'undefined' && window.UNIVERSITIES_DATABASE) || []);

  savedUnivIds.forEach((id, idx) => {
    const univ = db.find(u => u.id === id);
    if (!univ) return;

    const item = document.createElement('div');
    item.className = "p-3.5 rounded-xl bg-brand-card border border-white/10 flex items-center justify-between hover:border-brand-indigo/30 transition-all";
    item.innerHTML = `
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-brand-slate border border-white/10 flex items-center justify-center font-bold text-xs text-amber-400 font-mono relative flex-shrink-0">
          #${idx + 1}
        </div>
        <div>
          <h4 class="font-bold text-white text-xs leading-tight">${univ.name}</h4>
          <div class="flex items-center gap-2 text-[10px] text-gray-400 mt-1">
            <span>${univ.region}</span>
            <span>•</span>
            <span class="text-brand-emerald font-mono font-semibold">Grant: ${univ.minGrant}</span>
            <span>•</span>
            <span class="text-brand-indigoLight font-mono">Kontrakt: ${univ.minContract}</span>
          </div>
        </div>
      </div>
      <button onclick="toggleSaveUniv('${univ.id}')" class="p-2 rounded-lg text-gray-400 hover:text-brand-rose hover:bg-white/5 transition-colors cursor-pointer" title="O'chirish">
        <i data-lucide="trash-2" class="w-4 h-4"></i>
      </button>
    `;
    container.appendChild(item);
  });

  safeInitLucide(container);
}
window.renderSavedDrawer = renderSavedDrawer;

function clearAllSaved() {
  savedUnivIds = [];
  localStorage.setItem('sc_saved_univs', JSON.stringify(savedUnivIds));
  localStorage.setItem('sc_target_5_univs', JSON.stringify(savedUnivIds));
  updateSavedBadge();
  renderSavedDrawer();
  if (window.filterUniversities) window.filterUniversities();
  if (window.calculatePrognosis) window.calculatePrognosis();
  showToast("Tozalandi", "5 talik tanlov ro'yxati tozalandi.");
}
window.clearAllSaved = clearAllSaved;

/* ==================== PRIVACY POLICY & TERMS MODALS ==================== */
function openPrivacyModal() {
  let modal = document.getElementById('scPrivacyModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'scPrivacyModal';
    modal.className = "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md";
    modal.innerHTML = `
      <div class="relative w-full max-w-xl max-h-[85vh] bg-brand-card rounded-3xl border border-white/15 shadow-2xl p-6 sm:p-8 flex flex-col space-y-4">
        <div class="flex items-center justify-between pb-3 border-b border-white/10">
          <div class="flex items-center gap-2">
            <i data-lucide="shield-check" class="w-5 h-5 text-brand-emerald"></i>
            <h3 class="font-bold text-white text-base">Maxfiylik Siyosati — StudentCompass</h3>
          </div>
          <button onclick="closePrivacyModal()" class="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>
        <div class="overflow-y-auto space-y-3 text-xs text-gray-300 leading-relaxed pr-1">
          <p><strong>1. Umumiy qoidalar:</strong> StudentCompass platformasi abituriyentlarning shaxsiy ma'lumotlari xavfsizligini O'zbekiston Respublikasining «Shaxsiy ma'lumotlar to'g'risida»gi Qonuniga muvofiq qat'iy himoya qiladi.</p>
          <p><strong>2. Yig'iladigan ma'lumotlar:</strong> Platformadan foydalanishda foydalanuvchining ismi, telefon raqami va tanlangan OTMlar tarixi faqat tahlil va qulaylik maqsadida saqlanadi.</p>
          <p><strong>3. Uchinchi shaxslarga berilmaslik:</strong> Sizning shaxsiy ma'lumotlaringiz hech qanday tijoriy maqsadlarda uchinchi shaxslarga sotilmaydi yoki topshirilmaydi.</p>
          <p><strong>4. Ma'lumotlarni o'chirish:</strong> Foydalanuvchi istalgan vaqtda o'z profilini tahrirlashi yoki ma'lumotlarini butunlay o'chirib yuborish huquqiga ega.</p>
        </div>
        <div class="pt-3 border-t border-white/10 flex justify-end">
          <button onclick="closePrivacyModal()" class="px-5 py-2.5 rounded-xl bg-brand-indigo hover:bg-indigo-600 text-white font-semibold text-xs transition-all cursor-pointer">
            Tushundim
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    safeInitLucide(modal);
  }
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}
window.openPrivacyModal = openPrivacyModal;

function closePrivacyModal() {
  const modal = document.getElementById('scPrivacyModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}
window.closePrivacyModal = closePrivacyModal;

function openTermsModal() {
  let modal = document.getElementById('scTermsModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'scTermsModal';
    modal.className = "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md";
    modal.innerHTML = `
      <div class="relative w-full max-w-xl max-h-[85vh] bg-brand-card rounded-3xl border border-white/15 shadow-2xl p-6 sm:p-8 flex flex-col space-y-4">
        <div class="flex items-center justify-between pb-3 border-b border-white/10">
          <div class="flex items-center gap-2">
            <i data-lucide="file-text" class="w-5 h-5 text-brand-indigoLight"></i>
            <h3 class="font-bold text-white text-base">Foydalanish Shartlari — StudentCompass</h3>
          </div>
          <button onclick="closeTermsModal()" class="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>
        <div class="overflow-y-auto space-y-3 text-xs text-gray-300 leading-relaxed pr-1">
          <p><strong>1. Xizmat maqsadi:</strong> StudentCompass — abituriyentlarga O'zbekiston oliy ta'lim muassasalariga kirish ballari, kvotalari va imkoniyatlarini hisoblashda yordam beruvchi bepul axborot-tahliliy platformadir.</p>
          <p><strong>2. Axborotning rasmiyligi:</strong> Saytdagi barcha ballar va parametrlar Bilimni baholash agentligi (DTM) hamda Oliy ta'lim vazirligining rasmiy ochiq ma'lumotlariga asoslangan.</p>
          <p><strong>3. Mas'uliyat:</strong> Platformadagi prognozlar matematik ehtimollik algoritmlari asosida beriladi va rasmiy qabul komissiyasi qarorlarini almashtirmaydi.</p>
          <p><strong>4. Foydalanuvchi majburiyati:</strong> Foydalanuvchi platformadan qonuniy va to'g'ri maqsadlarda foydalanish majburiyatini oladi.</p>
        </div>
        <div class="pt-3 border-t border-white/10 flex justify-end">
          <button onclick="closeTermsModal()" class="px-5 py-2.5 rounded-xl bg-brand-indigo hover:bg-indigo-600 text-white font-semibold text-xs transition-all cursor-pointer">
            Roziman
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    safeInitLucide(modal);
  }
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}
window.openTermsModal = openTermsModal;

function closeTermsModal() {
  const modal = document.getElementById('scTermsModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}
window.closeTermsModal = closeTermsModal;

function toggleMobileMenu() {
  const drawer = document.getElementById('mobileDrawer');
  if (drawer) drawer.classList.toggle('hidden');
}
window.toggleMobileMenu = toggleMobileMenu;

function handleNewsletterSubmit(e) {
  e.preventDefault();
  const emailInput = document.getElementById('newsletterEmail');
  const email = emailInput ? emailInput.value : '';
  showToast("Obuna bo'ldingiz!", `${email} manziliga yangi qabul xabarlari yuboriladi.`);
  if (emailInput) emailInput.value = '';
}
window.handleNewsletterSubmit = handleNewsletterSubmit;

/**
 * ==================== FORGOT & RESET PASSWORD LOGIC ====================
 */
let verifiedForgotUser = null;

function checkForgotUser() {
  const userInput = document.getElementById('forgotUsernameInput');
  const resultBox = document.getElementById('forgotVerifyResult');
  const newPassContainer = document.getElementById('forgotNewPassContainer');

  if (!userInput) return;
  const username = userInput.value.trim().toLowerCase();

  if (!username) {
    showToast("Login kiritilmadi", "Iltimos, avval loginingizni kiriting", true);
    return;
  }

  const user = registeredUsers.find(u => u.username && u.username.toLowerCase() === username);
  if (!user) {
    verifiedForgotUser = null;
    if (resultBox) {
      resultBox.className = "p-3 rounded-xl bg-brand-rose/15 border border-brand-rose/30 text-brand-rose text-xs flex items-center gap-2";
      resultBox.innerHTML = `<i data-lucide="alert-circle" class="w-4 h-4 flex-shrink-0"></i> <span>"${username}" nomli foydalanuvchi topilmadi! Loginingizni tekshirib qayta kiriting.</span>`;
      resultBox.classList.remove('hidden');
      safeInitLucide(resultBox);
    }
    if (newPassContainer) newPassContainer.classList.add('hidden');
    return;
  }

  // Found user! Confirm identity and show existing password so they can confirm
  verifiedForgotUser = user;
  if (resultBox) {
    resultBox.className = "p-3.5 rounded-xl bg-brand-emerald/15 border border-brand-emerald/30 text-white text-xs space-y-1.5";
    resultBox.innerHTML = `
      <div class="flex items-center gap-2 text-brand-emerald font-bold">
        <i data-lucide="check-circle" class="w-4 h-4"></i>
        <span>Foydalanuvchi tasdiqlandi: ${user.name}</span>
      </div>
      <div class="text-[11px] text-gray-300">
        Eski (avvalgi) parolingiz: <span class="font-mono font-bold text-amber-300 bg-black/40 px-2 py-0.5 rounded border border-white/10">${user.password}</span>
      </div>
      <p class="text-[10px] text-gray-400">Endi quyida o'zingiz uchun yangi parol o'rnating va tizimga kiring:</p>
    `;
    resultBox.classList.remove('hidden');
    safeInitLucide(resultBox);
  }

  if (newPassContainer) {
    newPassContainer.classList.remove('hidden');
    const newPassInput = document.getElementById('forgotNewPassInput');
    if (newPassInput) newPassInput.focus();
  }
}
window.checkForgotUser = checkForgotUser;

function handleResetPasswordSubmit(e) {
  e.preventDefault();
  const userInput = document.getElementById('forgotUsernameInput');
  const newPassInput = document.getElementById('forgotNewPassInput');
  const confirmPassInput = document.getElementById('forgotConfirmPassInput');

  if (!userInput) return;
  const username = userInput.value.trim().toLowerCase();

  const user = verifiedForgotUser || registeredUsers.find(u => u.username && u.username.toLowerCase() === username);
  if (!user) {
    showToast("Xatolik", "Avval loginingizni kiritib tekshiring", true);
    checkForgotUser();
    return;
  }

  const newPass = newPassInput ? newPassInput.value : '';
  const confirmPass = confirmPassInput ? confirmPassInput.value : '';

  if (!newPass || newPass.length < 4) {
    showToast("Parol juda qisqa", "Yangi parol kamida 4 ta belgidan iborat bo'lishi kerak", true);
    return;
  }

  if (newPass !== confirmPass) {
    showToast("Mos kelmadi", "Yangi parol va uni tasdiqlash bir xil bo'lishi kerak", true);
    return;
  }

  // Update password in registered database
  const userIdx = registeredUsers.findIndex(u => u.username && u.username.toLowerCase() === user.username.toLowerCase());
  if (userIdx !== -1) {
    registeredUsers[userIdx].password = newPass;
    localStorage.setItem('sc_users_db', JSON.stringify(registeredUsers));
  }

  user.password = newPass;
  currentUser = user;
  localStorage.setItem('sc_current_user', JSON.stringify(currentUser));
  localStorage.setItem('sc_authenticated', 'true');
  sessionStorage.setItem('sc_authenticated', 'true');

  closeLoginModal(true);
  renderAuthUI();
  showToast("Parol yangilandi!", `Xush kelibsiz, ${user.name}! Yangi parolingiz muvaffaqiyatli saqlandi.`);
}
window.handleResetPasswordSubmit = handleResetPasswordSubmit;

function handleForgotPassword() {
  openLoginModal('login');
  switchAuthTab('forgot');
}
window.handleForgotPassword = handleForgotPassword;

/* ==================== SITE ANNOUNCEMENT BANNER & ADMIN REACTIVITY ==================== */
function checkSiteAnnouncementBanner() {
  const raw = localStorage.getItem('student_compass_announcement');
  if (!raw) return;
  try {
    const ann = JSON.parse(raw);
    if (!ann || !ann.enabled || !ann.text) return;

    if (document.getElementById('siteAnnouncementBanner')) return;

    const banner = document.createElement('div');
    banner.id = 'siteAnnouncementBanner';

    const colorClasses = {
      indigo: 'bg-brand-indigo text-white border-b border-brand-indigoLight/30',
      emerald: 'bg-brand-emerald text-white border-b border-emerald-400/30',
      amber: 'bg-brand-amber text-brand-dark border-b border-amber-400/30 font-bold',
      rose: 'bg-brand-rose text-white border-b border-rose-400/30'
    };

    const style = colorClasses[ann.type] || colorClasses.indigo;

    banner.className = `w-full fixed top-0 left-0 right-0 z-50 text-xs py-2 px-4 shadow-lg backdrop-blur-md transition-all flex items-center justify-between gap-3 ${style}`;
    banner.innerHTML = `
      <div class="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
        <div class="flex items-center gap-2 truncate">
          <span class="inline-block animate-pulse">📢</span>
          <span class="truncate">${ann.text}</span>
        </div>
        <div class="flex items-center gap-3 flex-shrink-0">
          ${ann.link ? `<a href="${ann.link}" class="underline hover:opacity-80 font-bold text-[11px]">Batafsil →</a>` : ''}
          <button onclick="document.getElementById('siteAnnouncementBanner').remove(); document.body.style.paddingTop = '0px';" class="p-0.5 hover:opacity-75 cursor-pointer font-bold">✕</button>
        </div>
      </div>
    `;

    document.body.prepend(banner);
    document.body.style.paddingTop = '32px';
  } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  checkSiteAnnouncementBanner();
  if (typeof window.syncGlobalProAccess === 'function') window.syncGlobalProAccess();
});

window.addEventListener('student_compass_db_updated', () => {
  if (window.filterUniversities) window.filterUniversities(true);
  if (window.calculatePrognosis) window.calculatePrognosis();
});

/* ==================== CURSOR INTERACTION ==================== */
document.addEventListener('DOMContentLoaded', () => {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!finePointer.matches || reduceMotion.matches) return;

  const spotlight = document.createElement('div');
  spotlight.id = 'cursorSpotlight';
  const ring = document.createElement('div');
  ring.id = 'cursorRing';
  document.body.appendChild(spotlight);
  document.body.appendChild(ring);

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let ringX = targetX;
  let ringY = targetY;
  let visible = false;

  document.addEventListener('pointermove', (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    if (!visible) {
      visible = true;
      spotlight.style.opacity = '1';
      ring.style.opacity = '1';
    }
    spotlight.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    visible = false;
    spotlight.style.opacity = '0';
    ring.style.opacity = '0';
  });

  function animateCursor() {
    ringX += (targetX - ringX) * 0.16;
    ringY += (targetY - ringY) * 0.16;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  const interactive = document.querySelectorAll(
    'a[href], button, input, [role="button"]'
  );
  interactive.forEach((element) => {
    element.addEventListener('pointerenter', () => ring.classList.add('cursor-active'));
    element.addEventListener('pointerleave', () => ring.classList.remove('cursor-active'));
  });

  const cards = document.querySelectorAll(
    '#hero .glass-card, ' +
    'section.relative.z-10.border-t.border-white\\/10.bg-brand-card\\/40 .grid > a, ' +
    'section.relative.z-10.border-t.border-white\\/10:not(.bg-brand-card\\/40) .glass-card'
  );

  cards.forEach((card) => {
    card.classList.add('interaction-card');

    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;

      card.style.setProperty('--spot-x', `${(px + 0.5) * 100}%`);
      card.style.setProperty('--spot-y', `${(py + 0.5) * 100}%`);
      card.classList.add('cursor-card');

      const rotateX = -py * 5;
      const rotateY = px * 7;
      card.style.transform =
        `translate3d(0, -4px, 0) perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('pointerleave', () => {
      card.classList.remove('cursor-card');
      card.style.transform = '';
    });
  });

  const magneticActions = document.querySelectorAll(
    '#hero a[href], #mainHeader a[href], #mainHeader button'
  );

  magneticActions.forEach((action) => {
    action.classList.add('magnetic-action');

    action.addEventListener('pointermove', (event) => {
      const rect = action.getBoundingClientRect();
      if (!rect) return;
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      action.style.transform =
        `translate3d(${x * 0.09}px, ${y * 0.09}px, 0)`;
    });

    action.addEventListener('pointerleave', () => {
      action.style.transform = '';
    });
  });
});
