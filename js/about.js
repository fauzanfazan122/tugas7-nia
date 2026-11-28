
(() => {

  $('#bio').textContent = ME.bio;
  $('#win').innerHTML = '<b>Status karakter</b>' +
    ME.facts.map(([k, v]) => `<div><span>${k}</span><span>${v}</span></div>`).join('');

  const TABS = {
    edu: ['Pendidikan', ME.edu],
    exp: ['Pengalaman', ME.exp],
    skl: ['Keterampilan', ME.skills],
  };

  const tabs = $('#tabs');
  const pane = $('#pane');

  tabs.innerHTML = Object.entries(TABS)
    .map(([key, [label]]) => `<button role="tab" data-k="${key}">${label}</button>`)
    .join('');

  const timeline = (items) => '<div class="tl">' +
    items.map((e) => `<article><small>${e.y}</small><h3>${e.t}</h3><p>${e.d}</p></article>`).join('') +
    '</div>';

  const skillBars = (items) => '<div class="sk">' +
    items.map(([name, pct]) =>
      `<div><label><span>${name}</span><span>${pct}%</span></label><div class="t"><i data-w="${pct}"></i></div></div>`
    ).join('') + '</div>';

  function show(key) {
    $$('#tabs button').forEach((b) => b.setAttribute('aria-selected', b.dataset.k === key));
    const data = TABS[key][1];
    pane.innerHTML = key === 'skl' ? skillBars(data) : timeline(data);

    setTimeout(() => $$('#pane i').forEach((i) => (i.style.width = i.dataset.w + '%')), 40);
  }

  tabs.onclick = (e) => {
    const b = e.target.closest('button');
    if (b) show(b.dataset.k);
  };

  show('edu');

})();
