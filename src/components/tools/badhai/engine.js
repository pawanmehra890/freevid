// @ts-nocheck
/* eslint-disable */
// Badhai Post engine: canvas par festival post, GIF, video aur interactive card.
// Saara kaam browser mein hota hai; koi upload nahi. React component isse mount karta hai.

// FreeVid ka chhota watermark (canvas se banta hai, koi image file nahi chahiye)
function makeFreevidMark() {
  const cv = document.createElement('canvas');
  const h = 120;
  const font = '800 84px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const c0 = cv.getContext('2d');
  c0.font = font;
  const label = 'freevid.in';
  const tw = Math.ceil(c0.measureText(label).width);
  const iw = 96;
  cv.width = iw + 18 + tw + 8;
  cv.height = h;
  const c = cv.getContext('2d');
  // play-button badge
  c.fillStyle = '#4f46e5';
  c.beginPath();
  c.roundRect(0, 12, iw, iw, 24);
  c.fill();
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.moveTo(34, 36); c.lineTo(34, 84); c.lineTo(74, 60); c.closePath();
  c.fill();
  c.font = font;
  c.textBaseline = 'middle';
  c.fillStyle = '#1e1b4b';
  c.fillText(label, iw + 18, h / 2 + 4);
  return cv.toDataURL('image/png');
}

export function startBadhai(root) {
let stopped = false;
const KUSASO_LOGO = makeFreevidMark();

/* ---------- Helpers ---------- */
const $ = (id) => document.getElementById(id);
const W = 1080;
const hosted = false; // FreeVid par hamesha apni website
const TAU = Math.PI * 2;
const now = new Date();
// July ke baad "New Year" ka matlab agla saal
const YEAR = now.getMonth() >= 6 ? now.getFullYear() + 1 : now.getFullYear();

// Same seed = same drawing, taaki typing ke waqt design na hile
function rng(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}
function disc(c, x, y, r, color) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fill();
}
function poly(c, pts, color) {
  c.fillStyle = color;
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  c.fill();
}
function sky(c, H, p) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, p.bg1);
  g.addColorStop(1, p.bg2);
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
}
function dots(c, H, n, color, seed, max = 4) {
  const r = rng(seed);
  c.save();
  for (let i = 0; i < n; i++) {
    c.globalAlpha = 0.25 + r() * 0.6;
    disc(c, r() * W, r() * H, 1 + r() * max, color);
  }
  c.restore();
}
function star(c, x, y, R, color, points = 5, inner = 0.45) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    const r = i % 2 ? R * inner : R;
    pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]);
  }
  poly(c, pts, color);
}

function glow(c, x, y, R, color, alpha = 0.5) {
  const g = c.createRadialGradient(x, y, 0, x, y, R);
  g.addColorStop(0, color);
  g.addColorStop(1, color + '00');
  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = g;
  c.fillRect(x - R, y - R, R * 2, R * 2);
  c.restore();
}
const swing = (t, phase = 0, speed = 1) => Math.sin((t * speed + phase) * TAU); // loop mein seamless

// Udti hui sleigh: teen reindeer aage, Santa peeche
function sleigh(c, x, y, s, t, p) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.lineCap = 'round';
  c.strokeStyle = p.gold;
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(50, -18);
  c.lineTo(370, -34);
  c.stroke();
  for (let i = 0; i < 3; i++) {
    const g = swing(t, i * 0.21, 10);
    c.save();
    c.translate(150 + i * 95, -22 + g * 5);
    c.strokeStyle = '#9a6238';
    c.lineWidth = 6;
    [[-18, -1], [-10, 1], [14, -1], [21, 1]].forEach(([lx, d]) => {
      c.beginPath();
      c.moveTo(lx, 6);
      c.lineTo(lx + d * g * 15, 32);
      c.stroke();
    });
    c.fillStyle = '#b97b49';
    c.beginPath();
    c.ellipse(0, 0, 30, 14, -0.08, 0, TAU);
    c.fill();
    c.lineWidth = 11;
    c.strokeStyle = '#b97b49';
    c.beginPath();
    c.moveTo(22, -4);
    c.lineTo(36, -28);
    c.stroke();
    c.beginPath();
    c.ellipse(43, -32, 13, 8, 0.25, 0, TAU);
    c.fill();
    disc(c, 55, -29, 4.5, i === 2 ? '#ff3b3b' : '#3a2212');
    c.strokeStyle = '#6d4324';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(36, -39); c.lineTo(28, -60); c.moveTo(32, -50); c.lineTo(42, -60);
    c.moveTo(40, -39); c.lineTo(48, -56);
    c.stroke();
    c.restore();
  }
  // Santa aur bori
  disc(c, -48, -46, 30, '#8a5a34');
  c.fillStyle = '#e0353f';
  c.beginPath();
  c.ellipse(8, -44, 25, 32, 0, 0, TAU);
  c.fill();
  disc(c, 12, -82, 16, '#f2c49b');
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.ellipse(15, -70, 15, 14, 0, 0, TAU);
  c.fill();
  poly(c, [[-4, -90], [28, -90], [-16, -122]], '#e0353f');
  disc(c, -17, -121, 7, '#ffffff');
  c.fillStyle = '#ffffff';
  c.fillRect(-7, -94, 38, 9);
  c.fillStyle = '#a3142a';
  c.beginPath();
  c.moveTo(-88, -58);
  c.quadraticCurveTo(-82, 4, -40, 4);
  c.lineTo(36, 4);
  c.quadraticCurveTo(62, 0, 60, -34);
  c.quadraticCurveTo(20, -14, -30, -22);
  c.quadraticCurveTo(-62, -28, -88, -58);
  c.fill();
  c.strokeStyle = p.gold;
  c.lineWidth = 6;
  c.beginPath();
  c.moveTo(-78, 20);
  c.lineTo(58, 20);
  c.quadraticCurveTo(84, 18, 80, -4);
  c.stroke();
  c.restore();
}

// Aag: k = 0 (bujhi) se 1 (poori)
function fire(c, x, base, h, p, t, k = 1) {
  const flame = (s, color, dx, ph) => {
    const f = s * k * (1 + swing(t, ph, 4) * 0.05 + swing(t, ph * 2, 7) * 0.035);
    const w = h * 0.36 * s * (0.4 + k * 0.6), T = h * f;
    c.save();
    c.translate(x + dx, base);
    c.transform(1, 0, swing(t, ph, 3) * 0.07, 1, 0, 0);
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(-w * 1.5, 0, -w * 1.25, -T * 0.45, -w * 0.62, -T * 0.72);
    c.bezierCurveTo(-w * 0.6, -T * 0.52, -w * 0.34, -T * 0.5, -w * 0.28, -T * 0.56);
    c.bezierCurveTo(-w * 0.42, -T * 0.8, 0, -T * 0.88, w * 0.1, -T);
    c.bezierCurveTo(w * 0.2, -T * 0.75, w * 0.5, -T * 0.68, w * 0.5, -T * 0.48);
    c.bezierCurveTo(w * 0.66, -T * 0.52, w * 0.72, -T * 0.6, w * 0.72, -T * 0.68);
    c.bezierCurveTo(w * 1.4, -T * 0.35, w * 1.3, 0, 0, 0);
    c.fill();
    c.restore();
  };
  if (k > 0.02) {
    flame(1, p.pink, 0, 0);
    flame(0.74, p.orange, 6, 0.3);
    flame(0.46, p.gold, 2, 0.6);
  }
  c.lineCap = 'round';
  [[-190, 20, 170, -28], [190, 20, -170, -28], [-215, 34, 215, 34]].forEach(([a, b, d, e], i) => {
    c.lineWidth = 42;
    c.strokeStyle = i === 1 ? '#7a4426' : '#5d3019';
    c.beginPath();
    c.moveTo(x + a, base + b);
    c.lineTo(x + d, base + e);
    c.stroke();
  });
}

/* ---------- Dancers ----------
   Naap: pair y = 0 par, sar lagbhag y = -385 par. */
const BEATS = { christmas: 8, newyear: 8, birthday: 10 }; // ek loop mein; music ki taal se milta hai
const OUTFITS = {
  christmas: [
    { top: '#d9293a', leg: '#d9293a', trim: '#ffffff', shoe: '#22191a', hat: 'santa' },
    { top: '#1f9a55', leg: '#e8433f', trim: '#ffd24a', shoe: '#0f5c33', hat: 'elf' },
    { top: '#a5673a', leg: '#a5673a', trim: '#f3dcc0', shoe: '#4d2c16', hat: 'antlers' },
  ],
  party: [
    { top: '#ff4f86', leg: '#2b2560', trim: '#ffffff', shoe: '#ffffff', hat: 'party', cap: '#ffcb42' },
    { top: '#ffcb42', leg: '#3a2a22', trim: '#e0353f', shoe: '#ffffff', hat: 'party', cap: '#27b4c4' },
    { top: '#27b4c4', leg: '#4a2380', trim: '#ffffff', shoe: '#ffffff', hat: 'party', cap: '#ff4f86' },
  ],
  folk: [
    { top: '#ffb52b', leg: '#fff4dd', trim: '#d02a4c', shoe: '#7a3d16', hat: 'pagdi', cap: '#d02a4c', kurta: true },
    { top: '#e0355f', leg: '#fff4dd', trim: '#ffd34d', shoe: '#7a3d16', hat: 'pagdi', cap: '#ff9a2e', kurta: true },
    { top: '#1f9a7a', leg: '#fff4dd', trim: '#ffd34d', shoe: '#7a3d16', hat: 'pagdi', cap: '#2f59b8', kurta: true },
  ],
  republic: [
    { top: '#ff9933', leg: '#ffffff', trim: '#ffffff', shoe: '#5b3420', hat: 'pagdi', cap: '#ff9933', kurta: true },
    { top: '#f4f6fb', leg: '#dfe5f1', trim: '#0b2a8f', shoe: '#5b3420', hat: 'pagdi', cap: '#0b2a8f', kurta: true },
    { top: '#138808', leg: '#ffffff', trim: '#ffffff', shoe: '#5b3420', hat: 'pagdi', cap: '#138808', kurta: true },
  ],
};
const outfits = (id) => OUTFITS[id] || (id === 'newyear' || id === 'birthday' ? OUTFITS.party : OUTFITS.folk);

// Chaar steps: disco, bhangra, twist, taali. Har step loop ka chautha hissa.
function pose(t, beats) {
  const v = Math.sin(t * beats * Math.PI), b = Math.abs(v), u = (v + 1) / 2;
  const mix = (a, z, k) => a + (z - a) * k;
  const moves = [
    { l: [mix(-75, -135, 1 - u), mix(-170, -470, 1 - u)], r: [mix(75, 135, u), mix(-170, -470, u)], fl: 0, fr: 0, hip: v * 20, lean: v * 0.06, up: b * 12 },
    { l: [-140, -440 + b * 45], r: [140, -440 + b * 45], fl: Math.max(0, v) * 65, fr: Math.max(0, -v) * 65, hip: v * -10, lean: v * -0.05, up: b * 24 },
    { l: [-105 + v * 55, -235 - v * 25], r: [105 + v * 55, -235 + v * 25], fl: 0, fr: 0, hip: v * 38, lean: v * -0.12, up: -b * 10 },
    { l: [mix(-175, -22, b), mix(-300, -505, b)], r: [mix(175, 22, b), mix(-300, -505, b)], fl: b * 22, fr: b * 22, hip: 0, lean: 0, up: b * 34 },
  ];
  const x = t * 4, i = Math.floor(x) % 4, f = x % 1;
  const k = f < 0.82 ? 0 : (1 - Math.cos(((f - 0.82) / 0.18) * Math.PI)) / 2;
  const A = moves[i], B = moves[(i + 1) % 4], out = {};
  for (const n in A) out[n] = Array.isArray(A[n]) ? A[n].map((a, j) => mix(a, B[n][j], k)) : mix(A[n], B[n], k);
  return out;
}

function limb(c, x0, y0, bx, by, x1, y1, w, color) {
  c.strokeStyle = color;
  c.lineWidth = w;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x0, y0);
  c.quadraticCurveTo(bx, by, x1, y1);
  c.stroke();
}
function hat(c, o) {
  if (o.hat === 'santa' || o.hat === 'elf') {
    c.fillStyle = o.top;
    c.beginPath();
    c.moveTo(-74, -48);
    c.quadraticCurveTo(-30, -165, 62, -150);
    c.quadraticCurveTo(108, -140, 104, -84);
    c.quadraticCurveTo(80, -108, 58, -92);
    c.quadraticCurveTo(78, -70, 74, -48);
    c.fill();
    c.fillStyle = o.trim;
    c.beginPath();
    c.roundRect(-84, -68, 168, 32, 16);
    c.fill();
    disc(c, 104, -80, 17, o.trim);
  } else if (o.hat === 'antlers') {
    c.strokeStyle = '#6d4324';
    c.lineWidth = 13;
    c.lineCap = 'round';
    [-1, 1].forEach((d) => {
      c.beginPath();
      c.moveTo(d * 34, -70); c.quadraticCurveTo(d * 40, -125, d * 80, -150);
      c.moveTo(d * 46, -112); c.lineTo(d * 28, -150);
      c.moveTo(d * 58, -130); c.lineTo(d * 98, -118);
      c.stroke();
    });
    c.strokeStyle = '#d9293a';
    c.lineWidth = 14;
    c.beginPath();
    c.arc(0, 0, 82, -2.45, -0.69);
    c.stroke();
  } else if (o.hat === 'party') {
    poly(c, [[-50, -62], [50, -62], [0, -180]], o.cap);
    poly(c, [[-34, -100], [-50, -62], [-14, -62], [16, -142], [0, -180]], 'rgba(255,255,255,.4)');
    disc(c, 0, -180, 17, '#ffffff');
  } else {
    c.fillStyle = o.cap;
    c.beginPath();
    c.moveTo(-88, -30);
    c.quadraticCurveTo(-104, -122, 0, -134);
    c.quadraticCurveTo(104, -122, 88, -30);
    c.quadraticCurveTo(48, -82, 0, -86);
    c.quadraticCurveTo(-48, -82, -88, -30);
    c.fill();
    poly(c, [[-12, -126], [-30, -186], [8, -168], [38, -190], [18, -126]], o.cap);
    c.strokeStyle = 'rgba(255,255,255,.45)';
    c.lineWidth = 5;
    [0, 18, 36].forEach((d) => {
      c.beginPath();
      c.moveTo(-86 + d * 0.3, -44 - d);
      c.quadraticCurveTo(-10, -102 - d * 0.7, 84 - d * 0.6, -58 - d);
      c.stroke();
    });
    disc(c, 0, -104, 10, '#ffe27a');
  }
}
function dancer(c, x, y, k, o, face, t, beats, i) {
  const m = pose(t, beats);
  const skin = ['#d99a6c', '#c98455', '#e3ab80'][i];
  c.save();
  c.translate(x, y);
  c.fillStyle = 'rgba(0,0,0,.28)';
  c.beginPath();
  c.ellipse(0, 6, 105 * k, 17 * k, 0, 0, TAU);
  c.fill();
  c.scale(i % 2 ? -k : k, k);
  const hy = -140 - m.up, hx = m.hip;
  [[-1, m.fl], [1, m.fr]].forEach(([d, lift]) => {
    const fx = d * (44 + lift * 0.25), fy = -14 - lift - Math.max(0, m.up - 20);
    limb(c, hx + d * 26, hy, d * (52 + lift * 0.9), (hy + fy) / 2 - lift * 0.4, fx, fy, 40, o.leg);
    c.fillStyle = o.shoe;
    c.beginPath();
    c.ellipse(fx + d * 13, fy + 6, 34, 18, 0, 0, TAU);
    c.fill();
  });
  c.translate(hx, hy);
  c.rotate(m.lean);
  const hand = ([ax, ay]) => [ax - hx, ay - hy - m.up];
  const L = hand(m.l), R = hand(m.r);
  const arm = (d, [ax, ay]) => {
    const sx = d * 50, sy = -132;
    limb(c, sx, sy, (sx + ax) / 2 + d * 38, (sy + ay) / 2 + 22, ax, ay, 34, o.top);
    disc(c, ax, ay, 19, o.trim);
    disc(c, ax + (ax - sx) * 0.07, ay + (ay - sy) * 0.07, 19, skin);
  };
  arm(-1, L);
  arm(1, R);
  // Dhad
  c.fillStyle = o.top;
  c.beginPath();
  c.moveTo(-46, -158);
  c.quadraticCurveTo(-70, -156, -68, -120);
  const hem = o.kurta ? 52 : 16;
  c.lineTo(o.kurta ? -84 : -58, hem);
  c.quadraticCurveTo(0, hem + 18, o.kurta ? 84 : 58, hem);
  c.lineTo(68, -120);
  c.quadraticCurveTo(70, -156, 46, -158);
  c.fill();
  c.strokeStyle = o.trim;
  c.lineWidth = 11;
  c.beginPath();
  c.moveTo(o.kurta ? -80 : -56, hem - 4);
  c.quadraticCurveTo(0, hem + 14, o.kurta ? 80 : 56, hem - 4);
  c.moveTo(0, -150);
  c.lineTo(0, o.kurta ? -60 : -30);
  c.stroke();
  if (o.hat === 'santa' || o.hat === 'elf') {
    c.fillStyle = '#22191a';
    c.fillRect(-64, -42, 128, 24);
    c.strokeStyle = '#ffd24a';
    c.lineWidth = 7;
    c.strokeRect(-17, -45, 34, 30);
  } else [-120, -92, -64].forEach((by) => disc(c, 0, by, 6, o.top));
  // Sar
  c.translate(0, -236);
  c.rotate(-m.lean * 1.4 + Math.sin(t * beats * Math.PI) * 0.09);
  if (face && face.cv) {
    disc(c, 0, 0, 88, '#ffffff');
    c.save();
    c.beginPath();
    c.arc(0, 0, 82, 0, TAU);
    c.clip();
    if (i % 2) c.scale(-1, 1); // aaine wala dancer: chehra ulta na dikhe
    c.drawImage(face.cv, -82, -82, 164, 164);
    c.restore();
  } else {
    disc(c, 0, 0, 82, skin);
    c.fillStyle = '#2b1710';
    const blink = t % 0.25 > 0.235 ? 0.15 : 1;
    [-28, 28].forEach((ex) => {
      c.beginPath();
      c.ellipse(ex, -8, 8, 12 * blink, 0, 0, TAU);
      c.fill();
    });
    c.globalAlpha = 0.4;
    disc(c, -50, 20, 14, '#ef5a4a');
    disc(c, 50, 20, 14, '#ef5a4a');
    c.globalAlpha = 1;
    c.fillStyle = '#7d1f24';
    c.beginPath();
    c.moveTo(-32, 20);
    c.quadraticCurveTo(0, 30, 32, 20);
    c.quadraticCurveTo(24, 58, 0, 58);
    c.quadraticCurveTo(-24, 58, -32, 20);
    c.fill();
    if (o.hat === 'antlers') disc(c, 0, 10, 15, '#e0353f');
  }
  hat(c, o);
  c.restore();
}

