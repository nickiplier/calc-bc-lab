/* Interactive diagrams for Calc BC Lab lessons. window.VIZ[name](hostElement) draws one into the host. */
window.VIZ = (() => {
  let uid = 0;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = (v, d = 4) => (Math.abs(v) < 1e-12 ? 0 : v).toFixed(d);
  const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };

  function frame(host, tall) {
    host.innerHTML = '<div class="vzfig' + (tall ? ' tall' : '') + '"><svg role="img"></svg></div><div class="vzc"></div><p class="vzr" aria-live="polite"></p>';
    const svg = host.querySelector('svg');
    return { svg, ctrl: host.querySelector('.vzc'), out: host.querySelector('.vzr') };
  }
  // Scale from data units to pixels. eq=true keeps one unit the same size on both axes.
  function scale(svg, xr, yr, eq, pad = 30) {
    const W = svg.clientWidth || 600, H = svg.clientHeight || 340;
    let sx = (W - 2 * pad) / (xr[1] - xr[0]), sy = (H - 2 * pad) / (yr[1] - yr[0]), ox = pad, oy = pad;
    if (eq) { const s = Math.min(sx, sy); ox += ((W - 2 * pad) - s * (xr[1] - xr[0])) / 2; oy += ((H - 2 * pad) - s * (yr[1] - yr[0])) / 2; sx = sy = s; }
    const X = x => ox + (x - xr[0]) * sx, Y = y => H - oy - (y - yr[0]) * sy;
    return { W, H, xr, yr, X, Y, sx, sy, ix: px => xr[0] + (px - ox) / sx, iy: py => yr[0] + (H - oy - py) / sy, narrow: W < 520 };
  }
  function path(S, f, a, b, n = 400) {
    const span = S.yr[1] - S.yr[0]; let d = '', pen = false;
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n, y = f(x);
      if (!isFinite(y) || y > S.yr[1] + span || y < S.yr[0] - span) { pen = false; continue; }
      d += (pen ? 'L' : 'M') + S.X(x).toFixed(1) + ' ' + S.Y(y).toFixed(1); pen = true;
    }
    return d;
  }
  function nice(r) { const p = Math.pow(10, Math.floor(Math.log10(r))), m = r / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
  function axes(S) {
    let s = '';
    const xs = nice((S.xr[1] - S.xr[0]) / (S.W / 90)), ys = nice((S.yr[1] - S.yr[0]) / (S.H / 60));
    const y0 = S.yr[0] <= 0 && S.yr[1] >= 0 ? 0 : S.yr[0], x0 = S.xr[0] <= 0 && S.xr[1] >= 0 ? 0 : S.xr[0];
    s += `<line class="vz-ax" x1="${S.X(S.xr[0])}" x2="${S.X(S.xr[1])}" y1="${S.Y(y0)}" y2="${S.Y(y0)}"/>`;
    s += `<line class="vz-ax" y1="${S.Y(S.yr[0])}" y2="${S.Y(S.yr[1])}" x1="${S.X(x0)}" x2="${S.X(x0)}"/>`;
    if (!S.narrow) {
      for (let x = Math.ceil(S.xr[0] / xs) * xs; x <= S.xr[1] + 1e-9; x += xs) if (Math.abs(x - x0) > 1e-9)
        s += `<text class="vz-t" x="${S.X(x)}" y="${S.Y(y0) + 15}" text-anchor="middle">${+x.toFixed(6)}</text>`;
      for (let y = Math.ceil(S.yr[0] / ys) * ys; y <= S.yr[1] + 1e-9; y += ys) if (Math.abs(y - y0) > 1e-9)
        s += `<text class="vz-t" x="${S.X(x0) - 6}" y="${S.Y(y) + 4}" text-anchor="end">${+y.toFixed(6)}</text>`;
    }
    return s;
  }
  function slider(ctrl, label, min, max, step, val, fn) {
    const id = 'vz' + (++uid), w = document.createElement('div');
    w.className = 'vzs';
    w.innerHTML = `<label for="${id}">${label} <b></b></label><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}">`;
    const inp = w.querySelector('input'), b = w.querySelector('b');
    inp.addEventListener('input', () => fn(+inp.value));
    ctrl.appendChild(w);
    return { inp, show: t => { b.textContent = t; inp.setAttribute('aria-valuetext', String(t).replace(/^=\s*/, '')); }, set: v => { inp.value = v; fn(+v); } };
  }
  function button(ctrl, label, fn) { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = fn; ctrl.appendChild(b); return b; }
  function select(ctrl, label, opts, fn) {
    const id = 'vz' + (++uid), w = document.createElement('div'); w.className = 'vzs';
    w.innerHTML = `<label for="${id}">${label}</label><select id="${id}">${opts.map((o, i) => `<option value="${i}">${o}</option>`).join('')}</select>`;
    const s = w.querySelector('select'); s.onchange = () => fn(+s.value); ctrl.appendChild(w); return s;
  }
  function check(ctrl, label, fn) {
    const id = 'vz' + (++uid), w = document.createElement('label'); w.className = 'vzk'; w.htmlFor = id;
    w.innerHTML = `<input id="${id}" type="checkbox"> ${label}`; const c = w.querySelector('input'); c.onchange = () => fn(c.checked); ctrl.appendChild(w); return c;
  }
  // Animate a slider from a to b over ms; stops if the diagram leaves the page.
  function play(host, sl, a, b, ms) {
    if (RM) { sl.set(b); return; }
    const t0 = performance.now();
    const step = t => { if (!host.isConnected) return; const k = Math.min(1, (t - t0) / ms); sl.set(a + (b - a) * k); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function watch(svg, draw) { const ro = new ResizeObserver(() => draw()); ro.observe(svg); }
  const dot = (S, x, y, cls = 'vz-pt', r = 5) => `<circle class="${cls}" cx="${S.X(x)}" cy="${S.Y(y)}" r="${r}"/>`;
  const line = (S, x1, y1, x2, y2, cls) => `<line class="${cls}" x1="${S.X(x1)}" y1="${S.Y(y1)}" x2="${S.X(x2)}" y2="${S.Y(y2)}"/>`;
  const lab = (x, y, t, anchor = 'start', cls = 'vz-lab') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;

  /* Unit 1: approaching a hole */
  function limit(host) {
    const { svg, ctrl, out } = frame(host);
    const f = x => x * x + 3 * x + 9; let k = 30;
    const H = () => 2 * Math.pow(10, -3 * k / 100);
    const draw = () => {
      const S = scale(svg, [0, 5], [0, 50]), h = H();
      let s = axes(S) + `<path class="vz-f" d="${path(S, f, 0, 5)}"/>`;
      for (const x of [3 - h, 3 + h]) s += line(S, x, 0, x, f(x), 'vz-g') + line(S, 0, f(x), x, f(x), 'vz-g') + dot(S, x, f(x));
      s += dot(S, 3, 27, 'vz-hole', 6) + lab(S.X(3) + 10, S.Y(27) - 10, 'hole at x = 3');
      svg.innerHTML = s;
      sl.show('= ' + fmt(h, h < 0.01 ? 4 : 3));
      out.textContent = `f(3 − h) = ${fmt(f(3 - h))}   ·   f(3 + h) = ${fmt(f(3 + h))}   ·   both close in on 27, though f(3) is undefined`;
    };
    const sl = slider(ctrl, 'h', 0, 100, 1, k, v => { k = v; draw(); });
    button(ctrl, 'Play', () => play(host, sl, 0, 100, 3000));
    watch(svg, draw);
  }

  /* Unit 2: secants become the tangent */
  function secant(host) {
    const { svg, ctrl, out } = frame(host);
    const f = x => 0.15 * x ** 3 - x * x + 1.5 * x + 3, fp = x => 0.45 * x * x - 2 * x + 1.5;
    let a = 1.5, k = 0;
    const H = () => 2.5 * Math.pow(10, -3 * k / 100);
    const draw = () => {
      const S = scale(svg, [0, 6], [0, 9]), h = H(), m = (f(a + h) - f(a)) / h, t = fp(a);
      let s = axes(S) + `<path class="vz-f" d="${path(S, f, 0, 6)}"/>`;
      s += line(S, 0, f(a) - t * a, 6, f(a) + t * (6 - a), 'vz-g');
      s += line(S, 0, f(a) - m * a, 6, f(a) + m * (6 - a), 'vz-s');
      s += dot(S, a, f(a), 'vz-pt') + dot(S, a + h, f(a + h), 'vz-pt2');
      s += lab(S.X(a) - 8, S.Y(f(a)) + 22, 'a', 'end');
      svg.innerHTML = s;
      sa.show('= ' + a.toFixed(2)); sh.show('= ' + fmt(h, 4));
      out.textContent = `Secant slope = ${fmt(m)}   ·   tangent slope f′(a) = ${fmt(t)}   ·   gap = ${fmt(Math.abs(m - t))}   (solid = secant, dashed = tangent)`;
    };
    const sa = slider(ctrl, 'a', 0.5, 4.5, 0.05, a, v => { a = v; draw(); });
    const sh = slider(ctrl, 'h', 0, 100, 1, k, v => { k = v; draw(); });
    button(ctrl, 'Play', () => play(host, sh, 0, 100, 3500));
    watch(svg, draw);
  }

  /* Unit 3: chain rule as two stretches */
  function chain(host) {
    const { svg, ctrl, out } = frame(host);
    let x = 1.2, k = 20;
    const DX = () => 0.5 * Math.pow(10, -1.5 * k / 100);
    const draw = () => {
      const W = svg.clientWidth || 600, Hh = svg.clientHeight || 340, padL = W < 520 ? 16 : 90, padR = 20;
      const lo = -1.2, hi = 6.6, P = v => padL + (v - lo) / (hi - lo) * (W - padL - padR);
      const dx = DX(), u = x * x, du = (x + dx) ** 2 - u, y = Math.sin(u), dy = Math.sin(u + du) - y;
      const rows = [[Hh * 0.18, 'x', x, x + dx], [Hh * 0.5, 'u = x²', u, u + du], [Hh * 0.82, 'y = sin u', y, y + dy]];
      let s = '';
      s += `<polygon class="vz-band" points="${P(x)},${rows[0][0]} ${P(x + dx)},${rows[0][0]} ${P(u + du)},${rows[1][0]} ${P(u)},${rows[1][0]}"/>`;
      s += `<polygon class="vz-band" points="${P(u)},${rows[1][0]} ${P(u + du)},${rows[1][0]} ${P(y + dy)},${rows[2][0]} ${P(y)},${rows[2][0]}"/>`;
      for (const [yy, name, a, b] of rows) {
        s += `<line class="vz-ax" x1="${P(lo)}" x2="${P(hi)}" y1="${yy}" y2="${yy}"/>`;
        for (let t = -1; t <= 6; t++) s += `<line class="vz-ax" x1="${P(t)}" x2="${P(t)}" y1="${yy - 4}" y2="${yy + 4}"/>` + `<text class="vz-t" x="${P(t)}" y="${yy + 18}" text-anchor="middle">${t}</text>`;
        const L = Math.min(P(a), P(b)), R = Math.max(P(a), P(b));
        s += `<rect class="vz-hl" x="${L}" y="${yy - 7}" width="${Math.max(2, R - L)}" height="14" rx="3"/>`;
        if (W >= 520) s += lab(10, yy + 5, name);
        else s += lab(P(hi), yy - 12, name, 'end');
      }
      svg.innerHTML = s;
      sx.show('= ' + x.toFixed(2)); sd.show('= ' + fmt(dx, 4));
      out.textContent = `Stretch 1: Δu/Δx = ${fmt(du / dx, 3)} (g′(x) = 2x = ${fmt(2 * x, 3)})   ·   Stretch 2: Δy/Δu = ${fmt(dy / du, 3)} (f′(u) = cos u = ${fmt(Math.cos(u), 3)})   ·   Product = ${fmt((du / dx) * (dy / du), 3)} = Δy/Δx`;
    };
    const sx = slider(ctrl, 'x', 0.2, 2.4, 0.01, x, v => { x = v; draw(); });
    const sd = slider(ctrl, 'Δx', 0, 100, 1, k, v => { k = v; draw(); });
    watch(svg, draw);
  }

  /* Unit 4: sliding ladder */
  function ladder(host) {
    const { svg, ctrl, out } = frame(host);
    let x = 3;
    const draw = () => {
      const S = scale(svg, [-1.2, 11], [-0.8, 10.8], true), y = Math.sqrt(100 - x * x), dydt = -x / y;
      let s = `<defs><marker id="ar${uid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="vz-arw"/></marker></defs>`;
      s += line(S, 0, 0, 10.8, 0, 'vz-wall') + line(S, 0, 0, 0, 10.6, 'vz-wall');
      s += line(S, x, 0, 0, y, 'vz-ladder');
      const L = Math.min(3, Math.abs(dydt));
      s += `<line class="vz-vel" x1="${S.X(x)}" y1="${S.Y(-0.35)}" x2="${S.X(x + 1)}" y2="${S.Y(-0.35)}" marker-end="url(#ar${uid})"/>`;
      s += `<line class="vz-vel" x1="${S.X(0.35)}" y1="${S.Y(y)}" x2="${S.X(0.35)}" y2="${S.Y(y - L)}" marker-end="url(#ar${uid})"/>`;
      s += dot(S, x, 0) + dot(S, 0, y);
      s += lab(S.X(x / 2) + 6, S.Y(-0.1) - 6, 'x = ' + x.toFixed(2)) + lab(S.X(0.6), S.Y(y / 2), 'y = ' + y.toFixed(2));
      svg.innerHTML = s;
      sl.show(`= ${x.toFixed(2)} ft (t = ${(x - 1).toFixed(2)} s)`);
      out.textContent = `dx/dt = 1 ft/s (constant)   ·   dy/dt = −x/y = ${fmt(dydt, 3)} ft/s   ·   the top falls ${Math.abs(dydt) > 1 ? 'faster' : 'slower'} than the base slides`;
    };
    const sl = slider(ctrl, 'Base distance x', 1, 9.9, 0.01, x, v => { x = v; draw(); });
    button(ctrl, 'Play', () => play(host, sl, 1, 9.9, 6000));
    watch(svg, draw);
  }

  /* Unit 5: Mean Value Theorem */
  function mvt(host) {
    const { svg, ctrl, out } = frame(host);
    const f = x => 2 + Math.sin(x) + 0.3 * x, fp = x => Math.cos(x) + 0.3, a = 0.5, b = 5.5;
    const m = (f(b) - f(a)) / (b - a), c1 = Math.acos(m - 0.3), c2 = 2 * Math.PI - c1;
    let c = 3, show = false;
    const draw = () => {
      const S = scale(svg, [0, 6], [1, 4.5]), t = fp(c), par = Math.abs(t - m) < 0.03;
      let s = axes(S) + `<path class="vz-f" d="${path(S, f, 0, 6)}"/>`;
      s += line(S, a, f(a), b, f(b), 'vz-s') + dot(S, a, f(a), 'vz-pt2') + dot(S, b, f(b), 'vz-pt2');
      s += line(S, c - 2, f(c) - 2 * t, c + 2, f(c) + 2 * t, par ? 'vz-okl' : 'vz-g') + dot(S, c, f(c), par ? 'vz-okp' : 'vz-pt', 6);
      s += lab(S.X(a), S.Y(f(a)) + 22, 'a', 'middle') + lab(S.X(b), S.Y(f(b)) + 22, 'b', 'middle');
      if (show) for (const cc of [c1, c2]) s += line(S, cc, 1, cc, f(cc), 'vz-g') + lab(S.X(cc), S.Y(1) - 6, 'c', 'middle');
      svg.innerHTML = s;
      sl.show('= ' + c.toFixed(2));
      out.textContent = `Secant slope (average rate) = ${fmt(m, 3)}   ·   tangent slope f′(c) = ${fmt(t, 3)}   ·   ${par ? 'Parallel! This c works.' : 'Not parallel yet.'}`;
    };
    const sl = slider(ctrl, 'c', a, b, 0.01, c, v => { c = v; draw(); });
    check(ctrl, 'Show the MVT points', v => { show = v; draw(); });
    watch(svg, draw);
  }

  /* Unit 6: Riemann sums */
  function riemann(host) {
    const { svg, ctrl, out } = frame(host);
    const f = x => 2 + Math.sin(x), A = 0, B = 6, exact = 13 - Math.cos(6);
    let n = 6, meth = 0;
    const draw = () => {
      const S = scale(svg, [0, 6.3], [0, 3.3]), dx = (B - A) / n; let s = '', sum = 0;
      for (let i = 0; i < n; i++) {
        const l = A + i * dx, r = l + dx;
        if (meth === 3) { s += `<polygon class="vz-hl" points="${S.X(l)},${S.Y(0)} ${S.X(l)},${S.Y(f(l))} ${S.X(r)},${S.Y(f(r))} ${S.X(r)},${S.Y(0)}"/>`; sum += (f(l) + f(r)) / 2 * dx; continue; }
        const h = f(meth === 0 ? l : meth === 1 ? r : (l + r) / 2); sum += h * dx;
        s += `<rect class="vz-hl" x="${S.X(l)}" y="${S.Y(h)}" width="${Math.max(0.5, S.X(r) - S.X(l))}" height="${S.Y(0) - S.Y(h)}"/>`;
      }
      svg.innerHTML = axes(S) + s + `<path class="vz-f" d="${path(S, f, 0, 6.3)}"/>`;
      sl.show('= ' + n);
      out.textContent = `Sum = ${fmt(sum)}   ·   exact = ${fmt(exact)}   ·   error = ${fmt(sum - exact)}`;
    };
    const sl = slider(ctrl, 'Rectangles n', 1, 60, 1, n, v => { n = v; draw(); });
    select(ctrl, 'Method', ['Left', 'Right', 'Midpoint', 'Trapezoid'], v => { meth = v; draw(); });
    button(ctrl, 'Play', () => play(host, sl, 1, 60, 4000));
    watch(svg, draw);
  }

  /* Unit 7: slope field, solution and Euler */
  function slope(host) {
    const { svg, ctrl, out } = frame(host, true);
    const EQ = [
      { f: (x, y) => x - y, xr: [-4, 4], yr: [-4, 4], p: [-3, 2], n: 'dy/dx = x − y' },
      { f: (x, y) => 0.8 * y * (1 - y / 4), xr: [-1, 7], yr: [-1, 6], p: [0, 0.4], n: 'dy/dx = 0.8y(1 − y/4)  (logistic, L = 4)' },
      { f: (x, y) => -x * y, xr: [-3, 3], yr: [-3, 3], p: [-2, 0.3], n: 'dy/dx = −xy' }];
    let e = 0, p = EQ[0].p.slice(), eul = false, hs = 0.5, S;
    const rk = (x, y, h, F) => { const k1 = F(x, y), k2 = F(x + h / 2, y + h * k1 / 2), k3 = F(x + h / 2, y + h * k2 / 2), k4 = F(x + h, y + h * k3); return y + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6; };
    const draw = () => {
      const E = EQ[e]; S = scale(svg, E.xr, E.yr); let s = axes(S);
      const cols = S.narrow ? 13 : 19, rows = Math.round(cols * (S.H / S.W)) + 1, cw = (S.W - 60) / cols;
      for (let i = 0; i <= cols; i++) for (let j = 0; j <= rows; j++) {
        const x = E.xr[0] + (E.xr[1] - E.xr[0]) * i / cols, y = E.yr[0] + (E.yr[1] - E.yr[0]) * j / rows, m = E.f(x, y);
        let vx = S.sx, vy = -m * S.sy; const L = Math.hypot(vx, vy), r = cw * 0.32; vx *= r / L; vy *= r / L;
        s += `<line class="vz-fld" x1="${S.X(x) - vx}" y1="${S.Y(y) - vy}" x2="${S.X(x) + vx}" y2="${S.Y(y) + vy}"/>`;
      }
      const span = E.yr[1] - E.yr[0];
      for (const dir of [1, -1]) {
        let x = p[0], y = p[1], d = `M${S.X(x)} ${S.Y(y)}`; const h = 0.01 * dir;
        while (x * dir < E.xr[dir > 0 ? 1 : 0] * dir && y > E.yr[0] - span && y < E.yr[1] + span) { y = rk(x, y, h, E.f); x += h; d += `L${S.X(x).toFixed(1)} ${S.Y(y).toFixed(1)}`; }
        s += `<path class="vz-f" d="${d}"/>`;
      }
      let msg = `Start (${p[0].toFixed(2)}, ${p[1].toFixed(2)}). Click or tap the field to move it.`;
      if (eul) {
        let x = p[0], y = p[1], d = `M${S.X(x)} ${S.Y(y)}`, dots = '', yt = p[1], xt = p[0];
        const xEnd = Math.min(E.xr[1], p[0] + 4);
        while (x + hs <= xEnd + 1e-9 && Math.abs(y) < 1e3) { y += hs * E.f(x, y); x += hs; d += `L${S.X(x)} ${S.Y(y)}`; dots += dot(S, x, y, 'vz-pt2', 3.5); }
        while (xt < x - 1e-9) { const h = Math.min(0.001, x - xt); yt = rk(xt, yt, h, E.f); xt += h; }
        s += `<path class="vz-eul" d="${d}"/>` + dots;
        msg += `   Euler (step ${hs}) reaches y ≈ ${fmt(y, 3)} at x = ${fmt(x, 2)}; the true solution is ${fmt(yt, 3)}.`;
      }
      svg.innerHTML = s + dot(S, p[0], p[1], 'vz-pt', 6);
      out.textContent = msg;
    };
    select(ctrl, 'Equation', EQ.map(q => q.n), v => { e = v; p = EQ[v].p.slice(); draw(); });
    check(ctrl, "Euler's method", v => { eul = v; draw(); });
    select(ctrl, 'Step', ['0.5', '1', '0.25', '0.1'], v => { hs = [0.5, 1, 0.25, 0.1][v]; draw(); });
    svg.style.cursor = 'crosshair';
    svg.addEventListener('click', ev => { const r = svg.getBoundingClientRect(); p = [S.ix(ev.clientX - r.left), S.iy(ev.clientY - r.top)]; draw(); });
    watch(svg, draw);
  }

  /* Unit 8: disk method */
  function disks(host) {
    const { svg, ctrl, out } = frame(host);
    const f = Math.sqrt; let n = 8;
    const draw = () => {
      const S = scale(svg, [-0.3, 4.4], [-2.4, 2.4]), dx = 4 / n; let s = axes(S), sum = 0;
      for (let i = 0; i < n; i++) {
        const l = i * dx, r = f(l); sum += Math.PI * r * r * dx;
        if (r <= 0) continue;
        s += `<rect class="vz-hl" x="${S.X(l)}" y="${S.Y(r)}" width="${Math.max(0.5, S.X(l + dx) - S.X(l))}" height="${S.Y(-r) - S.Y(r)}"/>`;
        s += `<ellipse class="vz-disk" cx="${S.X(l + dx)}" cy="${S.Y(0)}" rx="${Math.max(1.5, (S.Y(-r) - S.Y(r)) * 0.12)}" ry="${(S.Y(-r) - S.Y(r)) / 2}"/>`;
      }
      s += `<path class="vz-f" d="${path(S, f, 0, 4)}"/><path class="vz-f" d="${path(S, x => -f(x), 0, 4)}"/>`;
      svg.innerHTML = s; sl.show('= ' + n);
      out.textContent = `Sum of ${n} disk volumes = ${fmt(sum, 3)}   ·   exact 8π = ${fmt(8 * Math.PI, 3)}   ·   error = ${fmt(sum - 8 * Math.PI, 3)}`;
    };
    const sl = slider(ctrl, 'Disks n', 1, 40, 1, n, v => { n = v; draw(); });
    button(ctrl, 'Play', () => play(host, sl, 1, 40, 4000));
    watch(svg, draw);
  }

  /* Unit 9: polar area by wedges */
  function polar(host) {
    const { svg, ctrl, out } = frame(host);
    const R = t => 1 + Math.cos(t), exact = b => 0.5 * (1.5 * b + 2 * Math.sin(b) + Math.sin(2 * b) / 4);
    let beta = 2.2, n = 24;
    const draw = () => {
      const S = scale(svg, [-0.5, 2.2], [-1.45, 1.45], true), dt = 2 * Math.PI / n; let s = axes(S), sum = 0;
      for (let k = 0; k * dt < beta - 1e-9; k++) {
        const a = k * dt, b = Math.min((k + 1) * dt, beta), r = R((a + b) / 2); sum += 0.5 * r * r * (b - a);
        const pr = r * S.sx;
        s += `<path class="vz-hl" d="M${S.X(0)} ${S.Y(0)}L${S.X(r * Math.cos(a))} ${S.Y(r * Math.sin(a))}A${pr} ${pr} 0 0 0 ${S.X(r * Math.cos(b))} ${S.Y(r * Math.sin(b))}Z"/>`;
      }
      let d = ''; for (let i = 0; i <= 360; i++) { const t = i / 360 * 2 * Math.PI, r = R(t); d += (i ? 'L' : 'M') + S.X(r * Math.cos(t)).toFixed(1) + ' ' + S.Y(r * Math.sin(t)).toFixed(1); }
      s += `<path class="vz-f" d="${d}"/>` + line(S, 0, 0, 2.1 * Math.cos(beta), 2.1 * Math.sin(beta), 'vz-g') + dot(S, 0, 0, 'vz-pt', 4);
      svg.innerHTML = s; sb.show(`= ${beta.toFixed(2)} (${Math.round(beta * 180 / Math.PI)}°)`); sn.show('= ' + n);
      out.textContent = `Wedge total = ${fmt(sum)}   ·   ½∫₀^β r² dθ = ${fmt(exact(beta))}   ·   full cardioid = 3π/2 ≈ ${fmt(1.5 * Math.PI)}`;
    };
    const sb = slider(ctrl, 'β', 0, 2 * Math.PI, 0.01, beta, v => { beta = v; draw(); });
    const sn = slider(ctrl, 'Wedges per turn', 6, 120, 1, n, v => { n = v; draw(); });
    button(ctrl, 'Play', () => play(host, sb, 0, 2 * Math.PI, 5000));
    watch(svg, draw);
  }

  /* Unit 10: Taylor polynomials */
  function taylor(host) {
    const { svg, ctrl, out } = frame(host);
    const FN = [
      { n: 'sin x', f: Math.sin, c: k => (k % 2 ? (((k - 1) / 2) % 2 ? -1 : 1) / fact(k) : 0), xr: [-8, 8], yr: [-3, 3] },
      { n: 'cos x', f: Math.cos, c: k => (k % 2 ? 0 : ((k / 2) % 2 ? -1 : 1) / fact(k)), xr: [-8, 8], yr: [-3, 3] },
      { n: 'eˣ', f: Math.exp, c: k => 1 / fact(k), xr: [-4, 3.5], yr: [-2, 14] },
      { n: '1/(1 − x)', f: x => 1 / (1 - x), c: () => 1, xr: [-2.5, 2.5], yr: [-4, 8] },
      { n: 'ln(1 + x)', f: x => (x > -1 ? Math.log(1 + x) : NaN), c: k => (k ? (k % 2 ? 1 : -1) / k : 0), xr: [-1.5, 3.5], yr: [-3, 3] }];
    let fi = 0, deg = 3;
    const P = (F, x) => { let s = 0; for (let k = deg; k >= 0; k--) s = s * x + F.c(k); return s; };
    const draw = () => {
      const F = FN[fi], S = scale(svg, F.xr, F.yr);
      svg.innerHTML = axes(S) + `<path class="vz-f" d="${path(S, F.f, F.xr[0], F.xr[1], 600)}"/><path class="vz-poly" d="${path(S, x => P(F, x), F.xr[0], F.xr[1], 600)}"/>`;
      let lo = 0, hi = 0; const ok = x => { const v = F.f(x); return isFinite(v) && Math.abs(v - P(F, x)) < 0.05; };
      while (hi < F.xr[1] && ok(hi + 0.01)) hi += 0.01;
      while (lo > F.xr[0] && ok(lo - 0.01)) lo -= 0.01;
      sd.show('= ' + deg);
      out.textContent = `Blue: f(x) = ${F.n}. Dashed: Taylor polynomial of degree ${deg} about 0. Within 0.05 of f for ${fmt(lo, 2)} < x < ${fmt(hi, 2)}.`;
    };
    select(ctrl, 'Function', FN.map(F => F.n), v => { fi = v; draw(); });
    const sd = slider(ctrl, 'Degree', 0, 20, 1, deg, v => { deg = v; draw(); });
    button(ctrl, 'Add a term', () => sd.set(Math.min(20, deg + 1)));
    watch(svg, draw);
  }

  /* Unit 10: partial sums */
  function partial(host) {
    const { svg, ctrl, out } = frame(host);
    const SER = [
      { n: 'Σ 1/2ⁿ (geometric)', a: n => 1 / 2 ** n, L: 1, d: 'converges to 1' },
      { n: 'Σ 1/n (harmonic)', a: n => 1 / n, L: null, d: 'diverges, slowly (S_N ≈ ln N + 0.577)' },
      { n: 'Σ (−1)ⁿ⁺¹/n (alternating harmonic)', a: n => (n % 2 ? 1 : -1) / n, L: Math.log(2), d: 'converges to ln 2 ≈ 0.6931' },
      { n: 'Σ 1/n² (p = 2)', a: n => 1 / (n * n), L: Math.PI ** 2 / 6, d: 'converges to π²/6 ≈ 1.6449' },
      { n: 'Σ (−1)ⁿ⁺¹ (1 − 1 + 1 − …)', a: n => (n % 2 ? 1 : -1), L: null, d: 'diverges: bounces between 1 and 0' }];
    let si = 0, N = 30;
    const draw = () => {
      const Sr = SER[si], pts = []; let t = 0; for (let n = 1; n <= N; n++) { t += Sr.a(n); pts.push(t); }
      let lo = Math.min(0, ...pts), hi = Math.max(...pts, Sr.L ?? -Infinity); const pad = (hi - lo) * 0.12 || 1;
      const S = scale(svg, [0, N + 1], [lo - pad * 0.3, hi + pad]);
      let s = axes(S);
      if (Sr.L != null) s += line(S, 0, Sr.L, N + 1, Sr.L, 'vz-g') + lab(S.X(N + 1), S.Y(Sr.L) - 6, 'limit', 'end');
      s += `<path class="vz-thin" d="${pts.map((v, i) => (i ? 'L' : 'M') + S.X(i + 1) + ' ' + S.Y(v)).join('')}"/>`;
      s += pts.map((v, i) => dot(S, i + 1, v, 'vz-pt', N > 80 ? 2 : 3.5)).join('');
      svg.innerHTML = s; sl.show('= ' + N);
      out.textContent = `S_${N} = ${fmt(pts[N - 1])}   ·   this series ${Sr.d}`;
    };
    select(ctrl, 'Series', SER.map(s => s.n), v => { si = v; draw(); });
    const sl = slider(ctrl, 'Terms N', 5, 200, 1, N, v => { N = v; draw(); });
    button(ctrl, 'Play', () => play(host, sl, 5, 200, 5000));
    watch(svg, draw);
  }

  return { limit, secant, chain, ladder, mvt, riemann, slope, disks, polar, taylor, partial };
})();
