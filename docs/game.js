/* Pick a world, then pull my thread through what nobody can explain. After five places: the whole picture.
   The paper is drawn twelve times a second, like a film; string, thread, needle and the zoom move as fast as the screen allows. */
{
  const root = document.getElementById('game'), $ = s => root.querySelector(s), cv = $('.stage'), ov = $('.over'), below = document.getElementById('projects'), end = document.getElementById('end'), calm = matchMedia('(prefers-reduced-motion: reduce)'), night = matchMedia('(prefers-color-scheme: dark)');
  const { sin, cos, PI, min, max, abs, floor, round, hypot, exp, atan2, ceil } = Math, TAU = PI * 2, lim = (x, a = 0, b = 1) => min(b, max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
  const W = {"idle.h": "I live in ambiguity.", "idle.p": "Pick a world. Give me a problem.", "coat.h": "“We can’t see what’s coming.”", "coat.is": "A lookout.", "coat.so": "To see what lies ahead.", "jack.h": "“We work together, but rarely speak.”", "jack.is": "A bridge.", "jack.so": "To connect what belongs together.", "hood.h": "“We’ve been stuck here for months.”", "hood.is": "A boat.", "hood.so": "To move forward without solid ground.", "card.h": "“We keep going in circles.”", "card.is": "A spiral staircase.", "card.so": "To go in circles and still rise.", "tail.h": "“Everyone’s playing their own tune.”", "tail.is": "One sheet of music.", "tail.so": "To bring different voices into harmony.", "clues.5": "Five clues. Pull my thread through them.", "clues.4": "Four this time. Something feels familiar.", "clues.3": "A different world. A familiar pattern.", "clues.2": "I’m learning where to look.", "clues.1": "Sometimes, one clue is enough.", "left.4": "Got it. Four more.", "left.3": "Got it. Three more.", "left.2": "Got it. Two more.", "left.1": "Got it. One more.", "left.0": "There it is.", "done": "Pick another world.", "whole.h": "I’m the common thread.", "whole.p": "What I learn in one world changes what I see in another.", "b.projects": "See what I’ve built", "b.show": "Show me how", "b.again": "Play again", "b.mute": "Mute", "b.unmute": "Unmute", "b.first": "Play it yourself"};
  const PARTS = {"d_A":[0,0,429,927,240.0,907.0],"d_B":[433,0,564,926,239.0,907.0],"d_R":[1001,0,414,837,206.6,816.7,0.9],"d_M":[1419,0,413,742,191.8,725.4,0.8],"p_phone":[0,931,363,687,177.6,344.0,0.8],"p_phone_g":[367,931,363,687,177.6,344.0,0.8],"p_drip":[734,931,215,647,115.8,632.4,0.8],"p_drip_g":[953,931,215,647,115.8,632.4,0.8],"p_port":[1172,931,740,585,370.4,560.2,0.55],"p_port_g":[0,1622,740,585,370.4,560.2,0.55],"m_tailA":[744,1622,423,565,228.0,741.0],"m_tailB":[1171,1622,531,565,228.0,742.0],"m_coatA":[0,2211,424,557,229.0,742.0],"m_coatB":[428,2211,532,557,229.0,742.0],"m_tailM":[964,2211,390,452,183.8,593.4,0.8],"m_coatM":[1358,2211,392,446,184.8,594.4,0.8],"m_hoodB":[0,2772,536,410,231.0,790.0],"m_hoodA":[540,2772,429,408,230.0,789.0],"p_piano":[973,2772,407,395,257.6,361.2,0.62],"p_piano_g":[1384,2772,407,395,257.6,361.2,0.62],"m_cardB":[0,3186,540,391,233.0,744.0],"m_cardA":[544,3186,431,389,232.0,742.0],"m_jackB":[979,3186,531,375,228.0,744.0],"m_jackA":[1514,3186,423,373,228.0,743.0],"m_hoodM":[0,3581,395,330,185.8,633.4,0.8],"p_globe":[399,3581,239,325,108.4,313.0,0.66],"p_globe_g":[642,3581,239,325,108.4,313.0,0.66],"s_half":[885,3581,320,320,170.0,160.0],"m_cardM":[1209,3581,399,314,187.8,595.4,0.8],"s_maybe":[1612,3581,380,306,190.0,154.0],"m_jackM":[0,3915,390,301,183.8,595.4,0.8],"s_what":[394,3915,338,282,168.0,146.0],"s_fiddle":[736,3915,98,242,49.0,120.0],"p_bed":[838,3915,435,240,212.8,207.6,0.6],"p_bed_g":[1277,3915,435,240,212.8,207.6,0.6],"s_eth":[1716,3915,194,230,99.0,117.0],"p_books":[0,4220,228,186,109.5,168.7,0.5],"p_books_g":[232,4220,228,186,109.5,168.7,0.5],"s_beat":[464,4220,136,174,68.0,88.0],"s_tick":[604,4220,144,164,72.0,82.0],"s_flask":[752,4220,132,158,66.0,77.0],"g_phones":[888,4220,192,149,96.0,917.0],"s_quav":[1084,4220,144,149,73.0,76.0],"s_bars":[1232,4220,176,148,88.0,74.0],"s_cal":[1412,4220,144,146,72.0,72.0],"s_drop":[1560,4220,110,142,55.0,71.0],"s_coin":[1674,4220,142,142,71.0,71.0],"s_pct":[1820,4220,152,140,76.0,70.0],"s_bell":[0,4410,136,139,68.0,75.0],"s_drum":[140,4410,168,138,84.0,67.0],"s_bug":[312,4410,154,136,77.0,69.0],"s_aa":[470,4410,168,136,84.0,68.0],"s_star":[642,4410,142,136,71.0,70.0],"p_cash":[788,4410,313,134,153.2,110.1,0.75],"s_cross":[1105,4410,132,132,66.0,66.0],"s_code":[1241,4410,184,132,92.0,66.0],"s_chat":[1429,4410,156,132,78.0,66.0],"s_sum":[1589,4410,188,132,94.0,66.0],"s_ticket":[1781,4410,204,120,102.0,60.0],"s_key":[0,4553,194,96,96.0,48.0],"s_pill":[198,4553,182,94,91.0,47.0],"s_pencil":[384,4553,220,68,110.0,34.0],"s_spec":[608,4553,150,68,75.0,34.0]};
  
const STR = (() => {
const { sin, cos, PI, max, min, abs, sqrt, exp, hypot, floor, pow, atan2, sign } = Math, TAU = PI * 2;
const mix = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => min(b, max(a, x));
const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x) };
const ease = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - pow(-2 * x + 2, 3) / 2 };
const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const dice = seed => () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296 };
const track = (k, t) => {
  const n = k.length; if (t <= k[0][0]) return k[0][1]; if (t >= k[n - 1][0]) return k[n - 1][1];
  let i = 0; while (t > k[i + 1][0]) i++;
  const d = j => (k[j + 1][1] - k[j][1]) / (k[j + 1][0] - k[j][0]);
  const m = j => { if (j === 0) return d(0); if (j === n - 1) return d(n - 2); const a = d(j - 1), b = d(j); return a * b <= 0 ? 0 : 2 * a * b / (a + b) };
  const h = k[i + 1][0] - k[i][0], x = (t - k[i][0]) / h, x2 = x * x, x3 = x2 * x;
  return (2 * x3 - 3 * x2 + 1) * k[i][1] + (x3 - 2 * x2 + x) * h * m(i) + (3 * x2 - 2 * x3) * k[i + 1][1] + (x3 - x2) * h * m(i + 1);
};
const POINTS = 30;
const along = (f, order, weight = 1) => ({ p: [...Array(POINTS + 1)].map((_, i) => f(i / POINTS)), order, weight });
const line = (a, b, order, weight) => along(u => mix3(a, b, u), order, weight);
const corners = v => { const L = [0]; for (let i = 1; i < v.length; i++) L.push(L[i - 1] + hypot(v[i][0] - v[i - 1][0], v[i][1] - v[i - 1][1])); const T = L[L.length - 1]; return u => { const s = clamp(u) * T; let i = 1; while (i < v.length - 1 && s > L[i]) i++; const k = (s - L[i - 1]) / (L[i] - L[i - 1]); return [mix(v[i - 1][0], v[i][0], k), mix(v[i - 1][1], v[i][1], k), v[i][2] || 0] } };
const lerp3 = (a, b, t) => a + (b - a) * clamp(t);
const curve = (p, q) => { const n = p.length, g = i => p[max(0, min(n - 1, i))], R = []; for (let i = 0; i < n - 1; i++) { const [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; for (let j = 0; j < q; j++) { const t = j / q, t2 = t * t, t3 = t2 * t; R.push([0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3))) } } R.push(p[n - 1]); return R };
const corners3 = v => { const L = [0]; for (let i = 1; i < v.length; i++) L.push(L[i - 1] + hypot(v[i][0] - v[i - 1][0], v[i][1] - v[i - 1][1], v[i][2] - v[i - 1][2])); const T = L[L.length - 1]; return u => { const s = clamp(u) * T; let i = 1; while (i < v.length - 1 && s > L[i]) i++; return mix3(v[i - 1], v[i], (s - L[i - 1]) / (L[i] - L[i - 1] || 1)) } };
const CLEF = [[.35, 1.35], [-.75, 1.6], [-.85, 3.0], [.45, 3.55], [1.75, 2.5], [1.55, .7], [-.1, -.15], [-2.0, .7], [-2.55, 2.9], [-1.55, 5.1], [.25, 7.1], [1.35, 9.2], [1.0, 11.0], [.2, 11.35], [-.5, 9.8], [-.25, 6.4], [.35, 2.2], [.75, -1.4], [1.9, -3.3], [5.0, -4.0]];
const FORMS = {
  bridge() {
    const T = [], z = .46, L = 3.05;
    for (const s of [1, -1]) { T.push(line([-L, 0, s * z], [L, 0, s * z], .02, 1.5)); T.push(line([0, -1.15, s * .62], [0, 2.55, 0], .1, 2)) }
    T.push(line([0, 2.3, 0], [0, 2.85, 0], .3, 2), line([0, -.08, .56], [0, -.08, -.56], .14, 1.5));
    for (let i = 0; i <= 14; i++) { const x = mix(-L, L, i / 14); T.push(line([x, 0, z], [x, 0, -z], .12 + .25 * abs(i - 7) / 7, .9)) }
    for (let i = 1; i <= 11; i++) for (const s of [1, -1]) for (const q of [1, -1]) { const u = i / 11; T.push(line([0, mix(1.02, 2.5, u), .02 * s], [q * mix(.36, L - .05, u), 0, s * z], .2 + .5 * u)) }
    for (let i = 0; i < 4; i++) T.push(along(u => [mix(-3, 3, u), -1.15 + .045 * sin(u * 17 + i * 2), mix(1.5, -1.3, i / 3)], .55 + .1 * i, .7));
    return { threads: T, pink: u => [mix(-L, L, u), 0, z], half: L, top: 2.85, bottom: -1.2 };
  },
  tower() {
    const T = [], n = 26, y0 = -1.15, y1 = 2.35, r0 = .98, r1 = .52, tw = 1.8;
    const radius = y => { const u = (y - y0) / (y1 - y0); return hypot(mix(r0, r1 * cos(tw), u), r1 * sin(tw) * u) };
    for (let i = 0; i < n; i++) for (const s of [1, -1]) { const a = i / n * TAU; T.push(line([r0 * cos(a), y0, r0 * sin(a)], [r1 * cos(a + s * tw), y1, r1 * sin(a + s * tw)], .08 + .5 * ((i * 7) % n) / n)) }
    for (const y of [y0, -.3, .55, 1.45, y1]) T.push(along(u => [radius(y) * cos(u * TAU), y, radius(y) * sin(u * TAU)], .2 + .4 * (y - y0) / 4, 1.3));
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; T.push(line([r1 * cos(a), y1, r1 * sin(a)], [0, y1 + .5, 0], .6)) }
    T.push(line([0, y1, 0], [0, y1 + .85, 0], .66, 1.8));
    return { threads: T, pink: u => { const y = mix(y0, y1, smooth(0, 1, u) * .35 + u * .65), r = radius(y) + .012, a = PI * .98 - u * TAU * 2.25; return [r * cos(a), y, r * sin(a)] }, half: 1, top: 3.2, bottom: -1.3 };
  },
  boat() {
    const T = [], L = 2.35, side = x => .62 * pow(max(0, 1 - pow(abs(x / L), 2.6)), .6), rim = x => -.3 + .3 * pow(abs(x) / L, 2) * (x > 0 ? 1.5 : .8), keel = x => -1.18 + .95 * pow(abs(x) / L, 3);
    for (const s of [1, -1]) for (const f of [0, .2, .42, .66]) T.push(along(u => { const x = mix(-L, L, u); return [x, mix(rim(x), keel(x), f), s * side(x) * sqrt(1 - f * f)] }, .02 + .2 * f, f ? 1 : 1.6));
    T.push(along(u => { const x = mix(-L, L, u); return [x, keel(x), 0] }, .05, 1.8));
    for (let i = 1; i <= 21; i++) { const x = mix(-L, L, i / 22); T.push(along(u => [x, mix(rim(x), keel(x), u), side(x) * sqrt(max(0, 1 - u * u))], .14 + .15 * abs(i - 11) / 11, .8)) }
    const mx = .22, mt = 2.75, mb = .12;
    T.push(line([mx, -1, 0], [mx, mt + .12, 0], .16, 2.2), line([mx, mb, 0], [-2, mb - .05, .16], .22, 1.6));
    for (let i = 0; i <= 15; i++) { const u = i / 15; T.push(line([mx, mix(mb, mt, u), 0], [mix(mx, -2, u), mb - .05 * u, .16 * u], .28 + .4 * u)) }
    for (let i = 0; i <= 12; i++) { const u = i / 12; T.push(line([mix(L, mx, u), mix(rim(L), mt - .15, u), 0], [mix(L, mx + .25, u), mix(rim(L), .05, u), .18 * sin(u * PI)], .34 + .4 * (1 - u))) }
    T.push(line([mx, mt, 0], [L, rim(L), 0], .3, 1.2), line([L, rim(L), 0], [mx + .25, .05, 0], .32, 1.2), line([mx, mt, 0], [-L, rim(L) - .14, 0], .34));
    for (let i = 0; i < 5; i++) T.push(along(u => [mix(-2.75, 2.75, u), -.86 + .06 * sin(u * 15 + i * 1.7) - .05 * i, mix(1.3, -1.1, i / 4)], .5 + .06 * i, .7));
    return { threads: T, pink: u => { const x = mix(-L, L, u); return [x, rim(x), side(x) + .012] }, half: L, top: 2.9, bottom: -1.25 };
  },
  stair() {
    const T = [], n = 21, y0 = -1.15, y1 = 2.0, r = 1.16, turns = 1.56, a0 = PI * 1.02, rise = (y1 - y0) / n, A = i => a0 - i / n * turns * TAU, C = (i, R, y) => [R * cos(A(i)), y, R * sin(A(i))], floor = i => y0 + i * rise;
    T.push(line([0, y0, 0], [0, y1 + .98, 0], .04, 2.6), along(u => [r * 1.12 * cos(u * TAU), y0, r * 1.12 * sin(u * TAU)], .02, 1.5));
    for (let i = 0; i < n; i++) { const o = .07 + .6 * i / n, y = floor(i + 1); T.push(along(corners([C(i, .07, y), C(i, r, y), C(i + .5, r * 1.02, y), C(i + 1, r, y), C(i + 1, .07, y)]), o, 1.7), line(C(i + .5, .09, y), C(i + .5, r, y), o + .02, 2.3), line(C(i + .5, r, y), C(i + .5, r, y + .60), o + .06, 1)) }
    T.push(along(u => C(u * n, r, floor(u * n) + .02), .5, 1.5), along(u => C(u * n, r, floor(u * n + 1) + .30), .62, .8));
    return { threads: T, pink: u => u < .07 ? [r * cos(a0) * 1.0, lerp3(y0, floor(1) + .60, u / .07), r * sin(a0)] : C((u - .07) / .93 * n, r, floor((u - .07) / .93 * n + 1) + .60), half: 1.3, top: 3, bottom: -1.3 };
  },
  score() {
    const T = [], L = 3.0, h = .205, y0 = .02, wave = x => .17 * sin(x * 1.02 + .2), deep = x => .34 * sin(x * .8 - .3), at = (x, k, z = 0) => [x, y0 + k * h + wave(x), deep(x) + z], X = -2.42;
    for (let i = 0; i < 5; i++) for (const d of [0, .09, -.09]) T.push(along(u => at(mix(-L, L, u), i * 2 + d), .04 + .06 * i, d ? .9 : 1.5));
    for (const [x, w] of [[.62, 1.5], [L - .13, 1.4], [L, 2.6], [L + .03, 2.6]]) T.push(line(at(x, -.05), at(x, 8.05), .34, w));
    [0, 0, 1, 2, 2, 1, 0, -1].forEach((k, i) => { const x = -1.43 + i * .58 + (i > 3 ? .04 : 0), o = .40 + .055 * i; for (const q of [0, 1, 2, 3]) T.push(along(u => { const a = u * TAU * 2 + q * PI / 2, r = .25 + .75 * ((u * 2 + q) % 1), ex = .225 * cos(a) * r, ey = .145 * sin(a) * r; return at(x + ex * .95 - ey * .3, k + (ex * .3 + ey * .95) / h, .02) }, o, 2.6)); T.push(line(at(x + .2, k + .3), at(x + .2, k + 7), o + .03, 1.7), line(at(x + .215, k + .3), at(x + .215, k + 7), o + .04, 1.2)); });
    const clef = CLEF, tail = [];
    for (let i = 1; i <= 12; i++) { const x = mix(X + 5 * h, L - .7, i / 12); tail.push([(x - X) / h, -4.0 + 1.9 * pow(max(0, i / 12 - .35) / .65, 1.6)]) }
    const P = curve([...clef, ...tail].map(([a, k], i) => at(X + a * h, k, .05 + (i < 7 ? .05 : i > 12 && i < 18 ? .12 : 0))), 12), W = corners3(P);
    return { threads: T, pink: W, path: P, half: L, top: 2.9, bottom: -1.25 };
  },
  home() {
    const T = []; for (let i = 0; i < 84; i++) T.push({ p: null, order: i / 84, weight: i % 9 ? 1 : 1.5 });
    const g = -.78, w = .86, e = .30;
    return {
      threads: T, nest: true, half: 3.05, top: 2.2, bottom: -1.5,
      pink: corners([[-3.05, g], [-w, g], [-w, e], [-1.16, e], [0, 1.28], [.44, .893], [.44, 1.22], [.66, 1.22], [.66, .7], [1.16, e], [w, e], [w, g], [3.05, g]].map(p => [...p, .55])),
      extra: [corners([[-.17, g], [-.17, -.1], [.27, -.1], [.27, g]].map(p => [...p, .55]))], window: [[-.62, -.12], [-.34, .14]]
    };
  }
};
function makeForm(name, seed) {
  const F = FORMS[name](), R = dice(seed), r = (a, b) => a + (b - a) * R();
  F.name = name;
  for (const th of F.threads) {
    const c = [r(-.9, .9), r(-.45, .55) + .55, r(-.5, .5)];
    th.wave = [0, 1, 2].map(k => { const A = [2.15, 1.18, 1][k]; return [[A * r(.45, .8), r(.35, .95), R(), R() < .5 ? 1 : -1], [A * r(.22, .5), r(1, 1.9), R(), R() < .5 ? 1 : -1], [A * r(.05, .2), r(2.2, 3.4), R(), R() < .5 ? 2 : -2], [c[k], 0, .25, 0]] });
    th.length = th.p ? hypot(...[0, 1, 2].map(k => th.p[0][k] - th.p[POINTS][k])) : 2;
    th.r = R();
  }
  return F;
}
const loose = (th, u, drift) => { const o = [0, 0, 0]; for (let a = 0; a < 3; a++) for (const [A, f, p, k] of th.wave[a]) o[a] += A * sin(TAU * (f * u + p + k * drift)); return o };
const TIGHTEN = 1.7; 
function threadAt(F, th, age, drift, near, hit) {
  const out = Array(POINTS + 1), done = age > TIGHTEN + 2.2 && !F.nest && !(hit && hit.age < 2);
  for (let i = 0; i <= POINTS; i++) {
    const u = i / POINTS; if (done) { out[i] = th.p[i]; continue }
    const e = ease((age - .30 * sin(PI * u)) / TIGHTEN); let p = loose(th, u, drift), b = th.p && th.p[i];
    if (F.nest) { const x = p[0], y = p[1] - .18, d = hypot(x / 1.62, y / 1.3) + 1e-4, R = 1.28 + .2 * th.r, k = d < R ? mix(.98 + .2 * th.r, R, d / R) / d : 1; b = [x * k, y * k + .18, p[2] * (d < R ? .6 : 1)] }
    if (near && e < 1) { const q = [p[0] - near[0], p[1] - near[1], p[2] - near[2]], r2 = q[0] * q[0] + q[1] * q[1] + q[2] * q[2], f = .34 * exp(-r2 / .5) / (sqrt(r2) + 1e-4); p = [p[0] + q[0] * f, p[1] + q[1] * f, p[2] + q[2] * f] }
    let w = 0; const a = age - TIGHTEN * .98;
    if (a > 0 && !F.nest) w += exp(-a * 3.1) * sin(a * TAU * 3.6 + th.r * 2) * .055 * min(2.4, th.length);
    if (hit) w += exp(-hit.age * 3) * sin(hit.age * TAU * 4.2) * hit.size;
    w *= sin(PI * u);
    out[i] = [mix(p[0], b[0], e) + w * .3, mix(p[1], b[1], e) + w, mix(p[2], b[2], e) + w * .6];
  }
  return out;
}
const LOOPS = { bridge: [1.95, .78, 1.02, .30, .9], tower: [1.55, .75, 1.1, .5, .7], boat: [1.25, 1.15, .95, .42, .7], stair: [1.55, .75, 1.1, .5, .7], score: [1.95, .78, 1.02, .30, .9], home: [1.95, .85, .95, .35, .8] };
const wander = F => { const a = F.pink(0), b = F.pink(1), [f, A, Y, p, z] = LOOPS[F.name]; return u => { const e = smooth(0, .42, u) * smooth(0, .42, 1 - u), h = TAU * (f * u + p); return [mix(a[0], b[0], u) + e * A * (cos(h) * 1.25 - .2 * cos(h * .5)), mix(a[1], b[1], u) + e * (Y * sin(h) + .42), mix(a[2], b[2], u) + e * z * sin(h * .5 + .4)] } };
const slack = (a, b, n, sag, drift, s1 = [.9, -.25, .1], s2 = [.9, .15, .1]) => {
  const D = hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), out = [];
  for (let i = 1; i < n; i++) { const u = i / n, u2 = u * u, u3 = u2 * u, c = [0, 1, 2].map(k => (2 * u3 - 3 * u2 + 1) * a[k] + (u3 - 2 * u2 + u) * s1[k] * D + (-2 * u3 + 3 * u2) * b[k] + (u3 - u2) * s2[k] * D); c[1] += sag * sin(PI * u) + .035 * D * pow(sin(PI * u), 2) * sin(TAU * (1.2 * u - drift * 2)); out.push(c) }
  return out;
};
const LENS = Math.tan(12 * PI / 180);
function projector(cam) {
  const ca = cos(cam.turn), sa = sin(cam.turn), ce = cos(cam.tilt), se = sin(cam.tilt), F = cam.h / (2 * LENS), ox = cam.w / 2 + (cam.dx || 0), oy = cam.h / 2 + (cam.dy || 0);
  const pr = p => { const x = p[0] - cam.x, y = p[1] - cam.y, z = p[2], x1 = ca * x - sa * z, z1 = sa * x + ca * z, y2 = ce * y - se * z1, z2 = se * y + ce * z1, q = F / (cam.d - z2); return [ox + x1 * q, oy - y2 * q, z2] };
  pr.back = (px, py, lift = 0) => { const q = F / (cam.d - lift), x1 = (px - ox) / q, y2 = (oy - py) / q, y = ce * y2 + se * lift, z1 = -se * y2 + ce * lift; return [cam.x + ca * x1 + sa * z1, cam.y + y, -sa * x1 + ca * z1] };
  return pr;
}
return { makeForm, threadAt, wander, slack, projector, ease, smooth, track, curve, CLEF, TIGHTEN, POINTS, LENS };
})();

  const KIT = (DARK, I, spec, GM, SCR) => { const SS = 2, N = 4000; let SH = 2;
const C=DARK?{ink:'#f4f1e8',hl:'#FFE500',hlInk:'#15161a',sh:.62,dim:.60}:{ink:'#16171b',hl:'#FFE500',hlInk:'#16171b',sh:.30,dim:1};
const PINK='#FC0082',INDIGO='#002AFF',BLUE='#3A96FF',YEL='#FFE500',MARI='#FFAB40',MINT='#74EF8B',PAPER='#fdfbf4',INK='#16171b';
const {sin,cos,PI,min,max,abs,floor,round,ceil,hypot,atan2,sqrt,pow}=Math,cl=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
const hash=(a,b=0)=>{const s=sin(a*127.1+b*311.7+1.3)*43758.5453;return s-floor(s)},rng=s=>()=>{s=s*16807%2147483647;return s/2147483647};
const back=(t,c=1.5)=>{t=cl(t);return 1+(c+1)*(t-1)**3+c*(t-1)**2},out3=t=>1-(1-cl(t))**3,in3=t=>cl(t)**3,in2=t=>cl(t)**2,io=t=>{t=cl(t);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},sm=t=>{t=cl(t);return t*t*(3-2*t)},lin=t=>cl(t);
const key=(t,ks)=>{let a=ks[0];if(t<=a[0])return a[1];for(const b of ks){if(t<b[0])return mix(a[1],b[1],(b[2]||sm)((t-a[0])/(b[0]-a[0])));a=b}return a[1]};
const JN=max(1,floor(N/2)),jk=(s,f)=>{let k=((floor(f/2)%JN)+JN)%JN,g=0;while(hash(s+5,k)<.5&&g++<9)k=(k+JN-1)%JN;return k},jit=(s,f,a=1)=>{const k=jk(s,f);return[round((hash(s,k)-.5)*2.2*a),round((hash(s+9,k)-.5)*2.2*a)]};
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=ceil(w);c.height=ceil(h);return c};
const mk=(w,h,fn,pad=14)=>{const c=canvas((w+2*pad)*SS,(h+2*pad)*SS),x=c.getContext('2d');x.scale(SS,SS);x.translate(pad,pad);fn(x);return{c,w:w+2*pad,h:h+2*pad,pad}};
const even=(P,d=3)=>{const R=[P[0]];let acc=0;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],h=hypot(b[0]-a[0],b[1]-a[1]);let s=d-acc;while(s<=h){R.push([mix(a[0],b[0],s/h),mix(a[1],b[1],s/h)]);s+=d}acc=h-(s-d)}const e=P[P.length-1],l=R[R.length-1];if(hypot(e[0]-l[0],e[1]-l[1])>.6)R.push(e);return R};
const smooth=(p,q=14)=>{const n=p.length,at=i=>p[cl(i,0,n-1)],R=[];for(let i=0;i<n-1;i++){const P=[at(i-1),at(i),at(i+1),at(i+2)],d=(a,b)=>pow(hypot(a[0]-b[0],a[1]-b[1])+1e-3,.5),t0=0,t1=t0+d(P[0],P[1]),t2=t1+d(P[1],P[2]),t3=t2+d(P[2],P[3]);for(let j=0;j<q;j++){const t=mix(t1,t2,j/q),l=(a,b,u,v)=>[((v-t)*a[0]+(t-u)*b[0])/(v-u),((v-t)*a[1]+(t-u)*b[1])/(v-u)],A1=l(P[0],P[1],t0,t1),A2=l(P[1],P[2],t1,t2),A3=l(P[2],P[3],t2,t3),B1=l(A1,A2,t0,t2),B2=l(A2,A3,t1,t3);R.push(l(B1,B2,t1,t2))}}R.push(p[n-1]);return R};
const bez=(a,b,c,d,n=30)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k])});
const sag=(A,B,s,n=36)=>Array.from({length:n+1},(_,i)=>{const u=i/n;return[mix(A[0],B[0],u),mix(A[1],B[1],u)+s*4*u*(1-u)]});
const len=P=>{let s=0;for(let i=1;i<P.length;i++)s+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s};
const upTo=(P,l)=>{if(l<=0)return[];let s=0;const R=[P[0]];for(let i=1;i<P.length;i++){const h=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(s+h>=l){const k=(l-s)/h;R.push([mix(P[i-1][0],P[i][0],k),mix(P[i-1][1],P[i][1],k)]);return R}s+=h;R.push(P[i])}return R};
const NB=[0,1,2].map(s=>[...Array(401)].map((_,i)=>[hash(s*17+2,i%400)-.5,hash(s*17+7,i%400)-.5]));
const wob=(P,f,sd=0,i0=0,fade=1,amp=2.3)=>{const B=NB[((floor(f/2)%3)+3)%3],n=P.length;return P.map(([X,Y],i)=>{const u=(i+i0)/9+sd*31,j=floor(u),e=sm(u-j),a=B[j%400],b=B[j%400+1],k=(fade?min(1,i/8,(n-1-i)/8):1)*amp;return[X+mix(a[0],b[0],e)*k,Y+mix(a[1],b[1],e)*k]})};
const ink=(g,P,a=0,b=P.length-1,lw=1,i0=0)=>{if(b-a<1)return;const st=(p,q,w,c,cap)=>{g.beginPath();g.moveTo(...P[p]);for(let i=p+1;i<=q;i++)g.lineTo(...P[i]);g.lineWidth=w;g.strokeStyle=c;g.lineCap=cap;g.lineJoin='round';g.stroke()},step=22;for(let i=a;i<b;i+=step){const e=min(b,i+step),w=(10.6+1.1*(hash(7,floor((i+i0)/step))-.5))*lw;st(i,e,w+2.6*lw,'rgba(120,0,62,.34)','butt');st(i,min(b,e+1),w,PINK,'round')}};
const thread=(g,P,f,sd=0,lw=1)=>{if(P.length<2||len(P)<2)return;const q=wob(even(P),f,sd);ink(g,q,0,q.length-1,lw)};
const pen=(g,ps,w,c,r=1,f=0)=>{const q=smooth(ps,10),e=max(1,floor(q.length*r));g.beginPath();q.slice(0,e).forEach((p,i)=>{const b=(hash(i>>2,((floor(f/2)%3)+3)%3)-.5)*.9;i?g.lineTo(p[0]+b,p[1]-b):g.moveTo(p[0],p[1])});g.lineWidth=w;g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.stroke()};
const shade=(g,l=0,k=1)=>{g.shadowColor=`rgba(${DARK?'0,0,0':'40,28,10'},${C.sh*k})`;g.shadowBlur=(5+l*16)*SH;g.shadowOffsetX=(2+l*12)*SH;g.shadowOffsetY=(3.2+l*18)*SH};
const noshade=g=>{g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetX=g.shadowOffsetY=0};
const card=(g,c,X,Y,{rot=0,s=1,l=0,sx=1}={})=>{g.save();g.translate(X,Y);g.rotate(rot);g.scale(s*sx,s);shade(g,l);g.drawImage(c.c,-c.w/2,-c.h/2,c.w,c.h);g.restore()};
const poly=(g,p)=>{g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](...q));g.closePath()};
const cutout=(g,path,fill,rim=4.5,rc=PAPER)=>{g.save();g.lineJoin='round';path(g);g.strokeStyle=rc;g.lineWidth=rim*2;g.stroke();g.fillStyle=rc;g.fill();path(g);g.fillStyle=fill;g.fill();g.restore()};
const GR=DARK?['#8f9196','#75777d','#5c5e65','#45474e']:['#eceae4','#c6c5bf','#9fa0a3','#7b7d83'],GRR=DARK?'#a3a4a8':'#f4f2ec';
const D2=(g,k,col,on)=>{const R=(a,b,w,h,r)=>g=>{g.beginPath();g.roundRect(a,b,w,h,r)},rc=col?PAPER:GRR,c=(a,i)=>col?a:GR[i];
  if(k==='sign'){cutout(g,g=>{g.beginPath();g.arc(0,0,39,0,7)},c('#ffffff',0),4,rc);poly(g,[[-9,-26],[9,-26],[9,-9],[26,-9],[26,9],[9,9],[9,26],[-9,26],[-9,9],[-26,9],[-26,-9],[-9,-9]]);g.fillStyle=c(INDIGO,2);g.fill()}
  if(k==='win'){cutout(g,R(-108,-78,216,156,9),c('#ffffff',0),4,rc);g.save();R(-108,-78,216,156,9)(g);g.clip();g.fillStyle=c(INDIGO,2);g.fillRect(-108,-78,216,30);g.restore();['#ffffff',YEL,MINT].forEach((a,i)=>{g.fillStyle=c(a,0);g.beginPath();g.arc(-90+i*18,-63,5.5,0,7);g.fill()});[[-92,-32,70,BLUE],[-14,-32,44,INK],[-74,-12,54,INK],[-12,-12,80,MINT],[-74,8,92,BLUE],[-92,28,36,INK],[-48,28,76,MARI],[-92,48,60,BLUE]].forEach(([a,b,w,q],i)=>{g.fillStyle=c(q,1+i%2);R(a,b,w,9,4.5)(g);g.fill()})}
  if(k==='tog'){cutout(g,R(-50,-27,100,54,27),c(on?MINT:'#c9cbd0',on?1:2),4,rc);g.beginPath();g.arc(on?23:-23,0,20,0,7);g.fillStyle=c('#ffffff',0);g.fill();g.strokeStyle=c(INK,3);g.lineWidth=2.4;g.stroke()}
  if(k==='bub'){cutout(g,g=>poly(g,[[-46,-32],[46,-32],[54,-24],[54,18],[46,26],[4,26],[-18,46],[-14,26],[-46,26],[-54,18],[-54,-24]]),c(MINT,1),4,rc);g.fillStyle=c(INK,3);for(const a of[-24,0,24]){g.beginPath();g.arc(a,-3,6.4,0,7);g.fill()}}
  if(k==='clock'){cutout(g,g=>{g.beginPath();g.arc(0,0,42,0,7)},c('#ffffff',0),4,rc);g.strokeStyle=c(INK,3);g.lineWidth=5;g.beginPath();g.arc(0,0,39,0,7);g.stroke();g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*2*PI,l=i%3?4:8;g.lineWidth=i%3?2.4:4;g.beginPath();g.moveTo(cos(a)*31,sin(a)*31);g.lineTo(cos(a)*(31-l),sin(a)*(31-l));g.stroke()}g.lineWidth=5;g.beginPath();g.moveTo(0,0);g.lineTo(-12,-13);g.stroke();g.lineWidth=3.6;g.strokeStyle=c(INDIGO,2);g.beginPath();g.moveTo(-4,7);g.lineTo(13,-22);g.stroke();g.fillStyle=c(INK,3);g.beginPath();g.arc(0,0,4.2,0,7);g.fill()}
  if(k==='cur')cutout(g,g=>poly(g,[[-16,-30],[-16,24],[-3,12],[7,33],[18,28],[8,8],[25,7]]),c(INK,3),5,rc)};
