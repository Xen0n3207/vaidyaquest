import {
  NCISM_SYLLABUS,
  PYQ_BANK,
  calcDaysToExam,
  buildTodayPlan,
  findWeakestSubject,
  pickChallengeItems,
  formatMistakeReport
} from './data/pyqs.js';
import { recordAnswer, saveState, localDateKey } from './fsrsStore.js';
import { playSfx } from './audio.js';

const PREF_KEY = 'vaidyaquest_prefs_v1';

export function loadPrefs() {
  try {
    const raw = JSON.parse(localStorage.getItem(PREF_KEY) || '{}');
    return {
      prof: NCISM_SYLLABUS[raw.prof] ? raw.prof : '1st',
      subject: typeof raw.subject === 'string' ? raw.subject : 'all',
      examDate: typeof raw.examDate === 'string' ? raw.examDate : '',
      lastDoneDate: typeof raw.lastDoneDate === 'string' ? raw.lastDoneDate : '',
      history: Array.isArray(raw.history) ? raw.history.filter(x => typeof x === 'string').slice(-30) : []
    };
  } catch {
    return { prof: '1st', subject: 'all', examDate: '', lastDoneDate: '', history: [] };
  }
}

export function savePrefs(p) {
  try { localStorage.setItem(PREF_KEY, JSON.stringify(p)); } catch {}
}

function renderWeekStripHtml(history, now = new Date()) {
  const doneSet = new Set(history || []);
  const todayKey = localDateKey(now);
  const letters = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const cells = [];
  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
    const key = localDateKey(d);
    const cls = `week-dot${doneSet.has(key) ? ' done' : ''}${key === todayKey ? ' today' : ''}`;
    cells.push(`<div class="week-cell" title="${key}"><span class="${cls}"></span><span>${letters[d.getDay()]}</span></div>`);
  }
  return `<div class="week-strip" aria-label="Last 7 days study rhythm">${cells.join('')}</div>`;
}

export function renderTodayMarkup() {
  return `
  <section class="view" id="view-today">
    <div class="today-shell">
      <div class="today-hero" id="td-home">
        <p class="today-kicker" id="td-kicker">Today · 10 Minutes</p>
        <h2 class="today-title" id="td-title">Ready for today’s plan?</h2>
        <div class="today-plan-meta" id="td-meta"></div>
        <div id="td-week-strip"></div>
        <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
          <button class="btn btn-primary" id="td-start" style="padding:13px 26px; font-size:15px; border-radius:999px;">Start Today’s 10 min</button>
          <button class="btn" id="td-challenge-btn" style="border-radius:999px;">Class Challenge (10 Q)</button>
        </div>
      </div>

      <div class="today-hero hidden" id="td-session">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
          <span class="mono" style="font-size:12px; color:var(--ink-3);" id="td-prog">1 / 6</span>
          <span class="freq-tag vh" id="td-tag">Very High</span>
        </div>
        <div class="progress-rail" style="margin-bottom:18px;"><div class="progress-fill" id="td-rail" style="width:0%"></div></div>
        <h3 style="font-size:20px; font-weight:600; line-height:1.38; letter-spacing:-0.02em; margin:0 0 16px;" id="td-q"></h3>
        <div class="option-list" id="td-opts"></div>
        <div class="reveal-block hidden" id="td-ans-box">
          <div class="reveal-label">Short Model Answer</div>
          <p class="reveal-copy" id="td-model" style="color:var(--ink); font-size:14px;"></p>
          <div style="font-size:12px; color:var(--ink-3);" id="td-src"></div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
            <button class="report-btn" id="td-report">Report a mistake</button>
            <button class="btn btn-primary" id="td-next">Next →</button>
          </div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px;" id="td-foot">
          <button class="btn btn-ghost" id="td-exit" style="font-size:12px;">Exit</button>
          <button class="report-btn" id="td-report-pre">Report a mistake</button>
        </div>
      </div>

      <div class="today-hero hidden" id="td-done" style="text-align:center;">
        <p class="today-kicker">Done for today</p>
        <div class="done-streak" id="td-done-streak">1d</div>
        <div style="font-size:13px; color:var(--ink-3); margin-bottom:14px;" id="td-done-sub">Daily streak · Screenshot this for your class check-in</div>
        <div id="td-done-week"></div>
        <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:center;">
          <button class="btn btn-primary" id="td-share-challenge" style="border-radius:999px;">Copy Class Challenge Link</button>
          <button class="btn" id="td-back-home" style="border-radius:999px;">Back to Today</button>
        </div>
      </div>

      <div class="today-controls">
        <label>Year
          <select class="clean-select" id="td-prof" style="padding:8px 10px;">
            <option value="1st">1st Prof</option>
            <option value="2nd">2nd Prof</option>
            <option value="3rd">3rd Prof</option>
          </select>
        </label>
        <label>Subject
          <select class="clean-select" id="td-subject" style="padding:8px 10px;"></select>
        </label>
        <label>Exam Date
          <input class="clean-input" type="date" id="td-exam" style="padding:7px 10px; font-size:12.5px;" />
        </label>
      </div>

      <div class="today-subject-list" id="td-subj-cards"></div>
    </div>
  </section>`;
}

