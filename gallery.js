'use strict';

function setupGallery(labels) {
  const strip = document.querySelector('.gallery');
  const shots = Array.from(strip.querySelectorAll('.shot'));
  const [left, right] = document.querySelectorAll('.gallery-nav button');
  const viewer = document.getElementById('viewer');
  const photo = viewer.querySelector('.photo');
  const image = document.getElementById('full-shot');
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  const close = document.getElementById('close');
  const zoom = document.getElementById('zoom');
  let current = 0;
  let closing = false;

  function updateArrows() {
    left.disabled = strip.scrollLeft < 2;
    right.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2;
  }

  function scrollByOne(direction) {
    const distance = shots[1].offsetLeft - shots[0].offsetLeft;
    strip.scrollBy({left: direction * distance,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  }

  function magnify(active) {
    photo.classList.toggle('zoom', active);
    zoom.textContent = active ? '−' : '+';
    zoom.setAttribute('aria-label', labels[active ? 5 : 4]);
    photo.scrollLeft = (photo.scrollWidth - photo.clientWidth) / 2;
    photo.scrollTop = (photo.scrollHeight - photo.clientHeight) / 2;
  }

  // One history entry per open viewer, even when the user browses several shots.
  function show(index) {
    if (closing) return;
    const shot = (index + shots.length) % shots.length;
    const entry = { ...history.state, shot };
    if (viewer.open) history.replaceState(entry, '');
    else history.pushState(entry, '');
    restoreViewer();
  }

  function dismiss() {
    if (closing) return;
    closing = true;
    history.back();
  }

  function restoreViewer() {
    closing = false;
    const shot = history.state?.shot;
    if (!Number.isInteger(shot) || !shots[shot]) {
      if (viewer.open) viewer.close();
      return;
    }
    current = shot;
    const thumb = shots[current].querySelector('img');
    image.src = thumb.src;
    image.alt = thumb.alt;
    viewer.setAttribute('aria-label', thumb.alt);
    document.getElementById('count').textContent = (current + 1) + ' / ' + shots.length;
    if (!viewer.open) viewer.showModal();
    magnify(false);
  }

  left.onclick = () => scrollByOne(-1);
  right.onclick = () => scrollByOne(1);
  strip.onscroll = updateArrows;
  window.onresize = updateArrows;
  updateArrows();
  shots.forEach((button, i) => { button.onclick = () => show(i); });
  prev.setAttribute('aria-label', labels[1]);
  next.setAttribute('aria-label', labels[2]);
  close.setAttribute('aria-label', labels[3]);
  prev.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  zoom.onclick = image.onclick = () => magnify(!photo.classList.contains('zoom'));
  close.onclick = dismiss;
  viewer.oncancel = event => {
    event.preventDefault();
    dismiss();
  };
  viewer.onclick = event => {
    if (event.target === viewer || event.target === photo) dismiss();
  };
  viewer.onkeydown = event => {
    // Alt+Left and Cmd+Left are browser shortcuts for Back.
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  };
  let start;
  photo.ontouchstart = event => {
    start = event.touches.length === 1 && !photo.classList.contains('zoom') ? event.touches[0] : null;
  };
  photo.ontouchend = event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = null;
    // A drag on a pinch-zoomed page looks around the photo.
    if (window.visualViewport?.scale > 1.01) return;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) show(current + (dx < 0 ? 1 : -1));
  };
  return restoreViewer;
}