const HL=[-105,-327],HR={M:[122,-322],B:[145,-355]},NECK=-371,LIDY=-417;
const tabs=(g,t,list)=>{for(const[X,Y,r,w=25,h=27]of list){const k=max(.20,t);g.save();g.translate(X,Y);g.rotate(r);g.fillStyle=t>.5?'#ffffff':'#ece9e1';g.beginPath();g.moveTo(-w/2,8);g.lineTo(-w/2+1,-h*k+4);g.quadraticCurveTo(-w/2+2,-h*k,-w/2+6,-h*k);g.lineTo(w/2-6,-h*k);g.quadraticCurveTo(w/2-2,-h*k,w/2-1,-h*k+4);g.lineTo(w/2,8);g.closePath();g.fill();noshade(g);g.strokeStyle='#a9a7a0';g.lineWidth=1.5;g.setLineDash([3.2,3]);g.beginPath();g.moveTo(-w/2+2,1);g.lineTo(w/2-2,1);g.stroke();g.setLineDash([]);g.restore()}};
const TAB={coat:[[-50,-351,-.38],[50,-351,.38],[-66,-150,-1.62,24,22],[66,-150,1.62,24,22]],jack:[[-51,-353,-.38],[51,-353,.38],[-58,-196,-1.66,22,20],[58,-196,1.66,22,20]],hood:[[-54,-350,-.45],[54,-350,.45],[-60,-190,-1.66,22,20],[60,-190,1.66,22,20]],card:[[-52,-352,-.42],[52,-352,.42],[-57,-197,-1.66,22,20],[57,-197,1.66,22,20]],tail:[[-51,-353,-.38],[51,-353,.38],[-64,-112,-1.85,20,18],[64,-112,1.85,20,18]]};
const wear=(g,n,pose,{dx=0,dy=0,rot=0,sx=1,sy=1,t=0,l=0}={})=>{const q=GM[n+pose];g.save();g.translate(dx,dy-300);g.rotate(rot);g.scale(sx,sy);g.translate(0,300);shade(g,l,.9);tabs(g,t,TAB[n]);shade(g,l,.9);g.drawImage(q.c,-q.ax,-q.ay,q.w,q.h);g.restore()};
function doll(g,s,f){const{x:X,y:Y,pose='A',rot=0,sy=1,bump=0,lid=0,tilt=0,clothes=[],eth=null,ph=null,gl=null}=s,n='d_'+pose,q=spec[n],put=()=>g.drawImage(I[n],-q.ax/2,-q.ay/2,q.w/2,q.h/2);g.save();g.translate(X,Y);if(rot)g.rotate(rot);g.scale(1+(1-sy)*.6,sy);
  const part=(y0,y1,fn)=>{g.save();g.beginPath();g.rect(-400,y0,800,y1-y0);g.clip();fn();g.restore()};
  if(!bump&&!lid&&!tilt){g.save();shade(g);put();g.restore()}else{part(NECK,200,()=>{shade(g);put()});g.save();g.translate(0,NECK);g.rotate(tilt);g.scale(1+bump,1+bump);g.translate(0,-NECK);part(lid?LIDY:-600,NECK+1.5,()=>{shade(g);put()});
    if(lid){g.save();g.beginPath();g.ellipse(0,LIDY+1,27,7.5,0,0,7);g.fillStyle=PAPER;g.fill();g.beginPath();g.ellipse(0,LIDY+1,21,4.6,0,0,7);g.fillStyle=INK;g.fill();g.restore();g.save();g.translate(-25,LIDY);g.rotate(-lid*.95);g.translate(25,-LIDY-lid*5);part(-600,LIDY+.5,()=>{shade(g,.15);put()});g.restore()}g.restore()}
  for(const c of clothes)wear(g,c.n,c.pose||pose,c);
  if(eth){g.save();g.translate(0,eth.dy||0);shade(g,eth.l||0,.7);const c=SCR.eth;g.drawImage(c.c,c.at[0]-c.w/2,c.at[1]-c.h/2,c.w,c.h);g.restore()}
  if(gl){const c=SCR.spec;g.save();if(tilt){g.translate(0,NECK);g.rotate(tilt);g.translate(0,-NECK)}g.translate(0,(gl.dy||0)-lid*3);shade(g,gl.l||0,.6);g.drawImage(c.c,c.at[0]-c.w/2,c.at[1]-c.h/2,c.w,c.h);g.restore()}
  if(ph){const p=spec.g_phones;g.save();g.translate(0,ph.dy||0);if(ph.rot)g.rotate(ph.rot);shade(g,ph.l||0,.8);g.drawImage(I.g_phones,-p.ax/2,-p.ay/2,p.w/2,p.h/2);g.restore()}
  g.restore()}