/* ---------- Scenes ----------
   Har scene background banata hai aur [top, bottom] lautata hai:
   wahi khaali jagah jahan text aayega. */
const scenes = {
  dance(c, H, p, t = 0) {
    sky(c, H, p);
    const id = state.occ.id, beats = BEATS[id] || 12;
    const colors = [p.gold || '#ff9933', p.pink || p.red || '#138808', p.aqua || p.orange || p.tree2 || p.chakra];
    const size = Math.min(H * 0.5, 660), k = size / 560, floor = H - size * 0.12;
    // Stage ki lights
    for (let i = 0; i < 5; i++) {
      const x = W * (0.1 + i * 0.2), a = swing(t, i * 0.23) * 0.32;
      c.save();
      c.translate(x, -20);
      c.rotate(a);
      const g = c.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, colors[i % 3] + '66');
      g.addColorStop(1, colors[i % 3] + '00');
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(-14, 0);
      c.lineTo(14, 0);
      c.lineTo(150, H);
      c.lineTo(-150, H);
      c.fill();
      c.restore();
    }
    // Disco floor
    const top = H - size * 0.3, step = Math.floor(t * beats) % 6;
    const edge = (u, v) => [W / 2 + (u - 0.5) * W * (1.05 + v * 0.75), top + (H - top) * v];
    const rows = [0, 0.26, 0.58, 1];
    for (let a = 0; a < 3; a++) {
      for (let b = 0; b < 9; b++) {
        const on = (a * 2 + b + step) % 3;
        c.globalAlpha = on === 0 ? 0.95 : 0.42;
        poly(c, [edge(b / 9, rows[a]), edge((b + 1) / 9, rows[a]), edge((b + 1) / 9, rows[a + 1]), edge(b / 9, rows[a + 1])], colors[(a + b) % 3]);
      }
    }
    c.globalAlpha = 1;
    const wear = outfits(id), n = state.dancers;
    const gap = Math.min(330, 345 * k), order = n === 3 ? [1, 2, 0] : [0, 1].slice(0, n);
    order.forEach((i) => {
      const slot = n === 3 ? [0, -1, 1][i] : n === 2 ? [-0.5, 0.5][i] : 0;
      const front = n === 3 && i === 0;
      dancer(c, W / 2 + slot * gap, floor + (front ? size * 0.05 : 0), k * (front || n < 3 ? 1 : 0.88), wear[i], state.faces[i], t, beats, i);
    });
    return [H * 0.045, floor - size * 1.02];
  },

  snowNight(c, H, p, t = 0) {
    sky(c, H, p);
    dots(c, H * 0.8, 130, p.snow, 11);
    glow(c, 165, H * 0.67, 190, p.gold, 0.3 + swing(t) * 0.05);
    // Aadha chand
    c.fillStyle = p.gold;
    c.beginPath();
    c.arc(175, H * 0.67, 62, -1.2, 1.9, true);
    c.quadraticCurveTo(125, H * 0.67 - 5, 175 + Math.cos(-1.2) * 62, H * 0.67 + Math.sin(-1.2) * 62);
    c.fill();

    const hill = (y, amp, color, phase) => {
      c.fillStyle = color;
      c.beginPath();
      c.moveTo(0, H);
      for (let x = 0; x <= W; x += 20) c.lineTo(x, y + Math.sin(x / 210 + phase) * amp);
      c.lineTo(W, H);
      c.fill();
    };
    const pine = (x, base, h, color) => {
      c.fillStyle = p.trunk;
      c.fillRect(x - h * 0.04, base - h * 0.12, h * 0.08, h * 0.14);
      for (let i = 0; i < 3; i++) {
        const top = base - h + i * h * 0.24;
        const w = h * (0.2 + i * 0.08);
        poly(c, [[x, top], [x - w, top + h * 0.4], [x + w, top + h * 0.4]], color);
        poly(c, [[x, top], [x - w * 0.35, top + h * 0.14], [x, top + h * 0.11], [x + w * 0.35, top + h * 0.14]], p.land);
      }
    };
    sleigh(c, -430 + t * (W + 860), H - 395 + swing(t, 0, 2) * 16, 0.78, t, p);
    hill(H - 200, 26, p.land2, 0.4);
    [[60, 210], [330, 150], [440, 190], [1010, 230], [640, 140]].forEach(([x, h]) => pine(x, H - 175, h, p.tree));
    hill(H - 125, 22, p.land, 2);

    // Ghar
    const hx = 800, hy = H - 100;
    c.fillStyle = p.red;
    c.fillRect(hx - 85, hy - 105, 170, 115);
    for (let i = 0; i < 5; i++) {
      const f = (i / 5 + t * 2) % 1;
      c.globalAlpha = (1 - f) * 0.55;
      disc(c, hx + 50 + f * 46 + Math.sin(f * 7) * 10, hy - 215 - f * 150, 10 + f * 24, p.land);
    }
    c.globalAlpha = 1;
    c.fillStyle = p.trunk;
    c.fillRect(hx + 35, hy - 210, 30, 70);
    poly(c, [[hx - 112, hy - 100], [hx, hy - 195], [hx + 112, hy - 100]], p.trunk);
    poly(c, [[hx - 112, hy - 108], [hx, hy - 212], [hx + 112, hy - 108], [hx + 92, hy - 112], [hx, hy - 186], [hx - 92, hy - 112]], p.land);
    c.fillStyle = p.gold;
    c.fillRect(hx - 60, hy - 75, 42, 42);
    c.fillRect(hx + 18, hy - 75, 42, 85);
    glow(c, hx - 38, hy - 54, 120, p.gold, 0.45 + swing(t, 0, 3) * 0.12);
    glow(c, hx + 40, hy - 34, 130, p.gold, 0.45 + swing(t, 0.4, 3) * 0.12);
    pine(150, H - 50, 230, p.tree);
    pine(275, H - 40, 150, p.tree);
    return [H * 0.05, H - 495];
  },

  baubles(c, H, p, t = 0) {
    sky(c, H, p);
    const r = rng(5);
    const list = [[90, 0.34, 70, p.red], [255, 0.22, 56, p.gold], [410, 0.13, 46, p.land], [560, 0.19, 60, p.red],
      [715, 0.12, 44, p.gold], [860, 0.24, 58, p.land], [1000, 0.35, 72, p.gold]];
    const drop = Math.min(H, 1250);
    list.forEach(([x, ry, R, color], i) => {
      const y = ry * drop + 40;
      c.save();
      c.translate(x, 0);
      c.rotate(swing(t, i * 0.17) * 0.075);
      c.translate(-x, 0);
      c.strokeStyle = p.ink;
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, y - R);
      c.stroke();
      c.fillStyle = p.ink;
      c.fillRect(x - 11, y - R - 13, 22, 18);
      disc(c, x, y, R, color);
      const mark = color === p.land ? p.red : p.land;
      c.save();
      c.beginPath();
      c.arc(x, y, R, 0, TAU);
      c.clip();
      if (i % 3 === 0) {
        c.fillStyle = mark;
        c.fillRect(x - R, y - 15, R * 2, 9);
        c.fillRect(x - R, y + 6, R * 2, 9);
      } else if (i % 3 === 1) {
        star(c, x, y, R * 0.55, mark, 6, 0.4);
      } else {
        for (let k = -2; k <= 2; k++) disc(c, x + k * R * 0.42, y + (k % 2 ? 9 : -9), 7, mark);
      }
      c.globalAlpha = 0.35;
      disc(c, x - R * 0.42, y - R * 0.45, R * 0.18, '#fff');
      const shade = c.createRadialGradient(x - R * 0.35, y - R * 0.4, R * 0.2, x, y, R);
      shade.addColorStop(0, 'rgba(0,0,0,0)');
      shade.addColorStop(1, 'rgba(0,0,0,.75)');
      c.fillStyle = shade;
      c.fillRect(x - R, y - R, R * 2, R * 2);
      c.restore();
      c.restore();
    });
    // Pine ki belt
    c.lineCap = 'round';
    c.lineWidth = 6;
    for (let i = 0; i < 520; i++) {
      const x = r() * W;
      c.strokeStyle = i % 3 ? p.tree : p.tree2;
      c.beginPath();
      c.moveTo(x, r() * 26 - 8);
      c.lineTo(x + r() * 60 - 30, 28 + r() * 46);
      c.stroke();
    }
    for (let x = 50; x < W; x += 118) {
      const on = 0.5 + swing(t, x * 0.013, 2) * 0.5;
      disc(c, x, 36 + (x % 3) * 8, 11, x % 4 ? p.red : p.gold);
      glow(c, x, 36 + (x % 3) * 8, 46, p.gold, on * 0.8);
    }
    return [drop * 0.35 + 135, H * 0.95];
  },

  bigTree(c, H, p, t = 0) {
    sky(c, H, p);
    dots(c, H * 0.9, 80, p.snow, 23, 3);
    const h = Math.min(H * 0.43, 620);
    const base = H - 72;
    const x = W / 2;
    const half = h * 0.4;
    c.fillStyle = p.land;
    c.beginPath();
    c.ellipse(x, H + 20, 820, 120, 0, 0, TAU);
    c.fill();
    c.fillStyle = p.trunk;
    c.fillRect(x - 24, base - 40, 48, 60);
    const top = base - h;
    for (let i = 3; i >= 0; i--) {
      const y1 = top + h * (0.34 + i * 0.2);
      const w = half * (0.42 + i * 0.193);
      const y0 = top + h * i * 0.17;
      c.fillStyle = i % 2 ? p.tree2 : p.tree;
      c.beginPath();
      c.moveTo(x, y0);
      c.lineTo(x + w, y1);
      c.quadraticCurveTo(x, y1 + 34, x - w, y1);
      c.fill();
      for (let k = 0; k <= 4 + i; k++) {
        const u = k / (4 + i);
        const bx = x - w * 0.86 + w * 1.72 * u;
        const by = y1 - 14 + Math.sin(u * Math.PI) * 18;
        const color = [p.red, p.gold, p.land][k % 3];
        const on = 0.5 + swing(t, k / 3 + i * 0.25, 3) * 0.5;
        glow(c, bx, by, 44, k % 3 === 2 ? p.gold : color, on * 0.9);
        disc(c, bx, by, 8 + on * 5, color);
      }
    }
    glow(c, x, top - 6, 190, p.gold, 0.55 + swing(t, 0, 2) * 0.25);
    star(c, x, top - 6, 44 + swing(t, 0, 2) * 6, p.gold);

    const gift = (gx, w, gh, color, bow) => {
      const y = H - 34 - gh;
      c.fillStyle = color;
      c.fillRect(gx, y, w, gh);
      c.fillStyle = bow;
      c.fillRect(gx + w / 2 - 9, y, 18, gh);
      c.lineWidth = 9;
      c.strokeStyle = bow;
      [-1, 1].forEach((s) => {
        c.beginPath();
        c.ellipse(gx + w / 2 + s * 21, y - 13, 20, 11, s * -0.4, 0, TAU);
        c.stroke();
      });
    };
    gift(145, 120, 105, p.red, p.gold);
    gift(280, 90, 70, p.gold, p.red);
    gift(745, 100, 80, p.tree2, p.gold);
    gift(855, 125, 120, p.red, p.land === '#ffffff' ? p.gold : p.land);
    return [H * 0.05, top - 75];
  },

  fireworks(c, H, p, t = 0) {
    sky(c, H, p);
    dots(c, H * 0.7, 70, p.ink, 31, 2);
    const burst = (x, y, full, color, color2, phase) => {
      const q = (t * 2 + phase) % 1;
      const R = full * (1 - Math.pow(1 - Math.min(1, q * 1.7), 3));
      c.save();
      c.globalAlpha = q < 0.6 ? 1 : (1 - q) / 0.4;
      glow(c, x, y, full * 1.5, color, 0.3 * c.globalAlpha);
      c.lineCap = 'round';
      for (let ring = 0; ring < 2; ring++) {
        const n = ring ? 12 : 20;
        const rr = ring ? R * 0.55 : R;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * TAU + ring * 0.15;
          const cs = Math.cos(a), sn = Math.sin(a);
          c.strokeStyle = ring ? color2 : color;
          c.lineWidth = ring ? 4 : 5;
          c.beginPath();
          c.moveTo(x + cs * rr * 0.4, y + sn * rr * 0.4);
          c.lineTo(x + cs * rr * 0.85, y + sn * rr * 0.85);
          c.stroke();
          disc(c, x + cs * rr, y + sn * rr, ring ? 4 : 6, ring ? color2 : color);
        }
      }
      c.restore();
    };
    const base = H - 250;
    burst(200, base - 60, 135, p.gold, p.pink, 0.95);
    burst(890, base - 75, 145, p.pink, p.gold, 0.6);
    burst(545, base - 20, 110, p.aqua, p.gold, 0.8);
    burst(20, 40, 130, p.aqua, p.pink, 0.25);
    burst(1070, 70, 150, p.gold, p.aqua, 0.7);

    const r = rng(77);
    let x = -10;
    while (x < W) {
      const w = 70 + r() * 70;
      const h = 90 + r() * 150;
      const y = H - h;
      c.fillStyle = p.city;
      c.fillRect(x, y, w + 1, h);
      if (r() > 0.6) poly(c, [[x + w * 0.2, y + 1], [x + w / 2, y - 45], [x + w * 0.8, y + 1]], p.city);
      for (let wy = y + 18; wy < H - 20; wy += 30) {
        for (let wx = x + 14; wx < x + w - 16; wx += 24) {
          const v = r();
          if (v > 0.45) {
            c.globalAlpha = v > 0.9 ? 0.5 + swing(t, v * 9, 2) * 0.45 : 0.85;
            c.fillStyle = p.gold;
            c.fillRect(wx, wy, 10, 14);
            c.globalAlpha = 1;
          }
        }
      }
      x += w;
    }
    return [H * 0.06, base - 235];
  },

  bigYear(c, H, p, t = 0) {
    sky(c, H, p);
    const r = rng(9);
    const colors = [p.gold, p.pink, p.aqua, p.ink];
    for (let i = 0; i < 95; i++) {
      const y = Math.pow(r(), 1.7) * H * 0.95;
      const x = r() * W;
      // Beech mein text hai, wahan confetti nahi
      if (y > H * 0.47 && x > 110 && x < W - 110) continue;
      c.save();
      c.translate(x, y);
      c.rotate(r() * TAU);
      c.fillStyle = colors[i % 4];
      if (i % 3) c.fillRect(-13, -5, 26, 10);
      else disc(c, 0, 0, 8, colors[i % 4]);
      c.restore();
    }
    const cy = Math.max(255, H * 0.28);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 440px "Baloo 2", sans-serif';
    [...String(YEAR)].forEach((d, i) => {
      const x = 165 + i * 250;
      const y = cy + (i % 2 ? 26 : -4) - Math.abs(swing(t, -i * 0.06, 1.5 * 2 / 3)) * 34;
      c.lineJoin = 'round';
      c.lineWidth = 34;
      c.strokeStyle = p.city;
      c.strokeText(d, x, y);
      c.fillStyle = [p.gold, p.pink, p.aqua, p.gold][i];
      c.fillText(d, x, y);
    });
    return [cy + 210, H * 0.95];
  },

  midnight(c, H, p, t = 0) {
    sky(c, H, p);
    dots(c, H * 0.6, 60, p.gold, 41, 3);
    const R = Math.min(H * 0.43, 500);
    const x = W / 2, y = H + 14;
    glow(c, x, y, R * 1.45, p.gold, 0.4 + swing(t, 0, 2) * 0.12);
    disc(c, x, y, R, p.gold);
    disc(c, x, y, R - 22, p.city);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * TAU;
      const big = i % 5 === 0;
      c.strokeStyle = p.gold;
      c.lineWidth = big ? 8 : 3;
      c.beginPath();
      c.moveTo(x + Math.cos(a) * (R - 38), y + Math.sin(a) * (R - 38));
      c.lineTo(x + Math.cos(a) * (R - (big ? 66 : 54)), y + Math.sin(a) * (R - (big ? 66 : 54)));
      c.stroke();
    }
    c.fillStyle = '#ffffff';
    c.font = `700 ${R * 0.17}px "Baloo 2", sans-serif`;
    [[9, 9], [10, 10], [11, 11], [12, 12], [1, 13], [2, 14], [3, 15]].forEach(([n, h]) => {
      const a = (h / 12) * TAU - Math.PI / 2;
      if (n !== 9 && n !== 3) c.fillText(n, x + Math.cos(a) * R * 0.72, y + Math.sin(a) * R * 0.72);
    });
    const hand = (deg, len, w, color) => {
      const a = (deg * Math.PI) / 180 - Math.PI / 2;
      c.strokeStyle = color;
      c.lineCap = 'round';
      c.lineWidth = w;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
      c.stroke();
    };
    hand(-2, R * 0.42, 22, '#ffffff');
    hand(-15, R * 0.6, 13, p.pink);
    hand(-15 + t * 360, R * 0.8, 5, p.gold);
    disc(c, x, y, 34, p.gold);
    return [H * 0.06, y - R - 35];
  },

  bonfire(c, H, p, t = 0) {
    sky(c, H, p);
    dots(c, H * 0.5, 60, p.ink, 51, 2);
    const x = W / 2, base = H - 105;
    const h = Math.min(H * 0.38, 520);
    const glow = c.createRadialGradient(x, base - h * 0.3, 20, x, base - h * 0.3, h * 1.25);
    glow.addColorStop(0, p.glow);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = glow;
    c.fillRect(0, 0, W, H);
    c.fillStyle = p.city;
    c.beginPath();
    c.ellipse(x, H + 30, 760, 150, 0, 0, TAU);
    c.fill();
    fire(c, x, base, h, p, t);
    const r = rng(3);
    for (let i = 0; i < 38; i++) {
      const sx = (r() - 0.5) * 720, sy = r(), sr = 2 + r() * 5;
      const f = (sy + t) % 1;
      c.globalAlpha = Math.min(1, (1 - f) * 2);
      disc(c, x + sx * (0.3 + f * 0.7) + swing(t, sy, 2) * 14, base - f * h * 1.15, sr, i % 2 ? p.gold : p.orange);
    }
    c.globalAlpha = 1;
    return [H * 0.06, base - h - 40];
  },

  kites(c, H, p, t = 0) {
    sky(c, H, p);
    const span = Math.min(H, 1300);
    c.fillStyle = p.cloud;
    [[190, 0.36, 1], [900, 0.07, 0.8], [620, 0.38, 0.7]].forEach(([x, y, s]) => {
      [[0, 0, 46], [52, -20, 56], [112, 0, 44]].forEach(([dx, dy, r]) => disc(c, x + (dx - 56) * s + swing(t, x / 900) * 22, y * span + dy * s, r * s, p.cloud));
      c.fillRect(x - 56 * s + swing(t, x / 900) * 22, y * span, 112 * s, 44 * s);
    });
    const kite = (x0, y0, s, rot0, a, b, endX) => {
      const ph = x0 / 700;
      const x = x0 + swing(t, ph) * 34, y = y0 + swing(t, ph + 0.2, 2) * 15, rot = rot0 + swing(t, ph + 0.1) * 0.16;
      c.strokeStyle = p.ink;
      c.globalAlpha = 0.45;
      c.lineWidth = 2.5;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(endX < 540 ? 20 : W - 20, H * 0.55, endX, H);
      c.stroke();
      c.globalAlpha = 1;
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      poly(c, [[0, -s], [s * 0.82, 0], [0, s], [-s * 0.82, 0]], a);
      poly(c, [[0, -s], [s * 0.82, 0], [0, 0]], b);
      poly(c, [[0, s], [-s * 0.82, 0], [0, 0]], b);
      poly(c, [[0, s * 0.9], [s * 0.28, s * 1.38], [-s * 0.28, s * 1.38]], a);
      c.strokeStyle = p.ink;
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(0, -s);
      c.lineTo(0, s);
      c.moveTo(-s * 0.82, 0);
      c.quadraticCurveTo(0, -s * 0.55, s * 0.82, 0);
      c.stroke();
      c.restore();
    };
    kite(215, span * 0.17, 118, -0.35, p.pink, p.gold, 60);
    kite(560, span * 0.2, 92, 0.18, p.green, p.gold, 1020);
    kite(880, span * 0.27, 130, 0.4, p.orange, p.aqua, 1000);
    kite(400, span * 0.075, 48, 0.3, p.aqua, p.pink, 40);
    kite(735, span * 0.075, 52, -0.25, p.pink, p.green, 1040);
    return [span * 0.45, H * 0.95];
  },

  tricolour(c, H, p, t = 0) {
    sky(c, H, p);
    const wave = (top, color, shift) => {
      c.fillStyle = color;
      c.beginPath();
      if (top) {
        c.moveTo(0, 0);
        c.lineTo(W, 0);
        c.lineTo(W, H * 0.05 + shift);
        c.bezierCurveTo(W * 0.66, H * (0.17 + swing(t, shift / 80) * 0.035) + shift, W * 0.4, H * (-0.02 + swing(t, 0.3 + shift / 80) * 0.035) + shift, 0, H * 0.12 + shift);
      } else {
        c.moveTo(0, H);
        c.lineTo(W, H);
        c.lineTo(W, H * 0.88 - shift);
        c.bezierCurveTo(W * 0.6, H * (1.02 + swing(t, shift / 80) * 0.035) - shift, W * 0.34, H * (0.83 + swing(t, 0.3 + shift / 80) * 0.035) - shift, 0, H * 0.95 - shift);
      }
      c.fill();
    };
    c.globalAlpha = 0.35;
    wave(true, '#ff9933', 34);
    wave(false, '#138808', 34);
    c.globalAlpha = 1;
    wave(true, '#ff9933', 0);
    wave(false, '#138808', 0);
    const x = W / 2, y = H * 0.28, R = 92;
    c.strokeStyle = p.chakra;
    c.lineWidth = 10;
    c.beginPath();
    c.arc(x, y, R, 0, TAU);
    c.stroke();
    c.lineWidth = 4;
    for (let i = 0; i < 24; i++) {
      const a = ((i + t * 2) / 24) * TAU;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R);
      c.stroke();
    }
    disc(c, x, y, 17, p.chakra);
    return [y + R + 30, H * 0.83];
  },

  balloons(c, H, p, t = 0) {
    sky(c, H, p);
    const span = Math.min(H, 1300);
    const balloon = (x0, y0, r, color) => {
      const x = x0 + swing(t, x0 / 400) * 9, y = y0 + swing(t, x0 / 300 + 0.3) * 20;
      c.strokeStyle = p.ink;
      c.globalAlpha = 0.5;
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(x, y + r * 1.2);
      c.bezierCurveTo(x - 24, y + r * 1.9, x + 26, y + r * 2.3, x, y + r * 3);
      c.stroke();
      c.globalAlpha = 1;
      c.fillStyle = color;
      c.beginPath();
      c.ellipse(x, y, r, r * 1.2, 0, 0, TAU);
      c.fill();
      poly(c, [[x, y + r * 1.14], [x - 13, y + r * 1.36], [x + 13, y + r * 1.36]], color);
      c.globalAlpha = 0.4;
      c.fillStyle = '#fff';
      c.beginPath();
      c.ellipse(x - r * 0.4, y - r * 0.5, r * 0.13, r * 0.28, 0.5, 0, TAU);
      c.fill();
      c.globalAlpha = 1;
    };
    balloon(110, span * 0.29, 78, p.aqua);
    balloon(245, span * 0.2, 88, p.pink);
    balloon(400, span * 0.25, 62, p.gold);
    balloon(985, span * 0.29, 76, p.pink);
    balloon(845, span * 0.2, 90, p.gold);
    balloon(690, span * 0.25, 60, p.aqua);
    balloon(545, span * 0.19, 74, p.orange);
    const sag = (x) => 18 + Math.sin((x / W) * Math.PI) * 48;
    for (let x = 0; x < W; x += 72) {
      poly(c, [[x + 3, sag(x)], [x + 69, sag(x + 72)], [x + 36, sag(x + 36) + 58]], [p.pink, p.gold, p.aqua, p.orange][(x / 72) % 4]);
    }
    return [span * 0.45 + 30, H * 0.95];
  },
};

