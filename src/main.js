import './styles.css';
import {
  createIcons, Bone, Leaf, Music, Zap, BookOpen, Layers, Search,
  Volume2, VolumeX, Sun, Moon, Info, Heart, X, ArrowRight, ArrowLeft,
  Play, Square, Copy, RotateCcw, Sparkles, Compass, Check, Link2, Mic, Share2, Download,
  Flag, Home
} from 'lucide';
import {
  ANATOMY_CURRICULUM, DRAVYAS, TINDER_PATIENTS,
  SHLOKAS, BLITZ_QS, CLINICAL_CASES, EMERGENCY_48HR, BLUEPRINTS, ATTRIBUTION_TEXT
} from './data/bamsData.js';
import { CHAINS, getDailyChainIndex, getDailyNumber } from './data/chains.js';
import { PYQ_BANK, formatMistakeReport } from './data/pyqs.js';
import { renderTodayMarkup, initTodayController } from './todayView.js';
import { buildShareText, drawShareCardCanvas, downloadCanvasPng } from './shareCard.js';
import { playSfx, setSound, startBeat, stopBeat, speak } from './audio.js';
import {
  loadState, saveState, reviewCard, recordAnswer, validateBackupState,
  previewIntervals, getRank, calcReadiness, localDateKey, isConsecutiveLocalDay,
  celebrate, normText
} from './fsrsStore.js';

let state = loadState();
setSound(state.sound);
let isLight = localStorage.getItem('vq_theme') === 'light';
if (isLight) document.documentElement.classList.add('light');

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const refreshIcons = () => createIcons({
  icons: { Bone, Leaf, Music, Zap, BookOpen, Layers, Search, Volume2, VolumeX, Sun, Moon, Info, Heart, X, ArrowRight, ArrowLeft, Play, Square, Copy, RotateCcw, Sparkles, Compass, Check, Link2, Mic, Share2, Download, Flag, Home }
});

