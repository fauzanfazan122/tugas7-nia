(() => {
  const frame = $('#hf');
  const button = $('#rev');
  const nameEl = $('#nmv');
  const bg = $('#hbg');
  const heroImg = $('#hf .mine');
  const silhouette = $('#hf .sil');
  const question = $('#hf .q');
  let typing;

  const revealedImage = 'assets/nia tuh.png';

  function typeName(text) {
    clearInterval(typing);
    nameEl.textContent = '';
    let i = 0;

    typing = setInterval(() => {
      nameEl.textContent = text.slice(0, ++i);

      if (i >= text.length) clearInterval(typing);
    }, 70);
  }

  function toggleReveal() {
    const hidden = frame.classList.toggle('hid');

    button.textContent = hidden
      ? 'Reveal this character'
      : 'Hide again';

    if (hidden) {
      clearInterval(typing);
      nameEl.textContent = '???';
      heroImg.hidden = true;
      silhouette.style.display = '';
      question.style.display = '';
    } else {
      heroImg.src = revealedImage;
      heroImg.hidden = false;
      silhouette.style.display = 'none';
      question.style.display = 'none';
      typeName(ME.alias);
    }
  }

  button.onclick = toggleReveal;
  frame.onclick = toggleReveal;

  frame.onkeydown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleReveal();
    }
  };

  typeName('???');
})();