/* ---------- Animation ----------
   t = 0 se 1 tak ek loop. Har column ke tukde ek loop mein bilkul agle
   tukde ki jagah pahunchte hain, isliye GIF bina jhatke ke repeat hota hai. */
const LOOP_MS = 4800;
function stream(H, t, seed, cols, per, dir, draw) {
  const r = rng(seed);
  for (let i = 0; i < cols; i++) {
    const x0 = ((i + r()) / cols) * W, off = r(), a = r(), b = r();
    for (let j = 0; j < per; j++) {
      const f = ((j + off + t * 2) / per) % 1;
      const y = (dir > 0 ? f : 1 - f) * (H + 100) - 50;
      draw(x0, y, f, a, b, i);
    }
  }
}
const isLight = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return (n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11 > 170;
};
const EFFECTS = {
  none: { label: 'Koi nahi', draw() {} },
  snow: {
    label: 'Snow',
    draw(c, H, t, p) {
      const color = isLight(p.bg1) ? '#7ba6be' : '#ffffff';
      const per = Math.round(H / 270);
      stream(H, t, 101, 30, per, 1, (x, y, f, a, b) => {
        c.globalAlpha = 0.65 + b * 0.35;
        disc(c, x + Math.sin(f * TAU * 2 + a * TAU) * 26, y, 4 + a * 7, color);
      });
    },
  },
  fireworks: {
    label: 'Aatishbaazi',
    draw(c, H, t, p) {
      const colors = [p.gold, p.pink, p.aqua, p.red, p.green].filter(Boolean);
      if (!colors.length) colors.push('#ff9933', '#138808', p.chakra);
      const r = rng(202);
      c.lineCap = 'round';
      for (let i = 0; i < 7; i++) {
        const x = (i % 2 ? 0.72 : 0.04) * W + r() * 0.24 * W;
        const y = (0.08 + r() * 0.62) * H;
        const R = 130 + r() * 90;
        const q = ((t * 2 + i / 7) % 1) / 0.62;
        if (q >= 1) continue;
        const out = 1 - Math.pow(1 - q, 3);
        c.globalAlpha = Math.min(1, (1 - q) * 1.6);
        c.strokeStyle = colors[i % colors.length];
        c.lineWidth = 6;
        for (let k = 0; k < 18; k++) {
          const a = (k / 18) * TAU, d = R * out * (k % 2 ? 1 : 0.7);
          const X = x + Math.cos(a) * d, Y = y + Math.sin(a) * d + q * q * 34;
          c.beginPath();
          c.moveTo(x + Math.cos(a) * d * 0.72, y + Math.sin(a) * d * 0.72 + q * q * 24);
          c.lineTo(X, Y);
          c.stroke();
          disc(c, X, Y, 6, colors[(i + 1) % colors.length]);
        }
      }
    },
  },
  confetti: {
    label: 'Confetti',
    draw(c, H, t, p) {
      const colors = p.chakra ? ['#ff9933', '#138808', p.chakra] : [p.gold, p.pink || p.red, p.aqua || p.land || p.orange, p.orange || p.tree2 || p.ink];
      stream(H, t, 303, 26, Math.max(2, Math.round(H / 480)), 1, (x, y, f, a, b, i) => {
        c.save();
        c.translate(x + Math.sin(f * TAU * 2 + a * TAU) * 40, y);
        c.rotate(f * TAU * 2 + b * TAU);
        c.scale(1, Math.cos(f * TAU * 5 + a * TAU));
        c.fillStyle = colors[i % colors.length];
        c.fillRect(-15, -8, 30, 16);
        c.restore();
      });
    },
  },
  petals: {
    label: 'Phool',
    draw(c, H, t) {
      stream(H, t, 404, 20, Math.max(2, Math.round(H / 420)), 1, (x, y, f, a, b, i) => {
        c.save();
        c.translate(x + Math.sin(f * TAU * 2 + a * TAU) * 55, y);
        c.rotate(Math.sin(f * TAU * 3 + b * TAU) * 1.3);
        c.fillStyle = ['#ff8a1f', '#ffb52b', '#e8443a'][i % 3];
        c.beginPath();
        c.moveTo(0, -20 - a * 8);
        c.quadraticCurveTo(20, 0, 0, 18);
        c.quadraticCurveTo(-20, 0, 0, -20 - a * 8);
        c.fill();
        c.restore();
      });
    },
  },
  embers: {
    label: 'Chingari',
    draw(c, H, t) {
      stream(H, t, 505, 24, Math.round(H / 360), -1, (x, y, f, a, b, i) => {
        c.globalAlpha = Math.max(0, 1 - f * 1.05);
        disc(c, W / 2 + (x - W / 2) * (0.35 + f * 0.75) + Math.sin(f * TAU * 3 + a * TAU) * 24, y, 3 + b * 6, i % 2 ? '#ffd75a' : '#ff8a2a');
      });
    },
  },
  sparkle: {
    label: 'Chamak',
    draw(c, H, t, p) {
      const r = rng(606);
      const n = Math.round(H / 32);
      for (let i = 0; i < n; i++) {
        const x = r() * W, y = r() * H, R = 14 + r() * 22;
        const k = Math.sin(((t * 2 + r()) % 1) * TAU);
        if (k > 0.05) star(c, x, y, R * k, i % 3 ? p.gold || '#f0a020' : p.ink, 4, 0.18);
      }
    },
  },
};
const THEME_EFFECT = { christmas: 'snow', newyear: 'fireworks', lohri: 'embers', sankranti: 'petals', republic: 'confetti', birthday: 'confetti' };
function drawEffect(c, H, t) {
  c.save();
  EFFECTS[state.effect].draw(c, H, t, PALETTES[state.occ.id][state.pal]);
  c.restore();
}

