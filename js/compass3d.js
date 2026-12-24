/**
 * StudentCompass — 3D Holographic Compass & Interactive Uzbekistan Map Engine
 * Connects real 2026 university admission thresholds (js/universities.js) to an
 * interactive 3D Uzbekistan topographic map, rotating golden-cyan astrolabe compass,
 * live 189-point score dial, Grant probability HUD, and 5-axis subject radar.
 */
(function () {
  const MAP_NODES = [
    { id: 'qdu', label: 'QDU', city: 'Nukus', x: 108, y: 122, angle: -56, radar: [72, 68, 76, 88, 82] },
    { id: 'urdu', label: 'UrDU', city: 'Urganch', x: 158, y: 174, angle: -44, radar: [78, 74, 72, 85, 79] },
    { id: 'buxdu', label: 'BuxDU', city: 'Buxoro', x: 244, y: 244, angle: -24, radar: [81, 77, 79, 86, 84] },
    { id: 'qardu', label: 'QarDU', city: 'Qarshi', x: 304, y: 294, angle: -8, radar: [76, 72, 74, 84, 88] },
    { id: 'samdu', label: 'SamDU', city: 'Samarqand', x: 332, y: 234, angle: 12, radar: [84, 80, 82, 87, 85] },
    { id: 'terdu', label: 'TerDU', city: 'Termiz', x: 344, y: 338, angle: 26, radar: [74, 70, 72, 83, 86] },
    { id: 'ozmu', label: "O'zMU", city: 'Toshkent', x: 406, y: 162, angle: 44, radar: [92, 88, 86, 84, 79] },
    { id: 'tatu', label: 'TATU', city: 'Toshkent', x: 430, y: 148, angle: 54, radar: [95, 92, 88, 76, 70] },
    { id: 'inha', label: 'Inha', city: 'Toshkent', x: 448, y: 168, angle: 66, radar: [94, 89, 96, 74, 68] },
    { id: 'tdyu', label: 'TDYU', city: 'Toshkent', x: 422, y: 184, angle: 76, radar: [74, 65, 90, 92, 96] },
    { id: 'fardu', label: 'FarDU', city: "Farg'ona", x: 486, y: 196, angle: 92, radar: [82, 78, 80, 88, 84] },
    { id: 'adu', label: 'AndDU', city: 'Andijon', x: 514, y: 174, angle: 105, radar: [80, 76, 78, 86, 83] }
  ];

  let activeScore = 164.8;
  let activeNodeId = 'ozmu';

  function getUnivRecord(nodeId) {
    const db = (typeof UNIVERSITIES_DATABASE !== 'undefined' && Array.isArray(UNIVERSITIES_DATABASE))
      ? UNIVERSITIES_DATABASE
      : [];
    return db.find(u => u.id === nodeId) || null;
  }

  function calcChance(score, grantScore, contractScore) {
    const g = Number(grantScore || 155);
    const c = Number(contractScore || 115);
    if (score >= g + 8) return { pct: 96, tier: 'grant', label: 'Davlat granti kafolatli', color: '#10B981', pillClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40' };
    if (score >= g) return { pct: Math.min(94, Math.round(80 + ((score - g) / 8) * 14)), tier: 'grant', label: 'Davlat granti imkoniyati yuqori', color: '#10B981', pillClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40' };
    if (score >= c) {
      const ratio = (score - c) / Math.max(1, g - c);
      const pct = Math.round(58 + ratio * 24);
      return { pct, tier: 'contract', label: 'Kontraktga kirish ehtimoli yuqori', color: '#38BDF8', pillClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40' };
    }
    const diff = c - score;
    const pct = Math.max(12, Math.round(45 - diff * 1.4));
    return { pct, tier: 'super', label: 'Super-kontrakt yoki zaxira OTM', color: '#F59E0B', pillClass: 'bg-amber-500/20 text-amber-300 border-amber-400/40' };
  }

  function computeRadarPoints(baseWeights, score) {
    const cx = 68;
    const cy = 62;
    const maxR = 44;
    const scoreFactor = 0.45 + 0.55 * Math.min(1, Math.max(0.15, score / 189));
    return baseWeights.map((w, i) => {
      const angleRad = (-90 + i * 72) * (Math.PI / 180);
      const r = maxR * (w / 100) * scoreFactor;
      return `${(cx + r * Math.cos(angleRad)).toFixed(1)},${(cy + r * Math.sin(angleRad)).toFixed(1)}`;
    }).join(' ');
  }

  function updateStageVisuals() {
    const node = MAP_NODES.find(n => n.id === activeNodeId) || MAP_NODES[6];
    const univ = getUnivRecord(node.id);
    const grantScore = univ ? (univ.grantScore ?? univ.minGrant ?? 154.2) : 154.2;
    const contractScore = univ ? (univ.contractScore ?? univ.minContract ?? 112.5) : 112.5;
    const fullName = univ ? univ.name : node.label;
    const cost = univ ? (univ.avgContractCost || "14,200,000 so'm") : "14,200,000 so'm";
    const chance = calcChance(activeScore, grantScore, contractScore);

    // 1. Score HUD
    const scoreValEl = document.getElementById('hudScoreValue');
    if (scoreValEl) scoreValEl.textContent = activeScore.toFixed(1);

    const scoreArcEl = document.getElementById('hudScoreArc');
    if (scoreArcEl) {
      const circumference = 113.1; // 2 * pi * 18
      const progress = Math.min(1, Math.max(0, activeScore / 189));
      scoreArcEl.style.strokeDashoffset = String((circumference * (1 - progress)).toFixed(2));
      scoreArcEl.style.stroke = chance.color;
    }

    const sliderEl = document.getElementById('compassScoreSlider');
    if (sliderEl && Number(sliderEl.value) !== activeScore) {
      sliderEl.value = String(activeScore);
    }

    const progLinkEl = document.getElementById('compassStartBtn');
    if (progLinkEl) {
      progLinkEl.href = `prognosis.html?score=${activeScore.toFixed(1)}`;
    }

    // 2. Grant Probability HUD
    const pctEl = document.getElementById('hudGrantPct');
    if (pctEl) {
      pctEl.textContent = `${chance.pct}%`;
      pctEl.style.color = chance.color;
    }

    const statusEl = document.getElementById('hudChanceLabel');
    if (statusEl) statusEl.textContent = chance.label;

    const univTitleEl = document.getElementById('hudSelectedUnivName');
    if (univTitleEl) univTitleEl.textContent = `${node.label} • ${node.city}`;

    const univFullEl = document.getElementById('hudSelectedUnivFull');
    if (univFullEl) univFullEl.textContent = fullName;

    const scoresMetaEl = document.getElementById('hudScoresMeta');
    if (scoresMetaEl) scoresMetaEl.textContent = `Grant: ${grantScore} • Kontrakt: ${contractScore} • ${cost}`;

    const barSegs = document.querySelectorAll('#hudSegBar > span');
    const filledSegs = Math.max(1, Math.round((chance.pct / 100) * barSegs.length));
    barSegs.forEach((seg, idx) => {
      if (idx < filledSegs) {
        seg.style.background = chance.color;
        seg.style.opacity = '1';
        seg.style.boxShadow = `0 0 8px ${chance.color}`;
      } else {
        seg.style.background = 'rgba(255,255,255,0.1)';
        seg.style.opacity = '0.45';
        seg.style.boxShadow = 'none';
      }
    });

    // 3. Rotate 3D Holographic Compass Needle toward selected pin + score
    const needleEl = document.getElementById('compassNeedleGroup');
    if (needleEl) {
      const scoreShift = ((activeScore - 140) / 50) * 14;
      needleEl.style.transform = `rotate(${(node.angle + scoreShift).toFixed(1)}deg)`;
    }

    // 4. Radar Polygon
    const radarPoly = document.getElementById('hudRadarPolygon');
    if (radarPoly) {
      radarPoly.setAttribute('points', computeRadarPoints(node.radar, activeScore));
    }

    // 5. Update Map Pins & Trajectory Arcs
    MAP_NODES.forEach(n => {
      const u = getUnivRecord(n.id);
      const g = u ? (u.grantScore ?? u.minGrant ?? 155) : 155;
      const c = u ? (u.contractScore ?? u.minContract ?? 115) : 115;
      const pinColor = activeScore >= g ? '#10B981' : activeScore >= c ? '#38BDF8' : '#F59E0B';
      const isSelected = n.id === activeNodeId;

      const pinGroup = document.querySelector(`[data-map-node="${n.id}"]`);
      if (pinGroup) {
        const dot = pinGroup.querySelector('.map-pin-dot');
        const halo = pinGroup.querySelector('.map-pin-halo');
        const badge = pinGroup.querySelector('.map-pin-badge');
        if (dot) dot.setAttribute('fill', isSelected ? '#FFE29A' : pinColor);
        if (halo) {
          halo.setAttribute('stroke', isSelected ? '#FFE29A' : pinColor);
          halo.setAttribute('r', isSelected ? '13' : '8');
          halo.style.opacity = isSelected ? '0.95' : '0.4';
        }
        if (badge) {
          badge.style.opacity = isSelected ? '1' : '0.78';
        }
      }

      const pillBtn = document.querySelector(`[data-compass-pill="${n.id}"]`);
      if (pillBtn) {
        if (isSelected) {
          pillBtn.className = 'px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold bg-amber-400/20 text-amber-200 border border-amber-300/60 shadow-lg shadow-amber-500/20 cursor-pointer transition-all';
        } else {
          pillBtn.className = 'px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-white/[0.04] hover:bg-cyan-400/15 text-gray-300 hover:text-cyan-200 border border-white/10 hover:border-cyan-400/40 cursor-pointer transition-all';
        }
      }
    });
  }

  function initCompass3DStage() {
    const stage = document.getElementById('compass3dStage');
    if (!stage) return;

    const savedScore = Number(localStorage.getItem('sc_user_score') || 0);
    if (savedScore >= 30 && savedScore <= 189) {
      activeScore = savedScore;
    }

    // Bind Map Pins
    document.querySelectorAll('[data-map-node]').forEach(el => {
      el.addEventListener('click', () => {
        activeNodeId = el.getAttribute('data-map-node');
        updateStageVisuals();
      });
      el.addEventListener('mouseenter', () => {
        activeNodeId = el.getAttribute('data-map-node');
        updateStageVisuals();
      });
    });

    // Bind Quick OTM Pills
    document.querySelectorAll('[data-compass-pill]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeNodeId = btn.getAttribute('data-compass-pill');
        updateStageVisuals();
      });
    });

    // Bind Score Slider inside Left HUD
    const slider = document.getElementById('compassScoreSlider');
    if (slider) {
      slider.value = String(activeScore);
      slider.addEventListener('input', (e) => {
        activeScore = Number(e.target.value) || 145.5;
        localStorage.setItem('sc_user_score', String(activeScore));
        updateStageVisuals();
      });
    }

    // 3D Tilt & Subtle Magnetic Needle Follow on Desktop Pointer
    const plane = document.getElementById('compass3dPlane');
    const canTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (plane && canTilt) {
      stage.addEventListener('mousemove', (e) => {
        const rect = stage.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        plane.style.transform = `perspective(1200px) rotateX(${(-ny * 5.5).toFixed(2)}deg) rotateY(${(nx * 6.5).toFixed(2)}deg)`;
      });
      stage.addEventListener('mouseleave', () => {
        plane.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
      });
    }

    updateStageVisuals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCompass3DStage);
  } else {
    initCompass3DStage();
  }
})();
