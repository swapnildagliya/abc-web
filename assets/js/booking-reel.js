/* Highlights reel: native controls only. Muted autoplay unless reduced motion is requested. */
(() => {
  const video = document.querySelector('[data-booking-video]');
  if (!video) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  reduced.addEventListener('change', () => { if (reduced.matches) video.pause(); });
  if (!reduced.matches) video.play().catch(() => {});
})();