/* ---------- Colours ---------- */
const xmas = { trunk: '#5b3420', snow: '#ffffff' };
const PALETTES = {
  christmas: [
    { ...xmas, name: 'Hara', bg1: '#08362a', bg2: '#17664b', ink: '#fff6e0', red: '#e0353f', gold: '#f7bd36', land: '#eef7f3', land2: '#b9d8cc', tree: '#0a4a36', tree2: '#2c8f68' },
    { ...xmas, name: 'Laal', bg1: '#8f1026', bg2: '#c8253c', ink: '#fff4e2', red: '#7a0c1f', gold: '#f8c33f', land: '#fff7ee', land2: '#f3c9c2', tree: '#0c4d38', tree2: '#1d7a58' },
    { ...xmas, name: 'Neela', bg1: '#0c1a45', bg2: '#2f52a6', ink: '#ffffff', red: '#ea4a56', gold: '#ffd257', land: '#eef4ff', land2: '#a9bfeb', tree: '#123a5a', tree2: '#2a7a86' },
    { ...xmas, name: 'Barfila', bg1: '#c4dfec', bg2: '#eaf4f8', ink: '#10382d', red: '#c5203a', gold: '#e3a21f', land: '#ffffff', land2: '#d2e6ee', tree: '#12694b', tree2: '#2f9069' },
  ],
  newyear: [
    { name: 'Raat', bg1: '#0f1038', bg2: '#4a2380', ink: '#ffffff', gold: '#ffcb42', pink: '#ff5580', aqua: '#46d8e4', city: '#0a0a26' },
    { name: 'Sunehra', bg1: '#111113', bg2: '#352b16', ink: '#fbe8b6', gold: '#e9b93d', pink: '#fff3cf', aqua: '#bd8b2e', city: '#070708' },
    { name: 'Subah', bg1: '#ff6a5f', bg2: '#ffbd59', ink: '#36103c', gold: '#fff08a', pink: '#ffffff', aqua: '#7a2a93', city: '#36103c' },
    { name: 'Firozi', bg1: '#003e48', bg2: '#0a8580', ink: '#ffffff', gold: '#ffd650', pink: '#ff8463', aqua: '#c9fff3', city: '#002b33' },
  ],
  lohri: [
    { name: 'Raat', bg1: '#1b0f35', bg2: '#5c1f3d', ink: '#fff1d6', gold: '#ffe169', orange: '#ff9d2e', pink: '#e8432e', city: '#2a1220', glow: 'rgba(255,140,40,.55)' },
    { name: 'Neela', bg1: '#071d33', bg2: '#17456a', ink: '#ffffff', gold: '#ffe169', orange: '#ff9d2e', pink: '#e8432e', city: '#0a2233', glow: 'rgba(255,150,50,.45)' },
    { name: 'Laal', bg1: '#5a0d1c', bg2: '#97242a', ink: '#ffeecb', gold: '#fff0a0', orange: '#ffb13b', pink: '#f4622e', city: '#3a0812', glow: 'rgba(255,170,60,.45)' },
  ],
  sankranti: [
    { name: 'Aasmaan', bg1: '#4fb4e6', bg2: '#d4effb', ink: '#0e2f52', gold: '#ffc930', pink: '#dd2f62', green: '#1d8a55', orange: '#f26a21', aqua: '#1f4fa3', cloud: 'rgba(255,255,255,.8)' },
    { name: 'Dhoop', bg1: '#ffc23d', bg2: '#ffecb5', ink: '#4e1a10', gold: '#fff3c9', pink: '#cf2150', green: '#14774f', orange: '#e2501b', aqua: '#1767a8', cloud: 'rgba(255,255,255,.6)' },
    { name: 'Shaam', bg1: '#5a2d82', bg2: '#ee7a5d', ink: '#ffffff', gold: '#ffd84d', pink: '#ff4d7d', green: '#38c98d', orange: '#ff9b3d', aqua: '#59d3f0', cloud: 'rgba(255,255,255,.22)' },
  ],
  republic: [
    { name: 'Safed', bg1: '#ffffff', bg2: '#f3f6fa', ink: '#0d1f5c', chakra: '#0b2a8f' },
    { name: 'Neela', bg1: '#0b1a4d', bg2: '#1a3380', ink: '#ffffff', chakra: '#ffffff' },
  ],
  birthday: [
    { name: 'Gulabi', bg1: '#ffd0dc', bg2: '#fff0f3', ink: '#4a1035', gold: '#ffb82e', pink: '#e83e74', aqua: '#23a6b8', orange: '#f7733d' },
    { name: 'Jamuni', bg1: '#33186b', bg2: '#6b3bb5', ink: '#ffffff', gold: '#ffd24a', pink: '#ff6a9a', aqua: '#5fe0e4', orange: '#ff9250' },
    { name: 'Aasmani', bg1: '#a9dff2', bg2: '#eaf8fd', ink: '#0f3350', gold: '#ffbf32', pink: '#ec4d6d', aqua: '#1d7fc0', orange: '#f5793b' },
  ],
};

/* ---------- Occasions aur messages ---------- */
const OCCASIONS = [
  {
    id: 'christmas', label: 'Christmas', date: [12, 25], scenes: ['dance', 'snowNight', 'bigTree', 'baubles'],
    title: { hing: 'Merry Christmas', hi: 'क्रिसमस की शुभकामनाएँ', en: 'Merry Christmas' },
    msg: {
      hing: ['Aapke ghar mein khushiyan, pyaar aur roshni bani rahe.', 'Santa aapke liye dher saari khushiyan laaye!', 'Hamare sabhi customers ko Christmas ki dher saari shubhkamnayein. Aapke saath ke liye dhanyavaad!'],
      hi: ['आपके घर में खुशियाँ, प्यार और रोशनी बनी रहे।', 'यह क्रिसमस आपके जीवन में नई उमंग लाए।', 'हमारे सभी ग्राहकों को क्रिसमस की हार्दिक शुभकामनाएँ। आपके साथ के लिए धन्यवाद!'],
      en: ['Wishing you a home full of love, light and laughter.', 'May your day be warm, bright and full of cake!', 'To all our customers: thank you for your trust. Have a wonderful Christmas!'],
    },
  },
  {
    id: 'newyear', label: 'New Year', date: [1, 1], scenes: ['dance', 'fireworks', 'bigYear', 'midnight'],
    title: { hing: `Happy New Year ${YEAR}`, hi: `नव वर्ष ${YEAR} की शुभकामनाएँ`, en: `Happy New Year ${YEAR}` },
    msg: {
      hing: ['Naya saal aapke liye sehat, khushi aur kamyabi laaye.', 'Purani yaadein saath, nayi shuruaat ke liye taiyaar!', 'Hamare sabhi customers ko naye saal ki shubhkamnayein. Is saal bhi aapki seva mein haazir!'],
      hi: ['नया साल आपके लिए सेहत, खुशी और सफलता लाए।', 'नई उम्मीदें, नए सपने और एक नई शुरुआत।', 'हमारे सभी ग्राहकों को नए साल की शुभकामनाएँ। इस साल भी आपकी सेवा में हाज़िर!'],
      en: ['Wishing you good health, happiness and success all year.', 'New dreams, new chances and a fresh start for all of us.', 'To all our customers: thank you for a great year. We look forward to serving you again!'],
    },
  },
  {
    id: 'lohri', label: 'Lohri', date: [1, 13], scenes: ['dance', 'bonfire'],
    title: { hing: 'Happy Lohri', hi: 'लोहड़ी की लख-लख बधाइयाँ', en: 'Happy Lohri' },
    msg: {
      hing: ['Lohri ki aag aapke saare gham jala de aur khushiyan bhar de.', 'Rewdi, moongphali aur apno ka saath. Lohri mubarak!', 'Hamare sabhi customers ko Lohri ki lakh lakh badhaiyan!'],
      hi: ['लोहड़ी की आग आपके जीवन में गर्माहट और खुशियाँ भर दे।', 'रेवड़ी, मूँगफली और अपनों का साथ। लोहड़ी मुबारक!', 'हमारे सभी ग्राहकों को लोहड़ी की हार्दिक बधाई!'],
      en: ['May the Lohri fire bring warmth and joy to your home.', 'Rewri, peanuts, music and family. Have a lovely Lohri!', 'Warm Lohri wishes to all our customers and their families!'],
    },
  },
  {
    id: 'sankranti', label: 'Makar Sankranti', date: [1, 14], scenes: ['dance', 'kites'],
    title: { hing: 'Happy Makar Sankranti', hi: 'मकर संक्रांति की शुभकामनाएँ', en: 'Happy Makar Sankranti' },
    msg: {
      hing: ['Aapke sapne patang ki tarah oonchi udaan bharein.', 'Til-gud ki mithaas aapke rishton mein bani rahe.', 'Hamare sabhi customers ko Makar Sankranti ki shubhkamnayein!'],
      hi: ['आपके सपने पतंग की तरह ऊँची उड़ान भरें।', 'तिल-गुड़ की मिठास आपके रिश्तों में बनी रहे।', 'हमारे सभी ग्राहकों को मकर संक्रांति की शुभकामनाएँ!'],
      en: ['May your dreams fly as high as the kites today.', 'Wishing you days as sweet as til and jaggery.', 'Happy Makar Sankranti to all our customers and their families!'],
    },
  },
  {
    id: 'republic', label: 'Republic Day', date: [1, 26], scenes: ['dance', 'tricolour'],
    title: { hing: 'Happy Republic Day', hi: 'गणतंत्र दिवस की शुभकामनाएँ', en: 'Happy Republic Day' },
    msg: {
      hing: ['Humein apne desh aur apne samvidhan par garv hai. Jai Hind!', 'Desh ke har veer ko naman. Jai Hind!', 'Hamari poori team ki taraf se Gantantra Diwas ki shubhkamnayein!'],
      hi: ['हमें अपने देश और अपने संविधान पर गर्व है। जय हिन्द!', 'देश के हर वीर को नमन। जय हिन्द!', 'हमारी पूरी टीम की ओर से गणतंत्र दिवस की शुभकामनाएँ!'],
      en: ['Proud of our country and our Constitution. Jai Hind!', 'Saluting everyone who serves the nation. Jai Hind!', 'Republic Day greetings from our entire team!'],
    },
  },
  {
    id: 'birthday', label: 'Birthday', date: null, scenes: ['dance', 'balloons'],
    title: { hing: 'Happy Birthday', hi: 'जन्मदिन मुबारक', en: 'Happy Birthday' },
    msg: {
      hing: ['Aapki har khwahish poori ho. Janamdin mubarak!', 'Cake bada ho aur khushiyan usse bhi badi!', 'Hamari poori team ki taraf se janamdin ki shubhkamnayein!'],
      hi: ['आपकी हर ख्वाहिश पूरी हो।', 'हँसते रहिए, मुस्कुराते रहिए।', 'हमारी पूरी टीम की ओर से जन्मदिन की शुभकामनाएँ!'],
      en: ['May this year bring you everything you wish for.', 'Big cake, bigger smiles. Enjoy your day!', 'Birthday wishes from our entire team!'],
    },
  },
];

function daysLeft([m, d]) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let t = new Date(now.getFullYear(), m - 1, d);
  if (t < today) t = new Date(now.getFullYear() + 1, m - 1, d);
  return Math.round((t - today) / 864e5);
}
OCCASIONS.forEach((o) => { o.days = o.date ? daysLeft(o.date) : Infinity; });
OCCASIONS.sort((a, b) => (a.days === b.days ? 0 : a.days - b.days));

/* ---------- State ---------- */
const state = {
  occ: OCCASIONS[0], scene: OCCASIONS[0].scenes[0], pal: 0, H: 1080, lang: 'hing',
  font: 'Yatra One', sender: '', contact: '', logo: null, photo: null, people: [],
  dancers: 3, faces: [null, null, null],
  raw: null, cut: false, zoom: 1, place: null, // photo ka asli roop, AI cutout, size aur jagah
  effect: THEME_EFFECT[OCCASIONS[0].id],
};
const texts = {}; // har occasion + bhasha ka apna text, taaki edit kho na jaye
function text() {
  const key = state.occ.id + state.lang;
  if (!texts[key]) texts[key] = { title: state.occ.title[state.lang], msg: state.occ.msg[state.lang][0], i: 0 };
  return texts[key];
}

