// 한 칸에 무음 MP4 한 개. 다음 두 칸까지만 압축된 채로 받아 두고, 지금 볼 때만 디코더를 연다.
let order = [];
const pending = new Map();
let supported;
const canPlay = () => supported ??= !!document.createElement('video').canPlayType('video/mp4; codecs="avc1.64002A"');

// 새 시퀀스의 영상, 마지막 그림, 눈 감은 그림은 같은 버전으로 받는다.
const chapterOne = new Set('215A 216B 216A 215B 220A 268A 267A 224A 225A'.split(' '));
const laterChapters = new Set([
  '269A 227A 272A 230A',
  '232A 234A 273A 275A 235A',
  '276A 239A 240A 279A',
  '242A 283A 284A 285A 246A 286A',
  '291A 247A 248A 287A 290A 250A 289A',
  '253A 293A 292A 256A 255A',
  '257A 295A 260A 297A',
].join(' ').split(' '));
const revised = new Set([
  '226A 228A 229A 271A 231A',
  '236A 274A',
  '238A 277A 278A 281A 280A 237A',
  '282A 243A 244A 245A',
  '249A 288A',
  '254A 264A 265A 266A',
].join(' ').split(' '));
const continuity = new Set([
  '218A 219A 221A 222A 223A 270A 233A 241A',
  '251A 259A 294A 262A 263A',
].join(' ').split(' '));
const aligned = new Set(['252A', '258A', '261A', '296A']);

export function inkSequenceOf(id) {
  if (aligned.has(id)) return 'continuity-v5.1';
  if (continuity.has(id)) return 'continuity-v5';
  if (revised.has(id)) return 'motion-v4';
  if (chapterOne.has(id)) return 'ch1-v3';
  return laterChapters.has(id) ? 'ch2-8-v3' : null;
}

// 3D 카툰 시네마틱으로 제작한 컷(30fps 연속 영상). 값은 .github/art-sources/interactive/ 보관 폴더명과 맞춘다.
const cinema3d = new Map([
  ['225A', '3d-pro-v2/225A'],
  ['226A', '3d-pro-v2/226A'],
  ['274A', '3d-sample-v6'],
  ['242A', '3d-pro-v2/242A'],
  ['288A', '3d-pro-v2/288A'],
  ['256A', '3d-pro-v2/256A'],
  ['258A', '3d-pro-v2/258A'],
  ['262A', '3d-pro-v2/262A'],
]);
export const version3d = id => cinema3d.get(id) ?? null;
export const is3d = id => cinema3d.has(id);

// 창고 앞은 처음부터 컬러로 그린 원화를 그대로 쓴다.
export function sequenceOf(id) {
  if (id === '241A') return 'continuity-v5';
  return inkSequenceOf(id) && 'color-v6';
}
export const hasColor = id => id === '211B' || id === '298A' || !!sequenceOf(id);
export const mediaVersion = id => is3d(id) ? `?v=${version3d(id)}` : hasColor(id) ? '?v=color-v6' : '';

function download(id, priority) {
  const controller = new AbortController();
  const url = `images/anim/${id}.mp4${mediaVersion(id)}`;
  const data = fetch(url, { signal: controller.signal, priority })
    .then((r) => r.ok ? r.blob() : null).catch(() => null);
  return { data, controller };
}

function ahead(ids) {
  for (const [id, request] of pending) {
    if (ids.includes(id)) continue;
    request.controller.abort();
    pending.delete(id);
  }
  for (const id of ids) {
    if (pending.has(id)) continue;
    const request = download(id, 'low');
    pending.set(id, request);
    // 실패한 미리 받기가 나중의 실제 재생 요청이나 새 요청을 막지 않게 한다.
    request.data.then(blob => {
      if (!blob && pending.get(id) === request) pending.delete(id);
    });
  }
}

export function warmVideos(ids) {
  order = canPlay() ? ids : [];
  ahead(order.slice(0, 2));
}