/* =========================================================
   APP SHELL — SINGLE 58px HEADER + UNBOXING CURTAIN + ⌘K
========================================================= */
document.querySelector('#app').innerHTML = `
<!-- Single Calm 58px Header -->
<header class="app-header">
  <div class="header-inner">
    <button class="brand-btn" id="brand-home" title="VaidyaQuest Home">
      <span class="brand-dot">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 2c2.5 4 7 6.2 7 11a7 7 0 1 1-14 0c0-4.8 4.5-7 7-11Z"/><path d="M12 9v9"/>
        </svg>
      </span>
      <span class="brand-name">VaidyaQuest</span>
    </button>

    <nav class="seg-nav" aria-label="Spaces">
      <button class="seg-btn active" data-tab="today"><i data-lucide="home"></i><span>Today</span></button>
      <button class="seg-btn" data-tab="atlas"><i data-lucide="bone"></i><span>Atlas</span></button>
      <button class="seg-btn" data-tab="practice"><i data-lucide="zap"></i><span>Practice</span></button>
      <button class="seg-btn" data-tab="review"><i data-lucide="book-open"></i><span>Review</span><span class="seg-count" id="hud-due">0</span></button>
    </nav>

    <div class="header-right">
      <button class="kbd-hint" id="btn-spotlight" title="Quick Jump (Cmd/Ctrl+K)"><i data-lucide="search" style="width:12px;height:12px;"></i><span>⌘K</span></button>
      <button class="ring-pill" id="btn-pass-ring" title="Daily streak — tap for subject progress">
        <span class="mono" style="color:var(--accent); font-weight:700;" id="hud-streak-pill">0d streak</span>
      </button>
      <button class="icon-circle" id="btn-theme" title="Toggle Appearance" aria-label="Toggle Theme"><i data-lucide="${isLight ? 'moon' : 'sun'}"></i></button>
      <button class="icon-circle" id="btn-sound" title="Toggle Audio" aria-label="Toggle Audio"><i data-lucide="${state.sound ? 'volume-2' : 'volume-x'}"></i></button>
      <button class="icon-circle" id="btn-info" title="About & Credits" aria-label="About"><i data-lucide="info"></i></button>
    </div>
  </div>
</header>

<main class="workspace">
  ${renderTodayMarkup()}

  <!-- Shared Practice Hub Sub-Nav (shown only under Practice tab) -->
  <div id="practice-subnav-wrap" class="hidden" style="text-align:center;">
    <div class="practice-subnav" id="practice-subnav">
      <button class="active" data-ptab="chain">Daily Chain</button>
      <button data-ptab="herbs">Herbs</button>
      <button data-ptab="verses">Verses</button>
      <button data-ptab="blitz">Blitz &amp; Cases</button>
    </div>
  </div>

  <!-- ===== SPACE 1: 3D ANATOMY ATLAS (lazy-loaded on open) ===== -->
  <section class="view hidden" id="view-atlas">
    <div class="atlas-layout">
      <!-- Quiet Full-Height 3D Canvas -->
      <div class="stage-shell" id="stage-shell">
        <div class="pin-overlay" id="three-overlay"></div>

        <div class="stage-top-left mono">
          <span id="lab-progress">1 / 34</span>
          <span style="color:var(--hairline-strong);">|</span>
          <span id="lab-combo" style="color:var(--gold);">x1</span>
        </div>

        <div class="stage-top-right">
          <button class="icon-circle" id="btn-hear-part" title="Pronounce" style="background:var(--surface); backdrop-filter:var(--glass); border-color:var(--hairline);"><i data-lucide="volume-2"></i></button>
        </div>

        <!-- Floating macOS Dock -->
        <div class="stage-dock">
          <button class="dock-btn active" data-preset="full">Body</button>
          <button class="dock-btn" data-preset="head">Head</button>
          <button class="dock-btn" data-preset="chest">Chest</button>
          <button class="dock-btn" data-preset="abdomen">Gut</button>
          <button class="dock-btn" data-preset="limbs">Limbs</button>
          <span class="dock-sep"></span>
          <button class="dock-btn" id="btn-layers-pop" style="display:inline-flex;align-items:center;gap:5px;"><i data-lucide="layers" style="width:13px;height:13px;"></i>Layers</button>
        </div>

        <!-- Frosted Layers Popover (iOS Switches) -->
        <div class="layers-popover hidden" id="layers-popover">
          <div class="pop-title">Systems</div>
          <div id="layer-switches"></div>
          <div class="pop-title" style="margin-top:14px;">Display</div>
          <div class="switch-row"><span>Marma Points</span><button class="ios-switch" role="switch" aria-checked="false" id="sw-marma" aria-label="Toggle Marma Points"></button></div>
          <div class="switch-row"><span>X-Ray Focus</span><button class="ios-switch on" role="switch" aria-checked="true" id="sw-xray" aria-label="Toggle X-Ray Focus"></button></div>
          <div class="switch-row"><span>Auto-Orbit</span><button class="ios-switch on" role="switch" aria-checked="true" id="sw-orbit" aria-label="Toggle Auto Orbit"></button></div>
        </div>

        <!-- Minimal Calm Loader -->
        <div class="stage-loader" id="glb-loader">
          <div style="font-size:14px; font-weight:600; color:var(--ink-2);" id="glb-status">Preparing 3D Anatomy…</div>
          <div class="loader-track"><div class="loader-fill" id="glb-bar"></div></div>
        </div>
      </div>

      <!-- Calm Focus Column -->
      <aside class="focus-col">
        <div class="panel-card" id="focus-card">
          <div class="sub-seg" id="lab-mode-seg">
            <button class="active" data-lmode="tap">Tap</button>
            <button data-lmode="type">Type (Hard)</button>
            <button data-lmode="explore">Inspect</button>
          </div>

          <div class="meta-row">
            <span id="lab-meta">Organ · 1st Prof</span>
            <div style="display:flex; gap:6px;">
              <select class="clean-select" id="lab-filter" aria-label="System Filter">
                <option value="all">All (34)</option>
                <option value="organs">Organs</option>
                <option value="skeleton">Bones</option>
                <option value="vessels">Vessels &amp; Nerves</option>
                <option value="muscles">Muscles</option>
              </select>
              <select class="clean-select" id="lab-lang" aria-label="Language">
                <option value="modern">Modern</option>
                <option value="sanskrit">Sanskrit</option>
              </select>
            </div>
          </div>

          <h2 class="prompt-title" id="lab-title">Tap the matching name</h2>
          <p class="prompt-clue" id="lab-clue"></p>

          <!-- Tap-First Controls (Phone-Friendly Default) -->
          <div id="lab-tap-wrap">
            <div class="tap-grid" id="lab-tap-opts"></div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <button class="report-btn" id="lab-report">Report a mistake</button>
              <button class="btn btn-ghost" id="lab-tap-skip" style="font-size:12.5px;">Skip</button>
            </div>
          </div>

          <!-- Typing Mode Controls (Hard Mode) -->
          <div id="lab-type-wrap" class="hidden">
            <div class="slot-field"><div class="slot-chars" id="lab-slots"></div></div>
            <input class="clean-input mono" id="lab-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type name…" />
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px;">
              <span class="mono" style="font-size:12px; color:var(--ink-3);" id="lab-stats">100% acc · 0 wpm</span>
              <div style="display:flex; gap:4px;">
                <button class="btn btn-ghost" id="lab-hint" style="font-size:12.5px;">Hint</button>
                <button class="btn btn-ghost" id="lab-skip" style="font-size:12.5px;">Skip</button>
              </div>
            </div>
          </div>

          <!-- Inspect Mode Controls -->
          <div id="lab-inspect-wrap" class="hidden" style="display:flex; gap:8px; margin-top:20px;">
            <button class="btn" id="lab-prev" style="flex:1;"><i data-lucide="arrow-left" style="width:14px;height:14px;"></i>Previous</button>
            <button class="btn btn-primary" id="lab-next" style="flex:1;">Next<i data-lucide="arrow-right" style="width:14px;height:14px;"></i></button>
          </div>

          <!-- Progressive Disclosure Card (reveals only on Hint / Lock / Inspect) -->
          <div class="reveal-block hidden" id="lab-reveal">
            <div>
              <div class="reveal-label" id="rev-head">Ayurvedic Link</div>
              <p class="reveal-copy" id="rev-ayu"></p>
            </div>
            <div>
              <div class="reveal-label">Exam Note</div>
              <p class="reveal-copy" id="rev-trap"></p>
            </div>
            <div id="rev-hook-wrap">
              <div class="reveal-label">Memory Anchor</div>
              <p class="reveal-copy" id="rev-hook" style="color:var(--gold);"></p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </section>

  <!-- ===== SPACE 1B: DAILY CHAIN (DOMINO RECALL + SHARE CARD) ===== -->
  <section class="view hidden" id="view-chain">
    <div class="view-header">
      <div>
        <h2 class="view-title" id="ch-heading">Daily Chain</h2>
        <p class="view-sub" id="ch-sub">Connect five ideas in one run — unlock the exam answer and share your score.</p>
      </div>
      <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
        <div class="sub-seg" style="width:auto;" id="ch-mode-seg">
          <button class="active" data-cmode="daily">Daily 5</button>
          <button data-cmode="practice">All Chains</button>
        </div>
        <select class="clean-select hidden" id="ch-select" style="padding:7px 10px;"></select>
      </div>
    </div>

    <div class="chain-shell">
      <div class="panel-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:20px; flex-wrap:wrap;">
          <div>
            <span class="mono" style="font-size:11px; color:var(--gold); font-weight:700; letter-spacing:0.06em; text-transform:uppercase;" id="ch-badge">DAILY #1</span>
            <h3 style="margin:3px 0 0; font-size:24px; font-weight:700; letter-spacing:-0.028em;" id="ch-title">Cardiac Pulse</h3>
          </div>
          <div class="mono" style="display:flex; gap:14px; align-items:center; font-size:13px; color:var(--ink-2);">
            <span id="ch-timer">0s</span>
            <span id="ch-score-pill" style="color:var(--accent); font-weight:700;">0 / 5</span>
          </div>
        </div>

        <!-- 5-Node Domino Rail -->
        <div class="chain-rail" id="ch-rail"></div>

        <!-- Active Link Prompt -->
        <div id="ch-active-box" class="chain-prompt">
          <div class="reveal-label" id="ch-role-lbl">Link 1 · Organ</div>
          <p style="font-size:16px; line-height:1.55; margin:6px 0 16px; color:var(--ink);" id="ch-clue"></p>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <input class="clean-input mono" id="ch-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type or tap mic to speak…" style="flex:1; min-width:190px;" />
            <button class="icon-circle mic-btn" id="ch-mic" title="Voice Answer" aria-label="Speak answer"><i data-lucide="mic"></i></button>
            <button class="btn btn-primary" id="ch-submit">Lock</button>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px; font-size:12px; color:var(--ink-3);">
            <span id="ch-feedback">Plain English or Sanskrit accepted.</span>
            <div style="display:flex; gap:4px;">
              <button class="btn btn-ghost" id="ch-hint" style="font-size:12px; padding:5px 8px;">Hint</button>
              <button class="btn btn-ghost" id="ch-skip" style="font-size:12px; padding:5px 8px;">Reveal</button>
            </div>
          </div>
        </div>

        <!-- Payoff: Synthesized 10-Mark Paragraph + Share Triggers -->
        <div id="ch-complete-box" class="chain-complete hidden">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
            <span style="font-size:13px; font-weight:700; color:var(--accent);" id="ch-done-stat">Chain Complete · 5/5 clean</span>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button class="btn" id="ch-copy-exam" style="padding:7px 12px; font-size:12px;"><i data-lucide="copy" style="width:13px;height:13px;"></i>Copy Exam Line</button>
              <button class="btn btn-primary" id="ch-open-share" style="padding:7px 14px; font-size:12px;"><i data-lucide="share-2" style="width:13px;height:13px;"></i>Share Card</button>
            </div>
          </div>
          <p class="chain-exam-line" id="ch-exam-line"></p>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px;">
            <button class="btn btn-ghost" id="ch-replay" style="font-size:12px;">Replay Chain</button>
            <button class="btn" id="ch-next-chain" style="font-size:12px;">Try Another Chain <i data-lucide="arrow-right" style="width:13px;height:13px;"></i></button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== SPACE 2: HERBS ===== -->
  <section class="view hidden" id="view-herbs">
    <div class="view-header">
      <div>
        <h2 class="view-title">Dravyaguna</h2>
        <p class="view-sub">Match herbs to patient presentations, drill Latin names, or browse the library.</p>
      </div>
      <div class="sub-seg" style="width:auto; min-width:260px;" id="herb-mode-seg">
        <button class="active" data-hmode="match">Match</button>
        <button data-hmode="latin">Latin</button>
        <button data-hmode="library">Library</button>
      </div>
    </div>

    <div id="herb-match-view" class="herb-stage">
      <div class="patient-strip">
        <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--ink-3); margin-bottom:4px;">
          <span id="tp-mood" style="font-weight:600; color:var(--gold);">Patient</span>
          <span class="mono"><span id="tp-score">0</span> matched</span>
        </div>
        <div style="font-size:16px; font-weight:700;" id="tp-name"></div>
        <p style="margin:4px 0 0; font-size:13.5px; color:var(--ink-2); line-height:1.5;" id="tp-prob"></p>
      </div>

      <div class="wallet-card" id="wallet-card">
        <span class="swipe-stamp stamp-yes" id="st-yes">PRESCRIBE</span>
        <span class="swipe-stamp stamp-no" id="st-no">PASS</span>
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
          <div>
            <h3 style="margin:0; font-size:26px; font-weight:700; letter-spacing:-0.028em;" id="hc-name"></h3>
            <div style="font-size:13px; color:var(--ink-3); font-style:italic; margin-top:2px;" id="hc-latin"></div>
          </div>
          <span class="mono" style="font-size:12px; font-weight:700; padding:4px 9px; border-radius:999px; background:var(--bg-subtle);" id="hc-virya"></span>
        </div>
        <p style="font-size:14.5px; line-height:1.58; color:var(--ink-2); margin:16px 0 0;" id="hc-bio"></p>
        <div class="spec-grid">
          <div><span class="spec-k">Rasa</span><span id="hc-rasa"></span></div>
          <div><span class="spec-k">Vipaka</span><span id="hc-vipaka"></span></div>
          <div><span class="spec-k">Family</span><span id="hc-family"></span></div>
          <div><span class="spec-k">Part</span><span id="hc-part"></span></div>
        </div>
      </div>

      <div class="swipe-dock">
        <button class="circle-action no" id="sw-no" title="Pass (Left Arrow)" aria-label="Pass"><i data-lucide="x" style="width:22px;height:22px;"></i></button>
        <button class="circle-action yes" id="sw-yes" title="Prescribe (Right Arrow)" aria-label="Prescribe"><i data-lucide="heart" style="width:21px;height:21px;"></i></button>
      </div>
      <div style="text-align:center; font-size:12.5px; color:var(--ink-3); margin-top:12px;" id="hc-msg">Drag or press ← / →</div>
    </div>

    <div id="herb-latin-view" class="panel-card hidden" style="max-width:520px; margin:0 auto;">
      <div class="meta-row" style="margin-top:0;"><span id="hl-prog" class="mono">1 / 16</span><span>Latin Binomial</span></div>
      <h3 style="margin:6px 0 4px; font-size:28px; letter-spacing:-0.03em;" id="hl-name"></h3>
      <p style="margin:0; font-size:13.5px; color:var(--ink-2);" id="hl-sub"></p>
      <div class="slot-field"><div class="slot-chars" id="hl-slots"></div></div>
      <input class="clean-input mono" id="hl-in" autocomplete="off" spellcheck="false" placeholder="Type Latin name…" />
      <div style="display:flex; justify-content:flex-end; gap:6px; margin-top:10px;">
        <button class="btn btn-ghost" id="hl-hint">Hint</button>
        <button class="btn btn-ghost" id="hl-skip">Skip</button>
      </div>
    </div>

    <div id="herb-lib-view" class="hidden">
      <div style="max-width:960px; margin:0 auto 14px; display:flex; gap:10px; flex-wrap:wrap;">
        <input class="clean-input" id="lib-search" placeholder="Search herb, family, or action…" style="flex:1; min-width:200px;" />
        <select class="clean-select" id="lib-virya" style="padding:10px 14px;">
          <option value="all">All Virya</option><option value="Ushna">Ushna</option><option value="Sheeta">Sheeta</option><option value="Anushna">Anushna-Sheeta</option>
        </select>
      </div>
      <div class="cards-grid" id="lib-grid"></div>
    </div>
  </section>

  <!-- ===== SPACE 3: VERSES (LIVE LYRICS) ===== -->
  <section class="view hidden" id="view-verses">
    <div class="view-header">
      <div>
        <h2 class="view-title">Samhita Verses</h2>
        <p class="view-sub">Paced rhythm reading, cloze recall, and meter reconstruction.</p>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
        <select class="clean-select" id="v-select" style="padding:8px 12px;"></select>
        <div class="sub-seg" style="width:auto;" id="v-mode-seg">
          <button class="active" data-vmode="listen">Lyrics</button>
          <button data-vmode="cloze">Recall</button>
          <button data-vmode="arrange">Arrange</button>
        </div>
      </div>
    </div>

    <div class="panel-card lyrics-stage">
      <div style="font-size:12px; font-weight:600; color:var(--gold); letter-spacing:0.04em; text-transform:uppercase;" id="v-ref"></div>
      <div class="deva lyrics-deva" id="v-deva"></div>

      <div id="v-listen-view">
        <div id="v-lines"></div>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-top:26px;">
          <button class="btn btn-primary" id="v-play" style="border-radius:999px; padding:11px 22px;"><span class="eq-mini" id="v-eq"><span></span><span></span><span></span></span><span id="v-play-lbl">Play Rhythm</span></button>
          <select class="clean-select" id="v-bpm" style="border-radius:999px; padding:10px 14px;">
            <option value="72">72 BPM</option><option value="85" selected>85 BPM</option><option value="105">105 BPM</option>
          </select>
          <button class="btn" id="v-speak" style="border-radius:999px;">Listen</button>
        </div>
      </div>

      <div id="v-cloze-view" class="hidden">
        <div id="v-cloze-box" style="font-size:18px; line-height:2.1; margin:10px 0 22px;"></div>
        <div style="display:flex; gap:8px; justify-content:center; max-width:440px; margin:0 auto;">
          <input class="clean-input mono" id="v-cloze-in" placeholder="Plain letters accepted…" />
          <button class="btn btn-primary" id="v-cloze-go">Check</button>
          <button class="btn btn-ghost" id="v-cloze-hint">Hint</button>
        </div>
        <div style="font-size:12.5px; color:var(--ink-3); margin-top:10px;" id="v-cloze-msg"></div>
      </div>

      <div id="v-arrange-view" class="hidden">
        <div id="v-built" style="min-height:60px; padding:16px; border-radius:16px; border:1px dashed var(--hairline-strong); display:flex; flex-wrap:wrap; gap:8px; justify-content:center; align-items:center; margin-bottom:14px;"></div>
        <div id="v-bank" style="display:flex; flex-wrap:wrap; gap:8px; justify-content:center;"></div>
        <button class="btn btn-ghost" id="v-reset" style="margin-top:14px;">Reset Order</button>
      </div>

      <div class="reveal-block" style="text-align:left; margin-top:30px;">
        <div><div class="reveal-label">Meaning</div><p class="reveal-copy" id="v-meaning"></p></div>
        <div><div class="reveal-label">Exam Anchor</div><p class="reveal-copy" id="v-hook" style="color:var(--gold);"></p></div>
      </div>
    </div>
  </section>

  <!-- ===== SPACE 4: BLITZ (RAPID FIRE + CLINICAL CASES) ===== -->
  <section class="view hidden" id="view-blitz">
    <div class="view-header">
      <div>
        <h2 class="view-title">Practice Arena</h2>
        <p class="view-sub">High-yield exam traps and step-by-step clinical differentials.</p>
      </div>
      <div class="sub-seg" style="width:auto; min-width:220px;" id="bz-mode-seg">
        <button class="active" data-bmode="rapid">60s Blitz</button>
        <button data-bmode="cases">Clinical Cases</button>
      </div>
    </div>

    <div id="bz-rapid-view" class="panel-card blitz-shell">
      <div id="bz-lobby" style="text-align:center; padding:34px 12px;">
        <div class="mono" style="font-size:12px; color:var(--ink-3); margin-bottom:10px;">Personal Best · <span id="bz-best">0</span> pts</div>
        <h3 style="font-size:26px; font-weight:700; letter-spacing:-0.03em; margin:0 0 10px;">Sixty seconds. Zero fluff.</h3>
        <p style="font-size:14.5px; color:var(--ink-2); max-width:400px; margin:0 auto 24px; line-height:1.55;">24 classic NCISM exam traps with three lives and two 50:50 hints.</p>
        <button class="btn btn-primary" id="bz-start" style="border-radius:999px; padding:12px 28px; font-size:14.5px;">Start Session</button>
      </div>

      <div id="bz-play" class="hidden">
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px; margin-bottom:12px;" class="mono">
          <span id="bz-lives" style="color:var(--danger); letter-spacing:3px;">●●●</span>
          <span id="bz-time" style="font-weight:700;">60s</span>
          <span id="bz-score" style="color:var(--accent); font-weight:700;">0 pts</span>
        </div>
        <div class="progress-rail" style="margin-bottom:22px;"><div class="progress-fill" id="bz-rail" style="width:100%;"></div></div>
        <h3 style="font-size:21px; font-weight:600; letter-spacing:-0.02em; line-height:1.38; margin:0 0 18px;" id="bz-q"></h3>
        <div class="option-list two" id="bz-opts"></div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-ghost" id="bz-5050">50:50 (<span id="bz-ll">2</span>)</button>
          <span style="font-size:12.5px; color:var(--ink-2);" id="bz-why"></span>
        </div>
      </div>
    </div>

    <div id="bz-cases-view" class="hidden blitz-shell" style="max-width:960px;">
      <div class="atlas-layout" style="grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));">
        <div class="panel-card">
          <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px; color:var(--ink-3);">
            <span id="cl-diff">Case 1/6</span>
            <button class="btn btn-ghost" id="cl-next" style="padding:4px 8px;">Next Case →</button>
          </div>
          <h3 style="margin:6px 0 12px; font-size:22px; letter-spacing:-0.025em;" id="cl-title">Mystery Presentation</h3>
          <div class="progress-rail" style="margin-bottom:18px;"><div class="progress-fill" id="cl-hp" style="width:100%; background:var(--danger);"></div></div>
          <div style="display:flex; flex-direction:column; align-items:center; margin-bottom:14px;">
            <canvas id="dosha-tri" width="260" height="186"></canvas>
            <div class="mono" style="display:flex; gap:14px; font-size:11.5px; color:var(--ink-2);">
              <span>Vata <strong id="dv">0</strong></span><span>Pitta <strong id="dp">0</strong></span><span>Kapha <strong id="dk">0</strong></span>
            </div>
          </div>
          <p style="font-size:13.5px; line-height:1.58; color:var(--ink-2); margin:0;" id="cl-sym"></p>
        </div>

        <div class="panel-card">
          <div class="reveal-label" id="cl-step-lbl">Step 1 of 3</div>
          <h4 style="font-size:19px; margin:6px 0 16px; letter-spacing:-0.02em;" id="cl-q"></h4>
          <div class="option-list" id="cl-opts"></div>
          <div id="cl-notes" style="margin-top:14px; display:flex; flex-direction:column; gap:8px; font-size:12.5px; color:var(--ink-2);"></div>
          <div id="cl-win" class="reveal-block hidden">
            <div style="font-size:16px; font-weight:700; color:var(--accent);">Diagnosis Confirmed</div>
            <p class="reveal-copy" id="cl-sum"></p>
            <button class="btn btn-primary" id="cl-win-next" style="align-self:flex-start; margin-top:6px;">Next Case</button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== SPACE 5: REVIEW (FSRS + PASS GUIDE + PROGRESS) ===== -->
  <section class="view hidden" id="view-review">
    <div class="view-header">
      <div>
        <h2 class="view-title">Review &amp; Guide</h2>
        <p class="view-sub">Spaced recall scheduled precisely when memory begins to fade.</p>
      </div>
      <div class="sub-seg" style="width:auto; min-width:280px;" id="rev-mode-seg">
        <button class="active" data-rmode="deck">Memory Deck</button>
        <button data-rmode="guide">Exam Guide</button>
        <button data-rmode="progress">Progress</button>
      </div>
    </div>

    <div id="rev-deck-view">
      <div style="max-width:600px; margin:0 auto 12px; display:flex; justify-content:space-between; align-items:center; font-size:12.5px; color:var(--ink-3);">
        <span class="mono" id="fs-count">0 cards</span>
        <select class="clean-select" id="fs-filter"><option value="due">Due Now</option><option value="all">All Cards</option></select>
      </div>
      <div id="fs-empty" class="panel-card hidden" style="max-width:520px; margin:0 auto; text-align:center; padding:40px 24px;">
        <h3 style="margin:0 0 6px; font-size:20px;">All clear.</h3>
        <p style="margin:0; font-size:13.5px; color:var(--ink-2);">Nothing overdue right now. Switch to <strong>All Cards</strong> to preview the full deck.</p>
      </div>
      <div id="fs-area">
        <div class="fc-wrap">
          <div class="fc-card" id="fc-card">
            <div class="fc-side fc-front">
              <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--ink-3);"><span id="fc-cat"></span><span class="mono" id="fc-reps"></span></div>
              <div style="text-align:center;">
                <h3 style="font-size:23px; font-weight:700; letter-spacing:-0.025em; margin:0 0 8px; line-height:1.28;" id="fc-q"></h3>
                <div style="font-size:13px; color:var(--ink-3);" id="fc-sub"></div>
              </div>
              <div style="text-align:center; font-size:12px; color:var(--ink-3);">Tap or press Space to reveal</div>
            </div>
            <div class="fc-side fc-back">
              <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--ink-3);"><span style="color:var(--accent); font-weight:600;">Answer</span><span class="mono" id="fc-stab"></span></div>
              <div style="text-align:center;">
                <h3 style="font-size:21px; font-weight:700; margin:0 0 8px;" id="fc-a"></h3>
                <p style="font-size:13.5px; color:var(--ink-2); margin:0 0 12px; line-height:1.5;" id="fc-detail"></p>
                <div style="font-size:12.5px; color:var(--gold);" id="fc-hook"></div>
              </div>
              <div style="text-align:center; font-size:12px; color:var(--ink-3);">How well did you recall?</div>
            </div>
          </div>
        </div>
        <div class="rate-row hidden" id="fs-rates">
          <button class="btn btn-danger" data-r="1" style="flex-direction:column;">Again<span class="mono" style="font-size:11px; opacity:0.8;" id="rl-1"></span></button>
          <button class="btn" data-r="2" style="flex-direction:column;">Hard<span class="mono" style="font-size:11px; opacity:0.7;" id="rl-2"></span></button>
          <button class="btn btn-primary" data-r="3" style="flex-direction:column;">Good<span class="mono" style="font-size:11px; opacity:0.85;" id="rl-3"></span></button>
          <button class="btn" data-r="4" style="flex-direction:column; color:var(--sky);">Easy<span class="mono" style="font-size:11px; opacity:0.8;" id="rl-4"></span></button>
        </div>
        <div style="text-align:center; margin-top:10px;">
          <button class="report-btn" id="fs-report">Report a mistake</button>
        </div>
      </div>
    </div>

    <div id="rev-guide-view" class="hidden" style="max-width:960px; margin:0 auto;">
      <div class="cards-grid" id="guide-rules" style="margin-bottom:18px;"></div>
      <div class="panel-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <h3 style="margin:0; font-size:19px; letter-spacing:-0.02em;">10-Mark Answer Blueprint</h3>
            <div style="font-size:13px; color:var(--ink-2); margin-top:2px;">Structured answers earn marks effortlessly.</div>
          </div>
          <div style="display:flex; gap:8px;">
            <select class="clean-select" id="bp-sel" style="padding:8px 12px;"></select>
            <button class="btn btn-primary" id="bp-copy"><i data-lucide="copy" style="width:14px;height:14px;"></i>Copy</button>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:12px;" id="bp-grid"></div>
        <div style="font-size:13px; color:var(--ink-2); margin-top:14px; padding-top:12px; border-top:1px solid var(--hairline);" id="bp-diag"></div>
      </div>
    </div>

    <div id="rev-prog-view" class="hidden">
      <div class="stats-strip" id="pg-stats"></div>
      <div class="atlas-layout" style="max-width:960px; margin:0 auto; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));">
        <div class="panel-card">
          <h3 style="margin:0 0 16px; font-size:17px;">Subject Mastery</h3>
          <div id="pg-bars" style="display:flex; flex-direction:column; gap:14px;"></div>
        </div>
        <div class="panel-card" style="display:flex; flex-direction:column; justify-content:space-between; gap:16px;">
          <div>
            <h3 style="margin:0 0 14px; font-size:17px;">Milestones</h3>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;" id="pg-badges"></div>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; padding-top:12px; border-top:1px solid var(--hairline);">
            <div style="display:flex; gap:6px;">
              <button class="btn" id="pg-export" style="padding:7px 12px; font-size:12px;">Backup</button>
              <label class="btn" style="padding:7px 12px; font-size:12px;">Restore<input type="file" id="pg-import" accept=".json" class="hidden" /></label>
            </div>
            <button class="btn btn-danger" id="pg-reset" style="padding:7px 12px; font-size:12px;">Reset</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>

<!-- Spotlight Quick Jump (⌘K) -->
<div class="spotlight-back hidden" id="spot-back">
  <div class="spotlight-box">
    <input class="spotlight-in" id="spot-in" placeholder="Jump to any bone, organ, herb, verse, or mode…" autocomplete="off" />
    <div class="spotlight-list" id="spot-list"></div>
  </div>
</div>

<!-- Quiet About / Credits Sheet -->
<div class="modal-back hidden" id="info-modal">
  <div class="modal-box">
    <h3 style="margin:0 0 6px; font-size:20px; letter-spacing:-0.025em;">About VaidyaQuest</h3>
    <p style="font-size:13.5px; line-height:1.55; color:var(--ink-2); margin:0 0 14px;">Built for BAMS students who want clarity, recall speed, and zero visual clutter. Progress is stored privately on this device.</p>
    <p style="font-size:12px; line-height:1.55; color:var(--ink-3); padding:12px; border-radius:12px; background:var(--bg-subtle); border:1px solid var(--hairline); margin:0 0 18px;">${esc(ATTRIBUTION_TEXT)}</p>
    <div style="display:flex; justify-content:flex-end; align-items:center;">
      <button class="btn btn-primary" id="info-close">Done</button>
    </div>
  </div>
</div>

<!-- Report a Mistake Modal -->
<div class="modal-back hidden" id="report-modal">
  <div class="modal-box" style="max-width:440px;">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
      <strong style="font-size:16px;">Report a mistake</strong>
      <button class="icon-circle" id="report-close" aria-label="Close"><i data-lucide="x"></i></button>
    </div>
    <p style="font-size:12.5px; color:var(--ink-2); margin:0 0 10px;" id="report-meta"></p>
    <input class="clean-input" id="report-note" placeholder="What looks wrong? (optional)" style="margin-bottom:12px;" />
    <div style="display:flex; gap:8px; justify-content:flex-end;">
      <button class="btn" id="report-cancel">Cancel</button>
      <button class="btn btn-primary" id="report-copy">Copy Report</button>
    </div>
  </div>
</div>

<!-- Shareable Daily Chain Card Modal -->
<div class="modal-back hidden" id="share-modal">
  <div class="modal-box" style="max-width:410px; padding:22px; text-align:center;">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
      <strong style="font-size:15px;">Share Your Score</strong>
      <button class="icon-circle" id="share-close" aria-label="Close"><i data-lucide="x"></i></button>
    </div>
    <canvas id="share-canvas" style="width:100%; height:auto; border-radius:18px; border:1px solid var(--hairline-strong); display:block; margin-bottom:14px;"></canvas>
    <div style="display:flex; gap:8px;">
      <button class="btn" id="share-copy-txt" style="flex:1;"><i data-lucide="copy" style="width:14px;height:14px;"></i>Copy Score</button>
      <button class="btn btn-primary" id="share-dl-png" style="flex:1;"><i data-lucide="download" style="width:14px;height:14px;"></i>Save PNG</button>
    </div>
  </div>
</div>

<nav class="mobile-tabbar" aria-label="Mobile Navigation">
  <button class="mob-tab active" data-tab="today"><i data-lucide="home"></i><span>Today</span></button>
  <button class="mob-tab" data-tab="atlas"><i data-lucide="bone"></i><span>Atlas</span></button>
  <button class="mob-tab" data-tab="practice"><i data-lucide="zap"></i><span>Practice</span></button>
  <button class="mob-tab" data-tab="review"><i data-lucide="book-open"></i><span>Review</span><span class="mob-badge zero" id="mob-due">0</span></button>
</nav>

<div id="toast-box"></div>
`;

