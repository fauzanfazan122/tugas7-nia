(() => {
  const track = $('#tr');

  const cardHTML = (c) => `
    <div class="card${c.me ? ' me' : ''}" tabindex="0" role="button" aria-label="${c.n}, balik kartu">
      <div class="fl">
        <div class="fr">
          <img src="${c.img}" alt="${c.n}" draggable="false">
          ${c.me ? `<div class="cp"><small>Karakter baru</small>${c.n}</div>` : ''}
        </div>
        <div class="bk">
          <small>${c.r}</small>
          <h3>${c.n}</h3>
          <p>${c.t}</p>
          <em>klik untuk kembali</em>
        </div>
      </div>
    </div>`;

  track.innerHTML = CH.map(cardHTML).join('');
  const cards = $$('.card');
  $('#dots').innerHTML = CH.map((_, i) => `<button aria-label="Kartu ${i + 1}"></button>`).join('');
  const dots = $$('#dots button');

  function nearest() {
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0, bestDist = Infinity;
    cards.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    return best;
  }

  function goTo(i, behavior = 'smooth') {
    i = Math.max(0, Math.min(cards.length - 1, i));
    const c = cards[i];
    track.scrollTo({ left: c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2, behavior });
  }

  function markActive() {
    const a = nearest();
    current = a;
    cards.forEach((c, i) => c.classList.toggle('act', i === a));
    dots.forEach((d, i) => d.classList.toggle('a', i === a));
  }

  const START = 1;
  let current = START;
  track.addEventListener('scroll', markActive, { passive: true });
  goTo(START, 'auto');
  markActive();
  requestAnimationFrame(() => goTo(START, 'auto'));
  addEventListener('resize', () => goTo(current, 'auto'));
  dots.forEach((d, i) => (d.onclick = () => goTo(i)));
  $('#pv').onclick = () => goTo(nearest() - 1);
  $('#nx').onclick = () => goTo(nearest() + 1);

  let dragging = false, startX = 0, startLeft = 0, moved = 0;

  track.addEventListener('pointerdown', (e) => {
    moved = 0;
    if (e.pointerType !== 'mouse') return;
    dragging = true;
    startX = e.clientX;
    startLeft = track.scrollLeft;
    track.classList.add('drag');
  });
  addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    moved = Math.max(moved, Math.abs(dx));
    track.scrollLeft = startLeft - dx;
  });
  addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove('drag');
    goTo(nearest());
  });

  track.addEventListener('click', (e) => {
    if (moved > 6) return;
    const c = e.target.closest('.card');
    if (c) c.classList.toggle('on');
  });

  track.addEventListener('keydown', (e) => {
    const c = e.target.closest('.card');
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (c) c.classList.toggle('on'); }
    if (e.key === 'ArrowRight') goTo(nearest() + 1);
    if (e.key === 'ArrowLeft') goTo(nearest() - 1);
  });
})();