export function initTodayController({ getState, onStateChange, toast, openReport, esc }) {
  const prefs = loadPrefs();
  let sessionItems = [];
  let sessionIdx = 0;
  let sessionCorrect = 0;
  let isChallenge = false;
  let challengeSeed = '';

  const profEl = document.getElementById('td-prof');
  const subjEl = document.getElementById('td-subject');
  const examEl = document.getElementById('td-exam');

  function syncSubjectSelect() {
    const subjects = NCISM_SYLLABUS[prefs.prof]?.subjects || [];
    subjEl.innerHTML = `<option value="all">All (${prefs.prof} Prof)</option>` +
      subjects.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join('');
    if (prefs.subject !== 'all' && !subjects.includes(prefs.subject)) prefs.subject = 'all';
    subjEl.value = prefs.subject;
  }

  function renderHome() {
    const st = getState();
    profEl.value = prefs.prof;
    examEl.value = prefs.examDate;
    syncSubjectSelect();

    const plan = buildTodayPlan(st, { prof: prefs.prof, subject: prefs.subject });
    const dueCount = plan.filter(i => i.kind === 'review').length;
    const pyqCount = plan.filter(i => i.kind === 'pyq').length;
    const days = calcDaysToExam(prefs.examDate);
    const weakest = findWeakestSubject(st, prefs.prof);
    const doneToday = prefs.lastDoneDate === localDateKey();

    document.getElementById('td-kicker').textContent = doneToday ? 'Completed today' : `Today · ${NCISM_SYLLABUS[prefs.prof].label}`;
    document.getElementById('td-title').textContent = doneToday
      ? 'Nice work. Come back tomorrow.'
      : (weakest && weakest.total > 0 ? `Focus on ${weakest.subject}` : 'Ready for your 10 minutes?');

    const chips = [];
    if (dueCount) chips.push(`<span class="today-plan-chip">${dueCount} due review${dueCount === 1 ? '' : 's'}</span>`);
    if (pyqCount) chips.push(`<span class="today-plan-chip">${pyqCount} high-yield PYQ${pyqCount === 1 ? '' : 's'}</span>`);
    if (days !== null) chips.push(`<span class="today-plan-chip" style="color:var(--gold);">${days >= 0 ? `${days}d to exam` : 'Exam passed'}</span>`);
    if (weakest) chips.push(`<span class="today-plan-chip">Weakest: ${esc(weakest.subject)}${weakest.pct !== null ? ` (${weakest.pct}%)` : ''}</span>`);
    document.getElementById('td-meta').innerHTML = chips.join('');
    const weekEl = document.getElementById('td-week-strip');
    if (weekEl) weekEl.innerHTML = renderWeekStripHtml(prefs.history);
    document.getElementById('td-start').textContent = doneToday ? 'Do another quick round' : 'Start Today’s 10 min';

    // One simple progress measure per subject
    const subjects = NCISM_SYLLABUS[prefs.prof].subjects;
    document.getElementById('td-subj-cards').innerHTML = subjects.map(s => {
      const m = st.mastery?.[s] || { ok: 0, miss: 0 };
      const tot = m.ok + m.miss;
      const pct = tot ? Math.round((m.ok / tot) * 100) : 0;
      return `<div class="subj-tile">
        <div style="display:flex; justify-content:space-between; font-size:12.5px;">
          <strong>${esc(s)}</strong>
          <span class="mono" style="color:var(--ink-3);">${tot ? `${pct}%` : '—'}</span>
        </div>
        <div class="progress-rail"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>`;
    }).join('');
  }

  function showPane(which) {
    document.getElementById('td-home').classList.toggle('hidden', which !== 'home');
    document.getElementById('td-session').classList.toggle('hidden', which !== 'session');
    document.getElementById('td-done').classList.toggle('hidden', which !== 'done');
  }

  function startSession({ challenge = false, seed = '' } = {}) {
    const st = getState();
    isChallenge = challenge;
    challengeSeed = seed || `${localDateKey()}:${prefs.prof}`;
    if (challenge) {
      const pool = PYQ_BANK.filter(p => prefs.subject === 'all' || p.subject === prefs.subject);
      const picked = pickChallengeItems(pool.length >= 10 ? pool : PYQ_BANK, challengeSeed, 10);
      sessionItems = picked.map(pyq => ({ kind: 'pyq', id: pyq.id, pyq }));
    } else {
      sessionItems = buildTodayPlan(st, { prof: prefs.prof, subject: prefs.subject });
      if (!sessionItems.length) {
        sessionItems = pickChallengeItems(PYQ_BANK, localDateKey(), 5).map(pyq => ({ kind: 'pyq', id: pyq.id, pyq }));
      }
    }
    sessionIdx = 0;
    sessionCorrect = 0;
    showPane('session');
    renderSessionItem();
  }

  function currentReportMeta() {
    const item = sessionItems[sessionIdx];
    if (!item) return null;
    if (item.kind === 'pyq') return { id: item.pyq.id, prompt: item.pyq.q, source: item.pyq.source };
    return { id: item.card.id, prompt: item.card.q, source: item.card.cat };
  }

  function renderSessionItem() {
    const item = sessionItems[sessionIdx];
    if (!item) { finishSession(); return; }
    document.getElementById('td-prog').textContent = `${sessionIdx + 1} / ${sessionItems.length}${isChallenge ? ' · Challenge' : ''}`;
    document.getElementById('td-rail').style.width = `${Math.round((sessionIdx / sessionItems.length) * 100)}%`;
    document.getElementById('td-ans-box').classList.add('hidden');
    document.getElementById('td-foot').classList.remove('hidden');

    if (item.kind === 'pyq') {
      const p = item.pyq;
      const tag = document.getElementById('td-tag');
      tag.textContent = `${p.freq} · ${p.marks}`;
      tag.className = `freq-tag ${p.freq === 'Very High' ? 'vh' : ''}`;
      document.getElementById('td-q').textContent = p.q;
      document.getElementById('td-opts').innerHTML = p.opts.map((o, i) =>
        `<button class="opt-tile" data-tdi="${i}"><span class="opt-key">${i + 1}</span><span>${esc(o)}</span></button>`
      ).join('');
      document.querySelectorAll('#td-opts .opt-tile').forEach(btn => btn.addEventListener('click', () => {
        const pick = +btn.dataset.tdi;
        const ok = pick === p.ans;
        if (ok) sessionCorrect++;
        document.querySelectorAll('#td-opts .opt-tile').forEach(b => { b.disabled = true; });
        btn.classList.add(ok ? 'ok' : 'bad');
        document.querySelector(`#td-opts [data-tdi="${p.ans}"]`).classList.add('ok');
        playSfx(ok ? 'lock' : 'typo');

        const st = getState();
        recordAnswer(st, p.id, ok, { id: p.id, cat: p.subject, q: p.q, sub: `${p.marks} · ${p.freq}`, a: p.modelAnswer, detail: p.source, hook: '' });
        saveState(st); onStateChange();

        document.getElementById('td-model').textContent = p.modelAnswer;
        document.getElementById('td-src').textContent = `Source: ${p.source}`;
        document.getElementById('td-ans-box').classList.remove('hidden');
        document.getElementById('td-next').classList.remove('hidden');
        document.getElementById('td-foot').classList.add('hidden');
      }));
    } else {
      const c = item.card;
      const tag = document.getElementById('td-tag');
      tag.textContent = `Due Review · ${c.cat}`;
      tag.className = 'freq-tag';
      document.getElementById('td-q').textContent = c.q;
      document.getElementById('td-opts').innerHTML = `<button class="btn" id="td-reveal-card" style="width:100%;">Show Answer</button>`;
      document.getElementById('td-reveal-card').addEventListener('click', () => {
        document.getElementById('td-model').textContent = `${c.a}${c.detail ? ' — ' + c.detail : ''}`;
        document.getElementById('td-src').textContent = c.hook ? `Note: ${c.hook}` : c.cat;
        document.getElementById('td-opts').innerHTML = `
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
            <button class="btn btn-danger" id="td-rv-no">Missed it</button>
            <button class="btn btn-primary" id="td-rv-ok">Got it</button>
          </div>`;
        document.getElementById('td-rv-no').addEventListener('click', () => {
          const st = getState(); recordAnswer(st, c.id, false); saveState(st); onStateChange();
          sessionIdx++; renderSessionItem();
        });
        document.getElementById('td-rv-ok').addEventListener('click', () => {
          const st = getState(); recordAnswer(st, c.id, true); saveState(st); onStateChange();
          sessionCorrect++; sessionIdx++; renderSessionItem();
        });
        document.getElementById('td-ans-box').classList.remove('hidden');
        document.getElementById('td-foot').classList.add('hidden');
        document.getElementById('td-next').classList.add('hidden');
      });
      document.getElementById('td-next').classList.remove('hidden');
    }
  }

  function finishSession() {
    const st = getState();
    const todayKey = localDateKey();
    prefs.lastDoneDate = todayKey;
    const hist = Array.isArray(prefs.history) ? prefs.history : [];
    if (!hist.includes(todayKey)) hist.push(todayKey);
    prefs.history = hist.slice(-30);
    savePrefs(prefs);
    playSfx('fanfare');
    showPane('done');
    document.getElementById('td-done-streak').textContent = `${Math.max(1, st.streak)}d`;
    document.getElementById('td-done-sub').textContent = isChallenge
      ? `Class Challenge: ${sessionCorrect}/${sessionItems.length} correct · Share your link to compare`
      : `${sessionCorrect}/${sessionItems.length} right today · Streak saved (screenshot for check-in)`;
    const doneWeek = document.getElementById('td-done-week');
    if (doneWeek) doneWeek.innerHTML = renderWeekStripHtml(prefs.history);
    renderHome();
  }

  function copyChallengeLink() {
    const seed = challengeSeed || `${localDateKey()}:${prefs.prof}`;
    const url = `${window.location.origin}/?challenge=${encodeURIComponent(seed)}&subject=${encodeURIComponent(prefs.subject)}`;
    const text = isChallenge
      ? `VaidyaQuest Class Challenge (${seed}): ${sessionCorrect}/${sessionItems.length}\nSame 10 questions — try to beat it:\n${url}`
      : `VaidyaQuest Class Challenge (${seed}): Same 10 BAMS questions for everyone.\n${url}`;
    navigator.clipboard?.writeText(text).then(() => toast('Challenge link copied for WhatsApp'));
  }

  profEl.addEventListener('change', () => { prefs.prof = profEl.value; prefs.subject = 'all'; savePrefs(prefs); renderHome(); });
  subjEl.addEventListener('change', () => { prefs.subject = subjEl.value; savePrefs(prefs); renderHome(); });
  examEl.addEventListener('change', () => { prefs.examDate = examEl.value; savePrefs(prefs); renderHome(); });
  document.getElementById('td-start').addEventListener('click', () => startSession({ challenge: false }));
  document.getElementById('td-challenge-btn').addEventListener('click', () => startSession({ challenge: true }));
  document.getElementById('td-next').addEventListener('click', () => { document.getElementById('td-next').classList.remove('hidden'); sessionIdx++; renderSessionItem(); });
  document.getElementById('td-exit').addEventListener('click', () => { showPane('home'); renderHome(); });
  document.getElementById('td-back-home').addEventListener('click', () => { showPane('home'); renderHome(); });
  document.getElementById('td-share-challenge').addEventListener('click', copyChallengeLink);
  document.getElementById('td-report').addEventListener('click', () => { const m = currentReportMeta(); if (m) openReport(m); });
  document.getElementById('td-report-pre').addEventListener('click', () => { const m = currentReportMeta(); if (m) openReport(m); });

  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    const viewToday = document.getElementById('view-today');
    const sess = document.getElementById('td-session');
    if (!viewToday || viewToday.classList.contains('hidden') || !sess || sess.classList.contains('hidden')) return;
    if (['1', '2', '3', '4'].includes(e.key)) {
      const btn = document.querySelector(`#td-opts [data-tdi="${Number(e.key) - 1}"]`);
      if (btn && !btn.disabled) { e.preventDefault(); btn.click(); }
    } else if (e.key === 'Enter' || e.code === 'Space') {
      const revealBtn = document.getElementById('td-reveal-card');
      const nextBtn = document.getElementById('td-next');
      if (revealBtn) { e.preventDefault(); revealBtn.click(); }
      else if (nextBtn && !document.getElementById('td-ans-box').classList.contains('hidden') && !nextBtn.classList.contains('hidden')) {
        e.preventDefault(); nextBtn.click();
      }
    } else if (e.key.toLowerCase() === 'r') {
      const m = currentReportMeta();
      if (m) openReport(m);
    }
  });

  renderHome();

  // Auto-launch if opened from a WhatsApp Class Challenge link (?challenge=...&subject=...)
  const params = new URLSearchParams(window.location.search);
  const urlChallenge = params.get('challenge');
  if (urlChallenge) {
    const subj = params.get('subject');
    if (subj) prefs.subject = subj;
    startSession({ challenge: true, seed: urlChallenge });
  }

  return { renderHome, formatMistakeReport };
}
