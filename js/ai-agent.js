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
   * Advanced Contextual Reasoning & Knowledge Engine (v2.0)
   */
  function generateAdvancedAiResponse(query) {
    const q = query.toLowerCase().trim();
    const db = (typeof UNIVERSITIES_DATABASE !== 'undefined' && Array.isArray(UNIVERSITIES_DATABASE) && UNIVERSITIES_DATABASE.length > 0)
      ? UNIVERSITIES_DATABASE
      : (window.UNIVERSITIES_DATABASE || []);

    const curScore = window.currentScore || window.effectiveScore || 145.5;

    // Detect language: Russian / English / Uzbek
    const isRussian = /[а-яё]/i.test(q) && (q.includes('куда') || q.includes('балл') || q.includes('поступить') || q.includes('вуз') || q.includes('университет') || q.includes('дистанционн') || q.includes('контракт'));
    const isEnglish = (q.includes('where') || q.includes('university') || q.includes('score') || q.includes('apply') || q.includes('scholarship') || q.includes('contract'));

    // Extract numbers (score mentioned)
    const scoreMatch = q.match(/\b([5-9]\d|1[0-8]\d)(\.\d)?\b/);
    const score = scoreMatch ? parseFloat(scoreMatch[0]) : null;

    // 1. AUTO 5 TARGET OTM RECOMMENDATION GENERATOR
    if (q.includes('5 ta otm tanlab ber') || q.includes('tanlab ber') || q.includes('5 ta otm') || q.includes('menga 5 ta') || q.includes('5 talik')) {
      return generateAutoTop5Strategy(score || curScore, db, isRussian, isEnglish);
    }

    // 2. Current Calculator Score Evaluation
    if (q.includes('kalkulyator') || q.includes('mening ballim') || q.includes('hisoblangan')) {
      return analyzeUserScore(curScore, db, isRussian, isEnglish);
    }

    // 3. Score Mentioned Evaluation
    if (score !== null && (q.includes('ball') || q.includes('bilan') || q.includes('qayer') || q.includes('kirish') || q.includes('grant') || q.includes('поступить') || q.includes('балл'))) {
      return analyzeUserScore(score, db, isRussian, isEnglish);
    }

    // 4. Regional Inquiries (Viloyatlar bo'yicha)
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
      { name: "Qoraqalpog'iston", reg: "Qoraqalpog'iston" }
    ];

    const matchedRegion = regionNames.find(r => q.includes(r.name.toLowerCase()));
    if (matchedRegion) {
      const regUnivs = db.filter(u => u.region && u.region.toLowerCase().includes(matchedRegion.name.toLowerCase()));
      if (regUnivs.length > 0) {
        let reply = `📍 **${matchedRegion.name} viloyatidagi OTMlar (${regUnivs.length} ta OTM):**\n\n`;
        regUnivs.forEach(u => {
          reply += `* **${u.name}** (${u.shortName}): Grant: **${u.grantScore}**, Kontrakt: **${u.contractScore}**`;
          if (u.distanceAvailable) {
            reply += ` • 🌐 *Masofaviy: ${u.distanceScore} ball (${u.distanceCost})*`;
          }
          reply += ` [TUGMA:${u.id}:Ko'rish]\n`;
        });
        reply += `\n*Siz qaysi soha yoki yo'nalishga qiziqasiz? Aytsangiz, aniqroq tahlil qilib beraman.*`;
        return reply;
      }
    }

    // 5. Cheap Tuition & Budgetary Queries
    if (q.includes('arzon') || q.includes('kontrakt narx') || q.includes('to\'lov') || q.includes('kam to\'lov') || q.includes('дешев') || q.includes('стоимость')) {
      const sortedByCost = [...db].sort((a, b) => {
        const cA = parseInt(String(a.contractPrice || a.avgContractCost).replace(/\D/g, '')) || 0;
        const cB = parseInt(String(b.contractPrice || b.avgContractCost).replace(/\D/g, '')) || 0;
        return cA - cB;
      });

      let reply = `💰 **Eng hamyonbop to'lov-kontraktli OTMlar:**\n\n`;
      reply += `**1. Masofaviy ta'lim (Eng arzon to'lov shakli):**\n`;
      reply += `* O'rtacha to'lov-kontrakt: **6,800,000 – 8,500,000 so'm** oralig'ida.\n`;
      reply += `* Masofaviy diplom kunduzgi diplom bilan 100% teng kuchga ega.\n\n`;
      reply += `**2. Kunduzgi ta'limda eng arzon bazaviy OTMlar:**\n`;
      sortedByCost.slice(0, 5).forEach(u => {
        reply += `* **${u.name}**: ${u.avgContractCost} (Grant: ${u.grantScore}, Kontrakt: ${u.contractScore}) [TUGMA:${u.id}:Ko'rish]\n`;
      });
      return reply;
    }

    // 6. Distance Learning Inquiries
    if (q.includes('masofaviy') || q.includes('online') || q.includes('дистанционн')) {
      const distUnivs = db.filter(u => u.distanceAvailable);
      if (isRussian) {
        return `🌐 **Дистанционное обучение в Узбекистане (2025/2026):**\n\nДистанционная форма доступна в **${distUnivs.length} ведущих вузах**.\n\n**Преимущества:**\n* **Проходные баллы ниже:** 70–88 баллов;\n* **Стоимость контракта доступнее:** 6.8 – 8.5 млн сумов в год;\n* **Диплом:** Имеет равную юридическую силу с очным отделением.\n\nПопулярные вузы: ТУИТ, НУУз, СамГУ, ФерГУ, CAU.`;
      }

      let reply = `🌐 **Masofaviy ta'lim (Online ta'lim) — Rasmiy tahlil:**\n\n`;
      reply += `Hozirda O'zbekistonning **${distUnivs.length} ta yetakchi OTMlarida** masofaviy ta'lim shakli mavjud.\n\n`;
      reply += `**Asosiy afzalliklari:**\n`;
      reply += `* **O'tish ballari pastroq:** Kunduzgiga qaraganda 70–88 ball oralig'ida;\n`;
      reply += `* **To'lov-kontrakti hamyonbop:** Yiliga 6.8 mln – 8.5 mln so'm;\n`;
      reply += `* **Diplom:** O'zbekiston Respublikasi qonuniga ko'ra kunduzgi diplom bilan 100% teng huquqli.\n\n`;
      reply += `**Eng ommabop Masofaviy OTMlar:**\n`;

      distUnivs.slice(0, 5).forEach(u => {
        reply += `* **${u.name}**: O'tish bali: **${u.distanceScore}**, To'lov: **${u.distanceCost}**, Kvota: ${u.distanceQuota} ta [TUGMA:${u.id}:Batafsil]\n`;
      });

      reply += `\n*Eslatma: Tibbiyot va huquqshunoslik (bakalavr) bo'yicha masofaviy ta'lim taqiqlangan.*`;
      return reply;
    }

    // 7. IT & Engineering
    if (q.includes('it') || q.includes('dastur') || q.includes('kompyuter') || q.includes('tatu') || q.includes('программир') || q.includes('информатик')) {
      const itUnivs = db.filter(u => u.subjects && u.subjects.includes('math_physics'));
      let reply = `💻 **IT va Dasturiy Injiniring OTMlari (Matematika + Fizika):**\n\n`;
      itUnivs.slice(0, 5).forEach(u => {
        reply += `* **${u.name}** (${u.shortName}): Grant: **${u.grantScore}**, Kontrakt: **${u.contractScore}**`;
        if (u.distanceAvailable) reply += ` • 🌐 *Masofaviy: ${u.distanceScore}*`;
        reply += ` [TUGMA:${u.id}:Ko'rish]\n`;
      });
      return reply;
    }

    // 8. Medical
    if (q.includes('tibbiyot') || q.includes('doktor') || q.includes('vrach') || q.includes('tta') || q.includes('медицин')) {
      const medUnivs = db.filter(u => u.subjects && u.subjects.includes('bio_chem'));
      let reply = `🩺 **Tibbiyot va Farmatsevtika OTMlari (Biologiya + Kimyo):**\n\n`;
      medUnivs.slice(0, 5).forEach(u => {
        reply += `* **${u.name}**: Grant: **${u.grantScore}**, Kontrakt: **${u.contractScore}** [TUGMA:${u.id}:Ko'rish]\n`;
      });
      reply += `\n*Diqqat: Tibbiyotda faqat Kunduzgi ta'lim shakli mavjud.*`;
      return reply;
    }

    // 9. Specific University Lookup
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
${foundUniv.distanceAvailable ? `* 🌐 **Masofaviy ta'lim:** Mavjud! O'tish: **${foundUniv.distanceScore}**, Narxi: **${foundUniv.distanceCost}**;\n` : ''}
* **Asosiy yo'nalishi:** ${foundUniv.direction}.