/* ---------- Post drawing ---------- */
// Lines ko barabar rakho, taaki aakhri line mein akela shabd na bache
function wrap(c, str, max) {
  const lines = breakLines(c, str, max);
  let best = lines;
  for (let m = max - 30; m > max * 0.5; m -= 30) {
    const next = breakLines(c, str, m);
    if (next.length > lines.length) break;
    best = next;
  }
  return best;
}
function breakLines(c, str, max) {
  const lines = [];
  for (const para of str.split('\n')) {
    let line = '';
    for (const word of para.trim().split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (line && c.measureText(next).width > max) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    if (line) lines.push(line);
  }
  return lines;
}
function widest(c, lines) {
  return Math.max(0, ...lines.map((l) => c.measureText(l).width));
}

let photoBox = null; // aakhri baar photo kahan bani, drag ke liye
function drawPhoto(c, p, cx, cy, d) {
  const im = state.photo;
  if (state.cut) {
    const w = (im.width / im.height) * d;
    c.drawImage(im, cx - w / 2, cy - d / 2, w, d);
    photoBox = { x: cx, y: cy, w, h: d };
    return;
  }
  const r = d / 2;
  disc(c, cx, cy, r, p.ink);
  c.save();
  c.beginPath();
  c.arc(cx, cy, r - 8, 0, TAU);
  c.clip();
  const k = Math.max(d / im.width, d / im.height);
  c.drawImage(im, cx - (im.width * k) / 2, cy - (im.height * k) / 2, im.width * k, im.height * k);
  c.restore();
  photoBox = { x: cx, y: cy, w: d, h: d };
}

function drawText(c, p, [y0, y1], person, glint) {
  const t = text();
  const hello = person ? { hing: `${person} ji,`, hi: `${person} जी,`, en: `Dear ${person},` }[state.lang] : '';
  const room = y1 - y0;
  const big = Math.min(1.25, Math.max(1, room / 620));
  let s, L;
  // Jab tak sab fit na ho, thoda-thoda chhota karo
  for (s = big; s > 0.3; s -= 0.03) {
    const tf = `400 ${132 * s}px "${state.font}", "Mukta", sans-serif`;
    const mf = `600 ${Math.max(44 * s, 26)}px "Mukta", sans-serif`;
    c.font = tf.replace('400', state.font === 'Baloo 2' ? '700' : '400');
    const titleFont = c.font;
    const title = wrap(c, t.title, 930);
    const titleW = widest(c, title);
    c.font = mf;
    const msg = wrap(c, t.msg, 800);
    const msgW = widest(c, msg);
    const d = state.photo && !state.place ? Math.min((state.cut ? 420 : 330) * s * state.zoom, room * (state.zoom > 1 ? 0.68 : 0.5)) : 0;
    const th = 132 * s * 1.2, mh = Math.max(44 * s, 26) * 1.38;
    const h = (d ? d + 22 * s : 0) + (hello ? mh * 1.15 : 0) + title.length * th + (msg.length ? 14 * s + msg.length * mh : 0);
    L = { titleFont, mf, title, msg, d, th, mh, h };
    if (h <= room && titleW <= 960 && msgW <= 960) break;
  }
  let y = y0 + Math.max(0, (room - L.h) / 2);
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  if (L.d) {
    drawPhoto(c, p, W / 2, y + L.d / 2, L.d);
    y += L.d + 22 * s;
  }
  c.fillStyle = p.ink;
  if (hello) {
    c.font = L.mf;
    c.fillText(hello, W / 2, y + L.mh / 2, 960);
    y += L.mh * 1.15;
  }
  c.font = L.titleFont;
  const g = glint.getContext('2d');
  Object.assign(g, { font: L.titleFont, textAlign: 'center', textBaseline: 'middle', fillStyle: isLight(p.ink) ? p.gold || '#ffd24a' : p.red || p.pink || '#ff9933' });
  L.title.forEach((l) => {
    c.save();
    c.shadowColor = p.bg1;
    c.shadowBlur = 24;
    c.fillText(l, W / 2, y + L.th / 2, 980);
    c.restore();
    g.fillText(l, W / 2, y + L.th / 2, 980);
    y += L.th;
  });
  y += 14 * s;
  c.font = L.mf;
  L.msg.forEach((l) => { c.fillText(l, W / 2, y + L.mh / 2, 980); y += L.mh; });
  if (state.photo && state.place) drawPhoto(c, p, state.place.x, state.place.y, (state.cut ? 420 : 330) * state.zoom);
}

// FreeVid ka watermark. Jin designs mein tasveer neeche hai unme upar, baaki mein neeche aata hai.
const MARK_TOP = ['dance', 'snowNight', 'bigTree', 'fireworks', 'midnight', 'bonfire'];
const MARK_SPACE = 138;
const brandLogo = new Image();
brandLogo.src = KUSASO_LOGO;
const brandReady = brandLogo.decode().then(() => redraw(), () => {});
function drawMark(c, inner) {
  if (!brandLogo.naturalWidth) return;
  const h = 84, w = (h * brandLogo.naturalWidth) / brandLogo.naturalHeight;
  const bw = w + 32, bh = h + 24;
  const x = W - bw - 24, y = MARK_TOP.includes(state.scene) ? 24 : inner - bh - 24;
  c.save();
  c.fillStyle = '#ffffff';
  c.shadowColor = 'rgba(0,0,0,.28)';
  c.shadowBlur = 14;
  c.beginPath();
  c.roundRect(x, y, bw, bh, 16);
  c.fill();
  c.restore();
  c.drawImage(brandLogo, x + 16, y + 12, w, h);
}
function drawFooter(c, p, H, fh) {
  c.fillStyle = p.ink;
  c.fillRect(0, H - fh, W, fh);
  const { sender, contact, logo } = state;
  const cy = H - fh / 2;
  let lw = 0, lh = 0;
  if (logo) {
    const k = Math.min(210 / logo.width, 96 / logo.height);
    lw = logo.width * k;
    lh = logo.height * k;
  }
  const nameFont = '700 46px "Mukta", sans-serif';
  const contactFont = '600 32px "Mukta", sans-serif';
  c.font = nameFont;
  const nw = c.measureText(sender).width;
  c.font = contactFont;
  const cw = c.measureText(contact).width;
  const gap = logo && (sender || contact) ? 28 : 0;
  const tile = logo ? lw + 16 : 0;
  const tw = Math.min(Math.max(nw, cw), 1000 - tile - gap);
  let x = (W - tile - gap - tw) / 2;
  if (logo) {
    c.fillStyle = '#fff';
    c.beginPath();
    c.roundRect(x, cy - lh / 2 - 8, tile, lh + 16, 10);
    c.fill();
    c.drawImage(logo, x + 8, cy - lh / 2, lw, lh);
    x += tile + gap;
  }
  c.textAlign = logo ? 'left' : 'center';
  c.textBaseline = 'middle';
  if (!logo) x = W / 2;
  c.fillStyle = p.bg1;
  const both = sender && contact;
  c.font = nameFont;
  if (sender) c.fillText(sender, x, cy + (both ? -20 : 3), tw || 1);
  c.font = contactFont;
  if (contact) c.fillText(contact, x, cy + (both ? 28 : 3), tw || 1);
}

function blank(w, h) {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  return cv;
}
// Text ek baar banta hai; scene aur animation har frame mein uske peeche chalte hain.
function layers(person = state.people[0]) {
  const H = state.H;
  const p = PALETTES[state.occ.id][state.pal];
  const fh = state.sender || state.contact || state.logo ? 140 : 0;
  const front = blank(W, H), glint = blank(W, H), fx = blank(W, H);
  const zone = scenes[state.scene](fx.getContext('2d'), H - fh, p);
  const c = front.getContext('2d');
  if (MARK_TOP.includes(state.scene)) zone[0] = Math.max(zone[0], MARK_SPACE);
  else zone[1] = Math.min(zone[1], H - fh - MARK_SPACE);
  drawText(c, p, zone, person, glint);
  drawMark(c, H - fh);
  if (fh) drawFooter(c, p, H, fh);
  // Text ke aas-paas animation mita do, taaki padhna aasan rahe
  const mask = blank(W, H), m = mask.getContext('2d');
  [[22, 0.3], [13, 1]].forEach(([d, alpha]) => {
    m.globalAlpha = alpha;
    for (let k = 0; k < 12; k++) m.drawImage(front, Math.cos((k / 12) * TAU) * d, Math.sin((k / 12) * TAU) * d);
  });
  return { front, mask, fx, glint, shine: blank(W, H), H, inner: H - fh, p, scene: scenes[state.scene] };
}
// pop = 0 se 1: card khulne par text uchhal kar aata hai
function compose(canvas, L, t, pop = 1) {
  if (canvas.width !== W || canvas.height !== L.H) {
    canvas.width = W;
    canvas.height = L.H;
  }
  const c = canvas.getContext('2d');
  c.save();
  c.beginPath();
  c.rect(0, 0, W, L.inner);
  c.clip();
  L.scene(c, L.inner, L.p, t);
  c.restore();
  const e = L.fx.getContext('2d');
  e.clearRect(0, 0, W, L.H);
  drawEffect(e, L.H, t);
  e.globalCompositeOperation = 'destination-out';
  e.drawImage(L.mask, 0, 0);
  e.globalCompositeOperation = 'source-over';
  c.drawImage(L.fx, 0, 0);
  const k = pop - 1;
  const size = pop < 1 ? 1 + 2.7 * k * k * k + 1.7 * k * k : 1;
  c.save();
  c.globalAlpha = Math.min(1, pop * 3);
  c.translate(W / 2, L.H / 2);
  c.scale(size, size);
  c.translate(-W / 2, -L.H / 2);
  c.drawImage(L.front, 0, 0);
  // Heading par chamak ki ek lakeer guzarti hai
  const at = -350 + ((t * 1.8) % 1.8) * (W + 700);
  if (t < 1 / 1.8) {
    const s = L.shine.getContext('2d');
    s.globalCompositeOperation = 'source-over';
    s.clearRect(0, 0, W, L.H);
    s.drawImage(L.glint, 0, 0);
    const g = s.createLinearGradient(at - 170, 0, at + 170, 90);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.5, '#000');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    s.globalCompositeOperation = 'destination-in';
    s.fillStyle = g;
    s.fillRect(0, 0, W, L.H);
    c.drawImage(L.shine, 0, 0);
  }
  c.restore();
}
const STILL = 0.3; // photo mein animation ka yeh pal aata hai

/* ---------- Music ----------
   Koi audio file nahi: sur browser khud banata hai (Web Audio).
   Jingle Bells, Auld Lang Syne aur Happy Birthday public domain dhunein hain,
   baaki festivals ki dhun is tool ke liye banayi gayi hai.
   Format: [sur, kitni beat]. Sur = middle C se semitone. */
const TUNES = {
  christmas: { bpm: 200, notes: [[4, 1], [4, 1], [4, 2], [4, 1], [4, 1], [4, 2], [4, 1], [7, 1], [0, 1.5], [2, 0.5], [4, 4], [5, 1], [5, 1], [5, 1.5], [5, 0.5], [5, 1], [4, 1], [4, 1], [4, 0.5], [4, 0.5], [4, 1], [2, 1], [2, 1], [4, 1], [2, 2], [7, 2],
    [4, 1], [4, 1], [4, 2], [4, 1], [4, 1], [4, 2], [4, 1], [7, 1], [0, 1.5], [2, 0.5], [4, 4], [5, 1], [5, 1], [5, 1.5], [5, 0.5], [5, 1], [4, 1], [4, 1], [4, 0.5], [4, 0.5], [7, 1], [7, 1], [5, 1], [2, 1], [0, 4]] },
  newyear: { bpm: 100, notes: [[-5, 1], [0, 1.5], [0, 0.5], [0, 1], [4, 1], [2, 1.5], [0, 0.5], [2, 1], [4, 1], [0, 1.5], [0, 0.5], [4, 1], [7, 1], [9, 3], [9, 1], [7, 1.5], [4, 0.5], [4, 1], [0, 1], [2, 1.5], [0, 0.5], [2, 1], [4, 1], [0, 1.5], [-3, 0.5], [-3, 1], [-5, 1], [0, 3]] },
  birthday: { bpm: 125, notes: [[-5, 0.75], [-5, 0.25], [-3, 1], [-5, 1], [0, 1], [-1, 2], [-5, 0.75], [-5, 0.25], [-3, 1], [-5, 1], [2, 1], [0, 2], [-5, 0.75], [-5, 0.25], [7, 1], [4, 1], [0, 1], [-1, 1], [-3, 1], [5, 0.75], [5, 0.25], [4, 1], [0, 1], [2, 1], [0, 3]] },
  folk: { bpm: 150, dhol: true, notes: [[0, 1], [4, 0.5], [5, 0.5], [7, 1], [7, 1], [9, 0.5], [7, 0.5], [5, 1], [4, 2], [5, 1], [4, 0.5], [2, 0.5], [4, 1], [0, 1], [2, 0.5], [4, 0.5], [2, 1], [0, 2],
    [7, 1], [9, 0.5], [10, 0.5], [12, 1], [12, 1], [10, 0.5], [9, 0.5], [7, 1], [9, 2], [7, 1], [5, 0.5], [4, 0.5], [5, 1], [2, 1], [4, 0.5], [2, 0.5], [0, 1], [0, 2]] },
};
const sound = {
  ctx: null, out: null, playing: false, timer: 0,
  start() {
    if (!this.ctx) {
      const A = window.AudioContext || window.webkitAudioContext;
      if (!A) return false;
      this.ctx = new A();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return true;
  },
  bell(to, at, semi, len, vol) {
    const f = 523.25 * Math.pow(2, semi / 12);
    [[1, 1], [2, 0.35], [3, 0.16], [4.2, 0.08]].forEach(([m, v], i) => {
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.frequency.value = f * m;
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(vol * v, at + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, at + Math.max(0.35, len * 1.3) / (1 + i * 0.5));
      o.connect(g).connect(to);
      o.start(at);
      o.stop(at + len * 1.4 + 0.5);
    });
  },
  bass(to, at, semi, len) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = 'triangle';
    o.frequency.value = 130.8 * Math.pow(2, semi / 12);
    g.gain.setValueAtTime(0.16, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    o.connect(g).connect(to);
    o.start(at);
    o.stop(at + len);
  },
  drum(to, at, low, vol) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.frequency.setValueAtTime(low ? 150 : 420, at);
    o.frequency.exponentialRampToValueAtTime(low ? 55 : 230, at + 0.12);
    g.gain.setValueAtTime(vol, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + (low ? 0.3 : 0.12));
    o.connect(g).connect(to);
    o.start(at);
    o.stop(at + 0.32);
  },
  // Ek baar poori dhun schedule karo; kitne second lambi hai woh lautao
  schedule(to, id, at, until = Infinity) {
    const tune = TUNES[id] || TUNES.folk, beat = 60 / tune.bpm;
    let x = 0;
    for (const [semi, len] of tune.notes) {
      if (at + x * beat >= until) break;
      this.bell(to, at + x * beat, semi, len * beat, 0.2);
      x += len;
    }
    for (let b = 0; b < x; b++) {
      const when = at + b * beat;
      if (tune.dhol) {
        this.drum(to, when, b % 2 === 0, 0.42);
        this.drum(to, when + beat * 0.5, false, 0.16);
        if (b % 4 === 3) this.drum(to, when + beat * 0.75, true, 0.3);
      } else if (b % 2 === 0) this.bass(to, when, b % 8 < 4 ? 0 : -5, beat * 1.8);
    }
    return x * beat;
  },
  play(id) {
    this.stop();
    if (!this.start()) return;
    this.playing = true;
    this.out = this.ctx.createGain();
    this.out.connect(this.ctx.destination);
    const loop = (at) => {
      const len = this.schedule(this.out, id, at);
      this.timer = setTimeout(() => loop(at + len), Math.max(0, (at + len - this.ctx.currentTime - 0.3) * 1000));
    };
    loop(this.ctx.currentTime + 0.06);
    $('music').textContent = 'Music band karein';
  },
  stop() {
    clearTimeout(this.timer);
    this.playing = false;
    if (this.out) this.out.disconnect();
    this.out = null;
    $('music').textContent = 'Music chalayein';
  },
  pop() {
    if (card.mute || !this.start()) return;
    const at = this.ctx.currentTime;
    this.drum(this.ctx.destination, at, true, 0.16);
    [12, 19, 24].forEach((n, i) => this.bell(this.ctx.destination, at + 0.03 + i * 0.05, n, 0.12, 0.035));
  },
  tick(i) {
    if (card.mute || !this.start()) return;
    this.bell(this.ctx.destination, this.ctx.currentTime, i * 2 - 5, 0.3, 0.22);
  },
};

