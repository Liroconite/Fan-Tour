// Home hero: the sky moves slower than the mountains while scrolling.
const sky = document.querySelector('.sky');
const heroText = document.querySelector('.hero-text');
if (sky && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  addEventListener('scroll', () => {
    const y = Math.min(scrollY, innerHeight);
    sky.style.transform = `translateY(${y * 0.4}px)`;
    heroText.style.transform = `translateY(${y * 0.5}px)`;
  }, { passive: true });
}

// Trailers open in one shared dialog. Without JavaScript the links open the video file.
const dialog = document.querySelector('dialog');
if (dialog) {
  const video = dialog.querySelector('video');
  document.querySelectorAll('[data-trailer]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      dialog.querySelector('h2').textContent = link.dataset.trailer;
      video.src = link.getAttribute('href');
      dialog.showModal();
      video.play().catch(() => {}); // autoplay may be refused; the controls remain
    });
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { video.pause(); video.removeAttribute('src'); video.load(); });
}
