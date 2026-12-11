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
    calc: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="10" y2="10"/><line x1="14" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="10" y2="14"/><line x1="14" y1="14" x2="16" y2="14"/><line x1="8" y1="18" x2="16" y2="18"/></svg>',
    exam: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>'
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

    // Listening state (Full 35-Q Bank)
    lPartId: 'part1',
    lRecIdx: 0,
    lAnswers: saved.lAnswers || {},     // { [qNum]: optionIndex }
    lChecked: saved.lChecked || {},     // { [recId]: true }
    lShowScript: {},                    // { [recId]: true }
    speechRate: saved.speechRate || 1.0,
    playingRecId: null,
    playingLineIdx: -1,

    // Reading state (Full 40-Q Bank)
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

    // 10 Practice Exams Suite (5 B2 + 5 C1)
    exLevel: saved.target || 'B2',      // 'B2' or 'C1'
    exActiveId: null,                   // null = list overview | 'b2-01'..'c1-05'
    exSkill: 'listening',               // 'listening' | 'reading' | 'writing' | 'speaking' | 'summary'
    exWTask: 'task2',                   // 'task1' | 'task2'
    exSPart: 'part2',                   // 'part1' | 'part2' | 'part3'
    exLAns: saved.exLAns || {},         // { [examId_qNum]: optionIdx }
    exLChk: saved.exLChk || {},         // { [examId]: true }
    exLScript: {},                      // { [recId]: true }
    exRAns: saved.exRAns || {},         // { [qId]: optionIdx }
    exRChk: saved.exRChk || {},         // { [examId]: true }
    exActiveEv: null,
    exWDraft: saved.exWDraft || {},     // { [examId_task]: text }
    exSelf: saved.exSelf || {},         // { [examId]: { w1, w2, sp } }

    // Vocab state (100 items • 10 topics)
    vMode: 'ladder',                    // 'ladder' | 'flashcard' | 'quiz'
    vTopic: 'ALL',
    vGrouped: true,                     // group by 10 topics when viewing ALL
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
        exLAns: state.exLAns,
        exLChk: state.exLChk,
        exRAns: state.exRAns,
        exRChk: state.exRChk,
        exWDraft: state.exWDraft,
        exSelf: state.exSelf,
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
    if (!skipRender && (state.tab === 'listening' || state.tab === 'exams')) {
      updateListeningHighlightUI();
    }
  }

  function pickVoice(speakerLabel) {
    if (!window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices().filter(v => /^en(-|_)/i.test(v.lang));
    if (!voices.length) return null;
    const isFemale = /woman|librarian|guide|officer|nurse|receptionist|curator/i.test(speakerLabel || '');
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
    document.querySelectorAll('[data-play-rec]').forEach(btn => {
      const recId = btn.getAttribute('data-play-rec');
      const isPlaying = state.playingRecId === recId;
      btn.innerHTML = isPlaying ? (ICONS.stop + ' Dừng phát audio') : (ICONS.volume + ' Phát bài nghe');
    });
    const playBtn = document.getElementById('listen-play-btn');
    if (playBtn) {
      const recId = playBtn.getAttribute('data-rec');
      const isPlaying = state.playingRecId === recId;
      playBtn.innerHTML = isPlaying ? (ICONS.stop + ' Dừng phát audio') : (ICONS.volume + ' Phát bài nghe');
    }
    document.querySelectorAll('.script-line').forEach(el => {
      const lIdx = Number(el.getAttribute('data-line-idx'));
      const ownerRec = el.getAttribute('data-rec-id');
      const recMatch = !ownerRec || ownerRec === state.playingRecId;
      el.classList.toggle('speaking', state.playingRecId !== null && recMatch && lIdx === state.playingLineIdx);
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

  function getAllExams() {
    return (window.VSTEP_EXAMS_B2 || []).concat(window.VSTEP_EXAMS_C1 || []);
  }

  function getExamsByLevel(lvl) {
    return lvl === 'C1' ? (window.VSTEP_EXAMS_C1 || []) : (window.VSTEP_EXAMS_B2 || []);
  }

  function getExamById(id) {
    return getAllExams().find(e => e.id === id) || null;
  }

  function getExamSelfDefault(exam) {
    const defVal = exam.level === 'C1' ? 8.5 : 6.5;
    const savedSelf = state.exSelf[exam.id] || {};
    return {
      w1: savedSelf.w1 !== undefined ? Number(savedSelf.w1) : defVal,
      w2: savedSelf.w2 !== undefined ? Number(savedSelf.w2) : defVal,
      sp: savedSelf.sp !== undefined ? Number(savedSelf.sp) : defVal,
      touched: !!savedSelf.touched
    };
  }

  function getExamScoreBundle(exam) {
    const lQs = exam.listening.flatMap(p => p.recordings.flatMap(r => r.questions));
    let lAns = 0;
    let lCor = 0;
    lQs.forEach(q => {
      const k = exam.id + '_q' + q.qNum;
      if (state.exLAns[k] !== undefined) {
        lAns += 1;
        if (state.exLAns[k] === q.answer) lCor += 1;
      }
    });
    const lScore = roundVstepHalf((lCor / lQs.length) * 10);

    const rQs = exam.reading.questions;
    let rAns = 0;
    let rCor = 0;
    rQs.forEach(q => {
      if (state.exRAns[q.id] !== undefined) {
        rAns += 1;
        if (state.exRAns[q.id] === q.answer) rCor += 1;
      }
    });
    const rScore = roundVstepHalf((rCor / rQs.length) * 10);

    const self = getExamSelfDefault(exam);
    const wRaw = (self.w1 + self.w2 * 2) / 3;
    const wScore = roundVstepHalf(wRaw);
    const sScore = roundVstepHalf(self.sp);

    const avgRaw = (lScore + rScore + wScore + sScore) / 4;
    const overall = roundVstepHalf(avgRaw);

    const w1Len = countWordsSimple(state.exWDraft[exam.id + '_task1'] || '');
    const w2Len = countWordsSimple(state.exWDraft[exam.id + '_task2'] || '');
    const started = lAns > 0 || rAns > 0 || w1Len > 5 || w2Len > 5 || self.touched;

    return {
      lAns, lCor, lTot: lQs.length, lScore,
      rAns, rCor, rTot: rQs.length, rScore,
      self, wRaw, wScore, sScore,
      avgRaw, overall,
      w1Len, w2Len, started
    };
  }

  function getStartedExamsCount() {
    return getAllExams().filter(ex => getExamScoreBundle(ex).started).length;
  }

  /* ========================================================================
     VIEW 1: ROADMAP & 3-STEP METHODOLOGY (Lộ trình)
     ======================================================================== */
  function renderRoadmap() {
    const lStat = getListeningStats();
    const rStat = getReadingStats();
    const startedExams = getStartedExamsCount();
    const totalExams = getAllExams().length;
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
                Không học vẹt văn mẫu rập khuôn, không ngập trong tài liệu rối rắm. VSTEP Atelier chắt lọc trọn vẹn theo đề cương Bộ GD&amp;ĐT: <strong>Bộ 10 Đề Luyện Tập đủ 4 kỹ năng (5 đề B2 + 5 đề C1)</strong>, <strong>100 bậc thang từ vựng phân 10 nhóm chủ đề</strong>, cùng các phòng luyện chuyên sâu Nghe – Đọc – Viết – Nói.
              </p>
              <div class="row-wrap">
                <button type="button" class="btn btn-primary" data-go-exam-lvl="${state.target}">${ICONS.exam} Vào 5 Đề chuẩn ${state.target}</button>
                <button type="button" class="btn btn-secondary" data-go="vocab">${ICONS.layers} 100 Cụm từ (10 chủ đề)</button>
                <button type="button" class="btn btn-secondary" data-go="reading">${ICONS.book} Đề Đọc 40 câu</button>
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
                  <div class="metric-val">${startedExams}<span class="faint" style="font-size:0.86rem">/${totalExams}</span></div>
                  <div class="metric-lbl">Bộ đề B2–C1 đã luyện</div>
                </div>
                <div class="metric-box">
                  <div class="metric-val">${state.vMastered.length}<span class="faint" style="font-size:0.86rem">/${window.VSTEP_VOCAB.length}</span></div>
                  <div class="metric-lbl">Cụm từ đã thuộc</div>
                </div>
                <div class="metric-box">
                  <div class="metric-val">${lStat.answered}<span class="faint" style="font-size:0.86rem">/35</span></div>
                  <div class="metric-lbl">Ngân hàng Nghe gốc</div>
                </div>
                <div class="metric-box">
                  <div class="metric-val">${rStat.answered}<span class="faint" style="font-size:0.86rem">/40</span></div>
                  <div class="metric-lbl">Ngân hàng Đọc gốc</div>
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
              <p class="small muted">100 cụm từ phân <strong>10 nhóm chủ đề</strong> cùng bài mẫu đối chiếu song song <strong>B2 (7.5)</strong> và <strong>C1 (9.0+)</strong>, chỉ rõ đúng 3 chi tiết giúp giám khảo cộng điểm.</p>
            </div>
            <div class="method-step">
              <div class="method-num">BƯỚC 03 • THI THỬ THEO BẬC B2 &amp; C1</div>
              <h3 style="font-size:1rem;margin-bottom:6px">Luyện đủ 5 đề B2 &amp; 5 đề C1 sát đề cương</h3>
              <p class="small muted">Mỗi đề thi thử tích hợp đủ 4 kỹ năng (Nghe 3 phần, Đọc tô sáng dẫn chứng, Viết T1+T2, Nói Mind-map) và bảng tổng hợp điểm chuẩn 729.</p>
            </div>
          </div>
        </div>

        <div class="stack-3">
          <div class="row-between">
            <h2 class="serif" style="font-size:1.4rem">Bộ Đề Thi Thử &amp; Phòng Luyện Chuyên Sâu</h2>
            <span class="small muted">Tự động lưu tiến độ trên thiết bị</span>
          </div>

          <div class="grid-3">
            <button type="button" class="skill-card" data-go-exam-lvl="B2">
              <div class="stack-3">
                <div class="row-between">
                  <span class="skill-icon">${ICONS.exam}</span>
                  <span class="badge badge-b2">5 Đề B2 • 4 Kỹ năng</span>
                </div>
                <div>
                  <h3 style="font-size:1.08rem;margin-bottom:4px">Bộ 5 Đề Chuẩn B2 (B2-01 → B2-05)</h3>
                  <p class="small muted">Chinh phục chắc chắn Bậc 4 (6.0–8.0) với 5 bộ đề đầy đủ Nghe 3 phần, Đọc dẫn chứng, Viết T1+T2 và Nói Mind-map.</p>
                </div>
              </div>
              <span class="small" style="color:var(--emerald-ink);font-weight:600">Mở 5 Đề B2 →</span>
            </button>

            <button type="button" class="skill-card" data-go-exam-lvl="C1">
              <div class="stack-3">
                <div class="row-between">
                  <span class="skill-icon" style="background:var(--brass-soft);color:var(--brass-ink)">${ICONS.exam}</span>
                  <span class="badge badge-c1">5 Đề C1 • 4 Kỹ năng</span>
                </div>
                <div>
                  <h3 style="font-size:1.08rem;margin-bottom:4px">Bộ 5 Đề Chuẩn C1 (C1-01 → C1-05)</h3>
                  <p class="small muted">Luyện phân hóa Bậc 5 (8.5–10.0) với bài giảng chuyên sâu, câu hỏi suy luận &amp; chèn câu [A–D], luận phản biện đa tầng.</p>
                </div>
              </div>
              <span class="small" style="color:var(--brass-ink);font-weight:600">Mở 5 Đề C1 →</span>
            </button>

            <button type="button" class="skill-card" data-go="vocab">
              <div class="stack-3">
                <div class="row-between">
                  <span class="skill-icon">${ICONS.layers}</span>
                  <span class="badge badge-c1">100 Cụm • 10 Chủ đề</span>
                </div>
                <div>
                  <h3 style="font-size:1.08rem;margin-bottom:4px">100 Bậc Thang Từ Vựng B1→B2→C1</h3>
                  <p class="small muted">Phân loại khoa học thành 10 nhóm chủ đề thi thật, tìm kiếm tức thì, thẻ lật 3D và trắc nghiệm nâng bậc theo từng chủ đề.</p>
                </div>
              </div>
              <span class="small" style="color:var(--emerald-ink);font-weight:600">Khám phá 100 cụm từ →</span>
            </button>

            <button type="button" class="skill-card" data-go="listening">
              <div class="stack-3">
                <div class="row-between">
                  <span class="skill-icon">${ICONS.headphones}</span>
                  <span class="badge badge-b2">Đề Nghe 35 câu gốc</span>
                </div>
                <div>
                  <h3 style="font-size:1.08rem;margin-bottom:4px">Phòng Luyện Nghe Chuyên Sâu</h3>
                  <p class="small muted">Trọn bộ đề chuẩn 35 câu (8 Part 1, 12 Part 2, 15 Part 3) kèm audio đa giọng, transcript song ngữ và phân tích bẫy.</p>
                </div>
              </div>
              <span class="small" style="color:var(--emerald-ink);font-weight:600">Vào luyện Nghe →</span>
            </button>

            <button type="button" class="skill-card" data-go="reading">
              <div class="stack-3">
                <div class="row-between">
                  <span class="skill-icon">${ICONS.book}</span>
                  <span class="badge badge-b2">Đề Đọc 40 câu gốc</span>
                </div>
                <div>
                  <h3 style="font-size:1.08rem;margin-bottom:4px">Phòng Luyện Đọc 4 Passages</h3>
                  <p class="small muted">4 bài đọc ~2.000 từ liên tiếp chuẩn 60 phút, bấm 1 chạm tô sáng chính xác câu chứa đáp án trong văn bản.</p>
                </div>
              </div>
              <span class="small" style="color:var(--emerald-ink);font-weight:600">Vào luyện Đọc →</span>
            </button>

            <button type="button" class="skill-card" data-go="writing">
              <div class="stack-3">
                <div class="row-between">
                  <span class="skill-icon">${ICONS.pen}</span>
                  <span class="badge badge-neutral">So sánh B2 ↔ C1</span>
                </div>
                <div>
                  <h3 style="font-size:1.08rem;margin-bottom:4px">Xưởng Viết &amp; Nói Đối Chiếu</h3>
                  <p class="small muted">Xem song song bài mẫu 7.5 vs 9.0, ghi âm luyện nói trên máy tính và quy đổi điểm tổng chuẩn Bộ GD&amp;ĐT.</p>
                </div>
              </div>
              <span class="small" style="color:var(--emerald-ink);font-weight:600">Vào xưởng Viết →</span>
            </button>
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     VIEW 1B: FULL 10-EXAM PRACTICE SUITE (5 B2 + 5 C1 — Chuẩn 729/QĐ-BGDĐT)
     ======================================================================== */
  function renderExams() {
    if (state.exActiveId) {
      const exam = getExamById(state.exActiveId);
      if (exam) return renderExamWorkspace(exam);
      state.exActiveId = null;
    }

    const activeList = getExamsByLevel(state.exLevel);
    const isC1 = state.exLevel === 'C1';
    const b2Count = (window.VSTEP_EXAMS_B2 || []).length;
    const c1Count = (window.VSTEP_EXAMS_C1 || []).length;

    const criteriaBanner = isC1
      ? [
          'Ngưỡng đạt Bậc 5 (C1): Điểm tổng làm tròn từ 8.5 – 10.0 (trung bình thô ≥ 8.25).',
          'Độ khó phân hóa C1: Nghe hiểu hàm ý/thái độ giảng viên (Part 3); Đọc hiểu suy luận sâu & chèn câu [A–D]; Viết luận phản biện đa tầng không lỗi register.',
          'Chiến lược Nói C1: Phản biện sắc sảo 2 phương án loại ở Part 2 và trả lời câu hỏi mở rộng Follow-up bằng lập luận xã hội học/kinh tế sắc nét ở Part 3.'
        ]
      : [
          'Ngưỡng đạt Bậc 4 (B2): Điểm tổng làm tròn từ 6.0 – 8.0 (trung bình thô ≥ 5.75).',
          'Trọng tâm đề cương B2: Nghe chắc thông báo/hội thoại đời sống & học vụ; Đọc đạt 60–75% câu chính xác bằng dẫn chứng rõ ràng; Viết đúng bố cục 4 đoạn không lạc đề.',
          'Chiến lược Nói B2: Mở rộng câu trả lời theo công thức A-R-E (Trả lời – Lý do – Ví dụ) ở Part 1, nêu đủ 2 ưu điểm + phản biện 2 lựa chọn còn lại ở Part 2 và đi hết 4 nhánh Mind-map Part 3.'
        ];

    return `
      <section class="stack-5">
        <header class="page-header">
          <span class="kicker">Bộ Đề Luyện Tập Bám Sát Đề Cương Thi 729/QĐ-BGDĐT</span>
          <h1 class="page-title">Bộ 10 Đề Thực Chiến B2 &amp; C1 Đủ 4 Kỹ Năng</h1>
          <p class="page-lead">Mỗi bậc gồm <strong>05 đề luyện tập hoàn chỉnh</strong> (Nghe 3 phần · Đọc học thuật tô sáng dẫn chứng · Viết Task 1 &amp; Task 2 · Nói 3 phần Mind-map), chấm điểm tự động và tổng hợp kết quả theo đúng quy tắc làm tròn 0.5 của Bộ GD&amp;ĐT.</p>
        </header>

        <div class="level-banner-tabs">
          <button type="button" class="level-tab-card ${!isC1 ? 'active-b2' : ''}" data-exlevel="B2" id="btn-exlevel-b2">
            <div class="row-between">
              <span class="badge badge-b2">Bậc 4 • B2 (6.0 – 8.0)</span>
              <span class="mono small" style="font-weight:700">${b2Count} Đề hoàn chỉnh</span>
            </div>
            <h2 class="serif" style="font-size:1.25rem;margin-top:4px">Bộ 5 Đề Luyện Tập Chuẩn B2</h2>
            <p class="xs muted">B2-01 đến B2-05 • Chủ đề Giáo dục, Sức khỏe, Năng lượng sạch, Nghề nghiệp &amp; Thương mại số.</p>
          </button>

          <button type="button" class="level-tab-card ${isC1 ? 'active-c1' : ''}" data-exlevel="C1" id="btn-exlevel-c1">
            <div class="row-between">
              <span class="badge badge-c1">Bậc 5 • C1 (8.5 – 10.0)</span>
              <span class="mono small" style="font-weight:700">${c1Count} Đề hoàn chỉnh</span>
            </div>
            <h2 class="serif" style="font-size:1.25rem;margin-top:4px">Bộ 5 Đề Luyện Tập Chuẩn C1</h2>
            <p class="xs muted">C1-01 đến C1-05 • Chủ đề AI &amp; Đạo đức, Kinh tế tuần hoàn, Già hóa dân số, Tuần làm 4 ngày &amp; Di sản đô thị.</p>
          </button>
        </div>

        <div class="surface-subtle stack-2">
          <strong class="small">Tiêu chí bám sát đề cương thi VSTEP ${state.exLevel}:</strong>
          <ul style="margin:4px 0 0;padding-left:18px" class="stack-2 small muted">
            ${criteriaBanner.map(c => `<li>${escapeHtml(c)}</li>`).join('')}
          </ul>
        </div>

        <div class="grid-2">
          ${activeList.map(ex => {
            const st = getExamScoreBundle(ex);
            const passCut = ex.level === 'C1' ? 8.5 : 6.0;
            const passed = st.started && st.overall >= passCut;
            return `
              <article class="exam-card">
                <div class="stack-3">
                  <div class="row-between">
                    <div class="row-wrap">
                      <span class="badge ${ex.level === 'C1' ? 'badge-c1' : 'badge-b2'}">${escapeHtml(ex.code)}</span>
                      <span class="badge badge-neutral">${escapeHtml(ex.themeVi)}</span>
                    </div>
                    <span class="mono xs muted">${escapeHtml(ex.targetBand)}</span>
                  </div>

                  <div>
                    <h2 class="serif" style="font-size:1.22rem;margin-bottom:6px">${escapeHtml(ex.title)}</h2>
                    <p class="xs muted">${escapeHtml(ex.syllabusNotesVi[0])}</p>
                  </div>

                  <div class="exam-skill-pills">
                    <span class="skill-mini-pill ${st.lAns === st.lTot ? 'done' : ''}">Nghe: ${st.lAns}/${st.lTot}</span>
                    <span class="skill-mini-pill ${st.rAns === st.rTot ? 'done' : ''}">Đọc: ${st.rAns}/${st.rTot}</span>
                    <span class="skill-mini-pill ${st.w1Len >= 100 || st.w2Len >= 200 ? 'done' : ''}">Viết: T1 (${st.w1Len}w) · T2 (${st.w2Len}w)</span>
                    <span class="skill-mini-pill">Nói: 3 Phần</span>
                  </div>
                </div>

                <div class="row-between" style="padding-top:10px;border-top:1px solid var(--line-subtle)">
                  <div class="xs muted">
                    ${st.started
                      ? `Điểm ước lượng: <strong class="mono" style="color:var(--ink-1)">${formatScore(st.overall)}/10</strong> ${passed ? '<span class="badge badge-ok">Đạt ' + ex.level + '</span>' : ''}`
                      : 'Chưa bắt đầu • Đủ 4 kỹ năng chuẩn 729'}
                  </div>
                  <button type="button" class="btn ${ex.level === 'C1' ? 'btn-brass' : 'btn-primary'} btn-sm" data-open-exam="${ex.id}">
                    Mở đề thi →
                  </button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }

  function renderExamWorkspace(exam) {
    const st = getExamScoreBundle(exam);
    const isC1 = exam.level === 'C1';
    const passCut = isC1 ? 8.5 : 6.0;
    const lvlInfo = classifyVstepLevel(st.overall);

    return `
      <section class="stack-5">
        <div class="row-between">
          <button type="button" class="btn btn-secondary btn-sm" id="back-to-exams-btn">← Quay lại Danh sách 10 Đề</button>
          <div class="row-wrap">
            <span class="badge ${isC1 ? 'badge-c1' : 'badge-b2'}">${escapeHtml(exam.code)} • ${escapeHtml(exam.targetBand)}</span>
            <span class="badge badge-neutral">${escapeHtml(exam.themeVi)}</span>
          </div>
        </div>

        <div class="surface surface-pad stack-4">
          <div>
            <h1 class="serif" style="font-size:clamp(1.38rem,2.6vw,1.85rem)">${escapeHtml(exam.code)}: ${escapeHtml(exam.title)}</h1>
          </div>

          <div class="exam-scoreboard" id="exam-live-scoreboard">
            <div class="score-tile">
              <div class="score-tile-val">${formatScore(st.lScore)}</div>
              <div class="score-tile-lbl">Nghe (${st.lCor}/${st.lTot})</div>
            </div>
            <div class="score-tile">
              <div class="score-tile-val">${formatScore(st.rScore)}</div>
              <div class="score-tile-lbl">Đọc (${st.rCor}/${st.rTot})</div>
            </div>
            <div class="score-tile">
              <div class="score-tile-val" id="ex-sb-w">${formatScore(st.wScore)}</div>
              <div class="score-tile-lbl">Viết (T1+2×T2)/3</div>
            </div>
            <div class="score-tile">
              <div class="score-tile-val" id="ex-sb-s">${formatScore(st.sScore)}</div>
              <div class="score-tile-lbl">Nói (3 phần)</div>
            </div>
            <div class="score-tile total-tile ${isC1 ? 'is-c1' : ''}">
              <div class="score-tile-val" id="ex-sb-ov">${formatScore(st.overall)}</div>
              <div class="score-tile-lbl" id="ex-sb-lvl">${st.overall >= passCut ? '✓ Đạt ' + exam.level : escapeHtml(lvlInfo.code)}</div>
            </div>
          </div>

          <div class="surface-subtle xs muted">
            <strong>Tiêu chí đề cương của ${escapeHtml(exam.code)}:</strong>
            <ul style="margin:6px 0 0;padding-left:18px" class="stack-2">
              ${exam.syllabusNotesVi.map(n => `<li>${escapeHtml(n)}</li>`).join('')}
            </ul>
          </div>

          <div class="pill-strip wrap-md">
            <button type="button" class="pill-btn ${state.exSkill === 'listening' ? 'active' : ''}" data-exskill="listening">1. Nghe (${st.lAns}/${st.lTot})</button>
            <button type="button" class="pill-btn ${state.exSkill === 'reading' ? 'active' : ''}" data-exskill="reading">2. Đọc (${st.rAns}/${st.rTot})</button>
            <button type="button" class="pill-btn ${state.exSkill === 'writing' ? 'active' : ''}" data-exskill="writing">3. Viết (Task 1 &amp; 2)</button>
            <button type="button" class="pill-btn ${state.exSkill === 'speaking' ? 'active' : ''}" data-exskill="speaking">4. Nói (3 Phần + Mind-Map)</button>
            <button type="button" class="pill-btn ${state.exSkill === 'summary' ? 'active' : ''}" data-exskill="summary">5. Tổng kết Điểm</button>
          </div>
        </div>

        ${state.exSkill === 'listening' ? renderExamListening(exam, st) : ''}
        ${state.exSkill === 'reading' ? renderExamReading(exam, st) : ''}
        ${state.exSkill === 'writing' ? renderExamWriting(exam, st) : ''}
        ${state.exSkill === 'speaking' ? renderExamSpeaking(exam, st) : ''}
        ${state.exSkill === 'summary' ? renderExamSummary(exam, st) : ''}
      </section>
    `;
  }

  function renderExamListening(exam, st) {
    const isChecked = !!state.exLChk[exam.id];
    return `
      <div class="stack-5">
        <div class="surface-subtle row-between">
          <div class="row-wrap">
            <strong class="small">Tốc độ phát audio:</strong>
            ${[0.85, 1.0, 1.15].map(r => `
              <button type="button" class="btn ${state.speechRate === r ? 'btn-primary' : 'btn-secondary'} btn-sm" data-rate="${r}">${r}x</button>
            `).join('')}
          </div>
          <div class="row-wrap">
            <button type="button" class="btn btn-primary btn-sm" id="ex-check-listen-btn">
              ${ICONS.check} ${isChecked ? 'Đã chấm ' + st.lCor + '/' + st.lTot + ' câu (' + formatScore(st.lScore) + '/10)' : 'Chấm toàn bộ 12 câu Nghe'}
            </button>
            ${isChecked ? `<button type="button" class="btn btn-ghost btn-sm" id="ex-reset-listen-btn">Làm lại phần Nghe</button>` : ''}
          </div>
        </div>

        ${exam.listening.map((part, pIdx) => `
          <div class="surface surface-pad stack-4">
            <div class="row-between">
              <span class="badge ${exam.level === 'C1' ? 'badge-c1' : 'badge-b2'}">${escapeHtml(part.partLabel)}</span>
              <span class="xs muted">Định dạng 729/QĐ-BGDĐT</span>
            </div>

            ${part.recordings.map((rec, rIdx) => {
              const showSc = !!state.exLScript[rec.id] || isChecked;
              const isPlaying = state.playingRecId === rec.id;
              return `
                <div class="stack-3" style="${rIdx > 0 ? 'padding-top:16px;border-top:1px solid var(--line-subtle)' : ''}">
                  <h3 class="serif" style="font-size:1.15rem">${escapeHtml(rec.title)}</h3>
                  <div class="audio-deck stack-3">
                    <div class="row-wrap">
                      <button type="button" class="btn btn-primary btn-sm" data-play-rec="${rec.id}" data-ex-pidx="${pIdx}" data-ex-ridx="${rIdx}">
                        ${isPlaying ? ICONS.stop + ' Dừng phát audio' : ICONS.volume + ' Phát bài nghe'}
                      </button>
                      <button type="button" class="btn btn-secondary btn-sm" data-ex-togglescript="${rec.id}">
                        ${showSc ? 'Ẩn Transcript' : 'Mở Transcript Song Ngữ'}
                      </button>
                    </div>
                    ${showSc ? `
                      <div class="surface" style="padding:10px">
                        <div class="stack-2">
                          ${rec.lines.map((line, lIdx) => `
                            <div class="script-line ${isPlaying && state.playingLineIdx === lIdx ? 'speaking' : ''}" data-ex-line="${lIdx}" data-rec-id="${rec.id}" data-ex-pidx="${pIdx}" data-ex-ridx="${rIdx}">
                              <div><span class="speaker-tag">${escapeHtml(line.speaker)}:</span><span>${escapeHtml(line.en)}</span></div>
                              <div class="xs muted" style="margin-top:3px">${escapeHtml(line.vi)}</div>
                            </div>
                          `).join('')}
                        </div>
                      </div>
                    ` : ''}
                  </div>

                  <div class="stack-3">
                    ${rec.questions.map(q => {
                      const key = exam.id + '_q' + q.qNum;
                      const picked = state.exLAns[key];
                      return `
                        <article class="q-card">
                          <div class="mono xs muted">QUESTION ${q.qNum} / ${st.lTot}</div>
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
                                <button type="button" class="${cls}" data-exlq="${key}" data-exlopt="${oIdx}">
                                  <span class="choice-letter">${String.fromCharCode(65 + oIdx)}</span>
                                  <span>${escapeHtml(opt)}</span>
                                </button>
                              `;
                            }).join('')}
                          </div>
                          ${isChecked ? `<div class="explain-box"><strong>Giải thích:</strong> ${escapeHtml(q.explainVi)}</div>` : ''}
                        </article>
                      `;
                    }).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderExamReading(exam, st) {
    const passage = exam.reading;
    const isChecked = !!state.exRChk[exam.id];
    return `
      <div class="reading-workspace">
        <article class="surface surface-pad passage-sticky">
          <div class="row-between" style="margin-bottom:12px">
            <span class="badge ${exam.level === 'C1' ? 'badge-c1' : 'badge-b2'}">${escapeHtml(exam.code)} • Reading (${exam.level})</span>
            <span class="xs muted mono">~${passage.wordCount} words • ${escapeHtml(passage.topicVi)}</span>
          </div>
          <h2 class="serif" style="font-size:1.4rem;margin-bottom:16px;line-height:1.28">${escapeHtml(passage.title)}</h2>
          <div class="passage-prose">${passage.passageHtml}</div>
        </article>

        <div class="stack-4">
          <div class="surface-subtle row-between">
            <div>
              <strong>10 câu hỏi Đọc hiểu chuẩn ${exam.level}</strong>
              <div class="xs muted">${isChecked ? `Kết quả: Đúng ${st.rCor}/10 câu · Quy đổi ${formatScore(st.rScore)}/10` : 'Chọn A, B, C hoặc D rồi bấm Chấm bài để mở dẫn chứng.'}</div>
            </div>
            <div class="row-wrap">
              <button type="button" class="btn btn-primary btn-sm" id="ex-check-read-btn">
                ${ICONS.check} ${isChecked ? 'Đã chấm Đọc' : 'Chấm 10 câu Đọc'}
              </button>
              ${isChecked ? `<button type="button" class="btn btn-ghost btn-sm" id="ex-reset-read-btn">Làm lại</button>` : ''}
            </div>
          </div>

          ${passage.questions.map(q => {
            const picked = state.exRAns[q.id];
            return `
              <article class="q-card">
                <div class="row-between">
                  <div class="row-wrap">
                    <span class="mono xs muted">Q${q.qNum} / 10</span>
                    <span class="badge badge-neutral">${escapeHtml(q.type)}</span>
                  </div>
                  ${isChecked ? `
                    <button type="button" class="btn btn-secondary btn-sm ex-ev-jump" data-ev="${q.evidenceId}">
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
                      <button type="button" class="${cls}" data-exrq="${q.id}" data-exropt="${oIdx}">
                        <span class="choice-letter">${String.fromCharCode(65 + oIdx)}</span>
                        <span>${escapeHtml(opt)}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
                ${isChecked ? `<div class="explain-box"><strong>Giải thích chi tiết:</strong> ${escapeHtml(q.explainVi)}</div>` : ''}
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderExamWriting(exam, st) {
    const isT1 = state.exWTask === 'task1';
    const task = isT1 ? exam.writing.task1 : exam.writing.task2;
    const minWords = isT1 ? 120 : 250;
    const draftKey = exam.id + '_' + state.exWTask;
    const draft = state.exWDraft[draftKey] || '';
    const analysis = analyzeWritingDraft(draft, minWords);

    return `
      <div class="surface surface-pad stack-5">
        <div class="row-between">
          <div class="pill-strip">
            <button type="button" class="pill-btn ${isT1 ? 'active' : ''}" data-exwtask="task1">Task 1: Thư/Email (1/3 điểm • ${st.w1Len}w)</button>
            <button type="button" class="pill-btn ${!isT1 ? 'active' : ''}" data-exwtask="task2">Task 2: Bài luận (2/3 điểm • ${st.w2Len}w)</button>
          </div>
          <span class="badge ${exam.level === 'C1' ? 'badge-c1' : 'badge-b2'}">${escapeHtml(task.register || task.essayType)}</span>
        </div>

        <div>
          <h2 class="serif" style="font-size:1.3rem;margin-bottom:10px">${escapeHtml(task.title)}</h2>
          <div class="surface-subtle" style="white-space:pre-line;font-family:var(--font-serif);font-size:1.02rem;line-height:1.68">${escapeHtml(task.promptEn)}</div>
        </div>

        <div class="grid-2">
          <div class="surface-subtle stack-2">
            <strong class="small">Dàn ý 4 đoạn chuẩn đề cương:</strong>
            <ul style="margin:4px 0 0;padding-left:18px" class="stack-2 small muted">
              ${task.outlineVi.map(o => `<li>${escapeHtml(o)}</li>`).join('')}
            </ul>
          </div>
          <div class="surface-subtle stack-3">
            <div class="row-between">
              <strong class="small">Bài mẫu đạt chuẩn ${exam.level} (${countWordsSimple(task.modelEn)} từ)</strong>
              <button type="button" class="btn btn-secondary btn-sm spk-one" data-txt="${escapeHtml(task.modelEn)}">${ICONS.volume} Nghe bài mẫu</button>
            </div>
            <details>
              <summary class="small" style="cursor:pointer;font-weight:600;color:var(--emerald-ink)">Bấm để mở/ẩn bài mẫu hoàn chỉnh &amp; nhận xét chấm điểm</summary>
              <div class="model-prose" style="margin-top:12px">${escapeHtml(task.modelEn)}</div>
              <div class="explain-box"><strong>Nhận xét tiêu chí:</strong> ${escapeHtml(task.rubricVi)}</div>
            </details>
          </div>
        </div>

        <div class="stack-3">
          <div class="xs muted">Bấm cụm học thuật để chèn nhanh vào bài làm:</div>
          <div class="row-wrap">
            ${task.phrases.map(ph => `<button type="button" class="phrase-chip" data-ex-insert="${escapeHtml(ph)}">+ ${escapeHtml(ph)}</button>`).join('')}
          </div>
          <textarea id="ex-writing-textarea" class="writing-editor" placeholder="Gõ bài ${isT1 ? 'Task 1 (≥120 từ)' : 'Task 2 (≥250 từ)'} của bạn tại đây...">${escapeHtml(draft)}</textarea>
          <div class="grid-2">
            <div id="ex-writing-metrics-host">${renderWritingMetricsHtml(analysis)}</div>
            <div class="surface-subtle stack-3">
              <strong class="small">Tự chấm điểm Writing theo 4 tiêu chí (lưu vào bảng điểm đề này):</strong>
              <div>
                <label class="xs muted">Điểm Task 1 (1/3): <strong class="mono" id="ex-w1-lbl">${formatScore(st.self.w1)}</strong>/10</label>
                <input type="range" min="0" max="10" step="0.5" value="${st.self.w1}" data-exself="w1" class="range-slider" />
              </div>
              <div>
                <label class="xs muted">Điểm Task 2 (2/3): <strong class="mono" id="ex-w2-lbl">${formatScore(st.self.w2)}</strong>/10</label>
                <input type="range" min="0" max="10" step="0.5" value="${st.self.w2}" data-exself="w2" class="range-slider" />
              </div>
              <div class="xs muted">Tổng Viết làm tròn: <strong class="mono" id="ex-wtot-lbl">${formatScore(st.wScore)}/10</strong></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderExamSpeaking(exam, st) {
    const sp = exam.speaking;
    const phaseLabel = state.sPhase === 'prep'
      ? 'THỜI GIAN CHUẨN BỊ (1:00)'
      : state.sPhase === 'speak'
        ? 'THỜI GIAN TRÌNH BÀY CHÍNH THỨC'
        : 'MÔ PHỎNG THI NÓI TRÊN MÁY TÍNH';

    return `
      <div class="stack-4">
        <div class="timer-banner">
          <div class="row-wrap">
            ${ICONS.clock}
            <div>
              <div class="xs muted" id="speak-phase-label">${phaseLabel}</div>
              <div class="timer-clock" id="speak-clock-readout">${formatClock(state.sTimerSec || (state.exSPart === 'part1' ? 180 : 60))}</div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="ex-speak-sim-btn">
              ${state.sPhase === 'idle'
                ? (state.exSPart === 'part1' ? 'Bấm giờ 3p Part 1' : 'Bắt đầu: 1p Chuẩn bị → Tự chuyển Giờ nói')
                : 'Dừng đồng hồ'}
            </button>
          </div>
          <div class="row-wrap">
            <button type="button" class="btn ${state.sRecording ? 'btn-brass' : 'btn-secondary'} btn-sm" id="mic-record-btn">
              ${state.sRecording ? (ICONS.stop + ' Dừng ghi âm') : (ICONS.mic + ' Thu âm nghe lại')}
            </button>
            ${state.sAudioUrl ? `<audio controls src="${state.sAudioUrl}" style="height:34px;max-width:210px"></audio>` : ''}
            ${state.sMicMsg ? `<span class="xs muted">${escapeHtml(state.sMicMsg)}</span>` : ''}
          </div>
        </div>

        <div class="row-between">
          <div class="pill-strip">
            <button type="button" class="pill-btn ${state.exSPart === 'part1' ? 'active' : ''}" data-exspart="part1">Part 1: Giao tiếp xã hội (3p)</button>
            <button type="button" class="pill-btn ${state.exSPart === 'part2' ? 'active' : ''}" data-exspart="part2">Part 2: Thảo luận giải pháp (4p)</button>
            <button type="button" class="pill-btn ${state.exSPart === 'part3' ? 'active' : ''}" data-exspart="part3">Part 3: Mind-Map &amp; Follow-up (5p)</button>
          </div>
          <div class="surface-subtle" style="padding:8px 14px;min-width:220px">
            <label class="xs muted">Tự chấm Nói: <strong class="mono" id="ex-sp-lbl">${formatScore(st.self.sp)}</strong>/10</label>
            <input type="range" min="0" max="10" step="0.5" value="${st.self.sp}" data-exself="sp" class="range-slider" />
          </div>
        </div>

        ${state.exSPart === 'part1' ? `
          <div class="surface surface-pad stack-4">
            ${sp.part1.map(g => `
              <div class="stack-3">
                <h3 class="serif" style="font-size:1.15rem;color:var(--emerald-ink)">${escapeHtml(g.topicEn)}</h3>
                ${g.questions.map((qObj, idx) => `
                  <article class="q-card stack-2">
                    <div class="row-between">
                      <strong>${idx + 1}. ${escapeHtml(qObj.q)}</strong>
                      <button type="button" class="btn btn-ghost btn-sm spk-one" data-txt="${escapeHtml(qObj.q)}">${ICONS.volume} Nghe hỏi</button>
                    </div>
                    <details>
                      <summary class="xs" style="cursor:pointer;font-weight:600;color:var(--emerald-ink)">Xem câu trả lời mẫu chuẩn ${exam.level}</summary>
                      <div class="row-between" style="margin-top:8px">
                        <p class="small serif" style="font-size:0.96rem">${escapeHtml(qObj.sample)}</p>
                        <button type="button" class="btn btn-ghost btn-sm spk-one" data-txt="${escapeHtml(qObj.sample)}">${ICONS.volume}</button>
                      </div>
                    </details>
                  </article>
                `).join('')}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${state.exSPart === 'part2' ? `
          <div class="surface surface-pad stack-4">
            <div class="surface-subtle stack-3">
              <div class="row-between">
                <strong>Situation (Tình huống đề bài):</strong>
                <button type="button" class="btn btn-secondary btn-sm spk-one" data-txt="${escapeHtml(sp.part2.situationEn + ' ' + sp.part2.options.map(o => o.label + ': ' + o.text).join('. '))}">${ICONS.volume} Nghe đề</button>
              </div>
              <p class="serif" style="font-size:1.05rem">${escapeHtml(sp.part2.situationEn)}</p>
              <div class="option-trio">
                ${sp.part2.options.map(o => `
                  <div class="option-box">
                    <div class="mono xs" style="color:var(--brass-ink);font-weight:700;margin-bottom:4px">${escapeHtml(o.label)}</div>
                    <div style="font-weight:600;font-size:0.93rem">${escapeHtml(o.text)}</div>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="explain-box">
              <strong>Khung phản biện gợi ý:</strong>
              <ul style="margin:6px 0 0;padding-left:18px" class="stack-2">
                ${sp.part2.frameworkVi.map(f => `<li>${escapeHtml(f)}</li>`).join('')}
              </ul>
            </div>
            <details class="surface-subtle">
              <summary class="small" style="cursor:pointer;font-weight:600;color:var(--emerald-ink)">Xem bài nói mẫu chuẩn ${exam.level} (kèm phát âm)</summary>
              <div style="margin-top:12px" class="stack-3">
                <button type="button" class="btn btn-secondary btn-sm spk-one" data-txt="${escapeHtml(sp.part2.modelSpeech)}">${ICONS.volume} Nghe bài mẫu</button>
                <div class="model-prose">${escapeHtml(sp.part2.modelSpeech)}</div>
              </div>
            </details>
          </div>
        ` : ''}

        ${state.exSPart === 'part3' ? `
          <div class="surface surface-pad stack-4">
            <div class="mindmap-stage">
              <div class="mm-node mm-top">${escapeHtml(sp.part3.nodes.top)}</div>
              <div class="mm-node mm-left">${escapeHtml(sp.part3.nodes.left)}</div>
              <div class="mm-node center-topic mm-center">Topic:<br/>${escapeHtml(sp.part3.centralTopic)}</div>
              <div class="mm-node mm-right">${escapeHtml(sp.part3.nodes.right)}</div>
              <div class="mm-node own-idea mm-bottom">${escapeHtml(sp.part3.nodes.ownIdea)}</div>
            </div>

            <details class="surface-subtle">
              <summary class="small" style="cursor:pointer;font-weight:600;color:var(--emerald-ink)">Xem bài thuyết trình mẫu chuẩn ${exam.level} (kèm phát âm)</summary>
              <div style="margin-top:12px" class="stack-3">
                <button type="button" class="btn btn-secondary btn-sm spk-one" data-txt="${escapeHtml(sp.part3.modelSpeech)}">${ICONS.volume} Nghe bài mẫu</button>
                <div class="model-prose">${escapeHtml(sp.part3.modelSpeech)}</div>
              </div>
            </details>

            <div class="stack-3">
              <h3 class="serif" style="font-size:1.15rem">3 Câu hỏi mở rộng (Follow-up Questions)</h3>
              <div class="grid-3">
                ${sp.part3.followUps.map((f, idx) => `
                  <div class="q-card stack-2">
                    <div class="row-between">
                      <span class="mono xs muted">FOLLOW-UP ${idx + 1}</span>
                      <button type="button" class="btn btn-ghost btn-sm spk-one" data-txt="${escapeHtml(f.sample)}">${ICONS.volume}</button>
                    </div>
                    <strong class="small" style="display:block">${escapeHtml(f.q)}</strong>
                    <p class="small muted serif">${escapeHtml(f.sample)}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderExamSummary(exam, st) {
    const lvlInfo = classifyVstepLevel(st.overall);
    const passCut = exam.level === 'C1' ? 8.5 : 6.0;
    const siblingList = getExamsByLevel(exam.level);
    const curIdx = siblingList.findIndex(e => e.id === exam.id);
    const nextExam = curIdx >= 0 && curIdx < siblingList.length - 1 ? siblingList[curIdx + 1] : null;

    return `
      <div class="score-display-card stack-4" style="max-width:700px;margin:0 auto">
        <div>
          <span class="badge ${lvlInfo.badgeClass}">${escapeHtml(lvlInfo.label)}</span>
          <div class="overall-big ${st.overall >= 8.5 ? 'is-c1' : ''}">${formatScore(st.overall)}</div>
          <div class="mono small muted">Trung bình cộng thô 4 kỹ năng: <strong>${st.avgRaw.toFixed(3)}</strong> / 10 (Làm tròn 0.5 chuẩn 729/QĐ-BGDĐT)</div>
        </div>

        <table class="conv-table" style="text-align:left">
          <thead>
            <tr><th>Kỹ năng</th><th>Kết quả</th><th>Điểm quy đổi / 10</th></tr>
          </thead>
          <tbody>
            <tr><td>1. Nghe hiểu (Listening)</td><td class="mono">${st.lCor} / ${st.lTot} câu đúng</td><td class="mono" style="font-weight:700">${formatScore(st.lScore)}</td></tr>
            <tr><td>2. Đọc hiểu (Reading)</td><td class="mono">${st.rCor} / ${st.rTot} câu đúng</td><td class="mono" style="font-weight:700">${formatScore(st.rScore)}</td></tr>
            <tr><td>3. Viết (Writing)</td><td class="mono">Task 1: ${formatScore(st.self.w1)} · Task 2 (×2): ${formatScore(st.self.w2)}</td><td class="mono" style="font-weight:700">${formatScore(st.wScore)}</td></tr>
            <tr><td>4. Nói (Speaking)</td><td class="mono">Tự đánh giá 3 phần</td><td class="mono" style="font-weight:700">${formatScore(st.sScore)}</td></tr>
          </tbody>
        </table>

        <div class="explain-box" style="text-align:left">
          ${st.overall >= passCut
            ? `<strong>Xuất sắc!</strong> Bạn đã đạt mốc chuẩn <strong>${exam.level} (${formatScore(passCut)}+)</strong> cho ${escapeHtml(exam.code)}. Hãy tiếp tục rèn đều các đề còn lại để giữ phong độ ổn định trong phòng thi thật.`
            : `<strong>Gợi ý cải thiện cho ${escapeHtml(exam.code)}:</strong> Mục tiêu bậc ${exam.level} cần điểm làm tròn tối thiểu <strong>${formatScore(passCut)}</strong> (trung bình thô ≥ ${exam.level === 'C1' ? '8.25' : '5.75'}). Hãy mở lại phần giải thích bẫy Nghe và tô sáng dẫn chứng Đọc để rút kinh nghiệm ngay.`}
        </div>

        <div class="row-between">
          <button type="button" class="btn btn-secondary" id="back-to-exams-btn-2">← Danh sách Bộ 10 Đề</button>
          ${nextExam ? `<button type="button" class="btn btn-primary" data-open-exam="${nextExam.id}">Làm tiếp ${escapeHtml(nextExam.code)} →</button>` : ''}
        </div>
      </div>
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
     VIEW 6: LEXICAL UPGRADE LADDER B1 -> B2 -> C1 (100 Items • 10 Topic Groups)
     ======================================================================== */
  function getVocabGroupsMeta() {
    if (Array.isArray(window.VSTEP_VOCAB_GROUPS) && window.VSTEP_VOCAB_GROUPS.length) {
      return window.VSTEP_VOCAB_GROUPS;
    }
    return Array.from(new Set(window.VSTEP_VOCAB.map(v => v.topic))).map(name => ({
      name,
      short: name,
      tag: 'VSTEP',
      descVi: ''
    }));
  }

  function getFilteredVocab() {
    const q = (state.vSearch || '').trim().toLowerCase();
    return window.VSTEP_VOCAB.filter(it => {
      if (state.vTopic !== 'ALL' && it.topic !== state.vTopic) return false;
      const isM = state.vMastered.includes(it.id);
      if (state.vFilter === 'mastered' && !isM) return false;
      if (state.vFilter === 'unmastered' && isM) return false;
      if (q) {
        const hay = (it.b1 + ' ' + it.b2 + ' ' + it.c1 + ' ' + it.meaningVi + ' ' + it.topic + ' ' + it.exampleEn + ' ' + it.exampleVi).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function startVocabQuiz() {
    const scoped = state.vTopic === 'ALL'
      ? window.VSTEP_VOCAB
      : window.VSTEP_VOCAB.filter(v => v.topic === state.vTopic);
    const source = scoped.length >= 4 ? scoped : window.VSTEP_VOCAB;
    const pool = [...source].sort(() => Math.random() - 0.5).slice(0, Math.min(10, source.length));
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
    state.vQuiz = { idx: 0, score: 0, topicLabel: state.vTopic === 'ALL' ? 'Tất cả 100 cụm' : state.vTopic, questions };
  }

  function renderVocab() {
    const groups = getVocabGroupsMeta();
    const items = getFilteredVocab();

    return `
      <section class="stack-5">
        <header class="page-header">
          <div class="row-between">
            <div>
              <span class="kicker">Phương pháp Nâng Bậc Trực Tiếp • ${groups.length} Nhóm Chủ Đề Chuẩn Thi Thật</span>
              <h1 class="page-title">${window.VSTEP_VOCAB.length} Bậc Thang Từ Vựng &amp; Cấu Trúc B1 → B2 → C1</h1>
            </div>
            <div class="surface-subtle" style="padding:10px 16px;text-align:right">
              <div class="xs faint">Tiến độ ghi nhớ toàn kho</div>
              <div class="mono" style="font-weight:700;color:var(--emerald-ink)">Đã thuộc ${state.vMastered.length} / ${window.VSTEP_VOCAB.length} cụm</div>
            </div>
          </div>
          <p class="page-lead">Trọn bộ <strong>100 cụm từ vựng &amp; cấu trúc học thuật</strong> được phân loại gọn gàng vào <strong>10 nhóm chủ đề thi VSTEP</strong> (mỗi nhóm 10 cụm). Chạm vào bất kỳ nhóm chủ đề nào để lọc nhanh, hoặc tìm trực tiếp theo nghĩa tiếng Việt, từ khóa tiếng Anh.</p>
        </header>

        <div class="surface surface-pad stack-3">
          <div class="row-between">
            <strong class="small">Danh mục ${groups.length} Nhóm Chủ Đề (Bấm để lọc nhanh)</strong>
            <button type="button" class="btn ${state.vTopic === 'ALL' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-vtopic-pick="ALL">
              Tất cả (${window.VSTEP_VOCAB.length} cụm)
            </button>
          </div>
          <div class="topic-dir-grid">
            ${groups.map((g, gIdx) => {
              const gItems = window.VSTEP_VOCAB.filter(v => v.topic === g.name);
              const gMast = gItems.filter(v => state.vMastered.includes(v.id)).length;
              const isAct = state.vTopic === g.name;
              return `
                <button type="button" class="topic-dir-card ${isAct ? 'active' : ''}" data-vtopic-pick="${escapeHtml(g.name)}">
                  <div>
                    <div class="mono" style="font-size:0.68rem;color:var(--brass-ink);font-weight:700">NHÓM ${String(gIdx + 1).padStart(2, '0')} · ${escapeHtml(g.tag)}</div>
                    <div class="topic-dir-title" style="margin-top:3px">${escapeHtml(g.name)}</div>
                  </div>
                  <div class="topic-dir-meta">
                    <span class="mono">${gItems.length} cụm</span>
                    <span class="mono" style="${gMast === gItems.length && gItems.length ? 'color:var(--ok);font-weight:700' : ''}">✓ ${gMast}/${gItems.length}</span>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="row-between">
          <div class="pill-strip">
            <button type="button" class="pill-btn ${state.vMode === 'ladder' ? 'active' : ''}" data-vmode="ladder">Danh sách Bậc thang (${items.length})</button>
            <button type="button" class="pill-btn ${state.vMode === 'flashcard' ? 'active' : ''}" data-vmode="flashcard">Thẻ lật 3D (${items.length})</button>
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
          <div class="row-between" style="gap:10px">
            <div style="flex:1;min-width:240px;display:flex;gap:8px">
              <input type="search" id="vocab-search-input" class="field-input" placeholder="Tìm nhanh trong 100 cụm (nghĩa Việt, B1, B2, C1, ví dụ)..." value="${escapeHtml(state.vSearch)}" />
              ${state.vSearch ? `<button type="button" class="btn btn-secondary btn-sm" id="clear-vsearch-btn">Xóa lọc</button>` : ''}
            </div>
            <div class="row-wrap">
              <select id="vocab-topic-select" class="field-select" style="width:auto;min-width:220px">
                <option value="ALL" ${state.vTopic === 'ALL' ? 'selected' : ''}>Tất cả 10 chủ đề (${window.VSTEP_VOCAB.length})</option>
                ${groups.map((g, i) => `<option value="${escapeHtml(g.name)}" ${state.vTopic === g.name ? 'selected' : ''}>${String(i + 1).padStart(2, '0')}. ${escapeHtml(g.name)} (10)</option>`).join('')}
              </select>
            </div>
          </div>
        ` : ''}

        ${state.vMode === 'ladder' ? renderVocabLadderGrid(items, groups) : ''}
        ${state.vMode === 'flashcard' ? renderVocabFlashcard(items) : ''}
        ${state.vMode === 'quiz' ? renderVocabQuiz() : ''}
      </section>
    `;
  }

  function renderSingleVocabCard(it) {
    const isM = state.vMastered.includes(it.id);
    return `
      <article class="ladder-card ${isM ? 'mastered' : ''}">
        <div class="stack-3">
          <div class="row-between">
            <div class="row-wrap">
              <span class="mono xs muted">#${String(it.id).padStart(3, '0')}</span>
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
  }

  function renderVocabLadderGrid(items, groups) {
    if (!items.length) {
      return `
        <div class="surface surface-pad stack-3" style="text-align:center">
          <p class="muted">Không tìm thấy cụm từ nào khớp với bộ lọc hiện tại.</p>
          <div><button type="button" class="btn btn-secondary btn-sm" id="reset-vfilter-btn">Xem lại tất cả 100 cụm từ</button></div>
        </div>
      `;
    }

    // Group cleanly by the 10 topic categories so browsing is effortless
    const orderedGroups = groups.map((g, idx) => ({
      idx: idx + 1,
      meta: g,
      list: items.filter(it => it.topic === g.name)
    })).filter(g => g.list.length > 0);

    return `
      <div class="stack-6">
        ${orderedGroups.map(g => {
          const masteredInGroup = g.list.filter(it => state.vMastered.includes(it.id)).length;
          return `
            <section class="stack-4">
              <div class="topic-group-header">
                <div>
                  <div class="topic-group-index">NHÓM ${String(g.idx).padStart(2, '0')} • ${escapeHtml(g.meta.tag)}</div>
                  <h2 class="serif" style="font-size:1.32rem;margin-top:2px">${escapeHtml(g.meta.name)}</h2>
                  ${g.meta.descVi ? `<p class="xs muted" style="margin-top:3px">${escapeHtml(g.meta.descVi)}</p>` : ''}
                </div>
                <span class="badge badge-b2 mono">${g.list.length} cụm · Đã thuộc ${masteredInGroup}/${g.list.length}</span>
              </div>
              <div class="grid-2">
                ${g.list.map(renderSingleVocabCard).join('')}
              </div>
            </section>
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
    else if (state.tab === 'exams') root.innerHTML = renderExams();
    else if (state.tab === 'listening') root.innerHTML = renderListening();
    else if (state.tab === 'reading') root.innerHTML = renderReading();
    else if (state.tab === 'writing') root.innerHTML = renderWriting();
    else if (state.tab === 'speaking') root.innerHTML = renderSpeaking();
    else if (state.tab === 'vocab') root.innerHTML = renderVocab();
    else if (state.tab === 'score') root.innerHTML = renderScoreCalculator();

    if (state.tab === 'reading' && state.rActiveEv) {
      highlightEvidenceInDOM(state.rActiveEv, false);
    } else if (state.tab === 'exams' && state.exSkill === 'reading' && state.exActiveEv) {
      highlightEvidenceInDOM(state.exActiveEv, false);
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

  function toggleSpeakingSimulation(customPart) {
    if (state.sPhase !== 'idle') {
      clearTimers();
      state.sTimerSec = 0;
      render();
      return;
    }
    const partKey = customPart || state.sPart;
    const speakDur = partKey === 'part3' ? 240 : 180;
    if (partKey === 'part1') {
      state.sPhase = 'speak';
      state.sTimerSec = 180;
    } else {
      state.sPhase = 'prep';
      state.sTimerSec = 60;
    }
    render();

    activeInterval = setInterval(() => {
      if (state.sTimerSec > 1) {
        state.sTimerSec -= 1;
        const el = document.getElementById('speak-clock-readout');
        if (el) el.textContent = formatClock(state.sTimerSec);
      } else if (state.sPhase === 'prep') {
        state.sPhase = 'speak';
        state.sTimerSec = speakDur;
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
        state.exLevel = state.target;
        persist();
        applyHeaderState();
        render();
      });
    });

    document.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = btn.getAttribute('data-tab');
        if (t === 'exams') state.exActiveId = null;
        switchTab(t);
      });
    });

    const root = document.getElementById('app-root');

    root.addEventListener('click', (e) => {
      const goExLvl = e.target.closest('[data-go-exam-lvl]');
      if (goExLvl) {
        state.exLevel = goExLvl.getAttribute('data-go-exam-lvl');
        state.exActiveId = null;
        switchTab('exams');
        return;
      }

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
        if (scriptLine.hasAttribute('data-ex-line')) {
          const exam = getExamById(state.exActiveId);
          if (exam) {
            const pIdx = Number(scriptLine.getAttribute('data-ex-pidx'));
            const rIdx = Number(scriptLine.getAttribute('data-ex-ridx'));
            const rec = exam.listening[pIdx] && exam.listening[pIdx].recordings[rIdx];
            if (rec) speakRecording(rec, Number(scriptLine.getAttribute('data-ex-line')));
          }
          return;
        }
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

      // 10 Practice Exams handlers
      const exLevelBtn = e.target.closest('[data-exlevel]');
      if (exLevelBtn) {
        state.exLevel = exLevelBtn.getAttribute('data-exlevel');
        state.exActiveId = null;
        render();
        return;
      }

      const openExamBtn = e.target.closest('[data-open-exam]');
      if (openExamBtn) {
        stopSpeech(true);
        clearTimers();
        stopMicRecording();
        state.exActiveId = openExamBtn.getAttribute('data-open-exam');
        state.exSkill = 'listening';
        state.exActiveEv = null;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
        return;
      }

      if (e.target.closest('#back-to-exams-btn') || e.target.closest('#back-to-exams-btn-2')) {
        stopSpeech(true);
        clearTimers();
        stopMicRecording();
        state.exActiveId = null;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
        return;
      }

      const exSkillBtn = e.target.closest('[data-exskill]');
      if (exSkillBtn) {
        stopSpeech(true);
        clearTimers();
        state.exSkill = exSkillBtn.getAttribute('data-exskill');
        state.exActiveEv = null;
        render();
        return;
      }

      const playRecBtn = e.target.closest('[data-play-rec]');
      if (playRecBtn) {
        const exam = getExamById(state.exActiveId);
        if (exam) {
          const pIdx = Number(playRecBtn.getAttribute('data-ex-pidx'));
          const rIdx = Number(playRecBtn.getAttribute('data-ex-ridx'));
          const rec = exam.listening[pIdx] && exam.listening[pIdx].recordings[rIdx];
          if (rec) speakRecording(rec);
        }
        return;
      }

      const exTogSc = e.target.closest('[data-ex-togglescript]');
      if (exTogSc) {
        const rid = exTogSc.getAttribute('data-ex-togglescript');
        state.exLScript[rid] = !state.exLScript[rid];
        render();
        return;
      }

      const exLChoice = e.target.closest('[data-exlq]');
      if (exLChoice) {
        const exam = getExamById(state.exActiveId);
        if (!exam || state.exLChk[exam.id]) return;
        const key = exLChoice.getAttribute('data-exlq');
        state.exLAns[key] = Number(exLChoice.getAttribute('data-exlopt'));
        persist();
        render();
        return;
      }

      if (e.target.closest('#ex-check-listen-btn')) {
        const exam = getExamById(state.exActiveId);
        if (exam) {
          state.exLChk[exam.id] = true;
          persist();
          render();
        }
        return;
      }

      if (e.target.closest('#ex-reset-listen-btn')) {
        const exam = getExamById(state.exActiveId);
        if (exam) {
          delete state.exLChk[exam.id];
          exam.listening.flatMap(p => p.recordings.flatMap(r => r.questions)).forEach(q => {
            delete state.exLAns[exam.id + '_q' + q.qNum];
          });
          persist();
          render();
        }
        return;
      }

      const exRChoice = e.target.closest('[data-exrq]');
      if (exRChoice) {
        const exam = getExamById(state.exActiveId);
        if (!exam || state.exRChk[exam.id]) return;
        const qId = exRChoice.getAttribute('data-exrq');
        state.exRAns[qId] = Number(exRChoice.getAttribute('data-exropt'));
        persist();
        render();
        return;
      }

      if (e.target.closest('#ex-check-read-btn')) {
        const exam = getExamById(state.exActiveId);
        if (exam) {
          state.exRChk[exam.id] = true;
          persist();
          render();
        }
        return;
      }

      if (e.target.closest('#ex-reset-read-btn')) {
        const exam = getExamById(state.exActiveId);
        if (exam) {
          delete state.exRChk[exam.id];
          exam.reading.questions.forEach(q => delete state.exRAns[q.id]);
          state.exActiveEv = null;
          persist();
          render();
        }
        return;
      }

      const exEvJump = e.target.closest('.ex-ev-jump');
      if (exEvJump) {
        const evId = exEvJump.getAttribute('data-ev');
        state.exActiveEv = evId;
        highlightEvidenceInDOM(evId, true);
        return;
      }

      const exWTaskBtn = e.target.closest('[data-exwtask]');
      if (exWTaskBtn) {
        state.exWTask = exWTaskBtn.getAttribute('data-exwtask');
        render();
        return;
      }

      const exInsBtn = e.target.closest('[data-ex-insert]');
      if (exInsBtn) {
        const exam = getExamById(state.exActiveId);
        const phrase = exInsBtn.getAttribute('data-ex-insert');
        const ta = document.getElementById('ex-writing-textarea');
        if (exam && ta) {
          const minW = state.exWTask === 'task1' ? 120 : 250;
          const start = ta.selectionStart || ta.value.length;
          const end = ta.selectionEnd || ta.value.length;
          const prefix = start > 0 && !/\s$/.test(ta.value.slice(0, start)) ? ' ' : '';
          ta.value = ta.value.slice(0, start) + prefix + phrase + ' ' + ta.value.slice(end);
          state.exWDraft[exam.id + '_' + state.exWTask] = ta.value;
          persist();
          const host = document.getElementById('ex-writing-metrics-host');
          if (host) host.innerHTML = renderWritingMetricsHtml(analyzeWritingDraft(ta.value, minW));
          ta.focus();
        }
        return;
      }

      const exSPartBtn = e.target.closest('[data-exspart]');
      if (exSPartBtn) {
        clearTimers();
        state.exSPart = exSPartBtn.getAttribute('data-exspart');
        state.sTimerSec = 0;
        render();
        return;
      }

      if (e.target.closest('#ex-speak-sim-btn')) {
        toggleSpeakingSimulation(state.exSPart);
        return;
      }

      // Vocab 10-topic directory & filter resets
      const vTopicPick = e.target.closest('[data-vtopic-pick]');
      if (vTopicPick) {
        state.vTopic = vTopicPick.getAttribute('data-vtopic-pick');
        state.vCardIdx = 0;
        state.vFlipped = false;
        if (state.vMode === 'quiz') startVocabQuiz();
        render();
        return;
      }

      if (e.target.closest('#clear-vsearch-btn')) {
        state.vSearch = '';
        state.vCardIdx = 0;
        render();
        return;
      }

      if (e.target.closest('#reset-vfilter-btn')) {
        state.vSearch = '';
        state.vTopic = 'ALL';
        state.vFilter = 'all';
        state.vCardIdx = 0;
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

      if (e.target.id === 'ex-writing-textarea') {
        const exam = getExamById(state.exActiveId);
        if (exam) {
          const minW = state.exWTask === 'task1' ? 120 : 250;
          state.exWDraft[exam.id + '_' + state.exWTask] = e.target.value;
          persist();
          const host = document.getElementById('ex-writing-metrics-host');
          if (host) host.innerHTML = renderWritingMetricsHtml(analyzeWritingDraft(e.target.value, minW));
        }
        return;
      }

      const exSelfKey = e.target.getAttribute('data-exself');
      if (exSelfKey) {
        const exam = getExamById(state.exActiveId);
        if (exam) {
          const cur = getExamSelfDefault(exam);
          cur[exSelfKey] = Number(e.target.value);
          cur.touched = true;
          state.exSelf[exam.id] = cur;
          persist();
          const st = getExamScoreBundle(exam);
          const passCut = exam.level === 'C1' ? 8.5 : 6.0;
          const lvlInfo = classifyVstepLevel(st.overall);
          const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
          setT('ex-w1-lbl', formatScore(st.self.w1));
          setT('ex-w2-lbl', formatScore(st.self.w2));
          setT('ex-wtot-lbl', formatScore(st.wScore) + '/10');
          setT('ex-sp-lbl', formatScore(st.self.sp));
          setT('ex-sb-w', formatScore(st.wScore));
          setT('ex-sb-s', formatScore(st.sScore));
          setT('ex-sb-ov', formatScore(st.overall));
          setT('ex-sb-lvl', st.overall >= passCut ? '✓ Đạt ' + exam.level : lvlInfo.code);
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
        if (state.vMode === 'quiz') startVocabQuiz();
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
