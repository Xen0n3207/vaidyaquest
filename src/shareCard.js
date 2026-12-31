// Renders an Apple-minimal, WhatsApp / Instagram-Story-ready PNG Share Card
// Zero external dependencies — pure Canvas 2D high-DPI export!

export function buildShareText({ dayNum, chainTitle, statuses, seconds, rankTitle, streak }) {
  const grid = statuses.map(s => s === 'clean' ? '🟢' : s === 'hint' ? '🟡' : '⚪').join('');
  const score = statuses.filter(s => s === 'clean').length;
  return [
    `VaidyaQuest · Daily Chain #${dayNum}`,
    `${chainTitle} — ${score}/5 clean · ${seconds}s`,
    grid,
    `Rank: ${rankTitle}${streak ? ` · ${streak}d streak` : ''}`,
    `Can you connect it faster?`
  ].join('\n');
}

export function drawShareCardCanvas(canvas, { dayNum, chainTitle, domain, statuses, seconds, rankTitle, streak, passPct }) {
  const W = 720, H = 900;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Deep obsidian studio backdrop
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.24, 40, W * 0.5, H * 0.5, H * 0.78);
  bg.addColorStop(0, '#161b22');
  bg.addColorStop(0.55, '#0c0e12');
  bg.addColorStop(1, '#07080a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Outer titanium hairline frame
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(42, 42, W - 84, H - 84, 38);
  ctx.stroke();

  // Top label
  ctx.fillStyle = '#a1a1a6';
  ctx.font = '600 18px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`VAIDYAQUEST  ·  DAILY CHAIN #${dayNum}`, W / 2, 118);

  // Chain title
  ctx.fillStyle = '#f5f5f7';
  ctx.font = '700 54px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.fillText(chainTitle, W / 2, 198);

  ctx.fillStyle = '#6e6e73';
  ctx.font = '500 20px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.fillText(domain, W / 2, 238);

  // Connected 5-node domino chain graphic
  const startX = 152, endX = W - 152, step = (endX - startX) / 4, nodeY = 395;
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(startX, nodeY);
  ctx.lineTo(endX, nodeY);
  ctx.stroke();

  statuses.forEach((st, i) => {
    const nx = startX + i * step;
    const col = st === 'clean' ? '#2bb68d' : st === 'hint' ? '#d9b56c' : '#52525b';
    const glow = ctx.createRadialGradient(nx, nodeY, 6, nx, nodeY, 54);
    glow.addColorStop(0, st === 'clean' ? 'rgba(43,182,141,0.42)' : st === 'hint' ? 'rgba(217,181,108,0.36)' : 'rgba(255,255,255,0.08)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(nx, nodeY, 54, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(nx, nodeY, 24, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#0c0e12';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = st === 'clean' ? '#042118' : st === 'hint' ? '#261b05' : '#e4e4e7';
    ctx.font = '700 20px ui-monospace, monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText(st === 'clean' ? '✓' : st === 'hint' ? '~' : '·', nx, nodeY + 1);
  });
  ctx.textBaseline = 'alphabetic';

  // Big hero stat row
  const cleanCount = statuses.filter(s => s === 'clean').length;
  const stats = [
    { label: 'SCORE', val: `${cleanCount}/5`, col: '#2bb68d' },
    { label: 'TIME', val: `${seconds}s`, col: '#f5f5f7' },
    { label: 'READINESS', val: `${passPct}%`, col: '#d9b56c' }
  ];
  stats.forEach((s, idx) => {
    const cx = 175 + idx * 185;
    ctx.fillStyle = s.col;
    ctx.font = '700 58px ui-monospace, SF Mono, monospace';
    ctx.fillText(s.val, cx, 578);
    ctx.fillStyle = '#6e6e73';
    ctx.font = '600 15px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
    ctx.fillText(s.label, cx, 612);
  });

  // Hairline divider
  ctx.strokeStyle = 'rgba(255,255,255,0.09)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(110, 678); ctx.lineTo(W - 110, 678); ctx.stroke();

  // Rank & streak footer
  ctx.fillStyle = '#f5f5f7';
  ctx.font = '600 26px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.fillText(rankTitle, W / 2, 738);

  ctx.fillStyle = '#a1a1a6';
  ctx.font = '500 19px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  ctx.fillText(streak > 0 ? `${streak}-day streak  ·  Beat my time today` : 'No spoilers  ·  Beat my time today', W / 2, 778);
}

export function downloadCanvasPng(canvas, filename) {
  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = filename;
  a.click();
}
