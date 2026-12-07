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

  /* Unit 1: Intermediate Value Theorem. Drag the line y = k; with a jump, some k are never hit. */
  function ivt(host) {
    const { svg, ctrl, out } = frame(host);
    const F = x => 0.35 * (x - 0.6) * (x - 2.2) * (x - 3.3) + 1, G = x => (x < 2 ? 0.4 * x - 0.5 : 0.4 * x + 1);
    let k = 1.1, jump = false, S;
    const draw = () => {
      const f = jump ? G : F; S = scale(svg, [-0.3, 4.3], [-1, 3]);
      let s = axes(S);
      s += `<rect class="vz-band" x="${S.X(-0.3)}" width="${S.X(4.3) - S.X(-0.3)}" y="${S.Y(Math.max(f(0), f(4)))}" height="${Math.abs(S.Y(f(0)) - S.Y(f(4)))}"/>`;
      if (jump) s += `<path class="vz-f" d="${path(S, G, 0, 1.999)}"/><path class="vz-f" d="${path(S, G, 2, 4)}"/>` + `<circle class="vz-hole" cx="${S.X(2)}" cy="${S.Y(0.3)}" r="5"/>` + dot(S, 2, 1.8);
      else s += `<path class="vz-f" d="${path(S, F, 0, 4)}"/>`;
      s += dot(S, 0, f(0), 'vz-pt2') + dot(S, 4, f(4), 'vz-pt2') + lab(S.X(0) + 8, S.Y(f(0)) + 18, 'f(a)') + lab(S.X(4) - 8, S.Y(f(4)) - 10, 'f(b)', 'end');
      const cs = []; for (let i = 0; i < 800; i++) { const a = 4 * i / 800, b = 4 * (i + 1) / 800; if (jump && a < 2 && b >= 2) continue; if ((f(a) - k) * (f(b) - k) <= 0) cs.push((a + b) / 2); }
      s += `<line class="vz-s" x1="${S.X(-0.3)}" x2="${S.X(4.3)}" y1="${S.Y(k)}" y2="${S.Y(k)}" style="cursor:ns-resize"/>` + lab(S.X(4.3) - 4, S.Y(k) - 6, 'y = k', 'end');
      cs.forEach(c => { s += line(S, c, 0, c, k, 'vz-g') + dot(S, c, k, 'vz-okp', 6); });
      svg.innerHTML = s;
      const lo = Math.min(f(0), f(4)), hi = Math.max(f(0), f(4)), inside = k > lo && k < hi;
      sl.show('= ' + k.toFixed(2));
      out.textContent = cs.length
        ? `k = ${k.toFixed(2)}: f(c) = k at c ≈ ${cs.map(c => c.toFixed(2)).join(', ')}.` + (inside ? ' The IVT promised at least one.' : ' k is outside the shaded band between f(a) and f(b), so the IVT promised nothing; this crossing is a bonus.')
        : inside ? `k = ${k.toFixed(2)} is between f(a) and f(b), yet nothing hits it: the jump skips over it. Without continuity the IVT fails.`
        : `k = ${k.toFixed(2)} is outside the band between f(a) and f(b), so the IVT promises nothing, and here no c works.`;
    };
    const sl = slider(ctrl, 'Height k', -0.9, 2.9, 0.01, k, v => { k = v; draw(); });
    check(ctrl, 'Put a jump in f', v => { jump = v; draw(); });
    let drag = false;
    const setK = ev => { const r = svg.getBoundingClientRect(); sl.set(Math.max(-0.9, Math.min(2.9, +S.iy(ev.clientY - r.top).toFixed(2)))); };
    svg.style.touchAction = 'none';
    svg.addEventListener('pointerdown', ev => { drag = true; svg.setPointerCapture(ev.pointerId); setK(ev); });
    svg.addEventListener('pointermove', ev => { if (drag) setK(ev); });
    svg.addEventListener('pointerup', () => { drag = false; });
    watch(svg, draw);
  }

  /* Unit 6: FTC part 1. The area A(x) grows at the rate f(x). */
  function ftc1(host) {
    const { svg, ctrl, out } = frame(host, true);
    const f = t => 0.5 + 2 * Math.sin(t), A = x => 0.5 * x + 2 * (1 - Math.cos(x));
    let x = 2;
    const mk = (W, top, h, xr, yr) => { const pad = 30, sx = (W - 2 * pad) / (xr[1] - xr[0]), sy = (h - 2 * pad + 10) / (yr[1] - yr[0]);
      return { W, H: h, xr, yr, sx, sy, X: v => pad + (v - xr[0]) * sx, Y: v => top + h - pad + 5 - (v - yr[0]) * sy, narrow: W < 520 }; };
    const draw = () => {
      const W = svg.clientWidth || 600, H = svg.clientHeight || 440, h = H / 2;
      const T = mk(W, 0, h, [-0.2, 6.4], [-2, 3]), B = mk(W, h, h, [-0.2, 6.4], [-0.5, 7.5]);
      const ax = (S) => `<line class="vz-ax" x1="${S.X(S.xr[0])}" x2="${S.X(S.xr[1])}" y1="${S.Y(0)}" y2="${S.Y(0)}"/><line class="vz-ax" x1="${S.X(0)}" x2="${S.X(0)}" y1="${S.Y(S.yr[0])}" y2="${S.Y(S.yr[1])}"/>`;
      let s = ax(T) + ax(B), pos = '', neg = '';
      const n = 120; for (let i = 0; i < n; i++) { const a = x * i / n, b = x * (i + 1) / n, m = f((a + b) / 2);
        const poly = `<polygon points="${T.X(a)},${T.Y(0)} ${T.X(a)},${T.Y(f(a))} ${T.X(b)},${T.Y(f(b))} ${T.X(b)},${T.Y(0)}"/>`; if (m >= 0) pos += poly; else neg += poly; }
      s += `<g class="vz-hl" style="stroke:none">${pos}</g><g style="fill:var(--red);fill-opacity:.3">${neg}</g>`;
      s += `<path class="vz-f" d="${path(T, f, 0, 6.3)}"/>` + line(T, x, 0, x, f(x), 'vz-s') + dot(T, x, f(x));
      s += lab(T.X(6.3), T.Y(2.6), 'y = f(t)', 'end') + lab(B.X(6.3), B.Y(7), 'y = A(x)', 'end');
      s += `<path class="vz-g" d="${path(B, A, 0, 6.3)}"/><path class="vz-f" d="${path(B, A, 0, x)}"/>`;
      const m = f(x), d = 0.9; s += `<line class="vz-okl" x1="${B.X(x - d)}" y1="${B.Y(A(x) - m * d)}" x2="${B.X(x + d)}" y2="${B.Y(A(x) + m * d)}"/>` + dot(B, x, A(x));
      svg.innerHTML = s;
      sl.show('= ' + x.toFixed(2));
      out.textContent = `A(${x.toFixed(2)}) = ∫₀ˣ f(t) dt = ${fmt(A(x), 3)}. Right now the area is ${m >= 0 ? 'growing' : 'shrinking'} at A′(x) = f(x) = ${fmt(m, 3)} per unit: the green tangent's slope is the height of f at the moving edge.` + (m < 0 ? ' (Area below the axis counts as negative.)' : '');
    };
    const sl = slider(ctrl, 'Right edge x', 0, 6.3, 0.01, x, v => { x = v; draw(); });
    button(ctrl, 'Play', () => play(host, sl, 0, 6.3, 6000));
    watch(svg, draw);
  }

  /* Unit 6: improper integrals. Area under 1/x^p from 1 to b as b grows. */
  function improper(host) {
    const { svg, ctrl, out } = frame(host);
    let p = 2, b = 4;
    const F = (p, b) => Math.abs(p - 1) < 1e-9 ? Math.log(b) : (Math.pow(b, 1 - p) - 1) / (1 - p);
    const n2 = v => v >= 1e4 ? v.toExponential(1).replace('e+', '×10^') : (Math.abs(v) < 100 ? v.toFixed(3) : v.toFixed(0));
    const draw = () => {
      const S = scale(svg, [0, 10.4], [0, 2.2]), f = x => Math.pow(x, -p);
      let pts = `${S.X(1)},${S.Y(0)}`; const n = 160;
      for (let i = 0; i <= n; i++) { const x = 1 + (b - 1) * i / n; pts += ` ${S.X(x)},${S.Y(Math.min(f(x), 2.2))}`; }
      pts += ` ${S.X(b)},${S.Y(0)}`;
      svg.innerHTML = axes(S) + `<polygon class="vz-hl" points="${pts}"/>` + `<path class="vz-f" d="${path(S, x => Math.min(f(x), 2.6), 0.15, 10.4)}"/>`
        + line(S, b, 0, b, f(b), 'vz-s') + lab(S.X(b) + 6, S.Y(Math.min(f(b), 2) + 0.12), 'b', 'start')
        + lab(S.X(10.2), S.Y(1.9), 'y = 1/x^' + p.toFixed(1), 'end');
      ps.show('= ' + p.toFixed(1)); bs.show('= ' + b.toFixed(1));
      const conv = p > 1 + 1e-9;
      out.textContent = `Shaded area ∫₁ᵇ dx/x^${p.toFixed(1)} = ${n2(F(p, b))}. Keep going: b = 100 gives ${n2(F(p, 100))}, b = 10,000 gives ${n2(F(p, 1e4))}. `
        + (conv ? `The area levels off at 1/(p − 1) = ${n2(1 / (p - 1))}: the integral converges.` : `It never levels off: the integral diverges${Math.abs(p - 1) < 1e-9 ? ' (the area is ln b, which grows without bound)' : ''}.`);
    };
    const ps = slider(ctrl, 'Power p', 0.5, 3, 0.1, p, v => { p = v; draw(); });
    const bs = slider(ctrl, 'Right edge b', 1, 10, 0.1, b, v => { b = v; draw(); });
    button(ctrl, 'Play', () => play(host, bs, 1, 10, 4000));
    watch(svg, draw);
  }

  /* Unit 6, Topic 3: a family of antiderivatives F(x) + C all have the same slope at each x. */
  function family(host) {
    const { svg, ctrl, out } = frame(host);
    let x = 1.5, C = 0;
    const F = t => t * t * t / 3 - t, f = t => t * t - 1;
    const draw = () => {
      const S = scale(svg, [-2.6, 2.6], [-3.4, 3.4]); let s = axes(S);
      for (let c = -2; c <= 2; c++) if (c !== C) s += `<path class="vz-thin" d="${path(S, t => F(t) + c, -2.6, 2.6)}"/>`;
      s += `<path class="vz-f" d="${path(S, t => F(t) + C, -2.6, 2.6)}"/>`;
      for (let c = -2; c <= 2; c++) { const y = F(x) + c, m = f(x), h = 0.55;
        s += line(S, x - h, y - m * h, x + h, y + m * h, 'vz-s') + dot(S, x, y, c === C ? 'vz-pt' : 'vz-pt2', c === C ? 5 : 3.5); }
      s += lab(S.X(-2.5), S.Y(3.05), 'y = x³/3 − x + C', 'start');
      svg.innerHTML = s; svg.setAttribute('aria-label', `Five curves y = x³/3 − x + C, shifted up and down. At x = ${x.toFixed(2)} their tangent lines are parallel.`);
      xs.show('= ' + x.toFixed(2)); cs.show('= ' + C);
      out.textContent = `At x = ${x.toFixed(2)}, every curve in the family has slope f(x) = x² − 1 = ${fmt(f(x), 2)}. The tangent lines are parallel. Changing C slides the graph up or down; it never changes a slope. So all of these are antiderivatives of x² − 1.`;
    };
    const xs = slider(ctrl, 'x', -2.2, 2.2, 0.01, x, v => { x = v; draw(); });
    const cs = slider(ctrl, 'Highlight C', -2, 2, 1, C, v => { C = v; draw(); });
    watch(svg, draw);
  }

  /* Unit 6, Topic 4: substitution keeps the area. Left: y = 2x·cos(x²) on [0, b]. Right: y = cos u on [0, b²]. Same scale on both. */
  function subst(host) {
    const { svg, ctrl, out } = frame(host, true);
    let b = 1.1, x = 0.5; const dx = 0.08;
    const g = t => 2 * t * Math.cos(t * t), c = u => Math.cos(u);
    const area = (f, a, z, n = 80) => { let p = ''; for (let i = 0; i <= n; i++) { const t = a + (z - a) * i / n; p += ` ${t},${f(t)}`; } return p; };
    const draw = () => {
      const W = svg.clientWidth || 600, H = svg.clientHeight || 440, side = W >= 520;
      const pw = side ? W / 2 : W, ph = side ? H : H / 2, xr = [-0.08, 1.7], yr = [-0.12, 1.45], pad = 26;
      const mk = (ox, oy) => { const sx = (pw - 2 * pad) / (xr[1] - xr[0]), sy = (ph - 2 * pad - 14) / (yr[1] - yr[0]);
        return { xr, yr, X: v => ox + pad + (v - xr[0]) * sx, Y: v => oy + ph - pad - (v - yr[0]) * sy, narrow: true }; };
      const L = mk(0, 0), R = side ? mk(pw, 0) : mk(0, ph);
      const poly = (S, f, a, z, cls) => { const pts = area(f, a, z).trim().split(' ').map(q => { const [u, v] = q.split(',').map(Number); return `${S.X(u)},${S.Y(v)}`; }).join(' ');
        return `<polygon class="${cls}" points="${S.X(a)},${S.Y(0)} ${pts} ${S.X(z)},${S.Y(0)}"/>`; };
      const ax = S => line(S, xr[0], 0, xr[1], 0, 'vz-ax') + line(S, 0, yr[0], 0, yr[1], 'vz-ax');
      const tick = (S, v, t) => line(S, v, -0.05, v, 0.05, 'vz-s') + lab(S.X(v), S.Y(0) + 18, t, 'middle');
      const x2 = x + dx, u1 = x * x, u2 = x2 * x2;
      let s = ax(L) + ax(R);
      s += poly(L, g, 0, b, 'vz-hl') + poly(R, c, 0, b * b, 'vz-hl');
      s += poly(L, g, x, x2, 'vz-strip') + poly(R, c, u1, u2, 'vz-strip');
      s += `<path class="vz-f" d="${path(L, g, 0, 1.25)}"/><path class="vz-f" d="${path(R, c, 0, 1.65)}"/>`;
      s += tick(L, b, 'b') + tick(R, b * b, 'b²') + lab(L.X(1.62), L.Y(0) - 6, 'x', 'end') + lab(R.X(1.62), R.Y(0) - 6, 'u', 'end');
      s += lab(L.X(0.05), L.Y(1.33), 'x-world: y = 2x·cos(x²)') + lab(R.X(0.05), R.Y(1.33), 'u-world: y = cos u');
      if (!side) s += `<line class="vz-ax" x1="0" x2="${W}" y1="${ph}" y2="${ph}"/>`;
      else s += `<line class="vz-ax" x1="${pw}" x2="${pw}" y1="0" y2="${H}"/>`;
      svg.innerHTML = s;
      svg.setAttribute('aria-label', `Two graphs with the same scale. Left: the area under y = 2x cos(x squared) from 0 to ${b.toFixed(2)}. Right: the area under y = cos u from 0 to ${(b * b).toFixed(2)}. Both areas are ${fmt(Math.sin(b * b), 3)}.`);
      bs.show('= ' + b.toFixed(2)); xs.show('= ' + x.toFixed(2));
      const sa = Math.sin(u2) - Math.sin(u1);
      out.textContent = `Yellow areas: left ∫₀ᵇ 2x·cos(x²) dx = ${fmt(Math.sin(b * b), 3)}, right ∫₀^(b²) cos u du = ${fmt(Math.sin(b * b), 3)}. The same number, sin(b²). `
        + `Blue strip: on the left it sits at x = ${x.toFixed(2)} with width dx = ${dx}. On the right it sits at u = x² = ${u1.toFixed(2)} with width du = ${(u2 - u1).toFixed(3)} ≈ 2x·dx = ${(2 * x * dx).toFixed(3)}. Both strips have area ${fmt(sa, 3)}.`;
    };
    const bs = slider(ctrl, 'Upper limit b', 0.3, 1.25, 0.01, b, v => { b = v; if (x > b - dx) { x = Math.max(0, b - dx); xs.inp.value = x; } draw(); });
    const xs = slider(ctrl, 'Strip at x', 0, 1.17, 0.01, x, v => { x = Math.min(v, b - dx); draw(); });
    button(ctrl, 'Play', () => play(host, xs, 0, b - dx, 4000));
    watch(svg, draw);
  }

  /* FRQ f8: a fixed graph of f (line, lower semicircle, line) on a grid. No controls. */
  function graphF8(host) {
    const { svg, ctrl, out } = frame(host);
    ctrl.remove();
    const f = x => x <= 0 ? -x : x <= 4 ? -Math.sqrt(Math.max(0, 4 - (x - 2) ** 2)) : x - 4;
    const draw = () => {
      const S = scale(svg, [-2.6, 6.6], [-2.6, 2.6], true, 22);
      let s = '';
      for (let x = -2; x <= 6; x++) s += line(S, x, -2.5, x, 2.5, 'vz-grid');
      for (let y = -2; y <= 2; y++) s += line(S, -2.5, y, 6.5, y, 'vz-grid');
      s += line(S, -2.6, 0, 6.6, 0, 'vz-ax') + line(S, 0, -2.6, 0, 2.6, 'vz-ax');
      for (let x = -2; x <= 6; x++) if (x) s += `<text class="vz-t" x="${S.X(x)}" y="${S.Y(0) - 6}" text-anchor="middle">${x}</text>`;
      for (const y of [-2, -1, 1, 2]) s += `<text class="vz-t" x="${S.X(0) - 6}" y="${S.Y(y) + 4}" text-anchor="end">${y}</text>`;
      s += `<path class="vz-f" d="${path(S, f, -2, 6, 600)}"/>` + dot(S, -2, 2, 'vz-pt', 4) + dot(S, 6, 2, 'vz-pt', 4);
      s += lab(S.X(6.4), S.Y(2.3), 'y = f(x)', 'end');
      svg.innerHTML = s;
      svg.setAttribute('aria-label', 'Graph of f on [−2, 6]: a line segment from (−2, 2) down to (0, 0); the lower half of the circle with center (2, 0) and radius 2, reaching its lowest point (2, −2); and a line segment from (4, 0) up to (6, 2).');
    };
    out.textContent = 'Graph of f. Grid lines are 1 unit apart.';
    watch(svg, draw);
  }

  /* Unit 6, Topic 5: integration by parts as areas. On v = ln u, the two shaded regions fill the u·v rectangle. */
  function parts(host) {
    const { svg, ctrl, out } = frame(host);
    let b = 4;
    const draw = () => {
      const S = scale(svg, [-0.3, 6.6], [-0.35, 2.15]), lb = Math.log(b), n = 120;
      let under = `${S.X(1)},${S.Y(0)}`, left = `${S.X(0)},${S.Y(0)} ${S.X(1)},${S.Y(0)}`;
      for (let i = 0; i <= n; i++) { const u = 1 + (b - 1) * i / n; under += ` ${S.X(u)},${S.Y(Math.log(u))}`; left += ` ${S.X(u)},${S.Y(Math.log(u))}`; }
      under += ` ${S.X(b)},${S.Y(0)}`; left += ` ${S.X(0)},${S.Y(lb)}`;
      let s = axes(S) + `<polygon class="vz-hl" points="${under}"/><polygon class="vz-band vz-band2" points="${left}"/>`;
      s += `<rect class="vz-rect" x="${S.X(0)}" y="${S.Y(lb)}" width="${S.X(b) - S.X(0)}" height="${S.Y(0) - S.Y(lb)}" fill="none"/>`;
      s += `<path class="vz-f" d="${path(S, u => Math.log(u), 0.2, 6.6)}"/>` + dot(S, b, lb);
      s += lab(S.X(6.5), S.Y(2.0), 'v = ln u', 'end') + lab(S.X(b) + 6, S.Y(lb) - 6, '(b, ln b)', b > 5.2 ? 'end' : 'start');
      svg.innerHTML = s; svg.setAttribute('aria-label', `The curve v = ln u from u = 1 to u = ${b.toFixed(1)}. The region under it and the region to its left together fill a rectangle of width ${b.toFixed(1)} and height ln ${b.toFixed(1)}.`);
      bs.show('= ' + b.toFixed(1));
      const A = b * lb - b + 1, B = b - 1;
      out.textContent = `Under the curve: ∫ v du = ∫₁ᵇ ln u du = ${fmt(A, 3)}. Left of the curve: ∫ u dv = ${fmt(B, 3)}. Together: ${fmt(A + B, 3)} = b · ln b, the rectangle u·v. So ∫ v du = uv − ∫ u dv: that's integration by parts.`;
    };
    const bs = slider(ctrl, 'Right edge b', 1.2, 6.2, 0.1, b, v => { b = v; draw(); });
    button(ctrl, 'Play', () => play(host, bs, 1.2, 6.2, 4000));
    watch(svg, draw);
  }

  /* Unit 7: match a slope field to its equation. */
  function slopematch(host) {
    const { svg, ctrl, out } = frame(host);
    const EQ = [
      { n: 'dy/dx = x', f: (x, y) => x, why: 'Slopes depend only on x: every vertical column is parallel, flat along the y-axis.' },
      { n: 'dy/dx = y', f: (x, y) => y, why: 'Slopes depend only on y: every horizontal row is parallel, flat along the x-axis.' },
      { n: 'dy/dx = x + y', f: (x, y) => x + y, why: 'Flat along the line y = −x, steeper toward the upper right.' },
      { n: 'dy/dx = x − y', f: (x, y) => x - y, why: 'Flat along the line y = x.' },
      { n: 'dy/dx = xy', f: (x, y) => x * y, why: 'Flat on both axes; positive in quadrants I and III.' },
      { n: 'dy/dx = −x/y', f: (x, y) => -x / y, why: 'Segments circle around the origin (vertical on the x-axis).' },
      { n: 'dy/dx = y − 1', f: (x, y) => y - 1, why: 'Rows are parallel; flat along y = 1, which is an equilibrium solution.' },
      { n: 'dy/dx = x²', f: (x, y) => x * x, why: 'Columns are parallel and never negative: flat only at x = 0.' }];
    let cur = 0, opts = [], score = 0, tries = 0, answered = false;
    const box = document.createElement('div'); box.className = 'vzm'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Which equation matches this slope field?'); ctrl.appendChild(box);
    const draw = () => {
      const S = scale(svg, [-3, 3], [-3, 3]); let s = axes(S); const E = EQ[cur];
      const cols = S.narrow ? 12 : 16, rows = Math.max(8, Math.round(cols * (S.H / S.W))), cw = (S.W - 60) / cols;
      for (let i = 0; i <= cols; i++) for (let j = 0; j <= rows; j++) {
        const x = -3 + 6 * i / cols, y = -3 + 6 * j / rows; let m = E.f(x, y); if (!isFinite(m)) m = 1e6;
        let vx = S.sx, vy = -m * S.sy; const L = Math.hypot(vx, vy), r = cw * 0.32; vx *= r / L; vy *= r / L;
        s += `<line class="vz-fld" style="stroke:var(--ink)" x1="${S.X(x) - vx}" y1="${S.Y(y) - vy}" x2="${S.X(x) + vx}" y2="${S.Y(y) + vy}"/>`;
      }
      svg.innerHTML = s;
    };
    const ask = () => {
      cur = Math.floor(Math.random() * EQ.length); answered = false;
      const others = EQ.map((_, i) => i).filter(i => i !== cur).sort(() => Math.random() - 0.5).slice(0, 3);
      opts = [cur, ...others].sort(() => Math.random() - 0.5);
      box.innerHTML = opts.map(i => `<button type="button" data-i="${i}">${EQ[i].n}</button>`).join('');
      box.querySelectorAll('button').forEach(b => b.onclick = () => pick(+b.dataset.i, b));
      out.textContent = `Which equation made this slope field? Score ${score}/${tries}.`; draw();
    };
    const pick = (i, b) => {
      if (answered) return; answered = true; tries++; const ok = i === cur; if (ok) score++;
      box.querySelectorAll('button').forEach(x => { x.disabled = true; if (+x.dataset.i === cur) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      out.textContent = (ok ? 'Yes! ' : `Not quite: it's ${EQ[cur].n}. `) + EQ[cur].why + ` Score ${score}/${tries}.`;
      nx.focus();
    };
    const nx = button(ctrl, 'Next field', ask);
    watch(svg, draw); ask();
  }

  /* Unit 10: which convergence test? A decision path, step by step, or walked for an example. */
  function seriesflow(host) {
    const Q = [
      { q: 'Do the terms aₙ go to 0?', no: ['nth term test', 'If aₙ does not go to 0, the series diverges. Done.'] },
      { q: 'Is it geometric, a·rⁿ?', yes: ['Geometric series', 'Converges exactly when |r| < 1, to a/(1 − r).'] },
      { q: 'Is it a p-series, 1/nᵖ?', yes: ['p-series', 'Converges exactly when p > 1.'] },
      { q: 'Do the signs alternate?', yes: ['Alternating series test', 'Converges if |aₙ| decreases to 0. Then test Σ|aₙ| to decide absolute vs conditional.'] },
      { q: 'Are there factorials or nth powers (n!, 3ⁿ)?', yes: ['Ratio test', 'L = lim |aₙ₊₁/aₙ|: L < 1 converges, L > 1 diverges, L = 1 decide another way.'] },
      { q: 'For large n, does it look like a p-series or geometric series?', yes: ['Comparison or limit comparison', 'Compare with the simpler series it resembles, e.g. 1/(n²+5) with 1/n².'] },
      { q: 'Is aₙ = f(n) with f positive, decreasing and easy to integrate?', yes: ['Integral test', 'Σaₙ and ∫₁^∞ f(x) dx converge or diverge together.'], no: ['Rewrite it, or ask the tutor', 'Try simplifying, splitting it into known series, or combining tests.'] }];
    const EX = [
      { n: 'Pick an example to walk through…', a: null },
      { n: 'Σ n/(n+1)', a: [0], why: 'n/(n+1) → 1, not 0.' },
      { n: 'Σ 5(2/3)ⁿ', a: [1, 1], why: 'Geometric with r = 2/3: converges to 5/(1 − 2/3) = 15.' },
      { n: 'Σ 1/n³', a: [1, 0, 1], why: 'p = 3 > 1: converges.' },
      { n: 'Σ (−1)ⁿ/√n', a: [1, 0, 0, 1], why: '1/√n decreases to 0, so it converges; Σ1/√n diverges (p = 1/2), so only conditionally.' },
      { n: 'Σ n!/5ⁿ', a: [0], why: 'n!/5ⁿ grows without bound, so even the first question settles it.' },
      { n: 'Σ n²/3ⁿ', a: [1, 0, 0, 0, 1], why: 'Ratio: ((n+1)²/n²)·(1/3) → 1/3 < 1: converges.' },
      { n: 'Σ 1/(n²+5)', a: [1, 0, 0, 0, 0, 1], why: 'Behaves like 1/n², which converges.' },
      { n: 'Σ 1/(n ln n)', a: [1, 0, 0, 0, 0, 0, 1], why: '∫ dx/(x ln x) = ln(ln x) → ∞: diverges.' }];
    host.innerHTML = '<div class="vzflow"></div><div class="vzc"></div><p class="vzr" aria-live="polite"></p>';
    const fl = host.querySelector('.vzflow'), ctrl = host.querySelector('.vzc'), out = host.querySelector('.vzr');
    let ans = [], note = '';
    const draw = () => {
      let h = '', i = 0, end = null;
      for (; i < Q.length; i++) {
        const a = ans[i], q = Q[i];
        h += `<div class="fq ${a == null ? 'cur' : ''}"><span class="fn">${i + 1}</span><span class="ft">${q.q}</span>`;
        if (a == null) { h += `<span class="fb2"><button type="button" data-a="1">Yes</button><button type="button" data-a="0">No</button></span></div>`; break; }
        h += `<span class="fa">${a ? 'Yes' : 'No'}</span></div>`;
        const r = a ? q.yes : q.no; if (r) { end = r; break; }
      }
      if (end) h += `<div class="fend" tabindex="-1"><b>Use: ${end[0]}</b><span>${end[1]}</span></div>`;
      fl.innerHTML = h;
      fl.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { ans.push(+b.dataset.a); note = ''; draw(); fl.querySelector('.fq.cur button, .fend')?.focus?.(); });
      out.textContent = end ? (note || `Test chosen: ${end[0]}.`) : `Question ${i + 1}: ${Q[i] ? Q[i].q : ''}`;
    };
    const sel = select(ctrl, 'Example', EX.map(e => e.n), v => { const e = EX[v]; ans = e.a ? e.a.slice() : []; note = e.a ? `${e.n}: ${e.why}` : ''; draw(); });
    button(ctrl, 'Start over', () => { ans = []; note = ''; sel.value = '0'; draw(); });
    draw();
  }

  return { limit, secant, chain, ladder, mvt, riemann, slope, disks, polar, taylor, partial, ivt, ftc1, slopematch, seriesflow, improper, family, parts, subst, graphF8 };
})();
