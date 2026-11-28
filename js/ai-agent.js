/**
 * StudentCompass — Compass AI Agent Module
 * An intelligent conversational consultant for applicants, providing real-time analysis
 * based on official 2025/2026 cutoffs, quotas, distance learning benchmarks, and strategy rules.
 */

(function () {
  let isAiChatOpen = false;
  let chatHistory = [];
  let isAiResponding = false;

  // Initialize Welcome Message
  const INITIAL_WELCOME = {
    sender: 'ai',
    time: getCurrentTime(),
    text: `Assalomu alaykum! Men **Compass AI** — abituriyentlarning shaxsiy aqlli maslahatchisiman. ✨

Sizga quyidagi masalalarda yordam bera olaman:
* 🎯 **Ball tahlili:** To'plagan ballingiz bo'yicha Grant va Kontrakt ehtimolligini hisoblash;
* 🌐 **Masofaviy ta'lim:** Qaysi OTMlarda borligi, ballari va kontrakt narxlari;
* 📊 **5 ta OTM strategiyasi:** Ballni xavf ostiga qo'ymasdan OTMlarni to'g'ri ketma-ketlikda tanlash;
* 🎖️ **Sertifikat va imtiyozlar:** IELTS, CEFR, Milliy sertifikat va harbiy tavsiyanomalar.

Savolingizni yozing yoki quyidagi tayyor tugmalardan birini tanlang!`
  };

  function getCurrentTime() {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  }

  /**
   * Toggle AI Chat Drawer/Window
   */
  function toggleAiChat(forceState = null) {
    const win = document.getElementById('aiAgentWindow');
    if (!win) return;

    if (forceState !== null) {
      isAiChatOpen = forceState;
    } else {
      isAiChatOpen = !isAiChatOpen;
    }

    if (isAiChatOpen) {
      win.style.setProperty('display', 'flex', 'important');
      win.classList.remove('hidden');
      win.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-6');
      win.classList.add('opacity-100', 'translate-y-0');

      const triggerBtn = document.getElementById('aiAgentTriggerBtn');
      if (triggerBtn) {
        triggerBtn.classList.add('ring-2', 'ring-brand-cyan');
      }

      // Auto-focus input
      setTimeout(() => {
        const inp = document.getElementById('aiChatInput');
        if (inp) inp.focus();
      }, 200);

      // Render welcome message if empty
      if (chatHistory.length === 0) {
        chatHistory.push(INITIAL_WELCOME);
        renderChatMessages();
      }
    } else {
      win.classList.remove('opacity-100', 'translate-y-0');
      win.classList.add('opacity-0', 'pointer-events-none', 'translate-y-6');
      setTimeout(() => {
        if (!isAiChatOpen) {
          win.style.setProperty('display', 'none', 'important');
          win.classList.add('hidden');
        }
      }, 250);

      const triggerBtn = document.getElementById('aiAgentTriggerBtn');
      if (triggerBtn) {
        triggerBtn.classList.remove('ring-2', 'ring-brand-cyan');
      }
    }
  }
  window.toggleAiChat = toggleAiChat;

  /**
   * Clear Chat History
   */
  function clearAiChat() {
    chatHistory = [INITIAL_WELCOME];
    renderChatMessages();
  }
  window.clearAiChat = clearAiChat;

  /**
   * Render All Chat Messages
   */
  function renderChatMessages() {
    const container = document.getElementById('aiChatMessages');
    if (!container) return;

    container.innerHTML = '';

    chatHistory.forEach(msg => {
      const bubble = document.createElement('div');
      bubble.className = msg.sender === 'user' ? 'flex justify-end' : 'flex justify-start';

      const isAi = msg.sender === 'ai';
      bubble.innerHTML = `
        <div class="max-w-[88%] sm:max-w-[82%] rounded-2xl p-3 sm:p-3.5 text-xs sm:text-sm leading-relaxed ${
          isAi 
            ? 'bg-brand-card/90 border border-white/10 text-gray-200 shadow-md' 
            : 'bg-gradient-to-r from-brand-indigo to-indigo-600 text-white shadow-md rounded-br-none'
        }">
          ${isAi ? `
            <div class="flex items-center gap-1.5 mb-1.5 pb-1 border-b border-white/5 text-[11px] font-bold text-brand-cyan">
              <i data-lucide="sparkles" class="w-3.5 h-3.5 text-brand-cyan"></i>
              <span>Compass AI Maslahatchi</span>
              <span class="text-gray-400 font-normal ml-auto text-[10px] font-mono">${msg.time}</span>
            </div>
          ` : `
            <div class="flex items-center justify-end text-[10px] text-indigo-200 mb-1 font-mono">
              <span>Siz • ${msg.time}</span>
            </div>
          `}
          <div class="prose prose-invert prose-xs max-w-none space-y-1.5 leading-relaxed">
            ${formatAiMarkdown(msg.text)}
          </div>
        </div>
      `;
      container.appendChild(bubble);
    });

    // Auto-scroll to bottom
    container.scrollTop = container.scrollHeight;
    if (window.safeInitLucide) window.safeInitLucide(container);
  }

  /**
   * Simple markdown parser for bold, bullets, links and code
   */
  function formatAiMarkdown(text) {
    if (!text) return '';
    let html = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Bold **text**
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-white">$1</strong>');
    // Italic *text*
    html = html.replace(/\*(.*?)\*/g, '<em class="text-cyan-200 not-italic font-medium">$1</em>');
    // Bullet lines
    html = html.replace(/^\* (.*$)/gm, '<div class="flex items-start gap-1.5 my-1"><span class="text-brand-cyan font-bold">•</span><span>$1</span></div>');
    // Line breaks
    html = html.replace(/\n\n/g, '<div class="h-2"></div>');
    html = html.replace(/\n/g, '<br>');

    // Restore interactive buttons if any
    html = html.replace(/\[TUGMA:([a-zA-Z0-9_-]+):(.*?)\]/g, (match, univId, title) => {
      return `<button onclick="openUnivModal('${univId}')" class="inline-flex items-center gap-1 my-1 px-2.5 py-1 rounded-lg bg-brand-indigo/30 hover:bg-brand-indigo text-brand-indigoLight hover:text-white border border-brand-indigo/40 text-xs font-semibold transition-all cursor-pointer"><i data-lucide="external-link" class="w-3 h-3"></i> ${title}</button>`;
    });

    return html;
  }

  /**
   * Send User Message
   */
  async function sendAiMessage(customPrompt = null) {
    if (isAiResponding) return;

    const input = document.getElementById('aiChatInput');
    const text = customPrompt || (input ? input.value.trim() : '');
    if (!text) return;

    if (input && !customPrompt) {
      input.value = '';
    }

    // Add user message
    chatHistory.push({
      sender: 'user',
      time: getCurrentTime(),
      text: text
    });
    renderChatMessages();

    // Show typing indicator
    isAiResponding = true;
    showTypingIndicator(true);

    try {
      // 1. Try server backend endpoint first
      let aiResponseText = null;
      try {
        const resp = await fetch('/api/ai-chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: text,
            currentScore: window.currentScore || (window.effectiveScore || 145.5),
            history: chatHistory.slice(-5)
          })
        });
        if (resp.ok) {
          const data = await resp.json();
          if (data && data.reply) {
            aiResponseText = data.reply;
          }
        }
      } catch (err) {
        // Fallback to local expert engine
      }

      // 2. If no server response, generate intelligent local response
      if (!aiResponseText) {
        aiResponseText = generateLocalAiResponse(text);
      }

      // Add AI reply after slight delay for natural feel
      setTimeout(() => {
        showTypingIndicator(false);
        chatHistory.push({
          sender: 'ai',
          time: getCurrentTime(),
          text: aiResponseText
        });
        renderChatMessages();
        isAiResponding = false;
      }, 400);

    } catch (e) {
      showTypingIndicator(false);
      isAiResponding = false;
      chatHistory.push({
        sender: 'ai',
        time: getCurrentTime(),
        text: "Kechirasiz, xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring yoki savolingizni boshqacha ifodalang."
      });
      renderChatMessages();
    }
  }
  window.sendAiMessage = sendAiMessage;

  function showTypingIndicator(show) {
    const container = document.getElementById('aiChatMessages');
    const existing = document.getElementById('aiTypingBubble');
    if (existing) existing.remove();

    if (show && container) {
      const bubble = document.createElement('div');
      bubble.id = 'aiTypingBubble';
      bubble.className = 'flex justify-start';
      bubble.innerHTML = `
        <div class="rounded-2xl px-4 py-3 bg-brand-card/90 border border-white/10 flex items-center gap-1.5 shadow-md">
          <span class="w-2 h-2 rounded-full bg-brand-cyan animate-bounce"></span>
          <span class="w-2 h-2 rounded-full bg-brand-indigoLight animate-bounce [animation-delay:0.2s]"></span>
          <span class="w-2 h-2 rounded-full bg-brand-indigo animate-bounce [animation-delay:0.4s]"></span>
          <span class="text-xs text-gray-400 font-mono ml-1.5">Tahlil qilinmoqda...</span>
        </div>
      `;
      container.appendChild(bubble);
      container.scrollTop = container.scrollHeight;
    }
  }

  /**
   * Deep Local AI Reasoning & Knowledge Engine
   * Matches keywords, scores, universities, quotas, distance learning, and strategic advice.
   */
  function generateLocalAiResponse(query) {
    const q = query.toLowerCase().trim();
    const db = (typeof UNIVERSITIES_DATABASE !== 'undefined' && Array.isArray(UNIVERSITIES_DATABASE) && UNIVERSITIES_DATABASE.length > 0)
      ? UNIVERSITIES_DATABASE
      : (window.UNIVERSITIES_DATABASE || []);

    // Extract numbers (score mentioned)
    const scoreMatch = q.match(/\b([5-9]\d|1[0-8]\d)(\.\d)?\b/);
    const mentionedScore = scoreMatch ? parseFloat(scoreMatch[0]) : null;

    // Check if query is about Current Calculator Score
    if (q.includes('kalkulyator') || q.includes('mening ballim') || q.includes('hisoblangan')) {
      const curScore = window.currentScore || window.effectiveScore || 145.5;
      return analyzeUserScore(curScore, db);
    }

    // 1. Specific Score Evaluation
    if (mentionedScore !== null && (q.includes('ball') || q.includes('bilan') || q.includes('qayer') || q.includes('kirish') || q.includes('grant'))) {
      return analyzeUserScore(mentionedScore, db);
    }

    // 2. Distance Learning (Masofaviy ta'lim) Queries
    if (q.includes('masofaviy') || q.includes('masofa') || q.includes('online') || q.includes('onlayn')) {
      const distUnivs = db.filter(u => u.distanceAvailable);
      let reply = `🌐 **Masofaviy ta'lim (Online ta'lim) bo'yicha rasmiy ma'lumot:**\n\n`;
      reply += `Hozirda O'zbekistonning **${distUnivs.length} ta yetakchi OTMlarida** masofaviy ta'lim shakli mavjud.\n\n`;
      reply += `**Afzalliklari:**\n`;
      reply += `* **O'tish ballari ancha past:** Kunduzgiga qaraganda 70–88 ball oralig'ida;\n`;
      reply += `* **Kontrakt narxi arzon:** Yiliga o'rtacha 6.8 mln – 8.5 mln so'm;\n`;
      reply += `* **Diplom:** O'zbekiston qonunchiligiga ko'ra kunduzgi ta'lim diplomi bilan 100% teng yuridik kuchga ega.\n\n`;
      reply += `**Eng ommabop Masofaviy OTMlar:**\n`;

      distUnivs.slice(0, 5).forEach(u => {
        reply += `* **${u.name}**: Ball: **${u.distanceScore}**, Kontrakt: **${u.distanceCost}**, Kvota: ${u.distanceQuota} ta [TUGMA:${u.id}:Batafsil]\n`;
      });

      reply += `\n*Izoh: Tibbiyot OTMlarida (TTA, ADTI va h.k.) qonun bo'yicha masofaviy ta'lim ruxsat etilmagan.*`;
      return reply;
    }

    // 3. 5 Target Strategy (5 ta OTM tanlash)
    if (q.includes('5 ta') || q.includes('strategiya') || q.includes('qanday tanlash') || q.includes('ketma-ket')) {
      return `📊 **DTM 5 ta OTM tanlashning Oltin Strategiyasi:**

Bilimni baholash agentligi (DTM) qoidasiga ko'ra, siz ko'pi bilan 5 ta OTM va yo'nalishni tanlashingiz mumkin. Ballingizni xavf ostiga qo'ymaslik uchun quyidagi tartibda tanlang:

1. **1-OTM (Orzu va Grant):** Ballingizdan 5–10 ball yuqori bo'lgan eng nufuzli OTM (masalan, O'zMU yoki TATU granti);
2. **2-OTM (Real Grant):** Ballingiz grantiga 80–90% to'g'ri keladigan mustahkam variant;
3. **3-OTM (Mustahkam Kontrakt):** Ballingiz bemalol kontraktiga yetadigan nufuzli OTM;
4. **4-OTM (Kafolatlangan Kontrakt):** Ballingizdan 10–15 ball pastroq bo'lgan xavfsiz OTM;
5. **5-OTM (100% Zaxira / Masofaviy):** Har qanday holatda talaba bo'lishingizni kafolatlovchi OTM yoki Masofaviy ta'lim shakli.

*Platformamizning «Mening 5 ta OTMim» bo'limida tanlagan universitetlaringizni aynan shu tartibda saqlab borishingiz mumkin!*`;
    }

    // 4. Certificates and Privileges (IELTS, CEFR, Milliy sertifikat, Harbiy)
    if (q.includes('ielts') || q.includes('cefr') || q.includes('sertifikat') || q.includes('imtiyoz') || q.includes('harbiy')) {
      return `🎖️ **DTM Rasmiy Imtiyoz va Sertifikatlar Qoidalari:**

1. **Chet tili (IELTS / CEFR):**
   * **IELTS 5.5+ yoki CEFR B2 / C1:** Chet tili fan blokidan **100% maksimal ball** beriladi!
   * Agar chet tili 1-asosiy fan bo'lsa: **93.0 ball**;
   * Agar 2-asosiy fan bo'lsa: **63.0 ball**.

2. **Milliy sertifikat (Boshqa fanlar bo'yicha):**
   * **A+, A daraja:** O'sha fan blokidan 100% maksimal ball;
   * **B+, B daraja:** Proporsional 85% ball (79.1 yoki 53.6 ball);
   * **C+, C daraja:** Proporsional 70% ball (65.1 yoki 44.1 ball).

3. **Harbiy tavsiyanoma:**
   * Muddatli harbiy xizmatni o'tab, tavsiyanoma olgan abituriyentlarga to'plagan umumiy balliga nisbatan **+50% ball** qo'shib beriladi (Maksimal 189 ball doirasida).

*Imtiyozingiz bormi? Kalkulyatorimizda sertifikatni belgilasangiz, tizim ballingizni avtomatik qayta hisoblab beradi!*`;
    }

    // 5. IT and Computer Engineering search
    if (q.includes('it') || q.includes('dastur') || q.includes('kompyuter') || q.includes('tatu') || q.includes('kiber')) {
      const itUnivs = db.filter(u => u.subjects && u.subjects.includes('math_physics'));
      let reply = `💻 **IT va Dasturiy Injiniring bo'yicha eng yaxshi OTMlar (Matematika + Fizika):**\n\n`;
      itUnivs.slice(0, 5).forEach(u => {
        reply += `* **${u.name}** (${u.shortName}): Grant: **${u.grantScore}**, Kontrakt: **${u.contractScore}** [TUGMA:${u.id}:Ko'rish]\n`;
      });
      reply += `\n*Maslahat: TATU va O'zMUda IT bo'yicha Masofaviy ta'lim ham mavjud (ball: ~82-84).*`;
      return reply;
    }

    // 6. Medical search
    if (q.includes('tibbiyot') || q.includes('doktor') || q.includes('vrach') || q.includes('shifokor') || q.includes('tta')) {
      const medUnivs = db.filter(u => u.subjects && u.subjects.includes('bio_chem'));
      let reply = `🩺 **Tibbiyot va Farmatsevtika OTMlari (Biologiya + Kimyo):**\n\n`;
      medUnivs.slice(0, 5).forEach(u => {
        reply += `* **${u.name}**: Grant: **${u.grantScore}**, Kontrakt: **${u.contractScore}** [TUGMA:${u.id}:Ko'rish]\n`;
      });
      reply += `\n*Eslatma: Tibbiyot sohasida masofaviy va sirtqi ta'lim taqiqlangan, faqat Kunduzgi ta'lim shakli mavjud.*`;
      return reply;
    }

    // 7. Law / Jurisprudence search
    if (q.includes('huquq') || q.includes('yurisprudensiya') || q.includes('sud') || q.includes('yurist') || q.includes('tdyu')) {
      return `⚖️ **Yurisprudensiya va Huquqshunoslik (Tarix + Huquq):**

* **TDYU (Toshkent davlat yuridik universiteti):**
  * Davlat granti: **176.8 ball**;
  * To'lov-kontrakt: **138.5 ball**;
  * Ta'lim shakllari: Kunduzgi, Sirtqi, Kechki.
  [TUGMA:tdyu:TDYU haqida batafsil]

* **O'zMU (Huquqshunoslik):**
  * Grant: **162.0 ball**, Kontrakt: **124.0 ball**.
  [TUGMA:ozmu:O'zMU haqida batafsil]

* **SamDU (Huquqshunoslik):**
  * Grant: **158.5 ball**, Kontrakt: **118.0 ball**.
  [TUGMA:samdu:SamDU haqida batafsil]`;
    }

    // 8. General university lookup
    const foundUniv = db.find(u => 
      q.includes(u.shortName.toLowerCase()) || 
      q.includes(u.id.toLowerCase()) || 
      (u.code && q.includes(u.code))
    );

    if (foundUniv) {
      return `🏛️ **${foundUniv.name} (${foundUniv.shortName})**

* **Hudud:** ${foundUniv.region};
* **Turi:** ${foundUniv.type};
* **Grant o'tish bali:** **${foundUniv.grantScore} ball** (Kvota: ~${foundUniv.grantQuota} ta);
* **Kontrakt o'tish bali:** **${foundUniv.contractScore} ball** (Kvota: ~${foundUniv.contractQuota} ta);
* **To'lov-kontrakt narxi:** ${foundUniv.avgContractCost};
* **Ta'lim shakllari:** ${(foundUniv.studyModes || ['kunduzgi']).join(', ')};
${foundUniv.distanceAvailable ? `* 🌐 **Masofaviy ta'lim:** Mavjud! O'tish bali: **${foundUniv.distanceScore}**, Narxi: **${foundUniv.distanceCost}**;\n` : ''}
* **Asosiy yo'nalishi:** ${foundUniv.direction}.

[TUGMA:${foundUniv.id}:Fakultetlarni ko'rish]`;
    }

    // Default intelligent guidance
    return `Sizning savolingizni qabul qildim! ✨

Aniqroq maslahat bera olishim uchun quyidagilardan birini ayting:
1. **To'plagan yoki kutilayotgan ballingiz** (masalan: *"142 ball bilan qayerga kirsam bo'ladi?"*);
2. **Qiziqqan sohangiz** (masalan: *IT, Tibbiyot, Iqtisodiyot, Huquq, Til*);
3. **Qiziqqan OTM nomi** (masalan: *TATU, O'zMU, SamDU, TDYU*);
4. Yoki **Masofaviy ta'lim** hamda **Imtiyozlar** bo'yicha savol bering.

*Men sizga 2025/2026-yilgi rasmiy kvota va ballar asosida aniq hisoblab beraman!*`;
  }

  function analyzeUserScore(score, db) {
    if (score < 56.7) {
      return `⚠️ **To'plangan ball: ${score} ball**

Afsuski, to'plangan ball O'zbekiston OTMlariga kirish uchun minimal o'tish chegarasidan (**56.7 ball**) past. 
Biroq quyidagi imkoniyatlar mavjud:
* Xususiy va xalqaro universitetlarning ichki imtihonlarida qatnashish;
* Texnikum va kollejlarga 2 yillik dastur asosida kirib, keyinchalik OTMning 2-bosqichiga suhbat asosida o'tish;
* Keyingi yilgi DTM imtihonlariga tizimli tayyorgarlik ko'rish.`;
    }

    const grantMatches = db.filter(u => score >= u.grantScore);
    const contractMatches = db.filter(u => score >= u.contractScore && score < u.grantScore);
    const distanceMatches = db.filter(u => u.distanceAvailable && score >= u.distanceScore);

    let reply = `🎯 **Sizning ballingiz: ${score} ball (Tahlil natijalari):**\n\n`;

    if (grantMatches.length > 0) {
      reply += `🏆 **Davlat Granti asosida kirishingiz mumkin bo'lgan OTMlar (${grantMatches.length} ta):**\n`;
      grantMatches.slice(0, 3).forEach(u => {
        reply += `* **${u.name}**: Grant bali: **${u.grantScore}** [TUGMA:${u.id}:Ko'rish]\n`;
      });
      reply += `\n`;
    }

    if (contractMatches.length > 0) {
      reply += `✅ **To'lov-Kontrakt asosida kafolatlangan OTMlar:**\n`;
      contractMatches.slice(0, 3).forEach(u => {
        reply += `* **${u.name}**: Kontrakt bali: **${u.contractScore}**, To'lov: ${u.avgContractCost} [TUGMA:${u.id}:Ko'rish]\n`;
      });
      reply += `\n`;
    }

    if (distanceMatches.length > 0) {
      reply += `🌐 **Masofaviy ta'lim (Online) shaklida 95%+ kirish ehtimoli:**\n`;
      distanceMatches.slice(0, 2).forEach(u => {
        reply += `* **${u.name}**: Masofaviy o'tish: **${u.distanceScore} ball**, Narxi: **${u.distanceCost}** [TUGMA:${u.id}:Ko'rish]\n`;
      });
      reply += `\n`;
    }

    reply += `💡 **Tavsiya:** 5 ta OTM tanlashda birinchi 2 tasini grant OTMlaridan, 3- va 4-tanlovga o'zingizga qulay kontrakt OTMlarini, 5-o'ringa esa masofaviy zaxirani qo'ying!`;
    return reply;
  }

  // Bind Enter key on Input
  document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById('aiChatInput');
    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          sendAiMessage();
        }
      });
    }
  });

})();
