let ctx = null;
let soundOn = true;
let beatTimer = null;
let beatStep = 0;

export function setSound(on) { soundOn = !!on; if (!soundOn) stopBeat(); }
export function isSoundOn() { return soundOn; }

function ensureCtx() {
  if (!soundOn) return null;
  if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

function tone(freq, dur = 0.1, type = 'sine', gain = 0.05, delay = 0) {
  const c = ensureCtx();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, c.currentTime + delay);
  g.gain.setValueAtTime(0.0001, c.currentTime + delay);
  g.gain.exponentialRampToValueAtTime(gain, c.currentTime + delay + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + delay + dur);
  o.connect(g); g.connect(c.destination);
  o.start(c.currentTime + delay);
  o.stop(c.currentTime + delay + dur + 0.03);
}

// Restrained, tactile Apple-grade sound design (glass/marimba ticks + warm Fmaj9 chime)
export function playSfx(kind) {
  if (!soundOn) return;
  if (kind === 'key') tone(680 + Math.random() * 60, 0.028, 'sine', 0.022);
  else if (kind === 'typo') tone(175, 0.08, 'sine', 0.04);
  else if (kind === 'swipeRight') { tone(523.25, 0.11, 'sine', 0.05, 0); tone(659.25, 0.14, 'sine', 0.045, 0.05); }
  else if (kind === 'swipeLeft') { tone(260, 0.09, 'sine', 0.04, 0); tone(210, 0.11, 'sine', 0.035, 0.045); }
  else if (kind === 'lock') {
    tone(523.25, 0.22, 'sine', 0.06, 0);
    tone(659.25, 0.26, 'sine', 0.055, 0.065);
    tone(783.99, 0.34, 'sine', 0.05, 0.12);
  } else if (kind === 'crit') {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.28, 'sine', 0.05, i * 0.055));
  } else if (kind === 'fanfare') {
    [349.23, 440, 523.25, 659.25, 783.99].forEach((f, i) => tone(f, 0.42, 'sine', 0.055, i * 0.075));
  }
}

function softKick() {
  const c = ensureCtx();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.frequency.setValueAtTime(118, c.currentTime);
  o.frequency.exponentialRampToValueAtTime(46, c.currentTime + 0.14);
  g.gain.setValueAtTime(0.14, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.2);
  o.connect(g); g.connect(c.destination);
  o.start(); o.stop(c.currentTime + 0.22);
}

export function startBeat(bpm, onBar) {
  stopBeat();
  beatStep = 0;
  const eighthMs = Math.round((60 / bpm / 2) * 1000);
  const run = () => {
    const pos = beatStep % 8;
    if (soundOn) {
      if (pos === 0 || pos === 5) softKick();
      if (pos === 2 || pos === 6) tone(235, 0.07, 'triangle', 0.045);
      if (pos === 0) tone(196, 0.9, 'sine', 0.024);
    }
    if (pos === 0 && onBar) onBar(Math.floor(beatStep / 8));
    beatStep++;
  };
  run();
  beatTimer = setInterval(run, eighthMs);
}

export function stopBeat() {
  if (beatTimer) { clearInterval(beatTimer); beatTimer = null; }
}

export function speak(text) {
  if (!('speechSynthesis' in window) || !soundOn) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.92; u.lang = 'en-IN';
  window.speechSynthesis.speak(u);
}
