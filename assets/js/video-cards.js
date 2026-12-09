/* Generic YouTube cards: any <a data-yt="VIDEO_ID" data-yt-title="..."> holding a
   .vcard-thumb. Without JS it is a plain link; with JS a click plays in place. */
(() => {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest('[data-yt]');
    if (!link) return;
    const thumb = link.querySelector('.vcard-thumb');
    if (!thumb) return;
    e.preventDefault();
    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(link.dataset.yt) + '?autoplay=1&rel=0';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.title = link.dataset.ytTitle || 'Video';
    thumb.replaceChildren(frame);
    frame.focus();
  });
})();
