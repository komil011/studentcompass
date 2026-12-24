/**
 * StudentCompass — Advanced Compass AI Agent (v2.0 Elite)
 * An intelligent, multilingual conversational consultant for university applicants.
 * Features:
 * - Real-time analysis grounded in 33 Uzbekistan universities (2025/2026 official benchmarks)
 * - Auto-5 Target Recommendation Engine with 1-click batch save into DTM target list
 * - Voice Input (Speech-to-Text via Web Speech API)
 * - Text-to-Speech audio response playback
 * - Regional & Budgetary contextual intelligence (14 regions, tuition sorting)
 * - Multilingual reasoning (Uzbek, Russian, English)
 * - Fullscreen toggle, Clipboard copy, and Interactive OTM deep-links
 */

(function () {
  let isAiChatOpen = false;
  let isAiMaximized = false;
  let chatHistory = [];
  let isAiResponding = false;
  let speechRecognition = null;
  let isListening = false;
  let activeUtterance = null;

  // Initialize Speech Recognition if supported by browser
  function initSpeechRecognition() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      speechRecognition = new SpeechRec();
      speechRecognition.continuous = false;
      speechRecognition.interimResults = false;
      speechRecognition.lang = 'uz-UZ';

      speechRecognition.onstart = () => {
        isListening = true;
        updateVoiceBtnUI(true);
      };

      speechRecognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const input = document.getElementById('aiChatInput');
        if (input) {
          input.value = transcript;
        }
        isListening = false;
        updateVoiceBtnUI(false);
        // Automatically send after voice capture
        setTimeout(() => {
          sendAiMessage(transcript);
        }, 300);
      };

      speechRecognition.onerror = (e) => {
        console.warn('Speech recognition error:', e.error);
        isListening = false;
        updateVoiceBtnUI(false);
      };

      speechRecognition.onend = () => {
        isListening = false;
        updateVoiceBtnUI(false);
      };
    }
  }

  function toggleAiVoice() {
    if (!speechRecognition) {
      initSpeechRecognition();
    }
    if (!speechRecognition) {
      alert("Kechirasiz, brauzeringiz ovozli kiritishni (Web Speech API) qo'llab-quvvatlamaydi. Iltimos, Chrome yoki Edge brauzeridan foydalaning.");
      return;
    }

    if (isListening) {
      speechRecognition.stop();
    } else {
      try {
        speechRecognition.start();
      } catch (err) {
        console.warn('Voice start warning:', err);
      }
    }
  }
  window.toggleAiVoice = toggleAiVoice;

  function updateVoiceBtnUI(listening) {
    const btn = document.getElementById('aiVoiceBtn');
    if (!btn) return;
    if (listening) {
      btn.className = "p-2.5 rounded-xl bg-rose-500 text-white animate-pulse shadow-lg cursor-pointer flex-shrink-0";
      btn.title = "Eshitilmoqda... Gapiring";
    } else {
      btn.className = "p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all cursor-pointer flex-shrink-0 border border-white/10";
      btn.title = "Ovoz bilan gapirish (Mikrofon)";
    }
  }

  /**
   * Speak Text aloud (Text-to-Speech)
   */
  function speakAiMessage(index) {
    if (!window.speechSynthesis) return;

    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      updateSpeakButtonsUI(null);
      return;
    }

    const msg = chatHistory[index];
    if (!msg || !msg.text) return;

    // Clean markdown tags for natural speech
    const cleanSpeech = msg.text
      .replace(/\[TUGMA:.*?\]/g, '')
      .replace(/\[SAQLASH:.*?\]/g, '')
      .replace(/[*#_`~]/g, '')
      .trim();

    activeUtterance = new SpeechSynthesisUtterance(cleanSpeech);
    activeUtterance.rate = 1.0;
    activeUtterance.pitch = 1.0;

    // Try finding Uzbek voice, fallback to Russian or English
    const voices = window.speechSynthesis.getVoices();
    const uzVoice = voices.find(v => v.lang.includes('uz')) || voices.find(v => v.lang.includes('ru')) || voices[0];
    if (uzVoice) activeUtterance.voice = uzVoice;

    activeUtterance.onend = () => {
      updateSpeakButtonsUI(null);
    };

    updateSpeakButtonsUI(index);
    window.speechSynthesis.speak(activeUtterance);
  }
  window.speakAiMessage = speakAiMessage;

  function updateSpeakButtonsUI(speakingIndex) {
    const buttons = document.querySelectorAll('.ai-speak-btn');
    buttons.forEach((btn, i) => {
      const icon = btn.querySelector('i');
      if (speakingIndex === i) {
        btn.classList.add('text-brand-cyan');
        btn.innerHTML = `<i data-lucide="volume-x" class="w-3.5 h-3.5"></i> <span>To'xtatish</span>`;
      } else {
        btn.classList.remove('text-brand-cyan');
        btn.innerHTML = `<i data-lucide="volume-2" class="w-3.5 h-3.5"></i> <span>Ovozda tinglash</span>`;
      }
    });
    if (window.safeInitLucide) window.safeInitLucide();
  }

  // Welcome Message with Rich Actions
  const dbForWelcome = (typeof UNIVERSITIES_DATABASE !== 'undefined' && Array.isArray(UNIVERSITIES_DATABASE)) ? UNIVERSITIES_DATABASE : [];
  const distCountForWelcome = dbForWelcome.filter(u => u.distanceAvailable).length || 22;
  const univCountForWelcome = dbForWelcome.length || 33;

  const INITIAL_WELCOME = {
    sender: 'ai',
    time: getCurrentTime(),
    text: `Assalomu alaykum! Men **Compass AI (v3.0)** — **${univCountForWelcome} ta OTMning 2026-yilgi rasmiy natijalari** bazasiga ulangan shaxsiy qabul maslahatchisiman. ✨

Sizga quyidagi masalalarda real ma'lumotlar asosida yordam beraman:
* ⚡ **5 ta OTMni tanlab berish:** Ballingizga mos 5 talik kafolatlangan OTM strategiyasini tuzib, ro'yxatingizga saqlash;
* 🎯 **Ball tahlili:** Balingiz bo'yicha ${univCountForWelcome} ta OTM ichidan Grant va Kontrakt ehtimolligini hisoblash;
* 🌐 **Masofaviy ta'lim (Online):** ${distCountForWelcome} ta OTMdagi masofaviy o'tish ballari, real kontrakt narxlari va kvotalari;
* 🏛️ **Aniq OTM & Taqqoslash:** Istalgan OTMning fakultetlari, kvotalari va narxlarini ko'rish yoki 2 ta OTMni solishtirish;
* 🎖️ **Sertifikat va imtiyozlar:** IELTS, CEFR (100% ball), Milliy sertifikat va harbiy tavsiyanomalar.

*Savolingizni yozing yoki mikrofon orqali gapiring!*`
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

      setTimeout(() => {
        const inp = document.getElementById('aiChatInput');
        if (inp) inp.focus();
      }, 200);

      if (chatHistory.length === 0) {
        chatHistory.push(INITIAL_WELCOME);
        renderChatMessages();
      }
    } else {
      if (window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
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
   * Maximize / Restore Window Size
   */
  function toggleAiMaximize() {
    const win = document.getElementById('aiAgentWindow');
    const icon = document.getElementById('aiMaxIcon');
    if (!win) return;

    isAiMaximized = !isAiMaximized;

    if (isAiMaximized) {
      win.classList.remove('sm:w-[420px]', 'max-h-[82vh]', 'h-[580px]', 'bottom-20', 'right-4', 'sm:right-6');
      win.classList.add('w-[96vw]', 'sm:w-[700px]', 'h-[88vh]', 'bottom-6', 'right-2', 'sm:right-6', 'z-50');
      if (icon) icon.setAttribute('data-lucide', 'minimize-2');
    } else {
      win.classList.remove('w-[96vw]', 'sm:w-[700px]', 'h-[88vh]', 'bottom-6', 'right-2');
      win.classList.add('sm:w-[420px]', 'max-h-[82vh]', 'h-[580px]', 'bottom-20', 'right-4', 'sm:right-6');
      if (icon) icon.setAttribute('data-lucide', 'maximize-2');
    }
    if (window.safeInitLucide) window.safeInitLucide(win);
  }
  window.toggleAiMaximize = toggleAiMaximize;

  /**
   * Clear Chat History
   */
  function clearAiChat() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    chatHistory = [INITIAL_WELCOME];
    renderChatMessages();
  }
  window.clearAiChat = clearAiChat;

  /**
   * Copy Message Text to Clipboard
   */
  function copyAiMessage(index) {
    const msg = chatHistory[index];
    if (!msg) return;

    const cleanText = msg.text
      .replace(/\[TUGMA:.*?\]/g, '')
      .replace(/\[SAQLASH:.*?\]/g, '')
      .trim();

    navigator.clipboard.writeText(cleanText).then(() => {
      if (window.showToast) {
        window.showToast("Nusxalandi!", "AI maslahati xotiraga muvaffaqiyatli nusxalandi.");
      }
    }).catch(() => {});
  }
  window.copyAiMessage = copyAiMessage;

  /**
   * Batch Apply Top 5 Target Universities to User's Official Target List
   */
  function applyAutoTop5Univs(idsStr) {
    if (window.requireAuth && !window.requireAuth("5 ta OTMni saqlash uchun avval ro'yxatdan o'ting!")) {
      return;
    }
    const ids = idsStr.split(',').map(s => s.trim()).filter(Boolean);
    if (!ids || ids.length === 0) return;

    // Save to global target list
    if (typeof my5SelectedUnivIds !== 'undefined') {
      my5SelectedUnivIds = [...ids];
      try {
        localStorage.setItem('sc_target_5_univs', JSON.stringify(my5SelectedUnivIds));
      } catch (err) {}
    } else {
      try {
        localStorage.setItem('sc_target_5_univs', JSON.stringify(ids));
      } catch (err) {}
    }

    // Also update saved target list
    if (typeof savedUnivIds !== 'undefined') {
      savedUnivIds = [...ids];
      try {
        localStorage.setItem('sc_saved_univs', JSON.stringify(savedUnivIds));
      } catch (err) {}
    }

    // Trigger UI updates
    if (typeof updateSavedBadge === 'function') updateSavedBadge();
    if (typeof renderSavedList === 'function') renderSavedList();
    if (typeof calculatePrognosis === 'function') calculatePrognosis();

    if (window.showToast) {
      window.showToast("5 ta OTM saqlandi!", "Tavsiya etilgan 5 ta OTM rasmiy tanlov ro'yxatingizga qo'shildi!");
    }

    // Switch to My5 tab in prognosis
    if (typeof setPrognosisTab === 'function') {
      setPrognosisTab('my5');
    }
  }
  window.applyAutoTop5Univs = applyAutoTop5Univs;

  /**
   * Render All Chat Messages with Action Bars
   */
  function renderChatMessages() {
    const container = document.getElementById('aiChatMessages');
    if (!container) return;

    container.innerHTML = '';

    chatHistory.forEach((msg, idx) => {
      const bubble = document.createElement('div');
      bubble.className = msg.sender === 'user' ? 'flex justify-end' : 'flex justify-start';

      const isAi = msg.sender === 'ai';
      bubble.innerHTML = `
        <div class="max-w-[90%] sm:max-w-[85%] rounded-2xl p-3 sm:p-3.5 text-xs sm:text-sm leading-relaxed ${
          isAi 
            ? 'bg-brand-card/95 border border-white/10 text-gray-200 shadow-xl' 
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
          
          <!-- Content Body -->
          <div class="prose prose-invert prose-xs max-w-none space-y-1.5 leading-relaxed">
            ${formatAiMarkdown(msg.text)}
          </div>

          ${isAi ? `
            <!-- Action Toolbar for AI Messages -->
            <div class="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-gray-400">
              <div class="flex items-center gap-2">
                <button type="button" onclick="copyAiMessage(${idx})" class="hover:text-white flex items-center gap-1 transition-colors cursor-pointer" title="Nusxa olish">
                  <i data-lucide="copy" class="w-3 h-3"></i> <span>Nusxa</span>
                </button>
                <span>•</span>
                <button type="button" onclick="speakAiMessage(${idx})" class="ai-speak-btn hover:text-white flex items-center gap-1 transition-colors cursor-pointer" title="Ovozda eshitish">
                  <i data-lucide="volume-2" class="w-3.5 h-3.5"></i> <span>Ovozda tinglash</span>
                </button>
              </div>
              <span class="text-[10px] text-gray-400 font-mono">DTM 2026 AI</span>
            </div>
          ` : ''}
        </div>
      `;
      container.appendChild(bubble);
    });

    // Auto-scroll to bottom
    container.scrollTop = container.scrollHeight;
    if (window.safeInitLucide) window.safeInitLucide(container);
  }

  /**
   * Enhanced Markdown Parser with Interactive Cards & Batch Buttons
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
    // Numbered lists
    html = html.replace(/^(\d+)\. (.*$)/gm, '<div class="flex items-start gap-1.5 my-1"><span class="font-mono font-bold text-brand-indigoLight">$1.</span><span>$2</span></div>');
    // Line breaks
    html = html.replace(/\n\n/g, '<div class="h-2"></div>');
    html = html.replace(/\n/g, '<br>');

    // Interactive University Deep-link buttons: [TUGMA:id:Title]
    html = html.replace(/\[TUGMA:([a-zA-Z0-9_-]+):(.*?)\]/g, (match, univId, title) => {
      return `<button type="button" onclick="openUnivModal('${univId}')" class="inline-flex items-center gap-1 my-1 px-2.5 py-1 rounded-lg bg-brand-indigo/30 hover:bg-brand-indigo text-brand-indigoLight hover:text-white border border-brand-indigo/40 text-xs font-semibold transition-all cursor-pointer"><i data-lucide="external-link" class="w-3 h-3"></i> ${title}</button>`;
    });

    // Interactive 1-Click Save Batch Button: [SAQLASH:id1,id2,...:Title]
    html = html.replace(/\[SAQLASH:([a-zA-Z0-9_,-]+):(.*?)\]/g, (match, ids, title) => {
      return `<div class="pt-2"><button type="button" onclick="applyAutoTop5Univs('${ids}')" class="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs shadow-lg shadow-amber-500/20 active:scale-98 transition-all cursor-pointer"><i data-lucide="check-check" class="w-4 h-4"></i> ${title}</button></div>`;
    });

    return html;
  }

  /**
   * Send User Message with Multilingual & Local Fallback
   */
  async function sendAiMessage(customPrompt = null) {
    if (isAiResponding) return;

    const input = document.getElementById('aiChatInput');
    const text = customPrompt || (input ? input.value.trim() : '');
    if (!text) return;

    const isPro = typeof window.hasActiveProAccess === 'function' && window.hasActiveProAccess();
    const todayKey = 'sc_ai_daily_' + new Date().toISOString().slice(0, 10);
    const usedToday = Number(localStorage.getItem(todayKey) || '0') || 0;
    const is5OtmAsk = /5\s*ta|beshta|tanlab\s*ber|strategi/i.test(text);

    if (!isPro && (usedToday >= 3 || is5OtmAsk)) {
      chatHistory.push({
        sender: 'user',
        time: getCurrentTime(),
        text: text
      });
      chatHistory.push({
        sender: 'ai',
        time: getCurrentTime(),
        text: is5OtmAsk
          ? `🔒 <b>5 ta OTMni xatosiz tanlash strategiyasi — Compass PRO imkoniyati!</b><br><br>Sizning balingiz bo'yicha <b>1-Orzu, 2-Grant, 3/4-Kontrakt va 5-Zaxira</b> tartibini hamda PDF hisobotni olish uchun Compass PRO ni faollashtiring.<br><br><button type="button" onclick="window.triggerProUpgrade && window.triggerProUpgrade('5 ta OTM strategiyasi PRO tarifida!')" class="mt-1 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-xs cursor-pointer">⚡ Compass PRO olish</button>`
          : `🔒 <b>Kunlik bepul AI limiti tugadi (3 / 3)</b><br><br>Bepul tarifda kuniga 3 ta savol berish mumkin. Cheksiz Compass AI maslahatchi, 5 ta OTM strategiyasi va test xatolari tahlili uchun <b>Compass PRO</b> ga o'ting.<br><br><button type="button" onclick="window.triggerProUpgrade && window.triggerProUpgrade('Cheksiz Compass AI PRO tarifida!')" class="mt-1 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-xs cursor-pointer">⚡ Cheksiz PRO olish</button>`
      });
      renderChatMessages();
      return;
    }

    if (!isPro) {
      localStorage.setItem(todayKey, String(usedToday + 1));
    }

    if (input && !customPrompt) {
      input.value = '';
    }

    chatHistory.push({
      sender: 'user',
      time: getCurrentTime(),
      text: text
    });
    renderChatMessages();

    isAiResponding = true;
    showTypingIndicator(true);

    try {
      let aiResponseText = null;

      // 1. Try server backend endpoint first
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
          if (data && data.reply && !data.fallbackToLocal) {
            aiResponseText = data.reply;
          }
        }
      } catch (err) {}

      // 2. If no server response, generate intelligent local expert response
      if (!aiResponseText) {
        aiResponseText = generateAdvancedAiResponse(text);
      }

      setTimeout(() => {
        showTypingIndicator(false);
        chatHistory.push({
          sender: 'ai',
          time: getCurrentTime(),
          text: aiResponseText
        });
        renderChatMessages();
        isAiResponding = false;
      }, 350);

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
          <span class="text-xs text-gray-400 font-mono ml-1.5">Compass AI tahlil qilmoqda...</span>
        </div>
      `;
      container.appendChild(bubble);
      container.scrollTop = container.scrollHeight;
    }
  }

  /**
   * Advanced Contextual Reasoning & Knowledge Engine (v3.0 Ultra)
   * Answers ANY question intelligently, specifically, and contextually.
   */
  function normalizeAiText(s) {
    return (s || '').toLowerCase()
      .replace(/[ʻʼ`']/g, "'")
      .replace(/g[''ʼ`]/g, "g'")
      .replace(/o[''ʼ`]/g, "o'");
  }

  function findMatchingUniversitiesInQuery(q, db) {
    const aliasMap = [
      { id: 'ozmu', keys: ["o'zmu", 'ozmu', 'milliy universitet'] },
      { id: 'tatu', keys: ['tatu', 'axborot texnologiyalari', 'tuit'] },
      { id: 'tdtu', keys: ['tdtu', 'texnika universiteti', 'politex'] },
      { id: 'tdyu', keys: ['tdyu', 'yuridik universitet', 'tdyi'] },
      { id: 'tdiu', keys: ['tdiu', 'narxoz', 'iqtisodiyot universiteti'] },
      { id: 'tmi', keys: ['tmi', 'moliya instituti'] },
      { id: 'tta', keys: ['tta', 'toshkent tibbiyot akademiyasi', 'med akademiya'] },
      { id: 'jidu', keys: ['jidu', 'jahon iqtisodiyoti va diplomatiya', 'diplomatiya'] },
      { id: 'ozdjtu', keys: ["o'zdjtu", 'ozdjtu', 'jahon tillari'] },
      { id: 'tdshu', keys: ['tdshu', 'sharqshunoslik'] },
      { id: 'tdpu', keys: ['tdpu', 'nizomiy', 'pedagogika universiteti'] },
      { id: 'taqu', keys: ['taqu', 'arxitektura va qurilish', 'taqi'] },
      { id: 'tkti', keys: ['tkti', 'kimyo-texnologiya'] },
      { id: 'inha', keys: ['inha'] },
      { id: 'wiut', keys: ['wiut', 'westminster', 'vestminster'] },
      { id: 'turin', keys: ['turin'] },
      { id: 'cau', keys: ['cau', 'central asian', 'akfa'] },
      { id: 'webster', keys: ['webster', 'vebster'] },
      { id: 'samdu', keys: ['samdu', 'samarqand davlat universiteti'] },
      { id: 'samdtu', keys: ['samdtu', 'samarqand tibbiyot'] },
      { id: 'samdaqi', keys: ['samdaqi', 'samarqand arxitektura'] },
      { id: 'fardu', keys: ['fardu', "farg'ona davlat universiteti"] },
      { id: 'farpi', keys: ['farpi', "farg'ona politexnika"] },
      { id: 'anddu', keys: ['anddu', 'andijon davlat universiteti'] },
      { id: 'adti', keys: ['adti', 'andijon tibbiyot'] },
      { id: 'namdu', keys: ['namdu', 'namangan davlat universiteti'] },
      { id: 'nammqi', keys: ['nammqi', 'namangan muhandislik'] },
      { id: 'buxdu', keys: ['buxdu', 'buxoro davlat universiteti'] },
      { id: 'bdti', keys: ['bdti', 'buxoro tibbiyot'] },
      { id: 'urdu', keys: ['urdu', 'urganch davlat'] },
      { id: 'qardu', keys: ['qardu', 'qarshi davlat'] },
      { id: 'terdu', keys: ['terdu', 'termiz davlat'] },
      { id: 'qdu', keys: ['qdu', 'qoraqalpoq davlat', 'berdax'] }
    ];

    const matched = [];
    for (const u of db) {
      const sName = normalizeAiText(u.shortName);
      const id = normalizeAiText(u.id);
      const code = (u.code || '').toLowerCase();
      const aliasEntry = aliasMap.find(a => a.id === id);
      const aliasHit = aliasEntry ? aliasEntry.keys.some(k => q.includes(k)) : false;
      const regexSName = sName ? new RegExp('\\b' + sName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i') : null;
      const regexId = id ? new RegExp('\\b' + id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i') : null;
      if (aliasHit || (regexSName && regexSName.test(q)) || (regexId && regexId.test(q)) || (code && q.includes(code))) {
        matched.push(u);
      }
    }
    return matched;
  }

  function formatUnivBullet(u, includeCost = true) {
    let line = `* **${u.name}** (${u.shortName}): Grant **${u.grantScore}**, Kontrakt **${u.contractScore}**`;
    if (includeCost) line += `, Narxi: ${u.avgContractCost}`;
    if (u.distanceAvailable) line += ` • 🌐 *Masofaviy: ${u.distanceScore} ball (${u.distanceCost})*`;
    line += ` [TUGMA:${u.id}:Ko'rish]`;
    return line;
  }

  function generateAdvancedAiResponse(query) {
    const originalQ = (query || '').trim();
    const q = normalizeAiText(originalQ);

    const db = (typeof UNIVERSITIES_DATABASE !== 'undefined' && Array.isArray(UNIVERSITIES_DATABASE) && UNIVERSITIES_DATABASE.length > 0)
      ? UNIVERSITIES_DATABASE
      : (window.UNIVERSITIES_DATABASE || []);

    const curScore = window.effectiveScore || window.currentScore || 145.5;
    const isRussian = /[а-яё]/i.test(q);
    const isEnglish = /(where|university|score|apply|scholarship|contract|hello|how to)/i.test(q);

    const scoreMatch = q.match(/\b([5-9]\d|1[0-8]\d)(\.\d)?\b/);
    const score = scoreMatch ? parseFloat(scoreMatch[0]) : null;
    const distUnivs = db.filter(u => u.distanceAvailable);

    // 1. GREETINGS
    if (
      q.startsWith('salom') || q.includes('assalom') || q.includes('qalaysiz') || q.includes('qalaysan') ||
      q.includes('yaxshimisiz') || q.includes('privet') || q.includes('привет') || q.includes('здравствуй') ||
      q.includes('hello') || q === 'hi' || q.startsWith('hi ') ||
      q.includes('kim bu') || q.includes('vazifang') || q.includes('nima qila olasan')
    ) {
      if (isRussian) {
        return `Здравствуйте! Я **Compass AI** — консультант, подключённый к официальной базе **${db.length} вузов Узбекистана** (итоги 2026 года). ✨\n\nПомогу вам:\n* Подобрать **5 оптимальных вузов** под ваш балл;\n* Рассчитать шансы на Грант и Контракт;\n* Сравнить вузы, факультеты и цены контрактов;\n* Рассказать о **${distUnivs.length} вузах с дистанционным обучением**.`;
      }
      return `Assalomu alaykum! Men **Compass AI** — saytdagi **${db.length} ta OTMning 2026-yilgi real ballari va narxlari** bazasiga ulangan aqlli maslahatchiman. ✨\n\nSizga quyidagilarda yordam bera olaman:\n* ⚡ **5 ta OTM tanlab berish:** Ballingiz bo'yicha real o'tish ballariga tayangan 5 talik strategiya;\n* 📊 **Ball tahlili:** ${db.length} ta OTM ichidan Grant va Kontrakt imkoniyatingizni hisoblash;\n* 🏛️ **OTM va taqqoslash:** Istalgan OTM fakultetlari, kvotasi va narxi (yoki 2 ta OTMni taqqoslash);\n* 🌐 **Masofaviy ta'lim:** Bazadagi ${distUnivs.length} ta masofaviy OTMning aniq bali va narxi.`;
    }

    if (q.includes('rahmat') || q.includes('tashakkur') || q.includes('спасибо') || q.includes('thank')) {
      return "Arzimaydi! Yordam bera olganimdan xursandman. 😊 Imtihonlarda muvaffaqiyat tilayman! Yana biror OTM yoki ball bo'yicha savol bo'lsa, bemalol yozing.";
    }

    // 2. UNIVERSITY COMPARISON OR SPECIFIC UNIVERSITY LOOKUP (FROM REAL 33-UNIV DB)
    const mentionedUnivs = findMatchingUniversitiesInQuery(q, db);
    if (mentionedUnivs.length >= 2) {
      const u1 = mentionedUnivs[0];
      const u2 = mentionedUnivs[1];
      return `⚖️ **${u1.shortName} vs ${u2.shortName} — Real Baza Taqqoslash (2026 natijalari):**\n\n` +
        `**1. ${u1.name} (${u1.shortName}):**\n` +
        `* Hudud & Turi: ${u1.region} • ${u1.type}\n` +
        `* Grant o'tish bali: **${u1.grantScore} ball** (Kvota: ${u1.grantQuota})\n` +
        `* Kontrakt o'tish bali: **${u1.contractScore} ball** (Kvota: ${u1.contractQuota})\n` +
        `* Kontrakt narxi: **${u1.avgContractCost}**\n` +
        (u1.distanceAvailable ? `* 🌐 Masofaviy: **${u1.distanceScore} ball** (${u1.distanceCost})\n` : `* 🌐 Masofaviy: Mavjud emas\n`) +
        `[TUGMA:${u1.id}:${u1.shortName} batafsil]\n\n` +
        `**2. ${u2.name} (${u2.shortName}):**\n` +
        `* Hudud & Turi: ${u2.region} • ${u2.type}\n` +
        `* Grant o'tish bali: **${u2.grantScore} ball** (Kvota: ${u2.grantQuota})\n` +
        `* Kontrakt o'tish bali: **${u2.contractScore} ball** (Kvota: ${u2.contractQuota})\n` +
        `* Kontrakt narxi: **${u2.avgContractCost}**\n` +
        (u2.distanceAvailable ? `* 🌐 Masofaviy: **${u2.distanceScore} ball** (${u2.distanceCost})\n` : `* 🌐 Masofaviy: Mavjud emas\n`) +
        `[TUGMA:${u2.id}:${u2.shortName} batafsil]`;
    }

    if (mentionedUnivs.length === 1) {
      const u = mentionedUnivs[0];
      let reply = `🏛️ **${u.name} (${u.shortName}) — Bazadagi Rasmiy Ma'lumot:**\n\n` +
        `* 📍 **Hudud & Turi:** ${u.region} • ${u.type} (Kod: ${u.code})\n` +
        `* 🏆 **Grant o'tish bali (2026):** **${u.grantScore} ball** (Kvota: ${u.grantQuota} ta)\n` +
        `* 📜 **Kontrakt o'tish bali (2026):** **${u.contractScore} ball** (Kvota: ${u.contractQuota} ta)\n` +
        `* 💰 **Yillik kontrakt narxi:** **${u.avgContractCost}**\n` +
        `* 🎓 **Ta'lim shakllari:** ${(u.studyModes || ['kunduzgi']).join(', ')}\n`;
      if (u.distanceAvailable) {
        reply += `* 🌐 **Masofaviy ta'lim:** Mavjud! O'tish bali: **${u.distanceScore} ball**, Narxi: **${u.distanceCost}** (Kvota: ${u.distanceQuota} ta)\n`;
      }
      if (Array.isArray(u.faculties) && u.faculties.length > 0) {
        reply += `\n**Asosiy yo'nalishlari va o'tish ballari:**\n`;
        u.faculties.slice(0, 5).forEach(f => {
          reply += `* **${f.name}:** Grant **${f.grant}**, Kontrakt **${f.contract}** (Kvota: ${f.quotaGrant}/${f.quotaContract})\n`;
        });
      }
      if (score !== null) {
        const gDiff = (score - u.grantScore).toFixed(1);
        const cDiff = (score - u.contractScore).toFixed(1);
        reply += `\n🎯 **Sizning ${score} ballingiz bilan holat:** ${score >= u.grantScore ? `Grantga kirish imkoniyati yuqori (+${gDiff} ball zaxira)` : (score >= u.contractScore ? `Kontrakt kafolatlangan (+${cDiff} ball), grantga ${Math.abs(gDiff)} ball yetmayapti` : `Kontrakt chegarasiga ${Math.abs(cDiff)} ball yetmayapti`)}`;
      }
      reply += `\n[TUGMA:${u.id}:Barcha fakultetlar va kvotalar]`;
      return reply;
    }

    // 3. 5 TA OTM TANLAB BERISH
    if (
      q.includes('5 ta otm tanlab ber') || q.includes('tanlab ber') || q.includes('5 ta otm') ||
      q.includes('menga 5 ta') || q.includes('5 talik') || q.includes('strategiya')
    ) {
      return generateAutoTop5Strategy(score || curScore, db, isRussian, isEnglish);
    }

    // 4. IMTIHON SANALARI (2027/2028 QABULI)
    if (
      (q.includes('imtihon') && (q.includes('qachon') || q.includes('vaqti') || q.includes('kuni') || q.includes('boshlanadi'))) ||
      q.includes('qabul qachon') || q.includes('hujjat topshirish qachon') || q.includes('dtm qachon') ||
      q.includes('mandat qachon') || q.includes('test qachon') || q.includes('qabul sanalari') || q.includes('когда экзамен')
    ) {
      return `📅 **2027/2028-o'quv yili Qabul Bosqichlari (Rasmiy DTM Tartibi):**\n\n` +
        `* **1-bosqich (5-iyun — 25-iyun):** **my.uzbmb.uz** portali orqali onlayn ro'yxatdan o'tish va fanlar majmuasini tanlash;\n` +
        `* **2-bosqich (Iyul oyi):** DTM test sinovlari (3 ta majburiy + 2 ta mutaxassislik fani, jami 189.0 ball);\n` +
        `* **3-bosqich (Avgust boshi, 15 kun):** Test balingizga qarab 5 tagacha OTM va ta'lim shaklini (kunduzgi, masofaviy, sirtqi, kechki) tanlash;\n` +
        `* **4-bosqich (Avgust o'rtasi):** Yakuniy tanlov natijalari (Mandat) e'lon qilinishi.\n\n` +
        `*Hozirgi (dekabr) tayyorgarlik davrida «Blok Testlar» bo'limida bilimingizni muntazam tekshirib borishingiz mumkin!*`;
    }

    // 5. SERTIFIKATLAR VA TIL BALLARI
    if (
      q.includes('ielts') || q.includes('cefr') || q.includes('toefl') || q.includes('milliy sertifikat') ||
      q.includes('til sertifikat') || q.includes('sertifikat') || q.includes('сертификат')
    ) {
      return `🎖️ **DTM Qabulida Til va Fan Sertifikatlari (Amaldagi Qoidalar):**\n\n` +
        `* **IELTS 5.5+ / CEFR B2 va yuqori:** Chet tili **1-blok** bo'lsa **93.0 ball (100%)**, **2-blok** bo'lsa **63.0 ball (100%)**, majburiy blokda **10.0 ball** beriladi;\n` +
        `* **Milliy fan sertifikati:** **A+, A** — 100%, **B+, B** — 85% (79.1 / 53.6 ball), **C+, C** — 70% (65.1 / 44.1 ball).\n\n` +
        `💡 *«Ball Prognozi» sahifasida «Fanlar & Sertifikatlar» bo'limiga o'tib, sertifikatingiz bilan aniq ballingizni hisoblashingiz mumkin.*`;
    }

    // 6. HARBIY, XOTIN-QIZLAR VA IJTIMOIY IMTIYOZLAR
    if (q.includes('harbiy') || q.includes('muddatli harbiy') || (q.includes('tavsiyanoma') && !q.includes('xotin'))) {
      return `🎖️ **Harbiy Tavsiyanoma Imtiyozi:**\n\n` +
        `* Muddatli harbiy xizmat tavsiyanomasiga ega abituriyentlar to'plagan baliga **+50% qo'shimcha ball** oladi (masalan: 110 ball -> 165.0 ball);\n` +
        `* Bundan tashqari, umumiy kvotadan tashqari **5% alohida harbiy kvota** doirasida tanlovda qatnashadi.`;
    }
    if (q.includes('xotin-qiz') || q.includes('xotin qiz') || q.includes('qizlar kvotasi') || q.includes('zulfiya')) {
      return `👩‍🎓 **Xotin-Qizlar Granti (4% Kvota) & 0% Ta'lim Krediti:**\n\n` +
        `* Ehtiyojmand oilalardagi xotin-qizlar uchun kamida **56.7 ball** to'plagan holda **4% qo'shimcha davlat granti** kvotasi ajratiladi;\n` +
        `* Shuningdek, to'lov-kontraktga kirgan barcha xotin-qizlarga **0% foizsiz ta'lim krediti** (o'qish tugagandan 7 oy o'tib 7 yilda qaytarish sharti bilan) beriladi.`;
    }

    // 7. MASOFAVIY TA'LIM (REAL DB DAN OLINADI)
    if (
      q.includes('masofaviy') || q.includes('дистанционн') || q.includes('online ta') || q.includes('diplomi')
    ) {
      const sortedDist = [...distUnivs].sort((a, b) => a.distanceScore - b.distanceScore);
      let reply = `🌐 **Masofaviy ta'lim (Online) — Bazadagi ${distUnivs.length} ta OTM Real Ma'lumotlari:**\n\n` +
        `* **Diplom kuchi:** O'zR "Ta'lim to'g'risida"gi qonuni 15-moddasiga ko'ra, masofaviy diplom kunduzgi diplom bilan **100% teng yuridik kuchga ega** (diplomda "masofaviy" deb yozilmaydi).\n` +
        `* **O'tish ballari diapazoni:** ${sortedDist[0]?.distanceScore || 69} – ${sortedDist[sortedDist.length - 1]?.distanceScore || 88} ball\n\n` +
        `**Eng hamyonbop va mashhur masofaviy OTMlar (bazadan):**\n`;
      sortedDist.slice(0, 6).forEach(u => {
        reply += `* **${u.name}** (${u.shortName}): O'tish bali **${u.distanceScore}**, Narxi **${u.distanceCost}**, Kvota ${u.distanceQuota} ta [TUGMA:${u.id}:Ko'rish]\n`;
      });
      reply += `\n⚠️ *Eslatma: Tibbiyot va Huquqshunoslik bakalavrida masofaviy ta'lim mavjud emas.*`;
      return reply;
    }

    // 8. SIRTQI VA KECHKI, TA'LIM KREDITI, SUPER-KONTRAKT, YOTOQXONA, STIPENDIYA, PEREVOD
    if (q.includes('sirtqi') || q.includes('kechki')) {
      const sirtqiUnivs = db.filter(u => Array.isArray(u.studyModes) && u.studyModes.includes('sirtqi'));
      let reply = `📚 **Sirtqi va Kechki Ta'lim (Bazada ${sirtqiUnivs.length} ta OTMda mavjud):**\n\n` +
        `* **Sirtqi:** 5 yil, sessiya vaqtida yiliga 2 marta boriladi (pedagogikada 5 yillik staj talab qilinadi).\n` +
        `* **Kechki:** 4 yil, darslar soat 17:00/18:00 dan keyin.\n\n**Sirtqi ta'limi bor OTMlardan namunalar:**\n`;
      sirtqiUnivs.slice(0, 5).forEach(u => { reply += formatUnivBullet(u) + '\n'; });
      return reply;
    }
    if (q.includes("ta'lim kredit") || q.includes('talim kredit') || q.includes('kredit')) {
      return `💳 **Ta'lim Krediti va Kontraktni Bo'lib To'lash:**\n\n` +
        `* **Qizlar uchun: 0% (Mutlaqo foizsiz!)** — foizni Moliya vazirligi jamg'armasi qoplaydi;\n` +
        `* **Yigitlar uchun:** Markaziy bank asosiy stavkasida (~14-17%);\n` +
        `* **Qaytarish:** O'qish tugagandan 7 oy o'tib, 7 yil davomida (**talim-krediti.mf.uz**);\n` +
        `* **Bo'lib to'lash:** Kontraktni yiliga 4 qismga bo'lib to'lash mumkin.`;
    }
    if (q.includes('super kontrakt') || q.includes('superkontrakt') || q.includes('super-kontrakt') || q.includes('tabaqalashtirilgan')) {
      return `📈 **Super-Kontrakt Qoidalari (56.7+ ball uchun):**\n\n` +
        `* Kontrakt chegarasiga **1 ballgacha** yetmasa — 1.5x, **2 ballgacha** — 2.0x, **3 ballgacha** — 2.5x, **4 ballgacha** — 3.0x barobar;\n` +
        `* **4 balldan ko'p yetmaganda** (56.7+ ball): yo'nalishga qarab 8x – 25x barobar;\n` +
        `* ⚠️ Super-kontrakt **faqat 1-kurs uchun** to'lanadi, 2-kursdan oddiy kontraktga o'tiladi.`;
    }
    if (q.includes('yotoqxona') || q.includes('ttj') || q.includes('ijara')) {
      return `🏠 **Yotoqxona (TTJ) va Ijara Subsidiyasi:**\n\n` +
        `* **my.gov.uz** orqali avgust oyidan onlayn ariza topshiriladi (1-kurslar ustuvor);\n` +
        `* Ijara shartnomasi rasmiylashtirilsa, davlat oylik ijara to'lovining **50% qismini** (Toshkentda 1 BHM gacha, viloyatlarda 0.5 BHM) subsidiya sifatida qoplab beradi.`;
    }
    if (q.includes('stipendiya')) {
      return `💵 **Talabalar Stipendiyasi:**\n\n` +
        `* Davlat granti talabalariga 1-semestrdan bazaviy stipendiya to'lanadi (~600,000+ so'm, a'lochilarga +20%);\n` +
        `* Kontrakt talabalari shartnomani "Stipendiyali" yoki "Stipendiyasiz" shaklda tanlashi mumkin.`;
    }
    if (q.includes('perevod') || q.includes("ko'chirish") || q.includes('kochirish') || q.includes('перевод')) {
      return `🔄 **O'qishni Ko'chirish (Perevod):**\n\n` +
        `* Arizalar **15-iyuldan 5-avgustgacha** **transfer.edu.uz** orqali topshiriladi;\n` +
        `* Xususiy va xorijiy OTMlardan davlat OTMiga ko'chirishda maxsus test orqali o'tish balini to'plash talab qilinadi.`;
    }

    // 9. SUBJECT CLUSTERS GROUNDED IN REAL 33 UNIVERSITIES
    const subjectGroups = [
      { code: 'history_law', title: '⚖️ Yurisprudensiya va Huquqshunoslik', match: q.includes('huquq') || q.includes('yurist') || q.includes('yurisprudensiya') || q.includes('advokat') || q.includes('sudya') },
      { code: 'math_physics', title: '💻 IT, Dasturlash va Muhandislik', match: q.includes('it ') || q === 'it' || q.includes('dastur') || q.includes('kompyuter') || q.includes('kiber') || q.includes('intellekt') || q.includes('muhandis') || q.includes('energetik') || q.includes('texnika') },
      { code: 'bio_chem', title: '🩺 Tibbiyot va Farmatsevtika', match: q.includes('tibbiyot') || q.includes('shifokor') || q.includes('doktor') || q.includes('vrach') || q.includes('stomatolog') || q.includes('davolash') || q.includes('farmatsevt') },
      { code: 'math_foreign', title: '📊 Iqtisodiyot, Moliya va Biznes', match: q.includes('iqtisod') || q.includes('moliya') || q.includes('bank') || q.includes('buxgalter') || q.includes('biznes') || q.includes('menejment') },
      { code: 'lang_foreign', title: '🌍 Xorijiy Tillar va Filologiya', match: q.includes('filologiya') || q.includes('ingliz') || q.includes('tarjimon') || q.includes('chet tili') || q.includes('tilshunos') },
      { code: 'pedagogy_math', title: "👩‍🏫 Pedagogika va Ta'lim", match: q.includes('pedagogika') || q.includes("o'qituvchi") || q.includes('oqituvchi') || q.includes("boshlang'ich") || q.includes('maktabgacha') }
    ];

    const matchedGroup = subjectGroups.find(g => g.match);
    if (matchedGroup) {
      let list = db.filter(u => Array.isArray(u.subjects) && (u.subjects.includes(matchedGroup.code) || (matchedGroup.code === 'pedagogy_math' && u.subjects.includes('pedagogy_lang'))));
      list.sort((a, b) => b.grantScore - a.grantScore);
      let reply = `${matchedGroup.title} — Bazadagi ${list.length} ta Mos OTM (2026 natijalari):\n\n`;
      list.slice(0, 6).forEach(u => {
        reply += formatUnivBullet(u) + '\n';
      });
      if (score !== null) {
        const passGrant = list.filter(u => score >= u.grantScore).length;
        const passContract = list.filter(u => score >= u.contractScore).length;
        reply += `\n🎯 **Sizning ${score} ballingiz bo'yicha:** ${passGrant} tasiga Grant, ${passContract} tasiga Kontrakt imkoniyati mavjud!`;
      }
      return reply;
    }

    // 10. REGIONAL INQUIRIES (REAL DB)
    const regionNames = [
      { name: "Toshkent", match: "toshkent" }, { name: "Samarqand", match: "samarqand" },
      { name: "Farg'ona", match: "farg'ona" }, { name: "Andijon", match: "andijon" },
      { name: "Namangan", match: "namangan" }, { name: "Buxoro", match: "buxoro" },
      { name: "Qashqadaryo", match: "qashqadaryo" }, { name: "Qarshi", match: "qarshi" },
      { name: "Surxondaryo", match: "surxondaryo" }, { name: "Termiz", match: "termiz" },
      { name: "Xorazm", match: "xorazm" }, { name: "Urganch", match: "urganch" },
      { name: "Qoraqalpog'iston", match: "qoraqalpog" }, { name: "Nukus", match: "nukus" }
    ];
    const matchedReg = regionNames.find(r => q.includes(r.match));
    if (matchedReg) {
      const regKey = matchedReg.match === 'qarshi' ? 'qashqadaryo' : (matchedReg.match === 'termiz' ? 'surxondaryo' : (matchedReg.match === 'urganch' ? 'xorazm' : (matchedReg.match === 'nukus' ? 'qoraqalpog' : matchedReg.match)));
      const regUnivs = db.filter(u => normalizeAiText(u.region).includes(regKey));
      if (regUnivs.length > 0) {
        let reply = `📍 **${matchedReg.name} hududidagi OTMlar (Bazada ${regUnivs.length} ta):**\n\n`;
        regUnivs.forEach(u => { reply += formatUnivBullet(u) + '\n'; });
        return reply;
      }
    }

    // 11. CHEAPEST TUITION (REAL DB SORT)
    if (q.includes('arzon') || q.includes('kontrakt narx') || q.includes("to'lov") || q.includes('qancha turadi') || q.includes('стоимость')) {
      const sortedByCost = [...db].sort((a, b) => {
        const cA = parseInt(String(a.contractPrice || a.avgContractCost).replace(/\D/g, ''), 10) || 0;
        const cB = parseInt(String(b.contractPrice || b.avgContractCost).replace(/\D/g, ''), 10) || 0;
        return cA - cB;
      });
      let reply = `💰 **Bazamizdagi Eng Hamyonbop Kontraktli OTMlar (33 ta OTM ichidan):**\n\n`;
      reply += `**Kunduzgi ta'lim bo'yicha eng arzonlari:**\n`;
      sortedByCost.slice(0, 5).forEach(u => { reply += formatUnivBullet(u) + '\n'; });
      const distCheap = [...distUnivs].sort((a, b) => parseInt(String(a.distanceCost).replace(/\D/g, ''), 10) - parseInt(String(b.distanceCost).replace(/\D/g, ''), 10));
      if (distCheap.length > 0) {
        reply += `\n**Masofaviy (Online) bo'yicha eng arzonlari:**\n`;
        distCheap.slice(0, 3).forEach(u => {
          reply += `* **${u.name}**: **${u.distanceCost}** (O'tish bali: ${u.distanceScore}) [TUGMA:${u.id}:Ko'rish]\n`;
        });
      }
      return reply;
    }

    // 12. SCORE ANALYSIS
    if (score !== null && score >= 40 && score <= 189) {
      return analyzeUserScore(score, db, isRussian, isEnglish);
    }
    if (q.includes('kalkulyator') || q.includes('mening ballim') || q.includes('ballimni tahlil') || q.includes('hisoblangan')) {
      return analyzeUserScore(curScore, db, isRussian, isEnglish);
    }

    // 13. DYNAMIC SEARCH ACROSS ALL 33 UNIVERSITIES & 111 FACULTIES
    const stopWords = ['qaysi', 'haqida', 'bilan', 'uchun', 'qanday', 'nima', 'kerak', 'bormi', 'qayerda', 'boladi', 'mumkin', 'necha', 'qancha', 'menga', 'bering', 'otm', 'universitet'];
    const words = q.split(/\s+/).filter(w => w.length >= 3 && !stopWords.includes(w));
    if (words.length > 0) {
      const scoredMatches = db.map(u => {
        const hay = normalizeAiText(u.name + ' ' + u.shortName + ' ' + u.region + ' ' + u.direction + ' ' + (u.faculties || []).map(f => f.name).join(' ') + ' ' + (u.distanceDirections || []).join(' '));
        let hits = 0;
        words.forEach(w => { if (hay.includes(w)) hits++; });
        return { u, hits };
      }).filter(x => x.hits > 0).sort((a, b) => b.hits - a.hits);

      if (scoredMatches.length > 0) {
        let reply = `🎯 **«${originalQ}» bo'yicha bazadagi ${scoredMatches.length} ta mos OTM:**\n\n`;
        scoredMatches.slice(0, 5).forEach(({ u }) => { reply += formatUnivBullet(u) + '\n'; });
        reply += `\n💡 *Aniq ballingizni aytsangiz (masalan: "142 ball"), shu OTMlarga kirish foizingizni hisoblab beraman.*`;
        return reply;
      }
    }

    // 14. GROUNDED DEFAULT GUIDANCE WITH REAL DB OVERVIEW
    const lowestContractUniv = [...db].sort((a, b) => a.contractScore - b.contractScore)[0];
    const highestGrantUniv = [...db].sort((a, b) => b.grantScore - a.grantScore)[0];
    return `Sizning **«${originalQ}»** savolingiz bo'yicha **${db.length} ta OTM bazasi (2026 natijalari)** asosida ma'lumot:\n\n` +
      `* **Eng yuqori grant bali:** ${highestGrantUniv ? `${highestGrantUniv.shortName} (${highestGrantUniv.grantScore} ball)` : '180+ ball'}\n` +
      `* **Eng past kontrakt chegarasi:** ${lowestContractUniv ? `${lowestContractUniv.shortName} (${lowestContractUniv.contractScore} ball, ${lowestContractUniv.avgContractCost})` : '68+ ball'}\n` +
      `* **Masofaviy ta'lim:** ${distUnivs.length} ta OTMda mavjud (69–88 ball)\n\n` +
      `Aniq javob olish uchun **ballingizni** (masalan: *"138 ball"*), **OTM nomini** (masalan: *"TATU va Inha taqqosla"*) yoki **sohani** (*IT, Tibbiyot, Huquq, Iqtisod*) yozing!`;
  }

  /**
   * Automatic 5 Target Strategy Algorithm (Grounded in 33-univ DB)
   */
  function generateAutoTop5Strategy(score, db, isRussian, isEnglish) {
    if (score < 56.7) {
      const privates = db.filter(u => u.type !== 'Davlat OTM');
      let r = `⚠️ **To'plangan ball: ${score} ball.** Davlat OTMlari uchun minimal o'tish chegarasi 56.7 ball. Lekin nodavlat/xalqaro hamkor OTMlarni ko'rishingiz mumkin:\n\n`;
      privates.slice(0, 3).forEach(u => { r += formatUnivBullet(u) + '\n'; });
      return r;
    }

    const sortedByGrant = [...db].sort((a, b) => b.grantScore - a.grantScore);
    const dreamUnivs = sortedByGrant.filter(u => u.grantScore >= score && u.grantScore <= (score + 15));
    const target1 = dreamUnivs[0] || sortedByGrant[0];

    const realGrantUnivs = sortedByGrant.filter(u => u.grantScore <= score && u.id !== target1.id);
    const target2 = realGrantUnivs[0] || db.filter(u => u.id !== target1.id)[0];

    const solidContract = db.filter(u => u.contractScore <= score && u.id !== target1.id && u.id !== target2.id).sort((a, b) => b.contractScore - a.contractScore);
    const target3 = solidContract[0] || db[1];

    const safeContract = db.filter(u => u.contractScore <= (score - 8) && u.id !== target1.id && u.id !== target2.id && u.id !== target3.id);
    const target4 = safeContract[0] || solidContract[1] || db[2];

    const distanceUnivs = db.filter(u => u.distanceAvailable && u.distanceScore <= score && u.id !== target1.id && u.id !== target2.id && u.id !== target3.id && u.id !== target4.id);
    const target5 = distanceUnivs[0] || db.filter(u => u.distanceAvailable)[0] || db[3];

    const selectedIds = [target1.id, target2.id, target3.id, target4.id, target5.id].filter(Boolean);

    let reply = `⚡ **${score} ball uchun "Oltin 5 talik" tanlov strategiyasi (2026 ballari asosida):**\n\n`;
    reply += `* **1-OTM (Orzu / Grant):** **${target1.name}** — Grant: **${target1.grantScore}**, Kontrakt: ${target1.contractScore} [TUGMA:${target1.id}:Ko'rish]\n`;
    reply += `* **2-OTM (Real Grant):** **${target2.name}** — Grant: **${target2.grantScore}**, Kontrakt: ${target2.contractScore} [TUGMA:${target2.id}:Ko'rish]\n`;
    reply += `* **3-OTM (Mustahkam Kontrakt):** **${target3.name}** — Kontrakt: **${target3.contractScore}**, Narxi: ${target3.avgContractCost} [TUGMA:${target3.id}:Ko'rish]\n`;
    reply += `* **4-OTM (Kafolatlangan Kontrakt):** **${target4.name}** — Kontrakt: **${target4.contractScore}**, Narxi: ${target4.avgContractCost} [TUGMA:${target4.id}:Ko'rish]\n`;
    reply += `* **5-OTM (100% Zaxira / Masofaviy):** **${target5.name}** — ${target5.distanceAvailable ? `🌐 Masofaviy: **${target5.distanceScore} ball** (${target5.distanceCost})` : `Kontrakt: ${target5.contractScore} ball`} [TUGMA:${target5.id}:Ko'rish]\n\n`;

    reply += `Ushbu 5 ta OTMni profilingizga saqlash uchun quyidagi tugmani bosing:\n`;
    reply += `[SAQLASH:${selectedIds.join(',')}:Ushbu 5 ta OTMni tanlovimga saqlash]`;

    return reply;
  }

  function analyzeUserScore(score, db, isRussian, isEnglish) {
    if (score < 56.7) {
      return `⚠️ **To'plangan ball: ${score} ball.** Minimal o'tish chegarasidan (56.7 ball) past. Davlat OTMlarida tanlovda qatnasha olmaysiz. Nodavlat OTMlar yoki qayta tayyorlov blok testlaridan foydalaning.`;
    }

    const grantMatches = db.filter(u => score >= u.grantScore).sort((a, b) => b.grantScore - a.grantScore);
    const contractMatches = db.filter(u => score >= u.contractScore && score < u.grantScore).sort((a, b) => b.contractScore - a.contractScore);
    const distanceMatches = db.filter(u => u.distanceAvailable && score >= u.distanceScore).sort((a, b) => b.distanceScore - a.distanceScore);

    let reply = `🎯 **Ballingiz: ${score} ball (Bazamizdagi ${db.length} ta OTMning 2026 ballari asosida):**\n\n`;

    if (grantMatches.length > 0) {
      reply += `🏆 **Davlat Granti ehtimoli yuqori (${grantMatches.length} ta OTM):**\n`;
      grantMatches.slice(0, 4).forEach(u => {
        reply += `* **${u.name}**: Grant **${u.grantScore} ball** (Kvota: ${u.grantQuota}) [TUGMA:${u.id}:Ko'rish]\n`;
      });
      reply += `\n`;
    }

    if (contractMatches.length > 0) {
      reply += `✅ **To'lov-Kontrakt kafolatlangan (${contractMatches.length} ta OTM):**\n`;
      contractMatches.slice(0, 4).forEach(u => {
        reply += `* **${u.name}**: Kontrakt **${u.contractScore} ball**, Narxi: ${u.avgContractCost} [TUGMA:${u.id}:Ko'rish]\n`;
      });
      reply += `\n`;
    }

    if (distanceMatches.length > 0) {
      reply += `🌐 **Masofaviy ta'limda 95%+ imkoniyat (${distanceMatches.length} ta OTM):**\n`;
      distanceMatches.slice(0, 3).forEach(u => {
        reply += `* **${u.name}**: Masofaviy **${u.distanceScore} ball**, Narxi: **${u.distanceCost}** [TUGMA:${u.id}:Ko'rish]\n`;
      });
      reply += `\n`;
    }

    reply += `💡 **Maslahat:** Ushbu natija asosida tayyor 5 talik strategiya tuzish uchun **«Menga 5 ta OTM tanlab ber»** deb yozing!`;
    return reply;
  }

  // Keyboard shortcut listener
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

    // Initialize speech recognition
    initSpeechRecognition();
  });

})();