refreshIcons();

/* =========================================================
   HELPERS, HUD & WELCOME
========================================================= */
function toast(msg) {
  const box = document.getElementById('toast-box');
  const el = document.createElement('div');
  el.className = 'toast'; el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.25s'; setTimeout(() => el.remove(), 260); }, 2100);
}

function addXP(amt, reason) {
  const today = localDateKey();
  if (state.lastStudyDate !== today) {
    state.streak = isConsecutiveLocalDay(state.lastStudyDate) ? state.streak + 1 : 1;
    state.lastStudyDate = today;
  }
  const prevLv = getRank(state.xp).lv;
  const prevReady = calcReadiness(state);
  state.xp += amt;
  const newLv = getRank(state.xp).lv;
  const newReady = calcReadiness(state);
  if (reason) toast(reason);
  if (newLv > prevLv) { playSfx('fanfare'); celebrate(true); toast(`New Rank · ${getRank(state.xp).title}`); }
  if (prevReady < 40 && newReady >= 40) { celebrate(true); toast('Exam Ready (40%+)'); }
  saveState(state); syncHUD();
}

function syncHUD() {
  const pill = document.getElementById('hud-streak-pill');
  if (pill) pill.textContent = `${state.streak}d streak`;
  const due = Object.values(state.cards).filter(c => new Date(c.fsrs.due) <= new Date()).length;
  document.getElementById('hud-due').textContent = due;
  const mobDue = document.getElementById('mob-due');
  if (mobDue) { mobDue.textContent = due; mobDue.classList.toggle('zero', due === 0); }
}

// Report-a-mistake modal controller
let pendingReport = null;
function openReport(meta) {
  pendingReport = meta;
  document.getElementById('report-meta').textContent = `${meta.id} — ${meta.prompt}`;
  document.getElementById('report-note').value = '';
  document.getElementById('report-modal').classList.remove('hidden');
}
document.getElementById('report-close').addEventListener('click', () => document.getElementById('report-modal').classList.add('hidden'));
document.getElementById('report-cancel').addEventListener('click', () => document.getElementById('report-modal').classList.add('hidden'));
document.getElementById('report-copy').addEventListener('click', () => {
  if (!pendingReport) return;
  const txt = formatMistakeReport({ ...pendingReport, note: document.getElementById('report-note').value.trim() });
  navigator.clipboard?.writeText(txt).then(() => toast('Report copied — paste to WhatsApp or GitHub Issues'));
  document.getElementById('report-modal').classList.add('hidden');
});

