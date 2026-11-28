/**
 * LOGIKA & CONTROLLER MASTERCLASS: PENGUASAAN HURUF KANA (METODE IQRA' KANA)
 * Silabus Fonetik Berjenjang Tahap 00 - YOMIKATA Japanese Learning System
 * Dilengkapi 8 Model Kuis Dinamis & Sistem Ujian Bertingkat (Dojo Multi-Stage)
 */

const KanaApp = {
  currentStageId: 1,
  currentPageId: 1,
  progress: {
    unlocked: ["1-1"],
    lastStage: 1,
    lastPage: 1
  },

  // Audio Engine & Speed
  speechSynth: null,
  speechVoice: null,
  speechRate: 1.0, // Default: 1.0 (Normal), 0.75 (Lambat)
  drillPlaybackToken: 0,
  drillStepTimer: null,
  drillWatchdogTimer: null,
  activeUtterance: null,

  // Auto-Play Read-Along State
  isAutoPlaying: false,
  autoPlayTimer: null,
  autoPlayIdx: 0,
  activeDrillData: [],

  // Exam Engine State
  examActive: false,
  examIdx: 0,
  examScore: 0,
  examStreak: 0,
  examQuestions: [],
  examIsFinal: false,
  examRequiredScore: 4,
  examActiveModels: [],
  lastPenguatanModel: null,
  lastPenguatanModels: [],

  // Audio FX (Synthesizer Web Audio) & Canvas Particle States
  audioCtx: null,
  sfxEnabled: true,
  fxCanvas: null,
  fxCtx: null,
  fxParticles: [],
  fxAnimId: null,

  // Sub-game States for Interactive Models
  matchFirstCardIdx: null,
  matchLocked: false,
  scrambleSlots: [],
  lastScrambleIsHira: null,
  timeAttackTimer: null,
  timeAttackSeconds: 7,
  isPlacementMode: false,

  // -------------------------------------------------------------------------
  // 1. INISIALISASI UTAMA
  // -------------------------------------------------------------------------
  init: function () {
    this.initAudio();
    this.loadProgress();
    this.loadSpeedPreference();
    this.renderCustomDropdown();

    let isPlacement = false;
    try {
      if (typeof window !== 'undefined' && window.location && window.location.search) {
        const urlParams = new URLSearchParams(window.location.search);
        isPlacement = urlParams.get('mode') === 'placement' || urlParams.has('placement');
      }
    } catch(e) {}

    if (isPlacement) {
      this.isPlacementMode = true;
      this.setupPlacementModeUI();
      this.startPlacementExam();
      this.setupKeyboardEvents();
      return;
    }

    this.loadCurrentView();
    this.setupKeyboardEvents();
  },

  // -------------------------------------------------------------------------
  // 2. AUDIO SYNTHESIS ENGINE (JA-JP) & SPEED CONTROL
  // -------------------------------------------------------------------------
  initAudio: function () {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.speechSynth = window.speechSynthesis;
      const loadVoices = () => {
        if (!this.speechSynth || !this.speechSynth.getVoices) return;
        const voices = this.speechSynth.getVoices();
        this.speechVoice = voices.find(v => v.lang.startsWith('ja') || v.lang === 'ja_JP') || null;
      };
      loadVoices();
      if (this.speechSynth && this.speechSynth.onvoiceschanged !== undefined) {
        this.speechSynth.onvoiceschanged = loadVoices;
      }
    }
  },

  loadSpeedPreference: function () {
    try {
      const savedRate = localStorage.getItem('YOMIKATA_KANA_SPEED_RATE');
      if (savedRate) {
        if (savedRate === 'lambat' || parseFloat(savedRate) === 0.65 || parseFloat(savedRate) === 0.75) {
          this.speechRate = 0.75;
        } else {
          this.speechRate = 1.0;
        }
      }
      this.updateSpeedUI();
    } catch (e) {}
  },

  toggleSpeed: function () {
    this.speechRate = this.speechRate >= 0.9 ? 0.75 : 1.0;
    try {
      localStorage.setItem('YOMIKATA_KANA_SPEED_RATE', this.speechRate < 0.9 ? 'lambat' : 'normal');
    } catch (e) {}
    this.updateSpeedUI();
  },

  updateSpeedUI: function () {
    const label = document.getElementById('speed-label');
    if (label) {
      const isNormal = this.speechRate >= 0.9;
      const mode = isNormal ? 'Normal' : 'Lambat';
      const rate = isNormal ? '1.0x' : '0.75x';
      label.innerHTML = `<span class="speed-text-full">${mode} </span>(${rate})`;
    }
  },

  /** Menghentikan antrean audio & timer lafal drill yang sedang berjalan. Mengembalikan true jika synth aktif dibatalkan. */
  abortAudioQueue: function () {
    this.drillPlaybackToken++;
    if (typeof window !== 'undefined' && window.clearTimeout) {
      if (this.drillStepTimer) {
        window.clearTimeout(this.drillStepTimer);
        this.drillStepTimer = null;
      }
      if (this.drillWatchdogTimer) {
        window.clearTimeout(this.drillWatchdogTimer);
        this.drillWatchdogTimer = null;
      }
      if (this.autoPlayTimer) {
        window.clearTimeout(this.autoPlayTimer);
        this.autoPlayTimer = null;
      }
    }
    this.activeUtterance = null;

    let wasActive = false;
    if (this.speechSynth) {
      wasActive = !!(this.speechSynth.speaking || this.speechSynth.pending);
      if (this.speechSynth.cancel) this.speechSynth.cancel();
    }

    if (typeof document !== 'undefined' && document.querySelectorAll) {
      document.querySelectorAll('.iqra-3char-box.sounding').forEach(box => box.classList.remove('sounding'));
      document.querySelectorAll('.iqra-3char-box span.char-speaking').forEach(sp => sp.classList.remove('char-speaking'));
    }

    return wasActive;
  },

  speakSingle: function (text, el) {
    if (!text || !this.speechSynth || typeof window === 'undefined' || !window.SpeechSynthesisUtterance) return;

    this.abortAudioQueue();

    if (el) {
      el.classList.add('sounding');
      window.setTimeout(() => el.classList.remove('sounding'), 400);
    }

    try {
      const utter = new window.SpeechSynthesisUtterance(text.trim());
      utter.lang = 'ja-JP';
      utter.rate = this.speechRate;
      if (this.speechVoice) utter.voice = this.speechVoice;
      this.activeUtterance = utter;
      utter.onend = () => {
        if (this.activeUtterance === utter) this.activeUtterance = null;
      };
      utter.onerror = () => {
        if (this.activeUtterance === utter) this.activeUtterance = null;
      };
      this.speechSynth.speak(utter);
    } catch (e) {
      console.warn('Speech error:', e);
    }
  },

  speakDrill: function (parts, el, onEndCallback) {
    const cleanParts = Array.isArray(parts)
      ? parts.map(p => String(p || '').trim()).filter(Boolean)
      : [];

    if (cleanParts.length === 0 || !this.speechSynth || typeof window === 'undefined' || !window.SpeechSynthesisUtterance) {
      if (onEndCallback) onEndCallback();
      return;
    }

    // Jika user mengetuk kotak manual saat Putar Otomatis sedang aktif, hentikan dulu mode otomatisnya
    if (!onEndCallback && this.isAutoPlaying) {
      this.isAutoPlaying = false;
      this.updateAutoPlayUI(false);
    }

    const wasActive = this.abortAudioQueue();
    const token = this.drillPlaybackToken;

    if (el) {
      el.classList.add('sounding');
    }

    const setActiveCharHighlight = (idx) => {
      if (!el || !el.querySelectorAll) return;
      const spans = el.querySelectorAll('span');
      spans.forEach((sp, sIdx) => {
        if (sIdx === idx) sp.classList.add('char-speaking');
        else sp.classList.remove('char-speaking');
      });
    };

    const playPart = (idx) => {
      if (token !== this.drillPlaybackToken) return;

      if (idx >= cleanParts.length) {
        setActiveCharHighlight(-1);
        if (el) el.classList.remove('sounding');
        this.activeUtterance = null;
        if (onEndCallback) onEndCallback();
        return;
      }

      setActiveCharHighlight(idx);

      try {
        // Ucapkan 1 huruf/suku kata per utterance agar TTS Jepang tidak pernah menggabungkan 2 huruf menjadi kata/vokal panjang (misal こ+お+い -> kooi)
        const utter = new window.SpeechSynthesisUtterance(cleanParts[idx]);
        utter.lang = 'ja-JP';
        utter.rate = this.speechRate;
        if (this.speechVoice) utter.voice = this.speechVoice;
        this.activeUtterance = utter;

        let settled = false;
        const proceedNext = () => {
          if (settled) return;
          settled = true;
          if (this.drillWatchdogTimer) {
            window.clearTimeout(this.drillWatchdogTimer);
            this.drillWatchdogTimer = null;
          }
          if (token !== this.drillPlaybackToken) return;

          const gapMs = this.speechRate < 0.9 ? 150 : 50;
          if (idx + 1 < cleanParts.length) {
            this.drillStepTimer = window.setTimeout(() => playPart(idx + 1), gapMs);
          } else {
            playPart(idx + 1);
          }
        };

        utter.onend = proceedNext;
        utter.onerror = proceedNext;

        // Pengaman jika engine TTS browser gagal memicu onend pada 1 suku kata
        this.drillWatchdogTimer = window.setTimeout(proceedNext, 2400);
        this.speechSynth.speak(utter);
      } catch (e) {
        console.warn('Speech error:', e);
        setActiveCharHighlight(-1);
        if (el) el.classList.remove('sounding');
        if (onEndCallback) onEndCallback();
      }
    };

    // Beri jeda micro 25ms bila sebelumnya baru membatalkan audio aktif untuk menghindari race condition cancel()+speak() Chromium
    if (wasActive) {
      this.drillStepTimer = window.setTimeout(() => playPart(0), 25);
    } else {
      playPart(0);
    }
  },

  // -------------------------------------------------------------------------
  // 3. AUTO-PLAY READ-ALONG CONTROLLER (PUTAR OTOMATIS)
  // -------------------------------------------------------------------------
  toggleAutoPlay: function () {
    if (this.isAutoPlaying) {
      this.stopAutoPlay();
    } else {
      this.startAutoPlay();
    }
  },

  startAutoPlay: function () {
    if (!this.activeDrillData || this.activeDrillData.length === 0) return;

    this.isAutoPlaying = true;
    this.autoPlayIdx = 0;
    this.updateAutoPlayUI(true);
    this.playNextDrillStep();
  },

  stopAutoPlay: function () {
    this.isAutoPlaying = false;
    this.abortAudioQueue();
    this.updateAutoPlayUI(false);
  },

  updateAutoPlayUI: function (isPlaying) {
    const btn = document.getElementById('btn-autoplay-drill');
    const icon = document.getElementById('autoplay-icon');
    const text = document.getElementById('autoplay-text');

    if (btn) {
      if (isPlaying) {
        btn.classList.add('playing');
        if (icon) icon.textContent = '⏹️';
        if (text) text.textContent = 'Berhenti';
      } else {
        btn.classList.remove('playing');
        if (icon) icon.textContent = '▶️';
        if (text) text.textContent = 'Putar Otomatis';
      }
    }
  },

  playNextDrillStep: function () {
    if (!this.isAutoPlaying) return;

    if (this.autoPlayIdx >= this.activeDrillData.length) {
      this.stopAutoPlay();
      return;
    }

    const currentItem = this.activeDrillData[this.autoPlayIdx];
    const el = document.getElementById(`drill-tile-${this.autoPlayIdx}`);
    const tokenAfterStart = this.drillPlaybackToken + 1;

    this.speakDrill(currentItem.ttsParts, el, () => {
      if (!this.isAutoPlaying || tokenAfterStart !== this.drillPlaybackToken) return;
      const boxGapMs = this.speechRate < 0.9 ? 520 : 360;
      this.autoPlayTimer = window.setTimeout(() => {
        if (!this.isAutoPlaying) return;
        this.autoPlayIdx++;
        this.playNextDrillStep();
      }, boxGapMs);
    });
  },

  // -------------------------------------------------------------------------
  // 4. PROGRESS & LOCAL STORAGE
  // -------------------------------------------------------------------------
  loadProgress: function () {
    try {
      const saved = localStorage.getItem('YOMIKATA_KANA_STAGE_PROGRESS');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.unlocked)) {
          this.progress.unlocked = parsed.unlocked;
        }
        if (parsed.lastStage && parsed.lastPage) {
          this.currentStageId = parseInt(parsed.lastStage, 10) || 1;
          this.currentPageId = parseInt(parsed.lastPage, 10) || 1;
        }
      }
    } catch (e) {
      console.warn('Gagal memuat progress:', e);
    }

    if (!this.progress.unlocked.includes("1-1")) {
      this.progress.unlocked.push("1-1");
    }

    // Migrasi aman pengguna lama (tahap 3-8 dari 2 halaman menjadi 3 halaman):
    // Jika pengguna sudah menuntaskan tahap tertentu (halaman pada tahap lebih tinggi sudah terbuka),
    // pastikan halaman 3 tahap tersebut ikut terbuka agar tidak tertinggal terkunci.
    let migrated = false;
    const unlockedStageIds = this.progress.unlocked
      .map(key => parseInt(String(key).split('-')[0], 10))
      .filter(n => !isNaN(n));
    const maxUnlockedStage = unlockedStageIds.length > 0 ? Math.max(...unlockedStageIds) : 1;

    for (let stId = 3; stId <= 8; stId++) {
      if (maxUnlockedStage > stId && this.progress.unlocked.includes(`${stId}-2`) && !this.progress.unlocked.includes(`${stId}-3`)) {
        this.progress.unlocked.push(`${stId}-3`);
        migrated = true;
      }
    }
    if (migrated) {
      this.saveProgress();
    }
  },

  saveProgress: function () {
    try {
      this.progress.lastStage = this.currentStageId;
      this.progress.lastPage = this.currentPageId;
      localStorage.setItem('YOMIKATA_KANA_STAGE_PROGRESS', JSON.stringify(this.progress));
    } catch (e) {
      console.warn('Gagal menyimpan progress:', e);
    }
  },

  isPageUnlocked: function (stageId, pageId) {
    if (stageId === 1 && pageId === 1) return true;
    return this.progress.unlocked.includes(`${stageId}-${pageId}`);
  },

  unlockPage: function (stageId, pageId) {
    const key = `${stageId}-${pageId}`;
    if (!this.progress.unlocked.includes(key)) {
      this.progress.unlocked.push(key);
      this.saveProgress();
      this.renderCustomDropdown();
      this.updateNavBar();
    }
  },

  getTotalPagesCount: function () {
    if (typeof KANA_STAGES === 'undefined') return 31;
    return KANA_STAGES.reduce((acc, st) => acc + (st.pages ? st.pages.length : 0), 0);
  },

  getTotalUnlockedCount: function () {
    if (typeof KANA_STAGES === 'undefined') return this.progress.unlocked.length;
    let count = 0;
    KANA_STAGES.forEach(st => {
      (st.pages || []).forEach(pg => {
        if (this.isPageUnlocked(st.stageId, pg.pageId)) count++;
      });
    });
    return count;
  },

  getCurrentStage: function () {
    return KANA_STAGES.find(s => s.stageId === this.currentStageId) || KANA_STAGES[0];
  },

  getCurrentPage: function () {
    const stage = this.getCurrentStage();
    return stage.pages.find(p => p.pageId === this.currentPageId) || stage.pages[0];
  },

  // -------------------------------------------------------------------------
  // 5. CUSTOM POPOVER DROPDOWN (PENGGANTI SELECT BROWSER)
  // -------------------------------------------------------------------------
  toggleDropdown: function (forceState) {
    const overlay = document.getElementById('custom-dropdown-overlay');
    if (!overlay) return;

    const shouldOpen = forceState !== undefined ? forceState : overlay.classList.contains('hidden');
    if (shouldOpen) {
      this.renderCustomDropdown();
      overlay.classList.remove('hidden');
      window.setTimeout(() => {
        const activeBtn = overlay.querySelector('.dropdown-item-btn.active');
        if (activeBtn) {
          activeBtn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      }, 50);
    } else {
      overlay.classList.add('hidden');
    }
  },

  closeDropdown: function (e) {
    if (e && e.target && e.target.id === 'custom-dropdown-overlay') {
      this.toggleDropdown(false);
    }
  },

  renderCustomDropdown: function () {
    const body = document.getElementById('dropdown-scroll-body');
    if (!body || typeof KANA_STAGES === 'undefined') return;

    let html = '';
    KANA_STAGES.forEach(stage => {
      const stagePagesCount = stage.pages.length;
      const stageUnlockedCount = stage.pages.filter(p => this.isPageUnlocked(stage.stageId, p.pageId)).length;
      const isStageCompleted = stageUnlockedCount === stagePagesCount;

      html += `<div class="stage-group-box">`;
      html += `  <div class="stage-group-label">`;
      html += `    <span>${stage.stageName}</span>`;
      if (isStageCompleted) {
        html += `    <span style="color:var(--success); font-size:10px;">✓ Tuntas</span>`;
      } else {
        html += `    <span style="color:var(--text-dim); font-size:10px;">${stageUnlockedCount}/${stagePagesCount}</span>`;
      }
      html += `  </div>`;

      stage.pages.forEach(page => {
        const isUnlocked = this.isPageUnlocked(stage.stageId, page.pageId);
        const isActive = stage.stageId === this.currentStageId && page.pageId === this.currentPageId;
        const letterSummary = page.letters.map(l => l.h).join(' ');

        if (isUnlocked) {
          html += `
            <button type="button" class="dropdown-item-btn ${isActive ? 'active' : ''}" 
                    onclick="KanaApp.goToStagePage(${stage.stageId}, ${page.pageId})">
              <span>📖 Hal ${page.pageId}: ${letterSummary} (${page.letters.map(l => l.ro).join(', ')})</span>
              ${isActive ? '<span style="font-size:11px; color:var(--kata-color); font-weight:900;">● Aktif</span>' : ''}
            </button>
          `;
        } else {
          html += `
            <button type="button" class="dropdown-item-btn locked" disabled>
              <span>🔒 Hal ${page.pageId}: ${letterSummary} (${page.letters.map(l => l.ro).join(', ')})</span>
              <span style="font-size:10px; opacity:0.6;">Terkunci</span>
            </button>
          `;
        }
      });

      html += `</div>`;
    });

    body.innerHTML = html;
  },

  // -------------------------------------------------------------------------
  // 6. NAVIGASI HALAMAN & TAHAP
  // -------------------------------------------------------------------------
  goToStagePage: function (stageId, pageId) {
    if (!this.isPageUnlocked(stageId, pageId)) return;

    this.stopAutoPlay();
    this.currentStageId = stageId;
    this.currentPageId = pageId;
    this.saveProgress();
    this.toggleDropdown(false);
    this.loadCurrentView();
  },

  stepPage: function (direction) {
    const linearPages = [];
    KANA_STAGES.forEach(st => {
      st.pages.forEach(pg => {
        linearPages.push({ stageId: st.stageId, pageId: pg.pageId });
      });
    });

    const currentIndex = linearPages.findIndex(
      p => p.stageId === this.currentStageId && p.pageId === this.currentPageId
    );

    if (currentIndex === -1) return;
    const targetIndex = currentIndex + direction;

    if (targetIndex >= 0 && targetIndex < linearPages.length) {
      const target = linearPages[targetIndex];
      if (this.isPageUnlocked(target.stageId, target.pageId)) {
        this.goToStagePage(target.stageId, target.pageId);
      }
    }
  },

  updateNavBar: function () {
    const stage = this.getCurrentStage();
    const page = this.getCurrentPage();

    const stageBadge = document.getElementById('nav-stage-badge');
    if (stageBadge) {
      stageBadge.textContent = `TAHAP ${String(this.currentStageId).padStart(2, '0')}`;
    }

    const totalPages = this.getTotalPagesCount();
    const unlockedCount = this.getTotalUnlockedCount();

    const progText = document.getElementById('nav-progress-text');
    if (progText) {
      progText.textContent = `${unlockedCount} / ${totalPages}`;
    }

    const progFill = document.getElementById('nav-progress-fill');
    if (progFill && progFill.style) {
      const pct = Math.max(4, Math.round((unlockedCount / totalPages) * 100));
      progFill.style.width = `${pct}%`;
    }

    const triggerLabel = document.getElementById('custom-select-label');
    if (triggerLabel) {
      const lettersStr = page.letters.map(l => l.h).join(' ');
      const romajiStr = page.letters.map(l => l.ro).join(', ');
      triggerLabel.innerHTML = `<span>Tahap ${stage.stageId} • Hal ${page.pageId}: ${lettersStr}</span> <span style="opacity:0.75; font-size:12px;">(${romajiStr})</span>`;
    }

    const linearPages = [];
    KANA_STAGES.forEach(st => {
      st.pages.forEach(pg => {
        linearPages.push({ stageId: st.stageId, pageId: pg.pageId });
      });
    });

    const currentIndex = linearPages.findIndex(
      p => p.stageId === this.currentStageId && p.pageId === this.currentPageId
    );

    const prevBtn = document.getElementById('btn-prev-page');
    if (prevBtn) {
      prevBtn.disabled = currentIndex <= 0;
    }

    const nextBtn = document.getElementById('btn-next-page');
    if (nextBtn) {
      if (currentIndex < linearPages.length - 1) {
        const nextTarget = linearPages[currentIndex + 1];
        nextBtn.disabled = !this.isPageUnlocked(nextTarget.stageId, nextTarget.pageId);
      } else {
        nextBtn.disabled = true;
      }
    }
  },

  // -------------------------------------------------------------------------
  // 7. RENDER VIEW UTAMA (HEADER, DRILLS, EXAM)
  // -------------------------------------------------------------------------
  loadCurrentView: function () {
    this.updateNavBar();
    this.renderHeaderLetters();
    this.renderDrills();
    this.renderExamCard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  renderHeaderLetters: function () {
    const container = document.getElementById('iqra-header-grid');
    if (!container) return;

    const page = this.getCurrentPage();
    let html = '';

    page.letters.forEach(char => {
      html += `
        <div class="iqra-header-card" onclick="KanaApp.speakSingle('${char.h}', this)" title="Ketuk untuk dengar suara huruf ${char.ro}">
          <div class="iqra-script-tags">
            <span class="tag-hira">Hiragana</span>
            <span class="tag-dot">•</span>
            <span class="tag-kata">Katakana</span>
          </div>

          <div class="iqra-glyph-pair">
            <span class="iqra-hira">${char.h}</span>
            <span class="iqra-dot">・</span>
            <span class="iqra-kata">${char.k}</span>
          </div>

          <div style="display:flex; align-items:center; gap:8px;">
            <div class="iqra-romaji-pill">
              <span class="iqra-romaji-text">( ${char.ro} )</span>
            </div>
            <div class="audio-wave-bars">
              <span></span><span></span><span></span>
            </div>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
  },

  /** Mengumpulkan pool huruf tahap/halaman aktif serta huruf kumulatif tahap sebelumnya untuk penguatan. */
  getCumulativePools: function () {
    const stage = this.getCurrentStage();
    const page = this.getCurrentPage();
    const isModifierToken = l => l.h === 'っ' || l.h === 'ー';

    const dedupeByRo = (list) => {
      const map = new Map();
      (list || []).forEach(l => {
        if (l && l.ro && !map.has(l.ro)) map.set(l.ro, l);
      });
      return Array.from(map.values());
    };

    const sameStageSoFar = [];
    if (stage && Array.isArray(stage.pages)) {
      for (const p of stage.pages) {
        (p.letters || []).forEach(l => sameStageSoFar.push(l));
        if (p.pageId === page.pageId) break;
      }
    }

    const currentStageFull = dedupeByRo([
      ...(stage && stage.allLetters ? stage.allLetters : []),
      ...((stage && Array.isArray(stage.pages)) ? stage.pages.flatMap(p => p.letters || []) : [])
    ]);

    const priorStages = [];
    if (typeof KANA_STAGES !== 'undefined' && Array.isArray(KANA_STAGES)) {
      KANA_STAGES.forEach(s => {
        if (s.stageId < this.currentStageId) {
          (s.allLetters || []).forEach(l => {
            if (!isModifierToken(l)) priorStages.push(l);
          });
          (s.pages || []).forEach(p => {
            (p.letters || []).forEach(l => {
              if (!isModifierToken(l)) priorStages.push(l);
            });
          });
        }
      });
    }

    const activeSet = new Set((page.letters || []).map(l => l.ro));
    const sameStagePrior = dedupeByRo(sameStageSoFar.filter(l => !activeSet.has(l.ro) && !isModifierToken(l)));
    const priorStageReview = dedupeByRo(priorStages);

    const isStage11 = this.currentStageId === 11;
    const pageFocusPool = isStage11
      ? dedupeByRo(page.availablePool || page.letters)
      : dedupeByRo(page.letters);

    const stageFocusPool = isStage11
      ? dedupeByRo((stage.pages || []).flatMap(p => p.availablePool || []))
      : currentStageFull;

    return {
      pageLetters: pageFocusPool,
      sameStageSoFar: isStage11 ? pageFocusPool : dedupeByRo(sameStageSoFar),
      sameStagePrior: sameStagePrior,
      stageAll: stageFocusPool,
      priorStages: priorStageReview,
      allPriorLearned: dedupeByRo([...sameStagePrior, ...priorStageReview])
    };
  },

  renderDrills: function () {
    const container = document.getElementById('drills-iqra-grid');
    if (!container) return;

    this.stopAutoPlay();
    const page = this.getCurrentPage();
    const pools = this.getCumulativePools();

    const TOTAL_BOXES = 15;
    const hasPriorStages = pools.priorStages.length > 0;
    const focusStagePool = (this.currentStageId === 11)
      ? (page.availablePool && page.availablePool.length > 0 ? page.availablePool : pools.pageLetters)
      : (pools.sameStageSoFar.length > 0 ? pools.sameStageSoFar : pools.pageLetters);
    const newLetters = pools.pageLetters;

    // Tidak setiap kotak memuat tahap lalu: ~10 kotak fokus materi aktif, ~5 kotak menyelipkan penguatan
    const reviewBoxFlags = new Array(TOTAL_BOXES).fill(false);
    if (hasPriorStages) {
      for (let i = 0; i < 5; i++) reviewBoxFlags[i] = true;
    } else if (pools.sameStagePrior.length > 0 && newLetters.length >= 2) {
      for (let i = 0; i < 6; i++) reviewBoxFlags[i] = true;
    }
    const shuffledReviewFlags = this.shuffleArray(reviewBoxFlags);

    const pickFrom = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const pickStageChar = () => {
      const bias = newLetters.length >= 2 ? 0.65 : 0.45;
      if (newLetters.length > 0 && (Math.random() < bias || focusStagePool.length === 0)) {
        return pickFrom(newLetters);
      }
      return pickFrom(focusStagePool);
    };

    const reviewSource = hasPriorStages ? pools.priorStages : pools.sameStagePrior;

    this.activeDrillData = [];
    let html = '';

    for (let b = 0; b < TOTAL_BOXES; b++) {
      const chars = [];
      const ttsParts = [];
      const includeReview = shuffledReviewFlags[b] && reviewSource.length > 0;
      const reviewCharPositions = new Set();

      if (includeReview) {
        const count = Math.random() < 0.6 ? 1 : 2;
        while (reviewCharPositions.size < count) {
          reviewCharPositions.add(Math.floor(Math.random() * 3));
        }
      }

      for (let c = 0; c < 3; c++) {
        const randLetter = reviewCharPositions.has(c) ? pickFrom(reviewSource) : pickStageChar();
        const isHira = Math.random() >= 0.5;
        const glyph = isHira ? randLetter.h : randLetter.k;
        const cssClass = isHira ? 'k-char-hira' : 'k-char-kata';

        chars.push(`<span class="${cssClass}">${glyph}</span>`);
        ttsParts.push(randLetter.h);
      }

      this.activeDrillData.push({ b, ttsParts });
      const jsonParts = JSON.stringify(ttsParts).replace(/"/g, '&quot;');
      const tileNum = String(b + 1).padStart(2, '0');

      html += `
        <div class="iqra-3char-box" id="drill-tile-${b}" data-tile-num="${tileNum}" 
             onclick="KanaApp.speakDrill(${jsonParts}, this)" 
             title="Kotak ${tileNum}: Ketuk untuk dengar lafal berketukan">
          ${chars.join('')}
        </div>
      `;
    }

    container.innerHTML = html;
  },

  refreshDrillBoxes: function () {
    this.renderDrills();
  },

  // -------------------------------------------------------------------------
  // 7B. AUDIO SFX & VISUAL PARTICLE JUICINESS ENGINE (Web Audio API & Canvas FX)
  // -------------------------------------------------------------------------
  initAudioFX: function () {
    if (typeof window === 'undefined') return;
    if (!this.audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.audioCtx = new AudioCtx();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  },

  playSFX: function (type, streak = 1) {
    if (!this.sfxEnabled) return;
    try {
      this.initAudioFX();
      if (!this.audioCtx) return;
      const ctx = this.audioCtx;
      const now = ctx.currentTime;

      if (type === 'correct') {
        // Nada bel kristal bertingkat (Arpeggio C5 -> E5 -> G5) dengan bonus pitch saat streak
        const pitchBonus = Math.min((streak - 1) * 25, 150);
        const freqs = [523.25 + pitchBonus, 659.25 + pitchBonus, 783.99 + pitchBonus];
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.065);
          gain.gain.setValueAtTime(0.001, now + idx * 0.065);
          gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.065 + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.065 + 0.28);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.065);
          osc.stop(now + idx * 0.065 + 0.3);
        });
      } else if (type === 'wrong') {
        // Nada tepuk kayu lembut (warm soft pitch ramp down, ramah di telinga)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(175, now);
        osc.frequency.exponentialRampToValueAtTime(85, now + 0.18);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.22);
      } else if (type === 'pop') {
        // Suara letupan gelembung pop saat kartu match atau gelembung meletup
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.06);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.09);
      } else if (type === 'win') {
        // Akor kemenangan gemilang saat menuntaskan ujian (C5 -> E5 -> G5 -> C6)
        const notes = [
          { f: 523.25, t: 0.0 },
          { f: 659.25, t: 0.11 },
          { f: 783.99, t: 0.22 },
          { f: 1046.50, t: 0.36 }
        ];
        notes.forEach(n => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(n.f, now + n.t);
          gain.gain.setValueAtTime(0.001, now + n.t);
          gain.gain.linearRampToValueAtTime(0.2, now + n.t + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + n.t + 0.45);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + n.t);
          osc.stop(now + n.t + 0.5);
        });
      }
    } catch (e) {
      // Audio safety: silent fallback
    }
  },

  initCanvasFX: function () {
    if (typeof document === 'undefined' || !document.createElement) return;
    if (this.fxCanvas) return;
    this.fxCanvas = document.getElementById('fx-canvas');
    if (!this.fxCanvas) {
      this.fxCanvas = document.createElement('canvas');
      this.fxCanvas.id = 'fx-canvas';
      this.fxCanvas.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;pointer-events:none;z-index:99999;';
      document.body.appendChild(this.fxCanvas);
    }
    this.fxCtx = this.fxCanvas.getContext ? this.fxCanvas.getContext('2d') : null;
    const resize = () => {
      if (this.fxCanvas && typeof window !== 'undefined') {
        this.fxCanvas.width = window.innerWidth;
        this.fxCanvas.height = window.innerHeight;
      }
    };
    resize();
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('resize', resize);
    }
  },

  triggerFXBurst: function (x, y, count = 26, colors = ['#38bdf8', '#fbbf24', '#34d399', '#ffffff']) {
    this.initCanvasFX();
    if (!this.fxCtx) return;
    if (!this.fxParticles) this.fxParticles = [];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.4 + Math.random() * 5.0;
      const size = 3 + Math.random() * 5;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const isStar = Math.random() > 0.45;

      this.fxParticles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (1.5 + Math.random() * 2),
        size: size,
        color: color,
        alpha: 1,
        decay: 0.022 + Math.random() * 0.022,
        gravity: 0.16,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.25,
        isStar: isStar
      });
    }

    if (!this.fxAnimId) {
      this.runFXLoop();
    }
  },

  triggerConfetti: function (durationMs = 2800) {
    this.initCanvasFX();
    if (!this.fxCtx) return;
    if (!this.fxParticles) this.fxParticles = [];

    const colors = ['#f59e0b', '#38bdf8', '#10b981', '#ec4899', '#8b5cf6', '#fbbf24', '#34d399'];
    const startTime = Date.now();

    const spawnInterval = setInterval(() => {
      if (Date.now() - startTime > durationMs) {
        clearInterval(spawnInterval);
        return;
      }
      for (let i = 0; i < 7; i++) {
        const width = typeof window !== 'undefined' ? window.innerWidth : 800;
        this.fxParticles.push({
          x: Math.random() * width,
          y: -12,
          vx: (Math.random() - 0.5) * 3,
          vy: 2.2 + Math.random() * 4.2,
          size: 7 + Math.random() * 6,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          decay: 0.006 + Math.random() * 0.005,
          gravity: 0.08,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.18,
          isRect: true
        });
      }
    }, 60);

    if (!this.fxAnimId) {
      this.runFXLoop();
    }
  },

  runFXLoop: function () {
    if (!this.fxCtx || !this.fxCanvas) return;
    this.fxCtx.clearRect(0, 0, this.fxCanvas.width, this.fxCanvas.height);

    for (let i = this.fxParticles.length - 1; i >= 0; i--) {
      const p = this.fxParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.alpha -= p.decay;
      p.rotation += p.rotSpeed;

      if (p.alpha <= 0) {
        this.fxParticles.splice(i, 1);
        continue;
      }

      this.fxCtx.save();
      this.fxCtx.globalAlpha = Math.max(0, p.alpha);
      this.fxCtx.translate(p.x, p.y);
      this.fxCtx.rotate(p.rotation);
      this.fxCtx.fillStyle = p.color;

      if (p.isRect) {
        this.fxCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.7);
      } else if (p.isStar) {
        const r = p.size;
        this.fxCtx.beginPath();
        this.fxCtx.moveTo(0, -r);
        this.fxCtx.quadraticCurveTo(0, 0, r, 0);
        this.fxCtx.quadraticCurveTo(0, 0, 0, r);
        this.fxCtx.quadraticCurveTo(0, 0, -r, 0);
        this.fxCtx.quadraticCurveTo(0, 0, 0, -r);
        this.fxCtx.fill();
      } else {
        this.fxCtx.beginPath();
        this.fxCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        this.fxCtx.fill();
      }
      this.fxCtx.restore();
    }

    if (this.fxParticles.length > 0) {
      this.fxAnimId = (typeof window !== 'undefined' && window.requestAnimationFrame) 
        ? window.requestAnimationFrame(() => this.runFXLoop()) 
        : null;
    } else {
      this.fxAnimId = null;
    }
  },

  showPraiseToast: function (isCorrect, targetEl, customText) {
    if (typeof document === 'undefined' || !document.createElement) return;
    const praises = [
      "Sugoi! (すごい) 🌟",
      "Luar Biasa! 🔥",
      "Tepat Sekali! ✨",
      "Refleks Kilat! ⚡",
      "Sempurna! 🎯",
      "Mantap! 👏",
      "Hebat! 💫"
    ];
    const corrections = [
      "Hampir! Perhatikan lagi ya 🌱",
      "Fokus ke bunyinya! 💡",
      "Ayo lanjut, pasti bisa! 💪"
    ];

    const text = customText || (isCorrect
      ? praises[Math.floor(Math.random() * praises.length)]
      : corrections[Math.floor(Math.random() * corrections.length)]);

    const toast = document.createElement('div');
    toast.className = `praise-toast ${isCorrect ? 'toast-correct' : 'toast-wrong'}`;
    toast.innerHTML = text;

    const rect = targetEl && targetEl.getBoundingClientRect ? targetEl.getBoundingClientRect() : null;
    if (rect) {
      toast.style.left = `${rect.left + rect.width / 2}px`;
      toast.style.top = `${rect.top - 12}px`;
    } else {
      toast.style.left = `50%`;
      toast.style.top = `38%`;
    }

    document.body.appendChild(toast);
    window.setTimeout(() => {
      if (toast && toast.parentNode) toast.parentNode.removeChild(toast);
    }, 1000);
  },

  // -------------------------------------------------------------------------
  // 8. MESIN KUIS 8 MODEL (PENGUATAN & UJIAN MULTI-STAGE)
  // -------------------------------------------------------------------------

  /**
   * Mengatur jumlah soal, syarat kelulusan, dan daftar model soal yang aktif:
   * - Tahap 1 & 2: Penguatan = 5 soal (1 model dari 3 model awal), Ujian = 10 soal (3 model awal).
   * - Tahap 3+: Penguatan = 10 soal (2 model acak bergantian dari 8 model), Ujian = 20 soal (seluruh 8 model).
   */
  loadLastPenguatanModels: function (isEarly) {
    if (isEarly) {
      if (this.lastPenguatanModel) return [this.lastPenguatanModel];
      try {
        const saved = localStorage.getItem('YOMIKATA_KANA_LAST_PENGUATAN_EARLY');
        const parsed = saved ? parseInt(saved, 10) : null;
        if (parsed) {
          this.lastPenguatanModel = parsed;
          return [parsed];
        }
      } catch (e) {}
      return [];
    }
    if (Array.isArray(this.lastPenguatanModels) && this.lastPenguatanModels.length > 0) {
      return this.lastPenguatanModels;
    }
    try {
      const saved = localStorage.getItem('YOMIKATA_KANA_LAST_PENGUATAN_PAIR');
      const parsed = saved ? JSON.parse(saved) : null;
      if (Array.isArray(parsed) && parsed.length > 0) {
        this.lastPenguatanModels = parsed.map(n => parseInt(n, 10)).filter(n => n >= 1 && n <= 8);
        return this.lastPenguatanModels;
      }
    } catch (e) {}
    return [];
  },

  saveLastPenguatanModels: function (isEarly, models) {
    if (isEarly) {
      this.lastPenguatanModel = models[0] || null;
      try {
        localStorage.setItem('YOMIKATA_KANA_LAST_PENGUATAN_EARLY', String(this.lastPenguatanModel || ''));
      } catch (e) {}
    } else {
      this.lastPenguatanModels = [...models];
      try {
        localStorage.setItem('YOMIKATA_KANA_LAST_PENGUATAN_PAIR', JSON.stringify(this.lastPenguatanModels));
      } catch (e) {}
    }
  },

  getExamConfig: function (isFinal) {
    const isEarlyStage = this.currentStageId <= 2;

    if (!isFinal) {
      // Sesi Penguatan Halaman
      const totalQ = isEarlyStage ? 5 : 10;
      const reqScore = isEarlyStage ? 4 : 8;

      // Model soal yang digunakan
      let activeModels = [];
      if (isEarlyStage) {
        // Tahap 1 & 2: Menggunakan 3 model awal
        activeModels = [1, 2, 3];
      } else {
        // Tahap 3+: Ambil 2 model acak dari 8 model (hindari 2 model sesi sebelumnya agar selalu berganti)
        const prevSet = new Set(this.loadLastPenguatanModels(false));
        const freshPool = [1, 2, 3, 4, 5, 6, 7, 8].filter(m => !prevSet.has(m));
        const sourcePool = freshPool.length >= 2 ? freshPool : [1, 2, 3, 4, 5, 6, 7, 8];
        activeModels = this.shuffleArray(sourcePool).slice(0, 2);
      }

      return {
        totalQuestions: totalQ,
        requiredScore: reqScore,
        isFinal: false,
        title: isEarlyStage ? "Penguatan Fondasi Kana" : "Penguatan Kelancaran Kana",
        activeModels: activeModels
      };
    } else {
      // Ujian Kenaikan Tahap
      const totalQ = isEarlyStage ? 10 : 20;
      const reqScore = isEarlyStage ? 8 : 16;

      let activeModels = [];
      if (isEarlyStage) {
        activeModels = [1, 2, 3];
      } else {
        activeModels = [1, 2, 3, 4, 5, 6, 7, 8]; // Seluruh 8 model aktif
      }

      return {
        totalQuestions: totalQ,
        requiredScore: reqScore,
        isFinal: true,
        title: isEarlyStage 
          ? `Ujian Kelulusan ${this.getCurrentStage().stageShort}` 
          : `Ujian Kelulusan Multi-Stage Dojo ${this.getCurrentStage().stageShort}`,
        activeModels: activeModels
      };
    }
  },

  renderExamCard: function () {
    const container = document.getElementById('exam-section-card');
    if (!container) return;

    this.examActive = false;
    const page = this.getCurrentPage();
    const stage = this.getCurrentStage();
    const isFinal = !!page.isFinalPage;
    const config = this.getExamConfig(isFinal);

    if (isFinal) {
      container.classList.add('is-stage-final');
      container.innerHTML = `
        <div class="exam-banner-idle">
          <div class="exam-badge-icon">🏆</div>
          <h3 class="exam-title-text" style="color:var(--kata-color);">${config.title}</h3>
          <p class="exam-desc-text">
            Tantangan kelulusan tahap! <b>${config.totalQuestions} soal multi-variasi</b> (Tebak Cepat, Benar-Salah, Pasangan Kembar, Sortir, Susun Kata, dll.).
            Minimal <b>${config.requiredScore} benar</b> untuk membuka Tahap berikutnya!
          </p>
          <button type="button" class="btn-start-exam gold" onclick="KanaApp.startExam(true)">
            <span>⚔️</span> <span>Mulai Ujian Kelulusan (${config.totalQuestions} Soal)</span>
          </button>
        </div>
      `;
    } else {
      container.classList.remove('is-stage-final');
      container.innerHTML = `
        <div class="exam-banner-idle">
          <div class="exam-badge-icon">⚡</div>
          <h3 class="exam-title-text">Tes Penguatan Ingatan</h3>
          <p class="exam-desc-text">
            Sesi latihan interaktif <b>${config.totalQuestions} soal beragam</b> untuk memantapkan memori aksara Anda.
            Minimal <b>${config.requiredScore} benar</b> untuk membuka huruf berikutnya. Dapat diulang kapan saja!
          </p>
          <button type="button" class="btn-start-exam" onclick="KanaApp.startExam(false)">
            <span>🎯</span> <span>Mulai Penguatan (${config.totalQuestions} Soal)</span>
          </button>
        </div>
      `;
    }
  },

  // -------------------------------------------------------------------------
  // GENERATOR 8 MODEL SOAL
  // -------------------------------------------------------------------------

  hasHiraganaChar: function (str) {
    return /[\u3041-\u3096]/.test(String(str || ''));
  },

  hasKatakanaChar: function (str) {
    return /[\u30A1-\u30FA]/.test(String(str || ''));
  },

  /** Memeriksa apakah terdapat campuran aksara Hiragana dan Katakana pada teks soal/jawaban. */
  hasMixedKanaScript: function (texts) {
    let foundHira = false;
    let foundKata = false;
    (texts || []).forEach(t => {
      if (this.hasHiraganaChar(t)) foundHira = true;
      if (this.hasKatakanaChar(t)) foundKata = true;
    });
    return foundHira && foundKata;
  },

  buildScriptBadgeHtml: function (isHira) {
    return `
      <div style="margin-top:8px;">
        <span class="script-badge ${isHira ? 'hira-badge' : 'kata-badge'}">
          ${isHira ? '🔵 HIRAGANA' : '🟡 KATAKANA'}
        </span>
      </div>
    `;
  },

  /** MODEL 1: Refleks Tebak Cepat (Kana ↔ Romaji) */
  generateQ1_Reflex: function (primaryPool, secondaryPool) {
    const isKanaToRo = Math.random() >= 0.5; // 50% Kana -> Romaji, 50% Romaji -> Kana
    const l1 = primaryPool[Math.floor(Math.random() * primaryPool.length)];
    const useSec = Math.random() < 0.4 && secondaryPool.length > 0;
    const l2 = useSec ? secondaryPool[Math.floor(Math.random() * secondaryPool.length)] : primaryPool[Math.floor(Math.random() * primaryPool.length)];

    const comboMode = Math.floor(Math.random() * 4);
    const isHira1 = comboMode === 0 || comboMode === 2;
    const isHira2 = comboMode === 0 || comboMode === 3;

    const g1 = isHira1 ? l1.h : l1.k;
    const g2 = isHira2 ? l2.h : l2.k;

    const correctRo = `${l1.ro} - ${l2.ro}`;
    const correctKana = `${g1} ${g2}`;

    if (isKanaToRo) {
      // Kana -> Romaji: Pengguna melihat huruf Kana, memilih bacaan Romaji (bersih tanpa badge berlebih)
      const options = this.generateComboOptions(l1, l2, secondaryPool);
      return {
        modelType: 1,
        subType: 'kana2ro',
        instruction: 'BACAAN ROMAJI:',
        displayHtml: `
          <div class="exam-combo-row">
            <span class="${isHira1 ? 'k-char-hira' : 'k-char-kata'}">${g1}</span>
            <span class="exam-combo-gap"></span>
            <span class="${isHira2 ? 'k-char-hira' : 'k-char-kata'}">${g2}</span>
          </div>
        `,
        options: this.shuffleArray(options),
        correctAnswer: correctRo
      };
    } else {
      // Romaji -> Kana: Pengguna melihat Romaji, memilih aksara Kana yang tepat
      const isHira = Math.random() < 0.5;
      const canBeDistinctScript = (l1.h !== l1.k) || (l2.h !== l2.k);
      // Variasikan 50% opsi campuran Hiragana+Katakana vs 50% murni 1 jenis aksara
      const wantMixedOptions = canBeDistinctScript && (Math.random() < 0.5);

      const targetGlyph1 = isHira ? l1.h : l1.k;
      const targetGlyph2 = isHira ? l2.h : l2.k;
      const oppGlyph1 = isHira ? l1.k : l1.h;
      const oppGlyph2 = isHira ? l2.k : l2.h;

      const correctKana = `${targetGlyph1} ${targetGlyph2}`;
      const oppKana = `${oppGlyph1} ${oppGlyph2}`;

      const pool = (secondaryPool && secondaryPool.length > 0) ? secondaryPool : primaryPool;
      const optionsSet = new Set([correctKana]);

      if (wantMixedOptions && oppKana !== correctKana) {
        optionsSet.add(oppKana);
      }

      // Pengecoh 1: Posisi dibalik jika l1 != l2
      if (l1.ro !== l2.ro) {
        const useOppSwap = wantMixedOptions && Math.random() < 0.5;
        const swapCand = useOppSwap ? `${oppGlyph2} ${oppGlyph1}` : `${targetGlyph2} ${targetGlyph1}`;
        if (swapCand !== correctKana) {
          optionsSet.add(swapCand);
        }
      }

      // Pengecoh 2 & 3: Kombinasi kembar
      if (wantMixedOptions) {
        if (`${oppGlyph1} ${oppGlyph1}` !== correctKana) optionsSet.add(`${oppGlyph1} ${oppGlyph1}`);
        if (`${targetGlyph1} ${targetGlyph1}` !== correctKana && optionsSet.size < 4) {
          optionsSet.add(`${targetGlyph1} ${targetGlyph1}`);
        }
      } else {
        optionsSet.add(`${targetGlyph1} ${targetGlyph1}`);
        optionsSet.add(`${targetGlyph2} ${targetGlyph2}`);
      }

      // Lengkapi hingga 4 opsi unik menggunakan huruf-huruf dari pool yang sama
      let attempts = 0;
      while (optionsSet.size < 4 && attempts < 100) {
        attempts++;
        const r1 = pool[Math.floor(Math.random() * pool.length)];
        const r2 = pool[Math.floor(Math.random() * pool.length)];
        const useHiraOpt = wantMixedOptions ? (optionsSet.size % 2 === 1 ? !isHira : isHira) : isHira;
        const cand = useHiraOpt ? `${r1.h} ${r2.h}` : `${r1.k} ${r2.k}`;
        const sameTargetSound = (r1.ro === l1.ro && r2.ro === l2.ro);
        if (cand !== correctKana && !(sameTargetSound && useHiraOpt === isHira)) {
          optionsSet.add(cand);
        }
      }

      // Fallback jika huruf unik di tahap awal masih terbatas (misal Halaman 1 cuma 'a' dan 'i')
      const fallbackLetters = [
        { h: 'あ', k: 'ア', ro: 'a' }, { h: 'い', k: 'イ', ro: 'i' }, { h: 'う', k: 'ウ', ro: 'u' },
        { h: 'え', k: 'エ', ro: 'e' }, { h: 'お', k: 'オ', ro: 'o' }
      ];
      while (optionsSet.size < 4) {
        const r1 = fallbackLetters[Math.floor(Math.random() * fallbackLetters.length)];
        const r2 = fallbackLetters[Math.floor(Math.random() * fallbackLetters.length)];
        const useHiraOpt = wantMixedOptions ? (optionsSet.size % 2 === 1 ? !isHira : isHira) : isHira;
        const cand = useHiraOpt ? `${r1.h} ${r2.h}` : `${r1.k} ${r2.k}`;
        const sameTargetSound = (r1.ro === l1.ro && r2.ro === l2.ro);
        if (cand !== correctKana && !(sameTargetSound && useHiraOpt === isHira)) {
          optionsSet.add(cand);
        }
      }

      const options = this.shuffleArray(Array.from(optionsSet).slice(0, 4));
      // Hanya tampilkan perintah Hiragana/Katakana jika soal atau jawaban memuat campuran keduanya
      const showScriptDirective = canBeDistinctScript && this.hasMixedKanaScript([correctRo, ...options]);

      return {
        modelType: 1,
        subType: 'ro2kana',
        instruction: 'PILIH KARTU KANA:',
        displayHtml: `
          <div class="exam-combo-row" style="font-size:32px; font-weight:900; color:#fff; letter-spacing:1.5px;">
            ( ${correctRo} )
          </div>
          ${showScriptDirective ? this.buildScriptBadgeHtml(isHira) : ''}
        `,
        options: options,
        correctAnswer: correctKana,
        showScriptDirective: showScriptDirective
      };
    }
  },

  /** MODEL 2: Benar atau Salah (True / False) */
  generateQ2_TrueFalse: function (primaryPool, secondaryPool) {
    const l1 = primaryPool[Math.floor(Math.random() * primaryPool.length)];
    const l2 = secondaryPool[Math.floor(Math.random() * secondaryPool.length)];

    const comboMode = Math.floor(Math.random() * 4);
    const isHira1 = comboMode === 0 || comboMode === 2;
    const isHira2 = comboMode === 0 || comboMode === 3;

    const g1 = isHira1 ? l1.h : l1.k;
    const g2 = isHira2 ? l2.h : l2.k;

    const actualRo = `${l1.ro} - ${l2.ro}`;
    const isClaimTrue = Math.random() >= 0.5;

    let claimRo = actualRo;
    if (!isClaimTrue) {
      // Buat klaim yang salah
      const distractorLetter = secondaryPool.find(x => x.ro !== l2.ro) || { ro: "o" };
      claimRo = `${l1.ro} - ${distractorLetter.ro}`;
      if (claimRo === actualRo) claimRo = `${distractorLetter.ro} - ${l1.ro}`;
    }

    return {
      modelType: 2,
      instruction: 'CEK BACAAN:',
      displayHtml: `
        <div class="exam-combo-row">
          <span class="${isHira1 ? 'k-char-hira' : 'k-char-kata'}">${g1}</span>
          <span class="exam-combo-gap"></span>
          <span class="${isHira2 ? 'k-char-hira' : 'k-char-kata'}">${g2}</span>
        </div>
        <div style="font-size:16px; font-weight:900; color:var(--kata-color); margin-top:8px;">
          Dibaca: "<b>${claimRo}</b>"
        </div>
      `,
      isClaimTrue: isClaimTrue
    };
  },

  /** MODEL 3: Match Pairs Kembar */
  generateQ3_MatchPairs: function (primaryPool, secondaryPool) {
    const canPair = l => l && l.ro && l.h !== l.k;
    const dedupe = (list) => {
      const map = new Map();
      (list || []).forEach(l => {
        if (canPair(l) && !map.has(l.ro)) map.set(l.ro, l);
      });
      return Array.from(map.values());
    };

    const primaryUnique = this.shuffleArray(dedupe(primaryPool));
    const primaryRoSet = new Set(primaryUnique.map(l => l.ro));
    const secondaryUnique = this.shuffleArray(
      dedupe(secondaryPool).filter(l => !primaryRoSet.has(l.ro))
    );

    // Konfigurasi jumlah pasangan:
    // Tahap 1: 3 pasang (6 kotak dalam format 3x2 grid)
    // Tahap 2 ke atas / Placement: 4 pasang (8 kotak dalam format 4x2 grid)
    const targetPairs = (this.currentStageId === 1 && !this.isPlacementMode) ? 3 : 4;

    const selectedLetters = [];
    const maxFromPrimary = secondaryUnique.length > 0
      ? Math.max(1, targetPairs - Math.min(2, secondaryUnique.length))
      : targetPairs;

    for (let i = 0; i < Math.min(maxFromPrimary, primaryUnique.length); i++) {
      selectedLetters.push(primaryUnique[i]);
    }
    for (let i = 0; i < secondaryUnique.length && selectedLetters.length < targetPairs; i++) {
      selectedLetters.push(secondaryUnique[i]);
    }
    for (let i = maxFromPrimary; i < primaryUnique.length && selectedLetters.length < targetPairs; i++) {
      selectedLetters.push(primaryUnique[i]);
    }
    const combinedUnique = [...primaryUnique, ...secondaryUnique];
    while (selectedLetters.length < targetPairs && combinedUnique.length > 0) {
      selectedLetters.push(combinedUnique[Math.floor(Math.random() * combinedUnique.length)]);
    }

    const cards = [];
    selectedLetters.forEach((letter, pairIdx) => {
      // Kartu Hiragana
      cards.push({
        id: `h-${pairIdx}`,
        ro: letter.ro,
        glyph: letter.h,
        type: 'hira',
        matched: false,
        missed: false
      });
      // Kartu Katakana
      cards.push({
        id: `k-${pairIdx}`,
        ro: letter.ro,
        glyph: letter.k,
        type: 'kata',
        matched: false,
        missed: false
      });
    });

    const totalPairs = selectedLetters.length;
    const totalCards = cards.length;

    return {
      modelType: 3,
      instruction: `COCOKKAN ${totalPairs} PASANG:`,
      cards: this.shuffleArray(cards),
      totalPairs: totalPairs,
      matchedPairsCount: 0,
      hadMistake: false
    };
  },

  /** MODEL 4: Sortir Keranjang (Hiragana vs Katakana) */
  generateQ4_BasketSort: function (primaryPool, secondaryPool) {
    const letter = primaryPool[Math.floor(Math.random() * primaryPool.length)];
    const isHira = Math.random() >= 0.5;
    const glyph = isHira ? letter.h : letter.k;

    return {
      modelType: 4,
      instruction: 'TERMASUK AKSARA APA?',
      glyph: glyph,
      isHira: isHira,
      correctBasket: isHira ? 'hira' : 'kata'
    };
  },

  /** MODEL 5: Tebak Dengar Suara */
  generateQ5_AudioKana: function (primaryPool, secondaryPool) {
    const target = primaryPool[Math.floor(Math.random() * primaryPool.length)];
    const isHira = Math.random() >= 0.5;
    const glyph = isHira ? target.h : target.k;
    const canBeDistinctScript = target.h !== target.k;
    const wantMixed = canBeDistinctScript && (Math.random() < 0.5);

    const poolSource = (secondaryPool && secondaryPool.length > 0) ? secondaryPool : primaryPool;
    const distractorList = this.shuffleArray(poolSource.filter(l => l.ro !== target.ro));

    const optionsSet = new Set([glyph]);
    if (wantMixed) {
      const oppGlyph = isHira ? target.k : target.h;
      if (oppGlyph !== glyph) optionsSet.add(oppGlyph);
    }

    for (let i = 0; i < distractorList.length && optionsSet.size < 4; i++) {
      const l = distractorList[i];
      const useHiraOpt = wantMixed ? (optionsSet.size % 2 === 1 ? !isHira : isHira) : isHira;
      const cand = useHiraOpt ? l.h : l.k;
      if (cand !== glyph) optionsSet.add(cand);
    }

    const fallbackLetters = [
      { h: 'あ', k: 'ア', ro: 'a' }, { h: 'い', k: 'イ', ro: 'i' }, { h: 'う', k: 'ウ', ro: 'u' },
      { h: 'え', k: 'エ', ro: 'e' }, { h: 'お', k: 'オ', ro: 'o' }
    ];
    for (let i = 0; i < fallbackLetters.length && optionsSet.size < 4; i++) {
      const fl = fallbackLetters[i];
      if (fl.ro === target.ro) continue;
      const useHiraOpt = wantMixed ? (optionsSet.size % 2 === 1 ? !isHira : isHira) : isHira;
      const cand = useHiraOpt ? fl.h : fl.k;
      if (cand !== glyph) optionsSet.add(cand);
    }

    const options = this.shuffleArray(Array.from(optionsSet).slice(0, 4));
    const showScriptDirective = canBeDistinctScript && this.hasMixedKanaScript(options);

    return {
      modelType: 5,
      instruction: 'PILIH HURUFNYA:',
      isHira: isHira,
      showScriptDirective: showScriptDirective,
      audioText: target.h,
      glyph: glyph,
      options: options,
      correctAnswer: glyph
    };
  },

  getUnlockedWordCharsSet: function (stageId, maxPageId) {
    const set = new Set();
    if (typeof KANA_STAGES === 'undefined' || !Array.isArray(KANA_STAGES)) return set;
    for (const s of KANA_STAGES) {
      if (s.stageId < stageId) {
        (s.allLetters || []).forEach(l => { set.add(l.h); set.add(l.k); });
        (s.pages || []).forEach(p => (p.letters || []).forEach(l => { set.add(l.h); set.add(l.k); }));
      } else if (s.stageId === stageId) {
        for (const p of (s.pages || [])) {
          (p.letters || []).forEach(l => { set.add(l.h); set.add(l.k); });
          if (maxPageId && p.pageId >= maxPageId) break;
        }
      }
    }
    return set;
  },

  pickStageWord: function (stageId, opts) {
    const allWords = (typeof KANA_STAGE_WORDS !== 'undefined' && KANA_STAGE_WORDS[stageId])
      ? KANA_STAGE_WORDS[stageId]
      : (typeof KANA_STAGE_WORDS !== 'undefined' ? KANA_STAGE_WORDS[1] : []);

    const maxPageId = opts && opts.maxPageId ? opts.maxPageId : null;
    const usedWords = opts && opts.usedWords ? opts.usedWords : null;

    let eligible = allWords.filter(w => {
      if (!w || !w.ro) return false;
      if (maxPageId && w.minPage && w.minPage > maxPageId) return false;
      return true;
    });

    // Untuk Tahap 1-9 (46 huruf dasar), pastikan tidak membocorkan huruf halaman berikutnya
    if (maxPageId && stageId <= 9) {
      const unlockedChars = this.getUnlockedWordCharsSet(stageId, maxPageId);
      const strictEligible = eligible.filter(w => {
        const unitChars = (w.chars && w.chars.length > 0) ? w.chars : w.h.split('');
        return unitChars.every(ch => unlockedChars.has(ch));
      });
      if (strictEligible.length > 0) eligible = strictEligible;
    }

    if (eligible.length === 0) eligible = allWords;

    let candidates = eligible;
    if (usedWords && usedWords.size > 0) {
      const unused = eligible.filter(w => !usedWords.has(w.ro));
      if (unused.length > 0) {
        candidates = unused;
      } else {
        eligible.forEach(w => {
          if (w.ro !== this.lastPickedWordRo) usedWords.delete(w.ro);
        });
        const afterReset = eligible.filter(w => !usedWords.has(w.ro));
        if (afterReset.length > 0) candidates = afterReset;
      }
    }

    const chosen = candidates[Math.floor(Math.random() * candidates.length)] || {
      ro: "ai", h: "あい", k: "アイ", meaning: "Cinta / Kasih", chars: ["あ", "い"]
    };

    if (usedWords) usedWords.add(chosen.ro);
    this.lastPickedWordRo = chosen.ro;
    return chosen;
  },

  /** Memecah kata Kana menjadi unit mora/suku kata utuh (menjaga bunyi rangkap ゃ/ゅ/ょ tetap menyatu). */
  splitKanaUnits: function (str) {
    const s = String(str || '');
    const tokens = s.match(/[^\u3083\u3085\u3087\u30E3\u30E5\u30E7\u3041\u3043\u3045\u3047\u3049\u30A1\u30A3\u30A5\u30A7\u30A9][\u3083\u3085\u3087\u30E3\u30E5\u30E7\u3041\u3043\u3045\u3047\u3049\u30A1\u30A3\u30A5\u30A7\u30A9]?/g);
    return (tokens && tokens.length > 0) ? tokens : s.split('');
  },

  /** Membangun daftar huruf yang sudah dipelajari hingga tahap/halaman saat ini untuk pengecoh soal kata. */
  buildLearnedDistractorPool: function (stageId, maxPageId, extraPool) {
    const pool = [];
    const seen = new Set();
    const pushItem = (l) => {
      if (!l || (!l.h && !l.k)) return;
      const key = `${l.h}|${l.k}`;
      if (!seen.has(key)) {
        seen.add(key);
        pool.push(l);
      }
    };

    (extraPool || []).forEach(pushItem);

    if (typeof KANA_STAGES !== 'undefined' && Array.isArray(KANA_STAGES)) {
      for (const s of KANA_STAGES) {
        if (s.stageId < stageId) {
          (s.allLetters || []).forEach(pushItem);
          (s.pages || []).forEach(p => (p.letters || []).forEach(pushItem));
        } else if (s.stageId === stageId) {
          if (maxPageId) {
            for (const p of (s.pages || [])) {
              (p.letters || []).forEach(pushItem);
              if (p.pageId >= maxPageId) break;
            }
          } else {
            (s.allLetters || []).forEach(pushItem);
            (s.pages || []).forEach(p => (p.letters || []).forEach(pushItem));
          }
        }
      }
    }

    return pool;
  },

  /** Menyiapkan urutan seimbang Hiragana (true) dan Katakana (false) untuk soal Susun Kata dalam satu sesi. */
  buildBalancedScrambleScripts: function (count) {
    if (count <= 0) return [];
    const startHira = this.lastScrambleIsHira === null ? (Math.random() >= 0.5) : !this.lastScrambleIsHira;
    const flags = [];
    for (let i = 0; i < count; i++) {
      flags.push(i % 2 === 0 ? startHira : !startHira);
    }
    return this.shuffleArray(flags);
  },

  /** MODEL 6: Susun Balok Kata (Word Scramble) */
  generateQ6_WordScramble: function (stageId, opts) {
    const word = this.pickStageWord(stageId, opts);

    let isHira = (opts && typeof opts.isHira === 'boolean')
      ? opts.isHira
      : (this.lastScrambleIsHira === null ? Math.random() >= 0.5 : !this.lastScrambleIsHira);
    let targetKana = isHira ? word.h : word.k;

    // Jika kata memang eksklusif Katakana/Hiragana (mis. kata serapan コーヒー, シャツ), kunci aksaranya agar pengecoh konsisten
    if (this.hasKatakanaChar(targetKana) && !this.hasHiraganaChar(targetKana)) {
      isHira = false;
    } else if (this.hasHiraganaChar(targetKana) && !this.hasKatakanaChar(targetKana)) {
      isHira = true;
    }
    this.lastScrambleIsHira = isHira;

    const chars = (word.chars && word.chars.join('') === targetKana)
      ? [...word.chars]
      : this.splitKanaUnits(targetKana);

    // Minimal 5 balok pilihan di bawah (sekaligus menjamin selalu ada >= 1 huruf pengecoh)
    const minTotalTiles = Math.max(5, chars.length + 1);
    const neededDistractors = Math.max(1, minTotalTiles - chars.length);

    const maxPageId = opts && opts.maxPageId ? opts.maxPageId : null;
    const extraPool = opts && Array.isArray(opts.distractorPool) ? opts.distractorPool : [];
    const learnedPool = this.shuffleArray(this.buildLearnedDistractorPool(stageId, maxPageId, extraPool));

    const fallbackPool = this.shuffleArray([
      { h: 'あ', k: 'ア' }, { h: 'い', k: 'イ' }, { h: 'う', k: 'ウ' },
      { h: 'え', k: 'エ' }, { h: 'お', k: 'オ' }, { h: 'か', k: 'カ' },
      { h: 'き', k: 'キ' }, { h: 'く', k: 'ク' }, { h: 'け', k: 'ケ' },
      { h: 'こ', k: 'コ' }
    ]);

    const targetCharSet = new Set(chars);
    const distractorSet = new Set();
    const matchesScript = (ch) => {
      if (!ch || ch === 'っ' || ch === 'ッ' || ch === 'ー') return false;
      return isHira
        ? (this.hasHiraganaChar(ch) && !this.hasKatakanaChar(ch))
        : (this.hasKatakanaChar(ch) && !this.hasHiraganaChar(ch));
    };

    const fillDistractors = (sourcePool, allowTargetReuse) => {
      for (let i = 0; i < sourcePool.length && distractorSet.size < neededDistractors; i++) {
        const item = sourcePool[i];
        const cand = isHira ? item.h : item.k;
        if (!matchesScript(cand)) continue;
        if (!allowTargetReuse && targetCharSet.has(cand)) continue;
        if (!distractorSet.has(cand)) {
          distractorSet.add(cand);
        }
      }
    };

    fillDistractors(learnedPool, false);
    fillDistractors(fallbackPool, false);
    if (distractorSet.size < neededDistractors) {
      fillDistractors(learnedPool, true);
      fillDistractors(fallbackPool, true);
    }

    const combinedTiles = [...chars, ...Array.from(distractorSet).slice(0, neededDistractors)];
    let scrambled = this.shuffleArray(combinedTiles);
    for (let attempt = 0; attempt < 12; attempt++) {
      const startsWithAnswer = scrambled.slice(0, chars.length).join('') === targetKana;
      if (!startsWithAnswer) break;
      scrambled = this.shuffleArray(combinedTiles);
    }

    return {
      modelType: 6,
      instruction: 'SUSUN HURUFNYA:',
      isHira: isHira,
      wordRo: word.ro,
      meaning: word.meaning,
      targetKana: targetKana,
      targetChars: chars,
      scrambledTiles: scrambled.map((c, i) => ({ id: i, char: c, used: false })),
      slots: new Array(chars.length).fill(null),
      locked: false
    };
  },

  /** MODEL 7: Lengkapi Huruf yang Hilang (Fill in the Blank) */
  generateQ7_FillBlank: function (stageId, secondaryPool, opts) {
    const word = this.pickStageWord(stageId, opts);

    const chars = (word.chars && word.chars.length > 0) ? [...word.chars] : word.h.split('');
    const blankIdx = Math.floor(Math.random() * chars.length);
    const correctChar = chars[blankIdx];

    const isWordKata = this.hasKatakanaChar(chars.join('')) && !this.hasHiraganaChar(chars.join(''));
    const pool = this.shuffleArray((secondaryPool && secondaryPool.length > 0) ? secondaryPool : []);

    const optionsSet = new Set([correctChar]);
    for (let i = 0; i < pool.length && optionsSet.size < 4; i++) {
      const cand = isWordKata ? pool[i].k : pool[i].h;
      if (cand && cand !== correctChar) {
        optionsSet.add(cand);
      }
    }

    const fallbackLetters = [
      { h: 'あ', k: 'ア' }, { h: 'い', k: 'イ' }, { h: 'う', k: 'ウ' },
      { h: 'え', k: 'エ' }, { h: 'お', k: 'オ' }
    ];
    for (let i = 0; i < fallbackLetters.length && optionsSet.size < 4; i++) {
      const cand = isWordKata ? fallbackLetters[i].k : fallbackLetters[i].h;
      if (cand !== correctChar) optionsSet.add(cand);
    }

    const options = this.shuffleArray(Array.from(optionsSet).slice(0, 4));

    return {
      modelType: 7,
      instruction: 'ISI YANG KOSONG:',
      chars: chars,
      blankIdx: blankIdx,
      meaning: word.meaning,
      wordRo: word.ro,
      options: options,
      correctAnswer: correctChar
    };
  },

  /** MODEL 8: Time Attack (Ketuk Kilat Berwaktu) */
  generateQ8_TimeAttack: function (primaryPool, secondaryPool) {
    const targetLetter = primaryPool[Math.floor(Math.random() * primaryPool.length)];
    const distractorLetters = this.shuffleArray(secondaryPool.filter(l => l.ro !== targetLetter.ro));

    // 3 kartu target (kombinasi Hiragana dan Katakana)
    const targetCards = [
      { char: targetLetter.h, isTarget: true, popped: false },
      { char: targetLetter.k, isTarget: true, popped: false },
      { char: targetLetter.h, isTarget: true, popped: false }
    ];

    // 3 kartu pengecoh
    const distractorCards = [
      { char: (distractorLetters[0] || targetLetter).h, isTarget: false, popped: false },
      { char: (distractorLetters[1] || targetLetter).k, isTarget: false, popped: false },
      { char: (distractorLetters[2] || targetLetter).h, isTarget: false, popped: false }
    ];

    const cards = this.shuffleArray([...targetCards, ...distractorCards]);

    return {
      modelType: 8,
      instruction: '',
      targetRo: targetLetter.ro,
      targetHira: targetLetter.h,
      targetKata: targetLetter.k,
      cards: cards,
      totalTargets: 3,
      poppedTargetsCount: 0
    };
  },

  // -------------------------------------------------------------------------
  // PLACEMENT TEST ENGINE (UJIAN LOMPAT LEVEL GERBANG N5 - 30 SOAL)
  // -------------------------------------------------------------------------
  setupPlacementModeUI: function () {
    const stageBadge = document.getElementById('nav-stage-badge');
    if (stageBadge) {
      stageBadge.textContent = 'PLACEMENT';
      stageBadge.className = 'nav-stage-badge placement-badge';
    }
    const titleMain = document.querySelector('.nav-title-text') || document.querySelector('.nav-title-main span:first-child');
    if (titleMain) {
      titleMain.textContent = 'Ujian Lompat Gerbang N5';
    }
    const progText = document.getElementById('nav-progress-text');
    if (progText) {
      progText.textContent = 'Tes 30 Soal';
    }
    const pageNav = document.querySelector('.page-nav-bar');
    if (pageNav) pageNav.style.display = 'none';
    const headerGrid = document.getElementById('iqra-header-grid');
    if (headerGrid) headerGrid.style.display = 'none';
    const sheetCard = document.querySelector('.iqra-sheet-card');
    if (sheetCard) sheetCard.style.display = 'none';

    const homeBtn = document.querySelector('.btn-nav-icon');
    if (homeBtn) {
      homeBtn.href = '../../index.html?portal=1';
      homeBtn.title = 'Kembali ke Gerbang Utama';
    }
    try {
      window.scrollTo(0, 0);
    } catch (e) {}
  },

  getAllMasterLetters: function () {
    const letters = [];
    if (typeof KANA_STAGES !== 'undefined') {
      KANA_STAGES.forEach(s => {
        if (s.allLetters) {
          s.allLetters.forEach(l => {
            if (!letters.some(existing => existing.h === l.h && existing.k === l.k)) {
              letters.push(l);
            }
          });
        }
      });
    }
    return letters.length > 0 ? letters : (this.getCurrentStage().allLetters || []);
  },

  getAllMasterWords: function () {
    const words = [];
    if (typeof KANA_STAGE_WORDS !== 'undefined') {
      Object.values(KANA_STAGE_WORDS).forEach(list => {
        if (Array.isArray(list)) {
          list.forEach(w => words.push(w));
        }
      });
    }
    return words.length > 0 ? words : (KANA_STAGE_WORDS[1] || []);
  },

  renderPlacementIntro: function () {
    const container = document.getElementById('exam-section-card');
    if (!container) return;

    this.examActive = false;
    container.innerHTML = `
      <div class="exam-intro-content placement-intro">
        <div class="exam-badge-icon" style="font-size:38px;">⚡⛩️</div>
        <h2 class="exam-title-text" style="font-size:20px; color:var(--kata-color);">Ujian Lompat Gerbang N5 (Placement Test)</h2>
        <div class="placement-target-chip">🎯 Target Kelulusan: ≥ 25 dari 30 Soal Benar</div>
        <p class="exam-desc-text" style="max-width:540px; margin:0 auto; line-height:1.5;">
          Ujian penempatan komprehensif ini menguji penguasaan aksara <b>Hiragana & Katakana</b> (Vokal, Konsonan Tulen, Dakuten, Sokuon & Yōon) menggunakan <b>8 model soal interaktif</b>.<br>
          Bila Anda berhasil lulus, <b>Gerbang Ekspedisi JLPT N5 akan langsung terbuka secara permanen!</b>
        </p>
        <div class="placement-specs-grid">
          <div class="p-spec-pill"><span>⚡</span> 30 Soal</div>
          <div class="p-spec-pill"><span>⚔️</span> 8 Model Soal Interaktif</div>
          <div class="p-spec-pill"><span>🏆</span> Aksara Lengkap</div>
          <div class="p-spec-pill"><span>🔓</span> Buka Gerbang N5</div>
        </div>
        <div style="margin-top:14px;">
          <button type="button" class="btn-start-exam gold" style="font-size:15px; padding:13px 28px;" onclick="KanaApp.startPlacementExam()">
            <span>⚔️</span> <span>Mulai Ujian 30 Soal Sekarang</span>
          </button>
        </div>
      </div>
    `;
  },

  startPlacementExam: function () {
    this.stopAutoPlay();
    if (this.timeAttackTimer) {
      window.clearTimeout(this.timeAttackTimer);
      this.timeAttackTimer = null;
    }

    this.examActive = true;
    this.examIsFinal = true;
    this.examIdx = 0;
    this.examScore = 0;
    this.examStreak = 0;
    this.matchFirstCardIdx = null;
    this.matchLocked = false;

    this.examRequiredScore = 25; // Target: >= 25 benar dari 30 soal
    const totalQuestions = 30;
    this.examActiveModels = [1, 2, 3, 4, 5, 6, 7, 8];

    const masterLetters = this.getAllMasterLetters();

    // Distribusikan ke-8 model secara merata dalam 30 soal
    const modelSequence = [];
    for (let i = 0; i < totalQuestions; i++) {
      modelSequence.push((i % 8) + 1);
    }
    // Acak urutan model agar dinamis
    for (let i = modelSequence.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [modelSequence[i], modelSequence[j]] = [modelSequence[j], modelSequence[i]];
    }

    this.examQuestions = [];
    const sessionUsedWords = new Set();
    const placementScrambleScripts = this.buildBalancedScrambleScripts(
      modelSequence.filter(m => m === 6).length
    );
    let placementScrambleIdx = 0;

    for (let i = 0; i < totalQuestions; i++) {
      const modelType = modelSequence[i];
      let q = null;
      const randomStageId = Math.floor(Math.random() * (KANA_STAGES.length || 12)) + 1;

      switch (modelType) {
        case 1:
          q = this.generateQ1_Reflex(masterLetters, masterLetters);
          break;
        case 2:
          q = this.generateQ2_TrueFalse(masterLetters, masterLetters);
          break;
        case 3:
          q = this.generateQ3_MatchPairs(masterLetters, masterLetters);
          break;
        case 4:
          q = this.generateQ4_BasketSort(masterLetters, masterLetters);
          break;
        case 5:
          q = this.generateQ5_AudioKana(masterLetters, masterLetters);
          break;
        case 6: {
          const scrambleIsHira = placementScrambleScripts[placementScrambleIdx++];
          q = this.generateQ6_WordScramble(randomStageId, {
            usedWords: sessionUsedWords,
            distractorPool: masterLetters,
            isHira: scrambleIsHira
          });
          break;
        }
        case 7:
          q = this.generateQ7_FillBlank(randomStageId, masterLetters, { usedWords: sessionUsedWords });
          break;
        case 8:
          q = this.generateQ8_TimeAttack(masterLetters, masterLetters);
          break;
        default:
          q = this.generateQ1_Reflex(masterLetters, masterLetters);
      }

      this.examQuestions.push(q);
    }

    this.renderExamQuestion();
  },

  // -------------------------------------------------------------------------
  // GENERATE SOAL UTAMA
  // -------------------------------------------------------------------------
  startExam: function (isFinal) {
    this.stopAutoPlay();
    if (this.timeAttackTimer) {
      window.clearTimeout(this.timeAttackTimer);
      this.timeAttackTimer = null;
    }

    this.examActive = true;
    this.examIsFinal = isFinal;
    this.examIdx = 0;
    this.examScore = 0;
    this.examStreak = 0;
    this.matchFirstCardIdx = null;
    this.matchLocked = false;

    const config = this.getExamConfig(isFinal);
    this.examRequiredScore = config.requiredScore;
    const totalQuestions = config.totalQuestions;
    this.examActiveModels = config.activeModels;

    const pools = this.getCumulativePools();
    const activePool = isFinal ? pools.stageAll : pools.pageLetters;
    const reviewPool = isFinal ? pools.priorStages : pools.allPriorLearned;
    const combinedPool = [...activePool, ...reviewPool];

    // Distribusikan ~70% fokus materi aktif & ~30% penguatan dari materi sebelumnya
    const isReviewSlot = new Array(totalQuestions).fill(false);
    if (reviewPool.length > 0) {
      const reviewCount = Math.max(1, Math.floor(totalQuestions * 0.3));
      for (let r = 0; r < reviewCount; r++) isReviewSlot[r] = true;
    }
    const reviewFlags = this.shuffleArray(isReviewSlot);

    this.examQuestions = [];
    const sessionUsedWords = new Set();

    // Tentukan model untuk sesi ini:
    // - Tahap 1-2 (!isFinal): 1 model tunggal per 5 soal, berganti tiap mengulang/refresh
    // - Tahap 3+ (!isFinal): 2 model acak (5 soal per model, diacak urutannya) & keduanya selalu berganti tiap mengulang/refresh
    let sessionModelSequence = null;
    if (!isFinal) {
      const isEarlyStage = this.currentStageId <= 2;
      if (isEarlyStage) {
        const prevEarly = this.loadLastPenguatanModels(true)[0];
        let candidatePool = [...this.examActiveModels];
        if (prevEarly && candidatePool.length > 1) {
          const filtered = candidatePool.filter(m => m !== prevEarly);
          if (filtered.length > 0) candidatePool = filtered;
        }
        const picked = candidatePool[Math.floor(Math.random() * candidatePool.length)];
        this.saveLastPenguatanModels(true, [picked]);
        sessionModelSequence = new Array(totalQuestions).fill(picked);
      } else {
        const chosenPair = this.examActiveModels.slice(0, 2);
        this.saveLastPenguatanModels(false, chosenPair);
        const balanced = [];
        for (let qIdx = 0; qIdx < totalQuestions; qIdx++) {
          balanced.push(chosenPair[qIdx % chosenPair.length]);
        }
        sessionModelSequence = this.shuffleArray(balanced);
      }
    }

    const totalQ6Count = !isFinal
      ? sessionModelSequence.filter(m => m === 6).length
      : Array.from({ length: totalQuestions }, (_, idx) => this.examActiveModels[idx % this.examActiveModels.length]).filter(m => m === 6).length;
    const examScrambleScripts = this.buildBalancedScrambleScripts(totalQ6Count);
    let examScrambleIdx = 0;

    for (let i = 0; i < totalQuestions; i++) {
      // Jika Penguatan: pakai urutan model sesi; Jika Ujian Naik Tahap: distribusikan semua model aktif
      const modelType = !isFinal
        ? sessionModelSequence[i]
        : this.examActiveModels[i % this.examActiveModels.length];

      const useReviewFocus = reviewFlags[i] && reviewPool.length > 0;
      const qPrimary = useReviewFocus ? reviewPool : activePool;
      const qSecondary = combinedPool.length > 0 ? combinedPool : activePool;
      const wordStageId = (useReviewFocus && this.currentStageId > 1)
        ? Math.floor(Math.random() * (this.currentStageId - 1)) + 1
        : this.currentStageId;
      const wordOpts = {
        maxPageId: (!isFinal && wordStageId === this.currentStageId) ? this.currentPageId : null,
        usedWords: sessionUsedWords
      };

      let q = null;

      switch (modelType) {
        case 1:
          q = this.generateQ1_Reflex(qPrimary, qSecondary);
          break;
        case 2:
          q = this.generateQ2_TrueFalse(qPrimary, qSecondary);
          break;
        case 3:
          q = this.generateQ3_MatchPairs(qPrimary, qSecondary);
          break;
        case 4:
          q = this.generateQ4_BasketSort(qPrimary, qSecondary);
          break;
        case 5:
          q = this.generateQ5_AudioKana(qPrimary, qSecondary);
          break;
        case 6:
          q = this.generateQ6_WordScramble(wordStageId, {
            ...wordOpts,
            distractorPool: qSecondary,
            isHira: examScrambleScripts[examScrambleIdx++]
          });
          break;
        case 7:
          q = this.generateQ7_FillBlank(wordStageId, qSecondary, wordOpts);
          break;
        case 8:
          q = this.generateQ8_TimeAttack(qPrimary, qSecondary);
          break;
        default:
          q = this.generateQ1_Reflex(qPrimary, qSecondary);
      }

      this.examQuestions.push(q);
    }

    this.renderExamQuestion();
  },

  getModelName: function (modelType) {
    switch (modelType) {
      case 1: return "Refleks Cepat";
      case 2: return "Benar / Salah";
      case 3: return "Pasang Kembar";
      case 4: return "Sortir Aksara";
      case 5: return "Tebak Suara";
      case 6: return "Susun Kata";
      case 7: return "Lengkapi Kata";
      case 8: return "Time Attack!";
      default: return "Latihan";
    }
  },

  generateComboOptions: function (l1, l2, pool) {
    const correct = `${l1.ro} - ${l2.ro}`;
    const optionsSet = new Set([correct]);

    if (l1.ro !== l2.ro) {
      optionsSet.add(`${l2.ro} - ${l1.ro}`);
    }

    optionsSet.add(`${l1.ro} - ${l1.ro}`);
    optionsSet.add(`${l2.ro} - ${l2.ro}`);

    const roList = (pool && pool.length > 0) ? pool.map(x => x.ro) : [l1.ro, l2.ro];

    let attempts = 0;
    while (optionsSet.size < 4 && attempts < 100) {
      attempts++;
      const rA = roList[Math.floor(Math.random() * roList.length)];
      const rB = roList[Math.floor(Math.random() * roList.length)];
      const cand = `${rA} - ${rB}`;
      if (cand !== correct) {
        optionsSet.add(cand);
      }
    }

    const fallbackRomaji = ["a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so"];
    while (optionsSet.size < 4) {
      const rA = fallbackRomaji[Math.floor(Math.random() * fallbackRomaji.length)];
      const rB = fallbackRomaji[Math.floor(Math.random() * fallbackRomaji.length)];
      optionsSet.add(`${rA} - ${rB}`);
    }

    return Array.from(optionsSet).slice(0, 4);
  },

  shuffleArray: function (arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  },

  // -------------------------------------------------------------------------
  // RENDER SOAL BERDASARKAN MODEL
  // -------------------------------------------------------------------------
  renderExamQuestion: function () {
    const container = document.getElementById('exam-section-card');
    if (!container || !this.examQuestions[this.examIdx]) return;

    if (this.timeAttackTimer) {
      window.clearTimeout(this.timeAttackTimer);
      this.timeAttackTimer = null;
    }

    const q = this.examQuestions[this.examIdx];
    const totalQ = this.examQuestions.length;
    const progressPercent = ((this.examIdx + 1) / totalQ) * 100;
    const isGold = this.examIsFinal;

    let contentHtml = '';

    // HEADER PROGRESS UMUM
    const headerHtml = `
      <div class="exam-active-panel">
        <div class="exam-header-group">
          <div class="exam-progress-bar-wrap">
            <div class="exam-progress-fill ${isGold ? 'gold' : ''}" style="width: ${progressPercent}%;"></div>
          </div>

          <div class="exam-meta-bar">
            <span class="exam-meta-left" style="color: ${isGold ? 'var(--kata-color)' : 'var(--hira-color)'};">
              SOAL ${this.examIdx + 1} / ${totalQ}
            </span>
            <span class="exam-model-badge">
              ${this.getModelName(q.modelType)}
            </span>
            <span class="exam-meta-right" style="color: var(--text-dim); font-size: 11px;">
              Lulus: ≥ ${this.examRequiredScore}
            </span>
          </div>

          ${this.examStreak >= 2 ? `
            <span class="exam-streak-pill">
              🔥 ${this.examStreak} COMBO
            </span>
          ` : ''}
        </div>

        ${q.instruction ? `
          <div style="font-size: 12px; font-weight: 800; color: #fff; letter-spacing: 0.5px;">
            ${q.instruction}
          </div>
        ` : ''}
    `;

    // DISPATCH CONTENT BERDASARKAN MODEL
    switch (q.modelType) {
      case 1:
        contentHtml = this.renderContentQ1(q);
        break;
      case 2:
        contentHtml = this.renderContentQ2(q);
        break;
      case 3:
        contentHtml = this.renderContentQ3(q);
        break;
      case 4:
        contentHtml = this.renderContentQ4(q);
        break;
      case 5:
        contentHtml = this.renderContentQ5(q);
        break;
      case 6:
        contentHtml = this.renderContentQ6(q);
        break;
      case 7:
        contentHtml = this.renderContentQ7(q);
        break;
      case 8:
        contentHtml = this.renderContentQ8(q);
        break;
      default:
        contentHtml = this.renderContentQ1(q);
    }

    container.innerHTML = headerHtml + contentHtml + `</div>`;

    // Pasca-render aksi khusus (seperti putar audio atau timer)
    if (q.modelType === 5) {
      this.speakSingle(q.audioText);
    } else if (q.modelType === 8) {
      this.startTimeAttackCountdown();
    }
  },

  // 1. CONTENT MODEL 1: REFLEKS TEBAK
  renderContentQ1: function (q) {
    return `
      <div class="exam-question-glyph">
        ${q.displayHtml}
      </div>

      <div class="exam-options-grid" id="exam-options-grid">
        ${q.options.map((opt, idx) => `
          <button type="button" class="exam-opt-btn" onclick="KanaApp.submitAnswerQ1('${opt}', this)" data-idx="${idx + 1}">
            <span class="key-hint">${idx + 1}</span>
            <span>${opt}</span>
          </button>
        `).join('')}
      </div>
    `;
  },

  submitAnswerQ1: function (selectedOpt, btnEl) {
    const q = this.examQuestions[this.examIdx];
    const isCorrect = selectedOpt === q.correctAnswer;
    this.handleGeneralAnswer(isCorrect, btnEl, () => {
      document.querySelectorAll('#exam-options-grid .exam-opt-btn').forEach(b => {
        if (b.textContent.replace(/[0-9]/g, '').trim() === q.correctAnswer) {
          b.classList.add('correct');
        }
      });
    });
  },

  // 2. CONTENT MODEL 2: BENAR ATAU SALAH
  renderContentQ2: function (q) {
    return `
      <div class="exam-question-glyph">
        ${q.displayHtml}
      </div>

      <div class="tf-options-grid" id="tf-options-grid">
        <button type="button" class="btn-tf true-opt" onclick="KanaApp.submitAnswerQ2(true, this)">
          <span>✓</span> <span>BENAR</span>
        </button>
        <button type="button" class="btn-tf false-opt" onclick="KanaApp.submitAnswerQ2(false, this)">
          <span>✗</span> <span>SALAH</span>
        </button>
      </div>
    `;
  },

  submitAnswerQ2: function (userChoice, btnEl) {
    const q = this.examQuestions[this.examIdx];
    const isCorrect = userChoice === q.isClaimTrue;
    this.handleGeneralAnswer(isCorrect, btnEl);
  },

  // 3. CONTENT MODEL 3: MATCH PAIRS
  renderContentQ3: function (q) {
    this.matchFirstCardIdx = null;
    this.matchLocked = false;
    const is8Cards = q.cards.length >= 8;
    return `
      <div class="match-pairs-arena">
        <div class="match-pairs-grid ${is8Cards ? 'grid-cols-4' : 'grid-cols-3'}" id="match-pairs-grid">
          ${q.cards.map((card, idx) => `
            <div class="match-pair-card ${card.missed ? 'missed' : (card.matched ? 'matched' : '')}" 
                 id="match-card-${idx}" 
                 onclick="KanaApp.tapMatchCard(${idx})">
              <span class="${card.type === 'hira' ? 'k-char-hira' : 'k-char-kata'}" style="font-size:34px;">
                ${card.glyph}
              </span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  tapMatchCard: function (cardIdx) {
    const q = this.examQuestions[this.examIdx];
    const card = q && q.cards ? q.cards[cardIdx] : null;
    if (this.matchLocked || !card || card.matched) return;

    const el = document.getElementById(`match-card-${cardIdx}`);

    if (this.matchFirstCardIdx === null) {
      // Pilih kartu pertama
      this.matchFirstCardIdx = cardIdx;
      if (el) el.classList.add('selected');
      return;
    }

    if (this.matchFirstCardIdx === cardIdx) {
      // Batal pilih kartu yang sama jika diklik ulang
      if (el) el.classList.remove('selected');
      this.matchFirstCardIdx = null;
      return;
    }

    const firstIdx = this.matchFirstCardIdx;
    const firstCard = q.cards[firstIdx];
    const firstEl = document.getElementById(`match-card-${firstIdx}`);

    // Jika pemain mengetuk kartu bertipe sama (misal sama-sama Hiragana atau sama-sama Katakana),
    // ganti kartu terpilih ke kartu baru secara halus tanpa menghukum salah
    if (firstCard.type === card.type) {
      if (firstEl) firstEl.classList.remove('selected');
      this.matchFirstCardIdx = cardIdx;
      if (el) el.classList.add('selected');
      return;
    }

    // Verifikasi pasangan: tipe berlawanan (Hiragana <-> Katakana) dan bunyi romaji sama
    const isMatch = (firstCard.ro === card.ro) && (firstCard.type !== card.type);

    if (isMatch) {
      firstCard.matched = true;
      card.matched = true;
      if (firstEl) {
        firstEl.classList.remove('selected');
        firstEl.classList.add('matched');
      }
      if (el) el.classList.add('matched');
      this.matchFirstCardIdx = null;
      q.matchedPairsCount++;

      this.playSFX('pop');
      const rect = el && el.getBoundingClientRect ? el.getBoundingClientRect() : null;
      if (rect) {
        this.triggerFXBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18, ['#34d399', '#6ee7b7', '#fbbf24', '#ffffff']);
      }

      if (q.matchedPairsCount >= q.totalPairs) {
        this.finishMatchPairsBoard(q, el, false);
      }
    } else {
      // Salah: sorot kartu pilihan pertama bersama kembaran sejatinya lalu hilangkan keduanya
      const trueTwinIdx = q.cards.findIndex((c, idx) =>
        idx !== firstIdx && !c.matched && c.ro === firstCard.ro && c.type !== firstCard.type
      );
      const trueTwinCard = trueTwinIdx !== -1 ? q.cards[trueTwinIdx] : null;
      const trueTwinEl = trueTwinIdx !== -1 ? document.getElementById(`match-card-${trueTwinIdx}`) : null;

      q.hadMistake = true;
      this.examStreak = 0;
      const streakPill = typeof document !== 'undefined' && document.querySelector ? document.querySelector('.exam-streak-pill') : null;
      if (streakPill) streakPill.style.display = 'none';

      firstCard.matched = true;
      firstCard.missed = true;
      if (trueTwinCard) {
        trueTwinCard.matched = true;
        trueTwinCard.missed = true;
      }
      q.matchedPairsCount++;
      this.matchFirstCardIdx = null;
      this.matchLocked = true;

      this.playSFX('wrong');
      const hintMsg = trueTwinCard
        ? `Pasangan ${firstCard.glyph} ↔ ${trueTwinCard.glyph}`
        : `Salah pasang (${firstCard.ro})`;
      this.showPraiseToast(false, trueTwinEl || el, hintMsg);

      if (el) el.classList.add('wrong');
      if (firstEl) {
        firstEl.classList.remove('selected');
        firstEl.classList.add('missed-reveal');
      }
      if (trueTwinEl) {
        trueTwinEl.classList.remove('selected');
        trueTwinEl.classList.add('missed-reveal');
      }

      window.setTimeout(() => {
        if (el) el.classList.remove('wrong', 'selected');
        if (firstEl) {
          firstEl.classList.remove('missed-reveal');
          firstEl.classList.add('missed');
        }
        if (trueTwinEl) {
          trueTwinEl.classList.remove('missed-reveal');
          trueTwinEl.classList.add('missed');
        }
        this.matchLocked = false;

        if (q.matchedPairsCount >= q.totalPairs) {
          this.finishMatchPairsBoard(q, trueTwinEl || el, true);
        }
      }, 650);
    }
  },

  finishMatchPairsBoard: function (q, targetEl, endedByMiss) {
    if (!q.hadMistake) {
      this.examScore++;
      this.examStreak++;
      this.playSFX('correct', this.examStreak);
      this.showPraiseToast(true, targetEl);
    } else {
      this.examStreak = 0;
      if (!endedByMiss) {
        this.showPraiseToast(false, targetEl, 'Selesai (tercatat salah 1+ pasang) 📝');
      }
    }
    window.setTimeout(() => this.advanceToNextQuestion(), endedByMiss ? 450 : 650);
  },

  // 4. CONTENT MODEL 4: SORTIR KERANJANG
  renderContentQ4: function (q) {
    return `
      <div class="basket-sort-arena">
        <div class="basket-item-display">
          <span class="${q.isHira ? 'k-char-hira' : 'k-char-kata'}">${q.glyph}</span>
        </div>

        <div class="baskets-row" id="baskets-row">
          <button type="button" class="basket-btn hira-basket" onclick="KanaApp.submitAnswerQ4('hira', this)">
            <span style="font-size:24px;">🔵</span>
            <span>HIRAGANA</span>
          </button>
          <button type="button" class="basket-btn kata-basket" onclick="KanaApp.submitAnswerQ4('kata', this)">
            <span style="font-size:24px;">🟡</span>
            <span>KATAKANA</span>
          </button>
        </div>
      </div>
    `;
  },

  submitAnswerQ4: function (chosenBasket, btnEl) {
    const q = this.examQuestions[this.examIdx];
    const isCorrect = chosenBasket === q.correctBasket;
    this.handleGeneralAnswer(isCorrect, btnEl);
  },

  // 5. CONTENT MODEL 5: TEBAK DENGAR SUARA
  renderContentQ5: function (q) {
    return `
      <div style="display:flex; flex-direction:column; align-items:center; gap:8px;">
        <button type="button" class="audio-play-prompt-btn" onclick="KanaApp.speakSingle('${q.audioText}')">
          <span>🔊</span> <span>Putar Ulang</span>
        </button>
        ${q.showScriptDirective ? this.buildScriptBadgeHtml(q.isHira) : ''}
      </div>

      <div class="exam-options-grid" id="exam-options-grid">
        ${q.options.map((opt, idx) => `
          <button type="button" class="exam-opt-btn" onclick="KanaApp.submitAnswerQ5('${opt}', this)" data-idx="${idx + 1}">
            <span class="key-hint">${idx + 1}</span>
            <span style="font-size:26px; font-weight:900;">${opt}</span>
          </button>
        `).join('')}
      </div>
    `;
  },

  submitAnswerQ5: function (chosenOpt, btnEl) {
    const q = this.examQuestions[this.examIdx];
    const isCorrect = chosenOpt === q.correctAnswer;
    this.handleGeneralAnswer(isCorrect, btnEl, () => {
      document.querySelectorAll('#exam-options-grid .exam-opt-btn').forEach(b => {
        if (b.textContent.replace(/[0-9]/g, '').trim() === q.correctAnswer) {
          b.classList.add('correct');
        }
      });
    });
  },

  // 6. CONTENT MODEL 6: SUSUN BALOK KATA
  renderContentQ6: function (q) {
    return `
      <div class="scramble-arena ${q.isHira ? 'is-hira' : 'is-kata'}">
        <div class="scramble-word-hint">
          <span>"<b>${q.wordRo.toUpperCase()}</b>" • ${q.meaning}</span>
          <span class="script-badge ${q.isHira ? 'hira-badge' : 'kata-badge'}">
            ${q.isHira ? '🔵 HIRAGANA' : '🟡 KATAKANA'}
          </span>
        </div>

        <div class="scramble-slots-row" id="scramble-slots-row">
          ${q.slots.map((val, idx) => `
            <div class="scramble-slot ${val ? 'filled' : ''}" onclick="KanaApp.tapScrambleSlot(${idx})">
              ${val ? val.char : ''}
            </div>
          `).join('')}
        </div>

        <div class="scramble-tiles-row" id="scramble-tiles-row">
          ${q.scrambledTiles.map((tile, idx) => `
            <div class="scramble-tile ${tile.used ? 'used' : ''}" 
                 id="scramble-tile-${tile.id}" 
                 onclick="KanaApp.tapScrambleTile(${tile.id})">
              ${tile.char}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  tapScrambleTile: function (tileId) {
    const q = this.examQuestions[this.examIdx];
    if (!q || q.locked) return;
    const tile = q.scrambledTiles.find(t => t.id === tileId);
    if (!tile || tile.used) return;

    // Cari slot kosong pertama
    const emptySlotIdx = q.slots.findIndex(s => s === null);
    if (emptySlotIdx === -1) return;

    tile.used = true;
    q.slots[emptySlotIdx] = { tileId: tile.id, char: tile.char };

    this.updateScrambleUI();

    // Jika seluruh slot telah terisi -> Cek jawaban
    if (q.slots.every(s => s !== null)) {
      q.locked = true;
      const spelled = q.slots.map(s => s.char).join('');
      const isCorrect = spelled === q.targetKana;

      if (isCorrect) {
        document.querySelectorAll('.scramble-slot').forEach(el => el.classList.add('correct'));
        this.examScore++;
        this.examStreak++;
        this.playSFX('correct', this.examStreak);
        const slotsRow = document.getElementById('scramble-slots-row');
        const rect = slotsRow && slotsRow.getBoundingClientRect ? slotsRow.getBoundingClientRect() : null;
        if (rect) {
          this.triggerFXBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 28);
        }
        this.showPraiseToast(true, slotsRow);
        window.setTimeout(() => this.advanceToNextQuestion(), 700);
      } else {
        this.examStreak = 0;
        this.playSFX('wrong');
        document.querySelectorAll('.scramble-slot').forEach(el => el.classList.add('wrong'));
        this.showPraiseToast(false, document.getElementById('scramble-slots-row'));
        window.setTimeout(() => {
          // Reset balok
          q.slots = new Array(q.targetChars.length).fill(null);
          q.scrambledTiles.forEach(t => t.used = false);
          q.locked = false;
          this.updateScrambleUI();
        }, 600);
      }
    }
  },

  tapScrambleSlot: function (slotIdx) {
    const q = this.examQuestions[this.examIdx];
    if (!q || q.locked) return;
    const item = q.slots[slotIdx];
    if (!item) return;

    const tile = q.scrambledTiles.find(t => t.id === item.tileId);
    if (tile) tile.used = false;

    q.slots[slotIdx] = null;
    this.updateScrambleUI();
  },

  updateScrambleUI: function () {
    const q = this.examQuestions[this.examIdx];
    const slotsRow = document.getElementById('scramble-slots-row');
    const tilesRow = document.getElementById('scramble-tiles-row');

    if (slotsRow) {
      slotsRow.innerHTML = q.slots.map((val, idx) => `
        <div class="scramble-slot ${val ? 'filled' : ''}" onclick="KanaApp.tapScrambleSlot(${idx})">
          ${val ? val.char : ''}
        </div>
      `).join('');
    }

    if (tilesRow) {
      tilesRow.innerHTML = q.scrambledTiles.map(tile => `
        <div class="scramble-tile ${tile.used ? 'used' : ''}" 
             id="scramble-tile-${tile.id}" 
             onclick="KanaApp.tapScrambleTile(${tile.id})">
          ${tile.char}
        </div>
      `).join('');
    }
  },

  // 7. CONTENT MODEL 7: LENGKAPI HURUF YANG HILANG
  renderContentQ7: function (q) {
    return `
      <div style="display:flex; flex-direction:column; align-items:center; gap:8px;">
        <div class="fill-word-display">
          ${q.chars.map((c, i) => i === q.blankIdx 
            ? `<span class="fill-blank-box">❓</span>` 
            : `<span class="${this.hasKatakanaChar(c) ? 'k-char-kata' : 'k-char-hira'}">${c}</span>`
          ).join('')}
        </div>
        <div style="font-size:13px; font-weight:800; color:var(--text-sub);">
          "<b>${q.wordRo.toUpperCase()}</b>" • ${q.meaning}
        </div>
      </div>

      <div class="exam-options-grid" id="exam-options-grid">
        ${q.options.map((opt, idx) => `
          <button type="button" class="exam-opt-btn" onclick="KanaApp.submitAnswerQ7('${opt}', this)" data-idx="${idx + 1}">
            <span class="key-hint">${idx + 1}</span>
            <span style="font-size:26px; font-weight:900;">${opt}</span>
          </button>
        `).join('')}
      </div>
    `;
  },

  submitAnswerQ7: function (chosenOpt, btnEl) {
    const q = this.examQuestions[this.examIdx];
    const isCorrect = chosenOpt === q.correctAnswer;
    this.handleGeneralAnswer(isCorrect, btnEl, () => {
      document.querySelectorAll('#exam-options-grid .exam-opt-btn').forEach(b => {
        if (b.textContent.replace(/[0-9]/g, '').trim() === q.correctAnswer) {
          b.classList.add('correct');
        }
      });
    });
  },

  // 8. CONTENT MODEL 8: TIME ATTACK
  renderContentQ8: function (q) {
    return `
      <div class="time-attack-arena">
        <div class="time-attack-timer-track">
          <div class="time-attack-timer-fill" id="ta-timer-fill" style="width: 100%;"></div>
        </div>

        <div style="font-size:14px; font-weight:900; color:var(--kata-color);">
          ⚡ KETUK 3 HURUF: <b>"${q.targetRo.toUpperCase()}"</b> (${q.targetHira} / ${q.targetKata})
        </div>

        <div class="time-attack-grid" id="time-attack-grid">
          ${q.cards.map((card, idx) => `
            <div class="time-attack-card ${card.popped ? 'popped' : ''}" 
                 id="ta-card-${idx}" 
                 onclick="KanaApp.tapTimeAttackCard(${idx})">
              <span>${card.char}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  startTimeAttackCountdown: function () {
    const q = this.examQuestions[this.examIdx];
    const TOTAL_MS = 7000;
    const intervalMs = 100;
    let elapsedMs = 0;

    const timerStep = () => {
      if (!this.examActive || this.examQuestions[this.examIdx] !== q) return;

      elapsedMs += intervalMs;
      const fill = document.getElementById('ta-timer-fill');
      if (fill) {
        const remainingPct = Math.max(0, 100 - (elapsedMs / TOTAL_MS) * 100);
        fill.style.width = `${remainingPct}%`;
      }

      if (elapsedMs >= TOTAL_MS) {
        // Waktu habis!
        this.timeAttackTimer = null;
        const grid = document.getElementById('time-attack-grid');
        if (grid) grid.classList.add('wrong');
        window.setTimeout(() => this.advanceToNextQuestion(), 600);
      } else {
        this.timeAttackTimer = window.setTimeout(timerStep, intervalMs);
      }
    };

    this.timeAttackTimer = window.setTimeout(timerStep, intervalMs);
  },

  tapTimeAttackCard: function (cardIdx) {
    const q = this.examQuestions[this.examIdx];
    const card = q.cards[cardIdx];
    if (card.popped) return;

    const el = document.getElementById(`ta-card-${cardIdx}`);

    if (card.isTarget) {
      card.popped = true;
      el.classList.add('popped');
      q.poppedTargetsCount++;

      this.playSFX('pop');
      const rect = el.getBoundingClientRect ? el.getBoundingClientRect() : null;
      if (rect) {
        this.triggerFXBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 14, ['#fbbf24', '#f59e0b', '#ffffff']);
      }

      // Jika ketiga target berhasil diketuk sebelum waktu habis!
      if (q.poppedTargetsCount >= q.totalTargets) {
        if (this.timeAttackTimer) {
          window.clearTimeout(this.timeAttackTimer);
          this.timeAttackTimer = null;
        }
        this.examScore++;
        this.examStreak++;
        this.playSFX('correct', this.examStreak);
        this.showPraiseToast(true, el);
        window.setTimeout(() => this.advanceToNextQuestion(), 600);
      }
    } else {
      // Salah ketuk kartu bukan target!
      this.playSFX('wrong');
      el.classList.add('wrong');
      window.setTimeout(() => el.classList.remove('wrong'), 400);
    }
  },

  // -------------------------------------------------------------------------
  // HANDLER JAWABAN UMUM & NAVIGASI SOAL
  // -------------------------------------------------------------------------
  handleGeneralAnswer: function (isCorrect, btnEl, onWrongHighlight) {
    if (btnEl && btnEl.parentElement) {
      btnEl.parentElement.querySelectorAll('button').forEach(b => b.disabled = true);
    }

    const rect = btnEl && btnEl.getBoundingClientRect ? btnEl.getBoundingClientRect() : null;
    const x = rect ? (rect.left + rect.width / 2) : (typeof window !== 'undefined' ? window.innerWidth / 2 : 200);
    const y = rect ? (rect.top + rect.height / 2) : (typeof window !== 'undefined' ? window.innerHeight / 2 : 200);

    if (isCorrect) {
      this.examScore++;
      this.examStreak++;
      if (btnEl) btnEl.classList.add('correct');
      this.playSFX('correct', this.examStreak);
      this.triggerFXBurst(x, y);
      this.showPraiseToast(true, btnEl);
    } else {
      this.examStreak = 0;
      if (btnEl) btnEl.classList.add('wrong');
      if (onWrongHighlight) onWrongHighlight();
      this.playSFX('wrong');
      this.showPraiseToast(false, btnEl);
    }

    window.setTimeout(() => this.advanceToNextQuestion(), 750);
  },

  advanceToNextQuestion: function () {
    this.examIdx++;
    if (this.examIdx < this.examQuestions.length) {
      this.renderExamQuestion();
    } else {
      this.renderExamResult();
    }
  },

  renderExamResult: function () {
    const container = document.getElementById('exam-section-card');
    if (!container) return;

    if (this.timeAttackTimer) {
      window.clearTimeout(this.timeAttackTimer);
      this.timeAttackTimer = null;
    }

    const totalQ = this.examQuestions.length;
    const passed = this.examScore >= this.examRequiredScore;
    const isPerfect = this.examScore === totalQ;
    const stage = this.getCurrentStage();

    const stars = isPerfect ? '⭐⭐⭐' : (passed ? '⭐⭐' : '⭐');
    const rankTitle = isPerfect ? 'Sempurna! (100% Akurat)' : (passed ? 'Lolos Kriteria Kelancaran' : 'Belum Mencapai Target');

    // JALUR 1: HASIL UJIAN LOMPAT LEVEL (PLACEMENT TEST)
    if (this.isPlacementMode) {
      if (passed) {
        try {
          localStorage.setItem('yk_n5_unlocked', 'true');
        } catch(e) {}
        this.playSFX('win');
        this.triggerConfetti(4500);

        container.innerHTML = `
          <div class="exam-result-panel placement-result-panel">
            <div class="result-stars-row" style="font-size:36px;">⭐⭐⭐</div>
            <div class="result-badge-text" style="color:var(--kata-color); font-size:22px;">🎉 UJIAN LOMPAT LEVEL LULUS! 🎉</div>
            <div class="result-score-val" style="font-size:38px; color:var(--success);">${this.examScore} / ${totalQ} Benar</div>
            <div class="placement-unlock-banner">
              <span class="unlock-icon">🔓</span>
              <span class="unlock-text">GERBANG EKSPEDISI JLPT N5 RESMI TERBUKA!</span>
            </div>
            <p class="exam-desc-text" style="max-width:520px; margin:0 auto; line-height:1.5;">
              Luar biasa! Anda telah membuktikan penguasaan komprehensif aksara Hiragana & Katakana. Pintu gerbang kurikulum N5 kini terbuka penuh untuk Anda masuki!
            </p>
            <div style="display:flex; gap:12px; flex-wrap:wrap; justify-content:center; margin-top:16px;">
              <a href="../../index.html" class="btn-next-page-gate" style="text-decoration:none; padding:14px 24px; font-size:15px; font-weight:900;">
                ⛩️ Masuk ke Ekspedisi N5 Sekarang ›
              </a>
              <button type="button" class="btn-start-exam" style="padding:12px 20px;" onclick="window.location.href='index.html'">
                📖 Buka Latihan Reguler Kana
              </button>
            </div>
          </div>
        `;
      } else {
        this.playSFX('wrong');
        container.innerHTML = `
          <div class="exam-result-panel placement-result-panel">
            <div class="result-badge-text" style="color:var(--danger); font-size:20px;">Belum Memenuhi Syarat Kelulusan</div>
            <div class="result-score-val" style="color:var(--text-sub); font-size:34px;">${this.examScore} / ${totalQ} Benar</div>
            <div style="font-size:12px; color:var(--kata-color); font-weight:800; margin-bottom:8px;">(Syarat Kelulusan: Minimal 25 Benar)</div>
            <p class="exam-desc-text" style="max-width:520px; margin:0 auto; line-height:1.5;">
              Jangan berkecil hati! Mulai dari awal lewat ${this.getTotalPagesCount()} halaman latihan fonetik berjenjang adalah langkah terbaik untuk membangun refleks membaca spontan tanpa mengeja.
            </p>
            <div style="display:flex; gap:12px; flex-wrap:wrap; justify-content:center; margin-top:16px;">
              <button type="button" class="btn-next-page-gate" onclick="window.location.href='index.html'" style="padding:13px 22px; font-weight:800;">
                📖 Mulai Belajar Fondasi Kana (Rekomendasi)
              </button>
              <button type="button" class="btn-start-exam gold" onclick="KanaApp.startPlacementExam()" style="padding:12px 18px;">
                🔄 Coba Ulang Ujian 30 Soal
              </button>
              <a href="../../index.html?portal=1" class="btn-start-exam" style="text-decoration:none; padding:12px 16px;">
                🏠 Kembali ke Gerbang Utama
              </a>
            </div>
          </div>
        `;
      }
      return;
    }

    // JALUR 2: HASIL UJIAN REGULER TAHAP
    if (passed) {
      this.playSFX('win');
      this.triggerConfetti(this.examIsFinal ? 3200 : 2000);

      if (this.examIsFinal) {
        const nextStage = KANA_STAGES.find(s => s.stageId === this.currentStageId + 1);
        if (nextStage) {
          this.unlockPage(nextStage.stageId, 1);
        } else {
          // Tamat seluruh kurikulum Kana -> Buka N5!
          try {
            localStorage.setItem('yk_n5_unlocked', 'true');
            localStorage.setItem('YOMIKATA_KANA_DONE', 'true');
          } catch(e) {}
        }

        container.innerHTML = `
          <div class="exam-result-panel">
            <div class="result-stars-row">${stars}</div>
            <div class="result-badge-text" style="color:var(--kata-color);">🏆 LULUS TAHAP ${this.currentStageId}!</div>
            <div class="result-score-val">${this.examScore} / ${totalQ} Benar</div>
            <div style="font-size:12.5px; color:var(--success); font-weight:800;">${rankTitle}</div>
            <p class="exam-desc-text">
              Luar biasa! Seluruh tantangan pada <b>${stage.stageName}</b> telah Anda tuntaskan dengan lancar!
              ${nextStage ? `Tahap berikutnya (${nextStage.stageShort}) sekarang telah terbuka.` : 'Selamat! Anda telah menuntaskan seluruh silabus Kana! Gerbang Ekspedisi JLPT N5 kini telah TERBUKA PERMANEN!'}
            </p>
            ${!nextStage ? `
              <div class="placement-unlock-banner">
                <span class="unlock-icon">🔓</span>
                <span class="unlock-text">GERBANG EKSPEDISI JLPT N5 RESMI TERBUKA!</span>
              </div>
            ` : ''}
            <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center; margin-top:8px;">
              ${nextStage ? `
                <button type="button" class="btn-next-page-gate" onclick="KanaApp.goToStagePage(${nextStage.stageId}, 1)">
                  🚀 Masuk ke ${nextStage.stageShort} ›
                </button>
              ` : `
                <a href="../../index.html" class="btn-next-page-gate" style="text-decoration:none; padding:12px 22px; font-weight:900;">
                  ⛩️ Masuki Ekspedisi N5 Sekarang ›
                </a>
              `}
              <button type="button" class="btn-start-exam gold" onclick="KanaApp.startExam(true)">
                🔄 Ulangi Ujian (Paket Soal Baru)
              </button>
            </div>
          </div>
        `;
      } else {
        const nextPage = stage.pages.find(p => p.pageId === this.currentPageId + 1);
        if (nextPage) {
          this.unlockPage(this.currentStageId, nextPage.pageId);
        }

        container.innerHTML = `
          <div class="exam-result-panel">
            <div class="result-stars-row">${stars}</div>
            <div class="result-badge-text" style="color:var(--success);">🎉 PENGUATAN TUNTAS!</div>
            <div class="result-score-val">${this.examScore} / ${totalQ} Benar</div>
            <div style="font-size:12.5px; color:var(--success); font-weight:800;">${rankTitle}</div>
            <p class="exam-desc-text">
              Kerja bagus! Ingatan aksara Anda semakin kuat. Pasangan huruf berikutnya di tahap ini telah terbuka!
            </p>
            <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center; margin-top:8px;">
              ${nextPage ? `
                <button type="button" class="btn-next-page-gate" onclick="KanaApp.goToStagePage(${this.currentStageId}, ${nextPage.pageId})">
                  Lanjut ke Hal ${nextPage.pageId} ›
                </button>
              ` : ''}
              <button type="button" class="btn-start-exam" onclick="KanaApp.startExam(false)">
                🔄 Latihan Penguatan Lagi (Variasi Baru)
              </button>
            </div>
          </div>
        `;
      }
    } else {
      container.innerHTML = `
        <div class="exam-result-panel">
          <div class="result-stars-row">${stars}</div>
          <div class="result-badge-text" style="color:var(--danger);">Belum Lolos Kriteria</div>
          <div class="result-score-val" style="color:var(--text-sub);">${this.examScore} / ${totalQ} Benar</div>
          <p class="exam-desc-text">
            Dibutuhkan minimal <b>${this.examRequiredScore} jawaban benar</b>. Silakan gunakan fitur <b>Putar Otomatis</b> untuk melatih kembali telinga dan mata, lalu coba lagi!
          </p>
          <button type="button" class="btn-start-exam" onclick="KanaApp.startExam(${this.examIsFinal})">
            🔄 Coba Ulangi Ujian Sekarang
          </button>
        </div>
      `;
    }
  },

  // -------------------------------------------------------------------------
  // 9. KEYBOARD EVENT LISTENER
  // -------------------------------------------------------------------------
  setupKeyboardEvents: function () {
    window.addEventListener('keydown', (e) => {
      // Tombol 1-4 untuk pilihan ganda (Model 1, Model 5, Model 7)
      if (this.examActive) {
        if (['1', '2', '3', '4'].includes(e.key)) {
          const num = parseInt(e.key, 10);
          const grid = document.getElementById('exam-options-grid');
          if (grid) {
            const btn = grid.querySelector(`[data-idx="${num}"]`);
            if (btn && !btn.disabled) {
              btn.click();
              return;
            }
          }
        }
      }

      if (e.key === 'ArrowLeft') {
        this.stepPage(-1);
      } else if (e.key === 'ArrowRight') {
        this.stepPage(1);
      } else if (e.key === 'Escape') {
        this.toggleDropdown(false);
      }
    });
  }
};

if (typeof window !== 'undefined') {
  window.KanaApp = KanaApp;
}

// Start application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  KanaApp.init();
});

if (typeof window !== 'undefined') {
  window.KanaApp = KanaApp;
}
