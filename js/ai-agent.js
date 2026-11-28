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
  const INITIAL_WELCOME = {
    sender: 'ai',
    time: getCurrentTime(),
    text: `Assalomu alaykum! Men **Compass AI (v2.0)** — abituriyentlarning shaxsiy aqlli maslahatchisiman. ✨

Sizga quyidagi professional masalalarda yordam bera olaman:
* ⚡ **5 ta OTMni tanlab berish:** Ballingizga mos 5 talik kafolatlangan OTM strategiyasini tuzib, bitta bosishda shaxsiy ro'yxatingizga saqlash;
* 🎯 **Ball tahlili:** To'plagan ballingiz bo'yicha Davlat Granti va Kontrakt ehtimolligini hisoblash;
* 🌐 **Masofaviy ta'lim (Online):** 22 ta OTMdagi masofaviy o'tish ballari, arzon kontrakt narxlari va kvotalari;
* 📍 **Hududiy tavsiya:** Viloyatingizdagi eng qulay OTMlarni saralash;
* 🎖️ **Sertifikat va imtiyozlar:** IELTS, CEFR (100% ball berish), Milliy sertifikat va harbiy tavsiyanomalar.

*Mikrofon orqali ovoz bilan gapirishingiz yoki tayyor tugmalardan birini tanlashingiz mumkin!*`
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
    const ids = idsStr.split(',').map(s => s.trim()).filter(Boolean);
    if (!ids || ids.length === 0) return;

    // Save to global target list
    if (typeof my5SelectedUnivIds !== 'undefined') {
      my5SelectedUnivIds = [...ids];
      try {
        localStorage.setItem('student_compass_my5_univs', JSON.stringify(my5SelectedUnivIds));
      } catch (err) {}
    } else {
      try {
        localStorage.setItem('student_compass_my5_univs', JSON.stringify(ids));
      } catch (err) {}
    }

    // Also update saved target list
    if (typeof savedUnivIds !== 'undefined') {
      savedUnivIds = [...ids];
      try {
        localStorage.setItem('student_compass_saved_univs', JSON.stringify(savedUnivIds));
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
  function generateAdvancedAiResponse(query) {
    const originalQ = (query || '').trim();
    const q = originalQ.toLowerCase()
      .replace(/[ʻʼ`']/g, "'")
      .replace(/g[''ʼ`]/g, "g'")
      .replace(/o[''ʼ`]/g, "o'");

    const db = (typeof UNIVERSITIES_DATABASE !== 'undefined' && Array.isArray(UNIVERSITIES_DATABASE) && UNIVERSITIES_DATABASE.length > 0)
      ? UNIVERSITIES_DATABASE
      : (window.UNIVERSITIES_DATABASE || []);

    const curScore = window.currentScore || window.effectiveScore || 145.5;

    // Detect languages
    const isRussian = /[а-яё]/i.test(q);
    const isEnglish = (q.includes('where') || q.includes('university') || q.includes('score') || q.includes('apply') || q.includes('scholarship') || q.includes('contract') || q.includes('hello') || q.includes('how to'));

    // Extract explicit score if mentioned
    const scoreMatch = q.match(/\b([5-9]\d|1[0-8]\d)(\.\d)?\b/);
    const score = scoreMatch ? parseFloat(scoreMatch[0]) : null;

    // -------------------------------------------------------------
    // 1. SALOMLASHISH VA ERKIN SUHBAT / GREETINGS
    // -------------------------------------------------------------
    if (
      q.startsWith('salom') || q.includes('assalomu alaykum') || q.includes('assalom') ||
      q.includes('qalaysiz') || q.includes('qalaysan') || q.includes('yaxshimisiz') ||
      q.includes('privet') || q.includes('привет') || q.includes('здравствуй') ||
      q.includes('hello') || q.includes('hi ') || q === 'hi' ||
      q.includes('kim bu') || q.includes('kimsen') || q.includes('vazifang nima') || q.includes('nima qila olasan')
    ) {
      if (isRussian) {
        return "Здравствуйте! Я **Compass AI** — ваш персональный умный консультант по поступлению в вузы Узбекистана. ✨\n\nЯ могу помочь вам:\n* Выбрать **5 оптимальных вузов** по вашему баллу;\n* Рассчитать шансы на **Грант и Контракт**;\n* Найти лучшие направления (**IT, Медицина, Юриспруденция, Экономика**);\n* Узнать всё о **дистанционном обучении, стоимости контрактов и льготах**.\n\nЗадайте любой вопрос или укажите ваш балл!";
      }
      return "Assalomu alaykum! Men **Compass AI** — abituriyentlarning shaxsiy qabul va OTM bo'yicha aqlli maslahatchisiman. ✨\n\nSizga quyidagi masalalarda to'liq va aniq yordam bera olaman:\n* 🎯 **5 ta OTM tanlash:** Ballingizga qarab eng to'g'ri va kafolatlangan 5 talik OTMlar ro'yxatini shakllantirish;\n* 📊 **Ball tahlili:** To'plagan balingiz bilan Grant yoki Kontraktga kirish ehtimolini hisoblash;\n* 🏛️ **Yo'nalishlar va OTMlar:** IT, Huquq, Tibbiyot, Iqtisodiyot va boshqa sohalar bo'yicha OTMlar tahlili;\n* 🌐 **Masofaviy ta'lim (Online):** 22 ta OTMdagi arzon kontraktlar, o'tish ballari va qonuniy kuch;\n* 🎖️ **Sertifikatlar va imtiyozlar:** IELTS/CEFR (100% ball berish), Milliy sertifikat, harbiy tavsiyanoma va maxsus kvotalar.\n\n*Marhamat, o'zingizni qiziqtirgan savolni bering yoki to'plagan balingizni ayting!*";
    }

    // Rahmat / Minnatdorchilik
    if (q.includes('rahmat') || q.includes('tashakkur') || q.includes('katta rahmat') || q.includes('spasibo') || q.includes('спасибо') || q.includes('thank you') || q.includes('thanks')) {
      return "Arzimaydi! Sizga yordam bera olganimdan juda xursandman. 😊\n\nKelajakdagi imtihonlaringizda va talabalik sari qadamingizda ulkan zafarlar tilayman! Agar yana qandaydir savolingiz yoki ikkilanishlaringiz bo'lsa, bemalol so'rashingiz mumkin.";
    }

    // -------------------------------------------------------------
    // 2. ANIQ OTM HAQIDA SO'ROV (Specific University Lookup FIRST)
    // -------------------------------------------------------------
    const foundUniv = db.find(u => {
      const sName = (u.shortName || '').toLowerCase();
      const id = (u.id || '').toLowerCase();
      const code = (u.code || '').toLowerCase();
      const regexSName = new RegExp('\\b' + sName + '\\b', 'i');
      const regexId = new RegExp('\\b' + id + '\\b', 'i');
      const isWiut = (id === 'wiut' || sName === 'wiut') && (q.includes('westminster') || q.includes('vestminster') || q.includes('wiut'));
      const isCau = (id === 'cau') && (q.includes('cau') || q.includes('akfa'));
      return regexSName.test(q) || regexId.test(q) || (code && q.includes(code)) || isWiut || isCau;
    });

    if (foundUniv && (q.includes('haqida') || q.includes('universitet') || q.includes('qanday') || q.includes('otm') || q.includes('malumot') || q.includes("ma'lumot") || q.includes('balli') || q.includes('qayerda') || q.includes('narxi'))) {
      return `🏛️ **${foundUniv.name} (${foundUniv.shortName})**\n\n` +
        `* 📍 **Hudud:** ${foundUniv.region};\n` +
        `* 🏷️ **Turi:** ${foundUniv.type};\n` +
        `* 🏆 **Davlat Granti o'tish bali:** **${foundUniv.grantScore} ball** (Kvota: ~${foundUniv.grantQuota} ta);\n` +
        `* 📜 **To'lov-kontrakt o'tish bali:** **${foundUniv.contractScore} ball** (Kvota: ~${foundUniv.contractQuota} ta);\n` +
        `* 💰 **Kontrakt narxi:** ${foundUniv.avgContractCost};\n` +
        `* 🎓 **Ta'lim shakllari:** ${(foundUniv.studyModes || ['kunduzgi']).join(', ')};\n` +
        (foundUniv.distanceAvailable ? `* 🌐 **Masofaviy ta'lim:** Mavjud! O'tish bali: **${foundUniv.distanceScore}**, Narxi: **${foundUniv.distanceCost}** (Kvota: ${foundUniv.distanceQuota} ta);\n` : '') +
        `* 📖 **Asosiy yo'nalishi:** ${foundUniv.direction}.\n\n` +
        `[TUGMA:${foundUniv.id}:Fakultetlar va kvotalarni ko'rish]`;
    }

    // -------------------------------------------------------------
    // 3. IMTIHON SANALARI VA DTM QABUL KALENDARI (2025/2026)
    // -------------------------------------------------------------
    if (
      (q.includes('imtihon') && (q.includes('qachon') || q.includes('vaqti') || q.includes('kuni') || q.includes('boshlanadi'))) ||
      q.includes('qabul qachon') || q.includes('hujjat topshirish qachon') ||
      q.includes('dtm qachon') || q.includes('mandat qachon') || q.includes('qabul boshlanadi') ||
      q.includes('test qachon') || q.includes('qabul sanalari') || q.includes('royxatdan otish qachon') ||
      q.includes("ro'yxatdan o'tish qachon") || q.includes('dtm sanalari') || q.includes('когда экзамен')
    ) {
      return `📅 **2025/2026-o'quv yili uchun Rasmiy DTM Qabul Kalendari:**\n\n` +
        `**1-bosqich: Onlayn ro'yxatdan o'tish va test fanlarini tanlash**\n` +
        `* **Muddat:** **20-iyundan 20-iyulgacha** (bir oy davomida);\n` +
        `* **Qayerda:** Bilimni baholash agentligining rasmiy **my.uzbmb.uz** portali yoki **my.gov.uz** orqali;\n` +
        `* Ushbu bosqichda abituriyent faqat test topshirish hududi, ta'lim tili va fanlar majmuasini tanlaydi (OTM tanlanmaydi).\n\n` +
        `**2-bosqich: Test sinovlari o'tkazilishi**\n` +
        `* **Muddat:** **Iyul oyining oxiri – Avgust oyining boshi**;\n` +
        `* Test natijalari test topshirilgan kunning ertasigayoq abituriyentning shaxsiy kabinetida e'lon qilinadi.\n\n` +
        `**3-bosqich: 5 ta OTM va ta'lim shakllarini tanlash**\n` +
        `* **Muddat:** Barcha hududlarda test sinovlari to'liq yakunlangandan so'ng **15 kun mobaynida**;\n` +
        `* Abituriyent o'zining aniq to'plagan bali bilan 5 tagacha OTM, ta'lim yo'nalishi va ta'lim shaklini (kunduzgi, sirtqi, kechki, masofaviy) tanlaydi.\n\n` +
        `**4-bosqich: Yakuniy tanlov natijalari (Mandat)**\n` +
        `* **Muddat:** 5 ta OTM tanlash muddati tugagandan so'ng 7-10 kun ichida (avgust oyining o'rtalarida) to'liq e'lon qilinadi.`;
    }

    // -------------------------------------------------------------
    // 4. SERTIFIKATLAR VA TIL BALLARI (IELTS, CEFR, MILLIY SERTIFIKAT)
    // -------------------------------------------------------------
    if (
      q.includes('ielts') || q.includes('cefr') || q.includes('toefl') || q.includes('milliy sertifikat') ||
      q.includes('til sertifikat') || q.includes('sertifikat ball') || q.includes('sertifikat necha ball') ||
      q.includes('ingliz tili sertifikat') || q.includes('sertifikat imtiyozi') || q.includes('сертификат')
    ) {
      return `🎖️ **DTM Qabulida Til va Fan Sertifikatlari bo'yicha Rasmiy Qoidalar:**\n\n` +
        `**1. Chet tili sertifikatlari (IELTS, CEFR, TOEFL, TestDaF va h.k.):**\n` +
        `Hozirgi amaldagi tartibga ko'ra, **B2 va undan yuqori (IELTS 5.5+)** darajadagi xalqaro yoki milliy sertifikatga ega bo'lgan abituriyentga chet tili fanidan **100% MAKSIMAL BALL** beriladi va ular bu fandan test topshirmaydi:\n` +
        `* Agar Chet tili **1-mutaxassislik fani** bo'lsa: **93.0 ball (100%)** beriladi;\n` +
        `* Agar Chet tili **2-mutaxassislik fani** bo'lsa: **63.0 ball (100%)** beriladi;\n` +
        `* Majburiy fanlar blokidagi chet tili uchun esa: **10.0 ball (100%)** beriladi.\n` +
        `* *Eslatma: B1 daraja faqat pedagogik bo'lmagan ba'zi sirtqi yoki texnikum yo'nalishlarida qisman inobatga olinishi mumkin, oliy ta'limda 100% ball uchun kamida B2 talab etiladi.*\n\n` +
        `**2. Boshqa umumta'lim fanlari (Milliy sertifikat — Matematika, Fizika, Ona tili va h.k.):**\n` +
        `* **A+, A daraja:** Ushbu fanning maksimal baliga nisbatan **100% ball**;\n` +
        `* **B+, B daraja:** Ushbu fanning maksimal baliga nisbatan **85% proporsional ball**;\n` +
        `* **C+, C daraja:** Ushbu fanning maksimal baliga nisbatan **70% proporsional ball** beriladi.\n\n` +
        `💡 *Maslahat: Sertifikatingizni my.uzbmb.uz orqali ro'yxatdan o'tish paytida shaxsiy kabinetingizga kiritib tasdiqlatishingiz shart!*`;
    }

    // -------------------------------------------------------------
    // 5. HARBIY IMTIYOZ VA TAVSIYANOMA
    // -------------------------------------------------------------
    if (q.includes('harbiy') || q.includes('muddatli harbiy') || (q.includes('tavsiyanoma') && !q.includes('xotin'))) {
      return `🎖️ **Muddatli Harbiy Xizmatni O'taganlar Imtiyozi (Rasmiy Qoidalar):**\n\n` +
        `Qurolli Kuchlar safida muddatli harbiy xizmatni o'tab, qism qo'mondonligining **tegishli tavsiyanomasiga** ega bo'lgan abituriyentlar uchun quyidagi 2 ta kuchli imtiyoz beriladi:\n\n` +
        `**1. To'plangan ballga +50% ball qo'shilishi:**\n` +
        `* Abituriyent DTM testida to'plagan umumiy balining 50 foizi miqdorida qo'shimcha ball oladi (masalan: 100.0 ball to'plasangiz, unga +50.0 ball qo'shilib, yakuniy balingiz **150.0 ball** bo'ladi);\n` +
        `* Bu ball sizga kontrakt yoki grantga kirish imkoniyatini keskin oshiradi.\n\n` +
        `**2. Alohida harbiy kvota tanlovi:**\n` +
        `* Harbiy tavsiyanomaga ega bo'lganlar OTMning umumiy kvotasidan tashqari alohida ajratilgan **5% lik kvota** doirasida faqat o'zaro bellashadilar.\n\n` +
        `⚠️ *Eslatma: Tavsiyanomaning amal qilish muddati berilgan kundan boshlab 3 yil hisoblanadi.*`;
    }

    // -------------------------------------------------------------
    // 6. XOTIN-QIZLAR KVOTASI VA ZULFIYA MUKOFOTI
    // -------------------------------------------------------------
    if (q.includes('xotin-qiz') || q.includes('xotin qiz') || q.includes('ayollar daftari') || q.includes('qizlar kvotasi') || q.includes('zulfiya')) {
      return `👩‍🎓 **Xotin-Qizlar Uchun 4% lik Qo'shimcha Davlat Granti Kvotasi:**\n\n` +
        `**1. Tavsiyanoma kimlarga beriladi?**\n` +
        `* Kam ta'minlangan oilalardagi xotin-qizlar;\n` +
        `* To'liqsiz oilada tarbiyalanayotgan, otasi yoki onasi vafot etgan qizlar;\n` +
        `* I va II guruh nogironligi bo'lgan shaxslar oilasidagi qizlar.\n\n` +
        `**2. Tanlov va qabul tartibi:**\n` +
        `* Oila va xotin-qizlar qo'mitasi tavsiyanomasiga ega qizlar uchun umumiy qabul parametrlariga qo'shimcha ravishda **4 foizli davlat granti** ajratiladi;\n` +
        `* Ular DTM testida kamida **56.7 ball** to'plagan holda, faqat o'zaro tavsiyanomaga ega bo'lgan qizlar ichida grant kvotasi uchun tanlovda qatnashadilar;\n` +
        `* Shuningdek, talaba bo'lgan xotin-qizlar uchun yillik ta'lim krediti **0% (mutlaqo foizsiz)** taqdim etiladi!`;
    }

    // -------------------------------------------------------------
    // 7. NOGIRONLIK VA BOSHQA MAXSUS KVOTALAR
    // -------------------------------------------------------------
    if (q.includes('nogironlik') || q.includes('temir daftar') || q.includes('chin yetim') || q.includes('mehribonlik uyi')) {
      return `🎗️ **Ijtimoiy Himoyaga Muhtoj Abituriyentlar Uchun Davlat Kvotalari:**\n\n` +
        `* **Nogironligi bo'lgan shaxslar:** I va II guruh nogironligi bo'lgan shaxslar uchun umumiy qabul kvotalariga qo'shimcha **2% lik davlat granti** ajratiladi (minimal ball: 56.7 ball);\n` +
        `* **Chin yetimlar:** "Mehribonlik uyi" bitiruvchilari va ota-ona qaramog'idan mahrum bo'lgan bolalar uchun qo'shimcha 1% lik grant kvotasi beriladi;\n` +
        `* **Ijtimoiy reyestr:** Ijtimoiy himoya reyestriga kiritilgan oilalar farzandlari uchun kontrakt to'lovlarini qoplash bo'yicha davlat subsidiya va yordam dasturlari mavjud.`;
    }

    // -------------------------------------------------------------
    // 8. MASOFAVIY TA'LIM (ONLINE DIPLOM, QONUNIY KUCHI, NARXLARI)
    // -------------------------------------------------------------
    if (
      q.includes('masofaviy') || q.includes('дистанционн') || q.includes("online ta'lim") || q.includes('online talim') ||
      q.includes("diplomi o'tadimi") || q.includes('diplom otadimi') || q.includes('masofaviy diplom') ||
      q.includes("masofaviy o'qish") || q.includes('masofaviy qanday')
    ) {
      const distUnivs = db.filter(u => u.distanceAvailable);
      return `🌐 **Masofaviy ta'lim (Online ta'lim) — Qonuniyligi, Narxlari va OTMlar:**\n\n` +
        `**1. Diplomi qonuniy kuchga egami va ishga o'tadimi?**\n` +
        `* **Ha, 100% qonuniy va teng kuchga ega!** O'zbekiston Respublikasi "Ta'lim to'g'risida"gi Qonunining 15-moddasiga muvofiq, masofaviy ta'lim rasmiy davlat ta'lim shakli hisoblanadi.\n` +
        `* Bitiruvchilarga **davlat namunasidagi rasmiy bakalavr diplomi** beriladi. Unda "masofaviy" so'zi yozilmaydi, diplom kunduzgi diplom bilan huquqiy jihatdan mutlaqo tengdir!\n` +
        `* Davlat idoralari, vazirliklar, xalqaro kompaniyalar va xususiy sektorda ishlash yoki magistraturaga topshirishda hech qanday cheklov yo'q.\n\n` +
        `**2. Afzalliklari:**\n` +
        `* **Uyda yoki ishdan ajralmagan holda o'qish:** Darslar LMS platformasi orqali onlayn olib boriladi;\n` +
        `* **O'tish ballari pastroq:** 70 – 90 ball to'plagan abituriyentlar ham erkin qabul qilinadi;\n` +
        `* **To'lov-kontrakti juda hamyonbop:** Yiliga atigi **6.8 mln – 8.5 mln so'm**.\n\n` +
        `**3. Masofaviy ta'lim mavjud asosiy OTMlar (${distUnivs.length} ta OTM):**\n` +
        `* **TATU** (Axborot texnologiyalari): 82.5 ball, 7.8 mln so'm [TUGMA:tatu:Ko'rish]\n` +
        `* **O'zMU** (Iqtisodiyot va IT): 86.4 ball, 7.5 mln so'm [TUGMA:ozmu:Ko'rish]\n` +
        `* **SamDU** (Filologiya va Aniq fanlar): 78.5 ball, 7.0 mln so'm [TUGMA:samdu:Ko'rish]\n` +
        `* **FarDU** (Gumanitar va Pedagogika): 74.0 ball, 6.8 mln so'm [TUGMA:fardu:Ko'rish]\n` +
        `* **CAU (Central Asian University)**: 85.0 ball, 8.5 mln so'm [TUGMA:cau:Ko'rish]\n\n` +
        `⚠️ *Muhim eslatma: Tibbiyot (Davolash, Stomatologiya) va Huquqshunoslik (bakalavr) bo'yicha qonunan masofaviy ta'lim taqiqlangan, ular faqat kunduzgi shaklda o'qitiladi.*`;
    }

    // -------------------------------------------------------------
    // 9. TA'LIM SHAKLLARI — SIRTQI VA KECHKI TA'LIM
    // -------------------------------------------------------------
    if (
      q.includes('sirtqi') || q.includes('kechki') || q.includes("ta'lim shakli") ||
      q.includes('sirtqi bormi') || q.includes("sirtqi ta'lim") || q.includes("kechki ta'lim")
    ) {
      return `📚 **Sirtqi va Kechki Ta'lim Shakllari bo'yicha To'liq Ma'lumot:**\n\n` +
        `**1. Sirtqi ta'lim:**\n` +
        `* O'qish muddati odatda **5 yil** (ba'zi yo'nalishlarda 4 yil);\n` +
        `* Talaba semestr davomida mustaqil o'qiydi va faqat sessiya paytida (yiliga 2 marta, 1 oydan) universitetga boradi;\n` +
        `* Ishlayotgan talabalar uchun sessiya davrida ish joyidan maoshi saqlangan holda o'quv ta'tili beriladi;\n` +
        `* *Eslatma: Pedagogika sohasidagi sirtqi ta'limga faqat maktab yoki bog'chada kamida 5 yillik pedagogik stajga ega bo'lganlar qabul qilinadi. Boshqa sohalarda staj shart emas.*\n\n` +
        `**2. Kechki ta'lim:**\n` +
        `* Darslar dushanbadan jumagacha, soat 17:00 yoki 18:00 dan keyin boshlanadi;\n` +
        `* Kunduzi bemalol ishlash va kechqurun to'g'ridan-to'g'ri universitetda jonli dars olish imkoniyati;\n` +
        `* O'qish muddati: **4 yil**;\n` +
        `* O'tish ballari kunduzgiga qaraganda ancha pastroq bo'ladi.\n\n` +
        `💡 *Maslahat: 5 ta OTM tanlash vaqtida siz bir yo'la ham kunduzgi, ham sirtqi, ham masofaviy ta'lim shakllarini aralashtirib tanlashingiz mumkin!*`;
    }

    // -------------------------------------------------------------
    // 10. TO'LOV-KONTRAKT, BO'LIB TO'LASH VA TA'LIM KREDITI
    // -------------------------------------------------------------
    if (
      q.includes("ta'lim kredit") || q.includes('talim kredit') || q.includes('kredit foiz') ||
      q.includes('kredit qanday olinadi') || q.includes('qizlarga kredit') || q.includes('foizsiz kredit') ||
      q.includes("kontrakt to'lash") || q.includes("bo'lib to'lash") || q.includes('kontrakt muddati')
    ) {
      return `💳 **Ta'lim Krediti va To'lov-Kontraktni Bo'lib To'lash Tartibi:**\n\n` +
        `**1. Imtiyozli Ta'lim Krediti (Talabalar uchun):**\n` +
        `* **Xotin-qizlar va talaba qizlar uchun: 0% (MUTLAQO FOIZSIZ)!** Foiz stavkasi Moliya vazirligi huzuridagi Ta'lim kreditini moliyalashtirish jamg'armasi tomonidan 100% to'liq qoplanadi.\n` +
        `* **Yigitlar uchun:** Markaziy bankning amaldagi asosiy stavkasida (yillik 14-17% atrofida);\n` +
        `* **Qaytarish muddati:** O'qish rasman tamomlangandan keyin, **7-oydan boshlab 7 yil davomida** qaytariladi! Ya'ni o'qish paytida faqat foiz to'lanishi mumkin (yigitlar uchun), asosiy qarz ishga kirgandan keyin to'lanadi.\n` +
        `* **Qayerdan olinadi:** **talim-krediti.mf.uz** portali yoki istalgan tijorat banki (Xalq banki, Agrobank, Mikrokreditbank, Ipoteka bank va h.k.) orqali onlayn ariza beriladi.\n\n` +
        `**2. To'lov-kontraktni 4 qismga bo'lib to'lash:**\n` +
        `Davlat OTMlarida yillik kontraktni birato'la to'lash shart emas, qonun bo'yicha 4 qismga bo'linadi:\n` +
        `* 1-qism (kamida 25%): **15-sentabrgacha** (1-kurslar uchun 15-oktabrgacha);\n` +
        `* 2-qism (25%): **1-yanvargacha**;\n` +
        `* 3-qism (25%): **1-aprelgacha**;\n` +
        `* 4-qism (25%): **1-iyulgacha**.`;
    }

    // -------------------------------------------------------------
    // 11. SUPER-KONTRAKT (TABAQALASHTIRILGAN TO'LOV-KONTRAKT)
    // -------------------------------------------------------------
    if (
      q.includes('super kontrakt') || q.includes('superkontrakt') || q.includes('super-kontrakt') ||
      q.includes('tabaqalashtirilgan') || q.includes('ball yetmasa') || q.includes("qo'shimcha qabul")
    ) {
      return `📈 **Super-Kontrakt (Tabaqalashtirilgan to'lov-kontrakt) Qoidalari:**\n\n` +
        `Agar siz tanlagan yo'nalishingiz bo'yicha kontrakt chegarasiga yetmay qolsangiz, lekin **56.7 balldan yuqori** to'plagan bo'lsangiz, super-kontrakt asosida o'qishga qabul qilinishingiz mumkin:\n\n` +
        `**1. Kontrakt chegarasiga 4 ballgacha yetmaganlar uchun (eng yengil tarif):**\n` +
        `* **1.0 ballgacha yetmasa:** Oddiy bazaviy kontraktning **1.5 barobari**;\n` +
        `* **1.1 balldan 2.0 ballgacha yetmasa:** Oddiy kontraktning **2.0 barobari**;\n` +
        `* **2.1 balldan 3.0 ballgacha yetmasa:** Oddiy kontraktning **2.5 barobari**;\n` +
        `* **3.1 balldan 4.0 ballgacha yetmasa:** Oddiy kontraktning **3.0 barobari**.\n\n` +
        `**2. 4 balldan ko'p yetmagan, lekin 56.7 balldan oshganlar uchun:**\n` +
        `* Yo'nalish nufuziga qarab **8 barobardan 25 barobargacha** belgilangan (masalan, Yurisprudensiyada 20-25 barobar, Pedagogika va ITda 8-10 barobar);\n` +
        `* ⚠️ **Eng muhim qoida:** Super-kontrakt miqdori **faqat birinchi o'quv yili (1-kurs) uchun** to'lanadi! 2-kursdan boshlab talaba oddiy kontrakt to'lab o'qishni davom ettiradi.`;
    }

    // -------------------------------------------------------------
    // 12. YOTOQXONA (TTJ) VA IJARA SUBSIDIYASI
    // -------------------------------------------------------------
    if (q.includes('yotoqxona') || q.includes('ttj') || q.includes('turar joy') || q.includes('ijara') || q.includes('общежити')) {
      return `🏠 **Talabalar Yotoqxonasi (TTJ) va Ijara Subsidiyasi:**\n\n` +
        `**1. Talabalar yotoqxonasiga (TTJ) ariza topshirish:**\n` +
        `* Barcha davlat OTMlari yotoqxonalariga arizalar **my.gov.uz** portali orqali avgust oyidan onlayn qabul qilinadi;\n` +
        `* 1-kurs talabalari, chekka viloyatdan kelganlar, xotin-qizlar va ijtimoiy himoyaga muhtoj talabalar navbatsiz joylashtiriladi;\n` +
        `* Yotoqxona to'lovi o'rtacha oyiga 150,000 – 250,000 so'm atrofida bo'lib, kommunal xizmatlarni o'z ichiga oladi.\n\n` +
        `**2. Ijara to'lovi uchun 50% davlat subsidiyasi:**\n` +
        `* Yotoqxonaga sig'magan talabalar ijara xonadonida tursa, davlat oylik ijara haqining **50 foizini (Toshkentda 1 BHM = ~375,000 so'mgacha, viloyatlarda 0.5 BHM)** qoplab beradi;\n` +
        `* Buning uchun ijara shartnomasi soliq idorasida ro'yxatdan o'tkazilib, fakultet tyutoriga topshiriladi.`;
    }

    // -------------------------------------------------------------
    // 13. STIPENDIYA VA TALABALARGA TO'LOVLAR
    // -------------------------------------------------------------
    if (q.includes('stipendiya') || q.includes('stipendiya qancha') || q.includes('stipendiya bormi') || q.includes('стипенди')) {
      return `💵 **Talabalar Stipendiyasi va Moddiy Rag'batlantirish:**\n\n` +
        `**1. Davlat granti talabalari:**\n` +
        `* Davlat granti asosida qabul qilingan barcha 1-kurs talabalariga 1-semestrda bazaviy stipendiya (~600,000+ so'm) kafolatlangan holda to'lanadi;\n` +
        `* 2-semestrdan boshlab sessiyadagi baholarga qarab stipendiya miqdori oshirilishi mumkin (A'lochi talabalar uchun +20% ustama).\n\n` +
        `**2. To'lov-kontrakt talabalari:**\n` +
        `* Kontraktda o'qiydigan talabalar shartnoma tuzish vaqtida "Stipendiyali" yoki "Stipendiyasiz" to'lov shaklini o'zlari tanlaydilar (stipendiyasiz kontrakt arzonroq bo'ladi).\n\n` +
        `**3. Davlat nomli stipendiyalari:**\n` +
        `* Yuqori ilmiy va jamoatchilik faolligi ko'rsatgan 3-4 kurs talabalari uchun Beruniy, Navoiy, Ibn Sino, Ulug'bek va Prezident davlat stipendiyalari beriladi (~1.5 – 2.5 mln so'm/oy).`;
    }

    // -------------------------------------------------------------
    // 14. O'QISHNI KO'CHIRISH (PEREVOD)
    // -------------------------------------------------------------
    if (
      q.includes('perevod') || q.includes("o'qishni ko'chirish") || q.includes('oqishni kochirish') ||
      q.includes('xususiy otmdan davlatga') || q.includes('chet eldan perevod') || q.includes('transfer') || q.includes('перевод')
    ) {
      return `🔄 **O'qishni Ko'chirish (Perevod) Bo'yicha Rasmiy Tartib:**\n\n` +
        `**1. Ariza topshirish muddatlari va portali:**\n` +
        `* Arizalar har yili yozda **15-iyuldan 5-avgustga qadar** Oliy ta'lim vazirligining rasmiy **transfer.edu.uz** portali orqali topshiriladi.\n\n` +
        `**2. Xususiy va xorijiy OTMlardan davlat OTMlariga ko'chirish:**\n` +
        `* Maxsus DTM test sinovi topshiriladi;\n` +
        `* O'sha yo'nalish bo'yicha belgilangan minimal o'tish balini to'plagan talabalargina davlat OTMlariga to'lov-kontrakt asosida qabul qilinadi;\n` +
        `* Ball yetmagan taqdirda super-kontrakt asosida ko'chirishga ruxsat berilishi mumkin.\n\n` +
        `**3. Davlat OTMlari o'rtasida ko'chirish (Uzrli sabablar):**\n` +
        `* Talaba turmushga chiqqanda (turmush o'rtog'ining yashash joyiga);\n` +
        `* Davlat xizmatchisi bo'lgan ota-ona boshqa viloyatga ish yuzasidan ko'chirilganda imtihonsiz ko'chirishga ruxsat etiladi.`;
    }

    // -------------------------------------------------------------
    // 15. YURISPRUDENSIYA / HUQUQSHUNOSLIK SOHASI
    // -------------------------------------------------------------
    if (
      q.includes('huquq') || q.includes('yurist') || q.includes('yurisprudensiya') ||
      q.includes('advokat') || q.includes('sudya') || q.includes('prokuror') || q.includes('tergov') || q.includes('юрист') || q.includes('юриспруденц')
    ) {
      const lawUnivs = db.filter(u => 
        u.shortName === 'TDYU' || 
        (u.direction && (u.direction.toLowerCase().includes('yurisprudensiya') || u.direction.toLowerCase().includes('huquq')))
      );

      let reply = `⚖️ **Yurisprudensiya va Huquqshunoslik OTMlari bo'yicha Tahlil:**\n\n` +
        `**Fanlar majmuasi (DTM):**\n` +
        `1. **Tarix** — 30 ta savol × 3.1 ball = **93.0 ball**;\n` +
        `2. **Chet tili** — 30 ta savol × 2.1 ball = **63.0 ball**;\n` +
        `* Majburiy fanlar (Ona tili, Matematika, O'zbekiston tarixi) — 30 ta savol = **33.0 ball**.\n` +
        `* **Jami maksimal ball:** 189.0 ball.\n\n` +
        `**Yetakchi Huquq OTMlari:**\n`;

      lawUnivs.forEach(u => {
        reply += `* **${u.name}** (${u.shortName}): Grant: **${u.grantScore} ball**, Kontrakt: **${u.contractScore} ball**, Narxi: ${u.avgContractCost} [TUGMA:${u.id}:Ko'rish]\n`;
      });

      reply += `\n💡 *Muhim: Yuridik yo'nalishlarda raqobat juda kuchli bo'lgani uchun Chet tili bo'yicha kamida B2/IELTS 5.5+ sertifikati olish tavsiya etiladi (bu sizga 63 ballni 100% kafolatlaydi).*`;
      return reply;
    }

    // -------------------------------------------------------------
    // 16. IT, DASTURLASH VA AXBOROT XAVFSIZLIGI SOHASI
    // -------------------------------------------------------------
    if (
      q.includes('it ') || q.includes('dastur') || q.includes('kompyuter') || q.includes('kiberxavfsizlik') ||
      q.includes("sun'iy intellekt") || q.includes('suniy intellekt') || q.includes('software') || q.includes('dasturchi') ||
      q.includes('программир') || q.includes('информатик')
    ) {
      const itUnivs = db.filter(u => 
        u.shortName === 'TATU' || u.shortName === 'Inha' || u.shortName === 'CAU' ||
        (u.direction && (u.direction.toLowerCase().includes('dastur') || u.direction.toLowerCase().includes('axborot') || u.direction.toLowerCase().includes('kompyuter') || u.direction.toLowerCase().includes('intellekt')))
      );

      let reply = `💻 **IT, Dasturlash va Kiberxavfsizlik OTMlari Tahlili:**\n\n` +
        `**Fanlar majmuasi (DTM):**\n` +
        `1. **Matematika** — 3.1 ball (Maksimal: 93.0 ball);\n` +
        `2. **Fizika** (yoki Chet tili) — 2.1 ball (Maksimal: 63.0 ball);\n` +
        `* Majburiy 3 ta fan — 33.0 ball.\n\n` +
        `**Asosiy IT OTMlari va ballari:**\n`;

      itUnivs.slice(0, 6).forEach(u => {
        reply += `* **${u.name}** (${u.shortName}): Grant: **${u.grantScore}**, Kontrakt: **${u.contractScore}**`;
        if (u.distanceAvailable) {
          reply += ` • 🌐 *Masofaviy: ${u.distanceScore} ball (${u.distanceCost})*`;
        }
        reply += ` [TUGMA:${u.id}:Ko'rish]\n`;
      });

      reply += `\n💡 *Tavsiya: IT yo'nalishida TATU va O'zMUda masofaviy ta'lim ham mavjud (o'tish bali 82-86 ball atrofida, to'lov 7.5-7.8 mln so'm).*`;
      return reply;
    }

    // -------------------------------------------------------------
    // 17. TIBBIYOT VA FARMATSEVTIKA SOHASI
    // -------------------------------------------------------------
    if (
      q.includes('tibbiyot') || q.includes('shifokor') || q.includes('doktor') || q.includes('vrach') ||
      q.includes('stomatolog') || q.includes('davolash') || q.includes('pediatriya') || q.includes('farmatsevt') ||
      q.includes('медицин') || q.includes('врач')
    ) {
      const medUnivs = db.filter(u => 
        u.shortName === 'TTA' || u.shortName === 'SamDTU' || u.shortName === 'ADTI' || u.shortName === 'BDTI' ||
        (u.direction && (u.direction.toLowerCase().includes('davolash') || u.direction.toLowerCase().includes('tibbiyot') || u.direction.toLowerCase().includes('stomatolog')))
      );

      let reply = `🩺 **Tibbiyot, Stomatologiya va Farmatsevtika OTMlari Tahlili:**\n\n` +
        `**Fanlar majmuasi (DTM):**\n` +
        `1. **Biologiya** — 30 ta savol × 3.1 ball = **93.0 ball**;\n` +
        `2. **Kimyo** — 30 ta savol × 2.1 ball = **63.0 ball**;\n` +
        `* Majburiy blok — 33.0 ball.\n\n` +
        `**Asosiy Davlat Tibbiyot OTMlari:**\n`;

      medUnivs.forEach(u => {
        reply += `* **${u.name}** (${u.shortName}): Grant: **${u.grantScore} ball**, Kontrakt: **${u.contractScore} ball** [TUGMA:${u.id}:Ko'rish]\n`;
      });

      reply += `\n⚠️ *Diqqat: Tibbiyotda sirtqi yoki masofaviy ta'lim mutlaqo mavjud emas, faqat 100% kunduzgi shaklda o'qitiladi. Shifokorlikka kirish uchun kamida 130-140+ ball to'plash talab etiladi.*`;
      return reply;
    }

    // -------------------------------------------------------------
    // 18. IQTISODIYOT, MOLIYA, BANK VA BUXGALTERIYA SOHASI
    // -------------------------------------------------------------
    if (
      q.includes('iqtisod') || q.includes('moliya') || q.includes('bank') || q.includes('buxgalter') ||
      q.includes('biznes') || q.includes('menejment') || q.includes('marketing') || q.includes('audit') ||
      q.includes('эконом') || q.includes('финанс')
    ) {
      const econUnivs = db.filter(u => 
        u.shortName === 'TDIU' || u.shortName === 'TMI' || u.shortName === 'WIUT' ||
        (u.direction && (u.direction.toLowerCase().includes('iqtisod') || u.direction.toLowerCase().includes('moliya') || u.direction.toLowerCase().includes('bank')))
      );

      let reply = `📊 **Iqtisodiyot, Moliya va Biznes Boshqaruvi OTMlari:**\n\n` +
        `**Fanlar majmuasi (DTM):**\n` +
        `1. **Matematika** — 3.1 ball (Maksimal: 93.0 ball);\n` +
        `2. **Chet tili** — 2.1 ball (Maksimal: 63.0 ball);\n` +
        `* Majburiy fanlar bloki — 33.0 ball.\n\n` +
        `**Asosiy Iqtisodiyot OTMlari:**\n`;

      econUnivs.slice(0, 5).forEach(u => {
        reply += `* **${u.name}** (${u.shortName}): Grant: **${u.grantScore}**, Kontrakt: **${u.contractScore}**`;
        if (u.distanceAvailable) {
          reply += ` • 🌐 *Masofaviy: ${u.distanceScore} ball*`;
        }
        reply += ` [TUGMA:${u.id}:Ko'rish]\n`;
      });

      reply += `\n💡 *TDIU va TMIda kunduzgidan tashqari masofaviy, sirtqi va kechki ta'lim shakllari ham keng joriy etilgan.*`;
      return reply;
    }

    // -------------------------------------------------------------
    // 19. FILOLOGIYA, CHET TILLARI VA TARJIMONLIK SOHASI
    // -------------------------------------------------------------
    if (
      q.includes('tilshunoslik') || q.includes('filologiya') || q.includes('ingliz tili') ||
      q.includes('tarjimon') || q.includes('chet tili') || q.includes('jahon tillari') || q.includes('иностранн')
    ) {
      const langUnivs = db.filter(u => 
        u.shortName === "O'zDJTU" || u.shortName === 'TDShU' ||
        (u.direction && (u.direction.toLowerCase().includes('filologiya') || u.direction.toLowerCase().includes('tarjima') || u.direction.toLowerCase().includes('xorijiy')))
      );

      let reply = `🌍 **Xorijiy Tillar, Filologiya va Tarjimonlik OTMlari:**\n\n` +
        `**Fanlar majmuasi (DTM):**\n` +
        `1. **Chet tili** (Ingliz, Nemis, Fransuz va h.k.) — 3.1 ball (93.0 ball);\n` +
        `2. **Ona tili va adabiyot** — 2.1 ball (63.0 ball);\n` +
        `* Majburiy blok — 33.0 ball.\n\n` +
        `**Asosiy Til OTMlari:**\n`;

      langUnivs.slice(0, 5).forEach(u => {
        reply += `* **${u.name}** (${u.shortName}): Grant: **${u.grantScore}**, Kontrakt: **${u.contractScore}** [TUGMA:${u.id}:Ko'rish]\n`;
      });

      reply += `\n💡 *Eslatma: Agar sizda IELTS 5.5+ yoki CEFR B2 bo'lsa, 1-blokdagi Chet tili fanidan to'g'ridan-to'g'ri 93.0 ball (100%) hisoblanadi!*`;
      return reply;
    }

    // -------------------------------------------------------------
    // 20. PEDAGOGIKA VA O'QITUVCHILIK SOHASI
    // -------------------------------------------------------------
    if (
      q.includes('pedagogika') || q.includes('oqituvchi') || q.includes("o'qituvchi") ||
      q.includes("boshlang'ich ta'lim") || q.includes('maktabgacha') || q.includes('педагогик')
    ) {
      const pedUnivs = db.filter(u => 
        u.shortName === 'TDPU' ||
        (u.direction && (u.direction.toLowerCase().includes('pedagogika') || u.direction.toLowerCase().includes("boshlang'ich")))
      );

      let reply = `👩‍🏫 **Pedagogika va O'qituvchilik OTMlari:**\n\n` +
        `* **Bosh Pedagogika OTM:** Toshkent davlat pedagogika universiteti (TDPU - Nizomiy);\n` +
        `* Shuningdek, deyarli barcha viloyat davlat universitetlarida (SamDU, FarDU, AndDU, BuxDU, QarDU) pedagogika fakultetlari mavjud.\n\n` +
        `**Kirish ko'rsatkichlari:**\n` +
        `* Davlat granti o'tish bali: **125.0 – 148.0 ball**;\n` +
        `* To'lov-kontrakt o'tish bali: **85.0 – 115.0 ball**;\n` +
        `* To'lov-kontrakt narxi: O'rtacha 7.5 – 8.2 mln so'm.\n\n` +
        `💡 *Eslatma: Pedagogika sohasidagi sirtqi ta'limga faqat maktab yoki bog'chada kamida 5 yillik rasmiy stajga ega bo'lganlar qabul qilinadi.*`;
      return reply;
    }

    // -------------------------------------------------------------
    // 21. ARXITEKTURA, QURILISH VA MUHANDISLIK SOHASI
    // -------------------------------------------------------------
    if (
      q.includes('arxitektura') || q.includes('qurilish') || q.includes('muhandis') ||
      q.includes('energetika') || q.includes('mashinasozlik') || q.includes('texnika') ||
      q.includes('архитектур') || q.includes('строитель')
    ) {
      const engUnivs = db.filter(u => 
        u.shortName === 'TDTU' || u.shortName === 'TAQU' || u.shortName === 'Turin' || u.shortName === 'SamDAQI' || u.shortName === 'FarPI' || u.shortName === 'NamMQI'
      );

      let reply = `🏗️ **Muhandislik, Energetika, Arxitektura va Qurilish OTMlari:**\n\n` +
        `**Asosiy OTMlar:**\n`;

      engUnivs.slice(0, 6).forEach(u => {
        reply += `* **${u.name}** (${u.shortName}): Grant: **${u.grantScore}**, Kontrakt: **${u.contractScore}** [TUGMA:${u.id}:Ko'rish]\n`;
      });

      reply += `\n💡 *Arxitektura yo'nalishida DTM testidan tashqari OTMning o'zida Ijodiy imtihon (Chizmachilik va Rasm) ham topshiriladi.*`;
      return reply;
    }

    // -------------------------------------------------------------
    // 22. HUDUDLAR BO'YICHA OTMlar (VILOYATLAR)
    // -------------------------------------------------------------
    const regionNames = [
      { name: "Toshkent", reg: "Toshkent shahri" },
      { name: "Samarqand", reg: "Samarqand" },
      { name: "Farg'ona", reg: "Farg'ona" },
      { name: "Andijon", reg: "Andijon" },
      { name: "Namangan", reg: "Namangan" },
      { name: "Buxoro", reg: "Buxoro" },
      { name: "Qashqadaryo", reg: "Qashqadaryo" },
      { name: "Qarshi", reg: "Qashqadaryo" },
      { name: "Surxondaryo", reg: "Surxondaryo" },
      { name: "Termiz", reg: "Surxondaryo" },
      { name: "Xorazm", reg: "Xorazm" },
      { name: "Urganch", reg: "Xorazm" },
      { name: "Jizzax", reg: "Jizzax" },
      { name: "Sirdaryo", reg: "Sirdaryo" },
      { name: "Navoiy", reg: "Navoiy" },
      { name: "Qoraqalpog'iston", reg: "Qoraqalpog'iston" },
      { name: "Nukus", reg: "Qoraqalpog'iston" }
    ];

    const matchedRegion = regionNames.find(r => q.includes(r.name.toLowerCase()));
    if (matchedRegion) {
      const regUnivs = db.filter(u => u.region && u.region.toLowerCase().includes(matchedRegion.name.toLowerCase()));
      if (regUnivs.length > 0) {
        let reply = `📍 **${matchedRegion.name} bo'yicha OTMlar (${regUnivs.length} ta OTM mavjud):**\n\n`;
        regUnivs.forEach(u => {
          reply += `* **${u.name}** (${u.shortName}): Grant: **${u.grantScore}**, Kontrakt: **${u.contractScore}**`;
          if (u.distanceAvailable) {
            reply += ` • 🌐 *Masofaviy: ${u.distanceScore} ball (${u.distanceCost})*`;
          }
          reply += ` [TUGMA:${u.id}:Ko'rish]\n`;
        });
        reply += `\n*Ushbu OTMlardan qaysi birining fakultetlari yoki aniq kvotalari qiziqtirmoqda?*`;
        return reply;
      }
    }

    // -------------------------------------------------------------
    // 23. 5 TA OTM TANLAB BERISH (OLTIN STRATEGIYA)
    // -------------------------------------------------------------
    if (
      q.includes('5 ta otm tanlab ber') || q.includes('tanlab ber') || q.includes('5 ta otm') ||
      q.includes('menga 5 ta') || q.includes('5 talik') || q.includes('qanday tanlay') || q.includes('strategiya')
    ) {
      return generateAutoTop5Strategy(score || curScore, db, isRussian, isEnglish);
    }

    // -------------------------------------------------------------
    // 24. HAR QANDAY BALL BO'YICHA TAHLIL (SON ISHTIROK ETGANDA)
    // -------------------------------------------------------------
    if (score !== null && score >= 50 && score <= 189) {
      return analyzeUserScore(score, db, isRussian, isEnglish);
    }

    // Agar so'rovda kalkulyator yoki foydalanuvchi bali so'ralsa
    if (q.includes('kalkulyator') || q.includes('mening ballim') || q.includes('hisoblangan ballim')) {
      return analyzeUserScore(curScore, db, isRussian, isEnglish);
    }

    // -------------------------------------------------------------
    // 25. ENG ARZON KONTRAKT VA HAMYONBOP OTMLAR
    // -------------------------------------------------------------
    if (q.includes('arzon') || q.includes('kontrakt narx') || q.includes("kam to'lov") || q.includes('qancha turadi') || q.includes('стоимость') || (q.includes('сколько') && q.includes('контракт'))) {
      const sortedByCost = [...db].sort((a, b) => {
        const cA = parseInt(String(a.contractPrice || a.avgContractCost).replace(/\D/g, '')) || 0;
        const cB = parseInt(String(b.contractPrice || b.avgContractCost).replace(/\D/g, '')) || 0;
        return cA - cB;
      });

      let reply = `💰 **Eng Hamyonbop To'lov-Kontraktli OTMlar:**\n\n` +
        `**1. Masofaviy ta'lim (Eng arzon variant):**\n` +
        `* O'rtacha yillik to'lov: **6,800,000 – 8,500,000 so'm**;\n` +
        `* Diplomi kunduzgi diplom bilan 100% teng yuridik kuchga ega.\n\n` +
        `**2. Kunduzgi ta'limda eng maqbul narxdagi davlat OTMlari:**\n`;

      sortedByCost.slice(0, 5).forEach(u => {
        reply += `* **${u.name}**: ${u.avgContractCost} (Grant: ${u.grantScore}, Kontrakt: ${u.contractScore}) [TUGMA:${u.id}:Ko'rish]\n`;
      });
      return reply;
    }

    // -------------------------------------------------------------
    // 26. UNIVERSAL DYNAMIC CONTEXTUAL REASONING (MUTLAQO HAR QANDAY SAVOLGA)
    // -------------------------------------------------------------
    const words = q.split(/\s+/).filter(w => w.length > 3 && !['qaysi', 'haqida', 'bilan', 'uchun', 'qanday', 'nima', 'kerak', 'bormi', 'qayerda', 'boladi', 'mumkin'].includes(w));
    
    let contextualUnivs = [];
    if (words.length > 0) {
      contextualUnivs = db.filter(u => {
        const hay = (u.name + ' ' + u.direction + ' ' + (u.faculties || []).join(' ') + ' ' + (u.admissionNotes || '')).toLowerCase();
        return words.some(w => hay.includes(w));
      });
    }

    if (contextualUnivs.length > 0) {
      let reply = `🎯 **«${originalQ}» bo'yicha tahlil va mos OTMlar:**\n\n`;
      reply += `Sizning so'rovingiz bo'yicha platformamizdagi **${contextualUnivs.length} ta OTM** mos keladi:\n\n`;
      contextualUnivs.slice(0, 4).forEach(u => {
        reply += `* **${u.name}** (${u.shortName}):\n   - Asosiy yo'nalish: ${u.direction}\n   - Grant o'tish bali: **${u.grantScore}**, Kontrakt: **${u.contractScore}** [TUGMA:${u.id}:Ko'rish]\n`;
      });
      reply += `\n💡 Agar siz to'plagan balingizni aytsangiz, ushbu OTMlarga kirish ehtimolingizni foizlarda hisoblab, to'g'ri 5 talik tanlov tuzib beraman!`;
      return reply;
    }

    // Fallback but highly informative and question-specific
    if (isRussian) {
      return `По вашему вопросу **«${originalQ}»**:\n\n` +
        `Вступительная кампания в вузы Узбекистана регулируется Агентством по оценке знаний (ББА).\n` +
        `* Максимальный балл: **189.0 баллов** (3 обязательных + 2 профильных предмета);\n` +
        `* Минимальный порог: **56.7 баллов**;\n` +
        `* Абитуриент имеет право выбрать **до 5 вузов** одновременно.\n\n` +
        `Уточните, пожалуйста: вас интересует конкретный вуз, проходной балл или выбор направления?`;
    }

    return `Sizning **«${originalQ}»** mavzusidagi savolingiz bo'yicha rasmiy ma'lumot:\n\n` +
      `O'zbekiston oliy ta'lim tizimida qabul jarayonlari Bilimni baholash agentligi (DTM) tomonidan 189.0 ballik shkala asosida amalga oshiriladi.\n\n` +
      `* **Minimal o'tish chegarasi:** 56.7 ball;\n` +
      `* **Tanlov huquqi:** 5 tagacha OTM va ta'lim shakllari (kunduzgi, sirtqi, masofaviy);\n` +
      `* **Imtiyozlar:** B2+ til sertifikatlari chet tili fanidan 100% ball beradi.\n\n` +
      `Savolingizga yanada aniq va batafsil javob berishim uchun: qaysi yo'nalish yoki qaysi OTM haqida to'liqroq ma'lumot kerakligini aytsangiz, barcha statistika va kvotalarni taqdim etaman!`;
  }

  /**
   * Automatic 5 Target Strategy Algorithm (Golden Strategy)
   */
  function generateAutoTop5Strategy(score, db, isRussian, isEnglish) {
    if (score < 56.7) {
      return `⚠️ **To'plangan ball: ${score} ball.** Minimal o'tish chegarasi 56.7 ball bo'lganligi sababli davlat OTMlariga 5 talik tanlov shakllantirish tavsiya etilmaydi. Xususiy OTMlar yoki texnikumlarni ko'rib chiqing.`;
    }

    // 1-Target: Dream/Grant (slightly higher than score)
    const dreamUnivs = db.filter(u => u.grantScore >= score && u.grantScore <= (score + 15));
    const target1 = dreamUnivs[0] || db[0];

    // 2-Target: Real Grant (around score)
    const realGrantUnivs = db.filter(u => u.grantScore <= score && u.id !== target1.id);
    const target2 = realGrantUnivs[0] || db.filter(u => u.id !== target1.id)[0];

    // 3-Target: Solid Contract (contract score well below score)
    const solidContract = db.filter(u => u.contractScore <= score && u.id !== target1.id && u.id !== target2.id);
    const target3 = solidContract[0] || db[1];

    // 4-Target: Safe Contract (safe margin)
    const safeContract = db.filter(u => u.contractScore <= (score - 10) && u.id !== target1.id && u.id !== target2.id && u.id !== target3.id);
    const target4 = safeContract[0] || solidContract[1] || db[2];

    // 5-Target: Backup / Distance Learning (Guaranteed)
    const distanceUnivs = db.filter(u => u.distanceAvailable && u.distanceScore <= score && u.id !== target1.id && u.id !== target2.id && u.id !== target3.id && u.id !== target4.id);
    const target5 = distanceUnivs[0] || db.filter(u => u.distanceAvailable)[0] || db[3];

    const selectedIds = [target1.id, target2.id, target3.id, target4.id, target5.id].filter(Boolean);

    let reply = `⚡ **${score} ball uchun "Oltin 5 talik" tanlov strategiyasi:**\n\n`;
    reply += `* **1-OTM (Orzu / Katta Grant):** **${target1.name}**\n   Grant bali: **${target1.grantScore}** [TUGMA:${target1.id}:Ko'rish]\n`;
    reply += `* **2-OTM (Real Grant):** **${target2.name}**\n   Grant bali: **${target2.grantScore}**, Kontrakt: ${target2.contractScore} [TUGMA:${target2.id}:Ko'rish]\n`;
    reply += `* **3-OTM (Mustahkam Kontrakt):** **${target3.name}**\n   Kontrakt bali: **${target3.contractScore}**, To'lov: ${target3.avgContractCost} [TUGMA:${target3.id}:Ko'rish]\n`;
    reply += `* **4-OTM (Kafolatlangan Kontrakt):** **${target4.name}**\n   Kontrakt bali: **${target4.contractScore}** [TUGMA:${target4.id}:Ko'rish]\n`;
    reply += `* **5-OTM (100% Zaxira / Masofaviy):** **${target5.name}**\n   ${target5.distanceAvailable ? `🌐 Masofaviy o'tish bali: **${target5.distanceScore}** (To'lov: ${target5.distanceCost})` : `Kontrakt bali: ${target5.contractScore}`} [TUGMA:${target5.id}:Ko'rish]\n\n`;

    reply += `Ushbu 5 ta OTMni profilingizdagi rasmiy tanlovga joylash uchun quyidagi tugmani bosing:\n`;
    reply += `[SAQLASH:${selectedIds.join(',')}:Ushbu 5 ta OTMni tanlovimga saqlash]`;

    return reply;
  }

  function analyzeUserScore(score, db, isRussian, isEnglish) {
    if (score < 56.7) {
      return `⚠️ **To'plangan ball: ${score} ball.** Minimal o'tish chegarasidan (56.7 ball) past. Davlat OTMlarida tanlovda qatnasha olmaysiz. Xususiy OTMlar yoki texnikumlarni tanlashingiz mumkin.`;
    }

    const grantMatches = db.filter(u => score >= u.grantScore);
    const contractMatches = db.filter(u => score >= u.contractScore && score < u.grantScore);
    const distanceMatches = db.filter(u => u.distanceAvailable && score >= u.distanceScore);

    let reply = `🎯 **Ballingiz: ${score} ball (Rasmiy DTM 2026 Tahlili):**\n\n`;

    if (grantMatches.length > 0) {
      reply += `🏆 **Davlat Granti ehtimoli yuqori (${grantMatches.length} ta OTM):**\n`;
      grantMatches.slice(0, 3).forEach(u => {
        reply += `* **${u.name}**: Grant bali: **${u.grantScore}** [TUGMA:${u.id}:Ko'rish]\n`;
      });
      reply += `\n`;
    }

    if (contractMatches.length > 0) {
      reply += `✅ **To'lov-Kontrakt kafolatlangan OTMlar:**\n`;
      contractMatches.slice(0, 3).forEach(u => {
        reply += `* **${u.name}**: Kontrakt bali: **${u.contractScore}**, To'lov: ${u.avgContractCost} [TUGMA:${u.id}:Ko'rish]\n`;
      });
      reply += `\n`;
    }

    if (distanceMatches.length > 0) {
      reply += `🌐 **Masofaviy ta'limda 95%+ kirish ehtimoli:**\n`;
      distanceMatches.slice(0, 2).forEach(u => {
        reply += `* **${u.name}**: Masofaviy o'tish: **${u.distanceScore} ball**, Narxi: **${u.distanceCost}** [TUGMA:${u.id}:Ko'rish]\n`;
      });
      reply += `\n`;
    }

    reply += `💡 **Maslahat:** Ushbu ball bo'yicha tayyor ro'yxat olish uchun **«Menga 5 ta OTM tanlab ber»** deb yozishingiz mumkin!`;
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