document.getElementById('btn-theme').addEventListener('click', () => {
  isLight = !isLight;
  document.documentElement.classList.toggle('light', isLight);
  localStorage.setItem('vq_theme', isLight ? 'light' : 'dark');
  document.getElementById('btn-theme').innerHTML = `<i data-lucide="${isLight ? 'moon' : 'sun'}"></i>`;
  refreshIcons();
  engine3d?.setTheme(isLight);
  if (curTab === 'blitz') drawDoshaTri();
});
document.getElementById('btn-sound').addEventListener('click', () => {
  state.sound = !state.sound; setSound(state.sound);
  document.getElementById('btn-sound').innerHTML = `<i data-lucide="${state.sound ? 'volume-2' : 'volume-x'}"></i>`;
  refreshIcons(); saveState(state);
});
document.getElementById('btn-info').addEventListener('click', () => document.getElementById('info-modal').classList.remove('hidden'));
document.getElementById('info-close').addEventListener('click', () => document.getElementById('info-modal').classList.add('hidden'));
document.getElementById('brand-home').addEventListener('click', () => switchTab('today'));
document.getElementById('btn-pass-ring').addEventListener('click', () => { switchTab('review'); switchRevSub('progress'); });

/* ---------------- PRIMARY 4-TAB NAV + PRACTICE SUB-NAV ---------------- */
let curTab = 'today';
let curPracticeTab = 'chain';
const PRACTICE_VIEWS = ['chain', 'herbs', 'verses', 'blitz'];

document.querySelectorAll('.seg-btn, .mob-tab').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
document.querySelectorAll('#practice-subnav button').forEach(b => b.addEventListener('click', () => {
  curPracticeTab = b.dataset.ptab;
  switchTab('practice');
}));

function switchTab(id) {
  if (PRACTICE_VIEWS.includes(id)) {
    curPracticeTab = id;
    id = 'practice';
  }
  curTab = id;
  if (id !== 'practice' || curPracticeTab !== 'verses') stopBeatUI();

  document.querySelectorAll('.seg-btn, .mob-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === id));
  document.getElementById('practice-subnav-wrap').classList.toggle('hidden', id !== 'practice');
  document.querySelectorAll('#practice-subnav button').forEach(b => b.classList.toggle('active', b.dataset.ptab === curPracticeTab));

  const activeView = id === 'practice' ? curPracticeTab : id;
  ['today','atlas','chain','herbs','verses','blitz','review'].forEach(t => {
    document.getElementById(`view-${t}`).classList.toggle('hidden', t !== activeView);
  });

  if (activeView === 'atlas') {
    ensure3DLoaded();
    engine3d?.setPaused(false);
    syncLab();
  } else {
    engine3d?.setPaused(true);
  }
  if (activeView === 'today') todayCtrl?.renderHome();
  if (activeView === 'chain') renderChain();
  if (activeView === 'blitz' && !document.getElementById('bz-cases-view').classList.contains('hidden')) drawDoshaTri();
  if (activeView === 'review') { renderFSRS(); renderProgress(); }
}

/* =========================================================
   1. 3D ANATOMY ATLAS (LAZY-LOADED ONLY WHEN OPENED)
========================================================= */
let labPool = shuffle(ANATOMY_CURRICULUM);
let labIdx = 0, labMode = 'tap', labLang = 'modern', labCombo = 1, labHint = 0;
let labKeys = 0, labOk = 0, labT0 = 0;
const curPart = () => labPool[labIdx] || ANATOMY_CURRICULUM[0];
const expectedAns = (p) => labLang === 'modern' ? p.name : p.sanskrit;

const layerState = { skin: false, muscles: false, skeleton: true, organs: true, vessels: true, nerves: true };
const layerBox = document.getElementById('layer-switches');
layerBox.innerHTML = Object.entries({ skin:'Skin', muscles:'Muscles', skeleton:'Skeleton', organs:'Organs', vessels:'Vessels', nerves:'Nerves' })
  .map(([k, lbl]) => `<div class="switch-row"><span>${lbl}</span><button class="ios-switch ${layerState[k] ? 'on' : ''}" role="switch" aria-checked="${layerState[k] ? 'true' : 'false'}" data-layer="${k}" aria-label="${lbl}"></button></div>`).join('');

let engine3d = null;
let engineLoading = false;
function ensure3DLoaded() {
  if (engine3d || engineLoading) return;
  engineLoading = true;
  import('./anatomy3d.js').then(({ Anatomy3DEngine }) => {
    engine3d = new Anatomy3DEngine(
      document.getElementById('stage-shell'),
      document.getElementById('three-overlay'),
      {
        onProgress: (pct) => {
          if (pct < 0) { document.getElementById('glb-status').textContent = 'Unable to load 3D model'; return; }
          document.getElementById('glb-bar').style.width = `${Math.max(12, pct)}%`;
          document.getElementById('glb-status').textContent = `Preparing 3D Anatomy… ${pct}%`;
        },
        onLoaded: () => {
          engine3d.setTheme(isLight);
          engine3d.setPaused(curTab !== 'atlas');
          document.getElementById('glb-loader').classList.add('hidden');
          syncLab();
        },
        onSelect: (key, meta) => {
          const m = ANATOMY_CURRICULUM.find(x => x.key === key);
          if (m) {
            if (labMode === 'explore') {
              let idx = labPool.findIndex(x => x.key === key);
              if (idx < 0) { labPool.unshift(m); idx = 0; }
              labIdx = idx; syncLab();
            } else if (key === curPart().key) {
              toast(labMode === 'tap' ? 'That is the active part — pick its name' : 'That is your active target — type its name');
            } else {
              showReveal(m, false);
              toast(`${m.name}`);
            }
          } else if (meta && (labMode === 'explore' || key !== curPart().key)) {
            toast(meta.label);
          }
        },
        onMarmaClick: (mp) => {
          playSfx('key');
          document.getElementById('lab-reveal').classList.remove('hidden');
          document.getElementById('rev-head').textContent = `${mp.name} Marma`;
          document.getElementById('rev-ayu').textContent = `${mp.type} · ${mp.struct} (${mp.size})`;
          document.getElementById('rev-trap').textContent = mp.note;
          document.getElementById('rev-hook-wrap').classList.add('hidden');
        }
      }
    );
  }).catch(() => {
    engineLoading = false;
    document.getElementById('glb-status').textContent = 'Failed to initialize 3D engine';
  });
}

function showReveal(part, showHook = true) {
  document.getElementById('lab-reveal').classList.remove('hidden');
  document.getElementById('rev-head').textContent = 'Ayurvedic Link';
  document.getElementById('rev-ayu').textContent = part.ayu;
  document.getElementById('rev-trap').textContent = part.trap;
  document.getElementById('rev-hook-wrap').classList.toggle('hidden', !showHook);
  document.getElementById('rev-hook').textContent = part.hook;
}

function renderSlots(id, target, typed, reveal) {
  document.getElementById(id).innerHTML = Array.from(target).map((ch, i) => {
    if (ch === ' ' || ch === '/') return `<span style="width:10px;display:inline-block;"></span>`;
    if (i < typed.length) {
      const ok = normText(typed[i]) === normText(ch);
      return `<span style="color:${ok ? 'var(--accent)' : 'var(--danger)'};">${esc(ok ? ch : typed[i])}</span>`;
    }
    if (i === typed.length) return `<span class="caret" style="color:var(--ink-3);">${i < reveal ? esc(ch) : '_'}</span>`;
    return `<span style="color:${i < reveal ? 'var(--ink-2)' : 'var(--ink-3)'}; opacity:${i < reveal ? '1' : '0.78'};">${i < reveal ? esc(ch) : '·'}</span>`;
  }).join('');
}

function syncLab() {
  const part = curPart();
  const ans = expectedAns(part);
  const isExp = labMode === 'explore';
  const isTap = labMode === 'tap';
  document.getElementById('lab-tap-wrap').classList.toggle('hidden', !isTap);
  document.getElementById('lab-type-wrap').classList.toggle('hidden', labMode !== 'type');
  document.getElementById('lab-inspect-wrap').classList.toggle('hidden', !isExp);
  document.getElementById('lab-progress').textContent = `${labIdx + 1} / ${labPool.length}`;
  document.getElementById('lab-combo').textContent = `x${labCombo}`;
  document.getElementById('lab-meta').textContent = `${part.system[0].toUpperCase() + part.system.slice(1)} · ${part.prof}`;
  document.getElementById('lab-clue').textContent = part.clue;
  document.getElementById('lab-input').value = '';
  labT0 = 0;

  if (isExp) {
    document.getElementById('lab-title').textContent = `${part.name} · ${part.sanskrit}`;
    engine3d?.setTargetBadge(`${part.name}`, true);
    showReveal(part, true);
  } else if (isTap) {
    document.getElementById('lab-title').textContent = 'Tap the matching name';
    engine3d?.setTargetBadge(`#${labIdx + 1}`, true);
    document.getElementById('lab-reveal').classList.add('hidden');
    const distractors = shuffle(ANATOMY_CURRICULUM.filter(x => x.key !== part.key)).slice(0, 3);
    const choices = shuffle([part, ...distractors]);
    document.getElementById('lab-tap-opts').innerHTML = choices.map(c =>
      `<button class="opt-tile" data-tkey="${esc(c.key)}" style="padding:11px 12px; font-size:13px;">${esc(labLang === 'modern' ? c.name : c.sanskrit)}</button>`
    ).join('');
    document.querySelectorAll('#lab-tap-opts .opt-tile').forEach(btn => btn.addEventListener('click', () => {
      const ok = btn.dataset.tkey === part.key;
      document.querySelectorAll('#lab-tap-opts .opt-tile').forEach(x => { x.disabled = true; });
      btn.classList.add(ok ? 'ok' : 'bad');
      document.querySelector(`#lab-tap-opts [data-tkey="${part.key}"]`)?.classList.add('ok');
      recordAnswer(
        state, `anat:${part.key}`, ok,
        { id:`anat:${part.key}`, cat:'Rachana Sharir', q:`${part.name} (${part.sanskrit}) — link & trap?`, sub:'Atlas Tap', a:`${part.name} · ${part.sanskrit}`, detail:part.clue, hook:part.trap }
      );
      if (ok) {
        labCombo = Math.min(5, labCombo + 1);
        state.lockedTotal++;
        playSfx('lock');
        addXP(10);
      } else {
        labCombo = 1;
        playSfx('typo');
        saveState(state); syncHUD();
      }
      showReveal(part, true);
      labIdx = (labIdx + 1) % labPool.length;
      setTimeout(syncLab, 1000);
    }));
  } else {
    document.getElementById('lab-title').textContent = 'Type the highlight (Hard)';
    engine3d?.setTargetBadge(`#${labIdx + 1}`, true);
    document.getElementById('lab-reveal').classList.toggle('hidden', labHint === 0);
    if (labHint > 0) showReveal(part, true);
    renderSlots('lab-slots', ans, '', labHint);
  }
  engine3d?.highlight(part.key, true);
}

document.getElementById('lab-tap-skip').addEventListener('click', () => document.getElementById('lab-skip').click());
document.getElementById('lab-report').addEventListener('click', () => {
  const p = curPart();
  openReport({ id: `anat:${p.key}`, prompt: `${p.name} — ${p.clue}`, source: `${p.system} · ${p.prof}` });
});
document.getElementById('fs-report').addEventListener('click', () => {
  if (!fsQ.length) return;
  openReport({ id: fsQ[0].id, prompt: fsQ[0].q, source: fsQ[0].cat });
});

document.getElementById('lab-input').addEventListener('input', (e) => {
  if (labMode === 'explore') return;
  const part = curPart(), ans = expectedAns(part), val = e.target.value;
  if (!labT0 && val.length) labT0 = performance.now();
  if (val.length) {
    labKeys++;
    if (normText(val[val.length - 1]) === normText(ans[val.length - 1] || '')) { labOk++; playSfx('key'); }
    else playSfx('typo');
  }
  const acc = labKeys ? Math.round((labOk / labKeys) * 100) : 100;
  renderSlots('lab-slots', ans, val, labHint);

  if (normText(val) === normText(ans) || (ans.includes('/') && ans.split('/').some(a => normText(val) === normText(a)))) {
    const secs = Math.max(0.6, (performance.now() - (labT0 || performance.now() - 1000)) / 1000);
    const wpm = Math.min(140, Math.round((ans.length / 5) / (secs / 60)));
    const usedHint = labHint > 0;
    const revealedMost = labHint >= Math.ceil(ans.length * 0.6);
    if (!usedHint && wpm > state.bestWpm) state.bestWpm = wpm;
    labCombo = usedHint ? 1 : Math.min(5, labCombo + 1);
    if (labCombo > state.maxCombo) state.maxCombo = labCombo;
    if (!usedHint) state.lockedTotal++;

    recordAnswer(
      state,
      `anat:${part.key}`,
      true,
      { id:`anat:${part.key}`, cat:'Rachana Sharir', q:`${part.name} (${part.sanskrit}) — link & trap?`, sub:'Atlas Recall', a:`${part.name} · ${part.sanskrit}`, detail:part.clue, hook:part.trap },
      { hinted: usedHint }
    );
    document.getElementById('lab-stats').textContent = `${acc}% acc · ${wpm} wpm`;
    playSfx(!usedHint && labCombo >= 3 ? 'crit' : 'lock');
    if (!usedHint && labCombo === 5) celebrate(false);
    const fc = document.getElementById('focus-card');
    fc.classList.remove('lock-flash'); void fc.offsetWidth; fc.classList.add('lock-flash');
    showReveal(part, true);

    if (revealedMost) {
      saveState(state); syncHUD();
      toast(`${part.name} (practiced with hints — 0 XP)`);
    } else if (usedHint) {
      addXP(4, `${part.name} (hinted)`);
    } else {
      addXP(14 + labCombo * 3, `${part.name}`);
    }
    labHint = 0; labIdx = (labIdx + 1) % labPool.length;
    setTimeout(syncLab, 420);
  } else {
    document.getElementById('lab-stats').textContent = `${acc}% acc`;
  }
});

document.getElementById('lab-hint').addEventListener('click', () => {
  const part = curPart();
  labHint = Math.min(expectedAns(part).length, labHint + 2); labCombo = 1;
  showReveal(part, true);
  renderSlots('lab-slots', expectedAns(part), document.getElementById('lab-input').value, labHint);
  document.getElementById('lab-input').focus();
});
document.getElementById('lab-skip').addEventListener('click', () => {
  const p = curPart(); labCombo = 1;
  recordAnswer(
    state,
    `anat:${p.key}`,
    false,
    { id:`anat:${p.key}`, cat:'Rachana Sharir', q:`Identify ${p.name} (${p.sanskrit})`, sub:'Skipped', a:`${p.name} · ${p.sanskrit}`, detail:p.clue, hook:p.trap }
  );
  saveState(state); syncHUD(); showReveal(p, true);
  labHint = 0; labIdx = (labIdx + 1) % labPool.length; setTimeout(syncLab, 300);
});
document.getElementById('lab-prev').addEventListener('click', () => { labIdx = (labIdx - 1 + labPool.length) % labPool.length; syncLab(); });
document.getElementById('lab-next').addEventListener('click', () => { labIdx = (labIdx + 1) % labPool.length; syncLab(); });
document.getElementById('btn-hear-part').addEventListener('click', () => { const p = curPart(); speak(`${p.name}. In Ayurveda, ${p.sanskrit}.`); });

document.querySelectorAll('#lab-mode-seg button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('#lab-mode-seg button').forEach(x => x.classList.remove('active'));
  b.classList.add('active'); labMode = b.dataset.lmode; labHint = 0; syncLab();
}));
document.getElementById('lab-filter').addEventListener('change', (e) => {
  const s = e.target.value;
  labPool = shuffle(s === 'all' ? ANATOMY_CURRICULUM : s === 'vessels' ? ANATOMY_CURRICULUM.filter(x => x.system === 'vessels' || x.system === 'nerves') : ANATOMY_CURRICULUM.filter(x => x.system === s));
  labIdx = 0; labHint = 0; syncLab();
});
document.getElementById('lab-lang').addEventListener('change', (e) => { labLang = e.target.value; labHint = 0; syncLab(); });

