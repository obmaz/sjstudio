// 첫 화면과 두 게임 모드가 공유하는 SJ STUDIO 시작 연출.
(() => {
  const seen = 'gamebook-sj-intro', version = 'book-49';
  const intro = document.createElement('dialog');
  if (!intro.showModal || !window.Path2D) return;
  try {
    if (sessionStorage.getItem(seen) === version) return;
    sessionStorage.setItem(seen, version);
  } catch {
    if (document.referrer.startsWith(new URL('./', location.href).href)) return;
  }

  intro.className = 'studio-intro';
  intro.setAttribute('aria-label', 'SJ STUDIO');
  intro.innerHTML = `
    <button type="button" aria-label="시작 연출 건너뛰기" autofocus>
      <canvas width="1320" height="1080" aria-hidden="true"></canvas>
    </button>`;
  const canvas = intro.querySelector('canvas'), c = canvas.getContext('2d');
  if (!c) return;

  // 528 × 432 안에서 그린다. 화면을 돌려도 같은 원화를 CSS로 맞춘다.
  c.translate(canvas.width / 2, canvas.height / 2);
  c.scale(2.5, 2.5);
  c.lineJoin = 'round'; c.lineCap = 'round';
  const paper = '#fff5d8', ink = '#181b25', gold = '#ffc928', red = '#df3728';
  const rad = Math.PI / 180;
  const progress = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  const smooth = (t, a, b) => { const p = progress(t, a, b); return p * p * (3 - 2 * p); };
  const pop = (t, a, b) => { const p = progress(t, a, b) - 1; return 1 + 2.65 * p ** 3 + 1.65 * p ** 2; };

  function at(x, y, angle, sx, sy, draw) {
    c.save(); c.translate(x, y); c.rotate(angle * rad); c.scale(sx, sy);
    draw();
    c.restore();
  }
  const here = (x, y, draw) => at(x, y, 0, 1, 1, draw);
  const paths = new Map();
  function path(d) {
    if (typeof d !== 'string') return d;
    if (!paths.has(d)) paths.set(d, new Path2D(d));
    return paths.get(d);
  }
  function paint(d, fill, edge, width = 1) {
    const p = path(d);
    if (edge) { c.lineWidth = width; c.strokeStyle = edge; c.stroke(p); }
    if (fill) { c.fillStyle = fill; c.fill(p, 'evenodd'); }
  }
  function line(x, y, endX, endY, color, width) {
    c.beginPath(); c.moveTo(x, y); c.lineTo(endX, endY);
    c.strokeStyle = color; c.lineWidth = width; c.stroke();
  }
  function box(x, y, w, h, radius, ...colors) {
    const p = new Path2D();
    if (p.roundRect) p.roundRect(x, y, w, h, radius);
    else p.rect(x, y, w, h);
    paint(p, ...colors);
  }
  function disc(x, y, r, ...colors) {
    const p = new Path2D(); p.arc(x, y, r, 0, Math.PI * 2); paint(p, ...colors);
  }
  function number(text, x, y, font) {
    c.fillStyle = ink; c.font = font; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(text, x, y);
  }

  // 원작 15쪽에서 주사위 세 눈은 49쪽으로 이어진다.
  const pages = [36, 47, 49, 59], choice = 2;
  const pips = [
    [[0, 0]], [[-7, -7], [7, 7]], [[-7, -7], [0, 0], [7, 7]], [[-7, -7], [7, -7], [-7, 7], [7, 7]],
  ];
  function die(x, y, scale, angle, color, face) {
    at(x, y, angle, scale, scale, () => {
      box(-16, -14, 32, 32, 5, '#bb6615', ink, 4);
      box(-16, -17, 32, 32, 5, color, ink, 3);
      for (const [dx, dy] of pips[face]) disc(dx, dy - 1, 3.2, ink);
    });
  }
  function rollDie(t) {
    const k = pop(t, .15, .45);
    if (k <= 0) return;
    const roll = progress(t, .22, .78), hop = smooth(t, 1.04, 1.70);
    const x = -208 + 255 * roll + 114 * hop;
    const y = -3 - 94 * Math.sin(Math.PI * roll) + 96 * (1 - roll) - 130 * hop - 54 * Math.sin(Math.PI * hop);
    die(x, y, k * (1.09 + .12 * hop), -315 * (1 - roll) + 375 * hop, gold, roll === 1 ? choice : Math.floor(roll * 8) % 4);
    const shine = pop(t, 1.7, 1.99);
    if (shine > 0) for (let i = 0; i < 3; i++) {
      const len = 21 * (1 - .23 * (i % 2));
      at(181, -143, -86 + 42.5 * i, 1, 1, () => {
        const ray = new Path2D();
        ray.moveTo(8, 0); ray.lineTo(10 + len * shine, -3 * shine);
        ray.lineTo(10 + (len + 4) * shine, .5); ray.lineTo(8 + len * shine, 3 * shine);
        paint(ray, '#ffd633');
      });
    }
  }
  function tabs(t, flip, picked) {
    for (const [i, page] of pages.entries()) {
      const slide = 1 - (1 - progress(t, .13 + i * .047, .4 + i * .047)) ** 3;
      const reveal = i === choice ? 1 : 1 - smooth(t, 1.06, 1.34);
      if (!reveal) continue;
      const y = -89 + i * 43, active = i === choice && picked;
      here(140 + (slide * reveal - 1) * 64 + (active ? 6 : 0), i === choice ? y + (-74 - y) * flip : y, () => {
        box(-25, -18, 76, 36, 6, active ? '#ffca26' : '#eee4c7', ink, 3);
        number(page, 27, 1, '900 23px Arial, sans-serif');
      });
    }
  }

  // 글꼴을 불러오지 않고 책의 두 글자와 리본 활자를 직접 그린다.
  const largeS = 'M101 4V51H76C74 34 64 27 47 27C38 27 33 31 33 37C33 43 40 46 64 54C97 64 106 72 106 94Q106 133 60 133Q36 133 26 122L25 130H3V83H28C30 100 44 107 59 107Q74 107 74 98C74 91 65 87 44 81C14 73 2 63 2 40Q2 2 46 2Q65 2 78 12L79 4Z';
  const largeJ = 'M25 5H116V28H103V91Q103 133 53 133Q3 133 3 91V70H35V87Q35 106 51 106Q67 106 67 87V28H25Z';
  const letters = {
    S: 'M7 0H33L40 7V17H27V11H13V21H34L40 27V47L33 54H7L0 47V37H13V43H27V33H6L0 27V7Z',
    T: 'M0 0H40V12H27V54H13V12H0Z',
    U: 'M0 0H13V42H27V0H40V46L32 54H8L0 46Z',
    D: 'M0 0H31L40 9V45L31 54H0ZM13 12V42H26V12Z',
    I: 'M0 0H24V10H19V44H24V54H0V44H5V10H0Z',
    O: 'M8 0H32L40 8V46L32 54H8L0 46V8ZM13 11V43H27V11Z',
  };
  const dots = new Path2D();
  for (let y = -5, j = 0; y < 140; y += 4, j++) {
    for (let x = -5 + (j % 2) * 2; x < 120; x += 4) {
      dots.moveTo(x + .72, y); dots.arc(x, y, .72, 0, Math.PI * 2);
    }
  }
  function cover(side) {
    const shell = 'M0-94Q57-130 161-112L166 99Q80 81 8 115L0 115Z';
    at(0, 0, 0, side, 1, () => {
      here(0, 8, () => paint(shell, '#06162b', '#06162b', 7));
      paint(shell, red, '#071627', 7);
      paint('M0-95Q65-128 156-116L158 91Q72 75 0 106Z', '#e0b875', '#321e1f', 3.6);
      paint('M5 101Q62 71 153 86M6 105Q62 77 153 91', null, '#806141', 1);
    });
  }
  function leaf(side, printed, picked) {
    at(0, 0, 0, side, 1, () => {
      const sheet = path('M0-99Q53-133 149-122L149 81Q60 72 0 99Z');
      paint(sheet, side > 0 ? '#ffefd0' : '#fff8e5', '#35202a', 3);
      c.save(); c.clip(sheet);
      const shade = c.createLinearGradient(0, 0, 23, 0);
      shade.addColorStop(0, '#55331f49'); shade.addColorStop(1, '#884b2000');
      c.fillStyle = shade; c.fillRect(0, -135, 25, 260);
      paint('M13-94Q67-119 137-111V67Q68 62 13 84Z', null, '#9e6c404f', 1.6);
      c.restore();
      if (!printed) {
        if (side < 0) {
          at(75, -24, 0, -1, 1, () => {
            number(15, 0, -6, '900 75px Georgia, serif');
            line(-34, 36, 34, 36, '#df3320', 3); disc(0, 36, 6, '#df3320', paper, 4);
          });
        } else {
          for (let i = 0; i < pages.length; i++) here(0, -89 + 43 * i, () => {
            if (i === choice && picked) box(21, -17, 126, 34, 1, '#ffca31');
            die(47, 0, .74, 0, '#fff5db', i);
            paint('M72 -2H112V-9L129 0L112 9V2H72Z', ink);
          });
        }
        return;
      }
      if (side > 0) {
        paint('M106-124L149-85V-122Q127-125 106-124Z', '#e4c492');
        paint('M106-124L149-85L105-80Z', '#d6ac71', '#412921', 2.2);
        paint('M106-124L149-85L110-87Z', '#ffdf83');
      }
      const shape = path(side < 0 ? largeS : largeJ);
      at(side < 0 ? 128 : 18, -90, 0, side < 0 ? -1 : .98, 1, () => {
        here(3.5, 4, () => paint(shape, '#d94320'));
        paint(shape, ink); c.clip(shape, 'evenodd'); paint(dots, '#fff0b622');
      });
    });
  }

  // 책등은 고정하고 세 장의 끝을 조금씩 늦춰 호를 그리며 넘긴다.
  function turn(p) {
    if (p <= 0 || p >= 1) return;
    const w = 149 * Math.cos(Math.PI * p), h = 64 * Math.sin(Math.PI * p);
    const flap = new Path2D();
    flap.moveTo(0, -99);
    flap.quadraticCurveTo(w * .47, -132 - h * .7, w, -122 - h);
    flap.lineTo(w, 81 - h);
    flap.quadraticCurveTo(w * .35, 72 - h * .6, 0, 99); flap.closePath();
    here(0, 7, () => paint(flap, '#34140630'));
    paint(flap, p < .5 ? '#ffeac4' : '#fff8de', '#312329', 2.4);
    if (Math.abs(w) > 20) at(0, -.55 * h, 0, w / 149, 1, () => {
      for (let j = 0; j < 6; j++) line(22, -71 + j * 21, 120 - (j % 3) * 10, -77 + j * 21, '#d7bc88', 4);
    });
  }
  function ribbon(t) {
    const scale = pop(t, 1.49, 1.93);
    if (scale <= 0) return;
    at(0, 84 + 21 * (1 - scale), 0, scale, Math.min(1, scale * 2), () => {
      for (const side of [-1, 1]) at(0, 0, 0, side, 1, () => {
        paint('M123-15L213-21L194 4L214 33L124 38Z', '#ae271b', '#0d1929', 5);
        paint('M123 8L151 23L124 38Z', '#911c18', ink, 2);
      });
      paint('M-152-24Q0-45 152-24V26Q0 8-152 26Z', red, '#0d1929', 6);
      paint('M-148-19Q0-39 148-19M-148 20Q0 3 148 20', null, '#ff9267', 1.7);
      for (const side of [-1, 1]) disc(side * 126, -4, 4, paper);
      const positions = [-80, -46, -12, 22, 50, 79];
      for (const [i, x] of positions.entries()) {
        const ch = 'STUDIO'[i];
        at(x, -9 + x * x * .00044, x * .052, .65, .65, () => {
          here(ch === 'I' ? -12 : -20, -27, () => paint(letters[ch], paper));
        });
      }
    });
  }
  function draw(t) {
    c.clearRect(-264, -216, 528, 432);
    const appear = pop(t, 0, .42), flip = smooth(t, 1.11, 1.69), picked = smooth(t, .73, .82) > .25;
    if (appear <= 0) return;
    at(-7, 3 + 24 * (1 - appear), -5 * (1 - appear) - 1.9 * Math.sin(flip * Math.PI), appear, appear, () => {
      cover(-1); cover(1); box(-15, 83, 30, 36, 7, '#ae271b', '#071627', 3);
      tabs(t, flip, picked);
      leaf(-1, t >= 1.55, picked); leaf(1, t >= 1.09, picked);
      for (let i = 0; i < 3; i++) turn(smooth(t, 1.08 + .105 * i, 1.52 + .105 * i));
      rollDie(t); ribbon(t);
    });
  }

  // 마지막 1.2초는 그림을 그대로 둔다. 동작 줄이기에서는 한 번만 그린다.
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = performance.now();
  let frame;
  function tick(now) {
    const t = (now - start) / 1000;
    draw(t);
    if (t < 2 && intro.open) frame = requestAnimationFrame(tick);
  }
  const finish = () => intro.close();
  intro.onclick = finish;
  intro.onkeydown = (event) => {
    event.stopPropagation();
    if (['Enter', ' ', 'Escape'].includes(event.key)) { event.preventDefault(); finish(); }
  };
  intro.onclose = () => {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    intro.remove();
    document.querySelector('.main-go, #openBook')?.focus({ preventScroll: true });
  };
  document.body.append(intro);
  intro.showModal();
  const timer = setTimeout(finish, still ? 900 : 3200);
  if (still) draw(2);
  else frame = requestAnimationFrame(tick);
})();