/* ---------- Tap ke patakhe aur gift ---------- */
let bursts = [];
function addBurst(x, y) {
  sound.pop();
  bursts.push({ x, y, at: performance.now(), seed: 1 + Math.floor(Math.random() * 9999) });
  if (bursts.length > 12) bursts.shift();
}
function drawBursts(c, ms) {
  const p = PALETTES[state.occ.id][state.pal];
  const colors = [p.gold || '#ff9933', p.pink || p.red || '#138808', p.aqua || p.land || p.chakra, '#ffffff'];
  bursts = bursts.filter((b) => ms - b.at < 1100);
  for (const b of bursts) {
    const q = Math.max(0, (ms - b.at) / 1100), r = rng(b.seed);
    c.save();
    c.globalAlpha = Math.min(1, (1 - q) * 2);
    for (let i = 0; i < 34; i++) {
      const a = r() * TAU, d = (90 + r() * 230) * (1 - Math.pow(1 - q, 3));
      const x = b.x + Math.cos(a) * d, y = b.y + Math.sin(a) * d + q * q * 170;
      if (i % 3) star(c, x, y, 9 + r() * 12, colors[i % 4]);
      else disc(c, x, y, 5 + r() * 6, colors[i % 4]);
    }
    c.restore();
  }
}
const card = { on: false, openedAt: 0, shared: false, mute: false, turn: 0 };
// Har festival ka apna surprise
const OPENERS = {
  newyear: { ms: 5000, cta: { hing: 'Countdown shuru karein', hi: 'काउंटडाउन शुरू करें', en: 'Start the countdown' }, draw: drawCountdown },
  birthday: { ms: 1500, cta: { hing: 'Candle bujhayein', hi: 'मोमबत्ती बुझाएँ', en: 'Blow out the candles' }, draw: drawCake },
  lohri: { ms: 1700, cta: { hing: 'Lohri jalayein', hi: 'लोहड़ी जलाएँ', en: 'Light the bonfire' }, draw: drawLohri },
};
const GIFT = { ms: 800, cta: { hing: 'Gift kholein', hi: 'गिफ्ट खोलें', en: 'Open your gift' }, draw: drawGiftBox };
const opener = () => OPENERS[state.occ.id] || GIFT;

function drawOpener(canvas, ms) {
  const H = state.H, p = PALETTES[state.occ.id][state.pal];
  if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
  const c = canvas.getContext('2d');
  const q = card.openedAt ? Math.max(0, Math.min(1, (ms - card.openedAt) / opener().ms)) : 0;
  const t = calm.matches ? STILL : (ms % LOOP_MS) / LOOP_MS;
  sky(c, H, p);
  if (state.occ.id !== 'lohri') drawEffect(c, H, t);
  else dots(c, H * 0.6, 70, p.ink, 51, 2);
  c.save();
  opener().draw(c, H, p, q, ms, t);
  c.restore();
  const name = state.people[0];
  const line = { hing: name ? `${name} ji, aapke liye!` : 'Aapke liye ek surprise!', hi: name ? `${name} जी, आपके लिए!` : 'आपके लिए एक सरप्राइज़!', en: name ? `${name}, this is for you!` : 'A surprise for you!' }[state.lang];
  c.globalAlpha = Math.max(0, 1 - q * (state.occ.id === 'newyear' ? 12 : 1));
  c.fillStyle = p.ink;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = `${state.font === 'Baloo 2' ? 700 : 400} 84px "${state.font}", "Mukta", sans-serif`;
  c.fillText(line, W / 2, H / 2 - 370, 960);
  c.globalAlpha = 1;
}
function drawCountdown(c, H, p, q) {
  const x = W / 2, y = H / 2 + 40, left = q * 5;
  const n = Math.max(1, 5 - Math.floor(left)), f = q ? left % 1 : 0.3;
  c.lineWidth = 26;
  c.strokeStyle = p.city;
  c.beginPath();
  c.arc(x, y, 290, 0, TAU);
  c.stroke();
  c.strokeStyle = p.gold;
  c.lineCap = 'round';
  c.beginPath();
  c.arc(x, y, 290, -Math.PI / 2, -Math.PI / 2 + TAU * (q ? 1 - f : 1));
  c.stroke();
  const size = 1 + Math.pow(1 - Math.min(1, f * 3), 2) * 0.7;
  c.translate(x, y + 12);
  c.scale(size, size);
  c.fillStyle = [p.pink, p.gold, p.ink][n % 3];
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = '700 400px "Baloo 2", sans-serif';
  c.fillText(n, 0, 0);
}
function drawCake(c, H, p, q, ms, t) {
  const x = W / 2, base = H / 2 + 370;
  c.fillStyle = p.ink;
  c.beginPath();
  c.ellipse(x, base + 6, 350, 34, 0, 0, TAU);
  c.fill();
  [[300, 170, p.pink], [215, 140, p.gold]].forEach(([w, h, color], i) => {
    const y = base - (i ? 310 : 170);
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x - w, y, w * 2, h, 16);
    c.fill();
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.moveTo(x - w, y + 34);
    const n = i ? 6 : 8, step = (w * 2) / n;
    for (let k = 0; k < n; k++) c.quadraticCurveTo(x - w + step * (k + 0.5), y + (k % 2 ? 100 : 72), x - w + step * (k + 1), y + 34);
    c.lineTo(x + w, y + 10);
    c.quadraticCurveTo(x + w, y - 6, x + w - 16, y - 6);
    c.lineTo(x - w + 16, y - 6);
    c.quadraticCurveTo(x - w, y - 6, x - w, y + 10);
    c.fill();
    for (let k = 0; k < n; k++) disc(c, x - w + step * (k + 0.5), y + h - 30, 11, i ? p.pink : p.aqua);
  });
  [-120, 0, 120].forEach((dx, i) => {
    const y = base - 316;
    c.fillStyle = [p.aqua, p.orange, p.aqua][i];
    c.fillRect(x + dx - 12, y - 110, 24, 110);
    const out = Math.min(1, Math.max(0, q * 3 - i * 0.6)); // ek ke baad ek bujhti hai
    const fy = y - 142;
    if (out < 1) {
      const f = (1 - out) * (1 + swing(t, i * 0.3, 9) * 0.08);
      glow(c, x + dx, fy, 120 * f, '#ffc23d', 0.75);
      c.fillStyle = '#ff9a2e';
      c.beginPath();
      c.ellipse(x + dx + out * 24, fy, 17 * f, 34 * f, out * 0.9, 0, TAU);
      c.fill();
      c.fillStyle = '#fff3b0';
      c.beginPath();
      c.ellipse(x + dx + out * 24, fy + 9, 8 * f, 17 * f, out * 0.9, 0, TAU);
      c.fill();
    } else {
      c.globalAlpha = (1 - q) * 0.8;
      for (let k = 0; k < 4; k++) disc(c, x + dx + Math.sin(k * 2 + q * 8) * 14, fy - k * 30 - q * 60, 10 + k * 5, p.ink);
      c.globalAlpha = 1;
    }
  });
}
function drawLohri(c, H, p, q, ms, t) {
  const x = W / 2, base = H / 2 + 380;
  const k = q < 0.25 ? 0 : 1 - Math.pow(1 - (q - 0.25) / 0.75, 2);
  glow(c, x, base - 140, 640, '#ff8c28', k * 0.6);
  fire(c, x, base, 460, p, t, k);
  // Maachis: tap ke baad neeche aati hai
  if (q < 0.3) {
    const m = Math.min(1, q / 0.25);
    c.translate(x + 230 - m * 190, base - 330 + m * 270);
    c.rotate(0.5 + swing(t, 0, 2) * 0.05);
    c.fillStyle = '#e8c48c';
    c.fillRect(0, -8, 190, 16);
    glow(c, -6, -18, 110, '#ffc23d', 0.8);
    c.fillStyle = '#ff9a2e';
    c.beginPath();
    c.ellipse(-4, -20, 19, 38 + swing(t, 0, 9) * 4, -0.5, 0, TAU);
    c.fill();
    disc(c, 0, 0, 13, '#a3202c');
  }
}
function drawGiftBox(c, H, p, q, ms) {
  const box = p.pink || p.red || '#ff9933', bow = p.chakra ? '#138808' : p.gold;
  const x = W / 2, base = H / 2 + 330;
  const wob = q || calm.matches ? 0 : Math.sin(ms / 70) * 0.035 * Math.max(0, Math.sin(ms / 500));
  c.save();
  c.translate(x, base);
  c.rotate(wob);
  c.fillStyle = box;
  c.fillRect(-190, -290, 380, 290);
  c.fillStyle = bow;
  c.fillRect(-32, -290, 64, 290);
  c.globalAlpha = 1 - q;
  c.translate(q * 260, -290 - q * 420);
  c.rotate(q * 0.9);
  c.fillStyle = box;
  c.fillRect(-215, -78, 430, 84);
  c.fillStyle = 'rgba(0,0,0,.16)';
  c.fillRect(-215, -6, 430, 12);
  c.fillStyle = bow;
  c.fillRect(-32, -78, 64, 84);
  c.strokeStyle = bow;
  c.lineWidth = 24;
  [-1, 1].forEach((s) => {
    c.beginPath();
    c.ellipse(s * 68, -122, 66, 36, s * -0.45, 0, TAU);
    c.stroke();
  });
  c.restore();
}
function openGift() {
  if (card.openedAt) return;
  const { ms } = opener();
  card.openedAt = performance.now() - (calm.matches ? ms : 0);
  const turn = ++card.turn;
  const later = (fn, d) => setTimeout(() => { if (card.on && card.turn === turn) fn(); }, calm.matches ? 0 : d);
  if (state.occ.id === 'newyear') for (let i = 0; i < 5; i++) later(() => sound.tick(i), i * 1000);
  for (let i = 0; i < 6; i++) later(() => addBurst(W * (0.15 + i * 0.14), state.H * (i % 2 ? 0.32 : 0.58)), ms - 120 + i * 170);
  later(() => { if (!card.mute) sound.play(state.occ.id); }, ms);
  $('card-open').hidden = true;
  $('card-logo').hidden = true; // ab logo card ke andar dikhta hai
  $('card-close').hidden = false;
  $('card-close').focus();
  $('card-canvas').setAttribute('aria-label', `${text().title}. ${text().msg}`);
}
function showCard(shared) {
  Object.assign(card, { on: true, openedAt: 0, shared, mute: false });
  card.turn++;
  sound.stop();
  $('card-mute').textContent = 'Music band karein';
  bursts = [];
  $('card').hidden = false;
  $('card-logo').hidden = false;
  $('card-open').hidden = false;
  $('card-open').textContent = opener().cta[state.lang];
  $('card-close').hidden = shared;
  $('card-close').textContent = shared ? 'Aap bhi aisa card banayein' : 'Band karein';
  $('card-canvas').setAttribute('aria-label', 'Surprise card, abhi band hai');
  $('card-open').focus();
}

let view = null, dirty = true, busy = false;
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
let hadBursts = false;
function redraw() { dirty = true; }
function tick(ms) {
  if (stopped) return;
  requestAnimationFrame(tick);
  if (busy) return;
  const moving = !calm.matches;
  if (!dirty && !moving && !card.on && !bursts.length && !hadBursts) return;
  if (dirty) {
    dirty = false;
    photoBox = null;
    view = layers();
    $('post').setAttribute('aria-label', `Aapka post: ${text().title}. ${text().msg}`);
    const n = state.people.length;
    ['download', 'gif', 'video'].forEach((id) => { $(id).querySelector('i').textContent = n > 1 ? ` (${n})` : ''; });
    const { bg1, ink } = PALETTES[state.occ.id][state.pal];
    root.style.setProperty('--page', bg1);
    root.style.setProperty('--page-ink', ink);
  }
  const cv = card.on ? $('card-canvas') : $('post');
  hadBursts = bursts.length > 0;
  if (card.on && (!card.openedAt || ms - card.openedAt < opener().ms)) drawOpener(cv, ms);
  else {
    const pop = card.on && !calm.matches ? Math.min(1, (ms - card.openedAt - opener().ms) / 700) : 1;
    compose(cv, view, moving ? (ms % LOOP_MS) / LOOP_MS : STILL, Math.max(0.001, pop));
  }
  if (hadBursts) drawBursts(cv.getContext('2d'), ms);
}

/* ---------- GIF banana (koi library nahi) ---------- */
// Frames ke 255 sabse kaam ke rang chuno (median cut)
function makePalette(frames) {
  const N = 1 << 18, count = new Uint32Array(N);
  for (const d of frames) {
    for (let i = 0; i < d.length; i += 4) count[((d[i] >> 2) << 12) | ((d[i + 1] >> 2) << 6) | (d[i + 2] >> 2)]++;
  }
  const all = [];
  for (let k = 0; k < N; k++) if (count[k]) all.push([k >> 12, (k >> 6) & 63, k & 63, Math.sqrt(count[k])]);
  const box = (list) => {
    let axis = 0, range = -1, sum = 0;
    for (let a = 0; a < 3; a++) {
      let lo = 63, hi = 0;
      for (const v of list) { if (v[a] < lo) lo = v[a]; if (v[a] > hi) hi = v[a]; }
      if (hi - lo > range) { range = hi - lo; axis = a; }
    }
    for (const v of list) sum += v[3];
    return { list, axis, sum, score: range * Math.sqrt(sum) };
  };
  const boxes = [box(all)];
  while (boxes.length < 255) {
    let best = 0;
    boxes.forEach((b, i) => { if (b.score > boxes[best].score) best = i; });
    const b = boxes[best];
    if (!b.score) break;
    b.list.sort((x, y) => x[b.axis] - y[b.axis]);
    let half = 0, cut = 0;
    while (cut < b.list.length - 1 && half < b.sum / 2) half += b.list[cut++][3];
    boxes.splice(best, 1, box(b.list.slice(0, cut)), box(b.list.slice(cut)));
  }
  return boxes.map((b) => [0, 1, 2].map((a) => Math.min(255, Math.round((b.list.reduce((s, v) => s + v[a] * v[3], 0) / b.sum) * 4 + 1.5))));
}