// Dock presets & frosted Layers popover
document.querySelectorAll('.stage-dock [data-preset]').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.stage-dock [data-preset]').forEach(x => x.classList.remove('active'));
  btn.classList.add('active');
  engine3d?.setPreset(btn.dataset.preset);
}));
const layersPop = document.getElementById('layers-popover');
document.getElementById('btn-layers-pop').addEventListener('click', (e) => { e.stopPropagation(); layersPop.classList.toggle('hidden'); });
document.addEventListener('click', (e) => { if (!layersPop.contains(e.target) && e.target.id !== 'btn-layers-pop') layersPop.classList.add('hidden'); });
layerBox.querySelectorAll('[data-layer]').forEach(sw => sw.addEventListener('click', () => {
  const on = sw.classList.toggle('on');
  sw.setAttribute('aria-checked', String(on));
  engine3d?.setSystemVisible(sw.dataset.layer, on);
}));
document.getElementById('sw-marma').addEventListener('click', (e) => { const on = e.currentTarget.classList.toggle('on'); e.currentTarget.setAttribute('aria-checked', String(on)); engine3d?.setShowMarma(on); });
document.getElementById('sw-xray').addEventListener('click', (e) => { const on = e.currentTarget.classList.toggle('on'); e.currentTarget.setAttribute('aria-checked', String(on)); engine3d?.setXrayDim(on); });
document.getElementById('sw-orbit').addEventListener('click', (e) => { const on = e.currentTarget.classList.toggle('on'); e.currentTarget.setAttribute('aria-checked', String(on)); engine3d?.setAutoOrbit(on); });

/* =========================================================
   2. HERBS (WALLET SWIPE · LATIN · LIBRARY)
========================================================= */
let tpIdx = 0, herbDeck = shuffle(DRAVYAS), hIdx = 0, hlIdx = 0, hlHint = 0;
document.querySelectorAll('#herb-mode-seg button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('#herb-mode-seg button').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  const m = b.dataset.hmode;
  document.getElementById('herb-match-view').classList.toggle('hidden', m !== 'match');
  document.getElementById('herb-latin-view').classList.toggle('hidden', m !== 'latin');
  document.getElementById('herb-lib-view').classList.toggle('hidden', m !== 'library');
  if (m === 'latin') loadLatin();
  if (m === 'library') renderLibrary();
}));

function loadPatient() {
  const p = TINDER_PATIENTS[tpIdx % TINDER_PATIENTS.length];
  document.getElementById('tp-mood').textContent = p.mood;
  document.getElementById('tp-name').textContent = p.name;
  document.getElementById('tp-prob').textContent = p.problem;
  document.getElementById('tp-score').textContent = state.swipesOk;
  loadWalletCard();
}
function loadWalletCard() {
  const h = herbDeck[hIdx % herbDeck.length];
  const card = document.getElementById('wallet-card');
  card.style.transform = ''; card.style.opacity = '1';
  document.getElementById('st-yes').style.opacity = '0';
  document.getElementById('st-no').style.opacity = '0';
  document.getElementById('hc-name').textContent = h.name;
  document.getElementById('hc-latin').textContent = h.latin;
  document.getElementById('hc-virya').textContent = h.virya;
  document.getElementById('hc-virya').style.color = h.virya.includes('Ushna') ? 'var(--gold)' : 'var(--sky)';
  document.getElementById('hc-bio').textContent = h.bio;
  document.getElementById('hc-rasa').textContent = h.rasa;
  document.getElementById('hc-vipaka').textContent = h.vipaka;
  document.getElementById('hc-family').textContent = h.family;
  document.getElementById('hc-part').textContent = h.part;
}
function swipe(yes) {
  const p = TINDER_PATIENTS[tpIdx % TINDER_PATIENTS.length], h = herbDeck[hIdx % herbDeck.length];
  const match = p.want(h), ok = yes === match;
  const card = document.getElementById('wallet-card');
  card.style.transform = `translateX(${yes ? 240 : -240}px) rotate(${yes ? 12 : -12}deg)`;
  card.style.opacity = '0';
  const herbMeta = { id:`herb:${h.id}`, cat:'Dravyaguna', q:`${h.name} (${h.latin}) — Virya & Vipaka?`, sub:'Dravyaguna', a:`${h.virya} · ${h.vipaka}`, detail:h.karma, hook:h.bio };
  if (ok) {
    state.swipesOk++;
    recordAnswer(state, herbMeta.id, true, herbMeta);
    playSfx('swipeRight');
    document.getElementById('hc-msg').textContent = match ? `Matched · ${h.name}` : `Smart pass · ${h.name}`;
    addXP(12);
  } else {
    recordAnswer(state, herbMeta.id, false, herbMeta);
    playSfx('swipeLeft');
    document.getElementById('hc-msg').textContent = `Queued for review · ${h.name} (${h.virya})`;
    saveState(state); syncHUD();
  }
  document.getElementById('tp-score').textContent = state.swipesOk;
  hIdx++;
  if (hIdx % 5 === 0) { tpIdx++; setTimeout(loadPatient, 280); } else setTimeout(loadWalletCard, 260);
}
const wc = document.getElementById('wallet-card');
let wStart = 0, wDrag = false;
wc.addEventListener('pointerdown', (e) => { wDrag = true; wStart = e.clientX; wc.classList.add('dragging'); wc.setPointerCapture(e.pointerId); });
wc.addEventListener('pointermove', (e) => {
  if (!wDrag) return;
  const dx = e.clientX - wStart;
  wc.style.transform = `translateX(${dx}px) rotate(${dx * 0.045}deg)`;
  document.getElementById('st-yes').style.opacity = Math.min(1, Math.max(0, dx / 90));
  document.getElementById('st-no').style.opacity = Math.min(1, Math.max(0, -dx / 90));
});
wc.addEventListener('pointerup', (e) => {
  if (!wDrag) return; wDrag = false; wc.classList.remove('dragging');
  const dx = e.clientX - wStart;
  if (dx > 85) swipe(true); else if (dx < -85) swipe(false); else { wc.style.transform = ''; document.getElementById('st-yes').style.opacity = '0'; document.getElementById('st-no').style.opacity = '0'; }
});
document.getElementById('sw-no').addEventListener('click', () => swipe(false));
document.getElementById('sw-yes').addEventListener('click', () => swipe(true));

function loadLatin() {
  const h = DRAVYAS[hlIdx % DRAVYAS.length]; hlHint = 0;
  document.getElementById('hl-prog').textContent = `${(hlIdx % DRAVYAS.length) + 1} / ${DRAVYAS.length}`;
  document.getElementById('hl-name').textContent = h.name;
  document.getElementById('hl-sub').textContent = `${h.family} · ${h.virya} · ${h.vipaka}`;
  document.getElementById('hl-in').value = '';
  renderSlots('hl-slots', h.latin, '', 0);
}
document.getElementById('hl-in').addEventListener('input', (e) => {
  const h = DRAVYAS[hlIdx % DRAVYAS.length];
  renderSlots('hl-slots', h.latin, e.target.value, hlHint);
  if (normText(e.target.value) === normText(h.latin)) { playSfx('lock'); addXP(15, h.latin); hlIdx++; setTimeout(loadLatin, 260); }
  else playSfx('key');
});
document.getElementById('hl-hint').addEventListener('click', () => { hlHint += 2; renderSlots('hl-slots', DRAVYAS[hlIdx % DRAVYAS.length].latin, document.getElementById('hl-in').value, hlHint); });
document.getElementById('hl-skip').addEventListener('click', () => { hlIdx++; loadLatin(); });

function renderLibrary() {
  const q = normText(document.getElementById('lib-search').value), v = document.getElementById('lib-virya').value;
  document.getElementById('lib-grid').innerHTML = DRAVYAS.filter(h => (v === 'all' || h.virya.includes(v)) && (!q || normText(`${h.name} ${h.latin} ${h.family} ${h.karma}`).includes(q))).map(h => `
    <div class="panel-card" style="padding:18px;">
      <div style="display:flex; justify-content:space-between; gap:8px;">
        <strong style="font-size:16px;">${esc(h.name)}</strong>
        <span class="mono" style="font-size:11px; color:var(--ink-3);">${esc(h.virya)}</span>
      </div>
      <div style="font-size:12px; font-style:italic; color:var(--ink-3); margin-bottom:10px;">${esc(h.latin)}</div>
      <div style="font-size:12.5px; color:var(--ink-2); line-height:1.5;">${esc(h.rasa)} · ${esc(h.vipaka)} · ${esc(h.family)}</div>
    </div>
  `).join('');
}
document.getElementById('lib-search').addEventListener('input', renderLibrary);
document.getElementById('lib-virya').addEventListener('change', renderLibrary);