/** 현재 재생 시각까지 지난 그림을 한 번에 센다. 느린 기기에서 그림이 건너뛰어도 hit을 놓치지 않는다. */
export function frameAt(starts, ms, i) {
  while (i + 1 < starts.length && ms >= starts[i + 1]) i++;
  return i;
}

export function clipOf(id, times, img, style, onFrame) {
  if (!canPlay()) return null;
  const video = document.createElement('video');
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.disablePictureInPicture = true;
  video.className = 'living starting';
  video.setAttribute('aria-hidden', 'true');
  Object.assign(video.style, style, { objectFit: 'fill', pointerEvents: 'none', opacity: 0 });
  img.after(video);
  img.style.visibility = 'hidden'; // 마지막 그림이 먼저 번쩍이지 않게 한다.

  let ms = 0;
  const starts = times.map((seconds) => { const start = ms; ms += Math.round(seconds * 1000); return start; });
  const request = pending.get(id) ?? download(id, 'high');
  pending.delete(id);
  const next = order.indexOf(id) + 1;
  if (next) ahead(order.slice(next, next + 2));

  let url, held = false, failed = false, closed = false, active = true;
  let frame = -1, last = 0, stalled = 0;
  function play() {
    if (!url || held || !active || video.ended) return;
    video.play().catch((error) => {
      // 메뉴를 열거나 칸을 넘기면 시작 중인 play()도 취소된다.
      if (error.name !== 'AbortError') failed = true;
    });
  }
  request.data.then((blob) => {
    if (closed) return;
    if (!blob) { failed = true; return; }
    url = URL.createObjectURL(blob);
    video.src = url;
    play();
  });

  // 정지 그림을 늦게 받거나 받지 못하면 영상의 마지막 프레임을 그대로 둔다.
  function showStill() {
    if (closed || active || !img.naturalWidth) return;
    video.hidden = true;
    img.style.visibility = '';
  }

  function dispose() {
    if (closed) return;
    closed = true;
    active = false;
    img.removeEventListener('load', showStill);
    img.removeEventListener('load', dispose);
    img.style.visibility = '';
    request.controller.abort();
    video.pause();
    video.remove();
    video.removeAttribute('src');
    video.load();
    if (url) URL.revokeObjectURL(url);
  }

  return {
    dispose,
    freeze() {
      if (img.naturalWidth || frame < 0) return dispose();
      // 동작 줄이기를 켰는데 정지 그림이 아직 없으면 화면에 보이던 자세로 멈춘다.
      active = false;
      video.pause();
      if (!img.complete) img.addEventListener('load', dispose, { once: true });
    },
    hold(on) {
      held = on;
      if (on) video.pause();
      else play();
    },
    again() {
      if (closed) return;
      active = true;
      frame = -1;
      last = stalled = 0;
      video.style.opacity = 0;
      video.currentTime = 0;
      video.hidden = false;
      play();
    },
    // 게임의 시계에서 호출한다. 종료 후에는 다시 보기 전까지 호출하지 않는다.
    step(dt) {
      if (held) return false;
      const now = Math.round(video.currentTime * 1000);
      stalled = now === last ? stalled + dt : 0;
      last = now;
      if (failed || video.error || stalled >= 2.5) { dispose(); return true; }
      if (video.readyState >= video.HAVE_CURRENT_DATA && !video.seeking) {
        if (frame < 0) {
          video.classList.remove('starting');
          video.style.opacity = 1;
          frame = 0;
          onFrame?.(0);
        }
        const i = frameAt(starts, now, frame);
        if (i !== frame) { frame = i; onFrame?.(i); }
      }
      if (!video.ended) return false;
      active = false;
      if (img.complete) showStill();
      else img.addEventListener('load', showStill, { once: true });
      return true;
    },
    get playing() { return active; },
    get canReplay() { return !closed; },
  };
}
