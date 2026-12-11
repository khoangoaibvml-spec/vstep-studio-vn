/* ==========================================================================
   VSTEP ATELIER (B2–C1) — Main Application Controller
   Clean, modular vanilla JavaScript with official 729/QĐ-BGDĐT scoring,
   multi-voice Web Speech synthesis, computer-based exam timers & recorder.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'vstep_atelier_state_v1';

  const ICONS = {
    sun: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
    moon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    volume: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    stop: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    spark: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>',
    clock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    mic: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',
    arrow: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    headphones: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
    book: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    pen: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
    layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    calc: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="10" y2="10"/><line x1="14" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="10" y2="14"/><line x1="14" y1="14" x2="16" y2="14"/><line x1="8" y1="18" x2="16" y2="18"/></svg>'
  };

  function loadPersisted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      return JSON.parse(raw) || {};
    } catch (_) {
      return {};
    }
  }

  const saved = loadPersisted();

  const state = {
    theme: saved.theme || 'light',
    target: saved.target || 'B2', // 'B2' or 'C1'
    tab: 'roadmap',

    // Listening state
    lPartId: 'part1',
    lRecIdx: 0,
    lAnswers: saved.lAnswers || {},     // { [qNum]: optionIndex }
    lChecked: saved.lChecked || {},     // { [recId]: true }
    lShowScript: {},                    // { [recId]: true }
    speechRate: saved.speechRate || 1.0,
    playingRecId: null,
    playingLineIdx: -1,

    // Reading state
    rPassIdx: 0,
    rAnswers: saved.rAnswers || {},     // { [qId]: optionIndex }
    rChecked: saved.rChecked || {},     // { [passId]: true }
    rActiveEv: null,
    rTimerSec: 3600,
    rTimerOn: false,

    // Writing state
    wTask: 'task2',                     // 'task1' or 'task2'
    wIdx: 0,
    wView: 'compare',                   // 'outline' | 'compare' | 'practice'
    wDrafts: saved.wDrafts || {},       // { [promptId]: text }
    wChecks: saved.wChecks || {},       // { [promptId_idx]: bool }
    wTimerSec: 2400,
    wTimerOn: false,

    // Speaking state
    sPart: 'part2',                     // 'part1' | 'part2' | 'part3'
    sIdx: 0,
    sModelTier: saved.target || 'B2',
    sPhase: 'idle',                     // 'idle' | 'prep' | 'speak'
    sTimerSec: 0,
    sRecording: false,
    sAudioUrl: null,
    sMicMsg: '',

    // Vocab state
    vMode: 'ladder',                    // 'ladder' | 'flashcard' | 'quiz'
    vTopic: 'ALL',
    vFilter: 'all',                     // 'all' | 'unmastered' | 'mastered'
    vSearch: '',
    vMastered: saved.vMastered || [],   // array of vocab IDs
    vCardIdx: 0,
    vFlipped: false,
    vQuiz: null,

    // Score Calculator state
    calc: saved.calc || {
      lCorrect: 23,
      rCorrect: 27,
      wTask1: 6.5,
      wTask2: 6.5,
      sGram: 6.5,
      sVocab: 6.5,
      sPron: 6.0,
      sFlu: 6.5,
      showTable: false
    }
  };

  let activeInterval = null;
  let mediaRecorder = null;
  let audioChunks = [];
  let speechCancelled = false;

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        theme: state.theme,
        target: state.target,
        lAnswers: state.lAnswers,
        lChecked: state.lChecked,
        speechRate: state.speechRate,
        rAnswers: state.rAnswers,
        rChecked: state.rChecked,
        wDrafts: state.wDrafts,
        wChecks: state.wChecks,
        vMastered: state.vMastered,
        calc: state.calc
      }));
    } catch (_) {}
  }

  /* ========================================================================
     Official VSTEP 729/QĐ-BGDĐT Rounding & Scoring Utilities
     Rule: < 0.25 -> .0 | 0.25 to < 0.75 -> .5 | >= 0.75 -> +1.0
     ======================================================================== */
  function roundVstepHalf(val) {
    const clamped = Math.max(0, Math.min(10, val));
    return Math.floor(clamped * 2 + 0.5 + 1e-9) / 2;
  }

  function formatScore(num) {
    return Number(num).toFixed(1);
  }

  function classifyVstepLevel(overall) {
    if (overall >= 8.5) {
      return {
        code: 'C1',
        label: 'Bậc 5 — Chứng chỉ VSTEP C1',
        badgeClass: 'badge-c1',
        cefr: 'Tương đương CEFR C1 (IELTS 7.0–8.0)',
        descVi: 'Đạt chuẩn giảng viên đại học, nghiên cứu sinh chuyên sâu và chuyên gia cao cấp.'
      };
    }
    if (overall >= 6.0) {
      return {
        code: 'B2',
        label: 'Bậc 4 — Chứng chỉ VSTEP B2',
        badgeClass: 'badge-b2',
        cefr: 'Tương đương CEFR B2 (IELTS 5.5–6.5)',
        descVi: 'Đạt chuẩn đầu ra Thạc sĩ, đầu vào Nghiên cứu sinh, chuyên viên chính & giáo viên tiếng Anh.'
      };
    }
    if (overall >= 4.0) {
      return {
        code: 'B1',
        label: 'Bậc 3 — Chứng chỉ VSTEP B1',
        badgeClass: 'badge-neutral',
        cefr: 'Tương đương CEFR B1 (IELTS 4.0–5.0)',
        descVi: 'Đạt chuẩn tốt nghiệp Đại học phổ thông và đầu vào Cao học. Cần bứt phá thêm để chạm ngưỡng 6.0 (B2).'
      };
    }
    return {
      code: 'Dưới B1',
      label: 'Chưa đủ điểm xét bậc (< 4.0)',
      badgeClass: 'badge-neutral',
      cefr: 'Dưới ngưỡng 4.0/10',
      descVi: 'Bài thi VSTEP 3–5 yêu cầu điểm trung bình làm tròn đạt từ 4.0 trở lên để cấp chứng chỉ.'
    };
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  /* ========================================================================
     Web Speech Synthesis (Single Utterance & Multi-Turn Dialogue)
     ======================================================================== */
  function stopSpeech(skipRender) {
    speechCancelled = true;
    state.playingRecId = null;
    state.playingLineIdx = -1;
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    if (!skipRender && state.tab === 'listening') {
      updateListeningHighlightUI();
    }
  }

  function pickVoice(speakerLabel) {
    if (!window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices().filter(v => /^en(-|_)/i.test(v.lang));
    if (!voices.length) return null;
    const isFemale = /woman|librarian|guide|officer/i.test(speakerLabel || '');
    const femaleHint = voices.find(v => /female|samantha|victoria|karen|zira|libby|sonia|aria|jenny/i.test(v.name));
    const maleHint = voices.find(v => /male|daniel|alex|david|guy|ryan|christopher|george|arthur/i.test(v.name));
    if (isFemale && femaleHint) return femaleHint;
    if (!isFemale && maleHint) return maleHint;
    return voices[0];
  }

  function speakSingle(text, speaker) {
    if (!window.speechSynthesis || !text) return;
    stopSpeech(true);
    speechCancelled = false;
    try {
      window.speechSynthesis.resume();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = state.speechRate || 1.0;
      const v = pickVoice(speaker || 'Woman');
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function speakRecording(rec, startIdx) {
    if (!window.speechSynthesis || !rec || !rec.lines.length) return;
    if (state.playingRecId === rec.id && startIdx === undefined) {
      stopSpeech(false);
      return;
    }
    stopSpeech(true);
    speechCancelled = false;
    state.playingRecId = rec.id;

    let idx = startIdx || 0;
    const playNext = () => {
      if (speechCancelled || idx >= rec.lines.length) {
        state.playingRecId = null;
        state.playingLineIdx = -1;
        updateListeningHighlightUI();
        return;
      }
      state.playingLineIdx = idx;
      updateListeningHighlightUI();
      const line = rec.lines[idx];
      const u = new SpeechSynthesisUtterance(line.en);
      u.lang = 'en-US';
      u.rate = state.speechRate || 1.0;
      const v = pickVoice(line.speaker);
      if (v) u.voice = v;
      u.onend = () => {
        if (speechCancelled) return;
        idx += 1;
        if (startIdx !== undefined) {
          // Single clicked line mode finishes cleanly after 1 line
          state.playingRecId = null;
          state.playingLineIdx = -1;
          updateListeningHighlightUI();
          return;
        }
        playNext();
      };
      u.onerror = () => {
        state.playingRecId = null;
        state.playingLineIdx = -1;
        updateListeningHighlightUI();
      };
      window.speechSynthesis.resume();
      window.speechSynthesis.speak(u);
    };
    playNext();
  }

  function updateListeningHighlightUI() {
    const playBtn = document.getElementById('listen-play-btn');
    if (playBtn) {
      const recId = playBtn.getAttribute('data-rec');
      const isPlaying = state.playingRecId === recId;
      playBtn.innerHTML = isPlaying ? (ICONS.stop + ' Dừng phát audio') : (ICONS.volume + ' Phát bài nghe');
    }
    document.querySelectorAll('.script-line').forEach(el => {
      const lIdx = Number(el.getAttribute('data-line-idx'));
      el.classList.toggle('speaking', state.playingRecId !== null && lIdx === state.playingLineIdx);
    });
  }

  /* ========================================================================
     Timers & Microphone Recorder Cleanup
     ======================================================================== */
  function clearTimers() {
    if (activeInterval) {
      clearInterval(activeInterval);
      activeInterval = null;
    }
    state.rTimerOn = false;
    state.wTimerOn = false;
    state.sPhase = 'idle';
  }

  function stopMicRecording() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      try {
        mediaRecorder.stop();
      } catch (_) {}
    }
    state.sRecording = false;
  }

  /* ========================================================================
     Header & Theme Sync
     ======================================================================== */
  function applyHeaderState() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.innerHTML = state.theme === 'light' ? ICONS.moon : ICONS.sun;
    }

    document.querySelectorAll('.target-opt').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-target') === state.target);
    });

    document.querySelectorAll('[data-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === state.tab);
    });
  }

  function switchTab(newTab) {
    if (state.tab !== newTab) {
      stopSpeech(true);
      clearTimers();
      stopMicRecording();
      state.tab = newTab;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    applyHeaderState();
    render();
  }

  /* ========================================================================
     Progress Helpers
     ======================================================================== */
  function getListeningStats() {
    let answered = 0;
    let correct = 0;
    let total = 0;
    window.VSTEP_LISTENING.forEach(part => {
      part.recordings.forEach(rec => {
        rec.questions.forEach(q => {
          total += 1;
          if (state.lAnswers[q.qNum] !== undefined) {
            answered += 1;
            if (state.lAnswers[q.qNum] === q.answer) correct += 1;
          }
        });
      });
    });
    return { answered, correct, total, score10: roundVstepHalf((correct / total) * 10) };
  }

  function getReadingStats() {
    let answered = 0;
    let correct = 0;
    let total = 0;
    window.VSTEP_READING.forEach(p => {
      p.questions.forEach(q => {
        total += 1;
        if (state.rAnswers[q.id] !== undefined) {
          answered += 1;
          if (state.rAnswers[q.id] === q.answer) correct += 1;
        }
      });
    });
    return { answered, correct, total, score10: roundVstepHalf((correct / total) * 10) };
  }

  /* ========================================================================
     VIEW 1: ROADMAP & 3-STEP METHODOLOGY (Lộ trình)
     ======================================================================== */
  function renderRoadmap() {
    const lStat = getListeningStats();
    const rStat = getReadingStats();
    const draftCount = Object.values(state.wDrafts).filter(t => (t || '').trim().length > 20).length;
    const isC1 = state.target === 'C1';

    const blueprintTitle = isC1
      ? 'Chiến thuật chạm ngưỡng C1 (Bậc 5 • 8.5–10.0)'
      : 'Chiến thuật chạm ngưỡng B2 (Bậc 4 • 6.0–8.0)';
    const goldenThreshold = isC1 ? '8.25 → làm tròn 8.5 (Đạt C1)' : '5.75 → làm tròn 6.0 (Đạt B2)';
    const suggestedSplit = isC1
      ? 'Đọc 9.0 (35/40 câu) · Nghe 8.5 (29/35 câu) · Viết 8.0 · Nói 7.5  ⇒  TB 8.25 → 8.5 C1'
      : 'Đọc 7.0 (27/40 câu) · Viết 6.0 · Nói 5.5 · Nghe 4.5 (16/35 câu)  ⇒  TB 5.75 → 6.0 B2';

    return `
      <section class="stack-6">
        <div class="hero-sheet">
          <div class="hero-grid">
            <div>
              <span class="kicker">Phòng luyện thi học thuật chuẩn Quyết định 729/QĐ-BGDĐT</span>
              <h1 class="hero-title">Chinh phục VSTEP B2–C1 bằng phương pháp bậc thang tinh gọn</h1>
              <p class="hero-desc">
                Không học vẹt văn mẫu rập khuôn, không ngập trong tài liệu rối rắm. VSTEP Atelier chắt lọc đúng cấu trúc đề thi máy tính Bộ GD&amp;ĐT: <strong>35 câu Nghe 3 phần</strong>, <strong>40 câu Đọc tô sáng dẫn chứng</strong>, <strong>Viết đối chiếu B2 ↔ C1</strong>, <strong>Nói sơ đồ Mind-map có ghi âm</strong> và <strong>40 bậc thang nâng cấp từ vựng</strong>.
              </p>
              <div class="row-wrap">
                <button type="button" class="btn btn-primary" data-go="reading">${ICONS.book} Làm đề Đọc 40 câu</button>
                <button type="button" class="btn btn-secondary" data-go="writing">${ICONS.pen} Phòng Viết B2–C1</button>
                <button type="button" class="btn btn-secondary" data-go="speaking">${ICONS.mic} Mô phỏng Nói máy tính</button>
              </div>
            </div>

            <div class="target-blueprint">
              <div class="row-between">
                <span class="badge ${isC1 ? 'badge-c1' : 'badge-b2'}">Mục tiêu hiện tại: ${state.target}</span>
                <button type="button" class="btn btn-ghost btn-sm" data-go="score">Mở máy tính điểm ${ICONS.arrow}</button>
              </div>
              <h2 style="font-size:1.06rem;margin-top:10px">${blueprintTitle}</h2>
              <p class="small muted" style="margin-top:6px">
                <strong>Mốc làm tròn vàng:</strong> <span class="mono" style="color:var(--ink-1);font-weight:700">${goldenThreshold}</span> (Không có điểm liệt từng kỹ năng).
              </p>
              <div class="surface" style="padding:10px 12px;margin-top:10px;font-size:0.82rem;line-height:1.5">
                <strong>Phối điểm tối ưu:</strong><br/>
                <span class="muted">${suggestedSplit}</span>
              </div>

              <div class="metric-row">
                <div class="metric-box">
                  <div class="metric-val">${lStat.answered}<span class="faint" style="font-size:0.86rem">/35</span></div>
                  <div class="metric-lbl">Câu Nghe đã làm</div>
                </div>
                <div class="metric-box">
                  <div class="metric-val">${rStat.answered}<span class="faint" style="font-size:0.86rem">/40</span></div>
                  <div class="metric-lbl">Câu Đọc đã làm</div>
                </div>
                <div class="metric-box">
                  <div class="metric-val">${state.vMastered.length}<span class="faint" style="font-size:0.86rem">/${window.VSTEP_VOCAB.length}</span></div>
                  <div class="metric-lbl">Cụm B2–C1 đã thuộc</div>
                </div>
                <div class="metric-box">
                  <div class="metric-val">${draftCount}</div>
                  <div class="metric-lbl">Bài Viết đang lưu</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="surface surface-pad">
          <span class="kicker">Phương pháp cốt lõi</span>
          <h2 class="serif" style="font-size:1.45rem;margin-bottom:18px">3 Bước Ôn Tập Dễ Hiểu — Đúng Trọng Tâm Đề Thi</h2>
          <div class="grid-3">
            <div class="method-step">
              <div class="method-num">BƯỚC 01 • HIỂU LUẬT CHƠI 729</div>
              <h3 style="font-size:1rem;margin-bottom:6px">Biết rõ trọng số để phân bổ sức</h3>
              <p class="small muted">Bài luận Task 2 chiếm <strong>2/3 tổng điểm Viết</strong>; Đọc &amp; Nghe trắc nghiệm 100% không trừ điểm câu sai; điểm Overall làm tròn từ <strong>.25 lên .5</strong> và từ <strong>.75 lên .0</strong>.</p>
            </div>
            <div class="method-step">
              <div class="method-num">BƯỚC 02 • BẬC THANG B1 → B2 → C1</div>
              <h3 style="font-size:1rem;margin-bottom:6px">Nâng cấp trực quan trên cùng một ý</h3>
              <p class="small muted">Mọi đề Viết, Nói và Từ vựng đều đặt song song bản <strong>B2 chuẩn mực, dễ viết</strong> với bản <strong>C1 học thuật sắc sảo</strong>, chỉ rõ đúng 3 chi tiết giúp giám khảo cộng điểm.</p>
            </div>
            <div class="method-step">
              <div class="method-num">BƯỚC 03 • DẪN CHỨNG &amp; GIẢI BẪY</div>
              <h3 style="font-size:1rem;margin-bottom:6px">Tô sáng chính xác câu chứa đáp án</h3>
              <p class="small muted">Không chỉ báo Đúng/Sai: mỗi câu Nghe – Đọc chỉ rõ cách đề VSTEP giăng bẫy thông tin đầu câu (Part 1) hoặc paraphrase từ vựng học thuật (Passage 3–4).</p>
            </div>
          </div>
        </div>

        <div class="stack-3">
          <div class="row-between">
            <h2 class="serif" style="font-size:1.4rem">4 Phòng Thi Kỹ Năng &amp; Công Cụ Bứt Phá</h2>
            <span class="small muted">Tự động lưu tiến độ trên thiết bị</span>
          </div>

          <div class="grid-3">
            <button type="button" class="skill-card" data-go="listening">
              <div class="stack-3">
                <div class="row-between">
                  <span class="skill-icon">${ICONS.headphones}</span>
                  <span class="badge badge-b2">35 câu • ~40 phút</span>
                </div>
                <div>
                  <h3 style="font-size:1.08rem;margin-bottom:4px">1. Phòng Luyện Nghe 3 Phần</h3>
                  <p class="small muted">Đủ 8 thông báo ngắn (Part 1), 3 hội thoại phân vai Nam/Nữ (Part 2) và 3 bài giảng đại học phân hóa C1 (Part 3).</p>
                </div>
              </div>
              <span class="small" style="color:var(--emerald-ink);font-weight:600">Vào luyện Nghe →</span>
            </button>

            <button type="button" class="skill-card" data-go="reading">
              <div class="stack-3">
                <div class="row-between">
                  <span class="skill-icon">${ICONS.book}</span>
                  <span class="badge badge-b2">40 câu • 60 phút</span>
                </div>
                <div>
                  <h3 style="font-size:1.08rem;margin-bottom:4px">2. Phòng Luyện Đọc Học Thuật</h3>
                  <p class="small muted">4 bài đọc ~2.000 từ đủ dạng Vocab, Reference, EXCEPT, Inference &amp; Chèn câu [A][B][C][D], bấm 1 chạm tô sáng dẫn chứng.</p>
                </div>
              </div>
              <span class="small" style="color:var(--emerald-ink);font-weight:600">Vào luyện Đọc →</span>
            </button>

            <button type="button" class="skill-card" data-go="writing">
              <div class="stack-3">
                <div class="row-between">
                  <span class="skill-icon">${ICONS.pen}</span>
                  <span class="badge badge-c1">Task 1 + Task 2 • 60 phút</span>
                </div>
                <div>
                  <h3 style="font-size:1.08rem;margin-bottom:4px">3. Phòng Luyện Viết B2 ↔ C1</h3>
                  <p class="small muted">4 mẫu Thư trang trọng/thân mật &amp; 4 dạng Luận trọng tâm, so sánh bài mẫu 7.5 vs 9.0 kèm bộ đếm từ &amp; chấm rubric tự động.</p>
                </div>
              </div>
              <span class="small" style="color:var(--emerald-ink);font-weight:600">Vào luyện Viết →</span>
            </button>

            <button type="button" class="skill-card" data-go="speaking">
              <div class="stack-3">
                <div class="row-between">
                  <span class="skill-icon">${ICONS.mic}</span>
                  <span class="badge badge-c1">3 Phần • 12 phút máy tính</span>
                </div>
                <div>
                  <h3 style="font-size:1.08rem;margin-bottom:4px">4. Phòng Luyện Nói Mind-Map</h3>
                  <p class="small muted">Mô phỏng đồng hồ 1 phút chuẩn bị → tự chuyển giờ nói, tình huống 3 giải pháp Part 2, sơ đồ Mind-map Part 3 và thu âm nghe lại.</p>
                </div>
              </div>
              <span class="small" style="color:var(--emerald-ink);font-weight:600">Vào luyện Nói →</span>
            </button>

            <button type="button" class="skill-card" data-go="vocab">
              <div class="stack-3">
                <div class="row-between">
                  <span class="skill-icon">${ICONS.layers}</span>
                  <span class="badge badge-c1">40 Cụm nâng bậc</span>
                </div>
                <div>
                  <h3 style="font-size:1.08rem;margin-bottom:4px">5. Bậc Thang Từ Vựng B1→B2→C1</h3>
                  <p class="small muted">8 chủ đề thi thật, nâng cấp từ câu phổ thông B1 lên cụm học thuật C1 kèm IPA, thẻ lật 3D và trắc nghiệm phản xạ nhanh.</p>
                </div>
              </div>
              <span class="small" style="color:var(--emerald-ink);font-weight:600">Học bậc từ vựng →</span>
            </button>

            <button type="button" class="skill-card" data-go="score">
              <div class="stack-3">
                <div class="row-between">
                  <span class="skill-icon">${ICONS.calc}</span>
                  <span class="badge badge-neutral">Chuẩn 729/QĐ-BGDĐT</span>
                </div>
                <div>
                  <h3 style="font-size:1.08rem;margin-bottom:4px">6. Máy Tính Điểm &amp; Quy Đổi Bậc</h3>
                  <p class="small muted">Quy đổi chính xác số câu đúng Nghe (35), Đọc (40), công thức Viết (T1 + 2×T2)/3 và quy tắc làm tròn 0.25 / 0.75.</p>
                </div>
              </div>
              <span class="small" style="color:var(--emerald-ink);font-weight:600">Tính điểm ngay →</span>
            </button>
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     VIEW 2: LISTENING ROOM (35 Questions across Parts 1, 2, 3)
     ======================================================================== */
  function renderListening() {
    const part = window.VSTEP_LISTENING.find(p => p.id === state.lPartId) || window.VSTEP_LISTENING[0];
    if (state.lRecIdx >= part.recordings.length) state.lRecIdx = 0;
    const rec = part.recordings[state.lRecIdx];
    const stats = getListeningStats();
    const isChecked = !!state.lChecked[rec.id];
    const showScript = !!state.lShowScript[rec.id];
    const isPlaying = state.playingRecId === rec.id;

    return `
      <section class="stack-5">
        <header class="page-header">
          <div class="row-between">
            <div>
              <span class="kicker">Kỹ năng 1 / 4 • VSTEP Listening (35 câu • ~40 phút)</span>
              <h1 class="page-title">Phòng Luyện Nghe Chuẩn 3 Phần</h1>
            </div>
            <div class="surface-subtle" style="padding:10px 16px;text-align:right">
              <div class="xs faint">Điểm đề Nghe hiện tại</div>
              <div class="mono" style="font-size:1.08rem;font-weight:700;color:var(--emerald-ink)">
                Đúng ${stats.correct}/${stats.total} câu · Quy đổi: ${formatScore(stats.score10)}/10
              </div>
            </div>
          </div>
          <p class="page-lead">${escapeHtml(part.subtitleVi)}</p>
        </header>

        <div class="row-between">
          <div class="pill-strip" role="tablist">
            ${window.VSTEP_LISTENING.map(p => `
              <button type="button" class="pill-btn ${p.id === part.id ? 'active' : ''}" data-lpart="${p.id}">
                ${escapeHtml(p.badge)} (${p.level})
              </button>
            `).join('')}
          </div>
        </div>

        <div class="surface-subtle small">
          <strong>Mẹo giải nhanh ${escapeHtml(part.badge)}:</strong> ${escapeHtml(part.strategyVi)}
        </div>

        <div class="pill-strip">
          ${part.recordings.map((r, idx) => {
            const doneAll = r.questions.every(q => state.lAnswers[q.qNum] !== undefined);
            return `
              <button type="button" class="pill-btn ${idx === state.lRecIdx ? 'active' : ''}" data-lrec="${idx}">
                ${part.partNumber === 1 ? 'Câu ' + r.questions[0].qNum : 'Bài ' + (idx + 1) + ' (Câu ' + r.questions[0].qNum + '–' + r.questions[r.questions.length - 1].qNum + ')'}
                ${doneAll ? ' ✓' : ''}
              </button>
            `;
          }).join('')}
        </div>

        <div class="surface surface-pad stack-5">
          <div class="row-between">
            <div>
              <span class="badge badge-neutral">${escapeHtml(rec.contextVi)}</span>
              <h2 class="serif" style="font-size:1.35rem;margin-top:6px">${escapeHtml(rec.title)}</h2>
            </div>
          </div>

          <div class="audio-deck stack-3">
            <div class="row-between">
              <div class="row-wrap">
                <button type="button" class="btn btn-primary" id="listen-play-btn" data-rec="${rec.id}">
                  ${isPlaying ? ICONS.stop + ' Dừng phát audio' : ICONS.volume + ' Phát bài nghe'}
                </button>
                <button type="button" class="btn btn-secondary" id="toggle-script-btn">
                  ${showScript ? 'Ẩn Transcript (Chế độ Thi)' : 'Mở Transcript Song Ngữ'}
                </button>
              </div>
              <div class="row-wrap">
                <span class="xs muted">Tốc độ đọc:</span>
                ${[0.85, 1.0, 1.15].map(r => `
                  <button type="button" class="btn ${state.speechRate === r ? 'btn-primary' : 'btn-secondary'} btn-sm" data-rate="${r}">
                    ${r}x
                  </button>
                `).join('')}
              </div>
            </div>
            <p class="xs muted">Trong phòng thi thật VSTEP, băng chỉ phát <strong>01 lần duy nhất</strong>. Khi tự ôn, bạn có thể nghe 1 lần ở chế độ ẩn Script trước, sau đó mở Script song ngữ và chạm vào từng câu thoại để nghe lại.</p>

            ${showScript ? `
              <div class="surface" style="padding:12px;margin-top:8px">
                <div class="stack-2">
                  ${rec.lines.map((line, lIdx) => `
                    <div class="script-line ${isPlaying && state.playingLineIdx === lIdx ? 'speaking' : ''}" data-line-idx="${lIdx}" title="Bấm để nghe câu này">
                      <div>
                        <span class="speaker-tag">${escapeHtml(line.speaker)}:</span>
                        <span>${escapeHtml(line.en)}</span>
                      </div>
                      <div class="small muted" style="margin-top:4px">${escapeHtml(line.vi)}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>

          <div class="stack-4">
            ${rec.questions.map(q => {
              const picked = state.lAnswers[q.qNum];
              return `
                <article class="q-card">
                  <div class="row-between">
                    <span class="mono xs muted">QUESTION ${q.qNum} / 35</span>
                    <span class="badge ${q.level.includes('C1') ? 'badge-c1' : 'badge-b2'}">${escapeHtml(q.level)}</span>
                  </div>
                  <div class="q-stem">${escapeHtml(q.stem)}</div>
                  <div class="choice-list">
                    ${q.options.map((opt, oIdx) => {
                      let cls = 'choice-btn';
                      if (isChecked) {
                        if (oIdx === q.answer) cls += ' correct';
                        else if (picked === oIdx) cls += ' wrong';
                      } else if (picked === oIdx) {
                        cls += ' selected';
                      }
                      return `
                        <button type="button" class="${cls}" data-lq="${q.qNum}" data-lopt="${oIdx}">
                          <span class="choice-letter">${String.fromCharCode(65 + oIdx)}</span>
                          <span>${escapeHtml(opt)}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                  ${isChecked ? `
                    <div class="explain-box">
                      <strong>Giải thích &amp; Phân tích bẫy:</strong> ${escapeHtml(q.explainVi)}
                    </div>
                  ` : ''}
                </article>
              `;
            }).join('')}
          </div>

          <div class="row-between">
            <div class="row-wrap">
              <button type="button" class="btn btn-primary" id="check-listen-btn">
                ${ICONS.check} ${isChecked ? 'Đã chấm đáp án' : 'Kiểm tra đáp án & Xem giải thích'}
              </button>
              ${isChecked ? `<button type="button" class="btn btn-ghost btn-sm" id="reset-listen-rec-btn">Làm lại bài này</button>` : ''}
            </div>
            <div class="row-wrap">
              ${state.lRecIdx > 0 ? `<button type="button" class="btn btn-secondary btn-sm" id="prev-lrec-btn">← Bài trước</button>` : ''}
              ${state.lRecIdx < part.recordings.length - 1 ? `<button type="button" class="btn btn-secondary btn-sm" id="next-lrec-btn">Bài tiếp theo →</button>` : ''}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     VIEW 3: READING ROOM (40 Questions across 4 Academic Passages)
     ======================================================================== */
  function renderReading() {
    if (state.rPassIdx >= window.VSTEP_READING.length) state.rPassIdx = 0;
    const passage = window.VSTEP_READING[state.rPassIdx];
    const stats = getReadingStats();
    const isChecked = !!state.rChecked[passage.id];
    const passCorrect = passage.questions.filter(q => state.rAnswers[q.id] === q.answer).length;

    return `
      <section class="stack-5">
        <header class="page-header">
          <div class="row-between">
            <div>
              <span class="kicker">Kỹ năng 2 / 4 • VSTEP Reading (4 Passages • 40 câu • 60 phút)</span>
              <h1 class="page-title">Phòng Luyện Đọc Học Thuật</h1>
            </div>
            <div class="row-wrap">
              <div class="surface-subtle" style="padding:8px 14px;display:flex;align-items:center;gap:10px">
                ${ICONS.clock}
                <span class="mono" id="reading-clock-readout" style="font-weight:700;font-size:1.05rem">${formatClock(state.rTimerSec)}</span>
                <button type="button" class="btn btn-secondary btn-sm" id="reading-timer-toggle">${state.rTimerOn ? 'Tạm dừng' : 'Bấm giờ 60p'}</button>
              </div>
              <div class="surface-subtle" style="padding:8px 14px;text-align:right">
                <div class="xs faint">Điểm đề Đọc (40 câu)</div>
                <div class="mono" style="font-weight:700;color:var(--emerald-ink)">${stats.correct}/40 · ${formatScore(stats.score10)}/10</div>
              </div>
            </div>
          </div>
          <p class="page-lead">Giao diện mô phỏng bài thi trên máy tính: đoạn văn đánh số đoạn <span class="mono">[1]–[5]</span> cố định bên trái, câu hỏi bên phải. Sau khi kiểm tra đáp án, bấm <strong>“Tô sáng dẫn chứng”</strong> để cuộn tới đúng câu chứa đáp án trong văn bản.</p>
        </header>

        <div class="pill-strip">
          ${window.VSTEP_READING.map((p, idx) => {
            const ansCnt = p.questions.filter(q => state.rAnswers[q.id] !== undefined).length;
            return `
              <button type="button" class="pill-btn ${idx === state.rPassIdx ? 'active' : ''}" data-rpass="${idx}">
                ${escapeHtml(p.badge)} (${p.level}) · ${ansCnt}/10
              </button>
            `;
          }).join('')}
        </div>

        <div class="reading-workspace">
          <article class="surface surface-pad passage-sticky" id="reading-passage-pane">
            <div class="row-between" style="margin-bottom:12px">
              <span class="badge ${passage.level.includes('C1') ? 'badge-c1' : 'badge-b2'}">${escapeHtml(passage.badge)} • Trình độ ${escapeHtml(passage.level)}</span>
              <span class="xs muted mono">~${passage.wordCount} words • ${escapeHtml(passage.topicVi)}</span>
            </div>
            <h2 class="serif" style="font-size:1.45rem;margin-bottom:16px;line-height:1.28">${escapeHtml(passage.title)}</h2>
            <div class="passage-prose" id="passage-prose-body">
              ${passage.passageHtml}
            </div>
          </article>

          <div class="stack-4">
            <div class="surface-subtle row-between">
              <div>
                <strong>Bộ 10 câu hỏi ${escapeHtml(passage.badge)}</strong>
                <div class="xs muted">${isChecked ? `Kết quả bài này: Đúng ${passCorrect}/10 câu` : 'Chọn phương án A, B, C hoặc D cho từng câu rồi bấm Chấm bài.'}</div>
              </div>
              <div class="row-wrap">
                <button type="button" class="btn btn-primary btn-sm" id="check-reading-btn">
                  ${ICONS.check} ${isChecked ? 'Đã chấm bài' : 'Chấm 10 câu này'}
                </button>
                ${isChecked ? `<button type="button" class="btn btn-ghost btn-sm" id="reset-reading-btn">Làm lại</button>` : ''}
              </div>
            </div>

            ${passage.questions.map(q => {
              const picked = state.rAnswers[q.id];
              return `
                <article class="q-card">
                  <div class="row-between">
                    <div class="row-wrap">
                      <span class="mono xs muted">Q${q.qNum} / 40</span>
                      <span class="badge badge-neutral">${escapeHtml(q.type)}</span>
                      <span class="badge ${q.level.includes('C1') ? 'badge-c1' : 'badge-b2'}">${escapeHtml(q.level)}</span>
                    </div>
                    ${isChecked ? `
                      <button type="button" class="btn btn-secondary btn-sm ev-jump-btn" data-ev="${q.evidenceId}">
                        ${ICONS.spark} Tô sáng dẫn chứng
                      </button>
                    ` : ''}
                  </div>
                  <div class="q-stem" style="white-space:pre-line">${escapeHtml(q.stem)}</div>
                  <div class="choice-list">
                    ${q.options.map((opt, oIdx) => {
                      let cls = 'choice-btn';
                      if (isChecked) {
                        if (oIdx === q.answer) cls += ' correct';
                        else if (picked === oIdx) cls += ' wrong';
                      } else if (picked === oIdx) {
                        cls += ' selected';
                      }
                      return `
                        <button type="button" class="${cls}" data-rq="${q.id}" data-ropt="${oIdx}">
                          <span class="choice-letter">${String.fromCharCode(65 + oIdx)}</span>
                          <span>${escapeHtml(opt)}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                  ${isChecked ? `
                    <div class="explain-box">
                      <strong>Giải thích chi tiết:</strong> ${escapeHtml(q.explainVi)}
                    </div>
                  ` : ''}
                </article>
              `;
            }).join('')}

            <div class="row-between">
              ${state.rPassIdx > 0 ? `<button type="button" class="btn btn-secondary" id="prev-rpass-btn">← Passage ${state.rPassIdx}</button>` : '<span></span>'}
              ${state.rPassIdx < window.VSTEP_READING.length - 1 ? `<button type="button" class="btn btn-primary" id="next-rpass-btn">Sang Passage ${state.rPassIdx + 2} →</button>` : ''}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     VIEW 4: WRITING WORKSHOP (Task 1 Letters/Emails & Task 2 Essays)
     ======================================================================== */
  function analyzeWritingDraft(text, minWords) {
    const trimmed = (text || '').trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter(p => p.trim().length > 0).length : 0;
    const uniqueWords = new Set(words.map(w => w.toLowerCase().replace(/[^a-z']/g, '')).filter(Boolean)).size;
    const lexicalRatio = wordCount > 0 ? Math.round((uniqueWords / wordCount) * 100) : 0;

    const connectorsList = [
      'however', 'nevertheless', 'furthermore', 'moreover', 'consequently', 'therefore',
      'admittedly', 'conversely', 'on the other hand', 'in addition', 'for instance',
      'specifically', 'ultimately', 'in conclusion', 'regrettably', 'further'
    ];
    const lower = trimmed.toLowerCase();
    const foundConnectors = connectorsList.filter(c => lower.includes(c));

    return {
      wordCount,
      minWords,
      meetsLength: wordCount >= minWords,
      paragraphs,
      lexicalRatio,
      foundConnectors
    };
  }

  function countWordsSimple(str) {
    return (str || '').trim().split(/\s+/).filter(Boolean).length;
  }

  function renderWriting() {
    const list = window.VSTEP_WRITING[state.wTask] || window.VSTEP_WRITING.task2;
    if (state.wIdx >= list.length) state.wIdx = 0;
    const item = list[state.wIdx];
    const draft = state.wDrafts[item.id] || '';
    const analysis = analyzeWritingDraft(draft, item.minWords);
    const chipList = item.phrases || item.connectors || [];
    const criteria = [
      'Task Fulfillment — Trả lời trọn vẹn mọi câu hỏi/yêu cầu trong đề bài, không lạc đề',
      'Organization — Chia 4 đoạn rõ ràng (Mở - Thân 1 - Thân 2 - Kết), dùng từ nối mạch lạc',
      'Vocabulary — Không lặp từ cơ bản, sử dụng ít nhất 4–5 cụm Collocations chuẩn B2/C1',
      'Grammar — Đa dạng mệnh đề phụ/nhượng bộ (While / Although / Having + V3), kiểm tra chia thì & số ít/nhiều'
    ];

    return `
      <section class="stack-5">
        <header class="page-header">
          <div class="row-between">
            <div>
              <span class="kicker">Kỹ năng 3 / 4 • VSTEP Writing (60 phút • Công thức điểm: (Task 1 + 2 × Task 2) / 3)</span>
              <h1 class="page-title">Phòng Luyện Viết Bậc Thang B2 ↔ C1</h1>
            </div>
            <div class="pill-strip">
              <button type="button" class="pill-btn ${state.wTask === 'task1' ? 'active' : ''}" data-wtask="task1">Task 1: Viết Thư/Email (1/3 điểm)</button>
              <button type="button" class="pill-btn ${state.wTask === 'task2' ? 'active' : ''}" data-wtask="task2">Task 2: Viết Luận (2/3 điểm)</button>
            </div>
          </div>
          <p class="page-lead">Bài luận Task 2 có trọng số gấp đôi Task 1. Hãy nắm chắc dàn ý 4 đoạn trong 3 phút, quan sát cách nâng câu từ <strong>Bản B2 (7.5)</strong> lên <strong>Bản C1 (9.0+)</strong> rồi thực hành gõ bài trực tiếp.</p>
        </header>

        <div class="pill-strip wrap-md">
          ${list.map((p, idx) => `
            <button type="button" class="pill-btn ${idx === state.wIdx ? 'active' : ''}" data-widx="${idx}">
              Đề ${idx + 1}: ${escapeHtml(p.title)}
            </button>
          `).join('')}
        </div>

        <div class="surface surface-pad stack-4">
          <div class="row-between">
            <div class="row-wrap">
              <span class="badge badge-c1">${escapeHtml(item.badge)}</span>
              <span class="badge badge-neutral">${escapeHtml(item.register || item.essayType)}</span>
              <span class="badge badge-b2">Tối thiểu ${item.minWords} từ • ${item.minutes} phút</span>
            </div>
          </div>
          <h2 class="serif" style="font-size:1.38rem">${escapeHtml(item.title)}</h2>
          <div class="surface-subtle" style="white-space:pre-line;font-family:var(--font-serif);font-size:1.03rem;line-height:1.68">${escapeHtml(item.promptEn)}</div>

          <div class="pill-strip" style="padding-top:4px">
            <button type="button" class="pill-btn ${state.wView === 'compare' ? 'active' : ''}" data-wview="compare">1. Đối chiếu Bài mẫu B2 (7.5) ↔ C1 (9.0+)</button>
            <button type="button" class="pill-btn ${state.wView === 'outline' ? 'active' : ''}" data-wview="outline">2. Dàn ý 4 đoạn dễ nhớ</button>
            <button type="button" class="pill-btn ${state.wView === 'practice' ? 'active' : ''}" data-wview="practice">3. Soạn bài &amp; Tự chấm Rubric</button>
          </div>

          ${state.wView === 'compare' ? `
            <div class="stack-4">
              <div class="grid-2">
                <div class="surface surface-pad stack-3" style="border-top:3px solid var(--emerald)">
                  <div class="row-between">
                    <span class="badge badge-b2">Bản chuẩn B2 • Điểm 7.5 (${countWordsSimple(item.modelB2)} từ)</span>
                    <button type="button" class="btn btn-secondary btn-sm spk-one" data-txt="${escapeHtml(item.modelB2)}">${ICONS.volume} Nghe bài B2</button>
                  </div>
                  <p class="xs muted">Rõ ràng, tự nhiên, cấu trúc câu vừa sức, rất dễ áp dụng ngay trong phòng thi.</p>
                  <div class="model-prose">${escapeHtml(item.modelB2)}</div>
                </div>

                <div class="surface surface-pad stack-3" style="border-top:3px solid var(--brass)">
                  <div class="row-between">
                    <span class="badge badge-c1">Bản bứt phá C1 • Điểm 9.0+ (${countWordsSimple(item.modelC1)} từ)</span>
                    <button type="button" class="btn btn-secondary btn-sm spk-one" data-txt="${escapeHtml(item.modelC1)}">${ICONS.volume} Nghe bài C1</button>
                  </div>
                  <p class="xs muted">Từ vựng học thuật tinh xác, mệnh đề nhượng bộ sắc sảo &amp; liên kết đoạn uyển chuyển.</p>
                  <div class="model-prose">${escapeHtml(item.modelC1)}</div>
                </div>
              </div>

              <div class="explain-box">
                <strong>Điểm nâng cấp đắt giá giúp vọt từ B2 lên C1:</strong>
                <ul style="margin:8px 0 0;padding-left:18px" class="stack-2">
                  ${item.upgradeNotesVi.map(n => `<li>${escapeHtml(n)}</li>`).join('')}
                </ul>
              </div>
            </div>
          ` : ''}

          ${state.wView === 'outline' ? `
            <div class="grid-2">
              <div class="surface-subtle stack-3">
                <h3 style="font-size:1.02rem">Khung dàn ý 4 đoạn lập nhanh trong 3 phút</h3>
                <ul style="margin:0;padding-left:18px" class="stack-2 small">
                  ${(item.blueprintVi || item.peelOutlineVi).map(step => `<li>${escapeHtml(step)}</li>`).join('')}
                </ul>
              </div>
              <div class="surface-subtle stack-3">
                <h3 style="font-size:1.02rem">${item.checklistVi ? 'Checklist Yêu cầu Đề bài (Task Fulfillment)' : 'Cụm nối học thuật gợi ý cho đề này'}</h3>
                <ul style="margin:0;padding-left:18px" class="stack-2 small">
                  ${(item.checklistVi || chipList).map(c => `<li>${escapeHtml(c)}</li>`).join('')}
                </ul>
              </div>
            </div>
          ` : ''}

          ${state.wView === 'practice' ? `
            <div class="stack-4">
              <div class="timer-banner">
                <div class="row-wrap">
                  ${ICONS.clock}
                  <span class="timer-clock" id="writing-clock-readout">${formatClock(state.wTimerSec)}</span>
                  <button type="button" class="btn btn-secondary btn-sm" id="writing-timer-toggle">${state.wTimerOn ? 'Tạm dừng' : 'Đếm ngược ' + item.minutes + ' phút'}</button>
                  <button type="button" class="btn btn-ghost btn-sm" id="writing-timer-reset">Đặt lại</button>
                </div>
                <div class="xs muted">Bản nháp tự động lưu trên trình duyệt ngay khi bạn gõ</div>
              </div>

              <div>
                <div class="xs muted" style="margin-bottom:6px">Bấm vào cụm câu để chèn nhanh vào khung soạn thảo:</div>
                <div class="row-wrap">
                  ${chipList.map(ph => `<button type="button" class="phrase-chip" data-insert="${escapeHtml(ph)}">+ ${escapeHtml(ph)}</button>`).join('')}
                </div>
              </div>

              <textarea id="writing-textarea" class="writing-editor" placeholder="Bắt đầu gõ bài viết của bạn tại đây (tối thiểu ${item.minWords} từ)...">${escapeHtml(draft)}</textarea>

              <div class="grid-2" id="writing-rubric-panel">
                ${renderWritingMetricsHtml(analysis)}
                <div class="surface-subtle stack-2">
                  <strong class="small">Tự rà soát 4 tiêu chí giám khảo VSTEP:</strong>
                  ${criteria.map((cr, cIdx) => {
                    const key = item.id + '_' + cIdx;
                    const checked = !!state.wChecks[key];
                    return `
                      <label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer" class="small">
                        <input type="checkbox" data-wcheck="${key}" ${checked ? 'checked' : ''} style="margin-top:4px;accent-color:var(--emerald)" />
                        <span class="${checked ? '' : 'muted'}">${escapeHtml(cr)}</span>
                      </label>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          ` : ''}
        </div>
      </section>
    `;
  }

  function renderWritingMetricsHtml(analysis) {
    return `
      <div class="surface-subtle stack-3" id="writing-live-metrics">
        <div class="row-between">
          <strong class="small">Phân tích kỹ thuật thời gian thực</strong>
          <span class="badge ${analysis.meetsLength ? 'badge-ok' : 'badge-c1'}">
            ${analysis.wordCount} / ${analysis.minWords}+ từ ${analysis.meetsLength ? '✓ Đạt độ dài' : ''}
          </span>
        </div>
        <div class="grid-2" style="gap:8px">
          <div class="metric-box">
            <div class="metric-val">${analysis.paragraphs}</div>
            <div class="metric-lbl">Số đoạn văn (Chuẩn: 4 đoạn)</div>
          </div>
          <div class="metric-box">
            <div class="metric-val">${analysis.lexicalRatio}%</div>
            <div class="metric-lbl">Độ đa dạng từ vựng</div>
          </div>
        </div>
        <div class="xs muted">
          <strong>Từ nối học thuật phát hiện (${analysis.foundConnectors.length}):</strong>
          ${analysis.foundConnectors.length ? analysis.foundConnectors.join(', ') : 'Chưa có — hãy bổ sung However, Furthermore, Admittedly, In conclusion...'}
        </div>
      </div>
    `;
  }

  /* ========================================================================
     VIEW 5: SPEAKING STUDIO (Parts 1, 2, 3 + Official Computer Timers + Mic)
     ======================================================================== */
  function renderSpeaking() {
    const list = window.VSTEP_SPEAKING[state.sPart] || window.VSTEP_SPEAKING.part2;
    if (state.sIdx >= list.length) state.sIdx = 0;
    const item = list[state.sIdx];

    const phaseLabel = state.sPhase === 'prep'
      ? 'THỜI GIAN CHUẨN BỊ (1:00)'
      : state.sPhase === 'speak'
        ? 'THỜI GIAN TRÌNH BÀY CHÍNH THỨC'
        : 'SẴN SÀNG MÔ PHỎNG PHÒNG THI MÁY TÍNH';

    return `
      <section class="stack-5">
        <header class="page-header">
          <div class="row-between">
            <div>
              <span class="kicker">Kỹ năng 4 / 4 • VSTEP Speaking (~12 phút thu âm trực tiếp trên máy tính)</span>
              <h1 class="page-title">Phòng Luyện Nói 3 Phần &amp; Sơ Đồ Mind-Map</h1>
            </div>
            <div class="pill-strip">
              <button type="button" class="pill-btn ${state.sPart === 'part1' ? 'active' : ''}" data-spart="part1">Part 1: Giao tiếp xã hội (3p)</button>
              <button type="button" class="pill-btn ${state.sPart === 'part2' ? 'active' : ''}" data-spart="part2">Part 2: Thảo luận giải pháp (4p)</button>
              <button type="button" class="pill-btn ${state.sPart === 'part3' ? 'active' : ''}" data-spart="part3">Part 3: Phát triển Mind-Map (5p)</button>
            </div>
          </div>
          <p class="page-lead">Trong phòng thi VSTEP, bạn nói trực tiếp vào micro tai nghe. Part 2 và Part 3 đều có <strong>01 phút chuẩn bị nháp</strong> trước khi máy tự động bật thu âm.</p>
        </header>

        <div class="pill-strip wrap-md">
          ${list.map((it, idx) => `
            <button type="button" class="pill-btn ${idx === state.sIdx ? 'active' : ''}" data-sidx="${idx}">
              ${escapeHtml(it.title)}
            </button>
          `).join('')}
        </div>

        <div class="timer-banner">
          <div class="row-wrap">
            ${ICONS.clock}
            <div>
              <div class="xs muted" id="speak-phase-label">${phaseLabel}</div>
              <div class="timer-clock" id="speak-clock-readout">${formatClock(state.sTimerSec || (state.sPart === 'part1' ? 180 : 60))}</div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="speak-sim-start-btn">
              ${state.sPhase === 'idle'
                ? (state.sPart === 'part1' ? 'Bấm giờ 3 phút Part 1' : 'Bắt đầu: 1p Chuẩn bị → Tự chuyển Giờ nói')
                : 'Dừng đồng hồ'}
            </button>
          </div>

          <div class="row-wrap">
            <button type="button" class="btn ${state.sRecording ? 'btn-brass' : 'btn-secondary'} btn-sm" id="mic-record-btn">
              ${state.sRecording ? (ICONS.stop + ' Dừng ghi âm') : (ICONS.mic + ' Thu âm giọng nói')}
            </button>
            ${state.sAudioUrl ? `<audio controls src="${state.sAudioUrl}" style="height:34px;max-width:220px"></audio>` : ''}
            ${state.sMicMsg ? `<span class="xs muted">${escapeHtml(state.sMicMsg)}</span>` : ''}
          </div>
        </div>

        ${state.sPart === 'part1' ? renderSpeakingPart1(item) : ''}
        ${state.sPart === 'part2' ? renderSpeakingPart2(item) : ''}
        ${state.sPart === 'part3' ? renderSpeakingPart3(item) : ''}
      </section>
    `;
  }

  function renderSpeakingPart1(item) {
    return `
      <div class="surface surface-pad stack-5">
        <div class="row-between">
          <div>
            <span class="badge badge-b2">Part 1 • Social Interaction • 2 chủ đề × 3 câu hỏi</span>
            <h2 class="serif" style="font-size:1.35rem;margin-top:6px">${escapeHtml(item.title)}</h2>
          </div>
          <div class="surface-subtle xs">
            <strong>Công thức A-R-E (3 câu/ý):</strong> Answer (Trả lời thẳng) → Reason (Giải thích lý do) → Example (Ví dụ thực tế cá nhân)
          </div>
        </div>

        ${item.groups.map(g => `
          <div class="stack-3">
            <h3 class="serif" style="font-size:1.15rem;color:var(--emerald-ink)">${escapeHtml(g.topicEn)}</h3>
            <div class="stack-3">
              ${g.questions.map((qObj, qIdx) => `
                <article class="q-card stack-3">
                  <div class="row-between">
                    <strong style="font-size:0.98rem">${qIdx + 1}. ${escapeHtml(qObj.q)}</strong>
                    <button type="button" class="btn btn-ghost btn-sm spk-one" data-txt="${escapeHtml(qObj.q)}">${ICONS.volume} Nghe câu hỏi</button>
                  </div>
                  <div class="grid-2">
                    <div class="surface-subtle stack-2">
                      <div class="row-between">
                        <span class="badge badge-b2">Mẫu B2 (7.0–7.5)</span>
                        <button type="button" class="btn btn-ghost btn-sm spk-one" data-txt="${escapeHtml(qObj.b2)}">${ICONS.volume}</button>
                      </div>
                      <p class="small serif" style="font-size:0.95rem">${escapeHtml(qObj.b2)}</p>
                    </div>
                    <div class="surface-subtle stack-2">
                      <div class="row-between">
                        <span class="badge badge-c1">Mẫu C1 (8.5–9.5)</span>
                        <button type="button" class="btn btn-ghost btn-sm spk-one" data-txt="${escapeHtml(qObj.c1)}">${ICONS.volume}</button>
                      </div>
                      <p class="small serif" style="font-size:0.95rem">${escapeHtml(qObj.c1)}</p>
                    </div>
                  </div>
                </article>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderSpeakingPart2(item) {
    return `
      <div class="surface surface-pad stack-5">
        <div>
          <span class="badge badge-c1">${escapeHtml(item.badge)} • 1 phút chuẩn bị + 3 phút nói</span>
          <h2 class="serif" style="font-size:1.38rem;margin-top:6px">${escapeHtml(item.title)}</h2>
        </div>

        <div class="surface-subtle stack-3">
          <div class="row-between">
            <strong>Situation (Tình huống đề bài):</strong>
            <button type="button" class="btn btn-secondary btn-sm spk-one" data-txt="${escapeHtml(item.situationEn + ' ' + item.options.map(o => o.label + ': ' + o.text).join('. '))}">${ICONS.volume} Nghe đề</button>
          </div>
          <p class="serif" style="font-size:1.06rem">${escapeHtml(item.situationEn)}</p>
          <div class="option-trio">
            ${item.options.map(o => `
              <div class="option-box">
                <div class="mono xs" style="color:var(--brass-ink);font-weight:700;margin-bottom:4px">${escapeHtml(o.label)}</div>
                <div style="font-weight:600;font-size:0.94rem">${escapeHtml(o.text)}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="explain-box">
          <strong>Khung phản biện 4 bước ăn trọn điểm Part 2:</strong>
          <ul style="margin:8px 0 0;padding-left:18px" class="stack-2">
            ${item.frameworkVi.map(step => `<li>${escapeHtml(step)}</li>`).join('')}
          </ul>
        </div>

        <div class="grid-2">
          <div class="surface surface-pad stack-3" style="border-top:3px solid var(--emerald)">
            <div class="row-between">
              <span class="badge badge-b2">Bài nói mẫu B2 (7.5)</span>
              <button type="button" class="btn btn-secondary btn-sm spk-one" data-txt="${escapeHtml(item.modelB2)}">${ICONS.volume} Nghe mẫu B2</button>
            </div>
            <div class="model-prose">${escapeHtml(item.modelB2)}</div>
          </div>

          <div class="surface surface-pad stack-3" style="border-top:3px solid var(--brass)">
            <div class="row-between">
              <span class="badge badge-c1">Bài nói mẫu C1 (9.0+)</span>
              <button type="button" class="btn btn-secondary btn-sm spk-one" data-txt="${escapeHtml(item.modelC1)}">${ICONS.volume} Nghe mẫu C1</button>
            </div>
            <div class="model-prose">${escapeHtml(item.modelC1)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderSpeakingPart3(item) {
    return `
      <div class="surface surface-pad stack-5">
        <div>
          <span class="badge badge-c1">${escapeHtml(item.badge)} • 1 phút chuẩn bị + 4 phút trình bày &amp; Follow-up</span>
          <h2 class="serif" style="font-size:1.38rem;margin-top:6px">${escapeHtml(item.title)}</h2>
        </div>

        <div class="mindmap-stage" aria-label="Sơ đồ tư duy VSTEP Speaking Part 3">
          <div class="mm-node mm-top">${escapeHtml(item.nodes.top)}</div>
          <div class="mm-node mm-left">${escapeHtml(item.nodes.left)}</div>
          <div class="mm-node center-topic mm-center">Topic:<br/>${escapeHtml(item.centralTopic)}</div>
          <div class="mm-node mm-right">${escapeHtml(item.nodes.right)}</div>
          <div class="mm-node own-idea mm-bottom">${escapeHtml(item.nodes.ownIdea)}</div>
        </div>

        <div class="grid-2">
          <div class="surface surface-pad stack-3" style="border-top:3px solid var(--emerald)">
            <div class="row-between">
              <span class="badge badge-b2">Bài phát triển chủ đề B2 (7.5)</span>
              <button type="button" class="btn btn-secondary btn-sm spk-one" data-txt="${escapeHtml(item.modelB2)}">${ICONS.volume} Nghe mẫu B2</button>
            </div>
            <div class="model-prose">${escapeHtml(item.modelB2)}</div>
          </div>

          <div class="surface surface-pad stack-3" style="border-top:3px solid var(--brass)">
            <div class="row-between">
              <span class="badge badge-c1">Bài phát triển chủ đề C1 (9.0+)</span>
              <button type="button" class="btn btn-secondary btn-sm spk-one" data-txt="${escapeHtml(item.modelC1)}">${ICONS.volume} Nghe mẫu C1</button>
            </div>
            <div class="model-prose">${escapeHtml(item.modelC1)}</div>
          </div>
        </div>

        <div class="stack-3">
          <h3 class="serif" style="font-size:1.18rem">3 Câu hỏi thảo luận mở rộng (Follow-up Questions phân hóa C1)</h3>
          <div class="grid-3">
            ${item.followUps.map((f, fIdx) => `
              <div class="q-card stack-2">
                <div class="row-between">
                  <span class="mono xs muted">FOLLOW-UP ${fIdx + 1}</span>
                  <button type="button" class="btn btn-ghost btn-sm spk-one" data-txt="${escapeHtml(f.sampleC1)}">${ICONS.volume}</button>
                </div>
                <strong class="small" style="display:block">${escapeHtml(f.q)}</strong>
                <p class="small muted serif" style="font-size:0.93rem">${escapeHtml(f.sampleC1)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     VIEW 6: LEXICAL UPGRADE LADDER B1 -> B2 -> C1 (40 Items)
     ======================================================================== */
  function getFilteredVocab() {
    const q = (state.vSearch || '').trim().toLowerCase();
    return window.VSTEP_VOCAB.filter(it => {
      if (state.vTopic !== 'ALL' && it.topic !== state.vTopic) return false;
      const isM = state.vMastered.includes(it.id);
      if (state.vFilter === 'mastered' && !isM) return false;
      if (state.vFilter === 'unmastered' && isM) return false;
      if (q) {
        const hay = (it.b1 + ' ' + it.b2 + ' ' + it.c1 + ' ' + it.meaningVi + ' ' + it.topic).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function startVocabQuiz() {
    const pool = [...window.VSTEP_VOCAB].sort(() => Math.random() - 0.5).slice(0, 10);
    const questions = pool.map(target => {
      const distractors = [...window.VSTEP_VOCAB]
        .filter(x => x.id !== target.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      const options = [target, ...distractors].sort(() => Math.random() - 0.5);
      return {
        target,
        options,
        picked: null
      };
    });
    state.vQuiz = { idx: 0, score: 0, questions };
  }

  function renderVocab() {
    const topics = ['ALL', ...Array.from(new Set(window.VSTEP_VOCAB.map(v => v.topic)))];
    const items = getFilteredVocab();

    return `
      <section class="stack-5">
        <header class="page-header">
          <div class="row-between">
            <div>
              <span class="kicker">Phương pháp Nâng Bậc Trực Tiếp • 8 Chủ Đề Thi Thật</span>
              <h1 class="page-title">40 Bậc Thang Từ Vựng &amp; Cấu Trúc B1 → B2 → C1</h1>
            </div>
            <div class="surface-subtle" style="padding:10px 16px;text-align:right">
              <div class="xs faint">Tiến độ ghi nhớ</div>
              <div class="mono" style="font-weight:700;color:var(--emerald-ink)">Đã thuộc ${state.vMastered.length} / ${window.VSTEP_VOCAB.length} cụm</div>
            </div>
          </div>
          <p class="page-lead">Thay vì học từ rời rạc, hãy nhìn thẳng vào cách nâng một ý quen thuộc từ mức <strong>B1 phổ thông</strong> lên <strong>B2 chuẩn mực (6.5–7.5)</strong> và <strong>C1 học thuật sắc sảo (8.5–9.5)</strong> để đưa ngay vào bài Viết &amp; Nói.</p>
        </header>

        <div class="row-between">
          <div class="pill-strip">
            <button type="button" class="pill-btn ${state.vMode === 'ladder' ? 'active' : ''}" data-vmode="ladder">Danh sách Bậc thang</button>
            <button type="button" class="pill-btn ${state.vMode === 'flashcard' ? 'active' : ''}" data-vmode="flashcard">Thẻ lật 3D (Flashcards)</button>
            <button type="button" class="pill-btn ${state.vMode === 'quiz' ? 'active' : ''}" data-vmode="quiz">Trắc nghiệm Nâng Bậc</button>
          </div>

          ${state.vMode === 'ladder' ? `
            <div class="row-wrap">
              ${[
                ['all', 'Tất cả'],
                ['unmastered', 'Chưa thuộc'],
                ['mastered', 'Đã thuộc']
              ].map(([k, lbl]) => `
                <button type="button" class="btn ${state.vFilter === k ? 'btn-primary' : 'btn-secondary'} btn-sm" data-vfilter="${k}">${lbl}</button>
              `).join('')}
            </div>
          ` : ''}
        </div>

        ${state.vMode !== 'quiz' ? `
          <div class="grid-2">
            <input type="search" id="vocab-search-input" class="field-input" placeholder="Tìm theo nghĩa tiếng Việt hoặc cụm tiếng Anh..." value="${escapeHtml(state.vSearch)}" />
            <select id="vocab-topic-select" class="field-select">
              ${topics.map(t => `<option value="${escapeHtml(t)}" ${state.vTopic === t ? 'selected' : ''}>${t === 'ALL' ? 'Tất cả 8 chủ đề trọng tâm (' + window.VSTEP_VOCAB.length + ')' : escapeHtml(t)}</option>`).join('')}
            </select>
          </div>
        ` : ''}

        ${state.vMode === 'ladder' ? renderVocabLadderGrid(items) : ''}
        ${state.vMode === 'flashcard' ? renderVocabFlashcard(items) : ''}
        ${state.vMode === 'quiz' ? renderVocabQuiz() : ''}
      </section>
    `;
  }

  function renderVocabLadderGrid(items) {
    if (!items.length) {
      return `<div class="surface surface-pad" style="text-align:center"><p class="muted">Không tìm thấy cụm từ nào khớp với bộ lọc hiện tại.</p></div>`;
    }
    return `
      <div class="grid-2">
        ${items.map(it => {
          const isM = state.vMastered.includes(it.id);
          return `
            <article class="ladder-card ${isM ? 'mastered' : ''}">
              <div class="stack-3">
                <div class="row-between">
                  <div class="row-wrap">
                    <span class="mono xs muted">#${String(it.id).padStart(2, '0')}</span>
                    <span class="badge badge-neutral">${escapeHtml(it.topic)}</span>
                  </div>
                  <button type="button" class="icon-btn spk-one" data-txt="${escapeHtml(it.c1)}" title="Nghe phát âm cụm C1">${ICONS.volume}</button>
                </div>

                <div>
                  <h2 style="font-size:1.05rem;margin-bottom:4px">${escapeHtml(it.meaningVi)}</h2>
                  <div class="mono xs muted">${escapeHtml(it.ipa)}</div>
                </div>

                <div class="ladder-steps">
                  <div class="ladder-tier">
                    <span class="tier-tag tier-b1">B1</span>
                    <span class="muted" style="text-decoration:line-through">${escapeHtml(it.b1)}</span>
                  </div>
                  <div class="ladder-tier">
                    <span class="tier-tag tier-b2">B2</span>
                    <span style="font-weight:600;color:var(--emerald-ink)">${escapeHtml(it.b2)}</span>
                  </div>
                  <div class="ladder-tier">
                    <span class="tier-tag tier-c1">C1</span>
                    <span class="serif" style="font-weight:700;font-size:1.02rem;color:var(--brass-ink)">${escapeHtml(it.c1)}</span>
                  </div>
                </div>

                <div class="surface-subtle small stack-2">
                  <div class="serif" style="font-size:0.96rem;color:var(--ink-1)">“${escapeHtml(it.exampleEn)}”</div>
                  <div class="xs muted">${escapeHtml(it.exampleVi)}</div>
                </div>

                <div class="xs muted"><strong>Ứng dụng phòng thi:</strong> ${escapeHtml(it.noteVi)}</div>
              </div>

              <div class="row-between" style="padding-top:8px;border-top:1px solid var(--line-subtle)">
                <button type="button" class="btn btn-ghost btn-sm spk-one" data-txt="${escapeHtml(it.exampleEn)}">${ICONS.volume} Nghe câu ví dụ</button>
                <button type="button" class="btn ${isM ? 'btn-primary' : 'btn-secondary'} btn-sm" data-vmaster="${it.id}">
                  ${ICONS.check} ${isM ? 'Đã thuộc' : 'Đánh dấu thuộc'}
                </button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderVocabFlashcard(items) {
    if (!items.length) {
      return `<div class="surface surface-pad" style="text-align:center"><p class="muted">Không có thẻ nào trong bộ lọc này.</p></div>`;
    }
    if (state.vCardIdx >= items.length) state.vCardIdx = 0;
    const cur = items[state.vCardIdx];
    const isM = state.vMastered.includes(cur.id);

    return `
      <div class="flashcard-wrap stack-4">
        <div class="row-between small muted">
          <span class="mono">Thẻ ${state.vCardIdx + 1} / ${items.length}</span>
          <span>Chạm vào thẻ để lật xem bậc nâng cấp B2 → C1</span>
        </div>

        <div class="flashcard-3d ${state.vFlipped ? 'flipped' : ''}" id="vocab-fc-card">
          <div class="fc-face">
            <span class="badge badge-neutral" style="margin-bottom:12px">${escapeHtml(cur.topic)}</span>
            <div class="xs muted" style="margin-bottom:6px">Ý diễn đạt tiếng Việt &amp; Mức B1 phổ thông:</div>
            <h2 class="serif" style="font-size:1.45rem;margin-bottom:12px">${escapeHtml(cur.meaningVi)}</h2>
            <div class="surface-subtle small">B1: <del>${escapeHtml(cur.b1)}</del></div>
            <div class="xs faint" style="margin-top:20px">Chạm để lật xem cụm B2 &amp; C1 →</div>
          </div>

          <div class="fc-face fc-back">
            <span class="badge badge-b2" style="margin-bottom:6px">B2: ${escapeHtml(cur.b2)}</span>
            <h2 class="serif" style="font-size:1.5rem;color:var(--brass-ink);margin:6px 0">${escapeHtml(cur.c1)}</h2>
            <div class="mono xs muted" style="margin-bottom:12px">${escapeHtml(cur.ipa)}</div>
            <p class="small serif" style="max-width:48ch">“${escapeHtml(cur.exampleEn)}”</p>
            <p class="xs muted" style="margin-top:6px">${escapeHtml(cur.exampleVi)}</p>
          </div>
        </div>

        <div class="row-between">
          <button type="button" class="btn btn-secondary" id="fc-prev-btn">← Trước</button>
          <div class="row-wrap">
            <button type="button" class="btn btn-secondary spk-one" data-txt="${escapeHtml(cur.c1)}">${ICONS.volume} Phát âm C1</button>
            <button type="button" class="btn ${isM ? 'btn-primary' : 'btn-brass'}" data-vmaster="${cur.id}">
              ${ICONS.check} ${isM ? 'Đã thuộc' : 'Đánh dấu thuộc'}
            </button>
          </div>
          <button type="button" class="btn btn-secondary" id="fc-next-btn">Tiếp →</button>
        </div>
      </div>
    `;
  }

  function renderVocabQuiz() {
    if (!state.vQuiz) startVocabQuiz();
    const qz = state.vQuiz;
    if (qz.idx >= qz.questions.length) {
      return `
        <div class="surface surface-pad" style="max-width:580px;margin:0 auto;text-align:center">
          <span class="kicker">Hoàn thành bài kiểm tra phản xạ</span>
          <div class="overall-big">${qz.score}/${qz.questions.length}</div>
          <p class="muted" style="margin-bottom:20px">
            ${qz.score >= 8 ? 'Phản xạ từ vựng C1 rất sắc bén! Hãy đưa ngay các cụm này vào phòng luyện Viết Task 2.' : 'Khởi đầu tốt! Hãy lật lại thẻ các cụm chưa nhớ để ghi sâu vào trí nhớ dài hạn.'}
          </p>
          <button type="button" class="btn btn-primary" id="restart-vquiz-btn">Làm lượt 10 câu mới</button>
        </div>
      `;
    }

    const cur = qz.questions[qz.idx];
    const answered = cur.picked !== null;

    return `
      <div class="surface surface-pad stack-4" style="max-width:660px;margin:0 auto">
        <div class="row-between">
          <span class="mono xs muted">CÂU ${qz.idx + 1} / ${qz.questions.length}</span>
          <span class="badge badge-b2">Điểm: ${qz.score}</span>
        </div>
        <div>
          <div class="xs muted">Chọn cụm học thuật <strong>C1</strong> nâng cấp chuẩn xác nhất cho ý:</div>
          <h2 class="serif" style="font-size:1.3rem;margin-top:6px">${escapeHtml(cur.target.meaningVi)}</h2>
          <div class="small muted" style="margin-top:4px">(Thay thế cho mức B1: “<del>${escapeHtml(cur.target.b1)}</del>”)</div>
        </div>

        <div class="choice-list">
          ${cur.options.map((opt, oIdx) => {
            let cls = 'choice-btn';
            if (answered) {
              if (opt.id === cur.target.id) cls += ' correct';
              else if (cur.picked === oIdx) cls += ' wrong';
            }
            return `
              <button type="button" class="${cls}" data-vqopt="${oIdx}" ${answered ? 'disabled' : ''}>
                <span class="choice-letter">${String.fromCharCode(65 + oIdx)}</span>
                <span class="serif" style="font-size:0.98rem">${escapeHtml(opt.c1)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${answered ? `
          <div class="explain-box">
            <strong>Bậc trung gian B2:</strong> ${escapeHtml(cur.target.b2)}<br/>
            <strong>Ví dụ áp dụng:</strong> “${escapeHtml(cur.target.exampleEn)}”
          </div>
          <div class="row-between">
            <button type="button" class="btn btn-secondary btn-sm spk-one" data-txt="${escapeHtml(cur.target.c1)}">${ICONS.volume} Nghe phát âm</button>
            <button type="button" class="btn btn-primary" id="next-vquiz-btn">${qz.idx + 1 === qz.questions.length ? 'Xem kết quả' : 'Câu tiếp theo →'}</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  /* ========================================================================
     VIEW 7: OFFICIAL SCORE CALCULATOR & ROUNDING PLANNER (Tính điểm)
     ======================================================================== */
  function computeVstepScores(c) {
    const lRaw = (c.lCorrect / 35) * 10;
    const rRaw = (c.rCorrect / 40) * 10;
    const wRaw = (Number(c.wTask1) + Number(c.wTask2) * 2) / 3;
    const sRaw = (Number(c.sGram) + Number(c.sVocab) + Number(c.sPron) + Number(c.sFlu)) / 4;

    const lScore = roundVstepHalf(lRaw);
    const rScore = roundVstepHalf(rRaw);
    const wScore = roundVstepHalf(wRaw);
    const sScore = roundVstepHalf(sRaw);

    const avgRaw = (lScore + rScore + wScore + sScore) / 4;
    const overall = roundVstepHalf(avgRaw);
    return { lScore, rScore, wScore, sScore, avgRaw, overall };
  }

  function renderScoreCalculator() {
    const c = state.calc;
    const res = computeVstepScores(c);
    const levelInfo = classifyVstepLevel(res.overall);

    const targetCut = state.target === 'C1' ? 8.25 : 5.75;
    const targetName = state.target === 'C1' ? '8.5 (Chứng chỉ C1)' : '6.0 (Chứng chỉ B2)';
    const gapAvg = targetCut - res.avgRaw;
    const gapTotalSkillPts = Math.max(0, Math.ceil((gapAvg * 4) * 2) / 2);

    return `
      <section class="stack-6">
        <header class="page-header">
          <span class="kicker">Quyết định 729/QĐ-BGDĐT • Công Cụ Quy Đổi Chính Xác</span>
          <h1 class="page-title">Máy Tính Điểm VSTEP &amp; Chiến Thuật Làm Tròn</h1>
          <p class="page-lead">Mỗi kỹ năng chấm trên thang 10 (làm tròn đến 0.5). Điểm Overall là trung bình cộng 4 kỹ năng: phần lẻ từ <strong>.25 đến dưới .75 làm tròn thành .5</strong>; từ <strong>.75 trở lên làm tròn lên .0 kế tiếp</strong>.</p>
        </header>

        <div class="grid-2" style="align-items:start">
          <div class="surface surface-pad stack-5">
            <div class="stack-2">
              <div class="row-between">
                <strong id="lbl-l-title">1. Nghe hiểu — Listening (${c.lCorrect} / 35 câu đúng)</strong>
                <span class="badge badge-b2 mono" id="lbl-l-badge">${formatScore(res.lScore)} / 10</span>
              </div>
              <input type="range" min="0" max="35" step="1" value="${c.lCorrect}" data-calc="lCorrect" class="range-slider" />
              <div class="xs muted" id="lbl-l-math">Công thức: (${c.lCorrect} ÷ 35) × 10 = ${((c.lCorrect / 35) * 10).toFixed(2)} → Làm tròn: <strong>${formatScore(res.lScore)}</strong></div>
            </div>

            <div class="stack-2">
              <div class="row-between">
                <strong id="lbl-r-title">2. Đọc hiểu — Reading (${c.rCorrect} / 40 câu đúng)</strong>
                <span class="badge badge-b2 mono" id="lbl-r-badge">${formatScore(res.rScore)} / 10</span>
              </div>
              <input type="range" min="0" max="40" step="1" value="${c.rCorrect}" data-calc="rCorrect" class="range-slider" />
              <div class="xs muted" id="lbl-r-math">Công thức: (${c.rCorrect} ÷ 40) × 10 = ${((c.rCorrect / 40) * 10).toFixed(2)} → Làm tròn: <strong>${formatScore(res.rScore)}</strong></div>
            </div>

            <div class="stack-3" style="padding-top:8px;border-top:1px solid var(--line-subtle)">
              <div class="row-between">
                <strong>3. Viết — Writing (Task 2 nhân hệ số 2)</strong>
                <span class="badge badge-c1 mono" id="lbl-w-badge">${formatScore(res.wScore)} / 10</span>
              </div>
              <div class="grid-2">
                <div>
                  <label class="xs muted">Task 1 — Thư/Email: <strong class="mono" id="lbl-wt1">${formatScore(c.wTask1)}</strong></label>
                  <input type="range" min="0" max="10" step="0.5" value="${c.wTask1}" data-calc="wTask1" class="range-slider" />
                </div>
                <div>
                  <label class="xs muted">Task 2 — Bài luận (×2): <strong class="mono" id="lbl-wt2">${formatScore(c.wTask2)}</strong></label>
                  <input type="range" min="0" max="10" step="0.5" value="${c.wTask2}" data-calc="wTask2" class="range-slider" />
                </div>
              </div>
              <div class="xs muted" id="lbl-w-math">Công thức: (${formatScore(c.wTask1)} + ${formatScore(c.wTask2)} × 2) ÷ 3 = ${((Number(c.wTask1) + Number(c.wTask2) * 2) / 3).toFixed(2)} → Làm tròn: <strong>${formatScore(res.wScore)}</strong></div>
            </div>

            <div class="stack-3" style="padding-top:8px;border-top:1px solid var(--line-subtle)">
              <div class="row-between">
                <strong>4. Nói — Speaking (4 tiêu chí giám khảo)</strong>
                <span class="badge badge-c1 mono" id="lbl-s-badge">${formatScore(res.sScore)} / 10</span>
              </div>
              <div class="grid-2">
                <div>
                  <label class="xs muted">Ngữ pháp (Grammar): <strong class="mono" id="lbl-sgram">${formatScore(c.sGram)}</strong></label>
                  <input type="range" min="0" max="10" step="0.5" value="${c.sGram}" data-calc="sGram" class="range-slider" />
                </div>
                <div>
                  <label class="xs muted">Từ vựng (Vocabulary): <strong class="mono" id="lbl-svocab">${formatScore(c.sVocab)}</strong></label>
                  <input type="range" min="0" max="10" step="0.5" value="${c.sVocab}" data-calc="sVocab" class="range-slider" />
                </div>
                <div>
                  <label class="xs muted">Phát âm (Pronunciation): <strong class="mono" id="lbl-spron">${formatScore(c.sPron)}</strong></label>
                  <input type="range" min="0" max="10" step="0.5" value="${c.sPron}" data-calc="sPron" class="range-slider" />
                </div>
                <div>
                  <label class="xs muted">Trôi chảy &amp; Mạch lạc: <strong class="mono" id="lbl-sflu">${formatScore(c.sFlu)}</strong></label>
                  <input type="range" min="0" max="10" step="0.5" value="${c.sFlu}" data-calc="sFlu" class="range-slider" />
                </div>
              </div>
            </div>
          </div>

          <div class="stack-4">
            <div class="score-display-card" id="score-summary-box">
              ${renderScoreSummaryInner(res, levelInfo, gapTotalSkillPts, targetCut, targetName)}
            </div>

            <div class="surface surface-pad stack-3">
              <div class="row-between">
                <div>
                  <h2 style="font-size:1.02rem">Bảng quy đổi nhanh số câu đúng Nghe &amp; Đọc</h2>
                  <p class="xs muted">Đối chiếu mốc câu đúng cần đạt cho B2 (6.0+) và C1 (8.5+)</p>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" id="toggle-conv-table-btn">
                  ${c.showTable ? 'Thu gọn bảng' : 'Xem bảng quy đổi'}
                </button>
              </div>

              <div class="grid-2">
                <div class="surface-subtle small">
                  <strong>Mốc vàng B2 (6.0 điểm kỹ năng):</strong><br/>
                  • Nghe: <strong>21 / 35 câu</strong> (6.0)<br/>
                  • Đọc: <strong>23–24 / 40 câu</strong> (5.75 → 6.0)
                </div>
                <div class="surface-subtle small">
                  <strong>Mốc vàng C1 (8.5 điểm kỹ năng):</strong><br/>
                  • Nghe: <strong>29–30 / 35 câu</strong> (8.29 → 8.5)<br/>
                  • Đọc: <strong>33–34 / 40 câu</strong> (8.25 → 8.5)
                </div>
              </div>

              ${c.showTable ? renderFullConversionTable() : ''}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderScoreSummaryInner(res, levelInfo, gapTotalSkillPts, targetCut, targetName) {
    return `
      <span class="badge ${levelInfo.badgeClass}">${escapeHtml(levelInfo.label)}</span>
      <div class="overall-big ${res.overall >= 8.5 ? 'is-c1' : ''}">${formatScore(res.overall)}</div>
      <div class="mono small muted">Trung bình cộng chưa làm tròn: <strong>${res.avgRaw.toFixed(3)}</strong> / 10</div>
      <p class="small" style="margin-top:10px;font-weight:600">${escapeHtml(levelInfo.cefr)}</p>
      <p class="xs muted" style="margin-top:4px;max-width:46ch;margin-left:auto;margin-right:auto">${escapeHtml(levelInfo.descVi)}</p>

      <div class="explain-box" style="text-align:left;margin-top:18px">
        ${res.avgRaw >= targetCut
          ? `<strong>Chúc mừng!</strong> Tổ hợp điểm này đạt trung bình thô <strong>${res.avgRaw.toFixed(2)} ≥ ${targetCut}</strong>, chính thức cán mốc <strong>${targetName}</strong>.`
          : `<strong>Gợi ý chiến thuật chạm mốc ${targetName}:</strong> Bạn chỉ cần tăng thêm tổng cộng <strong>+${formatScore(gapTotalSkillPts)} điểm thành phần</strong> ở bất kỳ kỹ năng nào (ví dụ đúng thêm ~${Math.ceil(gapTotalSkillPts * 4)} câu Đọc hoặc nâng 0.5–1.0 điểm bài luận Task 2) để chạm mốc làm tròn có lợi <strong>${targetCut}</strong>.`}
      </div>
    `;
  }

  function renderFullConversionTable() {
    const rows = [
      ['33–35 / 35', '37–40 / 40', '9.5 – 10.0', 'C1 xuất sắc'],
      ['29–32 / 35', '33–36 / 40', '8.5 – 9.0', 'Chuẩn Bậc 5 (C1)'],
      ['26–28 / 35', '29–32 / 40', '7.5 – 8.0', 'B2 cao (Gánh điểm tốt)'],
      ['21–25 / 35', '23–28 / 40', '6.0 – 7.0', 'Chuẩn Bậc 4 (B2)'],
      ['14–20 / 35', '15–22 / 40', '4.0 – 5.5', 'Bậc 3 (B1)']
    ];
    return `
      <div style="overflow-x:auto;margin-top:8px">
        <table class="conv-table">
          <thead>
            <tr>
              <th>Nghe (35 câu)</th>
              <th>Đọc (40 câu)</th>
              <th>Điểm thang 10</th>
              <th>Mức năng lực</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `
              <tr>
                <td class="mono">${r[0]}</td>
                <td class="mono">${r[1]}</td>
                <td class="mono" style="font-weight:700">${r[2]}</td>
                <td>${r[3]}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  /* ========================================================================
     Master Render & Event Delegation
     ======================================================================== */
  function render() {
    const root = document.getElementById('app-root');
    if (!root) return;

    if (state.tab === 'roadmap') root.innerHTML = renderRoadmap();
    else if (state.tab === 'listening') root.innerHTML = renderListening();
    else if (state.tab === 'reading') root.innerHTML = renderReading();
    else if (state.tab === 'writing') root.innerHTML = renderWriting();
    else if (state.tab === 'speaking') root.innerHTML = renderSpeaking();
    else if (state.tab === 'vocab') root.innerHTML = renderVocab();
    else if (state.tab === 'score') root.innerHTML = renderScoreCalculator();

    if (state.tab === 'reading' && state.rActiveEv) {
      highlightEvidenceInDOM(state.rActiveEv, false);
    }
  }

  function highlightEvidenceInDOM(evId, shouldScroll) {
    document.querySelectorAll('mark.ev-mark').forEach(m => {
      m.classList.toggle('highlighted', m.getAttribute('data-ev') === evId);
    });
    if (shouldScroll) {
      const target = document.querySelector(`mark.ev-mark[data-ev="${evId}"]`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  function toggleReadingTimer() {
    if (state.rTimerOn) {
      clearInterval(activeInterval);
      activeInterval = null;
      state.rTimerOn = false;
      render();
      return;
    }
    state.rTimerOn = true;
    render();
    activeInterval = setInterval(() => {
      if (state.rTimerSec > 0) {
        state.rTimerSec -= 1;
        const el = document.getElementById('reading-clock-readout');
        if (el) el.textContent = formatClock(state.rTimerSec);
      } else {
        clearTimers();
        render();
      }
    }, 1000);
  }

  function toggleWritingTimer(minutes) {
    if (state.wTimerOn) {
      clearInterval(activeInterval);
      activeInterval = null;
      state.wTimerOn = false;
      render();
      return;
    }
    if (state.wTimerSec <= 0) state.wTimerSec = minutes * 60;
    state.wTimerOn = true;
    render();
    activeInterval = setInterval(() => {
      if (state.wTimerSec > 0) {
        state.wTimerSec -= 1;
        const el = document.getElementById('writing-clock-readout');
        if (el) el.textContent = formatClock(state.wTimerSec);
      } else {
        clearTimers();
        render();
      }
    }, 1000);
  }

  function toggleSpeakingSimulation() {
    if (state.sPhase !== 'idle') {
      clearTimers();
      state.sTimerSec = 0;
      render();
      return;
    }
    const list = window.VSTEP_SPEAKING[state.sPart];
    const item = list[state.sIdx];
    if (state.sPart === 'part1') {
      state.sPhase = 'speak';
      state.sTimerSec = 180;
    } else {
      state.sPhase = 'prep';
      state.sTimerSec = item.prepSeconds || 60;
    }
    render();

    activeInterval = setInterval(() => {
      if (state.sTimerSec > 1) {
        state.sTimerSec -= 1;
        const el = document.getElementById('speak-clock-readout');
        if (el) el.textContent = formatClock(state.sTimerSec);
      } else if (state.sPhase === 'prep') {
        state.sPhase = 'speak';
        state.sTimerSec = item.speakSeconds || 180;
        const lbl = document.getElementById('speak-phase-label');
        const el = document.getElementById('speak-clock-readout');
        if (lbl) lbl.textContent = 'HẾT 1 PHÚT CHUẨN BỊ — BẮT ĐẦU TRÌNH BÀY!';
        if (el) el.textContent = formatClock(state.sTimerSec);
      } else {
        clearTimers();
        state.sTimerSec = 0;
        render();
      }
    }, 1000);
  }

  async function toggleMicRecorder() {
    if (state.sRecording) {
      stopMicRecording();
      render();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      state.sMicMsg = 'Trình duyệt hiện tại không hỗ trợ MediaRecorder.';
      render();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) audioChunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        if (audioChunks.length) {
          const blob = new Blob(audioChunks, { type: 'audio/webm' });
          if (state.sAudioUrl) URL.revokeObjectURL(state.sAudioUrl);
          state.sAudioUrl = URL.createObjectURL(blob);
          state.sMicMsg = 'Đã lưu bản thu — bấm Play để tự nghe lại.';
        }
        state.sRecording = false;
        render();
      };
      mediaRecorder.start();
      state.sRecording = true;
      state.sMicMsg = 'Đang thu âm...';
      render();
    } catch (_) {
      state.sMicMsg = 'Chưa cấp quyền Micro trên trình duyệt.';
      render();
    }
  }

  /* ========================================================================
     Initialization & Global Listeners
     ======================================================================== */
  function initEvents() {
    document.getElementById('brand-home-btn').addEventListener('click', () => switchTab('roadmap'));

    document.getElementById('theme-toggle-btn').addEventListener('click', () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      persist();
      applyHeaderState();
    });

    document.querySelectorAll('.target-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        state.target = btn.getAttribute('data-target');
        persist();
        applyHeaderState();
        render();
      });
    });

    document.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
    });

    const root = document.getElementById('app-root');

    root.addEventListener('click', (e) => {
      const goBtn = e.target.closest('[data-go]');
      if (goBtn) {
        switchTab(goBtn.getAttribute('data-go'));
        return;
      }

      const spkOne = e.target.closest('.spk-one');
      if (spkOne) {
        speakSingle(spkOne.getAttribute('data-txt'), 'Woman');
        return;
      }

      // Listening handlers
      const lPartBtn = e.target.closest('[data-lpart]');
      if (lPartBtn) {
        stopSpeech(true);
        state.lPartId = lPartBtn.getAttribute('data-lpart');
        state.lRecIdx = 0;
        render();
        return;
      }

      const lRecBtn = e.target.closest('[data-lrec]');
      if (lRecBtn) {
        stopSpeech(true);
        state.lRecIdx = Number(lRecBtn.getAttribute('data-lrec'));
        render();
        return;
      }

      if (e.target.closest('#listen-play-btn')) {
        const part = window.VSTEP_LISTENING.find(p => p.id === state.lPartId);
        speakRecording(part.recordings[state.lRecIdx]);
        return;
      }

      if (e.target.closest('#toggle-script-btn')) {
        const part = window.VSTEP_LISTENING.find(p => p.id === state.lPartId);
        const rec = part.recordings[state.lRecIdx];
        state.lShowScript[rec.id] = !state.lShowScript[rec.id];
        render();
        return;
      }

      const rateBtn = e.target.closest('[data-rate]');
      if (rateBtn) {
        state.speechRate = Number(rateBtn.getAttribute('data-rate'));
        persist();
        render();
        return;
      }

      const scriptLine = e.target.closest('.script-line');
      if (scriptLine) {
        const part = window.VSTEP_LISTENING.find(p => p.id === state.lPartId);
        const rec = part.recordings[state.lRecIdx];
        speakRecording(rec, Number(scriptLine.getAttribute('data-line-idx')));
        return;
      }

      const lChoice = e.target.closest('[data-lq]');
      if (lChoice) {
        const part = window.VSTEP_LISTENING.find(p => p.id === state.lPartId);
        const rec = part.recordings[state.lRecIdx];
        if (state.lChecked[rec.id]) return;
        const qNum = Number(lChoice.getAttribute('data-lq'));
        state.lAnswers[qNum] = Number(lChoice.getAttribute('data-lopt'));
        persist();
        render();
        return;
      }

      if (e.target.closest('#check-listen-btn')) {
        const part = window.VSTEP_LISTENING.find(p => p.id === state.lPartId);
        const rec = part.recordings[state.lRecIdx];
        state.lChecked[rec.id] = true;
        state.lShowScript[rec.id] = true;
        persist();
        render();
        return;
      }

      if (e.target.closest('#reset-listen-rec-btn')) {
        const part = window.VSTEP_LISTENING.find(p => p.id === state.lPartId);
        const rec = part.recordings[state.lRecIdx];
        delete state.lChecked[rec.id];
        rec.questions.forEach(q => delete state.lAnswers[q.qNum]);
        persist();
        render();
        return;
      }

      if (e.target.closest('#prev-lrec-btn')) {
        stopSpeech(true);
        state.lRecIdx = Math.max(0, state.lRecIdx - 1);
        render();
        return;
      }
      if (e.target.closest('#next-lrec-btn')) {
        stopSpeech(true);
        state.lRecIdx += 1;
        render();
        return;
      }

      // Reading handlers
      const rPassBtn = e.target.closest('[data-rpass]');
      if (rPassBtn) {
        state.rPassIdx = Number(rPassBtn.getAttribute('data-rpass'));
        state.rActiveEv = null;
        render();
        return;
      }

      if (e.target.closest('#reading-timer-toggle')) {
        toggleReadingTimer();
        return;
      }

      const rChoice = e.target.closest('[data-rq]');
      if (rChoice) {
        const passage = window.VSTEP_READING[state.rPassIdx];
        if (state.rChecked[passage.id]) return;
        const qId = rChoice.getAttribute('data-rq');
        state.rAnswers[qId] = Number(rChoice.getAttribute('data-ropt'));
        persist();
        render();
        return;
      }

      if (e.target.closest('#check-reading-btn')) {
        const passage = window.VSTEP_READING[state.rPassIdx];
        state.rChecked[passage.id] = true;
        persist();
        render();
        return;
      }

      if (e.target.closest('#reset-reading-btn')) {
        const passage = window.VSTEP_READING[state.rPassIdx];
        delete state.rChecked[passage.id];
        passage.questions.forEach(q => delete state.rAnswers[q.id]);
        state.rActiveEv = null;
        persist();
        render();
        return;
      }

      const evBtn = e.target.closest('.ev-jump-btn');
      if (evBtn) {
        const evId = evBtn.getAttribute('data-ev');
        state.rActiveEv = evId;
        highlightEvidenceInDOM(evId, true);
        return;
      }

      if (e.target.closest('#prev-rpass-btn')) {
        state.rPassIdx = Math.max(0, state.rPassIdx - 1);
        state.rActiveEv = null;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
        return;
      }

      if (e.target.closest('#next-rpass-btn')) {
        state.rPassIdx = Math.min(window.VSTEP_READING.length - 1, state.rPassIdx + 1);
        state.rActiveEv = null;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
        return;
      }

      // Writing handlers
      const wTaskBtn = e.target.closest('[data-wtask]');
      if (wTaskBtn) {
        clearTimers();
        state.wTask = wTaskBtn.getAttribute('data-wtask');
        state.wIdx = 0;
        state.wTimerSec = state.wTask === 'task1' ? 1200 : 2400;
        render();
        return;
      }

      const wIdxBtn = e.target.closest('[data-widx]');
      if (wIdxBtn) {
        clearTimers();
        state.wIdx = Number(wIdxBtn.getAttribute('data-widx'));
        state.wTimerSec = state.wTask === 'task1' ? 1200 : 2400;
        render();
        return;
      }

      const wViewBtn = e.target.closest('[data-wview]');
      if (wViewBtn) {
        state.wView = wViewBtn.getAttribute('data-wview');
        render();
        return;
      }

      if (e.target.closest('#writing-timer-toggle')) {
        const item = window.VSTEP_WRITING[state.wTask][state.wIdx];
        toggleWritingTimer(item.minutes);
        return;
      }

      if (e.target.closest('#writing-timer-reset')) {
        clearTimers();
        const item = window.VSTEP_WRITING[state.wTask][state.wIdx];
        state.wTimerSec = item.minutes * 60;
        render();
        return;
      }

      const insertBtn = e.target.closest('[data-insert]');
      if (insertBtn) {
        const phrase = insertBtn.getAttribute('data-insert');
        const item = window.VSTEP_WRITING[state.wTask][state.wIdx];
        const ta = document.getElementById('writing-textarea');
        if (ta) {
          const start = ta.selectionStart || ta.value.length;
          const end = ta.selectionEnd || ta.value.length;
          const prefix = start > 0 && !/\s$/.test(ta.value.slice(0, start)) ? ' ' : '';
          ta.value = ta.value.slice(0, start) + prefix + phrase + ' ' + ta.value.slice(end);
          state.wDrafts[item.id] = ta.value;
          persist();
          const metricsHost = document.getElementById('writing-live-metrics');
          if (metricsHost) {
            metricsHost.outerHTML = renderWritingMetricsHtml(analyzeWritingDraft(ta.value, item.minWords));
          }
          ta.focus();
        }
        return;
      }

      // Speaking handlers
      const sPartBtn = e.target.closest('[data-spart]');
      if (sPartBtn) {
        clearTimers();
        stopSpeech(true);
        state.sPart = sPartBtn.getAttribute('data-spart');
        state.sIdx = 0;
        state.sTimerSec = 0;
        render();
        return;
      }

      const sIdxBtn = e.target.closest('[data-sidx]');
      if (sIdxBtn) {
        clearTimers();
        stopSpeech(true);
        state.sIdx = Number(sIdxBtn.getAttribute('data-sidx'));
        state.sTimerSec = 0;
        render();
        return;
      }

      if (e.target.closest('#speak-sim-start-btn')) {
        toggleSpeakingSimulation();
        return;
      }

      if (e.target.closest('#mic-record-btn')) {
        toggleMicRecorder();
        return;
      }

      // Vocab handlers
      const vModeBtn = e.target.closest('[data-vmode]');
      if (vModeBtn) {
        state.vMode = vModeBtn.getAttribute('data-vmode');
        state.vFlipped = false;
        if (state.vMode === 'quiz' && !state.vQuiz) startVocabQuiz();
        render();
        return;
      }

      const vFilterBtn = e.target.closest('[data-vfilter]');
      if (vFilterBtn) {
        state.vFilter = vFilterBtn.getAttribute('data-vfilter');
        state.vCardIdx = 0;
        render();
        return;
      }

      const vMasterBtn = e.target.closest('[data-vmaster]');
      if (vMasterBtn) {
        const id = Number(vMasterBtn.getAttribute('data-vmaster'));
        if (state.vMastered.includes(id)) {
          state.vMastered = state.vMastered.filter(x => x !== id);
        } else {
          state.vMastered.push(id);
        }
        persist();
        render();
        return;
      }

      if (e.target.closest('#vocab-fc-card')) {
        state.vFlipped = !state.vFlipped;
        const cardEl = document.getElementById('vocab-fc-card');
        if (cardEl) cardEl.classList.toggle('flipped', state.vFlipped);
        return;
      }

      if (e.target.closest('#fc-prev-btn')) {
        const items = getFilteredVocab();
        if (items.length) {
          state.vCardIdx = (state.vCardIdx - 1 + items.length) % items.length;
          state.vFlipped = false;
          render();
        }
        return;
      }

      if (e.target.closest('#fc-next-btn')) {
        const items = getFilteredVocab();
        if (items.length) {
          state.vCardIdx = (state.vCardIdx + 1) % items.length;
          state.vFlipped = false;
          render();
        }
        return;
      }

      const vqOpt = e.target.closest('[data-vqopt]');
      if (vqOpt && state.vQuiz) {
        const oIdx = Number(vqOpt.getAttribute('data-vqopt'));
        const cur = state.vQuiz.questions[state.vQuiz.idx];
        if (cur.picked !== null) return;
        cur.picked = oIdx;
        if (cur.options[oIdx].id === cur.target.id) {
          state.vQuiz.score += 1;
          if (!state.vMastered.includes(cur.target.id)) {
            state.vMastered.push(cur.target.id);
            persist();
          }
        }
        speakSingle(cur.target.c1, 'Woman');
        render();
        return;
      }

      if (e.target.closest('#next-vquiz-btn') && state.vQuiz) {
        state.vQuiz.idx += 1;
        render();
        return;
      }

      if (e.target.closest('#restart-vquiz-btn')) {
        startVocabQuiz();
        render();
        return;
      }

      // Score calculator table toggle
      if (e.target.closest('#toggle-conv-table-btn')) {
        state.calc.showTable = !state.calc.showTable;
        persist();
        render();
      }
    });

    root.addEventListener('input', (e) => {
      if (e.target.id === 'writing-textarea') {
        const item = window.VSTEP_WRITING[state.wTask][state.wIdx];
        state.wDrafts[item.id] = e.target.value;
        persist();
        const metricsHost = document.getElementById('writing-live-metrics');
        if (metricsHost) {
          metricsHost.outerHTML = renderWritingMetricsHtml(analyzeWritingDraft(e.target.value, item.minWords));
        }
        return;
      }

      if (e.target.id === 'vocab-search-input') {
        const pos = e.target.selectionStart;
        state.vSearch = e.target.value;
        state.vCardIdx = 0;
        render();
        const nextInput = document.getElementById('vocab-search-input');
        if (nextInput) {
          nextInput.focus();
          try { nextInput.setSelectionRange(pos, pos); } catch (_) {}
        }
        return;
      }

      const calcField = e.target.getAttribute('data-calc');
      if (calcField) {
        state.calc[calcField] = Number(e.target.value);
        persist();
        const c = state.calc;
        const res = computeVstepScores(c);
        const levelInfo = classifyVstepLevel(res.overall);
        const targetCut = state.target === 'C1' ? 8.25 : 5.75;
        const targetName = state.target === 'C1' ? '8.5 (Chứng chỉ C1)' : '6.0 (Chứng chỉ B2)';
        const gapAvg = targetCut - res.avgRaw;
        const gapTotalSkillPts = Math.max(0, Math.ceil((gapAvg * 4) * 2) / 2);

        const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
        const setHtml = (id, v) => { const el = document.getElementById(id); if (el) el.innerHTML = v; };

        setTxt('lbl-l-title', `1. Nghe hiểu — Listening (${c.lCorrect} / 35 câu đúng)`);
        setTxt('lbl-l-badge', `${formatScore(res.lScore)} / 10`);
        setHtml('lbl-l-math', `Công thức: (${c.lCorrect} ÷ 35) × 10 = ${((c.lCorrect / 35) * 10).toFixed(2)} → Làm tròn: <strong>${formatScore(res.lScore)}</strong>`);

        setTxt('lbl-r-title', `2. Đọc hiểu — Reading (${c.rCorrect} / 40 câu đúng)`);
        setTxt('lbl-r-badge', `${formatScore(res.rScore)} / 10`);
        setHtml('lbl-r-math', `Công thức: (${c.rCorrect} ÷ 40) × 10 = ${((c.rCorrect / 40) * 10).toFixed(2)} → Làm tròn: <strong>${formatScore(res.rScore)}</strong>`);

        setTxt('lbl-w-badge', `${formatScore(res.wScore)} / 10`);
        setTxt('lbl-wt1', formatScore(c.wTask1));
        setTxt('lbl-wt2', formatScore(c.wTask2));
        setHtml('lbl-w-math', `Công thức: (${formatScore(c.wTask1)} + ${formatScore(c.wTask2)} × 2) ÷ 3 = ${((Number(c.wTask1) + Number(c.wTask2) * 2) / 3).toFixed(2)} → Làm tròn: <strong>${formatScore(res.wScore)}</strong>`);

        setTxt('lbl-s-badge', `${formatScore(res.sScore)} / 10`);
        setTxt('lbl-sgram', formatScore(c.sGram));
        setTxt('lbl-svocab', formatScore(c.sVocab));
        setTxt('lbl-spron', formatScore(c.sPron));
        setTxt('lbl-sflu', formatScore(c.sFlu));

        setHtml('score-summary-box', renderScoreSummaryInner(res, levelInfo, gapTotalSkillPts, targetCut, targetName));
      }
    });

    root.addEventListener('change', (e) => {
      if (e.target.id === 'vocab-topic-select') {
        state.vTopic = e.target.value;
        state.vCardIdx = 0;
        render();
        return;
      }

      const wCheckKey = e.target.getAttribute('data-wcheck');
      if (wCheckKey) {
        state.wChecks[wCheckKey] = e.target.checked;
        persist();
        render();
      }
    });

    if (window.speechSynthesis && window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }

    if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }

  applyHeaderState();
  initEvents();
  render();
})();
