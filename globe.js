// Rotating ASCII globe drawn on a fixed background canvas.
// Land comes from land.js (Natural Earth 110m mask). Each character cell is
// ray-cast onto a unit sphere, lit from the upper left, and shaded with a
// character ramp. Graticule lines every 30° are drawn over the oceans.
(() => {
  const canvas = document.getElementById("globe");
  if (!canvas || !window.LAND) return;
  const ctx = canvas.getContext("2d");

  const { w: MW, h: MH, rows } = window.LAND;
  const mask = new Uint8Array(MW * MH);
  rows.forEach((hex, j) => {
    let bits = "";
    for (const ch of hex) bits += parseInt(ch, 16).toString(2).padStart(4, "0");
    for (let i = 0; i < MW; i++) mask[j * MW + i] = bits[i] === "1" ? 1 : 0;
  });
  const isLand = (lat, lon) => {
    const i = Math.floor(((lon + Math.PI) / (2 * Math.PI)) * MW) % MW;
    const j = Math.min(MH - 1, Math.max(0, Math.floor(((Math.PI / 2 - lat) / Math.PI) * MH)));
    return mask[j * MW + ((i + MW) % MW)] === 1;
  };

  const RAMP = " .:-=+*#%@";
  const TILT = 0.41;                     // axial tilt, radians
  const cosT = Math.cos(TILT), sinT = Math.sin(TILT);
  const LIGHT = (() => { const v = [-0.55, -0.45, 0.7]; const n = Math.hypot(...v); return v.map((x) => x / n); })();
  const GRID = Math.PI / 6;              // graticule every 30°

  const css = getComputedStyle(document.documentElement);
  const C = {
    land: css.getPropertyValue("--accent").trim() || "#ffa24a",
    grid: css.getPropertyValue("--ok").trim() || "#7fd8b2",
    rim: css.getPropertyValue("--muted").trim() || "#9a8a75",
  };

  let W = 0, H = 0, dpr = 1, cw = 9, ch = 15, cx = 0, cy = 0, R = 0;
  let rot = 0, last = 0, mouseX = 0, tiltShift = 0;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const narrow = W < 860;
    // Sit the globe in the hero's empty column (measured with the page at the top).
    const space = document.querySelector(".globe-space");
    const r = space && space.getBoundingClientRect();
    if (r && r.width) {
      cx = r.left + r.width / 2;
      cy = r.top + window.scrollY + r.height / 2;
      R = Math.min(r.width * 0.46, r.height * 0.6, H * 0.4);
    } else {
      R = Math.min(W, H) * 0.42; cx = W * 0.7; cy = H * 0.52;
    }
    const fs = narrow ? 9 : 10;
    ctx.font = `${fs}px "JetBrains Mono", ui-monospace, monospace`;
    cw = Math.ceil(ctx.measureText("M").width);
    ch = Math.round(fs * 1.2);
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    if (reduce) draw();
  }

  // Buckets let us set fillStyle a handful of times per frame instead of per char.
  const buckets = new Map();
  const put = (color, alpha, char, x, y) => {
    const key = color + "|" + alpha;
    let b = buckets.get(key);
    if (!b) { b = { color, alpha, items: [] }; buckets.set(key, b); }
    b.items.push(char, x, y);
  };

  function draw() {
    ctx.clearRect(0, 0, W, H);
    buckets.clear();
    const t = TILT + tiltShift;
    const ct = Math.cos(t), st = Math.sin(t);
    const x0 = Math.floor((cx - R * 1.08) / cw), x1 = Math.ceil((cx + R * 1.08) / cw);
    const y0 = Math.floor((cy - R * 1.08) / ch), y1 = Math.ceil((cy + R * 1.08) / ch);

    for (let gy = y0; gy <= y1; gy++) {
      const py = gy * ch + ch / 2;
      const ny = (py - cy) / R;
      for (let gx = x0; gx <= x1; gx++) {
        const px = gx * cw + cw / 2;
        const nx = (px - cx) / R;
        const r2 = nx * nx + ny * ny;
        if (r2 > 1) {
          // faint atmosphere ring
          if (r2 < 1.06) put(C.grid, 0.22, "·", px, py);
          continue;
        }
        const nz = Math.sqrt(1 - r2);
        // undo axial tilt (rotate around the view's x axis)
        const yy = ny * ct - nz * st;
        const zz = ny * st + nz * ct;
        const lat = -Math.asin(Math.max(-1, Math.min(1, yy)));
        let lon = Math.atan2(nx, zz) - rot;   // west-to-east spin
        lon = ((lon + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;

        const light = nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2];
        const shade = Math.max(0, light) * 0.7 + 0.3;     // ambient + diffuse
        const edge = 1 - Math.pow(r2, 4);                   // soften the limb

        if (isLand(lat, lon)) {
          const k = Math.min(RAMP.length - 1, 3 + Math.floor(shade * (RAMP.length - 3)));
          const a = Math.round((0.35 + 0.65 * shade) * edge * 10) / 10;
          put(C.land, a, RAMP[k], px, py);
        } else {
          const nearLat = Math.abs(lat / GRID - Math.round(lat / GRID)) < 0.04;
          const nearLon = Math.abs(lon / GRID - Math.round(lon / GRID)) < 0.035 / Math.max(0.2, Math.cos(lat));
          if (nearLat || nearLon) put(C.grid, Math.round(0.3 * shade * edge * 10) / 10, "·", px, py);
          else if (((gx * 7 + gy * 13) % 9) === 0) put(C.rim, 0.15, ".", px, py);
        }
      }
    }
    for (const b of buckets.values()) {
      if (b.alpha <= 0) continue;
      ctx.globalAlpha = b.alpha;
      ctx.fillStyle = b.color;
      const it = b.items;
      for (let i = 0; i < it.length; i += 3) ctx.fillText(it[i], it[i + 1], it[i + 2]);
    }
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    if (!document.hidden) {
      const dt = Math.min(64, now - (last || now));
      last = now;
      rot += dt * 0.00012 * (1 + mouseX * 0.8);           // ~one turn per 50s
      tiltShift += ((mouseX * -0.12) - tiltShift) * 0.03;
      draw();
    }
    setTimeout(() => requestAnimationFrame(frame), 33);   // ~30 fps is plenty
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (e) => { mouseX = e.clientX / window.innerWidth - 0.5; }, { passive: true });

  // Dim the globe as the page scrolls past the hero.
  const fade = () => {
    const k = Math.min(1, window.scrollY / (window.innerHeight * 0.8));
    canvas.style.opacity = String(1 - k * 0.65);
  };
  window.addEventListener("scroll", fade, { passive: true });

  // Let the terminal spin it: window.globe.spin()
  window.globe = { spin() { let n = 0; const id = setInterval(() => { rot += 0.12; if (reduce) draw(); if (++n > 50) clearInterval(id); }, 16); } };

  resize();
  fade();
  if (reduce) draw();
  else requestAnimationFrame(frame);
  document.fonts?.ready.then(resize);
})();