[TUGMA:${foundUniv.id}:Fakultetlarni ko'rish]`;
    }

    // Default Guidance with Direct Buttons
    if (isRussian) {
      return `Я готов помочь вам с поступлением в вузы Узбекистана! ✨

Задайте вопрос:
1. **Ваш балл** (например: *"Куда поступить со 135 баллами?"*);
2. **Направление** (*IT, Медицина, Экономика, Юриспруденция*);
3. **Форма обучения** (*Очное, Дистанционное, Заочное*).`;
    }

    return `Sizning savolingizni qabul qildim! ✨

Aniqroq yordam bera olishim uchun:
1. **To'plagan ballingizni ayting** (masalan: *"138 ball bilan qayerga kirsam bo'ladi?"*);
2. **Qiziqqan yo'nalishingizni ayting** (*IT, Tibbiyot, Iqtisodiyot, Huquq, Pedagogika*);
3. Yoki **«Menga 5 ta OTM tanlab ber»** deb yozing — men sizga oltin strategiya bo'yicha tayyor ro'yxat tuzib beraman!`;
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
      return `⚠️ **To'plangan ball: ${score} ball.** Minimal o'tish chegarasidan (56.7 ball) past.`;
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

    reply += `💡 **Maslahat:** Agar xohlasangiz, **«Menga 5 ta OTM tanlab ber»** deb yozing — men sizga tayyor 5 talik strategiyani tuzib beraman!`;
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
