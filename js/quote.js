
(() => {
  $('#motto').textContent = '“' + ME.motto + '”';

  const lightbox = $('#lb');
  $('#qimg').onclick = (e) => {
    lightbox.firstElementChild.src = e.target.src;
    lightbox.hidden = false;
  };
  lightbox.onclick = () => (lightbox.hidden = true);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.hidden = true; });
})();
