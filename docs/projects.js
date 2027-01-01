/* The pink thread leaves the picture and carries the projects, like washing on a line. */
{
  const box = document.getElementById('projects'), svg = box.querySelector('.line'), lines = svg.querySelectorAll('path'), calm = matchMedia('(prefers-reduced-motion: reduce)'); let seen = false, long = 0;
  const draw = () => {
    const W = box.clientWidth; if (!W) return; const o = box.getBoundingClientRect(), left = -o.left - 30, right = document.documentElement.clientWidth - o.left + 30, pics = [...box.querySelectorAll('.pic')], rows = [];
    for (const p of pics) { let x = 0, y = 0, e = p; while (e && e !== box) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent } const r = rows[rows.length - 1]; if (r && Math.abs(r.y - y) < 8) r.l.push([x, p.offsetWidth]); else rows.push({ y, l: [[x, p.offsetWidth]] }) }
    const from = parseFloat(getComputedStyle(box).getPropertyValue('--x0')), x0 = (isNaN(from) ? document.documentElement.clientWidth / 2 - 104 : from) - o.left, y1 = W <= 620 ? box.querySelector('.context').offsetTop - 20 : rows[0].y, tx = Math.round(x0 + 30) + 'px'; if (box.style.getPropertyValue('--tx') !== tx) box.style.setProperty('--tx', tx); /* straight down for a little first, right over the end of the thread in the picture; then off to the left edge, never folding back on a narrow screen */
    const xa = x0 - 70, go = xa - left; let d = `M${x0} ${box.classList.contains('up') ? -4 : 12}L${x0} 20C${x0} ${y1 * .40} ${x0 - 16} ${y1 * .57} ${xa} ${y1 * .62}C${xa - Math.min(110, go * .36)} ${y1 * .62 + Math.min(110, go * .36) * .09} ${left + Math.min(120, go * .36)} ${y1 * (go > 200 ? .50 : .63)} ${left} ${y1 * .66}`, at = [left, y1 * .66];
    rows.forEach((r, i) => { const back = i % 2, l = back ? [...r.l].reverse() : r.l, y = r.y + 1, far = back ? left : right; if (i) d += `C${at[0] + (back ? 40 : -40)} ${at[1] + 20} ${at[0] + (back ? 40 : -40)} ${y - 40} ${at[0]} ${y - 16}`; else d += `L${left} ${y - 14}`; let px = back ? right : left, py = y - 14;
      for (const [x, w] of l) { const a = back ? x + w * .74 : x + w * .26, b = back ? x + w * .26 : x + w * .74; d += `Q${(px + a) / 2} ${Math.max(py, y) + Math.min(13, Math.abs(a - px) * .09)} ${a} ${y}Q${(a + b) / 2} ${y + 3} ${b} ${y}`; px = b; py = y }
      d += `Q${(px + far) / 2} ${y + 14} ${far} ${y - 8}`; at = [far, y - 8] });
    for (const p of lines) p.setAttribute('d', d); long = lines[0].getTotalLength(); for (const p of lines) { p.style.strokeDasharray = long; if (!seen) p.style.strokeDashoffset = long } };
  const run = () => { if (seen) return; seen = true; box.classList.add('run'); for (const p of lines) { if (!calm.matches) { p.getBoundingClientRect(); p.style.transition = 'stroke-dashoffset 2.6s cubic-bezier(.4,.1,.3,1)' } p.style.strokeDashoffset = 0 } };
  new ResizeObserver(draw).observe(box); addEventListener('again', draw); addEventListener('thread', () => { draw(); setTimeout(run, calm.matches ? 0 : 650) }); document.fonts?.ready.then(draw);
  new IntersectionObserver(l => { if (l.some(e => e.isIntersecting && e.intersectionRatio > .25)) run() }, { threshold: [0, .25, .3] }).observe(box);
  /* below the picture, the links at the top get a strip of paper behind them */
  const top = document.querySelector('.open .top'), past = () => top.classList.toggle('past', box.getBoundingClientRect().top < 56); addEventListener('scroll', past, { passive: true }); addEventListener('resize', past);
  /* how each one works: a sheet that hangs on the same thread. Escape, Close, or a click beside it puts it away */
  for (const b of box.querySelectorAll('.more')) {
    const d = document.getElementById('how-' + b.dataset.how), paper = d.querySelector('.sheet'), still = on => document.documentElement.classList.toggle('sheet-open', on) /* the page behind stays where it is */, shut = () => { d.close ? d.close() : d.removeAttribute('open'); still(false) };
    const string = () => { if (!d.open) return; const r = d.getBoundingClientRect(), a = r.width * .21 + 15, c = r.width * .79 - 15, l = -r.left - 20, e = document.documentElement.clientWidth - r.left + 20; for (const p of d.querySelectorAll('.line path')) p.setAttribute('d', `M${l} -24Q${(l + a) / 2} ${8 + Math.min(12, (a - l) * .04)} ${a} 2Q${(a + c) / 2} 6 ${c} 2Q${(c + e) / 2} ${8 + Math.min(12, (e - c) * .04)} ${e} -28`) };
    b.addEventListener('click', () => { d.showModal ? d.showModal() : d.setAttribute('open', ''); still(true); paper.scrollTop = 0; string() }); d.addEventListener('close', () => { still(false); b.focus({ preventScroll: true }) }); addEventListener('resize', string);
    d.querySelector('.x').addEventListener('click', shut); d.addEventListener('click', e => { if (e.target === d) shut() }) }
  /* the links to this part glide down the page */
  for (const a of document.querySelectorAll('a[href="#projects"]')) a.addEventListener('click', e => { e.preventDefault(); box.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' }); box.focus({ preventScroll: true }) });
}