/* =========================================================
   3. VERSES (APPLE MUSIC LIVE LYRICS)
========================================================= */
let vIdx = 0, vMode = 'listen', vPlaying = false, vSolved = {}, vAct = 0, vBuilt = [];
const vSel = document.getElementById('v-select');
SHLOKAS.forEach((s, i) => { const o = document.createElement('option'); o.value = i; o.textContent = `${s.ref}`; vSel.appendChild(o); });
vSel.addEventListener('change', (e) => { vIdx = +e.target.value; stopBeatUI(); loadVerse(); });
document.querySelectorAll('#v-mode-seg button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('#v-mode-seg button').forEach(x => x.classList.remove('active'));
  b.classList.add('active'); vMode = b.dataset.vmode; stopBeatUI(); loadVerse();
}));
function stopBeatUI() {
  stopBeat(); vPlaying = false;
  document.getElementById('v-eq').classList.remove('eq-on');
  document.getElementById('v-play-lbl').textContent = 'Play Rhythm';
}
function loadVerse() {
  const s = SHLOKAS[vIdx];
  document.getElementById('v-ref').textContent = s.ref;
  document.getElementById('v-deva').textContent = s.deva;
  document.getElementById('v-meaning').textContent = s.meaning;
  document.getElementById('v-hook').textContent = s.hook;
  document.getElementById('v-listen-view').classList.toggle('hidden', vMode !== 'listen');
  document.getElementById('v-cloze-view').classList.toggle('hidden', vMode !== 'cloze');
  document.getElementById('v-arrange-view').classList.toggle('hidden', vMode !== 'arrange');
  renderLyrics(-1);
  if (vMode === 'cloze') { vSolved = {}; vAct = 0; renderCloze(); }
  if (vMode === 'arrange') { vBuilt = []; renderArrange(); }
}
function renderLyrics(act) {
  document.getElementById('v-lines').innerHTML = SHLOKAS[vIdx].padas.map((p, i) =>
    `<div class="lyric-line ${act < 0 ? 'idle' : i === act ? 'active' : ''}">${esc(p)}</div>`).join('');
}
document.getElementById('v-play').addEventListener('click', () => {
  if (vPlaying) { stopBeatUI(); return; }
  const s = SHLOKAS[vIdx]; vPlaying = true;
  document.getElementById('v-eq').classList.add('eq-on');
  document.getElementById('v-play-lbl').textContent = 'Stop';
  startBeat(+document.getElementById('v-bpm').value, (bar) => {
    renderLyrics(bar % s.padas.length);
    if (bar === s.padas.length) { state.shlokasDone++; addXP(20, 'Verse completed'); }
  });
});
document.getElementById('v-speak').addEventListener('click', () => speak(`${SHLOKAS[vIdx].padas.join(', ')}. Meaning: ${SHLOKAS[vIdx].meaning}`));

function renderCloze() {
  const s = SHLOKAS[vIdx], used = {};
  document.getElementById('v-cloze-box').innerHTML = s.padas.join(' | ').split(' ').map(tok => {
    if (tok === '|') return `<span style="opacity:0.35;margin:0 6px;">·</span>`;
    const bi = s.blanks.findIndex((b, idx) => !used[idx] && normText(tok).includes(normText(b).slice(0, Math.min(5, normText(b).length))));
    if (bi !== -1) {
      used[bi] = true;
      if (vSolved[bi]) return `<span style="color:var(--accent);font-weight:700;">${esc(tok)}</span>`;
      return `<button class="btn ${bi === vAct ? 'btn-primary' : ''}" style="padding:3px 10px; font-size:12px; border-radius:8px;" data-bi="${bi}">___</button>`;
    }
    return `<span>${esc(tok)}</span>`;
  }).join(' ');
  document.querySelectorAll('[data-bi]').forEach(b => b.addEventListener('click', () => { vAct = +b.dataset.bi; renderCloze(); document.getElementById('v-cloze-in').focus(); }));
}
function checkCloze() {
  const s = SHLOKAS[vIdx], val = normText(document.getElementById('v-cloze-in').value), tgt = normText(s.blanks[vAct] || '');
  if (!tgt) return;
  if (val === tgt || (tgt.length >= 5 && val.startsWith(tgt.slice(0, tgt.length - 1)) && Math.abs(val.length - tgt.length) <= 1)) {
    vSolved[vAct] = true; document.getElementById('v-cloze-in').value = ''; playSfx('lock');
    recordAnswer(state, `shloka:${s.id}`, true, { id:`shloka:${s.id}`, cat:'Samhita', q:`Complete ${s.ref}: ${s.padas[0]}…`, sub:s.tag, a:s.padas.join(' | '), detail:s.meaning, hook:s.hook });
    const nxt = s.blanks.findIndex((_, i) => !vSolved[i]);
    if (nxt === -1) { state.shlokasDone++; celebrate(true); addXP(30, `${s.ref} mastered`); document.getElementById('v-cloze-msg').textContent = 'Verse locked.'; }
    else { vAct = nxt; document.getElementById('v-cloze-msg').textContent = 'Locked.'; }
    renderCloze();
  } else { playSfx('typo'); document.getElementById('v-cloze-msg').textContent = `Starts with "${s.blanks[vAct].slice(0, 3)}…"`; }
}
document.getElementById('v-cloze-go').addEventListener('click', checkCloze);
document.getElementById('v-cloze-in').addEventListener('keydown', (e) => { if (e.key === 'Enter') checkCloze(); });
document.getElementById('v-cloze-hint').addEventListener('click', () => { document.getElementById('v-cloze-msg').textContent = SHLOKAS[vIdx].blanks[vAct]; });

function renderArrange() {
  const s = SHLOKAS[vIdx];
  document.getElementById('v-built').innerHTML = vBuilt.map((p, i) => `<button class="btn btn-primary" style="padding:7px 14px;font-size:13px;" data-rm="${i}">${esc(p)}</button>`).join('') || `<span style="font-size:13px;color:var(--ink-3);">Select phrases in order</span>`;
  document.getElementById('v-bank').innerHTML = shuffle(s.padas.filter(p => !vBuilt.includes(p))).map(p => `<button class="btn" style="padding:7px 14px;font-size:13px;" data-ad="${esc(p)}">${esc(p)}</button>`).join('');
  document.querySelectorAll('[data-ad]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.ad === s.padas[vBuilt.length]) {
      vBuilt.push(b.dataset.ad); playSfx('key');
      if (vBuilt.length === s.padas.length) { state.shlokasDone++; celebrate(true); addXP(25, 'Meter restored'); }
      renderArrange();
    } else playSfx('typo');
  }));
  document.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', () => { vBuilt.splice(+b.dataset.rm, 1); renderArrange(); }));
}
document.getElementById('v-reset').addEventListener('click', () => { vBuilt = []; renderArrange(); });

/* =========================================================
   4. BLITZ + CLINICAL CASES
========================================================= */
document.querySelectorAll('#bz-mode-seg button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('#bz-mode-seg button').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  const m = b.dataset.bmode;
  document.getElementById('bz-rapid-view').classList.toggle('hidden', m !== 'rapid');
  document.getElementById('bz-cases-view').classList.toggle('hidden', m !== 'cases');
  if (m === 'cases') drawDoshaTri();
}));

let bzTimer = null, bzSec = 60, bzLives = 3, bzScore = 0, bzStreak = 0, bzLL = 2, bzDeck = [], bzIdx = 0;
document.getElementById('bz-best').textContent = state.bestBlitz;
document.getElementById('bz-start').addEventListener('click', startBlitz);
function startBlitz() {
  clearInterval(bzTimer);
  bzSec = 60; bzLives = 3; bzScore = 0; bzStreak = 0; bzLL = 2; bzDeck = shuffle(BLITZ_QS); bzIdx = 0;
  document.getElementById('bz-lobby').classList.add('hidden');
  document.getElementById('bz-play').classList.remove('hidden');
  renderBZ();
  bzTimer = setInterval(() => {
    bzSec--; document.getElementById('bz-time').textContent = `${bzSec}s`;
    document.getElementById('bz-rail').style.width = `${(bzSec / 60) * 100}%`;
    if (bzSec <= 0) endBZ('Session complete');
  }, 1000);
}
function renderBZ() {
  if (bzIdx >= bzDeck.length) { bzDeck = shuffle(BLITZ_QS); bzIdx = 0; }
  const q = bzDeck[bzIdx];
  document.getElementById('bz-lives').textContent = '●'.repeat(bzLives) + '○'.repeat(Math.max(0, 3 - bzLives));
  document.getElementById('bz-score').textContent = `${bzScore} pts`;
  document.getElementById('bz-ll').textContent = bzLL;
  document.getElementById('bz-q').textContent = q.q;
  document.getElementById('bz-why').textContent = '';
  document.getElementById('bz-opts').innerHTML = q.opts.map((o, i) => `<button class="opt-tile" data-oi="${i}">${esc(o)}</button>`).join('');
  document.querySelectorAll('#bz-opts .opt-tile').forEach(btn => btn.addEventListener('click', () => {
    const pick = +btn.dataset.oi;
    document.querySelectorAll('#bz-opts .opt-tile').forEach(x => x.disabled = true);
    const qMeta = { id:`bz:${q.q.slice(0,22)}`, cat:'Clinical', q:q.q, sub:'Exam Trap', a:q.opts[q.ans], detail:q.why, hook:'Classic NCISM trap' };
    if (pick === q.ans) {
      btn.classList.add('ok'); bzStreak++; const m = Math.min(4, 1 + Math.floor(bzStreak / 2));
      bzScore += 10 * m; playSfx(bzStreak >= 3 ? 'crit' : 'lock');
      recordAnswer(state, qMeta.id, true, qMeta);
      document.getElementById('bz-why').textContent = `+${10 * m} · ${q.why}`;
    } else {
      btn.classList.add('bad'); bzStreak = 0; bzLives--;
      document.querySelector(`#bz-opts [data-oi="${q.ans}"]`).classList.add('ok'); playSfx('typo');
      document.getElementById('bz-why').textContent = q.why;
      recordAnswer(state, qMeta.id, false, qMeta);
    }
    saveState(state); syncHUD();
    document.getElementById('bz-score').textContent = `${bzScore} pts`;
    document.getElementById('bz-lives').textContent = '●'.repeat(Math.max(0, bzLives)) + '○'.repeat(Math.max(0, 3 - bzLives));
    setTimeout(() => { if (bzLives <= 0) endBZ('Out of lives'); else { bzIdx++; renderBZ(); } }, 1050);
  }));
}
document.getElementById('bz-5050').addEventListener('click', () => {
  if (bzLL <= 0) return;
  shuffle([0,1,2,3].filter(i => i !== bzDeck[bzIdx].ans)).slice(0, 2).forEach(w => document.querySelector(`#bz-opts [data-oi="${w}"]`)?.classList.add('dim'));
  bzLL--; document.getElementById('bz-ll').textContent = bzLL;
});
function endBZ(msg) {
  clearInterval(bzTimer);
  if (bzScore > state.bestBlitz) { state.bestBlitz = bzScore; celebrate(true); }
  addXP(Math.max(10, Math.round(bzScore / 3)), `${bzScore} pts`);
  document.getElementById('bz-play').classList.add('hidden');
  document.getElementById('bz-lobby').classList.remove('hidden');
  document.getElementById('bz-lobby').innerHTML = `<h3 style="font-size:28px;margin:0 0 8px;letter-spacing:-0.03em;">${esc(msg)} · ${bzScore} pts</h3><p style="color:var(--ink-2);margin:0 0 22px;">Personal best: ${state.bestBlitz} pts</p><button class="btn btn-primary" id="bz-again" style="border-radius:999px;padding:11px 26px;">Play Again</button>`;
  document.getElementById('bz-again').addEventListener('click', startBlitz);
}