function lzw(px, out) {
  const SIZE = 8192, keys = new Int32Array(SIZE), vals = new Int16Array(SIZE);
  let bits = 9, next = 258, acc = 0, have = 0, block = [];
  const emit = (code) => {
    acc |= code << have;
    have += bits;
    while (have >= 8) {
      block.push(acc & 255);
      acc >>>= 8;
      have -= 8;
      if (block.length === 255) { out.push(Uint8Array.of(255, ...block)); block = []; }
    }
  };
  keys.fill(-1);
  emit(256);
  let cur = px[0];
  for (let i = 1; i < px.length; i++) {
    const key = (cur << 8) | px[i];
    let h = (Math.imul(key, 40503) >>> 5) & (SIZE - 1);
    while (keys[h] !== -1 && keys[h] !== key) h = (h + 1) & (SIZE - 1);
    if (keys[h] === key) { cur = vals[h]; continue; }
    emit(cur);
    if (next < 4096) {
      keys[h] = key;
      vals[h] = next;
      if (next === 1 << bits) bits++;
      next++;
    } else {
      emit(256);
      keys.fill(-1);
      bits = 9;
      next = 258;
    }
    cur = px[i];
  }
  emit(cur);
  // Decoder aakhri code ke baad bhi ek entry jodta hai
  if (next === 1 << bits && bits < 12) bits++;
  emit(257);
  if (have) block.push(acc & 255);
  if (block.length) out.push(Uint8Array.of(block.length, ...block));
  out.push(Uint8Array.of(0));
}

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
async function makeGif(person, onStep) {
  const L = layers(person);
  const w = 540, h = Math.round((L.H * w) / W);
  const count = 60;
  const big = blank(W, L.H), small = blank(w, h);
  const c = small.getContext('2d', { willReadFrequently: true });
  c.imageSmoothingQuality = 'high';
  const grab = (k) => {
    compose(big, L, (k + 0.5) / count);
    c.drawImage(big, 0, 0, w, h);
    return c.getImageData(0, 0, w, h).data;
  };
  const colors = makePalette([...new Set([0, 12, 25, 40, 52].map((k) => k % count))].map(grab));
  const seen = new Int16Array(1 << 18).fill(-1);
  const nearest = (r, g, b) => {
    const key = ((r >> 2) << 12) | ((g >> 2) << 6) | (b >> 2);
    if (seen[key] >= 0) return seen[key];
    let best = 0, dist = Infinity;
    for (let i = 0; i < colors.length; i++) {
      const v = colors[i], dr = v[0] - r, dg = v[1] - g, db = v[2] - b;
      const d = dr * dr * 3 + dg * dg * 6 + db * db;
      if (d < dist) { dist = d; best = i; }
    }
    return (seen[key] = best);
  };
  const lo = (n) => n & 255, hi = (n) => n >> 8;
  const table = new Uint8Array(768);
  colors.forEach((v, i) => table.set(v, i * 3));
  const out = [
    new TextEncoder().encode('GIF89a'), Uint8Array.of(lo(w), hi(w), lo(h), hi(h), 0xf7, 0, 0), table,
    Uint8Array.of(0x21, 0xff, 11), new TextEncoder().encode('NETSCAPE2.0'), Uint8Array.of(3, 1, 0, 0, 0),
  ];
  let last = null;
  for (let k = 0; k < count; k++) {
    const d = grab(k);
    const now8 = new Uint8Array(w * h), send = new Uint8Array(w * h);
    for (let i = 0; i < now8.length; i++) {
      const n = BAYER[((Math.floor(i / w) & 3) << 2) | ((i % w) & 3)] * 0.4 - 3;
      const f = (v) => Math.max(0, Math.min(255, v + n));
      now8[i] = nearest(f(d[i * 4]), f(d[i * 4 + 1]), f(d[i * 4 + 2]));
      // Jo pixel nahi badla use transparent bhejo: file chhoti rehti hai
      send[i] = last && last[i] === now8[i] ? 255 : now8[i];
    }
    last = now8;
    out.push(Uint8Array.of(0x21, 0xf9, 4, 0x05, 8, 0, 255, 0), Uint8Array.of(0x2c, 0, 0, 0, 0, lo(w), hi(w), lo(h), hi(h), 0, 8));
    lzw(send, out);
    if (k % 3 === 0) {
      onStep(Math.round((k / count) * 100));
      await wait(0);
    }
  }
  out.push(Uint8Array.of(0x3b));
  return new File(out, fileName(person, 'gif'), { type: 'image/gif' });
}

/* ---------- Controls ---------- */
function choice(cls, pressed, label, onClick) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = cls;
  b.setAttribute('aria-pressed', pressed);
  if (label) b.setAttribute('aria-label', label);
  b.addEventListener('click', onClick);
  return b;
}
function press(box, index) {
  [...box.children].forEach((b, i) => b.setAttribute('aria-pressed', i === index));
}

function buildOccasions() {
  OCCASIONS.forEach((o, i) => {
    const b = choice('occasion', i === 0, '', () => {
      state.occ = o;
      state.scene = o.scenes[0];
      state.pal = 0;
      state.effect = THEME_EFFECT[o.id];
      if (sound.playing) sound.play(o.id);
      buildEffects();
      press($('occasions'), i);
      faceUi();
      buildDesigns();
      buildPalettes();
      fillText();
      redraw();
    });
    b.append(o.label);
    const s = document.createElement('small');
    s.textContent = !o.date ? 'Kabhi bhi' : o.days === 0 ? 'Aaj hai' : o.days === 1 ? 'Kal hai' : `${o.days} din baaki`;
    b.append(s);
    $('occasions').append(b);
  });
}
function buildEffects() {
  $('effects').replaceChildren(...Object.entries(EFFECTS).map(([id, e], i) => {
    const b = choice('effect', id === state.effect, '', () => {
      state.effect = id;
      press($('effects'), i);
      redraw();
    });
    b.textContent = e.label;
    return b;
  }));
}
function buildDesigns() {
  $('designs').replaceChildren(...state.occ.scenes.map((id, i) => {
    const b = choice('design', id === state.scene, id === 'dance' ? 'Dance design' : `Design ${i + 1}`, () => {
      state.scene = id;
      faceUi();
      press($('designs'), i);
      redraw();
    });
    const cv = document.createElement('canvas');
    cv.width = cv.height = 216;
    const c = cv.getContext('2d');
    c.scale(0.2, 0.2);
    scenes[id](c, 1080, PALETTES[state.occ.id][state.pal]);
    b.append(cv);
    return b;
  }));
}
function buildPalettes() {
  $('palettes').replaceChildren(...PALETTES[state.occ.id].map((p, i) => {
    const b = choice('palette', i === state.pal, `Rang: ${p.name}`, () => {
      state.pal = i;
      press($('palettes'), i);
      buildDesigns();
      redraw();
    });
    b.title = p.name;
    b.style.background = `linear-gradient(135deg, ${p.bg1} 50%, ${p.gold || p.chakra} 50%)`;
    return b;
  }));
}
function fillText() {
  $('title').value = text().title;
  $('message').value = text().msg;
}
function say(msg) { $('status').textContent = $('share-status').textContent = msg; }

$('title').addEventListener('input', (e) => { text().title = e.target.value; redraw(); });
$('message').addEventListener('input', (e) => { text().msg = e.target.value; redraw(); });
$('next-message').addEventListener('click', () => {
  const t = text(), list = state.occ.msg[state.lang];
  t.i = (t.i + 1) % list.length;
  t.msg = list[t.i];
  fillText();
  redraw();
});
$('font').addEventListener('change', (e) => { state.font = e.target.value; save(); redraw(); });
$('sizes').addEventListener('change', (e) => { state.H = Number(e.target.value); redraw(); });
$('langs').addEventListener('change', (e) => { state.lang = e.target.value; fillText(); save(); redraw(); });
['sender', 'contact'].forEach((k) => $(k).addEventListener('input', (e) => {
  state[k] = e.target.value.trim();
  save();
  redraw();
}));
$('people').addEventListener('input', (e) => {
  state.people = [...new Set(e.target.value.split('\n').map((n) => n.trim().slice(0, 40)).filter(Boolean))];
  redraw();
});
$('form').addEventListener('submit', (e) => e.preventDefault());

['logo', 'photo'].forEach((k) => {
  $(k).addEventListener('change', (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    const url = URL.createObjectURL(file);
    const im = new Image();
    im.onload = () => {
      // SVG jinka size na ho unke liye fallback
      if (!im.width) { im.width = 400; im.height = 400; }
      state[k] = im;
      if (k === 'photo') newPhoto(im);
      $(`${k}-clear`).hidden = false;
      say('');
      redraw();
    };
    im.onerror = () => {
      URL.revokeObjectURL(url);
      say('Yeh image nahi khuli. JPG ya PNG file try karein.');
    };
    im.src = url;
  });
  $(`${k}-clear`).addEventListener('click', () => {
    URL.revokeObjectURL((k === 'photo' ? state.raw : state[k]).src);
    state[k] = null;
    if (k === 'photo') newPhoto(null);
    $(`${k}-clear`).hidden = true;
    redraw();
  });
});

/* ---------- Dancers ke chehre ---------- */
function cropFace(f) {
  const side = Math.min(f.im.width, f.im.height) / f.zoom;
  const clamp = (v, half) => Math.max(half, Math.min(1 - half, v));
  f.x = clamp(f.x, side / 2 / f.im.width);
  f.y = clamp(f.y, side / 2 / f.im.height);
  f.cv = f.cv || blank(328, 328);
  f.cv.getContext('2d').drawImage(f.im, f.x * f.im.width - side / 2, f.y * f.im.height - side / 2, side, side, 0, 0, 328, 328);
  f.side = side;
}
function faceUi() {
  $('dance-tools').hidden = state.scene !== 'dance';
  [0, 1, 2].forEach((i) => {
    const box = $(`face-box-${i}`), f = state.faces[i];
    box.hidden = i >= state.dancers;
    box.classList.toggle('has-face', Boolean(f));
    const c = $(`face-view-${i}`).getContext('2d');
    c.clearRect(0, 0, 164, 164);
    if (f) c.drawImage(f.cv, 0, 0, 164, 164);
    else {
      disc(c, 82, 82, 82, '#dbe7e2');
      disc(c, 82, 66, 28, '#8aa39b');
      c.beginPath();
      c.ellipse(82, 136, 48, 38, 0, 0, TAU);
      c.save();
      c.clip();
      disc(c, 82, 136, 50, '#8aa39b');
      c.restore();
    }
  });
}
[0, 1, 2].forEach((i) => {
  $(`face-${i}`).addEventListener('change', (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    const im = new Image(), url = URL.createObjectURL(file);
    im.onload = () => {
      if (state.faces[i]) URL.revokeObjectURL(state.faces[i].im.src);
      state.faces[i] = { im, zoom: 1.4, x: 0.5, y: im.height > im.width ? 0.36 : 0.45, cv: null };
      cropFace(state.faces[i]);
      $(`face-zoom-${i}`).value = 140;
      faceUi();
      redraw();
      say('Chehra lag gaya. Gol photo ko khiska kar chehra beech mein layein.');
    };
    im.onerror = () => { URL.revokeObjectURL(url); say('Yeh image nahi khuli. JPG ya PNG file try karein.'); };
    im.src = url;
  });
  $(`face-zoom-${i}`).addEventListener('input', (e) => {
    const f = state.faces[i];
    if (!f) return;
    f.zoom = e.target.value / 100;
    cropFace(f);
    faceUi();
    redraw();
  });
  $(`face-clear-${i}`).addEventListener('click', () => {
    URL.revokeObjectURL(state.faces[i].im.src);
    state.faces[i] = null;
    faceUi();
    redraw();
  });
  const view = $(`face-view-${i}`);
  let last = null;
  view.addEventListener('pointerdown', (e) => {
    if (!state.faces[i]) return $(`face-${i}`).click();
    last = [e.clientX, e.clientY];
    view.setPointerCapture(e.pointerId);
  });
  view.addEventListener('pointermove', (e) => {
    const f = state.faces[i];
    if (!last || !f) return;
    const px = f.side / view.clientWidth;
    f.x -= ((e.clientX - last[0]) * px) / f.im.width;
    f.y -= ((e.clientY - last[1]) * px) / f.im.height;
    last = [e.clientX, e.clientY];
    cropFace(f);
    faceUi();
    redraw();
  });
  ['pointerup', 'pointercancel'].forEach((n) => view.addEventListener(n, () => { last = null; }));
});
$('dancers').addEventListener('change', (e) => { state.dancers = Number(e.target.value); faceUi(); buildDesigns(); redraw(); });

/* ---------- Photo: drag, size aur AI cutout ---------- */
function photoUi() {
  $('photo-tools').hidden = !state.photo;
  $('uncut').hidden = !state.cut;
  $('cut').hidden = state.cut || hosted;
  $('recenter').hidden = !state.place;
  $('post').classList.toggle('has-photo', Boolean(state.photo));
}
function newPhoto(im) {
  Object.assign(state, { raw: im, cut: false, zoom: 1, place: null });
  $('photo-size').value = 100;
  photoUi();
}
$('photo-size').addEventListener('input', (e) => { state.zoom = e.target.value / 100; redraw(); });
$('recenter').addEventListener('click', () => { state.place = null; photoUi(); redraw(); });
$('uncut').addEventListener('click', () => {
  state.photo = state.raw;
  state.cut = false;
  photoUi();
  redraw();
});

function canvasPoint(cv, e) {
  const b = cv.getBoundingClientRect();
  return { x: ((e.clientX - b.left) / b.width) * W, y: ((e.clientY - b.top) / b.height) * cv.height };
}
let drag = null;
$('post').addEventListener('pointerdown', (e) => {
  const at = canvasPoint($('post'), e), b = photoBox;
  if (state.photo && b && Math.abs(at.x - b.x) < b.w / 2 && Math.abs(at.y - b.y) < b.h / 2) {
    drag = { dx: b.x - at.x, dy: b.y - at.y, x: at.x, y: at.y, moved: false };
    $('post').setPointerCapture(e.pointerId);
    $('post').classList.add('dragging');
  } else addBurst(at.x, at.y);
});
$('post').addEventListener('pointermove', (e) => {
  if (!drag) return;
  const at = canvasPoint($('post'), e);
  if (!drag.moved && Math.hypot(at.x - drag.x, at.y - drag.y) < 12) return;
  drag.moved = true;
  state.place = {
    x: Math.max(0, Math.min(W, at.x + drag.dx)),
    y: Math.max(0, Math.min(state.H, at.y + drag.dy)),
  };
  $('recenter').hidden = false;
  redraw();
});
['pointerup', 'pointercancel'].forEach((n) => $('post').addEventListener(n, () => {
  drag = null;
  $('post').classList.remove('dragging');
}));

// MODNet (Apache-2.0) Transformers.js se browser ke andar chalta hai. Photo kahin nahi jaati.
const AI_LIB = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
const AI_MODEL = 'Xenova/modnet';
let ai = null;
function loadAi() {
  if (!ai) {
    ai = import(AI_LIB).then(async (T) => ({
      T,
      run: await T.pipeline('background-removal', AI_MODEL, {
        dtype: 'q8',
        device: 'wasm',
        progress_callback: (e) => {
          if (e.status === 'progress' && /onnx/.test(e.file)) say(`AI model aa raha hai, ${Math.round(e.progress)}%`);
        },
      }),
    }));
    ai.catch(() => { ai = null; });
  }
  return ai;
}
// Khaali kinare kaato aur safed sticker border lagao
function sticker(cv) {
  const { width: w, height: h } = cv;
  const d = cv.getContext('2d').getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = 0, y1 = 0, solid = 0;
  for (let i = 0; i < w * h; i++) {
    if (d[i * 4 + 3] < 128) continue;
    const x = i % w, y = Math.floor(i / w);
    solid++;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x);
    y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  if (solid < w * h * 0.02) return null;
  const cw = x1 - x0 + 1, ch = y1 - y0 + 1, pad = Math.ceil(Math.max(cw, ch) * 0.022) + 2;
  const white = blank(cw, ch), wc = white.getContext('2d');
  wc.drawImage(cv, -x0, -y0);
  wc.globalCompositeOperation = 'source-in';
  wc.fillStyle = '#fff';
  wc.fillRect(0, 0, cw, ch);
  const out = blank(cw + pad * 2, ch + pad * 2), c = out.getContext('2d');
  for (let k = 0; k < 28; k++) c.drawImage(white, pad + Math.cos((k / 28) * TAU) * (pad - 2), pad + Math.sin((k / 28) * TAU) * (pad - 2));
  c.drawImage(cv, x0, y0, cw, ch, pad, pad, cw, ch);
  return out;
}
$('cut').addEventListener('click', async () => {
  const raw = state.raw;
  $('cut').disabled = true;
  try {
    say('AI taiyaar ho raha hai...');
    const { T, run } = await loadAi();
    say('AI background hata raha hai. Kuch second screen ruk sakti hai...');
    await wait(80);
    const k = Math.min(1, 1000 / Math.max(raw.width, raw.height));
    const cv = blank(Math.round(raw.width * k), Math.round(raw.height * k));
    const c = cv.getContext('2d', { willReadFrequently: true });
    c.fillStyle = '#fff';
    c.fillRect(0, 0, cv.width, cv.height);
    c.drawImage(raw, 0, 0, cv.width, cv.height);
    const px = c.getImageData(0, 0, cv.width, cv.height);
    const res = await run(new T.RawImage(px.data, cv.width, cv.height, 4).rgb());
    const im = Array.isArray(res) ? res[0] : res;
    if (state.raw !== raw) return; // beech mein photo badal gayi
    c.putImageData(new ImageData(new Uint8ClampedArray(im.data), im.width, im.height), 0, 0);
    const done = sticker(cv);
    if (!done) {
      say('Photo mein insaan saaf nahi dikha. Doosri photo try karein.');
      return;
    }
    state.photo = done;
    state.cut = true;
    photoUi();
    redraw();
    say('Background hat gaya. Photo ko pakad kar khiskayein.');
  } catch {
    say('AI nahi chal paya. Internet check karke dobara try karein.');
  } finally {
    $('cut').disabled = false;
  }
});

