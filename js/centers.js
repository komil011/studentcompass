/**
 * StudentCompass — Learning Centers Directory & Partner Monetization Module
 */

(function () {
  const CENTERS_DATABASE = [
    {
      id: "center_registan",
      name: "Registon Ta'lim Markazi",
      region: "Toshkent shahri",
      subjects: ["Matematika", "Fizika", "Ingliz tili", "Tarix", "Biologiya"],
      price: "650,000 so'm / oy",
      avgDtmScore: "152.4 ball",
      branches: "Toshkent, Samarqand, Farg'ona",
      isTopPartner: false,
      badge: "O'quv markazi",
      desc: "DTM blok testlari, IELTS va majburiy fanlar bo'yicha 10 oylik kafolatlangan tayyorlov dasturlari."
    },
    {
      id: "center_najot",
      name: "Najot Ta'lim (IT & Matematika)",
      region: "Toshkent shahri",
      subjects: ["IT & Dasturlash", "Matematika", "Ingliz tili"],
      price: "950,000 so'm / oy",
      avgDtmScore: "156.0 ball",
      branches: "Toshkent, Farg'ona",
      isTopPartner: false,
      badge: "O'quv markazi",
      desc: "TATU, Inha, O'zMU va xalqaro IT OTMlariga kirish uchun Matematika va Dasturlash intensiv kurslari."
    },
    {
      id: "center_thompson",
      name: "Thompson School",
      region: "Toshkent shahri",
      subjects: ["Ingliz tili", "Matematika", "IELTS / CEFR"],
      price: "780,000 so'm / oy",
      avgDtmScore: "149.8 ball",
      branches: "Toshkent shahri (5 ta filial)",
      isTopPartner: false,
      badge: "O'quv markazi",
      desc: "DTM da 100% ball beruvchi IELTS 6.0+ / CEFR B2 sertifikatlari va WIUT/Webster tayyorlovi."
    },
    {
      id: "center_cambridge",
      name: "Cambridge Learning Centre",
      region: "Toshkent shahri",
      subjects: ["Ingliz tili", "IELTS / CEFR"],
      price: "850,000 so'm / oy",
      avgDtmScore: "151.2 ball",
      branches: "Toshkent (14 ta filial)",
      isTopPartner: false,
      badge: "O'quv markazi",
      desc: "Chet tili blokidan 63.0 / 93.0 ballni kafolatlash uchun maxsus B2/C1 tayyorlov guruhlari."
    },
    {
      id: "center_sam_ilm",
      name: "Samarqand Ilm Ziyosi",
      region: "Samarqand",
      subjects: ["Biologiya", "Kimyo", "Matematika", "Tarix"],
      price: "520,000 so'm / oy",
      avgDtmScore: "146.5 ball",
      branches: "Samarqand shahri",
      isTopPartner: false,
      badge: "Hududiy markaz",
      desc: "SamDTU va SamDU tibbiyot hamda aniq fanlar yo'nalishlari uchun chuqurlashtirilgan guruhlar."
    },
    {
      id: "center_fargona_progress",
      name: "Vodiy Progress Academy",
      region: "Farg'ona",
      subjects: ["Matematika", "Fizika", "Ona tili", "Tarix"],
      price: "480,000 so'm / oy",
      avgDtmScore: "144.2 ball",
      branches: "Farg'ona, Marg'ilon, Qo'qon",
      isTopPartner: false,
      badge: "Hududiy markaz",
      desc: "FarDU va FarPI abituriyentlari uchun haftalik real DTM formatidagi sinov testlari."
    },
    {
      id: "center_andijon_med",
      name: "Andijon Tibbiyot Maktabi",
      region: "Andijon",
      subjects: ["Biologiya", "Kimyo", "Ona tili"],
      price: "500,000 so'm / oy",
      avgDtmScore: "153.1 ball",
      branches: "Andijon shahri",
      isTopPartner: false,
      badge: "Hududiy markaz",
      desc: "ADTI va TTA ga kiruvchi abituriyentlar uchun laboratoriya va nazariy intensiv kurslar."
    },
    {
      id: "center_buxoro_ziyo",
      name: "Buxoro Qorako'l Ziyo",
      region: "Buxoro",
      subjects: ["Matematika", "Fizika", "Kimyo", "Biologiya"],
      price: "490,000 so'm / oy",
      avgDtmScore: "158.0 ball",
      branches: "Buxoro, Qorako'l",
      isTopPartner: false,
      badge: "Hududiy markaz",
      desc: "Respublika olimpiada va eng yuqori DTM grant ballari bo'yicha Qorako'l metodikasi."
    },
    {
      id: "center_namangan_yuksalish",
      name: "Yuksalish Ta'lim Markazi",
      region: "Namangan",
      subjects: ["Tarix", "Huquqshunoslik", "Ingliz tili"],
      price: "460,000 so'm / oy",
      avgDtmScore: "147.8 ball",
      branches: "Namangan shahri",
      isTopPartner: false,
      badge: "Hududiy markaz",
      desc: "TDYU va Jahon tillari yo'nalishlari uchun Tarix, Huquq va Ingliz tili tayyorlov kurslari."
    },
    {
      id: "center_xorazm_al_xorazmiy",
      name: "Al-Xorazmiy Vorislari",
      region: "Xorazm",
      subjects: ["Matematika", "Fizika", "IT & Dasturlash"],
      price: "440,000 so'm / oy",
      avgDtmScore: "145.0 ball",
      branches: "Urganch shahri",
      isTopPartner: false,
      badge: "Hududiy yetakchi",
      desc: "UrDU va TATU Urganch filiali abituriyentlari uchun Matematika va Fizikadan kuchli tayyorlov."
    }
  ];

  function filterCenters() {
    const grid = document.getElementById('centersGrid');
    if (!grid) return;

    const search = (document.getElementById('centerSearchInput')?.value || '').toLowerCase().trim();
    const region = document.getElementById('centerRegionSelect')?.value || 'all';
    const subject = document.getElementById('centerSubjectSelect')?.value || 'all';

    let list = CENTERS_DATABASE.filter(c => {
      const mSearch = !search ||
        c.name.toLowerCase().includes(search) ||
        c.subjects.join(' ').toLowerCase().includes(search) ||
        c.region.toLowerCase().includes(search);
      const mReg = region === 'all' || c.region.toLowerCase().includes(region.toLowerCase());
      const mSubj = subject === 'all' || c.subjects.some(s => s.toLowerCase().includes(subject.toLowerCase()));
      return mSearch && mReg && mSubj;
    });

    const countEl = document.getElementById('centersCountDisplay');
    if (countEl) countEl.innerText = `${list.length} ta markaz`;

    grid.innerHTML = '';
    if (list.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full text-center py-12 glass-card rounded-3xl border border-white/10">
          <p class="text-white font-bold">Tanlangan mezonlar bo'yicha o'quv markazi topilmadi.</p>
          <button onclick="resetCenterFilters()" class="mt-3 px-4 py-2 rounded-xl bg-brand-indigo text-white text-xs font-semibold cursor-pointer">Filtrlarni tozalash</button>
        </div>
      `;
      return;
    }

    list.forEach(c => {
      const card = document.createElement('div');
      card.className = `glass-card rounded-2xl p-6 flex flex-col justify-between space-y-4 transition-all hover:border-brand-indigo/40`;
      card.innerHTML = `
        <div class="space-y-3">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border bg-brand-indigo/15 text-brand-indigoLight border-brand-indigo/30">${c.badge}</span>
              <h3 class="font-bold text-white text-lg mt-1.5">${c.name}</h3>
            </div>
          </div>

          <p class="text-xs text-gray-400 leading-relaxed">${c.desc}</p>

          <div class="flex flex-wrap gap-1.5">
            ${c.subjects.map(s => `<span class="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] text-gray-200">${s}</span>`).join('')}
          </div>

          <div class="p-3 rounded-xl bg-black/25 border border-white/5 grid grid-cols-2 gap-2 text-xs">
            <div>
              <span class="text-gray-400 block text-[10px]">Bitiruvchilar o'rtacha bali:</span>
              <span class="font-mono font-bold text-brand-emerald">${c.avgDtmScore}</span>
            </div>
            <div>
              <span class="text-gray-400 block text-[10px]">Oylik to'lov:</span>
              <span class="font-mono font-bold text-white">${c.price}</span>
            </div>
          </div>
          <div class="text-[11px] text-gray-400 flex items-center gap-1.5">
            <i data-lucide="map-pin" class="w-3.5 h-3.5 text-brand-cyan"></i>
            <span>${c.branches}</span>
          </div>
        </div>

        <button type="button" onclick="openCenterLeadModal('${c.id}')" class="w-full py-2.5 rounded-xl bg-brand-indigo/20 hover:bg-brand-indigo text-white border border-brand-indigo/30 font-semibold text-xs transition-all cursor-pointer">
          Bepul sinov darsiga yozilish
        </button>
      `;
      grid.appendChild(card);
    });

    if (window.safeInitLucide) window.safeInitLucide(grid);
  }
  window.filterCenters = filterCenters;

  window.resetCenterFilters = function () {
    const s = document.getElementById('centerSearchInput');
    const r = document.getElementById('centerRegionSelect');
    const f = document.getElementById('centerSubjectSelect');
    if (s) s.value = '';
    if (r) r.value = 'all';
    if (f) f.value = 'all';
    filterCenters();
  };

  window.openCenterLeadModal = function (centerId) {
    const center = CENTERS_DATABASE.find(c => c.id === centerId);
    if (!center) return;

    let modal = document.getElementById('centerLeadModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'centerLeadModal';
      modal.className = "fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/75 backdrop-blur-md";
      modal.innerHTML = `
        <div class="relative w-full max-w-md glass-card rounded-3xl p-6 border border-amber-500/30 shadow-2xl space-y-4">
          <div class="flex items-start justify-between pb-3 border-b border-white/10">
            <div>
              <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">Bepul Sinov Darsi</span>
              <h3 id="centerLeadTitle" class="font-bold text-white text-base mt-1.5">Markazga yozilish</h3>
            </div>
            <button type="button" onclick="closeCenterLeadModal()" class="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>
          <form onsubmit="submitCenterLead(event)" class="space-y-3 text-xs">
            <input type="hidden" id="centerLeadId">
            <div>
              <label class="block text-gray-300 font-semibold mb-1">Ismingiz:</label>
              <input type="text" id="centerLeadName" required placeholder="Ism-sharifingiz" class="w-full bg-brand-slate text-white px-3.5 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-brand-indigo">
            </div>
            <div>
              <label class="block text-gray-300 font-semibold mb-1">Telefon raqamingiz:</label>
              <input type="tel" id="centerLeadPhone" required placeholder="+998 90 123 45 67" class="w-full bg-brand-slate text-white px-3.5 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-brand-indigo">
            </div>
            <div>
              <label class="block text-gray-300 font-semibold mb-1">Qaysi fanlar kerak?</label>
              <input type="text" id="centerLeadSubject" required class="w-full bg-brand-slate text-white px-3.5 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-brand-indigo">
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button type="button" onclick="closeCenterLeadModal()" class="px-4 py-2.5 rounded-xl bg-white/5 text-gray-300 cursor-pointer">Bekor</button>
              <button type="submit" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold cursor-pointer">Yozilish</button>
            </div>
          </form>
        </div>
      `;
      document.body.appendChild(modal);
    }

    document.getElementById('centerLeadTitle').innerText = center.name;
    document.getElementById('centerLeadId').value = center.id;
    document.getElementById('centerLeadSubject').value = center.subjects.slice(0, 2).join(', ');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.style.setProperty('display', 'flex', 'important');
    if (window.safeInitLucide) window.safeInitLucide(modal);
  };

  window.closeCenterLeadModal = function () {
    const modal = document.getElementById('centerLeadModal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      modal.style.setProperty('display', 'none', 'important');
    }
  };

  window.submitCenterLead = async function (e) {
    e.preventDefault();
    const id = document.getElementById('centerLeadId').value;
    const name = document.getElementById('centerLeadName').value.trim();
    const phone = document.getElementById('centerLeadPhone').value.trim();
    const subject = document.getElementById('centerLeadSubject').value.trim();
    const center = CENTERS_DATABASE.find(c => c.id === id);
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const origText = submitBtn ? submitBtn.textContent : 'Yozilish';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Yuborilmoqda...';
    }

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'trial_lesson',
          targetId: id,
          targetName: center ? center.name : id,
          name,
          phone,
          subject
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Yuborishda xatolik yuz berdi");
      }

      const leads = JSON.parse(localStorage.getItem('sc_center_leads') || '[]');
      leads.push({ id, targetName: center ? center.name : id, name, phone, subject, createdAt: new Date().toISOString() });
      localStorage.setItem('sc_center_leads', JSON.stringify(leads));

      e.target.reset();
      window.closeCenterLeadModal();
      if (window.showToast) {
        window.showToast("Ro'yxatdan o'tdingiz!", "Sinov darsi arizangiz adminga yuborildi — tez orada bog'lanishadi.");
      }
    } catch (err) {
      if (window.showToast) {
        window.showToast("Xatolik!", err.message || "Telefon raqamingizni to'g'ri kiriting.");
      } else {
        alert(err.message || "Yuborishda xatolik");
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = origText;
      }
    }
  };

  window.submitB2bPartnerInquiry = async function (e) {
    e.preventDefault();
    const org = document.getElementById('b2bOrgName')?.value.trim();
    const phone = document.getElementById('b2bPhone')?.value.trim();
    const pkg = document.getElementById('b2bPackage')?.value;
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const origText = submitBtn ? submitBtn.textContent : "Hamkorlik so'rovi yuborish";

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Yuborilmoqda...';
    }

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'partnership',
          org,
          phone,
          packageName: pkg
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data.error || "So'rov yuborishda xatolik yuz berdi");
      }

      const list = JSON.parse(localStorage.getItem('sc_b2b_inquiries') || '[]');
      list.push({ org, phone, pkg, createdAt: new Date().toISOString() });
      localStorage.setItem('sc_b2b_inquiries', JSON.stringify(list));

      e.target.reset();
      if (window.showToast) {
        window.showToast("Hamkorlik so'rovi yuborildi!", "So'rovingiz Telegram admin bot va panelga tushdi — tez orada bog'lanamiz.");
      }
    } catch (err) {
      if (window.showToast) {
        window.showToast("Xatolik!", err.message || "Tashkilot nomi va telefon raqamini tekshiring.");
      } else {
        alert(err.message || "So'rov yuborishda xatolik");
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = origText;
      }
    }
  };

  document.addEventListener('DOMContentLoaded', filterCenters);
})();