let clIdx = 0, clStage = 0, clHP = 100, clHadMiss = false;
function drawDoshaTri() {
  const cv = document.getElementById('dosha-tri'); if (!cv) return;
  const ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  ctx.clearRect(0, 0, W, H);
  const d = CLINICAL_CASES[clIdx].doshas;
  document.getElementById('dv').textContent = d.v; document.getElementById('dp').textContent = d.p; document.getElementById('dk').textContent = d.k;
  const cx = W / 2, cy = 104, R = 68;
  const pts = [{ a:-Math.PI/2, v:d.v, l:'VATA' }, { a:Math.PI/6, v:d.p, l:'PITTA' }, { a:5*Math.PI/6, v:d.k, l:'KAPHA' }];
  [0.35, 0.7, 1].forEach(r => {
    ctx.beginPath(); pts.forEach((p, i) => { const x = cx+Math.cos(p.a)*R*r, y = cy+Math.sin(p.a)*R*r; i?ctx.lineTo(x,y):ctx.moveTo(x,y); });
    ctx.closePath(); ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.12)'; ctx.stroke();
  });
  ctx.beginPath(); pts.forEach((p, i) => { const r = Math.max(0.18, p.v/72); const x = cx+Math.cos(p.a)*R*r, y = cy+Math.sin(p.a)*R*r; i?ctx.lineTo(x,y):ctx.moveTo(x,y); });
  ctx.closePath(); ctx.fillStyle = 'rgba(43,182,141,0.22)'; ctx.fill(); ctx.strokeStyle = '#2bb68d'; ctx.lineWidth = 2; ctx.stroke();
  ctx.font = '600 11px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = isLight ? '#5c5c61' : '#a1a1a6';
  pts.forEach(p => ctx.fillText(p.l, cx+Math.cos(p.a)*(R+18), cy+Math.sin(p.a)*(R+16)+4));
}
function loadCase() {
  const c = CLINICAL_CASES[clIdx]; clStage = 0; clHP = 100; clHadMiss = false;
  document.getElementById('cl-diff').textContent = `Case ${clIdx + 1}/${CLINICAL_CASES.length} · ${c.diff}`;
  document.getElementById('cl-title').textContent = 'Mystery Presentation';
  document.getElementById('cl-sym').textContent = c.symptoms;
  document.getElementById('cl-hp').style.width = '100%';
  document.getElementById('cl-notes').innerHTML = '';
  document.getElementById('cl-win').classList.add('hidden');
  document.getElementById('cl-opts').classList.remove('hidden');
  drawDoshaTri(); renderCaseStep();
}
function renderCaseStep() {
  const c = CLINICAL_CASES[clIdx], st = c.steps[clStage];
  const stepMeta = { id:`case:${c.id}:${clStage}`, cat:'Clinical', q:`${c.name} — ${st.q}`, sub:'Clinical Case', a:st.opts[st.ans], detail:st.explain, hook:c.summary };
  document.getElementById('cl-step-lbl').textContent = `Step ${clStage + 1} of 3`;
  document.getElementById('cl-q').textContent = st.q;
  document.getElementById('cl-opts').innerHTML = st.opts.map((o, i) => `<button class="opt-tile" data-ci="${i}">${esc(o)}</button>`).join('');
  document.querySelectorAll('#cl-opts .opt-tile').forEach(b => b.addEventListener('click', () => {
    if (+b.dataset.ci === st.ans) {
      clHP = Math.max(0, clHP - st.dmg); document.getElementById('cl-hp').style.width = `${clHP}%`;
      playSfx('lock');
      recordAnswer(state, stepMeta.id, true, stepMeta, { hinted: clHadMiss });
      document.getElementById('cl-notes').innerHTML += `<div>— ${esc(st.explain)}</div>`;
      clStage++;
      if (clStage >= 3) {
        if (!clHadMiss) {
          state.casesWon++; celebrate(true); addXP(40, `${c.name} (clean solve)`);
        } else {
          saveState(state); syncHUD(); toast(`${c.name} cleared with retry`);
        }
        document.getElementById('cl-title').textContent = c.name;
        document.getElementById('cl-opts').classList.add('hidden');
        document.getElementById('cl-q').textContent = '';
        document.getElementById('cl-sum').textContent = c.summary;
        document.getElementById('cl-win').classList.remove('hidden');
      } else renderCaseStep();
    } else {
      clHadMiss = true;
      playSfx('typo');
      recordAnswer(state, stepMeta.id, false, stepMeta);
      saveState(state); syncHUD();
      b.disabled = true;
      b.classList.add('bad', 'shake'); setTimeout(() => b.classList.remove('shake'), 300);
    }
  }));
}
document.getElementById('cl-next').addEventListener('click', () => { clIdx = (clIdx + 1) % CLINICAL_CASES.length; loadCase(); });
document.getElementById('cl-win-next').addEventListener('click', () => { clIdx = (clIdx + 1) % CLINICAL_CASES.length; loadCase(); });

/* =========================================================
   5. REVIEW (FSRS · GUIDE · PROGRESS)
========================================================= */
function switchRevSub(m) {
  document.querySelectorAll('#rev-mode-seg button').forEach(x => x.classList.toggle('active', x.dataset.rmode === m));
  document.getElementById('rev-deck-view').classList.toggle('hidden', m !== 'deck');
  document.getElementById('rev-guide-view').classList.toggle('hidden', m !== 'guide');
  document.getElementById('rev-prog-view').classList.toggle('hidden', m !== 'progress');
  if (m === 'progress') renderProgress();
}
document.querySelectorAll('#rev-mode-seg button').forEach(b => b.addEventListener('click', () => switchRevSub(b.dataset.rmode)));

let fsQ = [], fsFlip = false;
function renderFSRS() {
  const mode = document.getElementById('fs-filter').value;
  const all = Object.values(state.cards);
  fsQ = (mode === 'due' ? all.filter(c => new Date(c.fsrs.due) <= new Date()) : all).sort((a, b) => new Date(a.fsrs.due) - new Date(b.fsrs.due));
  document.getElementById('fs-count').textContent = `${fsQ.length} card${fsQ.length === 1 ? '' : 's'}`;
  document.getElementById('fs-empty').classList.toggle('hidden', fsQ.length > 0);
  document.getElementById('fs-area').classList.toggle('hidden', fsQ.length === 0);
  if (!fsQ.length) return;
  const c = fsQ[0]; fsFlip = false;
  document.getElementById('fc-card').classList.remove('flipped');
  document.getElementById('fs-rates').classList.add('hidden');
  document.getElementById('fc-cat').textContent = c.cat;
  document.getElementById('fc-reps').textContent = `${c.fsrs.reps || 0} reps`;
  document.getElementById('fc-q').textContent = c.q;
  document.getElementById('fc-sub').textContent = c.sub;
  document.getElementById('fc-a').textContent = c.a;
  document.getElementById('fc-detail').textContent = c.detail;
  document.getElementById('fc-hook').textContent = c.hook;
  document.getElementById('fc-stab').textContent = `${(c.fsrs.stability || 0).toFixed(1)}d stability`;
  const iv = previewIntervals(c);
  [1,2,3,4].forEach(k => document.getElementById(`rl-${k}`).textContent = iv[k]);
}
document.getElementById('fc-card').addEventListener('click', () => {
  fsFlip = !fsFlip;
  document.getElementById('fc-card').classList.toggle('flipped', fsFlip);
  document.getElementById('fs-rates').classList.toggle('hidden', !fsFlip);
});
document.getElementById('fs-filter').addEventListener('change', renderFSRS);
document.querySelectorAll('#fs-rates [data-r]').forEach(b => b.addEventListener('click', () => {
  if (!fsQ.length) return;
  const r = +b.dataset.r, res = reviewCard(state, fsQ[0].id, r);
  if (r >= 3) { playSfx('lock'); addXP(10, `Scheduled +${res.days}d`); }
  else { saveState(state); syncHUD(); toast('Re-queued'); }
  renderFSRS();
}));

document.getElementById('guide-rules').innerHTML = EMERGENCY_48HR.map(r => `
  <div class="panel-card" style="padding:20px;">
    <strong style="font-size:14.5px; display:block; margin-bottom:6px;">${esc(r.title)}</strong>
    <p style="margin:0; font-size:13px; color:var(--ink-2); line-height:1.55;">${esc(r.tip)}</p>
  </div>
`).join('');
const bpSel = document.getElementById('bp-sel');
BLUEPRINTS.forEach((b, i) => { const o = document.createElement('option'); o.value = i; o.textContent = b.label; bpSel.appendChild(o); });
function renderBP() {
  const b = BLUEPRINTS[+bpSel.value || 0];
  document.getElementById('bp-grid').innerHTML = b.blocks.map(x => `
    <div style="padding:14px; border-radius:14px; background:var(--bg-subtle); border:1px solid var(--hairline);">
      <div class="mono" style="font-size:11px; color:var(--gold); font-weight:700;">${x.m}</div>
      <strong style="font-size:13px; display:block; margin:4px 0;">${esc(x.t)}</strong>
      <div style="font-size:12px; color:var(--ink-2); line-height:1.45;">${esc(x.b)}</div>
    </div>
  `).join('');
  document.getElementById('bp-diag').textContent = `Diagram: ${b.diag}`;
}
bpSel.addEventListener('change', renderBP);
document.getElementById('bp-copy').addEventListener('click', () => {
  const b = BLUEPRINTS[+bpSel.value || 0];
  navigator.clipboard?.writeText(`${b.label}\n` + b.blocks.map(x => `[${x.m}] ${x.t}: ${x.b}`).join('\n') + `\nDiagram: ${b.diag}`).then(() => toast('Copied blueprint'));
});

function renderProgress() {
  const ready = calcReadiness(state);
  document.getElementById('pg-stats').innerHTML = [
    ['Streak', `${state.streak}d`], ['Readiness', `${ready}%`], ['Cards Seen', `${Object.values(state.cards).filter(c => (c.attempts || 0) > 0).length}`]
  ].map(([l, v]) => `<div class="stat-tile"><div class="stat-lbl">${l}</div><div class="stat-val" style="font-size:24px;">${esc(v)}</div></div>`).join('');
  document.getElementById('pg-bars').innerHTML = Object.entries(state.mastery).map(([k, v]) => {
    const t = v.ok + v.miss, pct = t ? Math.round((v.ok / t) * 100) : 0;
    return `<div><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px;"><span>${esc(k)}</span><span class="mono" style="color:var(--ink-3);">${t ? `${pct}% (${v.ok}/${t})` : '—'}</span></div><div class="progress-rail"><div class="progress-fill" style="width:${pct}%"></div></div></div>`;
  }).join('');
  const badgeEl = document.getElementById('pg-badges');
  if (badgeEl) {
    badgeEl.innerHTML = `<div style="grid-column:1/-1; font-size:13px; color:var(--ink-2); line-height:1.5;">One measure per subject keeps focus on exam readiness instead of badge grinding. Screenshot your daily streak for class check-ins.</div>`;
  }
}
document.getElementById('pg-export').addEventListener('click', () => {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type:'application/json' })); a.download = 'vaidyaquest-backup.json'; a.click();
});
document.getElementById('pg-import').addEventListener('change', (e) => {
  const f = e.target.files?.[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const parsed = JSON.parse(r.result);
      const checked = validateBackupState(parsed);
      if (!checked.ok) { toast(`Import rejected: ${checked.error}`); return; }
      state = checked.state;
      saveState(state); syncHUD(); renderProgress(); toast('Backup restored');
    } catch { toast('Invalid JSON file'); }
  };
  r.readAsText(f);
  e.target.value = '';
});
document.getElementById('pg-reset').addEventListener('click', () => {
  if (!confirm('Reset all local progress?')) return;
  localStorage.clear(); state = loadState(); saveState(state); syncHUD(); renderProgress(); toast('Reset');
});