/* ---------- Download, share, caption ---------- */
const toBlob = (cv) => new Promise((ok, no) => cv.toBlob((b) => (b ? ok(b) : no(new Error('blob'))), 'image/png'));
function fileName(person, ext) {
  const tail = person ? '-' + person.replace(/[\\/:*?"<>|\s]+/g, '-') : '';
  return `${state.occ.id}-post${tail}.${ext}`;
}
async function makeFile(person) {
  const cv = blank(W, state.H);
  compose(cv, layers(person), STILL);
  return new File([await toBlob(cv)], fileName(person, 'png'), { type: 'image/png' });
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// claude.ai link par download ek alag raaste se hota hai
let saver = null;
if (hosted) window.claude.use('downloads').then((d) => { saver = d; }, () => {});
function showImages(files) {
  $('saver-list').querySelectorAll('img, video').forEach((im) => URL.revokeObjectURL(im.src));
  $('saver-list').replaceChildren(...files.map((f) => {
    const isVideo = f.type.startsWith('video');
    const im = document.createElement(isVideo ? 'video' : 'img');
    im.src = URL.createObjectURL(f);
    if (isVideo) im.controls = im.playsInline = true;
    else im.alt = f.name;
    return im;
  }));
  $('saver').showModal();
}
$('saver-close').addEventListener('click', () => $('saver').close());

const WORK_BUTTONS = ['download', 'gif', 'video', 'share', 'card-try', 'share-go'];
// kind: 'png', 'gif' ya 'video'. Har naam ki ek file.
async function buildAll(kind) {
  busy = true;
  await brandReady;
  sound.stop();
  WORK_BUTTONS.forEach((id) => { $(id).disabled = true; });
  const list = state.people.length ? [...state.people] : [undefined];
  const files = [];
  try {
    for (let i = 0; i < list.length; i++) {
      const no = list.length > 1 ? `${i + 1} / ${list.length}: ` : '';
      const step = (pc) => say(`${no}${kind === 'gif' ? 'GIF' : 'Video'} ban raha hai, ${pc}%${kind === 'video' ? '. Yeh tab khula rakhein.' : ''}`);
      if (kind !== 'png') step(0);
      const make = { gif: makeGif, video: makeVideo, png: makeFile }[kind];
      files.push(await make(list[i], step));
    }
    return files;
  } finally {
    busy = false;
    redraw();
    WORK_BUTTONS.forEach((id) => { $(id).disabled = false; });
  }
}
async function saveAll(kind) {
  if (busy) return;
  try {
    await deliver(await buildAll(kind));
  } catch {
    say('Download nahi ho paya. Dobara try karein.');
  }
}
async function deliver(files) {
  const webm = files[0].type.startsWith('video') && weakVideo ? ' Is browser ka video format WhatsApp par shayad na chale. Naya Chrome ya Safari use karein.' : '';
  const done = (files.length > 1 ? `${files.length} post save ho gaye.` : 'Post save ho gaya.') + webm;
  if (hosted) {
    if (saver) {
      try {
        for (const f of files) await saver.save({ filename: f.name, data: f });
        say(done);
        return;
      } catch { /* neeche photo dikha do */ }
    }
    say('');
    showImages(files);
    return;
  }
  for (const f of files) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(f);
    a.download = f.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    if (files.length > 1) await wait(450);
  }
  say(files.length > 1 ? `${done} Browser pooche to "Allow" karein.` : done);
}
$('download').addEventListener('click', () => saveAll('png'));
$('gif').addEventListener('click', () => saveAll('gif'));

// Share: pehle file banti hai, phir naye tap par phone ka share menu khulta hai
// (browser purane tap par share menu nahi kholne deta).
let ready = null;
function resetShare() {
  ready = null;
  $('share-go').textContent = 'Post taiyaar karein';
}
$('share').addEventListener('click', () => {
  if (busy) return;
  resetShare();
  say('');
  const link = canLink ? `\n\nAapka surprise card: ${cardUrl(state.people.length === 1 ? state.people[0] : '')}` : '';
  $('share-wa').href = `https://wa.me/?text=${encodeURIComponent(caption() + link)}`;
  $('share-box').showModal();
});
$('share-kind').addEventListener('change', resetShare);
$('share-close').addEventListener('click', () => $('share-box').close());
$('share-box').addEventListener('cancel', (e) => { if (busy) e.preventDefault(); });
$('share-go').addEventListener('click', async () => {
  if (busy) return;
  if (ready) {
    try {
      await navigator.share({ files: ready, text: caption() });
      say('Share ho gaya.');
    } catch (e) {
      if (e.name === 'AbortError') return;
      const files = ready;
      resetShare();
      await deliver(files);
    }
    return;
  }
  try {
    const kind = document.querySelector('[name=share-kind]:checked').value;
    if (kind === 'video') sound.start();
    const files = await buildAll(kind);
    if (!hosted && navigator.canShare && navigator.canShare({ files })) {
      ready = files;
      $('share-go').textContent = 'Ab bhejein';
      say('Post taiyaar hai. "Ab bhejein" dabayein aur app chunein.');
      $('share-go').focus();
    } else {
      await deliver(files);
      if ($('status').textContent) say(`${$('status').textContent} Ab WhatsApp ya Instagram kholkar ise attach karein.`);
    }
  } catch {
    say('Post nahi ban paya. Dobara try karein.');
  }
});

function caption() {
  const tag = state.occ.label.replace(/\s/g, '');
  return [text().title, text().msg, state.sender, state.contact, `#${tag}`].filter(Boolean).join('\n');
}
$('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(caption());
    say('Caption copy ho gaya.');
  } catch {
    say('Copy nahi ho paya. Message box se text copy kar lein.');
  }
});

/* ---------- Video (music ke saath) ---------- */
const VIDEO_TYPE = window.MediaRecorder && HTMLCanvasElement.prototype.captureStream
  ? ['video/mp4;codecs=avc1.64002A,mp4a.40.2', 'video/mp4;codecs=avc1.42E02A,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find((v) => MediaRecorder.isTypeSupported(v))
  : null;
const VIDEO_MS = LOOP_MS * 2;
let weakVideo = false; // WebM ya Opus awaaz: WhatsApp aksar nahi chalata
async function makeVideo(person, onStep) {
  const L = layers(person), cv = blank(W, L.H);
  compose(cv, L, 0);
  const stream = cv.captureStream(30);
  let master = null;
  if (sound.start()) {
    const to = sound.ctx.createMediaStreamDestination();
    master = sound.ctx.createGain();
    master.connect(to);
    const at = sound.ctx.currentTime + 0.05, end = at + VIDEO_MS / 1000;
    let x = at;
    while (x < end) x += sound.schedule(master, state.occ.id, x, end);
    master.gain.setValueAtTime(1, end - 0.8);
    master.gain.linearRampToValueAtTime(0, end);
    to.stream.getAudioTracks().forEach((a) => stream.addTrack(a));
  }
  const rec = new MediaRecorder(stream, { mimeType: VIDEO_TYPE, videoBitsPerSecond: 6e6 });
  const parts = [];
  rec.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); };
  const ended = new Promise((ok, no) => { rec.onstop = ok; rec.onerror = no; });
  rec.start(500);
  const t0 = performance.now();
  await new Promise((ok) => {
    let shown = -1;
    const step = () => {
      const d = performance.now() - t0;
      if (d >= VIDEO_MS) return ok();
      compose(cv, L, (d % LOOP_MS) / LOOP_MS, Math.min(1, Math.max(0.001, d / 700)));
      $('post').getContext('2d').drawImage(cv, 0, 0);
      const pc = Math.floor((d / VIDEO_MS) * 20) * 5;
      if (pc !== shown) onStep((shown = pc));
      requestAnimationFrame(step);
    };
    step();
  });
  weakVideo = /webm|opus/i.test(rec.mimeType);
  rec.stop();
  await ended;
  stream.getTracks().forEach((a) => a.stop());
  if (master) master.disconnect();
  const type = VIDEO_TYPE.split(';')[0];
  return new File(parts, fileName(person, type === 'video/mp4' ? 'mp4' : 'webm'), { type });
}
if (VIDEO_TYPE) $('video').addEventListener('click', () => { sound.start(); saveAll('video'); });
else {
  $('video').hidden = true;
  $('share-video').hidden = true;
  document.querySelector('[name=share-kind][value=png]').checked = true;
}

/* ---------- Interactive card ka link ---------- */
const canLink = !hosted && /^https?:$/.test(location.protocol);
function cardUrl(person) {
  const t = text();
  const data = [state.occ.id, state.scene, state.pal, state.lang, state.font, state.effect, t.title, t.msg, state.sender, state.contact, person || '', state.dancers];
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  const code = btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `${location.href.split('#')[0]}#card=${code}`;
}
function readCard() {
  const m = location.hash.match(/^#card=([\w-]+)$/);
  if (!m) return false;
  try {
    const bin = atob(m[1].replace(/-/g, '+').replace(/_/g, '/'));
    const d = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (ch) => ch.charCodeAt(0))));
    const occ = OCCASIONS.find((o) => o.id === d[0]);
    if (!occ || !occ.scenes.includes(d[1]) || !PALETTES[occ.id][d[2]] || !occ.title[d[3]] || !Object.hasOwn(EFFECTS, d[5])) return false;
    const str = (v, n) => String(v || '').slice(0, n);
    Object.assign(state, {
      occ, scene: d[1], pal: d[2], lang: d[3], effect: d[5],
      font: ['Yatra One', 'Baloo 2', 'Rozha One'].includes(d[4]) ? d[4] : 'Yatra One',
      sender: str(d[8], 40), contact: str(d[9], 45), people: d[10] ? [str(d[10], 40)] : [],
      dancers: [1, 2, 3].includes(d[11]) ? d[11] : 3,
      H: innerHeight / innerWidth > 1.55 ? 1920 : 1350,
    });
    texts[occ.id + d[3]] = { title: str(d[6], 50), msg: str(d[7], 180), i: 0 };
    return true;
  } catch {
    return false;
  }
}
$('card-mute').addEventListener('click', () => {
  card.mute = !card.mute;
  $('card-mute').textContent = card.mute ? 'Music chalayein' : 'Music band karein';
  if (card.mute) sound.stop();
  else if (card.openedAt) sound.play(state.occ.id);
});
$('music').addEventListener('click', () => (sound.playing ? sound.stop() : sound.play(state.occ.id)));
$('card-try').addEventListener('click', () => showCard(false));
$('card-open').addEventListener('click', openGift);
$('card-canvas').addEventListener('pointerdown', (e) => {
  if (!card.openedAt) return openGift();
  const at = canvasPoint($('card-canvas'), e);
  addBurst(at.x, at.y);
});
$('card-close').addEventListener('click', () => {
  if (card.shared) {
    history.replaceState(null, '', location.href.split('#')[0]);
    location.reload();
    return;
  }
  card.on = false;
  sound.stop();
  $('card').hidden = true;
  redraw();
  $('card-try').focus();
});
const onKey = (e) => { if (!stopped && e.key === 'Escape' && card.on && !card.shared) $('card-close').click(); };
document.addEventListener('keydown', onKey);
$('card-link').addEventListener('click', async () => {
  const n = state.people.length;
  const out = n > 1 ? state.people.map((x) => `${x}: ${cardUrl(x)}`).join('\n\n') : cardUrl(state.people[0]);
  try {
    await navigator.clipboard.writeText(out);
    say(n > 1 ? `${n} logon ke alag link copy ho gaye.` : 'Card ka link copy ho gaya.');
  } catch {
    say('Link copy nahi ho paya. Dobara try karein.');
  }
});
$('card-link').hidden = !canLink;
if (!canLink) $('card-hint').textContent = 'Link banane ka button tab dikhega jab yeh tool aapki website par hoga. Link mein logo, photo aur chehre nahi jaate. Chehre ke saath bhejna ho to video bhejein.';
if (hosted) $('ai-hint').textContent = 'AI se background hatane wala button aapki website ya computer par kholi hui file mein dikhega. Claude ke link par AI model load nahi ho sakta.';
const onHash = () => { if (!stopped && /^#card=/.test(location.hash)) location.reload(); };
addEventListener('hashchange', onHash);

/* ---------- Naam aur pasand yaad rakhna ---------- */
function save() {
  try {
    const { sender, contact, lang, font } = state;
    localStorage.setItem('badhai-post', JSON.stringify({ sender, contact, lang, font }));
  } catch { /* storage band ho to bhi tool chalega */ }
}
try {
  const old = JSON.parse(localStorage.getItem('badhai-post')) || {};
  if (['hing', 'hi', 'en'].includes(old.lang)) state.lang = old.lang;
  if (['Yatra One', 'Baloo 2', 'Rozha One'].includes(old.font)) state.font = old.font;
  state.sender = String(old.sender || '');
  state.contact = String(old.contact || '');
} catch { /* ignore */ }

const opened = readCard();

$('card-logo').src = KUSASO_LOGO;
$('sender').value = state.sender;
$('contact').value = state.contact;
$('font').value = state.font;
document.querySelector(`[name=lang][value=${state.lang}]`).checked = true;
document.querySelector('[name=size][value="1080"]').checked = true;
$('people').value = '';
document.querySelector('[name=dancers][value="3"]').checked = true;
[0, 1, 2].forEach((i) => { $(`face-zoom-${i}`).value = 140; });
faceUi();

buildOccasions();
buildEffects();
buildDesigns();
buildPalettes();
fillText();
if (opened) showCard(true);
requestAnimationFrame(tick);

// Fonts aane ke baad dobara draw karo (Latin + Devanagari dono)
Promise.all(['400 40px "Yatra One"', '700 40px "Baloo 2"', '400 40px "Rozha One"', '600 40px "Mukta"', '700 40px "Mukta"']
  .map((f) => document.fonts.load(f, 'Aa अआ 2')))
  .then(() => { buildDesigns(); redraw(); }, () => {});

return () => {
  stopped = true;
  try { sound.stop(); } catch { /* ignore */ }
  removeEventListener('hashchange', onHash);
  document.removeEventListener('keydown', onKey);
};
}
