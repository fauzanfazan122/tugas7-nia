(() => {
  const intro = $('#intro');
  let done = false;

  function finish() {
    if (done) return;
    done = true;
    intro.classList.add('out');
    document.body.classList.add('ready'); 
    document.body.style.overflow = '';
    setTimeout(() => intro.remove(), 1300);
  }

  document.body.style.overflow = 'hidden';

  if (INTRO_VIDEO) {
    const video = document.createElement('video');
    Object.assign(video, { src: INTRO_VIDEO, muted: true, autoplay: true, playsInline: true });
    video.onended = finish;
    intro.prepend(video);
    intro.classList.add('vid');
  }

  $('#skip').onclick = finish;

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(finish, reduceMotion ? 0 : 6000);
})();
