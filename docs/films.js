/* The three small films that hang on the thread. One plays at a time: the one nearest the middle of the screen. */
{
  const box = document.getElementById('projects'), calm = matchMedia('(prefers-reduced-motion: reduce)'), sound = document.querySelector('.open .sound');
  const all = [...box.querySelectorAll('.work')].map(li => { const pic = li.querySelector('.pic'); return { li, pic, name: li.id, cv: pic.querySelector('canvas'), stop: li.querySelector('.stop'), steps: [...li.querySelectorAll('ol button')], t: 0, last: -1, held: calm.matches } });
  let ready, on = null, asked = null, then = 0, going = 0;
  const get = () => ready ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'shows.js'; s.onload = ok; s.onerror = no; document.head.append(s) }).then(() => SHOWS.load('art/')).then(() => { for (const f of all) { f.stop.hidden = false; if (!f.held) paint(f) } wake() }, () => { ready = null });
  /* one picture on the sheet, as sharp as this screen needs, and the step it belongs to */
  const paint = f => { const k = Math.min(1240, Math.round(f.pic.clientWidth * Math.min(devicePixelRatio || 1, 2))) / 600; if (!k) return; const w = Math.round(600 * k), h = Math.round(450 * k), n = Math.floor(f.t * SHOWS.FPS + 1e-6); if (f.cv.width !== w) { f.cv.width = w; f.cv.height = h; f.last = -1 } if (n === f.last) return; f.last = n; SHOWS.draw(f.cv.getContext('2d'), f.name, n / SHOWS.FPS, k); f.pic.classList.add('on'); let s = 0; f.steps.forEach((b, i) => { if (f.t + 1e-6 >= +b.dataset.at) s = i }); f.steps.forEach((b, i) => { b.parentNode.classList.toggle('now', i === s); i === s ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current') }) };
  const label = f => { f.li.classList.toggle('held', f.held); f.stop.setAttribute('aria-label', WORD[f.held ? 1 : 0] + ' ' + f.li.querySelector('h3').textContent) };
  const WORD = ["Pause", "Play"];
  const middle = () => { let best = null, far = 1e9; for (const f of all) { const r = f.pic.getBoundingClientRect(); if (!r.height) continue; const seen = (Math.min(innerHeight, r.bottom) - Math.max(0, r.top)) / r.height, d = Math.abs(r.top + r.height / 2 - innerHeight / 2); if (seen > .45 && d < far) { far = d; best = f } } return best };
  const step = now => { const dt = Math.min(.25, (now - then) / 1000); then = now; if (!on || on.held) { going = 0; return } on.t = (on.t + dt) % SHOWS.len(on.name); paint(on); going = requestAnimationFrame(step) };
  const wake = () => { if (typeof SHOWS === 'undefined' || !all[0].stop || all[0].stop.hidden) return; on = asked || middle(); if (on && !on.held && !going) { then = performance.now(); going = requestAnimationFrame(step) } };
  let soon = 0; const look = () => { if (!soon) soon = requestAnimationFrame(() => { soon = 0; asked = null; wake() }) };
  addEventListener('scroll', look, { passive: true }); addEventListener('resize', () => { for (const f of all) if (f.last >= 0) { f.last = -1; paint(f) } look() }); addEventListener('hashchange', look);
  const play = (f, at) => get().then(() => { if (at !== undefined) f.t = at; f.held = false; label(f); paint(f); asked = f; on = f; wake() }), hold = f => { f.held = true; label(f) };
  for (const f of all) { label(f); for (const e of [f.pic, f.stop]) e.addEventListener('click', () => f.held ? play(f) : on === f ? hold(f) : play(f)); f.steps.forEach(b => b.addEventListener('click', () => play(f, +b.dataset.at))) }
  calm.addEventListener('change', () => { for (const f of all) { f.held = calm.matches; label(f) } wake() });
  /* fetched only once somebody moves towards them, so that the game loads first */
  for (const e of ['scroll', 'thread']) addEventListener(e, () => get(), { once: true, passive: true });
  new IntersectionObserver((l, o) => { if (l.some(e => e.isIntersecting)) { o.disconnect(); get() } }).observe(box.querySelector('.pic'));
}
