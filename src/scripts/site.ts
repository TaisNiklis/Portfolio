const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Section entrances: each [data-reveal] rises once as it enters.
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    }
  },
  { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
);
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

// Copy email
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  // A button may keep an icon: then only its [data-copy-label] text changes.
  const target = btn.querySelector<HTMLElement>('[data-copy-label]') ?? btn;
  btn.addEventListener('click', async () => {
    const label = target.textContent;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy ?? '');
      target.textContent = 'Copied';
    } catch {
      window.location.href = `mailto:${btn.dataset.copy}`;
    }
    setTimeout(() => (target.textContent = label), 1600);
  });
});

// CTA sticker pile: drops in once when it scrolls into view.
const pile = document.querySelector<HTMLElement>('.pile');
if (pile) {
  const pio = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { pile.classList.add('is-in'); pio.disconnect(); }
  }, { threshold: 0.25 });
  pio.observe(pile);
}

// Case study: the table of contents marks the section being read.
const tocLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-toc]')];
if (tocLinks.length) {
  const byId = new Map(tocLinks.map((a) => [a.dataset.toc!, a]));
  const sections = tocLinks.map((a) => document.getElementById(a.dataset.toc!)).filter(Boolean) as HTMLElement[];
  const mark = () => {
    let current = sections[0];
    for (const s of sections) if (s.getBoundingClientRect().top < window.innerHeight * 0.35) current = s;
    tocLinks.forEach((a) => a.classList.toggle('is-current', a.dataset.toc === current?.id));
    const link = current && byId.get(current.id);
    if (link) link.setAttribute('aria-current', 'location');
    tocLinks.forEach((a) => a !== link && a.removeAttribute('aria-current'));
  };
  let queued = false;
  window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; mark(); }); } }, { passive: true });
  mark();
}

// Work cards stack: as the next card slides over, the one beneath shrinks and dims a little.
const stack = [...document.querySelectorAll<HTMLElement>('[data-stack]')];
if (stack.length > 1 && !reduce) {
  let queued = false;
  const update = () => {
    queued = false;
    stack.forEach((card, i) => {
      // Cards hidden by the Work page filter take no part in the stack.
      const next = card.hidden ? undefined : stack.slice(i + 1).find((n) => !n.hidden);
      if (!next) { card.style.removeProperty('--s'); card.style.removeProperty('--b'); return; }
      const c = card.getBoundingClientRect(), n = next.getBoundingClientRect();
      const p = Math.min(Math.max((c.bottom - n.top) / c.height, 0), 1);
      card.style.setProperty('--s', (1 - p * 0.06).toFixed(3));
      card.style.setProperty('--b', (1 - p * 0.12).toFixed(3));
    });
  };
  window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

// One moving picture: the portrait drifts slowly with the scroll.
const drift = document.querySelector<HTMLElement>('[data-drift]');
if (drift && !reduce) {
  const onScroll = () => {
    const r = drift.getBoundingClientRect();
    const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
    drift.style.setProperty('--drift', `${(p * -6).toFixed(2)}%`);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Playground board: the Figma composition (1440 × 1139), scaled down on narrower screens.
// The section is a shorter window onto it; dragging (like a Miro board) shows the rest; the grid moves with it. On small screens it is a list.
const boardEl = document.querySelector<HTMLElement>('[data-board]');
const plane = boardEl?.querySelector<HTMLElement>('[data-board-plane]');
if (boardEl && plane) {
  const wide = window.matchMedia('(min-width: 1001px)');
  const W = 1440, H = 1139, SLACK = 160;
  let k = 1, x = 0, y = 0, sx = 0, sy = 0, px = 0, py = 0, id = -1, moved = false;
  const fit = () => {
    k = wide.matches ? Math.min(1, boardEl.clientWidth / W) : 1;
    boardEl.style.setProperty('--k', k.toFixed(4));
  };
  const limits = () => ({
    mx: Math.max(0, (W * k - boardEl.clientWidth) / 2) + SLACK,
    my: Math.max(0, (H * k - boardEl.clientHeight) / 2) + SLACK * 0.75,
  });
  // Past the edge the board still follows, with resistance; on release it glides back.
  const soft = (v: number, m: number) => (Math.abs(v) <= m ? v : Math.sign(v) * (m + (Math.abs(v) - m) * 0.25));
  const set = (nx: number, ny: number) => {
    x = nx; y = ny;
    boardEl.style.setProperty('--px', `${x.toFixed(1)}px`);
    boardEl.style.setProperty('--py', `${y.toFixed(1)}px`);
  };
  const settle = () => {
    const { mx, my } = limits();
    boardEl.classList.add('is-gliding');
    set(Math.min(Math.max(x, -mx), mx), Math.min(Math.max(y, -my), my));
    window.setTimeout(() => boardEl.classList.remove('is-gliding'), 500);
  };
  fit();
  boardEl.addEventListener('pointerdown', (e) => {
    if (!wide.matches || e.button !== 0) return;
    id = e.pointerId; moved = false;
    sx = e.clientX; sy = e.clientY; px = x; py = y;
    boardEl.classList.remove('is-gliding');
  });
  boardEl.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!moved && Math.hypot(dx, dy) < 6) return;
    if (!moved) {
      moved = true;
      boardEl.setPointerCapture(id);
      boardEl.classList.add('is-dragging', 'was-moved');
    }
    const { mx, my } = limits();
    set(soft(px + dx, mx), soft(py + dy, my));
  });
  const end = (e: PointerEvent) => {
    if (e.pointerId !== id) return;
    id = -1;
    boardEl.classList.remove('is-dragging');
    if (moved) settle();
  };
  boardEl.addEventListener('pointerup', end);
  boardEl.addEventListener('pointercancel', end);
  // A drag that ends on a card does not open it.
  boardEl.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  boardEl.addEventListener('dragstart', (e) => e.preventDefault());
  boardEl.addEventListener('keydown', (e) => {
    if (!wide.matches || e.target !== boardEl) return;
    const step = 80;
    const d = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }[e.key];
    if (!d) return;
    e.preventDefault();
    boardEl.classList.add('was-moved');
    set(x + d[0], y + d[1]);
    settle();
  });
  window.addEventListener('resize', () => { fit(); if (wide.matches) settle(); else set(0, 0); });
}

// Pop-ups: a button with data-open-dialog opens the <dialog> with that id; a click on the backdrop closes it.
document.querySelectorAll<HTMLButtonElement>('[data-open-dialog]').forEach((btn) => {
  const dialog = document.getElementById(btn.dataset.openDialog!) as HTMLDialogElement | null;
  if (!dialog) return;
  btn.addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
});

// Kind words: a click, tap or Enter on a card with an original message shows the screenshot; a second one,
// a click elsewhere or Escape closes it. Hover only brings the card to the front (CSS).
const originals = document.querySelectorAll<HTMLElement>('.voice[data-original]');
if (originals.length) {
  const closeAll = (except?: HTMLElement) =>
    originals.forEach((v) => { if (v !== except) v.classList.remove('is-open'); });
  originals.forEach((v) => {
    const toggle = () => { closeAll(v); v.classList.toggle('is-open'); };
    v.addEventListener('click', toggle);
    v.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });
  document.addEventListener('click', (e) => {
    if (!(e.target as Element).closest('.voice[data-original]')) closeAll();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
}