/* =========================================================
   6. SPOTLIGHT COMMAND PALETTE (⌘K)
========================================================= */
const spotItems = [
  ...ANATOMY_CURRICULUM.map(p => ({ label: `${p.name} · ${p.sanskrit}`, cat: 'Atlas', act: () => { switchTab('atlas'); labMode = 'explore'; document.querySelectorAll('#lab-mode-seg button').forEach(b => b.classList.toggle('active', b.dataset.lmode === 'explore')); let i = labPool.findIndex(x => x.key === p.key); if (i < 0) { labPool.unshift(p); i = 0; } labIdx = i; syncLab(); } })),
  ...DRAVYAS.map(h => ({ label: `${h.name} (${h.latin})`, cat: 'Herb', act: () => { switchTab('herbs'); document.querySelector('[data-hmode="library"]').click(); document.getElementById('lib-search').value = h.name; renderLibrary(); } })),
  ...SHLOKAS.map((s, idx) => ({ label: s.ref, cat: 'Verse', act: () => { switchTab('verses'); vIdx = idx; vSel.value = idx; loadVerse(); } })),
  ...BLUEPRINTS.map((b, idx) => ({ label: b.label, cat: 'Blueprint', act: () => { switchTab('review'); switchRevSub('guide'); bpSel.value = idx; renderBP(); } }))
];
function openSpotlight() {
  document.getElementById('spot-back').classList.remove('hidden');
  const inp = document.getElementById('spot-in'); inp.value = ''; renderSpot(''); inp.focus();
}
function closeSpotlight() { document.getElementById('spot-back').classList.add('hidden'); }
function renderSpot(q) {
  const n = normText(q);
  const hits = spotItems.filter(it => !n || normText(`${it.label} ${it.cat}`).includes(n)).slice(0, 12);
  document.getElementById('spot-list').innerHTML = hits.map((it, idx) => `<button class="spot-item" data-si="${idx}"><span>${esc(it.label)}</span><span class="spot-cat">${it.cat}</span></button>`).join('') || `<div style="padding:18px;text-align:center;color:var(--ink-3);font-size:13px;">No matches</div>`;
  document.querySelectorAll('[data-si]').forEach((el, i) => el.addEventListener('click', () => { closeSpotlight(); hits[i].act(); }));
}
document.getElementById('btn-spotlight').addEventListener('click', openSpotlight);
document.getElementById('spot-back').addEventListener('click', (e) => { if (e.target.id === 'spot-back') closeSpotlight(); });
document.getElementById('spot-in').addEventListener('input', (e) => renderSpot(e.target.value));

document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSpotlight(); return; }
  if (e.key === 'Escape') { closeSpotlight(); layersPop.classList.add('hidden'); document.getElementById('info-modal').classList.add('hidden'); document.getElementById('share-modal').classList.add('hidden'); document.getElementById('report-modal').classList.add('hidden'); return; }
  if (['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) return;
  if (curTab === 'herbs' && !document.getElementById('herb-match-view').classList.contains('hidden')) {
    if (e.key === 'ArrowRight') swipe(true);
    if (e.key === 'ArrowLeft') swipe(false);
  }
  if (curTab === 'review' && !document.getElementById('rev-deck-view').classList.contains('hidden') && e.code === 'Space') {
    e.preventDefault(); document.getElementById('fc-card').click();
  }
});

/* =========================================================
   7. DAILY CHAIN — CROSS-DOMAIN DOMINO RECALL + SHARE CARD
========================================================= */
let chMode = 'daily';
let chIdx = getDailyChainIndex();
let chStep = 0;
let chStatuses = ['pending','pending','pending','pending','pending']; // clean | hint | skip | pending
let chUsedHint = false;
let chStartTs = 0;
let chElapsed = 0;
let chTick = null;
let chRecog = null;

const chSel = document.getElementById('ch-select');
CHAINS.forEach((c, i) => {
  const o = document.createElement('option');
  o.value = i; o.textContent = `${c.title} (${c.prof})`;
  chSel.appendChild(o);
});
chSel.addEventListener('change', (e) => { chIdx = +e.target.value; resetChain(); });

document.querySelectorAll('#ch-mode-seg button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('#ch-mode-seg button').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  chMode = b.dataset.cmode;
  chSel.classList.toggle('hidden', chMode !== 'practice');
  if (chMode === 'daily') chIdx = getDailyChainIndex();
  else chSel.value = chIdx;
  resetChain();
}));

function startChainClock() {
  if (chTick || chStep >= 5) return;
  chStartTs = Date.now() - chElapsed * 1000;
  chTick = setInterval(() => {
    chElapsed = Math.floor((Date.now() - chStartTs) / 1000);
    document.getElementById('ch-timer').textContent = `${chElapsed}s`;
  }, 250);
}
function stopChainClock() {
  if (chTick) { clearInterval(chTick); chTick = null; }
}

function resetChain() {
  stopChainClock();
  chStep = 0; chUsedHint = false; chElapsed = 0;
  chStatuses = ['pending','pending','pending','pending','pending'];
  document.getElementById('ch-timer').textContent = '0s';
  document.getElementById('ch-feedback').textContent = 'Plain English or Sanskrit accepted.';
  document.getElementById('ch-input').value = '';
  renderChain();
}

function renderChain() {
  const ch = CHAINS[chIdx];
  const dayNum = getDailyNumber();
  document.getElementById('ch-badge').textContent = chMode === 'daily' ? `DAILY #${dayNum} · ${ch.prof}` : `${ch.domain}`;
  document.getElementById('ch-title').textContent = ch.title;
  const doneCount = chStatuses.filter(s => s !== 'pending').length;
  document.getElementById('ch-score-pill').textContent = `${doneCount} / 5`;

  document.getElementById('ch-rail').innerHTML = ch.links.map((lk, i) => {
    const st = chStatuses[i];
    const cls = st !== 'pending' ? st : (i === chStep ? 'active' : '');
    const mark = st === 'clean' ? '✓' : st === 'hint' ? '~' : st === 'skip' ? '·' : String(i + 1);
    const word = st !== 'pending' ? lk.answer : (i === chStep ? 'Now' : '···');
    return `<div class="chain-node ${cls}"><div class="chain-dot">${mark}</div><div class="chain-role">${esc(lk.role)}</div><div class="chain-word">${esc(word)}</div></div>`;
  }).join('');

  const complete = chStep >= ch.links.length;
  document.getElementById('ch-active-box').classList.toggle('hidden', complete);
  document.getElementById('ch-complete-box').classList.toggle('hidden', !complete);

  if (complete) {
    stopChainClock();
    const clean = chStatuses.filter(s => s === 'clean').length;
    document.getElementById('ch-done-stat').textContent = `Chain Complete · ${clean}/5 clean · ${chElapsed}s`;
    document.getElementById('ch-exam-line').textContent = ch.examLine;
  } else {
    const lk = ch.links[chStep];
    document.getElementById('ch-role-lbl').textContent = `Link ${chStep + 1} of 5 · ${lk.role}`;
    document.getElementById('ch-clue').textContent = lk.clue;
  }
}

function advanceChain(status) {
  const ch = CHAINS[chIdx];
  const lk = ch.links[chStep];
  chStatuses[chStep] = status;
  chUsedHint = false;
  chStep++;
  document.getElementById('ch-input').value = '';

  const cardMeta = { id: `chain:${ch.id}:${chStep}`, cat: 'Clinical', q: `${ch.title} — ${lk.role}: ${lk.clue}`, sub: 'Daily Chain', a: lk.answer, detail: ch.examLine, hook: lk.hint };
  if (status === 'clean') {
    recordAnswer(state, cardMeta.id, true, cardMeta);
    playSfx('lock');
    addXP(12);
    document.getElementById('ch-feedback').textContent = `Locked: ${lk.answer}`;
  } else if (status === 'hint') {
    recordAnswer(state, cardMeta.id, true, cardMeta, { hinted: true });
    playSfx('key');
    addXP(4);
    document.getElementById('ch-feedback').textContent = `Locked with hint: ${lk.answer}`;
  } else {
    recordAnswer(state, cardMeta.id, false, cardMeta);
    playSfx('typo');
    saveState(state); syncHUD();
    document.getElementById('ch-feedback').textContent = `Revealed: ${lk.answer}`;
  }

  if (chStep >= ch.links.length) {
    stopChainClock();
    const clean = chStatuses.filter(s => s === 'clean').length;
    playSfx('fanfare');
    celebrate(clean >= 4);
    addXP(25, `${ch.title} chain complete`);
  }
  renderChain();
  if (chStep < ch.links.length) document.getElementById('ch-input').focus();
}

function checkChainInput(rawOverride = null) {
  if (chStep >= 5) return;
  startChainClock();
  const val = normText(rawOverride !== null ? rawOverride : document.getElementById('ch-input').value);
  if (!val) return;
  const lk = CHAINS[chIdx].links[chStep];
  const matched = lk.accept.some(a => normText(a) === val || (val.length >= 4 && normText(a).includes(val) && Math.abs(normText(a).length - val.length) <= 2));
  if (matched) {
    advanceChain(chUsedHint ? 'hint' : 'clean');
  } else {
    playSfx('typo');
    const inp = document.getElementById('ch-input');
    inp.classList.add('shake'); setTimeout(() => inp.classList.remove('shake'), 300);
    document.getElementById('ch-feedback').textContent = `Not quite — try Hint if stuck.`;
  }
}

document.getElementById('ch-submit').addEventListener('click', () => checkChainInput());
document.getElementById('ch-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') checkChainInput(); });
document.getElementById('ch-input').addEventListener('input', () => startChainClock());
document.getElementById('ch-hint').addEventListener('click', () => {
  if (chStep >= 5) return;
  startChainClock();
  chUsedHint = true;
  document.getElementById('ch-feedback').textContent = `Hint: ${CHAINS[chIdx].links[chStep].hint}`;
  document.getElementById('ch-input').focus();
});
document.getElementById('ch-skip').addEventListener('click', () => { if (chStep < 5) { startChainClock(); advanceChain('skip'); } });
document.getElementById('ch-replay').addEventListener('click', resetChain);
document.getElementById('ch-next-chain').addEventListener('click', () => {
  chMode = 'practice';
  document.querySelectorAll('#ch-mode-seg button').forEach(x => x.classList.toggle('active', x.dataset.cmode === 'practice'));
  chSel.classList.remove('hidden');
  chIdx = (chIdx + 1) % CHAINS.length;
  chSel.value = chIdx;
  resetChain();
});
document.getElementById('ch-copy-exam').addEventListener('click', () => {
  navigator.clipboard?.writeText(CHAINS[chIdx].examLine).then(() => toast('Exam paragraph copied'));
});

// Voice-to-Lock (Web Speech API)
const micBtn = document.getElementById('ch-mic');
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRec) {
  micBtn.title = 'Voice input unavailable in this browser';
}
micBtn.addEventListener('click', () => {
  if (!SpeechRec) { toast('Use Chrome/Edge/Safari for voice'); return; }
  if (chRecog) { try { chRecog.stop(); } catch {} chRecog = null; micBtn.classList.remove('listening'); return; }
  startChainClock();
  chRecog = new SpeechRec();
  chRecog.lang = 'en-IN';
  chRecog.interimResults = false;
  chRecog.maxAlternatives = 2;
  micBtn.classList.add('listening');
  document.getElementById('ch-feedback').textContent = 'Listening… speak the answer clearly.';
  chRecog.onresult = (ev) => {
    const heard = ev.results?.[0]?.[0]?.transcript || '';
    document.getElementById('ch-input').value = heard;
    checkChainInput(heard);
  };
  chRecog.onerror = () => { document.getElementById('ch-feedback').textContent = 'Mic could not hear clearly — type instead.'; };
  chRecog.onend = () => { micBtn.classList.remove('listening'); chRecog = null; };
  try { chRecog.start(); } catch { micBtn.classList.remove('listening'); chRecog = null; }
});

// Viral Share Card Modal
function openShareCard() {
  const ch = CHAINS[chIdx];
  const dayNum = getDailyNumber();
  const payload = {
    dayNum, chainTitle: ch.title, domain: ch.domain,
    statuses: chStatuses, seconds: chElapsed,
    rankTitle: getRank(state.xp).title, streak: state.streak, passPct: calcReadiness(state)
  };
  const canvas = document.getElementById('share-canvas');
  drawShareCardCanvas(canvas, payload);
  document.getElementById('share-modal').classList.remove('hidden');
}
document.getElementById('ch-open-share').addEventListener('click', openShareCard);
document.getElementById('share-close').addEventListener('click', () => document.getElementById('share-modal').classList.add('hidden'));
document.getElementById('share-modal').addEventListener('click', (e) => { if (e.target.id === 'share-modal') e.target.classList.add('hidden'); });
document.getElementById('share-copy-txt').addEventListener('click', () => {
  const ch = CHAINS[chIdx];
  const txt = buildShareText({
    dayNum: getDailyNumber(), chainTitle: ch.title, statuses: chStatuses,
    seconds: chElapsed, rankTitle: getRank(state.xp).title, streak: state.streak
  });
  navigator.clipboard?.writeText(txt).then(() => toast('WhatsApp score copied'));
});
document.getElementById('share-dl-png').addEventListener('click', () => {
  downloadCanvasPng(document.getElementById('share-canvas'), `vaidyaquest-chain-${getDailyNumber()}.png`);
  toast('Saved share card PNG');
});

/* ---------------- BOOT ---------------- */
const todayCtrl = initTodayController({
  getState: () => state,
  onStateChange: () => syncHUD(),
  toast,
  openReport,
  esc
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

syncHUD();
renderChain();
loadPatient();
loadVerse();
loadCase();
renderBP();
renderProgress();