const fist=(g,s,f,h,r=21)=>{g.save();g.translate(s.x,s.y);if(s.rot)g.rotate(s.rot);g.beginPath();g.arc(h[0],h[1],r,0,7);g.clip();const n='d_'+(s.pose||'A'),q=spec[n];g.drawImage(I[n],-q.ax/2,-q.ay/2,q.w/2,q.h/2);for(const c of s.clothes||[]){const k=GM[c.n+(c.pose||s.pose)];if((c.sx??1)>.9&&!c.dx&&!c.dy)g.drawImage(k.c,-k.ax,-k.ay,k.w,k.h)}g.restore()};
const hand=(s,h)=>{const c=cos(s.rot||0),z=sin(s.rot||0);return[s.x+h[0]*c-h[1]*z,s.y+h[0]*z+h[1]*c]};
const loose=(h,k=1,w=0)=>bez(h,[h[0]-9*k,h[1]-24*k],[h[0]+(4+w)*k,h[1]-52*k],[h[0]+(25+w)*k,h[1]-37*k],14);
const pop=(g,X,Y,r,u,f)=>{const n=7;for(let i=0;i<n;i++){const a=-PI*.98+i/(n-1)*PI*.96,a0=r+8*u,a1=r+12+10*u;pen(g,[[X+cos(a)*a0,Y+sin(a)*a0],[X+cos(a)*a1,Y+sin(a)*a1]],4.2,INK,1,f)}};
function soak(g,list,f,H){let hit=null;for(const[n,X,Y,t0,r=0]of list){const u=f-t0;if(u<0)continue;if(u>=8){if(u<10)hit=max(hit??0,10-u);continue}const s=u<1?1.22:u<2?.96:1;if(u<3)card(g,SCR[n],X,Y-(u<1?6:10),{rot:r,s,l:u<1?.7:.3});else{const k=(u-3)/4.6,e=k*k*(.35+.65*k)+.0,P=bez([X,Y-10],[mix(X,H[0],.25),min(Y,H[1])-95],[mix(X,H[0],.8),H[1]-120],H,20),i=min(1,mix(k,e,.55))*20,a=P[floor(i)],b=P[min(20,floor(i)+1)],v=i-floor(i);card(g,SCR[n],mix(a[0],b[0],v),mix(a[1],b[1],v),{rot:r-k*1.3,s:mix(1,.34,in2(k)),l:.5*(1-k)+.2})}}return hit}
const yarn=(c,R,turn,n,a0=0,a1=1)=>{const P=[],T=8.6*2*PI;for(let i=0;i<=n;i++){const w=mix(a0,a1,i/n)*T,q=w/(2*PI),t=q*2.02+.35*sin(q*1.7)+turn,z=.50+.34*sin(q*2.3+1),e=R*(1+.07*sin(q*3.1)),X=cos(w)*e,Y=sin(w)*e*z;P.push([c[0]+X*cos(t)-Y*sin(t),c[1]+X*sin(t)+Y*cos(t)])}return P};
const view=(S,turn=0,X=0,Y=0,tilt=.13)=>{const d=13,h=S.s*d*2*STR.LENS;return STR.projector({x:0,y:0,d,turn,tilt,w:0,h,dx:S.cx+X,dy:S.cy+Y-h/2})};
const tangle3=(n,seed,s,cx,cy,wide,high,up=0,right=0)=>{const F=STR.makeForm(n,seed);for(const t of F.threads){for(const q of t.wave[0])q[0]*=wide;for(const q of t.wave[1])q[0]*=high;t.wave[1][3][0]+=up;t.wave[0][3][0]+=right}const rank=F.threads.map((t,i)=>i).sort((a,b)=>F.threads[a].order-F.threads[b].order);rank.forEach((i,k)=>{F.threads[i].rank=k/F.threads.length});return{F,s,cx,cy,way:STR.wander(F)}};
const HOME3=tangle3('home',3032,112,860,318,.82,.96,-.5);
const WK={
 clinic:{c:'mint',o:[960,250],S:tangle3('tower',1078,90,962,452,.80,.92,.95,.18),
  items:[{s:'p_drip',x:1160,y:566,sc:.80,j:53},{s:'p_bed',x:1106,y:574,sc:.50,j:54},{k:'sign',x:962,y:124,j:51,top:1}],scr:[['drop',1098,214,.12],['pill',924,436,-.35],['bars',1040,330,-.10],['cross',926,262,.08],['flask',1140,404,.10]]},
 money:{c:'blue',o:[947,380],S:tangle3('bridge',101,57,952,430,1.16,1.5,1.15,.35),
  items:[{h:0,x:818,y:566,j:55},{h:1,x:1086,y:566,j:56}],scr:[['coin',1090,232,.10],['pct',944,404,-.12],['cash',1072,436,.05],['cal',934,270,-.08],['key',1046,334,.16]]},
 app:{c:'orange',o:[985,420],S:tangle3('boat',2055,76,978,408,.98,1.02,.72,.12),
  items:[{k:'win',x:1112,y:108,r:.055,j:58},{s:'sea',x:985,y:527,j:59}],scr:[['code',1092,262,.06],['chat',930,402,-.06],['cur',1060,398,.1],['bell',952,268,-.08],['bug',1146,356,.14]]},
 school:{c:'lilac',o:[985,330],S:tangle3('stair',4021,88,968,452,.82,.95,.95,.16),
  items:[{s:'p_globe',x:1136,y:566,sc:.62,j:63},{s:'p_books',x:803,y:578,sc:.34,j:64},{k:'clock',x:968,y:122,j:65,top:1}],scr:[['aa',1096,226,.08],['pencil',930,420,-.30],['sum',1046,330,-.06],['tick',930,272,-.10],['star',1132,404,.12]]},
 concert:{c:'yellow',o:[1000,330],S:tangle3('score',5113,60,972,368,1.05,1.15,.55,.1),
  items:[{s:'p_piano',x:1100,y:574,sc:.52,j:67}],scr:[['quav',1096,256,.06],['drum',930,414,-.08],['ticket',1040,344,-.12],['beat',926,278,.05],['fiddle',1128,390,.38]]}};
const STUCK=[['what',-206,-150,-.09,.80,71],['maybe',222,-148,.10,.78,72],['half',196,122,-.09,.88,73]];
const HALF={},SEA={},FLAT={};
function setHalves(){for(const col of[0,1]){const n=col?'p_port':'p_port_g',q=spec[n],w=q.w/2,h=q.h/2,ax=q.ax/2;HALF[col]=[0,1].map(side=>mk(w,h,g=>{const r=rng(37),tear=[];for(let y=-10;y<=h+10;y+=15)tear.push([ax+(r()-.5)*15,y]);const path=o=>{g.beginPath();g.moveTo(side?w+20:-20,-20);tear.forEach(([x,y])=>g.lineTo(x+o,y));g.lineTo(side?w+20:-20,h+20);g.closePath()};
   g.save();path(side?-7:7);g.clip();g.drawImage(I[n],0,0,w,h);g.globalCompositeOperation='source-atop';g.fillStyle=col?PAPER:GRR;g.fillRect(-20,-20,w+40,h+40);g.restore();g.save();path(0);g.clip();g.drawImage(I[n],0,0,w,h);g.restore()},4))}HALF.ax=spec.p_port.ax/2;HALF.ay=spec.p_port.ay/2;
 for(const col of[0,1]){const n=col?'p_phone':'p_phone_g',q=spec[n],w=q.h/2,h=q.w/2;SEA[col]=mk(w*.86,h*.52,g=>{g.scale(.86,.52);g.save();g.translate(0,h);g.rotate(-PI/2);g.drawImage(I[n],0,0,q.w/2,q.h/2);g.restore();if(col){g.save();g.beginPath();g.roundRect(25,27,w-50,h-56,20);g.clip();g.fillStyle=BLUE;g.fillRect(0,0,600,300);g.strokeStyle='#fff';g.lineCap='round';for(let j=0;j<5;j++)for(let i=0;i<7;i++){const a=34+i*66+(j%2)*33,b=46+j*38;g.lineWidth=4.5;g.beginPath();g.moveTo(a-13,b);g.quadraticCurveTo(a-6.500,b-13,a,b);g.quadraticCurveTo(a+6.500,b+13,a+13,b);g.stroke()}g.restore();g.fillStyle=INK;g.beginPath();g.roundRect(33,h/2-24,11,48,5.5);g.fill()}},10)}
 SCR.cash=mk(spec.p_cash.w/2*.60,spec.p_cash.h/2*.60,g=>{g.drawImage(I.p_cash,0,0,spec.p_cash.w/2*.60,spec.p_cash.h/2*.60)},4);SCR.cur=mk(62,76,g=>{g.translate(29,36);g.scale(.98,.98);D2(g,'cur',1,1)},4)}
const thing=(g,q,col,X,f,u,o={})=>{if(u<=0)return;const[jx,jy]=o.calm?[0,0]:jit(q.j,f,.8),y=q.y+(o.dy||0)+jy+(1-back(u,1.3))*(q.y>300?340:-340),x0=X+q.x+jx;
  if(q.h!==undefined){const c=HALF[+!!col][q.h],z=.56,k=o.pull||0;g.save();g.translate(x0+(q.h?-1:1)*k*9,y);g.scale(z,z);g.rotate((q.h?1:-1)*.040*(1-k));shade(g,.1);g.drawImage(c.c,-HALF.ax-c.pad,-HALF.ay-c.pad,c.w,c.h);g.restore()}
  else if(q.s==='sea'){const c=SEA[+!!col];g.save();g.translate(x0,y);shade(g,.1);g.drawImage(c.c,-c.w/2,-c.h/2,c.w,c.h);g.restore()}
  else if(q.s){const n=q.s+(col?'':'_g'),p=spec[n],z=q.sc||1;g.save();g.translate(x0,y);g.scale(z,z);shade(g);g.drawImage(I[n],-p.ax/2,-p.ay/2,p.w/2,p.h/2);g.restore()}
  else{const t=q.top?1-(o.up??+!!col):0;g.save();g.translate(x0+t*46,y-t*40);g.rotate((q.r||0)+t*.3);shade(g);const c=(FLAT[q.k+ +!!col]??=mk(240,200,h=>{h.translate(120,100);D2(h,q.k,col,1)},8));g.drawImage(c.c,-c.w/2,-c.h/2,c.w,c.h);g.restore()}};
