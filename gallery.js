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
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let closing = false;
  let animation;

  function updateArrows() {
    left.disabled = strip.scrollLeft < 2;
    right.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2;
  }

  function scrollByOne(direction) {
    if (shots.length < 2) return;
    const distance = shots[1].offsetLeft - shots[0].offsetLeft;
    strip.scrollBy({left: direction * distance,
      behavior: reducedMotion.matches ? 'auto' : 'smooth'});
  }

  function animatePhoto(from) {
    if (reducedMotion.matches || !image.animate) return;
    animation = image.animate([from, {transform: 'none', opacity: 1}],
      {duration: 180, easing: 'ease-out'});
  }

  function magnify(active, event) {
    const before = event && image.getBoundingClientRect();
    animation?.cancel();
    image.onload = null;
    photo.classList.toggle('zoom', active);
    zoom.textContent = active ? '−' : '+';
    zoom.setAttribute('aria-label', labels[active ? 5 : 4]);
    if (active) {
      const tapped = event.target === image && event.detail && before.width && before.height;
      const x = tapped ? (event.clientX - before.left) / before.width : 0.5;
      const y = tapped ? (event.clientY - before.top) / before.height : 0.5;
      photo.scrollLeft = image.offsetWidth * x - photo.clientWidth / 2;
      photo.scrollTop = image.offsetHeight * y - photo.clientHeight / 2;
    }
    if (!event || !before.width) return;
    // Animate between the two actual positions, including the browser's scroll limits.
    const after = image.getBoundingClientRect();
    animatePhoto({transform: `translate(${before.left - after.left}px, ${before.top - after.top}px) scale(${before.width / after.width})`});
  }

  function returnToShot() {
    // Let the browser finish restoring the opener and its scroll position on Back.
    if (viewer.open || !strip.isConnected) return;
    const button = shots[current];
    button.focus({preventScroll: true});
    const target = button.getBoundingClientRect();
    const bounds = strip.getBoundingClientRect();
    if (target.bottom <= 0 || target.top >= window.innerHeight) {
      button.scrollIntoView({block: 'nearest', inline: 'nearest'});
    } else if (target.left < bounds.left || target.right > bounds.right) {
      strip.scrollLeft = button.offsetLeft - shots[0].offsetLeft;
    }
    button.classList.add('returned');
    button.onblur = () => button.classList.remove('returned');
  }

  // One history entry per open viewer, even when the user browses several shots.
  function show(index) {
    if (closing) return;
    const shot = (index + shots.length) % shots.length;
    const entry = { ...history.state, shot };
    if (viewer.open) history.replaceState(entry, '');
    else history.pushState(entry, '');
    restoreViewer(viewer.open ? Math.sign(index - current) : 0);
  }

  function dismiss() {
    if (closing) return;
    closing = true;
    history.back();
  }

  function restoreViewer(direction = 0) {
    closing = false;
    const shot = history.state?.shot;
    if (!Number.isInteger(shot) || !shots[shot]) {
      if (viewer.open) {
        viewer.close();
        requestAnimationFrame(returnToShot);
      }
      return;
    }
    current = shot;
    const thumb = shots[current].querySelector('img');
    image.alt = thumb.alt;
    viewer.setAttribute('aria-label', thumb.alt);
    document.getElementById('count').textContent = (current + 1) + ' / ' + shots.length;
    if (!viewer.open) viewer.showModal();
    magnify(false);
    if (direction && !reducedMotion.matches) {
      image.onload = () => {
        if (viewer.open) animatePhoto({transform: `translateX(${direction * 16}px)`, opacity: 0.55});
      };
    }
    image.src = thumb.src;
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
  zoom.onclick = image.onclick = event => magnify(!photo.classList.contains('zoom'), event);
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
    const dx = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    const dy = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
    if (photo.classList.contains('zoom') && (dx || dy)) {
      event.preventDefault();
      photo.scrollBy({left: dx * photo.clientWidth / 4, top: dy * photo.clientHeight / 4,
        behavior: reducedMotion.matches || event.repeat ? 'auto' : 'smooth'});
    } else if (dx) {
      event.preventDefault();
      show(current + dx);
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
