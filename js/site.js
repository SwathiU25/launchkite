{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.getElementById('top'), kite = document.getElementById('kite');
  /* theme switch: light by default, choice remembered on this device */
  const thm = document.getElementById('thm');
  const setTheme = (th, keep) => {
    document.documentElement.dataset.theme = th;
    kite.src = th === 'light' ? 'kite-light.png?v=2' : 'kite.jpg';
    thm.setAttribute('aria-label', th === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    if (keep) { try { localStorage.setItem('lk-theme', th); } catch (e) {} }
    window.dispatchEvent(new Event('resize'));
  };
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light', false);
  thm.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light', true));
  const dots = document.getElementById('dots'), glow = document.getElementById('glow');
  const iEl = document.getElementById('i'), hint = document.getElementById('hint');
  const txt = document.getElementById('tx'), air0 = document.getElementById('air');
  let shown = 0;          /* how many dots have appeared in the opening */
  const N = 7;
  const ease = t => t * t * (3 - 2 * t);

  /* still hero (7 Dec): no scroll-driven fly-in, so progress stays at 0 */
  const prog = () => 0;

  const hEl = document.getElementById('h'); let hShift = 0;
  const PROT = -20; /* phone kite tilt: top points left, as in the logo (position stays to the right of the i) */
  const bwEl = hEl.querySelector('.bw');
  const fitName = () => {
    bwEl.style.fontSize = '';
    const over = bwEl.scrollWidth - bwEl.clientWidth;
    if (over > 0) bwEl.style.fontSize = (parseFloat(getComputedStyle(bwEl).fontSize) * bwEl.clientWidth / bwEl.scrollWidth * 0.98) + 'px';
    if (innerWidth >= 600) {
      /* laptops with shorter windows: make the name smaller until a full-size kite fits above it with a long, steep string
         (as in the brand mark). Tall screens already have the room, so nothing changes there */
      const ty = el => { const t = getComputedStyle(el).transform; return t && t !== 'none' ? new DOMMatrix(t).m42 : 0; };
      /* the tagline shrinks with the name (same 0.31 ratio as at full size), so the name always stays about 3x the tagline */
      const tgl = hEl.querySelector('.tgl'); tgl.style.fontSize = '';
      const y0 = Math.max(86, innerHeight * 0.10), need = 134 * 0.98 + 14;
      const rg = document.createRange(); rg.selectNodeContents(bwEl);
      const top = () => rg.getBoundingClientRect().top + scrollY - ty(hEl) - ty(txt);
      let fs = parseFloat(getComputedStyle(bwEl).fontSize), f0 = fs;
      const tg0 = parseFloat(getComputedStyle(tgl).fontSize);
      while (fs > 84 && top() - y0 < need) { fs -= 2; bwEl.style.fontSize = fs + 'px'; tgl.style.fontSize = (tg0 * fs / f0) + 'px'; }
    }
  };
  const layout = () => {
    const W = innerWidth, H = innerHeight, phone = W < 600;
    const p = prog(), e = ease(p);
    let baseW = phone ? 112 : Math.min(Math.max(150, W * 0.2), 270);
    /* desktop: keep the kite clear of the headline. It must fit between the nav and the top of "From unnoticed";
       on short, wide screens it shrinks, and if there is still no room it sits to the right of the headline */
    let x0 = phone ? W * 0.56 : W * 0.66, y0 = phone ? 78 : Math.max(86, H * 0.10);
    const rg = document.createRange(); rg.selectNodeContents(hEl.querySelector('.l'));
    const hr = rg.getBoundingClientRect(), hTop = hr.top + scrollY + hShift;
    /* where the kite's coral tail ends, as a share of the picture's height */
    if (phone) {
      /* phones: a smaller kite at the upper right, its tail well above the headline, so the dots read as a clean string */
      const ar0 = kite.naturalWidth ? kite.naturalHeight / kite.naturalWidth : 1;
      baseW = 92;
      /* phones (her ask 15:57): the kite leans to the right (rotated clockwise) and flies well up and to the right of the i,
         so a long dotted string climbs to the kite's lower-left edge */
      const bH = baseW * ar0, ra = PROT * Math.PI / 180;
      const fs1 = parseFloat(getComputedStyle(iEl).fontSize), ir1 = iEl.getBoundingClientRect();
      const dX = ir1.left + ir1.width / 2, dY = (document.getElementById('ib').getBoundingClientRect().top + scrollY) + hShift - 0.68 * fs1;
      const lx = (0.33 - 0.5) * baseW, ly = (0.58 - 0.5) * bH;
      const rx = lx * Math.cos(ra) - ly * Math.sin(ra), ry = lx * Math.sin(ra) + ly * Math.cos(ra);
      let cx = dX + Math.max(46, W * 0.13) - rx, cy = dY - Math.max(120, H * 0.18) - ry;
      cx = Math.min(cx, W - baseW * 0.62 - 6); cy = Math.max(cy, 84 + bH * 0.55);
      x0 = cx - baseW / 2; y0 = cy - bH / 2;
    }
    if (!phone) {
      const room = hTop - 14 - y0;
      if (room / 0.98 >= 130) baseW = Math.min(baseW, room / 0.98);
      else if (((document.getElementById('ib').getBoundingClientRect().top + scrollY) + hShift - 0.76 * parseFloat(getComputedStyle(iEl).fontSize) - 12 - y0) / 0.9 >= 70) {
        /* mid-height windows: a smaller kite still fits above the letters (measured to the tops of the letters, not the line box);
           place it so the string climbs from the dot of the i at a steep angle (as in the logo), instead of running flat over the letters */
        baseW = Math.min(baseW, ((document.getElementById('ib').getBoundingClientRect().top + scrollY) + hShift - 0.76 * parseFloat(getComputedStyle(iEl).fontSize) - 12 - y0) / 0.9);
        const ar1 = kite.naturalWidth ? kite.naturalHeight / kite.naturalWidth : 1;
        const fs1 = parseFloat(getComputedStyle(iEl).fontSize), ir1 = iEl.getBoundingClientRect();
        const dotX = ir1.left + ir1.width / 2, dotY = (document.getElementById('ib').getBoundingClientRect().top + scrollY) + hShift - 0.68 * fs1;
        const joinY = y0 + 0.56 * baseW * ar1;
        x0 = Math.min(W - baseW - 24, dotX + 1.25 * Math.max(40, dotY - joinY) - 0.34 * baseW);
      }
      else {
        /* short screens: the kite sits to the right of the name, raised so the string climbs from the dot of the i.
           beside the menu bar it may rise almost to the top; under the bar it stays just below it */
        const nb = document.querySelector('nav').getBoundingClientRect();
        const ar1 = kite.naturalWidth ? kite.naturalHeight / kite.naturalWidth : 1;
        const fs1 = parseFloat(getComputedStyle(iEl).fontSize);
        const dotY = (document.getElementById('ib').getBoundingClientRect().top + scrollY) + hShift - 0.68 * fs1;
        baseW = Math.min(baseW, Math.max(100, H * 0.2));
        let kx = Math.max(hr.right + 16, nb.right + 14);
        if (kx + baseW > W - 16) kx = Math.min(W - baseW - 16, Math.max(x0, hr.right + 12));
        x0 = kx;
        const top = x0 < nb.right + 4 ? nb.bottom + 10 : 18;
        /* the string's end (the kite's lower-left edge) should sit at least 0.4 em above the i's dot */
        const want = dotY - 0.4 * fs1;
        if (top + 0.56 * baseW * ar1 > want) baseW = Math.max(80, Math.min(baseW, (want - top) / (0.56 * ar1)));
        y0 = Math.max(top, Math.min(want - 0.56 * baseW * ar1, hTop - baseW * 0.35));
      }
    }
    const ar = kite.naturalWidth ? kite.naturalHeight / kite.naturalWidth : 1, baseH = baseW * ar;
    kite.style.width = baseW + 'px';

    /* phase 1: the kite rests upper right, lifting a little */
    const e1 = ease(Math.min(1, p / 0.2));
    let cx = x0 + e1 * W * (phone ? 0.02 : 0.04) + baseW / 2, cy = y0 - e1 * H * 0.04 + baseH / 2;
    let s = 1 + e1 * 0.2, rot = (phone ? PROT : -16) + e1 * 6;
    /* phase 2: fly into the kite. It moves to the centre and grows past the screen, blurs and dissolves into the dark */
    const z = ease(Math.min(1, Math.max(0, (p - 0.2) / 0.8)));
    const sMax = Math.max(W, H) / baseW * 1.8;
    if (z > 0) {
      cx += (W / 2 - cx) * z; cy += (H * 0.5 - cy) * z;
      s = s * Math.pow(sMax / s, Math.pow(z, 1.7)); rot += (0 - rot) * z;
    }
    const kOp = 1 - Math.min(1, Math.max(0, (z - 0.62) / 0.33));
    kite.style.left = (cx - baseW / 2) + 'px'; kite.style.top = (cy - baseH / 2) + 'px';
    kite.style.transform = 'rotate(' + rot + 'deg) scale(' + s + ')';
    kite.style.filter = 'brightness(' + (1 + z * 0.35) + ') blur(' + (z * z * 3).toFixed(1) + 'px)';
    if (kite.dataset.ready) kite.style.opacity = kOp;
    glow.style.transform = 'translate(' + (cx - glow.offsetWidth / 2) + 'px,' + (cy - glow.offsetHeight / 2) + 'px) scale(' + (0.8 + 0.25 * Math.min(s, 6)) + ')';
    glow.style.opacity = (0.7 + z * 0.3) * kOp;
    /* the hero text and silk step back as you fly in */
    const tOp = Math.max(0, 1 - z * 2.4);
    txt.style.opacity = tOp; txt.style.transform = 'translateY(' + (-z * 40) + 'px) scale(' + (1 - z * 0.06) + ')'; hShift = z * 40;
    air0.style.opacity = Math.max(0, 1 - z * 1.6);
    const q = z;

    /* dots: from the dot of the "ı" in the brand name (launchkite) to the kite's lower-left edge; they fade as the kite leaves */
    /* the first dot sits exactly where the dot of a real "i" would be: Open Sans Bold puts it 0.68em above the baseline, 0.15em wide */
    const ir = iEl.getBoundingClientRect(), bl = (document.getElementById('ib').getBoundingClientRect().top + scrollY);
    const wfs = parseFloat(getComputedStyle(iEl).fontSize);
    const sx = ir.left + ir.width * 0.5, sy = bl - 0.68 * wfs;
    /* the string meets the kite's lower-left edge, as in the logo */
    const lx = ((phone ? 0.33 : 0.34) - 0.5) * baseW * s, ly = ((phone ? 0.58 : 0.55) - 0.5) * baseH * s;
    const a = rot * Math.PI / 180;
    const r0 = Math.max(4, wfs * 0.075);
    /* push the end point out from the lower-left edge (outward normal in the picture: -0.75, 0.66) by the last dot's radius plus a small gap */
    const gp = r0 * 0.4 + (phone ? 2 : 3), nx = -0.75 * gp, ny = 0.66 * gp;
    const ex = cx + lx * Math.cos(a) - ly * Math.sin(a) + nx * Math.cos(a) - ny * Math.sin(a);
    const ey = cy + lx * Math.sin(a) + ly * Math.cos(a) + nx * Math.sin(a) + ny * Math.cos(a);
    let out = '';
    /* short strings get fewer dots and a flatter bow, so the dots never bunch up at the kite */
    const dist = Math.hypot(ex - sx, ey - sy), n = Math.max(4, Math.min(N, Math.round(dist / (r0 * 2.6)) + 1));
    const bow = Math.min(phone ? 8 : 24, dist * 0.08);
    for (let k = 0; k < n; k++) {
      if (k >= shown) break;
      const t = k / (n - 1);
      const bx = sx + (ex - sx) * t, by = sy + (ey - sy) * t - Math.sin(t * Math.PI) * bow;
      const r = r0 * (1 - 0.6 * t);
      out += '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="' + r.toFixed(2) + '" fill="#E76F51" opacity="' + (1 - 0.25 * t).toFixed(2) + '"/>';
    }
    dots.innerHTML = out;
    dots.style.opacity = Math.max(0, 1 - q * 5);
    hint.style.opacity = scrollY > 30 ? 0 : 1;
  };

  /* logo: dots from the "i" in kite to a small patang, as in the brand mark */
  const drawLogo = () => {
    try {
      const tx = document.getElementById('lt'), lk = document.getElementById('lk');
      const b = tx.getExtentOfChar(7), cx = b.x + b.width / 2, cy = 15;
      let s = '';
      [[9, -6, 3.6], [17, -13, 3.0], [25, -20, 2.4], [32, -27, 1.9], [38, -33, 1.4]].forEach(([dx, dy, r]) => {
        s += '<circle cx="' + (cx + dx) + '" cy="' + (cy + dy) + '" r="' + r + '" fill="#F08A6C"/>';
      });
      const kx = cx + 56, ky = cy - 48;
      s += '<use href="#pt" x="' + (kx - 17) + '" y="' + (ky - 20) + '" width="34" height="54" transform="rotate(-28 ' + kx + ' ' + ky + ')"/>';
      lk.innerHTML = s;
      const w = Math.max(tx.getBBox().width, kx + 26);
      document.getElementById('logo').setAttribute('viewBox', '0 ' + (ky - 34) + ' ' + Math.ceil(w + 4) + ' ' + Math.ceil(64 - (ky - 34)));
    } catch (e) {}
  };

  const opening = () => {
    ['h', 's', 'b'].forEach((id, i) => setTimeout(() => document.getElementById(id).classList.add('in'), reduce ? 0 : 200 + i * 300));
    kite.style.transition = 'opacity 1.2s';
    setTimeout(() => { kite.dataset.ready = 1; layout(); setTimeout(() => { kite.style.transition = 'none'; }, 1300); }, reduce ? 0 : 400);
    if (reduce) { shown = N; layout(); return; }
    for (let k = 1; k <= N; k++) setTimeout(() => { shown = k; layout(); }, 1100 + k * 160);
  };

  /* problem section: each part fades in once as it comes into view */
  const rv = [...document.querySelectorAll('.rv')];
  if (reduce || !('IntersectionObserver' in window)) rv.forEach(el => el.classList.add('in'));
  else {
    const io = new IntersectionObserver(list => list.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -4% 0px' });
    rv.forEach((el, i) => { el.style.transitionDelay = (i % 6) * 60 + 'ms'; io.observe(el); });
  }

  /* silk: one soft ribbon of fine teal lines */
  const air = document.getElementById('air'), ax = air.getContext('2d');
  let AW = 0, AH = 0;
  const sizeAir = () => {
    const d = Math.min(devicePixelRatio || 1, 2); AW = innerWidth; AH = innerHeight;
    air.width = AW * d; air.height = AH * d; ax.setTransform(d, 0, 0, d, 0, 0);
  };
  const S = { lines: 120, width: 0.52, bright: 0.36, wave: 0.10, twist: 0.7, speed: 1, fade: 0.6, endWidth: 0.45, shift: 0, bg: 0.5, lbg: 0.55, ink: 0.8, soft: 0.65, hw: 400, navw: 1, shd: 0.5 };
  try { Object.assign(S, JSON.parse(localStorage.getItem('lk-silk') || '{}')); } catch (e) {}
  const drawAir = t => {
    const p = prog();
    ax.globalCompositeOperation = 'source-over';
    ax.clearRect(0, 0, AW, AH);
    const g = ax.createLinearGradient(0, 0, AW, AH);
    const lt = document.documentElement.dataset.theme === 'light';
    if (lt) { g.addColorStop(0, 'rgb(15,76,92)'); g.addColorStop(0.45, 'rgb(31,111,126)'); g.addColorStop(1, 'rgb(214,98,70)'); }
    else { g.addColorStop(0, 'rgb(15,76,92)'); g.addColorStop(0.45, 'rgb(79,201,210)'); g.addColorStop(1, 'rgb(240,138,108)'); }
    ax.strokeStyle = g; ax.lineWidth = 1;
    const step = AW < 600 ? 14 : 10;
    const NL = Math.round(innerWidth < 600 ? S.lines * 0.65 : S.lines), tt = t * S.speed;
    for (let i = 0; i < NL; i++) {
      const k = i / (NL - 1), c = Math.sin(k * Math.PI);
      ax.globalAlpha = lt ? 0.02 + S.bright * 0.55 * c ** 2 : 0.03 + S.bright * c ** 2;
      ax.beginPath();
      for (let x = -20; x <= AW + 20; x += step) {
        const n = x / AW;
        const fold = Math.sin(n * 3.1 + tt * 0.00016 + p * 1.2 + k * 0.6) * 0.5 + 0.5;
        const taper = Math.max(0, 1 - Math.max(0, n - 0.55) / 0.45);
        const y = AH * (0.02 + S.shift + 1.28 * n - 0.44 * n * n + 0.04 * p)
          + Math.sin(n * 2.8 + tt * 0.0002 + k * 2.6) * AH * S.wave * (0.4 + k)
          + (k - 0.5) * AH * S.width * ((1 - S.twist) + S.twist * fold * fold) * (S.endWidth + (1 - S.endWidth) * taper);
        x < -10 ? ax.moveTo(x, y) : ax.lineTo(x, y);
      }
      ax.stroke();
    }
    ax.globalAlpha = 1;
    /* keep the text calm: the headline on desktop, the whole text block on phones */
    const ph = AW < 600, h = document.getElementById(ph ? 'tx' : 'h').getBoundingClientRect();
    const cx = h.left + h.width / 2, cy = h.top + scrollY + h.height * (ph ? 0.5 : 0.6);
    const r = ph ? Math.max(h.width, h.height) * 0.62 : Math.max(h.width, 300) * 0.6;
    const m = ax.createRadialGradient(cx, cy, r * 0.15, cx, cy, r);
    m.addColorStop(0, 'rgba(0,0,0,' + (ph ? Math.min(1, S.fade + 0.25) : S.fade) + ')'); m.addColorStop(1, 'rgba(0,0,0,0)');
    ax.globalCompositeOperation = 'destination-out';
    ax.fillStyle = m; ax.fillRect(0, 0, AW, AH);
  };

  /* editor: silk + background */
  const DEF = { lines: 120, width: 0.52, bright: 0.36, wave: 0.10, twist: 0.7, speed: 1, fade: 0.6, endWidth: 0.45, shift: 0, bg: 0.5, lbg: 0.55, ink: 0.8, soft: 0.65, hw: 400, navw: 1, shd: 0.5 };
  /* background: 0 = pure black, 0.5 = teal-black #041316, 1 = brand teal #0F4C5C */
  const applyBg = () => {
    const st = [[0, 0, 0], [4, 19, 22], [15, 76, 92]], t = Math.min(1, Math.max(0, +S.bg || 0));
    const a = t < 0.5 ? st[0] : st[1], b = t < 0.5 ? st[1] : st[2], u = t < 0.5 ? t * 2 : (t - 0.5) * 2;
    const c = a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',');
    document.documentElement.style.setProperty('--dbg', 'rgb(' + c + ')');
  };
  /* light theme look: background depth, text darkness, headline weight, header whiteness, card shadow */
  const mix = (stops, t) => { t = Math.min(1, Math.max(0, +t || 0)); let i = 0; while (i < stops.length - 2 && t > stops[i + 1][0]) i++;
    const [t0, a] = stops[i], [t1, b] = stops[i + 1], u = (t - t0) / (t1 - t0 || 1);
    return 'rgb(' + a.map((v, j) => Math.round(v + (b[j] - v) * u)).join(',') + ')'; };
  const applyLight = () => {
    const r = document.documentElement.style;
    r.setProperty('--lbgc', mix([[0, [255, 255, 255]], [0.3, [250, 247, 242]], [0.6, [244, 237, 227]], [1, [229, 218, 202]]], S.lbg));
    r.setProperty('--linkc', mix([[0, [74, 95, 99]], [0.6, [19, 39, 43]], [1, [0, 0, 0]]], S.ink));
    r.setProperty('--lsoftc', mix([[0, [122, 142, 145]], [0.5, [78, 101, 105]], [1, [28, 44, 47]]], S.soft));
    r.setProperty('--hw', String(Math.round(S.hw / 100) * 100));
    r.setProperty('--navw', String(S.navw));
    r.setProperty('--shd', String(S.shd));
  };
  const CTL = [['lines', 'Threads', 30, 200, 1], ['width', 'Width', 0.1, 0.9, 0.01], ['bright', 'Brightness', 0.05, 0.8, 0.01], ['wave', 'Wave', 0, 0.25, 0.005], ['twist', 'Twist', 0, 1, 0.05], ['speed', 'Speed', 0, 3, 0.1], ['endWidth', 'End width', 0.1, 1, 0.05], ['shift', 'Move up/down', -0.3, 0.3, 0.01], ['fade', 'Behind text', 0, 1, 0.05], ['bg', 'Background', 0, 1, 0.01]];
  const CTLL = [['lbg', 'Background depth', 0, 1, 0.01], ['ink', 'Text darkness', 0, 1, 0.01], ['soft', 'Small text darkness', 0, 1, 0.01], ['hw', 'Headline weight', 300, 600, 100], ['navw', 'Header whiteness', 0.4, 1, 0.01], ['shd', 'Card shadow', 0, 1, 0.01]];
  const ALL = CTLL.concat(CTL);
  const box = document.getElementById('edSliders');
  const fmt = (v, st) => st >= 1 ? String(Math.round(v)) : (+v).toFixed(st < 0.01 ? 3 : 2);
  const row = ([k, l, mn, mx, st]) => '<label>' + l + '<input type="range" id="s-' + k + '" min="' + mn + '" max="' + mx + '" step="' + st + '"><output id="o-' + k + '"></output></label>';
  box.innerHTML = '<p class="edH">Light theme</p>' + CTLL.map(row).join('') + '<p class="edH">Silk ribbon + dark background</p>' + CTL.map(row).join('');
  const sync = () => ALL.forEach(([k, , , , st]) => { document.getElementById('s-' + k).value = S[k]; document.getElementById('o-' + k).textContent = fmt(S[k], st); });
  const save = () => { try { localStorage.setItem('lk-silk', JSON.stringify(S)); } catch (e) {} };
  ALL.forEach(([k, , , , st]) => document.getElementById('s-' + k).addEventListener('input', e => { S[k] = +e.target.value; document.getElementById('o-' + k).textContent = fmt(S[k], st); save(); if (k === 'bg') applyBg(); else applyLight(); if (reduce) drawAir(0); }));
  sync(); applyBg(); applyLight();
  const edBtn = document.getElementById('edBtn'), edPanel = document.getElementById('edPanel'), msg = document.getElementById('edMsg');
  edBtn.addEventListener('click', () => { edPanel.hidden = !edPanel.hidden; edBtn.setAttribute('aria-expanded', String(!edPanel.hidden)); edBtn.textContent = edPanel.hidden ? 'Edit look' : 'Close editor'; });
  document.getElementById('edReset').addEventListener('click', () => { Object.assign(S, DEF); sync(); save(); applyBg(); applyLight(); msg.textContent = 'Back to the default.'; });
  document.getElementById('edCopy').addEventListener('click', () => {
    const txt = 'Look settings: ' + JSON.stringify(S);
    const done = () => { msg.textContent = 'Copied. Paste it in the chat.'; };
    try { navigator.clipboard.writeText(txt).then(done, () => { msg.textContent = txt; }); } catch (e) { msg.textContent = txt; }
  });

  /* cards pin just below the pinned heading */
  const stackEl = document.getElementById('stack'), phead = document.getElementById('phead');
  const fitStack = () => stackEl.style.setProperty('--ct', (88 + phead.offsetHeight) + 'px');
  fitStack(); addEventListener('resize', fitStack);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitStack);

  /* stacking cards: the covered card dims a little; the metallic sheen drifts with scroll */
  const fcards = [...document.querySelectorAll('.fcard')];
  const stackFx = () => {
    const H = innerHeight;
    fcards.forEach((c, i) => {
      const b = c.querySelector('.fbody'), r = c.getBoundingClientRect();
      b.style.setProperty('--sx', ((r.top / H) * 40 - 10).toFixed(1) + '%');
      if (i < fcards.length - 1) {
        const nt = fcards[i + 1].getBoundingClientRect().top, d = nt - r.top;
        const k = Math.max(0, Math.min(1, 1 - d / (H * 0.6)));
        b.style.filter = 'brightness(' + (1 - k * 0.28).toFixed(3) + ')';
      }
    });
  };
  addEventListener('scroll', () => requestAnimationFrame(stackFx), { passive: true });
  addEventListener('resize', stackFx); stackFx();

  /* how it works: rocket frames follow the scroll */
  const how = document.getElementById('how'), rk = document.getElementById('rk'), rx = rk.getContext('2d');
  /* two frame sets: the dark launch, and the light (beige) launch with white smoke */
  const NF = 94, SETS = { dark: 'rocket-hd/r', light: 'rocket-lt/l' }, FR = { dark: [], light: [] }, steps = [...document.querySelectorAll('.st')];
  let near = false, lastF = -1, rkOff = null, frames = FR.light;
  const isLight = () => document.documentElement.dataset.theme !== 'dark';
  const loadFrames = () => {
    const th = isLight() ? 'light' : 'dark'; frames = FR[th];
    if (!near || frames.length) return;
    for (let i = 0; i < NF; i++) { const im = new Image(); im.src = SETS[th] + String(i + 1).padStart(3, '0') + (th === 'light' ? '.jpg?v=3' : '.jpg?v=3'); im.onload = () => { if (i === 0 || i === lastF) drawRocket(true); }; frames.push(im); }
  };
  if ('IntersectionObserver' in window) {
    const lo = new IntersectionObserver(en => { if (en.some(e => e.isIntersecting)) { near = true; loadFrames(); lo.disconnect(); } }, { rootMargin: '150% 0px' });
    lo.observe(how);
  } else { near = true; loadFrames(); }
  const sizeRk = () => { loadFrames(); const d = Math.min(devicePixelRatio || 1, 2); rk.width = innerWidth * d; rk.height = innerHeight * d; rx.setTransform(d, 0, 0, d, 0, 0); lastF = -1; drawRocket(true); };
  const drawRocket = force => {
    const r = how.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    if (r.bottom < -50 || r.top > H + 50) return;
    const p = Math.min(1, Math.max(0, -r.top / (r.height - H)));
    const t = Math.min(1, Math.max(0, (p - 0.06) / 0.86));
    let f = Math.round(t * (NF - 1));
    steps.forEach((st, i) => st.classList.toggle('on', p >= i * 0.3 && (i === 2 || p < (i + 1) * 0.3)));
    while (f > 0 && !(frames[f] && frames[f].complete && frames[f].naturalWidth)) f--;
    lastF = f;
    const bg = getComputedStyle(document.documentElement).getPropertyValue('--rkbg').trim() || '#041316';
    rx.fillStyle = bg; rx.fillRect(0, 0, W, H);
    const im = frames[f];
    if (!im || !im.naturalWidth) return;
    const iw = im.naturalWidth, ih = im.naturalHeight, phone = W < 700;
    let sc, ox, oy;
    const hhTop = document.getElementById('hh').getBoundingClientRect().top;
    /* show the whole frame, launch pad included */
    let sx = 0, sw = iw, sy = 0, sh = ih;
    const lt = isLight();
    if (phone) {
      /* the rocket sits in the right part of each frame: crop to it and stand it beside the headline */
      /* measure against the canvas, not the screen: while the section scrolls in, the canvas is not at the top yet */
      const cTop = rk.getBoundingClientRect().top, hb = document.getElementById('hh').getBoundingClientRect();
      const y0 = 58, y1 = hb.bottom - cTop + 6;
      /* draw the whole frame width so the smoke can roll out to the left behind the headline;
         the rocket itself (light x 76.5%, dark x 79.5% of the frame) stands at 76% of the screen.
         light drops the empty top quarter of its frames */
      if (lt) { sy = Math.round(ih * 0.24); sh = ih - sy; }
      sc = Math.min(Math.max(80, y1 - y0) / sh, (W - 8) / sw);
      /* dark frames: the nose is near the frame's top edge, so on short phones it slid under the menu bar.
         size the rocket so its nose (frame y 60) always stays just below the bar */
      if (!lt) { const nb = document.querySelector('nav').getBoundingClientRect().bottom - cTop + 10; sc = Math.min(Math.max(80, y1 - Math.max(y0, nb)) / (sh - 60), (W - 8) / sw); }
      ox = W * 0.76 - (lt ? 0.765 : 0.795) * sw * sc; oy = y1 - sh * sc;
    } else {
      const top = 92, bot = 24, tr0 = document.querySelector('.steps').getBoundingClientRect().right;
      /* light frames: the rocket stands low and small in the frame; drop the empty top third and keep the dark frames' shape */
      if (lt) { sy = Math.round(ih * 0.32); sh = ih - sy; sw = Math.min(iw, Math.round(sh * 1680 / 900)); sx = iw - sw; }
      sc = Math.min((H - top - bot) / sh, (W - tr0 - 24) / sw * 1.25, (W * 0.66) / sw);
      ox = W - sw * sc - Math.max(0, (W - 1080) / 2) * 0.5; oy = top + (H - top - bot - sh * sc) / 2;
      if (lt) {
        /* stand the light rocket where the dark one stands (its x 79.5% in a 1680×900 frame); the frame may run off the right edge */
        const dsc = Math.min((H - top - bot) / 900, (W - tr0 - 24) / 1680 * 1.25, (W * 0.66) / 1680);
        const rX = W - 1680 * dsc - Math.max(0, (W - 1080) / 2) * 0.5 + 1335 * dsc;
        ox = rX - (iw * 0.765 - sx) * sc;
      }
    }
    const dw = sw * sc, dh = sh * sc;
    const fade = (x0, y0, x1, y1, a0, a1) => { const g = rx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a0); g.addColorStop(1, a1); return g; };
    const rgb = bg.trim();
    /* fade to the band colour at zero opacity (not transparent black, which greys the edges on the light band) */
    const hx = /^#([0-9a-f]{6})$/i.exec(rgb), clear = hx ? 'rgba(' + [0, 2, 4].map(k => parseInt(hx[1].substr(k, 2), 16)).join(',') + ',0)' : 'rgba(0,0,0,0)';
    if (phone) {
      /* phones: soft oval mask + lighten blend, so the frame's own dark background never shows as a box */
      const dp = Math.min(devicePixelRatio || 1, 2), cw = Math.max(1, Math.round(dw * dp)), ch = Math.max(1, Math.round(dh * dp));
      const oc = rkOff || (rkOff = document.createElement('canvas')), o2 = oc.getContext('2d');
      if (oc.width !== cw || oc.height !== ch) { oc.width = cw; oc.height = ch; }
      o2.globalCompositeOperation = 'source-over'; o2.clearRect(0, 0, cw, ch);
      o2.drawImage(im, sx, sy, sw, sh, 0, 0, cw, ch);
      if (!lt) {
        /* dark frames: turn their navy background transparent (by brightness), so no box can show; smoke, flame,
           rocket and the pad's rim stay */
        try {
          const id = o2.getImageData(0, 0, cw, ch), d = id.data;
          for (let k = 0; k < d.length; k += 4) {
            const m = Math.max(d[k], d[k + 1], d[k + 2]), a = Math.min(1, Math.max(0, (m - 26) / 30));
            d[k + 3] = Math.round(255 * a);
          }
          o2.putImageData(id, 0, 0);
        } catch (e) {}
      }
      o2.globalCompositeOperation = 'destination-in';
      /* soft fade on the sides and top, only a thin one at the bottom, so the launch pad stays in view */
      const lg = (x0, y0, x1, y1, st) => { const g = o2.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, a]) => g.addColorStop(o, 'rgba(0,0,0,' + a + ')')); return g; };
      /* the smoke thins out as it drifts under the headline (full strength from 60% of the screen), so the text stays readable */
      const fx = Math.min(0.9, Math.max(0.1, (W * 0.6 - ox) / dw)), gx = Math.max(0.02, (W * 0.06 - ox) / dw);
      o2.fillStyle = lg(0, 0, cw, 0, [[0, 0], [Math.min(gx, fx - 0.01), 0], [fx * 0.75 + gx * 0.25, 0.35], [fx, 1], [0.95, 1], [1, 0]]); o2.fillRect(0, 0, cw, ch);
      o2.fillStyle = lg(0, 0, 0, ch, [[0, 0], [0.06, 1], [0.98, 1], [1, 0]]); o2.fillRect(0, 0, cw, ch);
      o2.globalCompositeOperation = 'source-over';
      rx.drawImage(oc, ox, oy, dw, dh);
    } else {
      rx.drawImage(im, sx, sy, sw, sh, ox, oy, dw, dh);
      /* blend all four edges of the picture into the page colour */
      const e = Math.min(60, dw * 0.08);
      rx.fillStyle = fade(0, oy, 0, oy + e, rgb, clear); rx.fillRect(ox, oy, dw, e);
      rx.fillStyle = fade(0, oy + dh - e, 0, oy + dh, clear, rgb); rx.fillRect(ox, oy + dh - e, dw, e);
      rx.fillStyle = fade(ox, 0, ox + e * 1.6, 0, rgb, clear); rx.fillRect(ox, oy, e * 1.6, dh);
      rx.fillStyle = fade(ox + dw - e, 0, ox + dw, 0, clear, rgb); rx.fillRect(ox + dw - e, oy, e, dh);
    }
    if (!phone) {
      /* keep the text side calm if the smoke drifts under it */
      const tr = document.querySelector('.steps').getBoundingClientRect().right + 30;
      if (ox < tr) { rx.fillStyle = fade(ox, 0, tr + 60, 0, rgb, clear); rx.globalAlpha = 0.9; rx.fillRect(ox, oy, tr + 60 - ox, dh); rx.globalAlpha = 1; }
    }
  };
  sizeRk(); addEventListener('resize', sizeRk);
  addEventListener('scroll', () => requestAnimationFrame(() => drawRocket(false)), { passive: true });

  /* service videos: play muted only while on screen; still poster for reduced motion */
  const lvs = [...document.querySelectorAll('video.lv')];
  if (!reduce && 'IntersectionObserver' in window) {
    const vo = new IntersectionObserver(list => list.forEach(en => {
      const v = en.target;
      if (en.isIntersecting) {
        v.preload = 'auto';
        const st = +v.dataset.start || 0;   /* staggered start so tiles in a row don't loop in sync */
        if (st && !v.dataset.went) { v.dataset.went = 1; if (v.readyState >= 1) v.currentTime = st; else v.addEventListener('loadedmetadata', () => { v.currentTime = st; }, { once: true }); }
        const pr = v.play(); if (pr) pr.catch(() => {});
      } else v.pause();
    }), { threshold: 0.35 });
    lvs.forEach(v => vo.observe(v));
  }

  /* work tiles: tap or click opens the picture or video full screen */
  const lb = document.getElementById('lb'), lbc = document.getElementById('lbc'), lbx = document.getElementById('lbx');
  let lbFrom = null;
  const lbClose = () => { lb.classList.remove('on'); lb.setAttribute('aria-hidden', 'true'); lbc.innerHTML = ''; document.documentElement.style.overflow = ''; if (lbFrom) lbFrom.focus(); };
  const lbOpen = tile => {
    const m = tile.querySelector('img,video'); if (!m) return;
    lbFrom = tile;
    const c = m.cloneNode(true);
    c.removeAttribute('loading'); c.removeAttribute('class'); c.removeAttribute('data-start'); c.removeAttribute('data-went'); if (c.dataset.full) { c.src = c.dataset.full; c.removeAttribute('data-full'); }
    if (c.tagName === 'VIDEO') { c.muted = true; c.setAttribute('muted', ''); c.setAttribute('controlslist', 'nodownload noplaybackrate noremoteplayback'); c.disablePictureInPicture = true; c.loop = true; c.playsInline = true; c.preload = 'auto'; c.controls = true; }
    lbc.innerHTML = ''; lbc.appendChild(c);
    if (c.tagName === 'VIDEO') { c.currentTime = 0; const pr = c.play(); if (pr) pr.catch(() => {}); }
    lb.classList.add('on'); lb.setAttribute('aria-hidden', 'false'); document.documentElement.style.overflow = 'hidden'; lbx.focus();
  };
  document.querySelectorAll('.tile').forEach(t => {
    if (!t.querySelector('img,video')) return;
    t.classList.add('zoom'); t.tabIndex = 0; t.setAttribute('role', 'button');
    const m = t.querySelector('img,video'); t.setAttribute('aria-label', 'Open larger: ' + (m.getAttribute('alt') || m.getAttribute('aria-label') || 'work sample'));
    t.addEventListener('click', () => lbOpen(t));
    t.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lbOpen(t); } });
  });
  lbx.addEventListener('click', lbClose);
  document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('video')) e.preventDefault(); });
  lb.addEventListener('click', e => { if (e.target === lb || e.target === lbc) lbClose(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('on')) lbClose(); });

  /* service carousels: arrows and dots under each service's text */
  document.querySelectorAll('.srow').forEach(row => {
    const tr = row.querySelector('.tiles'), tx = row.querySelector('.stx'); if (!tr || !tx) return;
    const n = tr.children.length, arrow = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '"/></svg>';
    const nav = document.createElement('div'); nav.className = 'cnav';
    const h = tx.querySelector('h4'), nm = h ? h.textContent.trim() : 'work';
    nav.innerHTML = '<button type="button" class="cnb" aria-label="Previous ' + nm + ' example">' + arrow(-1) + '</button><button type="button" class="cnb" aria-label="Next ' + nm + ' example">' + arrow(1) + '</button><span class="cdots" aria-hidden="true">' + '<i></i>'.repeat(n) + '</span>';
    tx.appendChild(nav);
    const [pb, nb] = nav.querySelectorAll('.cnb'), dts = [...nav.querySelectorAll('.cdots i')];
    const step = () => { const t = tr.children[0]; return t ? t.getBoundingClientRect().width + parseFloat(getComputedStyle(tr).columnGap || 16) : 300; };
    const upd = () => {
      const max = tr.scrollWidth - tr.clientWidth, x = tr.scrollLeft;
      pb.disabled = x < 4; nb.disabled = x > max - 4;
      const i = max <= 4 ? 0 : (x > max - 4 ? n - 1 : Math.round(x / step()));
      dts.forEach((d, k) => d.classList.toggle('on', k === Math.min(n - 1, i)));
    };
    pb.addEventListener('click', () => tr.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
    nb.addEventListener('click', () => tr.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
    tr.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
    addEventListener('resize', upd); upd();
  });

  /* faq: one answer open at a time */
  const qas = [...document.querySelectorAll('.qa')];
  qas.forEach(qa => qa.querySelector('.qb').addEventListener('click', () => {
    const open = !qa.classList.contains('on');
    qas.forEach(x => { const on = x === qa && open; x.classList.toggle('on', on); x.querySelector('.qb').setAttribute('aria-expanded', String(on)); x.querySelector('.qbody').hidden = !on; });
  }));


  /* full-screen pages: #book (booking form), #privacy, #terms. Close with the cross, Esc, Back or the browser's back */
  const bk = document.getElementById('bk'), lf = document.getElementById('lf'), lfok = document.getElementById('lfok'), lferr = document.getElementById('lferr'), lfb = document.getElementById('lfb');
  const PAGES = { '#book': bk, '#privacy': document.getElementById('pv'), '#terms': document.getElementById('tm') };
  const edBox = document.getElementById('ed');
  let pgFrom = null, pgCur = null;
  const pgOpen = el => {
    if (pgCur === el) return;
    if (!pgCur) pgFrom = document.activeElement;
    Object.values(PAGES).forEach(x => { if (x !== el) { x.classList.remove('on'); x.hidden = true; x.setAttribute('aria-hidden', 'true'); } });
    pgCur = el; el.hidden = false; el.setAttribute('aria-hidden', 'false'); el.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden'; edBox.style.display = 'none';
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on')));
    const f = el === bk && lf.hidden ? lfok : el.querySelector('.bkh'); if (f) f.focus({ preventScroll: true });
  };
  const pgShut = () => {
    if (!pgCur) return;
    const el = pgCur; pgCur = null;
    el.classList.remove('on'); el.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = ''; edBox.style.display = '';
    setTimeout(() => { if (pgCur !== el) el.hidden = true; }, reduce ? 0 : 320);
    if (pgFrom && pgFrom.focus) pgFrom.focus({ preventScroll: true });
  };
  const pgSync = () => { const el = PAGES[location.hash]; el ? pgOpen(el) : pgShut(); };
  const pgClose = () => {
    if (PAGES[location.hash]) {
      const h = location.hash;
      try { history.back(); } catch (e) {}
      setTimeout(() => { if (location.hash === h) { location.hash = ''; pgSync(); } }, 250);
    } else pgShut();
  };
  addEventListener('hashchange', pgSync);
  document.querySelectorAll('a[href="#book"],a[href="#privacy"],a[href="#terms"]').forEach(a => a.addEventListener('click', e => {
    if (location.hash === a.getAttribute('href')) { e.preventDefault(); pgOpen(PAGES[location.hash]); }
  }));
  document.querySelectorAll('.bk .bkx, .bk .bkback').forEach(btn => btn.addEventListener('click', pgClose));
  addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !pgCur) return;
    const op = pgCur.querySelector('.dd.open'); if (op) { ddSet(op, false); op.querySelector('.ddb').focus(); return; }
    pgClose();
  });
  pgSync();

  /* tick-box dropdowns: the box shows what was picked */
  const ddSet = (dd, open) => { dd.classList.toggle('open', open); dd.querySelector('.ddb').setAttribute('aria-expanded', String(open)); dd.querySelector('.ddp').hidden = !open; };
  const ddText = dd => {
    const v = [...dd.querySelectorAll('input:checked')].map(x => x.value), b = dd.querySelector('.ddb');
    dd.querySelector('.ddv').textContent = v.length ? v.join(', ') : 'Choose'; b.classList.toggle('empty', !v.length);
  };
  lf.querySelectorAll('select').forEach(x => { const f = () => x.classList.toggle('empty', !x.value); f(); x.addEventListener('change', f); });
  const dds = [...document.querySelectorAll('.dd')];
  dds.forEach(dd => {
    ddText(dd);
    dd.querySelector('.ddb').addEventListener('click', () => { const o = !dd.classList.contains('open'); dds.forEach(x => ddSet(x, false)); ddSet(dd, o); });
    dd.querySelector('.ddd').addEventListener('click', () => { ddSet(dd, false); dd.querySelector('.ddb').focus(); });
    dd.querySelectorAll('input').forEach(i => i.addEventListener('change', () => ddText(dd)));
  });
  document.addEventListener('click', e => { dds.forEach(dd => { if (dd.classList.contains('open') && !dd.contains(e.target)) ddSet(dd, false); }); });

  /* sending: the answers go to hello@launchkite.in (Web3Forms), then the page shows the booking link */
  const WA = 'https://wa.me/918160561980?text=Hi%20Swathi%2C%20I%27d%20like%20a%20free%20growth%20call%20for%20my%20brand.';
  const val = n => (lf.elements[n] && lf.elements[n].value || '').trim();
  const picked = n => [...lf.querySelectorAll('input[name="' + n + '"]:checked')].map(x => x.value).join(', ');
  const showErr = html => { lferr.innerHTML = html; lferr.hidden = false; };
  lf.querySelectorAll('input,textarea,select').forEach(el => ['input', 'change'].forEach(t => el.addEventListener(t, () => el.removeAttribute('aria-invalid'))));
  lf.addEventListener('submit', async ev => {
    ev.preventDefault();
    lferr.hidden = true; dds.forEach(x => ddSet(x, false));
    const miss = []; let first = null;
    [['name', 'your name'], ['brand', 'brand name'], ['sell', 'what you sell'], ['email', 'email']].forEach(([n, l]) => {
      const el = lf.elements[n], v = (el.value || '').trim();
      const bad = !v || (n === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
      if (bad) { el.setAttribute('aria-invalid', 'true'); miss.push(n === 'email' && v ? 'a valid email' : l); first = first || el; }
      else el.removeAttribute('aria-invalid');
    });
    if (miss.length) { showErr('Please add ' + miss.join(', ').replace(/, ([^,]*)$/, ' and $1') + '.'); first.focus(); return; }
    if (lf.elements.botcheck.checked) return;
    const brand = val('brand');
    const data = {
      access_key: '7bb07e81-31d0-4054-9994-01ebeccb04c1',
      subject: 'New growth call enquiry: ' + brand,
      from_name: 'Launchkite website',
      replyto: val('email'),
      'Name': val('name'), 'Brand': brand, 'Instagram / website': val('link') || '-',
      'What they sell': val('sell'), 'Needs help with': picked('help') || '-',
      'Biggest problems': picked('problem') || '-', 'Where they are with marketing': val('stage') || '-',
      'Email': val('email'), 'WhatsApp': val('whatsapp') || '-', 'Note': val('note') || '-'
    };
    lfb.disabled = true; const lbl = lfb.innerHTML; lfb.textContent = 'Sending…';
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.success === false) throw new Error('send failed');
      const nm = val('name').split(/\s+/)[0];
      document.getElementById('lfkt').textContent = 'Thanks' + (nm ? ', ' + nm : '') + '! Your details are with us.';
      if (window.fbq) fbq('track', 'Lead'); /* Meta Pixel: a booking form was sent */
      lf.hidden = true; lfok.hidden = false; bk.scrollTop = 0; lfok.focus();
    } catch (e) {
      showErr('Sorry, that didn\'t go through. Please try again, or write to <a href="mailto:hello@launchkite.in">hello@launchkite.in</a> or <a href="' + WA + '" target="_blank" rel="noopener">WhatsApp us</a>.');
      lfb.disabled = false; lfb.innerHTML = lbl;
    }
  });

  /* ending: glow rises and the switch turns on as you arrive */
  const endEl = document.getElementById('contact'), eglow = document.getElementById('eglow'), tg = document.getElementById('tg');
  const endFx = () => {
    const r = endEl.getBoundingClientRect(), H = innerHeight;
    const t = Math.min(1, Math.max(0, (H - r.top) / (H * 0.9)));
    eglow.style.opacity = reduce ? 1 : t.toFixed(3);
    tg.classList.toggle('on', reduce || t > 0.45);
  };
  addEventListener('scroll', () => requestAnimationFrame(endFx), { passive: true });
  addEventListener('resize', endFx); endFx();

  /* the ribbon is drawn once, and again only when the window or theme changes */
  const paintAir = () => { sizeAir(); drawAir(0); };
  paintAir(); addEventListener('resize', paintAir);
  addEventListener('scroll', () => { hint.style.opacity = scrollY > 30 ? 0 : 1; }, { passive: true });

  addEventListener('resize', () => { fitName(); layout(); });
  const go = () => { drawLogo(); fitName(); layout(); paintAir(); setTimeout(paintAir, 1200); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
  kite.addEventListener('load', layout);
  go(); opening();
}