const REV=[0,.15,.34,.58,.80,1];
const strands=(S,pr,ageOf,drift,near,hitOf)=>S.F.threads.map((th,i)=>{const age=ageOf(th,i);let z=0;const pts=STR.threadAt(S.F,th,age,drift,near,hitOf?hitOf(i):null).map(p=>{const q=pr(p);z+=q[2];return q});return{i,pts,z:z/(STR.POINTS+1),w:th.weight,e:STR.ease(age/STR.TIGHTEN),nest:!!S.F.nest}}).sort((a,b)=>a.z-b.z);
const way2=(h,p,dx=0,dy=0)=>{const n=p.length-1;h.beginPath();h.moveTo(p[0][0]+dx,p[0][1]+dy);for(let i=1;i<n;i++)h.quadraticCurveTo(p[i][0]+dx,p[i][1]+dy,(p[i][0]+p[i+1][0])/2+dx,(p[i][1]+p[i+1][1])/2+dy);h.lineTo(p[n][0]+dx,p[n][1]+dy)};
const fat=(q,k=1)=>(1.75+.85*cl((q.z+1.2)/2.4))*mix(1,q.w,.7)*mix(1.12,1,q.e)*k;
const strokes=(h,L,pick,tone,k=1)=>{h.lineCap=h.lineJoin='round';for(const q of L){if(!pick(q))continue;const near=cl((q.z+1.2)/2.4),p=q.pts;way2(h,p);h.lineWidth=fat(q,k);h.strokeStyle=tone(near,q.e);h.stroke();if(!q.nest&&q.e>.9){h.fillStyle=tone(1,1);for(const e of[p[0],p[p.length-1]]){h.beginPath();h.arc(e[0],e[1],2.9*k,0,7);h.fill()}}}};
const under=(h,L,pick,k=1)=>{h.lineCap=h.lineJoin='round';h.strokeStyle=DARK?'rgba(0,0,0,.34)':'rgba(40,28,10,.17)';for(const q of L){if(!pick(q))continue;way2(h,q.pts,1.7,3);h.lineWidth=fat(q,k)+.6;h.stroke()}};
const greys=(a,b)=>(near,e)=>{const t=mix(.40+.30*near,1,e);return`rgb(${a.map((v,i)=>round(mix(v,b[i],t)))})`};
const ONPLACE=greys([142,143,148],[20,21,25]),ONPAPER=DARK?greys([100,100,104],[238,234,224]):greys([168,162,150],[22,23,27]);
const rope=(g,P,f,front,sd,lw=.84)=>{let run=[];const flush=()=>{if(run.length>1)thread(g,run,f,sd,lw);run=[]};for(const p of P){if(((p[2]??1)>-.02)===front)run.push([p[0],p[1]]);else{if(run.length)run.push([p[0],p[1]]);flush()}}flush()};
const needle=(g,x,y,a,z=1)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(z,z);shade(g,.05);const sh=o=>{g.beginPath();g.moveTo(-15-o,0);g.quadraticCurveTo(-12-o,-7-o,3,-6.600-o);g.lineTo(52,-4.400-o*.9);g.lineTo(92+o*2.6,0);g.lineTo(52,4.400+o*.9);g.lineTo(3,6.600+o);g.quadraticCurveTo(-12-o,7+o,-15-o,0);g.closePath()};sh(3.6);g.fillStyle=PAPER;g.fill();noshade(g);sh(0);const q=g.createLinearGradient(0,-7,0,7);q.addColorStop(0,'#5b5e66');q.addColorStop(.42,'#e9ebee');q.addColorStop(.6,'#a9adb5');q.addColorStop(1,'#2b2d33');g.fillStyle=q;g.fill();g.fillStyle=PINK;g.beginPath();g.ellipse(-1,0,7.5,2.5,0,0,7);g.fill();g.restore()};
const over2=(L,x,y,r)=>L.map(q=>{let m=1e9;for(const p of q.pts)m=min(m,hypot(p[0]-x,p[1]-y));return[m,q]}).filter(v=>v[0]<r).sort((a,b)=>b[1].z-a[1].z).slice(0,3).map(v=>v[1]);

  setHalves(); return { I, sh: v => { SH = v }, shade, noshade, TAB, HL, HR, LIDY, jit, back, cl, in2, out3, io, sm, lin, key, hash, wob, ink, thread, smooth, even, yarn, bez, sag, len, upTo, card, tabs, doll, fist, hand, loose, pop, soak, HOME3, WK, STUCK, view, thing, REV, strands, strokes, under, over2, rope, needle, ONPLACE, ONPAPER } };

  /* ---------- five kinds of work ---------- */
  const JOBS = {
    coat: { n: 'clinic', back: 'mint', see: 'A clinic in grey, with a tangle of string in the middle', made: 'The tangle has pulled tight into a lookout tower with the clinic\u2019s sign on top' },
    jack: { n: 'money', back: 'blue', see: 'A bank in grey, torn down the middle, with a tangle of string in the gap', made: 'The tangle has pulled tight into a bridge between the two halves of the bank' },
    hood: { n: 'app', back: 'orange', see: 'A phone in grey, lying flat, with a tangle of string on top', made: 'The tangle has pulled tight into a boat, sailing on the phone' },
    card: { n: 'school', back: 'lilac', see: 'A school in grey, with a globe, books and a tangle of string', made: 'The tangle has pulled tight into a spiral staircase with the school clock on top' },
    tail: { n: 'concert', back: 'yellow', see: 'A concert hall in grey, with a piano and a tangle of string', made: 'The tangle has pulled tight into a sheet of music, and the pink thread has become the clef' }
  };
  const NAMES = Object.keys(JOBS), MANY = NAMES.length, FY = 560, PX = 700, PX0 = 852, ARM = 9, BALL = () => tall ? [597, 510] : [566, 504], SNAP = STR.TIGHTEN, CLIMB = 4.5, HASTE = 2.25 /* nine quavers */, any = () => true;

  /* ---------- pictures ---------- */
  const I = {}, spec = {}, GM = {}, SCR = {}, backs = {}, kits = [], load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'art/' + src + '.webp' }), sheet = (w, h) => { const c = document.createElement('canvas'); c.width = ceil(w); c.height = ceil(h); return c };
  let ready = false, dark = false;
  const cut = all => { for (const [n, [x, y, w, h, ax, ay, z = 1]] of Object.entries(PARTS)) { const c = sheet(w, h); c.getContext('2d').drawImage(all, x, y, w, h, 0, 0, w, h); const q = { w: w / z, h: h / z, ax: ax / z, ay: ay / z }; if (n[0] === 'm') GM[n.slice(2)] = { c, w: q.w / 2, h: q.h / 2, ax: q.ax / 2, ay: q.ay / 2 }; else if (n[0] === 's') SCR[n.slice(2)] = { c, w: q.w / 2, h: q.h / 2, ax: q.ax / 2, ay: q.ay / 2 }; else { I[n] = c; spec[n] = q } }
    for (const [n, y] of [['eth', -305], ['spec', -411]]) { const e = SCR[n]; e.at = [e.w / 2 - e.ax, e.h / 2 - e.ay + y] } };
  const fetchTheme = async d => { const t = d ? 'dark' : 'light', [a, b] = await Promise.all([load(`room-grey-${t}`), load(`sheet-${t}`)]); backs['sheet' + d] = b; if (d) { const c = sheet(a.width, a.height), h = c.getContext('2d'); h.drawImage(a, 0, 0); h.fillStyle = 'rgba(190,192,200,.36)'; h.fillRect(0, 0, c.width, c.height); backs.grey1 = c } else backs.grey0 = a;
    const J = Object.assign({}, I); if (d) for (const n of Object.keys(I).filter(n => n.endsWith('_g'))) { const c = sheet(I[n].width, I[n].height), h = c.getContext('2d'); h.drawImage(I[n], 0, 0); h.globalCompositeOperation = 'source-atop'; h.fillStyle = 'rgba(20,22,28,.22)'; h.fillRect(0, 0, c.width, c.height); J[n] = c } kits[d] = KIT(d, J, spec, GM, SCR) };

  /* ---------- where things are ---------- */
  let RW = 0, RH = 0, dpr = 1, tall = false, two = true, u = 1, V = { x: 377, y: 20, w: 930, h: 581 }, box = { x: 0, y: 0, w: 1, h: 1 }, rail = { x: 0, y: 0, s: 1 }, dirty = true; const meC = sheet(1, 1);
  const TABLE = { wide: { w: 668, h: 500, jack: [116, 112, .05], hood: [334, 104, -.05], card: [552, 112, .04], coat: [222, 352, -.05], tail: [450, 356, .05] }, tall: { w: 1010, h: 320, coat: [110, 160, -.05], jack: [308, 128, .05], hood: [506, 172, -.05], card: [706, 128, .04], tail: [900, 162, .05] } };
  const css = (x, y) => [box.x + (x - V.x) * u, box.y + (y - V.y) * u], film = (x, y) => [V.x + (x - box.x) / u, V.y + (y - box.y) / u];
  const P = {}; for (const k of NAMES) P[k] = { k, el: $(`[data-k="${k}"]`), x: 0, y: 0, r: 0, s: 1, on: '', move: null };
  const shape = k => { const q = GM[k + 'A']; return { w: q.w, h: q.h, ox: q.ax, oy: q.ay } };
  const homeOf = k => { const q = TABLE[two ? 'wide' : 'tall'], [a, b, r] = q[k]; return { x: rail.x + a * rail.s, y: rail.y + b * rail.s, r, s: rail.s / u } };
  const wornAt = k => { const q = shape(k), [x, y] = css(who.x - q.ox + q.w / 2, who.y - q.oy + q.h / 2); return { x, y, r: 0, s: 1 } };
  const paint = k => { /* one piece of clothing as it lies on the table, white tabs standing up */
    const p = P[k], q = shape(k), c = p.el.firstElementChild, K = kits[+dark], pad = 32, z = u * dpr; p.w = q.w * u; p.h = q.h * u; p.el.style.width = p.w + 'px'; p.el.style.height = p.h + 'px'; c.width = (q.w + pad * 2) * z; c.height = (q.h + pad * 2) * z; c.style.cssText = `left:${-pad * u}px;top:${-pad * u}px;width:${(q.w + pad * 2) * u}px;height:${(q.h + pad * 2) * u}px`;
    const g = c.getContext('2d'); g.scale(z, z); g.translate(pad + q.ox, pad + q.oy); g.imageSmoothingQuality = 'high'; K.sh(z); const firm = dark ? .9 : 1.5; K.shade(g, .12, firm); K.tabs(g, 1, K.TAB[k]); K.shade(g, .12, firm); g.drawImage(GM[k + 'A'].c, -q.ox, -q.oy, q.w, q.h) };
  const show = p => { p.el.style.transform = `translate(${p.x - p.w / 2}px,${p.y - p.h / 2}px) rotate(${p.r + (p.wig || 0)}rad) scale(${p.s})`; p.el.style.visibility = p.on === 'worn' ? 'hidden' : 'visible' };
  const layout = () => {
    if (!root.clientWidth) return; RW = root.clientWidth; RH = root.clientHeight; dpr = min(devicePixelRatio || 1, 2); tall = RH > RW * 1.02; const m = lim(RW * .045, 16, 72), foot = 46 + lim(RH * .045, 16, 44) + 14, head = RW < 621 ? 72 : lim(RH * .108, 70, 104), px = s => parseFloat(getComputedStyle($(s)).fontSize);
    if (tall) { V = { x: 518, y: 34, w: 680, h: 572 }; const top = min(RH * .36, head + px('h1') * 2.2 + px('.say p') * 3.5 + 8), w = min(RW - 20, (RH - top - foot) * .68 * V.w / V.h); box = { w, h: w * V.h / V.w, x: (RW - w) / 2, y: top }; const y = top + box.h + 10, hh = RH - foot - y, fit = q => min((RW - 20) / q.w, hh / q.h); two = fit(TABLE.wide) > fit(TABLE.tall); const q = two ? TABLE.wide : TABLE.tall, s = fit(q); rail = { s, x: (RW - q.w * s) / 2, y: y + (hh - q.h * s) / 2 }; root.style.setProperty('--col', RW - 36 + 'px') }
    else { two = true; V = { x: 377, y: 20, w: 930, h: 581 }; const col = lim(RW * .30, 230, 620), top = lim(RH * .08, 56, 76), w = min(RW - m * 1.6 - col - 26, (RH - top - foot) * V.w / V.h); box = { w, h: w * V.h / V.w, x: RW - m * .6 - w, y: top + (RH - top - foot - w * V.h / V.w) / 2 }; const y = min(RH * .41, 350), hh = RH - foot - y, q = TABLE.wide, s = min(col / q.w, hh / q.h); rail = { s, x: m * .8 + (col - q.w * s) / 2, y: y + (hh - q.h * s) / 2 }; root.style.setProperty('--col', col + 'px') }
    u = box.w / V.w; root.style.setProperty('--head', head + 'px'); cv.style.cssText = `left:${box.x}px;top:${box.y}px;width:${box.w}px;height:${box.h}px`; cv.width = meC.width = round(box.w * dpr); cv.height = meC.height = round(box.h * dpr); ov.width = round(RW * dpr); ov.height = round(RH * dpr); dirty = true; if (end) end.style.height = RH - peekOf() + 'px'; look();
    if (ready) for (const k of NAMES) { paint(k); const p = P[k]; if (!p.move) Object.assign(p, p.on === 'worn' ? wornAt(k) : homeOf(k)); show(p) }
    if (all) { clearTimeout(again.t); again.t = setTimeout(() => { if (!all) return; const was = all.at, beat = all.beat; prepare(); while (jobs.length) jobs.shift()(); all.at = was; all.beat = beat; if (phase === 'whole') { root.parentElement.style.setProperty('--peek', all.peek + 'px'); below?.style.setProperty('--x0', all.ball[0] - 6 + 'px'); dispatchEvent(new Event('thread')) } }, 140) }
  };
  new ResizeObserver(layout).observe(root);
  const wantsDark = () => { const top = document.documentElement.dataset, own = top.page || top.theme; return own === 'dark' || (own !== 'light' && night.matches) };
  const paper = d => { const c = root.parentElement.classList; c.toggle('dark', d); c.toggle('light', !d) };
  const theme = async () => { const d = wantsDark(); paper(d); if (ready && !kits[+d]) await fetchTheme(+d); dark = d; dirty = true; if (ready) { for (const k of NAMES) paint(k); if (all) layout() } };
  night.addEventListener('change', theme); new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-page'] });

  /* ---------- what is going on ----------
     idle: no clothes yet. come: a place arrives. pull: the thread is theirs. build: it tightens. done: dress me again. whole: everything at once */
  let T = 0, last = 0, f = 0, running = false, phase = 'idle', main = '', prev = '', t0 = 0, m0 = 0, b0 = 0, poke = -99, land = -99, who = { x: PX0, y: FY, pose: 'A', clothes: [] }, now = null, old = null, asked = 0, pulled = 0, frozen = null, byKey = false, all = null, quick = false, seen = false, held = false, away = false, met = false, atEnd = false, owed = false, back = false, kept = null, todo = null; const made = new Set(), flying = [], due = [], jobs = [], grab = { k: '', id: -1 };
  const say = (el, text) => { if (el.dataset.t === text) return; el.dataset.t = text; if (quick) { el.textContent = text; return } el.classList.add('off'); clearTimeout(el.t); el.t = setTimeout(() => { el.textContent = text; el.classList.remove('off') }, calm.matches ? 0 : 180) }, words = (a, b, c = '') => { say($('h1'), a); say($('.say p'), b); say($('.then'), c) }, button = (c, text) => { const b = $(c); b.hidden = !text; if (text) b.textContent = text };
  const clock = () => T + (running ? min(.1, (performance.now() - last) / 1000) : 0), later = (s, fn, calmly = 0) => due.push({ at: T + (calm.matches ? calmly : s), fn, was: now });
  /* a place: its tangle, which strands are known already (and since when), and what is stuck in it. Each place needs one clue fewer */
  const arrive = k => { const K = kits[+dark], w = JOBS[k] && K.WK[JOBS[k].n], n = JOBS[k] ? max(1, MANY - made.size) : 0, size = (w ? w.S : K.HOME3).F.threads.length; return { k, n, at: T, from: Array(size).fill(Infinity), hit: Array(size).fill(null), clues: w ? w.scr.slice(0, n).map(([c, x, y, r]) => ({ c, x, y, r, got: 0 })) : [], built: 0, part: 0 } };
  /* how long this one takes to pull tight: a climb with the music, or a quick one when they are on their way down the page */
  const climbs = () => now.fast ? HASTE : CLIMB, lands = () => round(climbs() * 12);
  const tangleOf = (K, q) => JOBS[q.k] ? K.WK[JOBS[q.k].n].S : K.HOME3;

  /* ---------- sound: the orchestra tunes up in a tangle, and gains a section with every place ---------- */
  const snd = (() => {
    let ctx = null, bus = null, on = true, hush = false, hiss = null; let wish = null; const raw = {}, buf = {}, ripe = {}, live = {}, string = {};
    const file = n => raw[n] ??= fetch(`sound/${n}.mp4`).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null), heard = n => buf[n] ??= file(n).then(a => a && ctx.decodeAudioData(a)).then(b => ripe[n] = b).catch(() => null), open = () => ctx && on && !hush && ctx.state === 'running';
    const ramp = (p, v, s) => { const t = ctx.currentTime, x = p.value; p.cancelScheduledValues(t); p.setValueAtTime(x, t); p.linearRampToValueAtTime(v, t + s) }, loud = q => q.vol * (q.muff ? .36 : 1);
    /* q: a piece of music that should sound from moment q.at. If it comes late it joins at the right bar */
    const run = async q => { if (!open() || q.src || q.over) return; const b = await heard(q.n); if (!b || q.over || q.src || !open()) return; const wait = q.at - clock(), long = q.loop ? q.loop - .25 : 0; let off = q.lead; if (wait < 0) { off -= wait; if (long) off = .25 + (off - .25) % long; else if (off > b.duration - .1) return }
      const s = ctx.createBufferSource(), k = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime + max(0, wait); s.buffer = b; if (long) { s.loop = true; s.loopStart = .25; s.loopEnd = q.loop } k.type = 'lowpass'; k.Q.value = .4; k.frequency.value = q.muff ? 900 : 19000; g.gain.setValueAtTime(0, ctx.currentTime); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(loud(q), t + (wait < -.05 ? .7 : q.fade || .006)); s.connect(k).connect(g).connect(bus); s.start(t, off); Object.assign(q, { src: s, k, g, zero: t - off + q.lead }) };
    const halt = (q, s) => { if (!q.src) return; ramp(q.g.gain, 0, s); q.src.stop(ctx.currentTime + s + .03); q.src = null }, each = fn => { for (const r in live) fn(live[r]) }, settle = () => { if (!ctx) return; if (on && !hush) { ramp(bus.gain, .9, .08); if (open()) each(run); else ctx.resume?.().catch(() => { }) } else { ramp(bus.gain, 0, .1); each(q => halt(q, .1)) } };
    const wake = () => { if (!on) return; const A = window.AudioContext || window.webkitAudioContext; if (!ctx && A) { ctx = new A(); bus = ctx.createGain(); bus.gain.value = .9; const c = ctx.createDynamicsCompressor(); c.threshold.value = -9; c.ratio.value = 6; c.attack.value = .004; c.release.value = .16; bus.connect(c).connect(ctx.destination); ctx.addEventListener('statechange', () => { if (open()) { each(run); heardYet() } label() }) } if (ctx && ctx.state !== 'running' && !hush) ctx.resume?.().catch(() => { }) };
    const drop = (r, s = .6) => { if (r === 'music') wish = null; const q = live[r]; if (!q) return; delete live[r]; q.over = true; if (ctx) halt(q, s) };
    const put = (r, n, at, o) => { const q = live[r]; if (q && q.n === n && o.loop && !q.over) { q.vol = o.vol ?? 1; if (q.src) ramp(q.g.gain, loud(q), .8); return } drop(r); const p = live[r] = { n, at, vol: 1, lead: .25, ...o }; file(n); run(p) };
    /* hand over to another version of the tune. Both are at the same bar, so nobody hears a stop or a second beginning: players join, or leave.
       It waits until the new one is ready to sound, and for the last phrase of the finale, which slows down and has an end of its own */
    const blend = (n, o = {}) => { const q = live.music; if (!q) return put('music', n, clock() + .15, { fade: 1.2, ...o }); file(n); if (ctx) heard(n); wish = { n, vol: 1, lead: .25, ...o } };
    const turn = () => {
      const q = live.music; if (!q) return; const going = q.src && ctx.currentTime > q.zero, gone = going ? ctx.currentTime - q.zero : clock() - q.at; if (going) q.at = clock() - gone; /* the picture keeps to the music, also after a hitch */
      if (!wish) return; if (gone < 0) return; if (q.n === wish.n) { q.vol = wish.vol; if (q.muff && q.src) { q.k.frequency.cancelScheduledValues(ctx.currentTime); q.k.frequency.setTargetAtTime(19000, ctx.currentTime, .4) } q.muff = false; if (q.src) ramp(q.g.gain, loud(q), 1.2); wish = null; return }
      const ends = q => !q.loop, bar = q.loop ? gone % 32 : gone; if (ends(q) && bar > 36.8) { const w = wish; return put('music', w.n, clock() + .2, { fade: .5, ...w }) } if (bar > 26 && (ends(q) || ends(wish))) return; if (open() && q.src && !ripe[wish.n]) return;
      const p = live.music = { ...wish, at: clock() - bar }; wish = null; if (!open() || !q.src) { q.over = true; if (ctx) halt(q, .6); return void run(p) }
      const s = ctx.createBufferSource(), k = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime + .04, more = p.n > q.n; s.buffer = ripe[p.n]; if (p.loop) { s.loop = true; s.loopStart = .25; s.loopEnd = p.loop } k.type = 'lowpass'; k.Q.value = .4; k.frequency.value = 19000; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(p.vol, t + (more ? p.over || 2.4 : 1.2)); s.connect(k).connect(g).connect(bus); s.start(t, p.lead + bar + .04); Object.assign(p, { src: s, k, g, zero: ctx.currentTime - bar }); q.over = true; halt(q, more ? 2 : 2.6) };
    const muffle = r => { const q = live[r]; wish = null; if (!q || q.muff) return; q.muff = true; if (q.src) { ramp(q.g.gain, loud(q), .9); q.k.frequency.cancelScheduledValues(ctx.currentTime); q.k.frequency.setValueAtTime(8000, ctx.currentTime); q.k.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + .9) } };
    const voice = (v, at, long, node) => { const t = ctx.currentTime + at, g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + long); node.connect(g).connect(bus); return t };
    const note = (fr, at, long, v, kind = 'sine', to = 0) => { if (!open()) return; const o = ctx.createOscillator(); o.type = kind; const t = voice(v, at, long, o); o.frequency.setValueAtTime(fr, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + long); o.start(t); o.stop(t + long + .02) };
    const rustle = (at, long, v, fr) => { if (!open()) return; if (!hiss) { hiss = ctx.createBuffer(1, ctx.sampleRate * .5, ctx.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1 } const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(); s.buffer = hiss; b.type = 'bandpass'; b.frequency.value = fr; b.Q.value = .8; s.connect(b); s.start(voice(v, at, long, b), Math.random() * .2, long + .05) };
    /* a plucked string, worked out the way a real one fades */
    const pluck = (m, v, at = 0) => { if (!open()) return; const fr = 440 * 2 ** ((m - 69) / 12), sr = ctx.sampleRate, N = round(sr / fr); if (!string[m]) { const n = round(sr * 1.8), b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0); let s = 0; for (let j = 0; j < N; j++) { s = lerp(s, Math.random() * 2 - 1, .5); d[j] = s } for (let j = N; j < n; j++) d[j] = (d[j - N] + d[max(0, j - N + 1)]) * .4985; string[m] = b } const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = string[m]; s.playbackRate.value = fr * (N - .5) / sr; g.gain.value = lim(v, .02, .5); s.connect(g).connect(bus); s.start(ctx.currentTime + at) };
    const chime = (m, v, at = 0) => { const fr = 440 * 2 ** ((m - 69) / 12); note(fr, at, 1.1, v); note(fr * 2.01, at, .7, v * .45); note(fr * 3.9, at, .28, v * .28) };
    return { wake, put, drop, blend, turn, muffle, ready: n => { file(n); if (ctx) heard(n) }, get wish() { return wish && wish.n }, pluck, chime, note, rustle, live, warm: (...l) => l.forEach(file), get on() { return on }, get open() { return !!open() }, get state() { return ctx ? ctx.state : 'none' }, flip: v => { on = v; if (on) wake(); settle(); return on }, hush: v => { if (hush !== v) { hush = v; settle() } } } })();
  /* which notes fit: the chord for every half beat of the sixteen bars, and the tune itself */
  const SETS = [[2, 6, 9], [7, 11, 2], [9, 1, 4], [9, 1, 4, 7], [11, 2, 6], [6, 10, 1], [4, 8, 11]], CHORDS = '00001100223300224444220000022222000011002233002244113300333000003333000033330000333355554466223300001100223300224411330033300000', HYMN = [66, 66, 67, 69, 69, 67, 66, 64, 62, 62, 64, 66, 66, 64, 64, 66, 66, 67, 69, 69, 67, 66, 64, 62, 62, 64, 66, 64, 62, 62];
  /* when each note of the last round is played, and which of the fifteen written notes it is */
  const PLAYED = [[0, 0], [.5, 1], [1, 2], [1.5, 3], [2, 4], [2.5, 5], [3, 6], [3.5, 7], [4, 8], [4.5, 9], [5, 10], [5.5, 11], [6, 12], [6.75, 13], [7, 14], [8, 0], [8.5, 1], [9, 2], [9.5, 3], [10, 4], [10.5, 5], [11, 6], [11.5, 7], [12, 8], [12.5, 9], [13, 10], [13.5, 11], [14, 12], [14.75, 13], [15, 14], [16, 13], [16.5, 14], [17, 6], [17.5, 9], [18, 13], [18.5, 0], [18.75, 2], [19, 6], [19.5, 8], [20, 14], [20.5, 0], [20.75, 5], [21, 6], [21.5, 14], [22, 8], [22.5, 10], [23, 8], [23.5, 0], [24.5, 1], [25, 2], [25.5, 3], [26, 4], [26.5, 5], [27, 6], [27.5, 7], [28.02, 8], [28.54, 9], [29.07, 10], [29.6, 11], [30.15, 12], [31.02, 13], [31.33, 14], [32.72, -1]];
  const RISE = [57, 57, 59, 61, 62, 64, 66, 67, 67]; /* the way up to the tune, as the orchestra climbs it */
  let step = 0, rang = -9;
  const fits = high => { const q = snd.live.music, t = q ? clock() - q.at : -1, climbing = phase === 'build' && t < 0; if (t < 0 && !climbing) return HYMN[step++ % HYMN.length]; const set = climbing ? SETS[3] : q.n === 'm5' && t > 26.5 ? [2, 9] : SETS[+CHORDS[floor(t / .25) % 128]], want = 53 + high * 30; let best = 62, far = 99; for (let m = 50; m < 86; m++) if (set.includes(m % 12) && abs(m - want) < far) { far = abs(m - want); best = m } return best };
  const strand = (i, v) => { if (!snd.open) return ask(); const t = clock(); if (t - rang < .085) return; rang = t; snd.pluck(now && now.k === 'tail' && now.built && i > 18 ? HYMN[min(7, floor((i - 19) / 6))] : fits((i * 37 % 97) / 97), v) };
  const fx = { lift: () => snd.rustle(0, .09, .09, 3200), on: () => { snd.rustle(0, .13, .30, 1700); snd.rustle(.1, .06, .18, 3000); snd.note(150, .01, .09, .2, 'sine', 80) }, got: () => snd.chime([74, 76, 78, 79, 81][min(4, made.size + now.clues.filter(c => c.got).length - 1)], .09), in: () => snd.note(660, 0, .1, .05, 'triangle', 990) };
  const enter = () => { snd.put('tune', 'tune', clock() + .15, { loop: 16.25, vol: made.size ? .5 : .95, fade: 1.3 }); snd.muffle('music'); snd.warm('r' + (made.size + 1), 'm' + (made.size + 1)) };
  const climb = n => { const t = clock() + .03, full = n < MANY ? { loop: 32.25 } : { lead: .02 }; snd.drop('tune', now.fast ? HASTE : 1.1); if ((now.fast || calm.matches) && snd.live.music) { snd.blend('m' + n, full); return snd.warm('r' + min(MANY, n + 1), 'm' + min(MANY, n + 1)) } snd.drop('music', 1.1); if (now.fast && !calm.matches) { RISE.forEach((m, i) => snd.pluck(m, .04 + .013 * i, i * HASTE / 9)); snd.put('music', 'm' + n, t + HASTE, { ...full, fade: .12 }); return snd.warm('r' + min(MANY, n + 1), 'm' + min(MANY, n + 1)) } if (calm.matches) return snd.put('music', 'm' + n, t, { ...full, fade: 1 }); snd.put('climb', 'r' + n, t, { lead: .02 }); snd.put('music', 'm' + n, t + CLIMB, full); snd.warm('r' + min(MANY, n + 1)) };
  /* a browser keeps a page silent until the first press. Until then the button says so, and it waves when a string would have sounded */
  const noise = root.parentElement.querySelectorAll('.sound'), label = () => { for (const q of noise) q.textContent = snd.open ? W['b.mute'] : W['b.unmute'] }, ask = () => { const b = $('.sound'); if (snd.open || !snd.on || b.classList.contains('ask')) return; snd.wake(); /* some browsers do allow it */ b.classList.add('ask'); setTimeout(() => b.classList.remove('ask'), 1600) };
  for (const b of noise) { let said = ''; b.addEventListener('pointerdown', () => { said = b.textContent }, true); b.addEventListener('click', () => { const on = snd.flip((said || b.textContent) !== W['b.mute']); said = ''; label(); if (on) fx.on() }) }
  /* the orchestra tunes up, softly, while they look at the first tangle */
  const bed = () => { if (phase === 'idle' && !away && !snd.live.music) snd.put('tune', 'tune', clock() + .1, { loop: 16.25, vol: .5, fade: 1.3 }) };
  let met1 = false; const heardYet = () => { if (met1 || away) return; met1 = true; bed(); if (phase === 'idle') strum(PX0, FY - 250) };
  /* a hand across the strings nearest to a spot */
  const strum = (x, y) => { if (!now.pts) return; const l = []; now.pts.forEach((p, i) => { if (p) l.push([min(...p.map(q => hypot(q[0] - x, q[1] - y))), i]) }); l.sort((a, b) => a[0] - b[0]); l.filter((q, j) => j % 2 === 0).slice(0, 5).forEach(([, i], j) => { now.hit[i] = { at: T + j * .07, size: .12 }; snd.pluck(fits(.1 + j * .18), .16, j * .07) }) };
  for (const e of ['pointerdown', 'pointerup', 'click', 'keydown']) for (const q of [root, below]) q?.addEventListener(e, snd.wake, true);

  /* ---------- clothes ---------- */
  const fly = (p, to, ms, then, bow = 0) => { p.move = calm.matches ? null : { a: { x: p.x, y: p.y, r: p.r, s: p.s }, b: to, t: 0, ms, then, bow }; if (!p.move) { Object.assign(p, to || wornAt(p.k)); show(p); then?.() } };
  const wear = k => { const p = P[k]; if (p.on || !ready || !['idle', 'come', 'pull', 'done'].includes(phase) || made.size >= MANY) return; p.on = 'fly'; p.el.classList.add('held'); const d = hypot(p.x - wornAt(k).x, p.y - wornAt(k).y); fly(p, null, lim(d * .55, 90, 330), () => { p.on = 'worn'; p.el.classList.remove('held'); show(p); landed(k) }, d > 160 ? 50 : 0) };
  const off = k => { const p = P[k]; if (!p) return; Object.assign(p, wornAt(k)); p.on = ''; show(p); fly(p, homeOf(k), 420, null, 60) };
  const go = k => { /* on to a place */
    old = now; if (old) old.gone = T; prev = main; main = k; now = arrive(k); t0 = calm.matches ? f - 99 : f; phase = 'come'; frozen = null; flying.length = 0; needle.held = false; needle.auto = null; $('.auto').hidden = true; root.classList.remove('built') };
  const landed = k => { fx.on(); land = f; dirty = true; if (main) off(main); go(k); enter(); words(W[k + '.h'], W['clues.' + now.n]); cv.setAttribute('aria-label', JOBS[k].see + '. People there say: ' + W[k + '.h']) };
  const pull = () => { phase = 'pull'; asked = T; pulled = 0; hang(); button('.auto', W['b.show']); root.classList.add('pulling'); if (byKey && !away) $('.auto').focus({ preventScroll: true }) };
  const catchOne = c => {
    c.got = T; fx.got(); if (!calm.matches) { /* the thread is pinned there from now on */ const n = needle, a = [cos(n.a), sin(n.a)], t = lim((c.x - n.x) * a[0] + (c.y - n.y) * a[1], 0, 62), pin = [n.x + a[0] * t, n.y + a[1] * t, .5]; n.segs.push([...n.trail, pin]); n.trail = [pin.slice()] }
    const left = now.clues.filter(q => !q.got).length, S = tangleOf(kits[+dark], now); if (!calm.matches) flying.push({ n: c.c, x: c.x, y: c.y, r: c.r, at: T }); say($('.say p'), W['left.' + left]);
    if (left) { /* a few strands make sense already */ const a = now.part, b = now.part = .46 * (now.n - left) / (now.n - 1); S.F.threads.forEach((th, i) => { if (th.rank < b && now.from[i] === Infinity) now.from[i] = T + .25 + .7 * lim((th.rank - a) / (b - a)) }); for (let i = 0; i < 4; i++) snd.pluck(fits(.1 + .2 * i), .07, 1.2 + i * .2) }
    else { phase = 'seen'; later(.74, build) }
  };
  /* they scroll on while it is still a tangle: everything comes loose at once, so that the music can play */
  const rush = () => { for (const c of now.clues) if (!c.got) { c.got = T; if (!calm.matches && seen) flying.push({ n: c.c, x: c.x, y: c.y, r: c.r, at: T }) } root.classList.remove('pulling'); fx.got(); phase = 'seen'; build() };
  /* strand after strand pulls tight while the music climbs; the last one goes on the beat, and the colour comes */
  const build = () => {
    now.fast = away; const S = tangleOf(kits[+dark], now), still = calm.matches, CLIMB = climbs(); phase = 'build'; m0 = still ? f - 999 : f; b0 = T; now.built = T; frozen = evenly([[...handOut(), .4], ...needle.segs.flat(), ...needle.trail, [needle.x, needle.y, .4]], 200); needle.auto = null; needle.loose = false; needle.lag = [needle.x, needle.y]; button('.auto', '');
    const todo = S.F.threads.map((th, i) => [th.rank, i]).filter(q => now.from[q[1]] === Infinity).sort((a, b) => a[0] - b[0]); todo.forEach(([, i], j) => now.from[i] = still ? T - 99 : T + .05 + (CLIMB - .1 - SNAP) * (j / max(1, todo.length - 1)) ** .85); made.add(main); climb(made.size);
    later(CLIMB, () => { root.classList.add('built'); words(W[now.k + '.is'], W[now.k + '.so']); cv.setAttribute('aria-label', JOBS[main].made); if (!still) now.hit = now.hit.map(() => ({ at: T, size: .04 })) });
    later(CLIMB + .5, () => root.classList.remove('pulling')); if (made.size < MANY) later(CLIMB + 1.9, () => { phase = 'done'; say($('.then'), W.done); button('.auto', W['b.show']); if (byKey && !away) $('.auto').focus({ preventScroll: true }) }); else { later(CLIMB + .5, () => { phase = 'done'; prepare() }); later(CLIMB + 4.2, () => { if (!atEnd) zoom() }, 4.2) /* time to read what it is for */ }
  };
  const again = () => { if (end) end.hidden = false; needle.held = false; snd.drop('music', 1.3); snd.drop('tune', .3); all = todo = null; owed = back = ring = false; due.length = jobs.length = 0; made.clear(); off(main); main = prev = ''; old = null; now = arrive('home'); now.at = T - 9; phase = 'idle'; land = f; who = { x: PX0, y: FY, pose: 'A', clothes: [] }; words(W['idle.h'], W['idle.p']); button('.auto', W['b.show']); $('.next').hidden = $('.go').hidden = true; $('.skip').hidden = false; root.classList.remove('built', 'whole', 'there', 'pulling'); below?.classList.remove('up'); dispatchEvent(new Event('again')); cv.setAttribute('aria-label', START); layout(); bed(); if (byKey && !away) $('.auto').focus({ preventScroll: true }) };
  const START = cv.getAttribute('aria-label');
  $('.next').addEventListener('click', () => { if (!atEnd) return again(); const fresh = !kept; scrollTo(0, 0); look(); if (fresh) again() });
  $('.auto').addEventListener('click', () => { if (phase === 'pull') return showMe(); if (phase === 'idle' || phase === 'done') { const k = NAMES.find(k => !made.has(k) && !P[k].on); if (k) wear(k) } });
  addEventListener('keydown', () => { byKey = true }, true); addEventListener('pointerdown', () => { byKey = false }, true);

  /* ---------- the needle and its thread ---------- */
  const needle = { x: 0, y: 0, a: 1.3, tx: 0, ty: 0, held: false, auto: null, trail: [], segs: [], arc: 0, was: null }; let ticks = 0;
  const handOut = () => kits[+dark].hand(who, [145, -355]), restAt = () => { const h = handOut(); return [h[0] + 30, h[1] + 84] };
  const hang = () => { const h = handOut(), r = restAt(); Object.assign(needle, { x: r[0], y: r[1], a: 1.25, held: false, auto: null, arc: 0, was: null, loose: true, segs: [] }); needle.trail = kits[+dark].bez(h, [h[0] + 24, h[1] + 6], [r[0] - 6, r[1] - 44], r, 20).map(p => [...p, .4]) };
  const evenly = (p, n) => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const A = L[L.length - 1] || 1; let j = 1; return [...Array(n)].map((_, i) => { const s = i / (n - 1) * A; while (j < p.length - 1 && L[j] < s) j++; const k = lim((s - L[j - 1]) / (L[j] - L[j - 1] || 1)), a = p[j - 1], b = p[j] || a; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2] ?? 0, b[2] ?? 0, k)] }) };
  const showMe = () => { /* the same way through that a hand would take */
    const K = kits[+dark]; if (calm.matches) { for (const c of now.clues) if (!c.got) catchOne(c); return } button('.auto', ''); let from = [needle.x, needle.y], left = now.clues.filter(c => !c.got).map(c => [c.x, c.y]), way = [from]; while (left.length) { left.sort((a, b) => hypot(a[0] - from[0], a[1] - from[1]) - hypot(b[0] - from[0], b[1] - from[1])); from = left.shift(); way.push(from) }
    const p = K.smooth(way, 24); needle.auto = { at: T, long: .5 + K.len(p) / 300, way: evenly(p.map(q => [...q, 0]), 240) } };

  /* ---------- hands ---------- */
  const at = e => { const r = root.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }, inBox = (q, b, m = 0) => q[0] > b[0] - m && q[0] < b[2] + m && q[1] > b[1] - m && q[1] < b[3] + m, capture = e => { try { root.setPointerCapture(e.pointerId) } catch { } };
  const MOUSE = { x: -999, y: -999, px: -999, py: -999 };
  const hold = (k, x, y, id) => { const p = P[k]; p.move = null; Object.assign(grab, { k, id, dx: p.x - x, dy: p.y - y, x, y, x0: x, y0: y, far: false }); p.el.classList.add('held'); fx.lift() };
  const steer = (e, x, y) => { const q = film(x, y - (e.pointerType === 'touch' ? 42 : 0)); /* a finger must not hide the needle */ needle.tx = lim(q[0], V.x + 20, V.x + V.w - 24); needle.ty = lim(q[1], V.y + 16, V.y + V.h - 16) };
  for (const k of NAMES) { P[k].el.addEventListener('pointerdown', e => { if (e.button || P[k].on || grab.k || phase === 'whole') return; e.preventDefault(); const [x, y] = at(e); hold(k, x, y, e.pointerId); capture(e) }); P[k].el.addEventListener('click', e => { if (!e.detail) wear(k) }) }
  root.addEventListener('pointerdown', e => {
    if (e.button || !ready || grab.k || e.target.closest('button,a')) return; const [x, y] = at(e), q = film(x, y);
    if (phase === 'whole') return tap(x, y);
    if ((phase === 'pull' || phase === 'seen' || phase === 'build' || phase === 'done' && !calm.matches && hypot(q[0] - needle.x, q[1] - needle.y) < 70) && inBox(q, [V.x, V.y, V.x + V.w, V.y + V.h], 20)) { steer(e, x, y); needle.held = true; needle.auto = null; needle.id = e.pointerId; capture(e); return }
    if ((phase === 'idle' || phase === 'done') && inBox([q[0] - who.x, q[1] - who.y], [-80, -480, 80, 10])) { poke = f; fx.in(); dirty = true } else if ((phase === 'idle' || phase === 'done') && inBox(q, [V.x, V.y, V.x + V.w, V.y + V.h])) strum(q[0], q[1])
  });
  root.addEventListener('pointermove', e => {
    const [x, y] = at(e); if (e.pointerType === 'mouse' || phase === 'done' || phase === 'idle' || phase === 'whole') { MOUSE.x = x; MOUSE.y = y; if (MOUSE.px === -999) { MOUSE.px = x; MOUSE.py = y } } if (grab.k && e.pointerId === grab.id) { grab.x = x; grab.y = y; if (hypot(x - grab.x0, y - grab.y0) > 7) grab.far = true; return }
    if (!['pull', 'seen', 'build', 'done'].includes(phase)) return; if (phase !== 'pull' && needle.held && e.pointerType === 'mouse' && !inBox(film(x, y), [V.x, V.y, V.x + V.w, V.y + V.h], 12)) { needle.held = false; return } if (needle.held && (e.pointerId === needle.id || needle.id === 'over')) steer(e, x, y); else if (e.pointerType === 'mouse' && !needle.held && !needle.auto && T - asked > .25) { const q = film(x, y); if (hypot(q[0] - needle.x, q[1] - needle.y - 26) < 62) { needle.held = true; needle.id = 'over'; steer(e, x, y) } }
  });
  root.addEventListener('pointerleave', () => { if (needle.id === 'over' && phase !== 'pull') needle.held = false; MOUSE.x = MOUSE.y = MOUSE.px = -999 });
  const letGo = e => {
    if (needle.held && e.pointerId === needle.id) { needle.held = false; if (e.pointerType === 'mouse') { needle.held = true; needle.id = 'over' } }
    if (e.pointerId !== grab.id) return; grab.id = -1; if (!grab.k) return; const k = grab.k, p = P[k], q = film(grab.x, grab.y), d = [q[0] - who.x, q[1] - who.y], to = wornAt(k), near = hypot(p.x - to.x, p.y - to.y) < 90 * u + 26; grab.k = ''; p.el.classList.remove('held'); if (e.type !== 'pointercancel' && (!grab.far || near || inBox(d, [-120, -510, 130, 30]))) wear(k); if (!p.on) fly(p, homeOf(k), 360) };
  for (const n of ['pointerup', 'pointercancel']) root.addEventListener(n, letGo);

  /* ---------- the paper, twelve pictures a second ---------- */
  const fresh = (K, g, c, z) => { g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; K.noshade(g); g.clearRect(0, 0, c.width, c.height); g.setTransform(z, 0, 0, z, -V.x * z, -V.y * z); g.imageSmoothingQuality = 'high' };
  const layer = (K, g, job, col, o) => {
    const w = K.WK[job.n], dy = o.dy || 0; if (dy > 610) return; g.save(); K.noshade(g);
    if (dy > 2) { const Y = x => 20 + dy + (K.hash(x, 3) - .5) * 9, edge = o => { g.beginPath(); g.moveTo(370, 620 + dy); for (let x = 370; x <= 1312; x += 9) g.lineTo(x, Y(x) + o * (.6 + K.hash(x, 5))); g.lineTo(1312, 620 + dy); g.closePath() }; edge(0); g.fillStyle = '#fdfbf4'; K.shade(g, .1, .8); g.fill(); K.noshade(g); edge(6); g.clip() }
    g.drawImage(col ? backs[job.back] : backs['grey' + +dark], 377, 20 + dy, 930, 581); g.restore(); w.items.forEach((q, i) => K.thing(g, q, col, 0, o.fj, o.up(i), { pull: o.pull, up: o.sign, calm: calm.matches })) };
  const spread = (K, g, job, r, o) => { if (r < 1) layer(K, g, job, 0, o); if (r <= 0) return; if (r >= 1) return layer(K, g, job, 1, o); const c = K.WK[job.n].o, R = r * 800, blob = () => { g.beginPath(); for (let i = 0; i < 90; i++) { const a = i / 90 * TAU, k = R * (1 + .035 * sin(a * 5 + r * 9) + .022 * sin(a * 13 + 2) + .03 * (K.hash(i, floor(r * 20)) - .5)); g[i ? 'lineTo' : 'moveTo'](c[0] + cos(a) * k, c[1] + sin(a) * k) } g.closePath() }; g.save(); blob(); K.shade(g, .2); g.fillStyle = g.strokeStyle = '#fdfbf4'; g.lineWidth = 9; g.stroke(); g.restore(); g.save(); blob(); g.clip(); layer(K, g, job, 1, o); g.restore() };
  const scene = () => {
    const K = kits[+dark], g = cv.getContext('2d'), z = u * dpr, still = calm.matches, fb = still ? 0 : f, q = main ? f - t0 : 0, job = JOBS[main], o = JOBS[prev], m = now.built ? f - m0 : -1, LAND = lands(), c = m - LAND, hold = min(14, LAND * .3); K.sh(z); fresh(K, g, cv, z);
    if (o && q < 9) { const b = old?.built; spread(K, g, o, b ? [1, .62, .3, .12, 0][q] ?? 0 : 0, { fj: fb, up: i => 1 - K.in2((q - 3 - i * .5) / 3.4), pull: +!!b, sign: +!!b, dy: 0 }) }
    else if (job) spread(K, g, job, c < 0 ? 0 : K.REV[c + 1] ?? 1, { fj: fb, up: i => K.cl((q - (o ? 7 : 5) - i) / 4), pull: m < 0 ? 0 : K.io((m - hold) / (LAND - hold)), sign: c < 0 ? 0 : K.back((c + 1) / 6), dy: o ? 0 : (1 - K.out3((q + 1) / 6)) * 600 });
    g.setTransform(1, 0, 0, 1, 0, 0); K.noshade(g); g.globalCompositeOperation = 'destination-in'; g.drawImage(backs.torn, 0, 0, cv.width, cv.height); g.globalCompositeOperation = 'destination-over'; g.drawImage(backs['sheet' + +dark], 0, 0, cv.width, cv.height); g.globalCompositeOperation = 'source-over';
    person(K, z, fb, q, m, still) };
  const extras = (s, k, q) => { if (k === 'coat' && q > 1) s.eth = { dy: [-170, -62, 6, -5][q - 2] ?? 0 }; if (k === 'hood' && q > 1) s.ph = { dy: [-210, -96, -16, 5, -3][q - 2] ?? 0 }; if (k === 'card' && q > 1) s.gl = { dy: [-190, -84, -12, 4, -2][q - 2] ?? 0 } };
  /* the person, the ball of thread and the part of the thread they hold: one picture, used by the layer above */
  const person = (K, z, fb, q, m, still) => {
    const g = meC.getContext('2d'); fresh(K, g, meC, z); const first = !prev, [jx, jy] = still ? [0, 0] : K.jit(35, fb, .8), s = { x: main ? K.key(first ? q : 99, [[0, PX0], [8, PX]]) + jx : PX0 + jx, y: FY + jy, pose: 'A', rot: 0, sy: 1, clothes: [], eth: null, ph: null, gl: null, lid: 0, bump: 0, tilt: 0 };
    const B = BALL(), ball = K.wob(K.yarn(B, 43 + 3 * made.size, -spun * .007, 640, 0, 1), fb, 3, 0, 0, 1.1), e = ball[ball.length - 1], lead = to => K.thread(g, K.bez(e, [e[0] - 26, e[1] - 20], [to[0] - 10, to[1] + 80], to), fb, 1);
    if (main) { s.pose = prev && q < 2 ? 'B' : prev && q === 2 ? 'M' : q < ARM ? 'A' : q === ARM ? 'M' : 'B'; if (first && q < 8 && !still) { s.y -= [0, 6, 14, 6, 0, 6, 12, 4][q] || 0; s.rot = [0, -.03, -.006, .03, .004, -.03, -.006, 0][q] || 0 }
      s.clothes.push({ n: main, t: q < 1 ? 1 : q < 2 ? .55 : 0 }); extras(s, main, q) }
    const sq = f - land, c = m - lands(); if (sq >= 0 && sq < 4 && !still) s.sy = [.962, .985, 1.014, 1.004][sq];
    if (!still) { if (m >= 0 && c < 0) { /* leaning back on the thread */ s.rot = -.045 * K.sm(m / 12) + .007 * sin(m * .9); s.y += 1.5 * sin(m * .9) } if (c >= 0 && c < 5) { s.sy = [.94, 1.035, 1.012, .995, 1][c]; s.rot = [.02, .012, 0, 0, 0][c] }
      for (const c of flying) { const v = (T - c.at) * 12; s.lid = max(s.lid, K.key(v, [[1.5, 0], [3.5, 1, K.lin], [9, 1], [11, 0, K.lin]])); if (v >= 8 && v < 9) s.bump = .075; else if (v >= 9 && v < 10) s.bump = max(s.bump, .03) } if (!s.lid && !s.ph) { if (grab.k) s.tilt = lim((film(grab.x, 0)[0] - s.x) / 1500, -.14, .14); else if (phase === 'pull' && needle.auto || needle.held) s.tilt = lim((needle.y - 300) / 1600, -.06, .11) + .03 } }
    const pk = f - poke; if (pk >= 0 && pk < 7 && !still) { s.lid = max(s.lid, [.5, 1, 1, 1, 1, .6, .2][pk]); s.sy = [.97, 1.02, 1, 1, 1, 1, 1][pk] } who = s;
    const L = K.hand(s, K.HL); lead(L); if (s.pose === 'A') K.thread(g, K.loose(L, 1, still ? 0 : 3 * sin(floor(f / 2) * .7)), fb, 31); K.doll(g, s, fb); K.ink(g, ball); if (s.pose !== 'A') { const R = K.hand(s, K.HR[s.pose]), taut = m < 0 ? 0 : K.sm(m / 20) * (1 - K.sm((c - 3) / 12)), c2 = K.sag(L, R, lerp(prev ? 64 : K.key(q, [[ARM, 104], [ARM + 8, 64]]), 26, taut)); K.thread(g, q === ARM ? K.upTo(c2, K.len(c2) * .55) : c2, fb, 5); K.fist(g, s, fb, [K.HL[0] + 1, K.HL[1] - 1], 14.5); K.fist(g, s, fb, [K.HR[s.pose][0] + 5, K.HR[s.pose][1] - 3], 15) } };

  /* ---------- string, thread and needle: as fast as the screen allows ---------- */
  let spun = 0, lean = 0, cost = 0, heardAt = -1;
  const cross = (a, b, c, d) => { const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0 };
  const move = dt => {
    const n = needle, K = kits[+dark], h = handOut(), was = [n.x, n.y]; let want = null, s = 1;
    if (n.auto) { const a = lim((T - n.auto.at) / n.auto.long), e = lerp(a, a * a * (3 - 2 * a), .6) * 239, i = min(238, floor(e)), p = n.auto.way[i], r = n.auto.way[i + 1]; want = [lerp(p[0], r[0], e - i), lerp(p[1], r[1], e - i)]; if (a >= 1) { n.auto = null; for (const c of now.clues) if (!c.got) catchOne(c) } } else if (n.held) { want = [n.tx, n.ty]; s = 1 - exp(-dt * 20) }
    if (!want) { if (n.loose) { const r = restAt(); n.x = r[0] + (calm.matches ? 0 : 5 * sin(T * 1.7)); n.y = r[1] + (calm.matches ? 0 : 2 * sin(T * 2.3)); n.trail = K.bez(h, [h[0] + 24, h[1] + 6], [n.x - 6, n.y - 44], [n.x, n.y], 20).map(p => [...p, .4]) } return }
    n.loose = false; n.x += (want[0] - n.x) * s; n.y += (want[1] - n.y) * s; const far = hypot(n.x - was[0], n.y - was[1]); n.arc += far; pulled += far; spun += far; const end = n.trail[n.trail.length - 1]; if (hypot(n.x - end[0], n.y - end[1]) > 4.4) n.trail.push([n.x, n.y, .3 + .45 * sin(n.arc * .017)]); if (n.segs.length) n.segs[0][0] = [...h, .4]; else n.trail[0] = [...h, .4];
    /* pulled from one end, a thread gives up its older loops */
    const t = n.trail, N = t.length; if (!calm.matches) for (const t of [...n.segs, n.trail]) { const N = t.length; if (N > 3) for (const [e, k] of [[1, 11], [1, 11], [7, 1.6], [20, 1.5]]) { const a = min(.45, k * dt); for (let i = 1; i < N - 1; i++) { const l = t[max(0, i - e)], m = t[min(N - 1, i + e)], r = a * min(1, i / e, (N - 1 - i) / e); for (let c = 0; c < 3; c++) t[i][c] += ((l[c] + m[c]) / 2 - t[i][c]) * r } } } if (N > 40 && ++ticks % 24 === 0) { const L = max(40, round(K.len(t) / 4.6)); if (L < N * .9) n.trail = evenly(t, L) } if (N > 1100) n.trail = evenly(t, 800);
    const b = t.length > 3 ? t[max(0, t.length - 5)] : was, turn = atan2(n.y - b[1], n.x - b[0]); if (hypot(n.y - b[1], n.x - b[0]) > 3) n.a += atan2(sin(turn - n.a), cos(turn - n.a)) * (1 - exp(-dt * 16));
    touches();
    for (const c of now.clues) if (!c.got && phase === 'pull' && (hypot(c.x - n.x, c.y - n.y) < 40 || hypot(c.x - n.x - cos(n.a) * 62, c.y - n.y - sin(n.a) * 62) < 30)) catchOne(c) };
  /* strands it touches answer, and what is stuck comes loose */
  const touches = () => {
    const n = needle, a = [n.x, n.y], nose = [n.x + cos(n.a) * 62, n.y + sin(n.a) * 62], from = n.was || a; n.was = a; if (now.pts) now.pts.forEach((p, i) => { if (!p || now.hit[i] && T - now.hit[i].at < .3) return; for (let j = 0; j < 30; j += 2) if (cross(from, nose, p[j], p[j + 2])) { now.hit[i] = { at: T, size: .07 }; strand(i, .11); break } }) };
  /* while it pulls tight, and after, the needle is still theirs: it hangs on a slack end from where the thread comes out */
  const roam = (dt, out, home) => { const n = needle, [tx, ty] = n.held ? [n.tx, n.ty] : home, s = 1 - exp(-dt * (n.held ? 20 : 9)), was = [n.x, n.y]; n.x += (tx - n.x) * s; n.y += (ty - n.y) * s; if (n.held) { const d = hypot(n.x - was[0], n.y - was[1]); spun += d * .4; touches() } else n.was = null; n.lag ||= [n.x, n.y]; for (const c of [0, 1]) n.lag[c] += ((c ? n.y : n.x) - n.lag[c]) * (1 - exp(-dt * 7)); const d = hypot(n.x - out[0], n.y - out[1]), q = d < 6 ? [out[0] + cos(n.a) * 6, out[1] + sin(n.a) * 6] : [n.x, n.y]; return kits[+dark].bez(out, [out[0] + (q[0] - out[0]) * .3, out[1] + (q[1] - out[1]) * .2 + d * .28], [lerp(q[0], n.lag[0], .9) - (q[0] - out[0]) * .12, lerp(q[1], n.lag[1], .9) + d * .10], q, 24).slice(1).map(p => [...p, .5]) };

  const flow = dt => {
    if (phase === 'whole') return whole(dt);
    const K = kits[+dark], g = ov.getContext('2d'), z = u * dpr, still = calm.matches, fb = still ? 0 : f, home = now.k === 'home', idle = phase === 'idle'; if (phase === 'pull' || phase === 'seen') move(dt); K.sh(z);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; K.noshade(g); g.clearRect(0, 0, ov.width, ov.height); g.setTransform(z, 0, 0, z, (box.x - V.x * u) * dpr, (box.y - V.y * u) * dpr); g.imageSmoothingQuality = 'high';
    const mouse = film(MOUSE.x, MOUSE.y), over = MOUSE.x > -900 && inBox(mouse, [V.x, V.y, V.x + V.w, V.y + V.h]); lean = lerp(lean, over && !still && made.size < MANY ? (mouse[0] - 900) / 900 : 0, 1 - exp(-dt * 2)); const drift = still ? .1 : f / 12 / 26 % 1;
    /* what went before drops out of the picture, or, the very first time, moves over to the work */
    const ages = (q, still) => (th, i) => q.from[i] === Infinity ? -9 : still ? 9 : T - q.from[i], hits = q => i => { const h = q.hit[i]; return h && T - h.at < 2.2 ? { age: T - h.at, size: h.size } : null };
    if (old) { const a = T - old.gone; if (a > .75 || still) old = null; else if (old.k !== 'home') { const k = lim((a - .1) / .5), S = tangleOf(K, old), pr = K.view(S, -.15, 0, k * k * 660), L = K.strands(S, pr, ages(old), drift); K.under(g, L, any); K.strokes(g, L, any, K.ONPLACE) } }
    /* this tangle */
    const S = tangleOf(K, now), since = T - now.at, morph = old && old.k === 'home' ? STR.ease(since / .9) : 1, dropped = idle || still || morph < 1 || (prev === '' && main) ? 1 : lim((since - .42) / .55), b = now.built ? T - b0 : -1, Y = dropped < 1 ? -(1 - K.back(dropped, 1.1)) * 580 : 0;
    /* once it is built, the threads play along */
    const tune = snd.live.music, bar = tune ? T - tune.at : -1; if (b > climbs() && !still && bar >= 0) { const t = bar % 32; for (const [s, j] of PLAYED) if (t >= s && t - dt < s && j >= 0) { heardAt = j; now.hit = now.hit.map((h, i) => (now.k === 'tail' ? i > 18 ? floor((i - 19) / 6) === j % 8 : i % 15 === j : i % 11 === j % 11) ? { at: T, size: .045 } : h) } }
    if (dropped > 0) {
      const pr = K.view(S, (home ? 0 : -.15) + lean * .12, 0, Y), busy = needle.held || phase === 'pull' && needle.auto, near = busy ? pr.back(needle.x, needle.y, .3) : idle && over ? pr.back(mouse[0], mouse[1], .3) : null, tone = home || morph < .5 ? K.ONPAPER : K.ONPLACE; let L = K.strands(S, pr, ages(now, still), drift, near, hits(now));
      if (morph < 1) { const H = K.HOME3, from = K.strands(H, K.view(H, 0), () => -9, drift), to = {}; for (const q of L) to[q.i] = q; L = from.map(q => { const t = to[q.i % L.length]; return { ...q, pts: q.pts.map((p, j) => [0, 1, 2].map(c => lerp(p[c], t.pts[j][c], morph))) } }) } else { now.pts = []; for (const q of L) now.pts[q.i] = q.pts }
      K.under(g, L, any); K.strokes(g, L, q => q.z < 0, tone);
      /* the pink thread, where it has got to */
      let R = null; if (phase === 'pull' || phase === 'seen') R = [[...handOut(), .4], ...needle.segs.flat(), ...needle.trail, [needle.x, needle.y, .5]]; else if (b >= 0) { const h = handOut(), h3 = pr.back(h[0], h[1], .3); R = [h3, ...STR.slack(h3, S.F.pink(0), 30, -.05, 0), ...Array.from({ length: 151 }, (_, i) => S.F.pink(i / 150))].map(p => pr(p)); const out = R[R.length - 1], tight = b < climbs() && frozen && !still, k = tight ? STR.ease((b * CLIMB / climbs() - 1.3) / (CLIMB - 1.34)) : 1, last = frozen && frozen[199]; R.push(...roam(dt, out, tight ? [lerp(last[0], out[0], k), lerp(last[1], out[1], k)] : out)) }
      if (R && b >= 0 && b < climbs() && frozen && !still) { const n = R.length, v = b * CLIMB / climbs(); R = R.map((p, i) => { const s = i / (n - 1), c0 = frozen[min(199, round(s * 199))], pull = K.sm((s - .72) / .28), c = [c0[0] + (needle.x - frozen[199][0]) * pull, c0[1] + (needle.y - frozen[199][1]) * pull, c0[2]], k = STR.ease((v - 1.3 * s) / (CLIMB - 1.34)); return [lerp(c[0], p[0], k), lerp(c[1], p[1], k), lerp(c[2], p[2], k)] }) }
      if (R) K.rope(g, R, fb, false, 4); K.strokes(g, L, q => q.z >= 0, tone);
      const wig = i => still ? 0 : .03 * sin(floor(f / 2) * .6 + i * 2), stuck = (n, x, y, r, s, i) => { K.card(g, SCR[n], x, y, { rot: r + wig(i), s }); K.strokes(g, K.over2(L, x, y, 36), any, tone) };
      if (home) K.STUCK.forEach(([n, x, y, r, s], i) => stuck(n, i ? min(S.cx + x, V.x + V.w - 96) : S.cx + x, S.cy + Y + y, r, s, i)); else if (morph < 1) K.STUCK.forEach(([n, x, y, r, s]) => K.card(g, SCR[n], K.HOME3.cx + x, K.HOME3.cy + y + since * since * 1500, { rot: r + since * .9, s }));
      const shy = phase === 'pull' && needle.loose && T - asked > 4 && !still ? 1 + .09 * max(0, sin((T - asked) * 5)) : 1; if (morph >= 1) now.clues.forEach((c, i) => { if (!c.got) stuck(c.c, c.x, c.y + Y, c.r, shy, i) });
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); K.noshade(g); g.drawImage(meC, round(box.x * dpr), round(box.y * dpr)); g.restore(); if (idle) K.strokes(g, L.filter(q => q.z > .35 && q.i % 3 === 0), any, tone);
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-in'; g.drawImage(backs.torn, round(box.x * dpr), round(box.y * dpr), cv.width, cv.height); g.restore();
      if (R) { K.rope(g, R, fb, true, 4); K.fist(g, who, fb, [K.HR.B[0] + 5, K.HR.B[1] - 3], 15); const e = R[R.length - 1]; if (b >= 0) { const c = R[R.length - 5], turn = atan2(e[1] - c[1], e[0] - c[0]); needle.a += atan2(sin(turn - needle.a), cos(turn - needle.a)) * (1 - exp(-dt * 7)) } K.needle(g, e[0], e[1], needle.a, .8); const fade = b < 0 ? 1 : 1 - b / .4; if (fade > 0) for (const t of needle.segs) { const p = t[t.length - 1]; g.save(); K.shade(g, .05); for (const [r, c] of [[9.5, '#fdfbf4'], [6.6, '#FC0082']]) { g.beginPath(); g.arc(p[0], p[1], r * fade, 0, TAU); g.fillStyle = c; g.fill(); K.noshade(g) } g.restore() }
        if (phase === 'pull' && needle.loose && !needle.auto) { const a = still ? .5 : T * .8 % 1; g.beginPath(); g.arc(e[0] + cos(needle.a) * 30, e[1] + sin(needle.a) * 30, 34 + 24 * a, 0, TAU); g.strokeStyle = `rgba(${dark ? '255,79,166' : '214,0,111'},${.75 * (1 - a)})`; g.lineWidth = 3.5; g.stroke() } }
      all && (all.R = R)
    } else { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(meC, round(box.x * dpr), round(box.y * dpr)); g.globalCompositeOperation = 'destination-in'; g.drawImage(backs.torn, round(box.x * dpr), round(box.y * dpr), cv.width, cv.height); g.restore() }
    /* what was stuck flies in under the lid */
    for (let i = flying.length - 1; i >= 0; i--) { const c = flying[i], v = (T - c.at) * 12; if (v >= 10.5) { flying.splice(i, 1); continue } const hit = K.soak(g, [[c.n, c.x, c.y, 0, c.r]], v, [who.x + 2, who.y - 421]); if (hit) { if (!c.in) { c.in = true; fx.in() } K.pop(g, who.x + 2, who.y - 418, 34, v < 9 ? 0 : 1, fb) } }
    /* and every strand answers a hand */
    if (over && (phase === 'done' || idle) && now.pts) { const a = film(MOUSE.px, MOUSE.py), c = mouse, v = hypot(c[0] - a[0], c[1] - a[1]); if (v > .8) now.pts.forEach((p, i) => { if (!p || now.hit[i] && T - now.hit[i].at < .14) return; for (let j = 0; j < 30; j += 5) if (cross(a, c, p[j], p[j + 5])) { now.hit[i] = { at: T, size: lim(v / 50, .25, 1) * (idle ? .12 : .09) }; strand(i, lim(v / 90, idle ? .12 : .06, idle ? .30 : .22)); break } }) } MOUSE.px = MOUSE.x; MOUSE.py = MOUSE.y };

    /* ---------- the whole picture: step back, and the five places turn out to be one ---------- */
  const SPAN = { coat: [962, 846, 62, 1080, 578], jack: [952, 620, 200, 1300, 580], hood: [985, 756, 172, 1204, 586], card: [968, 836, 62, 1100, 580] }; /* where each thing stands, and the box around it */
  const vn = (K, x, s) => { const i = floor(x), t = x - i; return lerp(K.hash(i, s), K.hash(i + 1, s), t * t * (3 - 2 * t)) * 2 - 1 }, slow = t => { t = lim(t); return t * t * t * (t * (t * 6 - 15) + 10) };
  /* torn paper: where the white begins, and where the colour does. Corners go round clockwise */
  const tear = (K, pts, s, k = 1) => { const out = [], inn = []; pts.forEach((a, j) => { const b = pts[(j + 1) % pts.length], L = hypot(b[0] - a[0], b[1] - a[1]), n = ceil(L / 3), nx = (b[1] - a[1]) / L, ny = (a[0] - b[0]) / L, q = s + j * 9; for (let i = 0; i < n; i++) { const d = i / n * L, o = (8 * vn(K, d / 74, q) + 3.6 * vn(K, d / 21, q + 1) + 1.6 * vn(K, d / 5, q + 2)) * k, w = (2.6 + 7.5 * max(0, vn(K, d / 47, q + 3) + .4) + 2.6 * abs(vn(K, d / 6, q + 4))) * k, at = (l, m) => { m = max(0, -m); const v = lim(d, m, max(m, L - m)) / L; l.push([lerp(a[0], b[0], v), lerp(a[1], b[1], v)]) }; for (const [l, m] of [[out, o], [inn, o - w]]) { at(l, m); const p = l[l.length - 1]; p[0] += nx * m; p[1] += ny * m } } }); return [out, inn] };
  const trace = (g, p) => { g.beginPath(); p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.closePath() };
  const peekOf = () => round(lim(RH * .14, 92, 132));
  const prepare = () => {
    const K = kits[+dark], peek = peekOf(), W = RW, H = RH - peek, wide = W > H * 1.1, HB = !wide ? H - 56 : W < 1150 && H > 560 ? H - 46 : H /* on a smaller screen the buttons get a strip of ground to themselves */, k = wide ? min(W / 1440, H / 740) : min(W / 390, HB / 660), at = (x, y, s) => ({ x: W * x, y: HB * y, s: s * k });
    const place = wide ? { coat: at(.105, .80, .88), jack: at(.290, .955, .74), hood: at(.717, .965, .76), card: at(.895, .80, .86) } : { coat: at(.15, .70, .50), jack: at(.245, .975, .40), hood: at(.775, .978, .385), card: at(.85, .70, .49) }, me = wide ? at(.5, .985, .80) : at(.5, .985, .62), C = [me.x, me.y - 225 * me.s];
    const A = all = { at: 0, beat: b0 + climbs(), last: main, peek, W, H, wide, k, place, me, C, gap: (wide ? 15 : 9.5) * k, papers: [], tiles: {}, hop: {}, hits: Array(5).fill(null), notes: [], R: all && all.R }; jobs.length = 0;
    /* the papers: a fan of five colours, with me in the middle */
    const [l1, l2, r1, r2] = wide ? [.36, .76, .33, .73] : [.44, .775, .41, .765], far = 60, paper = (c, pts, flip, seed, deep) => jobs.push(() => {
      const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x = max(-far, min(...xs) - 24), y = max(-far, min(...ys) - 24), w = min(W + far, max(...xs) + 24) - x, h = min(H + far, max(...ys) + 24) - y, pd = min(dpr, 1.5), c0 = sheet(w * pd, h * pd), g = c0.getContext('2d'); g.scale(pd, pd); g.translate(-x, -y); g.imageSmoothingQuality = 'high'; K.sh(dpr);
      const [out, inn] = tear(K, pts, seed), im = backs[c], fill = (x, y, w, h, flip) => { const z = max(w / 1355, h / 650), sw = w / z, sh = h / z; g.save(); if (flip) { g.translate(2 * x + w, 0); g.scale(-1, 1) } g.drawImage(im, 1375 - sw, 670 - sh, sw, sh, x, y, w, h); g.restore() };
      trace(g, out); K.shade(g, .2, .9); g.fillStyle = '#fffdf6'; g.fill(); K.noshade(g); trace(g, inn); g.clip(); if (flip === null) { fill(x, y, me.x - x + .5, h, true); fill(me.x, y, x + w - me.x, h, false) } else fill(x, y, w, h, flip); A.papers.push({ c: c0, x, y, w, h, deep }) });
    const E = far + 30, mid = [C[0], C[1]]; paper('yellow', [[-E, -E], [W + E, -E], [W + E, H + E], [-E, H + E]], null, 11, .45);
    paper('mint', [[-E, H * l1 - E * .2], mid, [C[0], H + E], [-E, H + E]], true, 23, .8); paper('lilac', [mid, [W + E, H * r1 - E * .2], [W + E, H + E], [C[0], H + E]], false, 41, .8);
    paper('blue', [[-E, H * l2], mid, [C[0] + 8, H + E], [-E, H + E]], true, 67, 1.15); paper('orange', [[mid[0] - 4, mid[1]], [W + E, H * r2], [W + E, H + E], [C[0] - 4, H + E]], false, 83, 1.15);
    /* the four things that stand, each drawn once */
    for (const n of Object.keys(SPAN)) jobs.push(() => {
      const w = K.WK[JOBS[n].n], S = w.S, pr = K.view(S, -.15), L = K.strands(S, pr, () => 9, 0), pink = Array.from({ length: 151 }, (_, i) => pr(S.F.pink(i / 150))), [bx, x0, y0, x1, y1] = SPAN[n], z = (n === main ? max(u, place[n].s) : place[n].s * 1.3) * dpr, c = sheet((x1 - x0) * z, (y1 - y0) * z), g = c.getContext('2d'); g.scale(z, z); g.translate(-x0, -y0); g.imageSmoothingQuality = 'high'; K.sh(z);
      w.items.filter(q => q.top || q.h !== undefined || q.s === 'sea').forEach(q => K.thing(g, q, 1, 0, 0, 1, { pull: 1, up: 1, calm: true })); K.noshade(g); K.under(g, L, any); K.strokes(g, L, q => q.z < 0, K.ONPLACE, 1.15); K.rope(g, pink, 0, false, 4); K.strokes(g, L, q => q.z >= 0, K.ONPLACE, 1.15); K.rope(g, pink, 0, true, 4); A.tiles[n] = { c, bx, x0, y0, x1, y1, pink } });
    /* the tune, strung from the lookout to the top of the stairs */
    const a = [place.coat.x, place.coat.y - 378 * place.coat.s], b = [place.card.x, place.card.y - 366 * place.card.s], sag = (wide ? 16 : 8) * k, hh = A.gap / 2, wire = A.wire = x => x < a[0] ? a[1] + H * .05 * (1 - (x + 30) / (a[0] + 30)) ** 1.4 : x > b[0] ? b[1] + H * .05 * ((x - b[0]) / (W + 30 - b[0])) ** 1.4 : lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0])) + sag * 4 * (x - a[0]) * (b[0] - x) / (b[0] - a[0]) ** 2;
    const many = wide ? 15 : 8, xc = a[0] + (wide ? 108 : 46) * k, n0 = xc + (wide ? 74 : 34) * k, n1 = b[0] - (wide ? 128 : 46) * k, high = [0, 0, 1, 2, 2, 1, 0, -1, -2, -2, -1, 0, 0, -1, -1]; A.hh = hh; A.staff = (x, h) => wire(x) + 2 * A.gap - h * hh;
    A.lines = [0, 1, 2, 3, 4].map(i => Array.from({ length: 61 }, (_, j) => { const x = lerp(-30, W + 30, j / 60); return [x, A.staff(x, i * 2)] })); for (let j = 0; j < many; j++) { const x = lerp(n0, n1, j / (many - 1)); A.notes.push({ x, y: A.staff(x, high[j]), h: high[j], at: -9 }) } A.bars = wide ? [3, 7, 11].map(j => (A.notes[j].x + A.notes[j + 1].x) / 2) : [(A.notes[3].x + A.notes[4].x) / 2];
    const x2 = b[0] - 8 * k, clef = STR.CLEF.map(([p, q]) => [xc + p * hh, A.staff(xc + p * hh * .5, q), 0]), tail = Array.from({ length: 12 }, (_, i) => { const v = (i + 1) / 12, x = lerp(xc + 5 * hh, x2, v); return [x, A.staff(x, lerp(-4, -5.4, lim(v * 4))) + 2.2 * k * sin(v * 22), 0] }); A.path = STR.curve([...clef, ...tail], 12); A.cut = 12 * (STR.CLEF.length - 1);
    jobs.push(() => { /* one pink thread through all of it, out of one hand and back to the other */
      const spot = (n, rev) => { const t = A.tiles[n], q = place[n], p = t.pink.map(([x, y]) => [q.x + (x - t.bx) * q.s, q.y + (y - 560) * q.s]); return rev ? p.reverse() : p }, hand = [me.x + 145 * me.s, me.y - 355 * me.s], ball = [me.x + (BALL()[0] - PX) * me.s, me.y + (BALL()[1] - FY) * me.s], link = (p, q, drop = .25, side = .1) => { const d = hypot(q[0] - p[0], q[1] - p[1]), dx = q[0] - p[0]; return K.bez(p, [p[0] + dx * side, p[1] + d * drop + 8 * k], [q[0] - dx * (.45 - side), q[1] + d * drop * .5], q, 30) }, way = [], go = (p, on) => way.push({ p, on, l: K.len(p) });
      const boat = spot('hood'), stair = spot('card'), tower = spot('coat', true), bridge = spot('jack'), end = A.path[A.path.length - 1]; go(link(hand, boat[0], .30, .05), 1); go(boat); go(link(boat[150], stair[0], .22), 1); go(stair); go(link(stair[150], end, .15), 1); go(A.path.slice(A.cut).reverse()); go(A.path.slice(0, A.cut + 1).reverse()); go(link(A.path[0], tower[0], -.12), 1); go(tower); go(link(tower[150], bridge[0], .2), 1); go(bridge); go(link(bridge[150], ball, .2), 1); A.way = way; A.long = way.reduce((s, w) => s + w.l, 0); A.ball = ball });
    A.wallOf = low => { const c = sheet(W * dpr, (H + 34) * dpr), g = c.getContext('2d'); g.scale(dpr, dpr); g.imageSmoothingQuality = 'high'; backdrop(K, g, 1, 1, 1, low ? 18 : -46); return c };
    jobs.push(() => { /* and the papers once more, for when nothing moves any longer. At the foot of the page the top is torn too */ A[atEnd ? 'foot' : 'wall'] = A.wallOf(atEnd) });
  };
  const backdrop = (K, g, e, c, alpha, high = -46) => { const A = all, [cx, cy] = A.C, [x0, y0] = css(PX, FY - 225), x = lerp(x0, cx, e), y = lerp(y0, cy, e), l = lerp(box.x + 12, -46, c), t = lerp(box.y + 10, high, c), r = lerp(box.x + box.w - 12, A.W + 46, c), b = lerp(box.y + box.h - 12, A.H, c), [out, inn] = tear(K, [[l, t], [r, t], [r, b], [l, b]], 131); g.save(); g.globalAlpha = alpha; K.sh(dpr); trace(g, out); K.shade(g, .1); g.fillStyle = '#fffdf6'; g.fill(); K.noshade(g); trace(g, inn); g.clip(); g.imageSmoothingQuality = e < 1 ? 'low' : 'high'; /* big papers on the move: the careful way is far too slow */ for (const p of A.papers) { const z = 2.5 ** ((1 - e) * p.deep); g.drawImage(p.c, x + (p.x - cx) * z, y + (p.y - cy) * z, p.w * z, p.h * z) } g.restore(); return inn };
  const zoom = () => { while (jobs.length) jobs.shift()(); phase = 'whole'; old = null; all.at = T; all.from = needle.a; root.classList.add('whole'); root.parentElement.style.setProperty('--peek', all.peek + 'px'); words('', ''); button('.auto', ''); $('.skip').hidden = true; MOUSE.px = -999;
    if (main === 'tail') { /* this one goes from the piano to the sky */ const S = tangleOf(kits[+dark], now), pr = kits[+dark].view(S, -.15), put = p => { const q = pr(p); return css(q[0], q[1]) }, th = S.F.threads, mid = (i, n) => { const q = [0, 0]; for (let j = i; j < i + n; j++) for (const p of th[j].p) { const s = put(p); q[0] += s[0]; q[1] += s[1] } return q.map(v => v / n / 31) }; all.room = { lines: [0, 1, 2, 3, 4].map(i => th[i * 3].p.map(put)), notes: [...Array(8)].map((_, j) => mid(19 + j * 6, 4)), path: S.F.path.map(put) } }
    needle.held = false; later(5.5, there); cv.setAttribute('aria-label', WHOLE) };
  const WHOLE = 'The whole picture: the paper person in the middle of five coloured papers, with the lookout, the bridge, the boat, the staircase and the sheet of music around them, and one pink thread through all of it';
  /* after the last chord the orchestra goes round once more, softer, for as long as they stay */
  const finale = () => snd.blend('m5', { lead: .02, vol: .85, over: 2.8 }), encore = () => { const q = snd.live.music; if (q && q.n === 'm5' && !q.muff && !snd.wish && T - q.at > 36.8) snd.put('music', 'm4', clock() + .2, { loop: 32.25, vol: .8, fade: .5 }); else if (q && q.n === 'm5' && T - q.at > 20) snd.ready('m4') };
  /* the same picture waits at the foot of the page: the game itself moves down there, and back up */
  let ring = false, rang5 = false; /* the last round begins when the picture comes into sight; it is got ready a little before */
  const look = () => {
    if (!ready || !root.clientWidth || held) return; const y = -root.parentElement.getBoundingClientRect().top, foot = end ? end.getBoundingClientRect().top : 1e9, low = !!end && !end.hidden && y > RH && foot < innerHeight * 2.2; if (y < RH * .2) met = true; away = y > RH * .35; if (away) snd.ready('m5');
    if (low !== atEnd) low ? down() : up(); if (atEnd) { root.style.transform = `translateY(${foot + y}px)`; if (ring && foot < innerHeight) { ring = false; rang5 = true; snd.drop('tune', 1.8); finale() } } else if (away && met && phase === 'idle' && !grab.k) wear(NAMES[0]); else if (!away && back) { back = false; if (main) snd.blend('m' + made.size, { loop: 32.25 }) } else if (!away && owed) { owed = false; there() } };
  const down = () => {
    atEnd = true; root.classList.add('end'); root.parentElement.classList.add('foot'); MOUSE.x = MOUSE.px = -999; if (phase === 'whole') { all.at = min(all.at, T - 99); if (!root.classList.contains('there')) { due.length = 0; owed = true } dispatchEvent(new Event('foot')); return face() }
    /* they have not done all five: put away how far they are, and show them the whole picture anyway */
    if (grab.k) { const p = P[grab.k]; p.el.classList.remove('held'); p.on = ''; grab.k = '' } for (const k of NAMES) { const p = P[k]; if (p.move) { p.move = null; if (p.on !== 'fly') Object.assign(p, homeOf(k)) } if (p.on === 'fly') { p.on = 'worn'; p.el.classList.remove('held'); if (main) { const o = P[main]; o.on = ''; Object.assign(o, homeOf(main)); show(o) } go(k) } show(p) }
    due.length = jobs.length = flying.length = 0; old = null; root.classList.remove('pulling'); needle.held = false; needle.auto = null;
    if (main) { if (!now.built || phase === 'build') { now.clues.forEach(c => c.got = T); now.from.fill(T - 99); made.add(main) } now.fast = false; now.built ||= T; now.at = T - 99; b0 = T - 99; m0 = f - 999; t0 = f - 999; frozen = null; phase = 'done' } else phase = 'idle';
    const all5 = made.size === MANY; kept = all5 ? null : { main, prev, now, phase }; owed = all5; main ||= 'tail'; prepare(); root.parentElement.style.setProperty('--peek', all.peek + 'px'); all.at = T - 99; ring = snd.live.music?.n !== 'm5' && !back; all.beat = ring ? T + 99 : snd.live.music?.at ?? T; rang5 = !ring;
    const done = () => { phase = 'whole'; root.classList.add('whole'); button('.auto', ''); $('.skip').hidden = true; cv.setAttribute('aria-label', WHOLE); face(); dispatchEvent(new Event('foot')) /* the map below starts its thread where this one ends */ }; if (end.getBoundingClientRect().top < innerHeight) { while (jobs.length) jobs.shift()(); done() } else todo = done };
  const up = () => {
    atEnd = false; todo = null; root.style.transform = ''; root.classList.remove('end'); root.parentElement.classList.remove('foot'); MOUSE.x = MOUSE.px = -999; if (!kept) { if (phase === 'whole') button('.next', W['b.again']); return }
    /* and here is where they were */
    ({ main, prev, now, phase } = kept); kept = all = null; jobs.length = 0; root.classList.remove('whole', 'there'); root.classList.toggle('built', !!main); dirty = true; land = f - 99; $('.next').hidden = $('.go').hidden = true; $('.skip').hidden = false; button('.auto', W['b.show']);
    if (main) { words(W[main + '.is'], W[main + '.so'], W.done); cv.setAttribute('aria-label', JOBS[main].made) } else { words(W['idle.h'], W['idle.p']); cv.setAttribute('aria-label', START) } back = rang5; ring = false /* the music goes on until they are at the game again */ };
  const face = () => { words(W['whole.h'], W['whole.p']); button('.next', W[kept ? 'b.first' : 'b.again']); root.classList.add('there') };
  const there = () => { if (away) { owed = true; return }
    // The footer reveal is for readers who skipped the five worlds.
    if (end) end.hidden = true;
    face(); const go = $('.go'); go.hidden = false; go.textContent = W['b.projects']; below?.classList.add('up'); below?.style.setProperty('--x0', all.ball[0] - 6 * all.me.s + 'px'); dispatchEvent(new Event('thread')); if (byKey) go.focus({ preventScroll: true }) };
  const wave = h => { const a = h ? T - h.at : 9; return a < 2 ? exp(-a * 3) * sin(a * TAU * 4.2) * h.size : 0 };
  const line2 = (g, p, w, c) => { g.beginPath(); p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.lineWidth = w; g.strokeStyle = c; g.stroke() };
  const whole = dt => {
    const A = all, W2 = A.W, K = kits[+dark], g = ov.getContext('2d'), still = calm.matches, t = still ? 99 : T - A.at, e = slow(t / 3), c = slow((t - .1) / 2.5), k = A.k, fb = still ? 0 : f, near = 2.5 ** (1 - e), [cx, cy] = A.C, [x0, y0] = css(PX, FY - 225), mx = lerp(x0, cx, e), my = lerp(y0, cy, e), moved = (x, y, d) => { const z = near ** d; return [mx + (x - cx) * z, my + (y - cy) * z, z] }, show = K.sm((t - .15) / .9); let edge = null;
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; K.noshade(g); g.clearRect(0, 0, ov.width, ov.height); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.imageSmoothingQuality = 'high'; g.lineCap = g.lineJoin = 'round';
    if (t > 3.02) { const w = A[atEnd ? 'foot' : 'wall'] ||= A.wallOf(atEnd); g.drawImage(w, 0, 0, w.width / dpr, w.height / dpr) } else edge = backdrop(K, g, e, c, K.sm(t / .55));
    /* everything plays along */
    const q = snd.live.music, bar = q && q.loop ? max(0, T - q.at) % 32 : T - (q ? q.at : A.beat), beat = floor(bar / .5); if (!still && bar < 36) { for (const [s, j] of PLAYED) if (bar >= s && bar - dt < s) { if (j < 0) { for (const n of A.notes) n.at = T; for (const n in SPAN) A.hop[n] = T; A.hits = A.hits.map(() => ({ at: T, size: 9 * k })) } else { const n = A.notes[j % A.notes.length]; n.at = T; A.hits[min(4, max(0, ceil(n.h / 2)))] = { at: T, size: 3.2 * k } } } if (t > 3.4 && bar < 31 && beat !== A.step) { A.step = beat; A.hop[['jack', 'card', 'hood', 'coat'][((beat % 4) + 4) % 4]] = T } }
    /* a hand on the strings */
    const over = MOUSE.x > -900 && MOUSE.y < A.H, was = [MOUSE.px, MOUSE.py]; if (over && t > 3.1 && was[0] > -900 && (was[0] !== MOUSE.x || was[1] !== MOUSE.y)) { A.lines.forEach((l, i) => { const y0 = A.staff(was[0], i * 2), y1 = A.staff(MOUSE.x, i * 2); if ((was[1] - y0) * (MOUSE.y - y1) < 0) { A.hits[i] = { at: T, size: lim(abs(MOUSE.y - was[1]) * .35, 2, 11) * k }; snd.pluck(fits(.2 + .18 * i), .14) } }); let on = ''; for (const n in SPAN) if (inThing(n, MOUSE.x, MOUSE.y)) on = n; if (on && on !== A.on) touch(on); A.on = on } MOUSE.px = MOUSE.x; MOUSE.py = MOUSE.y;
    g.save(); if (edge) { trace(g, edge); g.clip() }
    /* the tune in the sky. If it is the last thing built, it travels there from the room */
    const ro = A.room, sky = p => moved(p[0], p[1], .7), INKY = '#16171b', mix2 = (a, b, v) => [lerp(a[0], b[0], v), lerp(a[1], b[1], v)], inRoom = (v, h) => { const i = min(3, max(0, floor(h / 2))), a = v * 30, j = min(29, floor(a)), on = l => mix2(l[j], l[j + 1], a - j); return mix2(on(ro.lines[i]), on(ro.lines[i + 1]), h / 2 - i) }, pos = (x, h) => { const q = [x, A.staff(x, h)]; return ro ? mix2(inRoom((x + 30) / (W2 + 60), h), q, e) : sky(q) }, size = ro ? lerp(60 * .1025 * 2 * u / A.gap, 1, e) : near ** .7, late = ro ? K.sm((e - .55) / .35) : 1; g.globalAlpha = ro ? 1 : show;
    A.lines.forEach((l, i) => { const w = wave(A.hits[i]), p = l.map((q, j) => { const s = e > .9999 ? q : pos(q[0], i * 2); return [s[0], s[1] + w * sin(PI * j / 60) * (i % 2 ? 1 : -1)] }); line2(g, p.map(q => [q[0] + 1.2, q[1] + 2.2]), 2.1 * k, 'rgba(40,28,10,.16)'); line2(g, p, (A.wide ? 2.2 : 1.6) * k, INKY) });
    g.globalAlpha = show * late; for (const x of A.bars) line2(g, [pos(x, 0), pos(x, 8)], (A.wide ? 2 : 1.4) * k, INKY);
    A.notes.forEach((n, j) => { const a = T - n.at, up = a < .34 ? sin(PI * a / .34) * 11 * k : 0, r = ro && ro.notes[j], q = r ? mix2(r, [n.x, n.y], e) : pos(n.x, n.h), z = A.hh * size * (r || !ro ? 1 : K.back((e - .7) / .3)); if (z <= 0) return; g.globalAlpha = r ? 1 : show; note(g, q[0], q[1] - up, z, n.h === -2, A.wide && j === 14, A.wide && j === 12, A.wide && j === 13) });
    const pink = (P, lw, sd) => K.thread(g, P, fb, sd, lw), fine = .78 * A.me.s; g.globalAlpha = ro ? 1 : show; pink(A.path.map((q, i) => e > .9999 ? q : ro ? mix2(ro.path[i], q, e) : sky(q)), lerp(ro ? .84 * u : fine * near ** .7, fine, e), 21);
    /* what was built */
    for (const n of ['coat', 'card', 'jack', 'hood']) { const q = A.place[n], i = A.tiles[n], d = n === 'coat' || n === 'card' ? 1 : 1.3, mine = n === A.last, a = T - (A.hop[n] ?? -9), h = a < .36 ? sin(PI * a / .36) : 0; let [x, y, z] = moved(q.x, q.y, d), s = q.s * z; if (mine) { const r = css(i.bx, FY); x = lerp(r[0], q.x, e); y = lerp(r[1], q.y, e); s = u * (q.s / u) ** e } g.globalAlpha = mine ? 1 : show; g.save(); g.translate(x, y - 7 * k * h); g.scale(s * (1 - .02 * h), s * (1 + .035 * h)); g.drawImage(i.c, i.x0 - i.bx, i.y0 - 560, i.x1 - i.x0, i.y1 - i.y0); g.restore() }
    g.restore(); g.globalAlpha = 1;
    /* the thread lets go of the last thing, and then goes through all of them */
    const ps = u * (A.me.s / u) ** e, [px0, py0] = css(PX, FY), px = lerp(px0, A.me.x, e), py = lerp(py0, A.me.y, e); if (t < .8 && A.R) { const r = A.R.slice(0, 32).map(p => css(p[0], p[1])), h0 = r[0], h1 = [px + 145 * ps, py - 355 * ps], P = r.map((p, i) => [p[0] + (h1[0] - h0[0]) * (1 - i / 31), p[1] + (h1[1] - h0[1]) * (1 - i / 31)]); pink(K.upTo(P, K.len(P) * (1 - K.sm(t / .7))), .84 * ps, 4); const e0 = A.R[A.R.length - 1], [ex, ey] = css(e0[0], e0[1]); if (t < .35) K.needle(g, ex, ey, needle.a, .8 * u * (1 - t / .35)) }
    const run = A.long * K.io((t - 2.9) / 2.7); let gone = 0, tip = null; if (run > 0) for (const w of A.way) { const l = run - gone; if (l <= 0) break; if (w.on) pink(l < w.l ? K.upTo(w.p, l) : w.p, fine, 31 + gone % 7); if (l <= w.l) { const q = K.upTo(w.p, l), a = q[q.length - 1], b = q[max(0, q.length - 4)]; tip = [a[0], a[1], atan2(a[1] - b[1], a[0] - b[0])] } gone += w.l }
    /* me, in the middle */
    g.save(); g.translate(px, py); g.scale(ps, ps); K.sh(ps * dpr); const [jx, jy] = still ? [0, 0] : K.jit(35, fb, .8), s = { x: jx, y: jy, pose: 'B', rot: 0, sy: 1, clothes: [{ n: main, t: 0 }], lid: 0, bump: 0, tilt: 0 }; extras(s, main, 99); const pk = f - poke; if (pk >= 0 && pk < 7 && !still) { s.lid = [.5, 1, 1, 1, 1, .6, .2][pk]; s.sy = [.97, 1.02, 1, 1, 1, 1, 1][pk] } const beatB = !still && bar < 31 && bar > 0 ? 1 - lim((bar % 1) / .22) : 0; s.sy *= 1 - .012 * beatB; if (over && !still && !s.ph) s.tilt = lim((MOUSE.x - px) / RW * .22, -.1, .1);
    const B = [BALL()[0] - PX, BALL()[1] - FY], ball = K.wob(K.yarn(B, 43 + 3 * MANY, -spun * .007 - (t < 6 ? max(0, t - 2.9) * 2.2 : 6.8), 640, 0, 1), fb, 3, 0, 0, 1.1), b0 = ball[ball.length - 1], Lh = K.hand(s, K.HL), Rh = K.hand(s, K.HR.B); if (A.wide || t > 1) { const down = [B[0] - 8, B[1] + 30], drop = K.sm((t - 5.3) / .7); if (drop > 0) K.ink(g, K.bez(down, [down[0] - 40, down[1] + 26 * drop], [down[0] + 4, down[1] + 10 * drop], [down[0] + 2, lerp(down[1], (A.H - 1 - py) / ps, drop)])) /* no wobble here: the projects' thread goes on from exactly this end */ }
    K.thread(g, K.bez(b0, [b0[0] - 26, b0[1] - 20], [Lh[0] - 10, Lh[1] + 80], Lh), fb, 1); K.doll(g, s, fb); K.ink(g, ball); K.thread(g, K.sag(Lh, Rh, 64), fb, 5); K.fist(g, s, fb, [K.HL[0] + 1, K.HL[1] - 1], 14.5); K.fist(g, s, fb, [K.HR.B[0] + 5, K.HR.B[1] - 3], 15); g.restore();
    K.sh(dpr); if (tip) K.needle(g, tip[0], tip[1], tip[2], .8 * A.me.s); else if (run >= A.long) K.needle(g, A.ball[0] - 4 * k, A.ball[1] + 6 * k, -1.05, .8 * A.me.s) };
  const note = (g, x, y, z, ledger, hollow, dotted, flag) => { /* drawn with the same string as everything else */ g.save(); g.translate(x, y); g.scale(z, z); g.fillStyle = g.strokeStyle = '#16171b'; g.lineCap = 'round'; if (ledger) { g.lineWidth = .30; g.beginPath(); g.moveTo(-2, 0); g.lineTo(2, 0); g.stroke() } g.save(); g.rotate(-.34); g.beginPath(); g.ellipse(0, 0, 1.28, .88, 0, 0, TAU); if (hollow) { g.lineWidth = .46; g.stroke() } else { g.fill(); g.lineWidth = .16; for (const r of [1.34, 1.46]) { g.beginPath(); g.ellipse(.05, -.03, r, r * .66, .1, .4, 5.6); g.stroke() } } g.restore(); g.lineWidth = .34; g.beginPath(); g.moveTo(1.18, -.3); g.lineTo(1.22, -6.6); g.stroke(); if (flag) { g.lineWidth = .42; g.beginPath(); g.moveTo(1.22, -6.5); g.quadraticCurveTo(1.6, -5.2, 2.7, -4.5); g.quadraticCurveTo(3.1, -3.8, 2.6, -2.9); g.stroke() } if (dotted) { g.beginPath(); g.arc(2.5, -.5, .34, 0, TAU); g.fill() } g.restore() };
  const inThing = (n, x, y) => { const q = all.place[n], i = all.tiles[n]; return x > q.x + (i.x0 + 30 - i.bx) * q.s && x < q.x + (i.x1 - 30 - i.bx) * q.s && y > q.y + (i.y0 + 20 - 560) * q.s && y < q.y + 6 }, touch = n => { all.hop[n] = T; const h = NAMES.indexOf(n) / 5; for (let i = 0; i < 4; i++) snd.pluck(fits(lim(.1 + h * .5 + i * .14)), .12, i * .07) };
  const tap = (x, y) => { const q = all.me; if (abs(x - q.x) < 75 * q.s && y > q.y - 480 * q.s && y < q.y) { poke = f; fx.in(); return } for (const n in SPAN) if (inThing(n, x, y)) return touch(n) };


  /* ---------- every picture ---------- */
  const tick = (dt, real) => {
    T += real; if (jobs.length) jobs.shift()(); else if (todo) { const fn = todo; todo = null; fn() } if (away && phase === 'pull' && !kept) rush(); snd.turn(); encore(); for (let i = 0; i < due.length; i++) { const d = due[i]; if (d.at <= T) { due.splice(i--, 1); if (d.was === now) d.fn() } } const n = floor(T * 12), fresh = n !== f; if (fresh) f = n;
    for (const k of NAMES) { const p = P[k]; let moved = false;
      if (p.move) { const v = p.move; v.t = min(1, v.t + real * 1000 / v.ms); const e = v.t * v.t * (3 - 2 * v.t), b = v.b || wornAt(k); for (const c of ['x', 'y', 'r', 's']) p[c] = lerp(v.a[c], b[c], e); p.y -= v.bow * sin(PI * e); moved = true; if (v.t >= 1) { p.move = null; v.then?.() } }
      else if (grab.k === k) { const a = 1 - exp(-dt * 30), x = p.x; p.x = lerp(p.x, grab.x + grab.dx, a); p.y = lerp(p.y, grab.y + grab.dy, a); p.s = lerp(p.s, 1.04, 1 - exp(-dt * 14)); p.r = lerp(p.r, lim((p.x - x) / dt * .00035, -.3, .3), 1 - exp(-dt * 10)); moved = true }
      const turn = floor(T / 2.2) % MANY, call = seen && !calm.matches && (phase === 'idle' || phase === 'done' && made.size < MANY) && !p.on && !made.has(k) && !grab.k && NAMES.indexOf(k) === turn && T % 2.2 > 1.3; if (call || p.wig) { p.wig = call ? sin((T % 2.2 - 1.3) * 24) * .05 * sin((T % 2.2 - 1.3) / .9 * PI) : 0; moved = true } if (moved) show(p) }
    if (fresh && phase === 'come' && f - t0 >= ARM + 2) pull(); if (!seen) { dirty = true; return } /* out of sight nothing is drawn, but time and music go on */
    const c0 = performance.now(); if (phase !== 'whole' && (fresh && !calm.matches || dirty || fresh && phase !== 'idle')) { scene(); dirty = false } flow(dt); cost = lerp(cost || 8, performance.now() - c0, .05) };
  const awake = () => root.clientWidth > 0 && !held;
  const frame = ms => { if (!awake()) { running = false; snd.hush(true); return } const gone = (ms - last) / 1000; last = ms; tick(lim(gone, .001, .05), lim(gone, .001, .25)); requestAnimationFrame(frame) };
  let loading = null;
  const wake = async () => {
    if (!awake() || running) return; running = true; layout();
    if (!ready) { loading ??= (async () => { words(W['idle.h'], W['idle.p']); button('.auto', W['b.show']); label(); dark = wantsDark(); paper(dark); const [a, torn, ...rooms] = await Promise.all(['pieces', 'torn', ...NAMES.map(k => 'room-' + JOBS[k].back)].map(load)); cut(a); backs.torn = torn; NAMES.forEach((k, i) => backs[JOBS[k].back] = rooms[i]); await fetchTheme(+dark); now = arrive('home'); now.at = -9; ready = true; layout(); root.classList.add('ready'); snd.warm('tune') })(); await loading }
    snd.hush(document.hidden); look(); requestAnimationFrame(ms => { last = ms - 16; frame(ms) }) };
  new IntersectionObserver(l => { seen = l[l.length - 1].isIntersecting; wake() }).observe(root); new ResizeObserver(wake).observe(root); addEventListener('scroll', look, { passive: true }); if (below) new ResizeObserver(look).observe(below); document.addEventListener('visibilitychange', () => snd.hush(document.hidden || !running));
  window.game = { get phase() { return phase }, get ready() { return ready }, get cost() { return cost }, get main() { return main }, get now() { return now }, get size() { return { box, u, rail } }, get all() { return all }, get atEnd() { return atEnd }, get kept() { return kept }, get away() { return away }, get T() { return T }, get dark() { return dark }, GM, made, P, needle, css, film, fits, who: () => who, grab, snd, wear, showMe, NAMES, /* and for filming it, one picture at a time */ hold: v => { held = v; if (!v) wake() }, still: v => { quick = v }, step: (s, n = 1) => { for (let i = 0; i < n; i++) tick(s / n, s / n) } };
}
