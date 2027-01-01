// 3장 「폭동의 밤」, 종이 인형극. 줄거리, 갈림길, 저장하는 값은 play-ch3.js와 같다.
import { onward, run, rain, alertBy, hurt, ask, keep, report, startFresh, route } from '../../engine/core.js';
import { choose } from './text.js';
import { scene, cue } from '../../engine/stage.js';
import { saw, throwShirt, tower, climb, haul } from './games.js';

/** 이 장에서 쓰는 인형과 종이 */
export const ART = 'pistol bare isamu gab thug guard killer mate sitL sitR men back front run1 run2 run3 run4 run5 run6 leader doctor thin big climbB climbA climbL cot grille tray knife photo keys shirt strip register baton lamp bars bunk wall room corridor gate court ward yard slum';

const ROUTES = { wall: '곧장 담으로', ward: '총에 스쳐 병동으로', killer: '머물러 청부업자와 맞섰다' };
/** 2장에서 있었던 일에 따라 가브리엘을 달리 만난다. */
const meet = () => {
  const { turned, cblock, informer } = run.flags;
  if (informer) return '가브리엘이 C호동까지 뛰어 올라왔다. 내가 그의 말을 소장에게 적어 내기로 한 걸 눈치챘을까? 얼굴을 똑바로 볼 수가 없다.';
  if (cblock) return '가브리엘이 C호동까지 뛰어 올라와 나를 찾고 있었다. “편한 침대는 끝이야, 형제.”';
  if (turned) return '가브리엘. 제비 뽑던 날 돌아섰던 나를, 그는 그래도 “형제”라고 불렀다.';
  return '가브리엘. 이 감방에서 나를 “형제”라고 부르는 단 한 사람이다.';
};
/* 복도로 쏟아지는 죄수들. 멀리서 작게 서 있다가 앞으로 달려온다. */
const FAR = { run1: { x: 400, y: 800, k: 0.42, z: 10, hop: 14 }, run2: { x: 500, y: 790, k: 0.4, z: 5, hop: 12 }, run5: { x: 600, y: 800, k: 0.42, z: 12, hop: 14 } };
const RUSH = { run1: { x: 190, y: 990, k: 0.95, hop: 22, z: 60 }, run2: { x: 500, y: 960, k: 0.8, hop: 20, z: 40 }, run5: { x: 830, y: 990, k: 0.95, hop: 22, z: 62 } };
const COURT = { men_1: { x: 200, y: 900, k: 0.5, z: 5 }, sitR: { x: 850, y: 930, k: 0.55, z: 8 } };
const night = (where, o = {}, cards = {}) => scene(where, { light: 'night', ...o, cards });

export const scenes = {
  async s28() {
    keep('s28'); rain(false);
    await scene('corridor', { light: 'riot', cards: FAR });
    await cue({ added: true, sound: 'crash', sound2: 'siren', shake: true, flash: true, alert: 10, hit: 200, then: { cards: RUSH }, tell: run.flags.cblock
      ? '단체 감방에서 터진 함성이 점점 가까워졌다. 벌써 C호동 계단을 뛰어오르는 발소리가 들렸다.'
      : '옆방에서 쇠문을 걷어차자 우리 방에서도 누군가 발을 굴렀다. 순식간에 복도가 뒤집혔다. 폭동이다!' });
    await scene('corridor', { light: 'riot', cards: { run3: { x: 180, y: 940, k: 0.72, z: 20, hop: 12 }, run4: { x: 830, y: 940, k: 0.74, z: 22, hop: 12 }, leader: { x: 500, y: 1010, k: 0.95, z: 160 } } });
    await cue({ sound: 'keys', sound2: 'siren', shake: true, hit: 500, then: { cards: { leader: { x: 500, y: 1040, k: 1.12 } } }, tell: '누군가 간수의 열쇠를 빼앗았다. 감방 문이 차례로 열리고 사람들이 복도로 쏟아져 나왔다.' });
    await scene(run.flags.cblock ? 'room' : 'wall', { light: 'riot', isamu: { x: 270, pose: 'stand', dir: 1, z: 180, face: '', item: null }, gab: { x: 660, pose: 'offer', dir: -1, from: 'right', z: 150, face: '' }, cards: run.flags.cblock ? {} : { bars: { x: 860, y: 935, k: 0.95, z: 40 } } });
    await cue({ added: !!run.flags.informer, sound: 'steps', say: [['gab', '자, 우리와\n함께 가자.']], tell: meet() });
    await cue({ sound: 'thud', gab: { pose: 'point', x: 640 }, say: [['gab', '뭐해?']] });
    const out = run.flags.cblock
      ? await ask({ text: 'C호동 문도 열렸다. 가브리엘과 함께 뛰쳐나갈 것인가, 이대로 머무를 것인가?', names: ['뛰쳐나간다', '머무른다'], late: 1 })
      : await choose(28, 3, 1);
    return out ? 's61' : 's20';
  },
  async s20() {
    keep('s20');
    await scene('corridor', { light: 'riot', isamu: { x: 460, pose: 'run', dir: 1, from: 'left', pace: 520, z: 200, face: '', item: null }, gab: { x: 150, pose: 'run', dir: 1, from: 'left', pace: 440, z: 170, face: '' }, cards: { run6: { x: 760, y: 900, k: 0.6, z: 20, hop: 16 } } });
    await cue({ sound: 'steps', alert: 5, tell: '감방을 뛰쳐나가면 이제 돌이킬 수 없다.' });
    await cue({ sound: 'steps', isamu: { x: 730, pace: 330, face: 'startled' }, gab: { x: 340, pace: 250 }, tell: '뒤돌아볼 틈도 없이 복도를 달렸다.' });
    await cue({ sound2: 'siren', isamu: { pose: 'wary', face: '' }, gab: { pose: 'wary' }, light: 'riot', tell: '오른쪽에서 군홧발 소리가 울린다. 왼쪽 복도에서는 빗소리만 들린다.' });
    return (await choose(20, 1, 0)) ? 's45' : 's19';
  },
  async s45() {
    keep('s45'); rain(true);
    await night('gate', { isamu: { x: 560, pose: 'wary', dir: 1, from: 'left', z: 200, face: '', item: null }, gab: { x: 210, pose: 'wary', dir: 1, from: 'left', z: 170, face: '' } });
    await cue({ sound: 'thunder', flash: true, tell: '좌측 출구를 선택한 것이 정답이었다.' });
    await cue({ sound: 'steps', beam: true, isamu: { pose: 'cross' }, tell: '남은 건 앞문을 돌파하든가, 담을 뛰어넘는가인데… 문 옆에는 보초 대기소가 있다. 한편, 벽돌담의 높이는 4.5m나 된다.' });
    if (!(await choose(45, 3, 0))) return 's19';
    route('wall');
    return 's23';
  },
  // 정문 쪽으로 갔다: 총에 스치고 병동으로
  async s19() {
    route('ward'); rain(true);
    await night('gate', { isamu: { x: 330, pose: 'run', dir: 1, from: 'left', pace: 480, z: 200, face: '', item: null } });
    await cue({ added: true, sound: 'steps', tell: '정문으로 몰려드는 인파에 떠밀려 가브리엘과 떨어졌다. 뒤에서 내 이름을 부르는 소리가 났다.' });
    await cue({ sound: 'steps', guard: { x: 800, pose: 'point', dir: -1, from: 'right', z: 150, item: 'pistol' }, beam: 400, isamu: { pose: 'wary', face: 'startled' }, tell: '정문에서 나를 기다리고 있었던 것은…' });
    await cue({ sound: 'gun', flash: true, shake: true, pop: [640, 380, '탕', 120], isamu: { pose: 'choke', face: 'hurt', x: 270, fast: true } });
    hurt();
    await cue({ sound: 'thud', flash: 'red', shake: true, guard: { pose: 'wary' }, isamu: { pose: 'trip', face: 'hurt' }, say: [['isamu', '악!', 'shout']] });
    await cue({ sound: 'thunder', isamu: { pose: 'lie', x: 430 }, tell: '총알은 어깨를 스쳤다. 빗물 속에서 의식이 멀어져 갔다.' });
    return 's48';
  },
  // 머물렀다: 나를 노리는 자를 가려낸다
  async s61() {
    route('killer'); rain(false);
    await scene(run.flags.cblock ? 'room' : 'wall', { light: 'dusk', isamu: { x: 280, pose: 'floor', dir: 1, z: 190, face: '', item: null }, cards: run.flags.cblock ? {} : { bunk: { x: 640, y: 925, k: 0.75, z: 0 } } });
    if (run.flags.cblock) await cue({ added: true, sound: 'crash', shake: true, isamu: { face: 'startled' }, tell: '“우린 서서 자는데 저놈들은 침대가 하나씩이야!” 술병이 문설주에 부딪혀 깨졌다. 나는 바닥에 납작 엎드렸다.' });
    await cue({ added: true, sound2: 'siren', alert: 15, tell: '몇 시간 만에 복도가 조용해졌다. 맨 앞에서 쇠문을 부수던 죄수들이 징벌방에 끌려갔다. 소장도 쫓겨났다는 소문이 돌았다.' });
    if (!run.flags.cblock) await cue({ isamu: { face: 'smile' }, say: [['isamu', '이제 조금은 지내기\n편해지겠는걸.']] });
    await cue({ added: true, sound: 'steps', tell: '문밖에서 가브리엘의 목소리가 들렸다. “정문까지 갔다가 돌아왔어. 간수 둘이 네 얘길 하는 걸 들었거든.”' });
    await cue({ sound: 'thud', gab: { x: 720, pose: 'point', dir: -1, from: 'right', z: 160, face: 'shout' }, isamu: { face: 'startled' }, say: [['gab', '형제! 너의 목숨을\n노리는 놈이 있어.', 'shout']], tell: '“얼굴은 못 봤어. 턱수염이 까칠하더라는 말만 들었지.”' });
    return 's42';
  },
  async s42() {
    keep('s42');
    await scene('court', { light: 'day', isamu: { x: 480, pose: 'stand', dir: 1, z: 200, face: '', item: null }, cards: COURT });
    await cue({ added: true, tell: '이튿날, 운동장에 나서자마자 가브리엘의 경고가 떠올랐다. 누군가 나를 죽이려고 이 안에 있는 죄수에게 돈을 줬다.' });
    await cue({ isamu: { pose: 'cross' }, say: [['isamu', '남에게\n원한 산 기억은\n없는데...']] });
    await scene('court', { light: 'day', cards: { thin: { x: 290, y: 1000, k: 0.98, z: 120 }, big: { x: 710, y: 1000, k: 0.98, z: 120 } } });
    await cue({ added: true, sound: 'beat', tell: '배식 줄이 옆으로 꺾일 때마다 두 사람이 나를 따라 자리를 옮겼다. 어느 쪽을 경계해야 할까?' });
    return (await choose(42, 3, 0, null, ['마른 남자', '덩치 큰 남자'])) ? 's44' : 's26';
  },
  async s44() {
    await scene('court', { light: 'day', isamu: { x: 230, pose: 'hold', item: 'tray', dir: 1, z: 200, face: '' }, killer: { x: 720, size: 0.5, pose: 'stand', dir: -1, z: 160, face: '', item: null }, cards: { men_1: COURT.men_1 } });
    await cue({ added: true, tell: '식판을 받아 들고도 덩치 큰 남자에게서 눈을 떼지 않았다.' });
    await cue({ sound: 'beat', killer: { pose: 'wary', item: 'knife', x: 735 }, hit: 700, then: { show: 'knife' }, tell: '그의 소매 속에서 무언가 번득였다.' });
    await cue({ sound: 'slap', killer: { pose: 'stab', face: 'snarl', x: 755, handZ: 201, fast: true }, isamu: { pose: 'block', fast: true }, hit: 160, sound2: 'crash', shake: true, flash: true, pop: [450, 470, '챙', 110], tell: '식판을 들어 앞을 막았다. 칼끝이 쇠를 긁으며 불꽃이 튀었다.' });
    await cue({ added: true, killer: { pose: 'wary', item: null, handZ: null, face: 'hurt', x: 720 }, isamu: { pose: 'guard' }, cards: { knife: { x: 480, y: 1040, k: 0.7, z: 230, rot: 1.4 } }, say: [['killer', '칫!']], tell: '칼이 식판을 비껴 내 팔을 스쳤다. 남자가 칼을 다시 집으려는 순간, 배식을 지키던 간수가 달려들었다.' });
    await scene('court', { light: 'day', killer: { x: 738, size: 0.5, pose: 'slump', dir: -1, z: 150, face: 'hurt' }, guard: { x: 798, pose: 'cross', dir: -1, from: 'right', z: 130 }, isamu: { x: 260, pose: 'stand', item: null, dir: 1, z: 200, face: '' }, cards: { men_1: COURT.men_1, photo: { x: 523, y: 1030, k: 0.55, z: 230, rot: 0.3 } } });
    await cue({ sound: 'keys', clue: 'photo', isamu: { pose: 'pickUp', x: 267 }, hit: 700, then: { isamu: { item: 'photo' }, cards: { photo: null }, hit: 500, then: { isamu: { pose: 'hold', x: 260, face: 'startled' }, show: 'photo' } }, tell: '쓰러진 그의 품에서 사진 한 장이 떨어졌다. 내 얼굴이다. 뒷면에는 미술관 주소와 “여름이 가기 전에”라는 글씨. 누가 이걸 보냈을까?' + (run.clues.includes('lady') ? ' 형사가 말한 “그 부인”이 떠올랐다.' : '') });
    await scene('ward', { light: 'dusk', guard: { x: 160, pose: 'push', dir: 1, z: 140 }, isamu: { x: 400, pose: 'hold', dir: 1, z: 200, item: null, face: 'hurt' }, cards: { cot: { x: 690, y: 1000, k: 0.95, z: 120 } } });
    await cue({ added: true, guard: { pose: 'stand' }, tell: '“시킨 놈이 누군지 물어봐 주세요!” 간수는 대꾸도 없이 나를 병동으로 떠밀었다. 나는 사진을 바지 주머니에 감췄다.' });
    return 's48';
  },
  async s26() {
    await scene('court', { light: 'day', isamu: { x: 560, pose: 'stand', dir: 1, z: 180, face: '', item: null }, cards: { thin: { x: 830, y: 960, k: 0.85, z: 60 }, men_1: COURT.men_1 } });
    await cue({ tell: '마른 남자를 지켜보던 난, 덩치 큰 남자에게 등을 보였다.' });
    await cue({ sound: 'beat', killer: { x: 229, size: 0.48, pose: 'wary', item: 'knife', dir: 1, from: 'left', pace: 260, z: 200, face: '' }, tell: '하지만 살인청부업자는 덩치 큰 남자 쪽이었던 것이다.' });
    await cue({ sound: 'steps', killer: { pose: 'stablow', face: 'snarl', x: 260, fast: true }, hit: 260, then: { isamu: { pose: 'trip', face: 'hurt', x: 565, fast: true } }, sound2: 'slap', flash: true, shake: true, pop: [560, 520, '삭', 100], tell: '몸을 비틀었지만 늦었다. 쇠붙이가 어깨를 긋고 지나갔다.' });
    hurt();
    await cue({ sound: 'thud', isamu: { pose: 'slump', face: 'hurt' }, killer: { x: 280, pose: 'wary' }, say: [['isamu', '으악!', 'shout']] });
    await cue({ added: true, sound: 'crash', killer: { out: 'left' }, tell: '덩치 큰 남자는 흩어지는 사람들 틈으로 사라졌다. 누군가 내 어깨를 눌러 지혈하는 동안 들것이 왔다.' });
    return 's48';
  },
  async s48() {
    keep('s48'); rain(false);
    await scene('ward', { light: 'dusk', isamu: { x: 500, pose: 'lie', dir: 1, z: 150, size: 0.4, lift: 75, face: '', item: null }, mate: { x: 210, pose: 'lie', dir: 1, z: 12, size: 0.26, lift: 208, face: '', item: null }, thug: { x: 790, pose: 'lie', dir: 1, z: 14, size: 0.26, lift: 208, face: '', item: null }, cards: { cot: { x: 500, y: 1075, k: 1.1, z: 110 }, cot_2: { x: 195, y: 900, k: 0.65, z: 5 }, cot_3: { x: 805, y: 900, k: 0.65, z: 6 } } });
    const shot = run.path === 'ward', blocked = run.clues.includes('photo');
    await cue({ added: true, tell: shot ? '병동에서 눈을 떴다. 정문에서 들은 총성이 아직도 귓속에 울렸다.'
      : blocked ? '팔에 붕대를 감고 침대에 누웠다. 붙잡힌 놈이 입을 다물면 그다음엔 누가 날 노릴까?'
        : '병동에서 눈을 떴다. 문이 열릴 때마다 그 사내가 다시 들어오는 줄 알고 몸을 움츠렸다.' });
    await scene('ward', { light: 'dusk', isamu: { x: 250, pose: 'stand', dir: 1, z: 190, size: 0.54, face: '', item: null }, cards: { cot: { x: 280, y: 940, k: 0.83, z: 20 }, doctor: { x: 680, y: 1000, k: 1, z: 150 } } });
    await cue({ clue: 'ledger', isamu: { face: 'startled' }, show: ['register', '이송 장부'], tell: '의사가 이송 장부를 펼쳤다. 내 이름 위, 오래된 줄에 이렇게 적혀 있다. “이름 없음. 섬으로 이송, 8호.”' });
    await cue({ added: true, sound: 'beat', tell: '장부가 덮이기 직전, 비용을 댄 곳이 눈에 들어왔다. 호머 미술관. 우리 미술관이 왜 죄수의 뱃삯을 냈지?' });
    await scene('ward', { light: 'dusk', isamu: { x: 400, pose: 'sad', dir: 1, z: 190, size: 0.54, face: 'hurt', item: null }, cards: { cot: { x: 690, y: 1000, k: 0.95, z: 120 } } });
    await cue({ sound: 'beat', say: [['isamu', '이대로는\n죽는다...']] });
    await cue({ added: true, sound: 'keys', isamu: { pose: 'hold', face: '' }, show: 'strip', tell: '병동 화장실에서 휴지를 뜯다가 손끝이 따끔했다. 휴지걸이에서 빠진 쇠붙이였다. 한쪽에 작은 톱니가 돋아 있었다.' });
    return 's56';
  },
  async s56() {
    await scene('ward', { light: 'night', isamu: { x: 480, pose: 'lie', dir: 1, z: 150, size: 0.5, lift: 204, face: '', item: null }, cards: { cot: { x: 480, y: 1000, k: 1.35, z: 110 } } });
    await cue({ added: true, tell: '창밖은 뒷정원이었다. 창살만 없으면 담까지 갈 수 있다. 모두 잠들자 나는 베개 밑에서 작은 톱을 꺼냈다.' });
    await saw();
    await scene('ward', { light: 'night', isamu: { x: 560, pose: 'offer', dir: 1, z: 190, size: 0.54, face: '', item: null }, gab: { x: 330, pose: 'wary', dir: 1, from: 'left', pace: 260, z: 160, face: '' } });
    await cue({ sound: 'swish', hit: 900, then: { gab: { pose: 'touch', x: 350 }, hit: 350, then: { isamu: { face: 'startled', back: true } } }, sound2: 'beat', tell: '어깨 위에 손 하나가 얹혔다. 심장이 멎는 줄 알았다.' });
    await cue({ isamu: { dir: -1, face: '', x: 690, pose: 'stand', back: false }, gab: { face: 'smile', pose: 'stand', x: 320 }, say: [['gab', '도와주지.']], tell: '가브리엘이었다. “찾느라 온 병동을 뒤졌다고, 형제.”' });
    await cue({ added: true, tell: run.path === 'ward'
      ? '“총소리가 나서 달려갔더니 네가 들것에 실려 가더군. 나도 들것 한쪽을 잡았지.”'
      : '“네가 여기 실려 왔다기에 저녁 배식을 자청했지. 다들 빈 그릇을 걷어 갈 때 난 남았고.”' });
    return 's23';
  },
  // 어느 길로 와도 결국 이 담 앞에 선다
  async s23() {
    rain(true);
    await night('yard', { isamu: { x: 650, pose: 'run', dir: 1, from: 'left', pace: 420, z: 190, size: 0.4, face: '', item: null }, gab: { x: 340, pose: 'run', dir: 1, from: 'left', pace: 340, z: 170, size: 0.4, face: '' } });
    await cue({ added: true, sound: 'steps', beam: true, isamu: { pose: 'wary' }, gab: { pose: 'wary' }, tell: run.path === 'wall'
      ? '보초가 정문 쪽을 보는 틈에 우리는 뒷정원으로 달렸다. 높이 4.5m의 벽돌담이 앞을 막았다.'
      : '둘이 힘을 합쳐 잘린 창살을 밀어냈다. 창을 넘어 뒷정원에 내려서니 높이 4.5m의 벽돌담이 앞을 막았다.' });
    await cue({ sound: 'thunder', flash: true, isamu: { pose: 'up' }, tell: '손을 뻗어도 꼭대기는 까마득했다.' });
    await cue({ gab: { pose: 'point', size: 0.54 }, isamu: { pose: 'stand', dir: -1, size: 0.54, x: 720 }, say: [['gab', '어이!', 'shout'], ['isamu', '?']] });
    await cue({ sound: 'thud', gab: { pose: 'boost', face: 'smile' }, say: [['gab', '내가 받침대가 되지.\n어깨에 올라타!']] });
    return 's46';
  },
  async s46() {
    keep('s46'); rain(true);
    await tower();
    await cue({ added: true, sound: 'thud', tell: '가브리엘의 두 손을 디디고 어깨까지 올라섰다. 팔을 힘껏 뻗어도 아직 1m쯤 모자란다.' });
    await cue({ gab: { pose: 'wobble', face: 'shout' }, say: [['gab', '서둘러\n달라고,\n형제!']] });
    await cue({ isamu: { face: 'hurt' }, say: [['isamu', '아아, 가만히\n있어줘.']] });
    await cue({ sound: 'thunder', flash: true, gab: { face: '' }, isamu: { face: '' }, tell: '발밑의 가브리엘은 이미 떨고 있다. 비에 젖은 죄수복이 벽에 착 달라붙는다.' });
    return (await choose(46, 2, 1)) ? 's40' : 's27';
  },
  async s40() {
    await tower({}, { mate: { x: 760, pose: 'run', dir: -1, from: 'right', z: 180, size: 0.29, face: '' } });
    await cue({ added: true, tell: run.path === 'wall' ? '우리 뒤를 따라온 죄수 하나가 보였다. “이봐, 한 사람만 더 있으면 돼!”' : '“이봐, 좀 도와줘!” 창문으로 뒤따라 나온 사내가 달려왔다. 병동에서 내 옆 침대를 쓰던 죄수였다.' });
    await cue({ sound: 'swish', mate: { x: 500, pose: 'up', lift: 150, z: 190, face: 'shout' }, gab: { pose: 'wobble', face: 'shout' }, hit: 700, then: { mate: { x: 640, pose: 'fly' }, isamu: { x: 580, pose: 'fly', lift: 160, face: 'hurt' }, gab: { x: 380, pose: 'fly' } }, sound2: 'thud', shake: true, say: [['mate', '악!', 'shout']] });
    await cue({ isamu: { x: 600, pose: 'slump', lift: 0 }, gab: { x: 330, pose: 'slump' }, mate: { x: 820, pose: 'down' }, sound: 'crash', shake: true, say: [['gab', '앗!', 'shout'], ['isamu', '윽!', 'shout']] });
    hurt();
    await cue({ sound: 'crash', shake: true, alert: 15, beam: 600, mate: { out: 'right', pose: 'run' }, isamu: { face: 'startled' } });
    await cue({ sound: 'gun', flash: true, pop: [700, 520, '탕', 100], gab: { pose: 'wary', face: '' }, isamu: { pose: 'wary' }, tell: '총알이 벽을 때렸다! 불러온 죄수는 달아났다. 이제 젖은 옷을 던져 보는 수밖에 없다.' });
    return 's27';
  },
  async s27() {
    keep('s27'); rain(true);
    await throwShirt();
    await cue({ added: true, sound: 'slap', shake: 0.5, isamu: { wear: 'bare', pose: 'up', face: 'smile', lift: 292 }, cards: { shirt: { x: 560, y: 410, k: 0.42, z: 40 } }, tell: '담 위에 걸린 윗도리가 젖은 벽돌에 착 달라붙었다. 소매를 움켜쥐자 가브리엘이 내 발을 힘껏 밀어 올렸다.' });
    let high = await climb();
    if (high) { // 처음 들키면 스치고 이어서 오른다
      hurt();
      await cue({ sound: 'gun', flash: true, shake: true, tell: '총알이 옆구리를 스쳤다. 손을 놓을 수는 없다. 다시 위로!' });
      run.alert = 55; alertBy(0);
      high = await climb(high);
    }
    if (high) {
      await cue({ added: true, sound: 'siren', beam: 500, tell: '또다시 등 위로 불빛이 쏟아졌다. 아래에서 가브리엘이 외쳤다. “이쪽이다! 여기 한 놈 더 있다!”' });
      return 's27b';
    }
    await night('yard', { isamu: { wear: 'bare', x: 480, pose: 'reach', dir: 1, z: 130, size: 0.32, lift: 640, face: 'smile', item: null }, view: [500, 440, 0.86], beam: 180 });
    await cue({ sound: 'slap', shake: 0.5, say: [['isamu', '좋았어!', 'shout']] });
    await cue({ added: true, sound: 'swish', gab: { x: 640, pose: 'hang', dir: -1, z: 150, size: 0.32, face: 'shout', item: null }, isamu: { x: 430, face: '' }, say: [['isamu', '자, 빨리!\n서둘러!', 'shout']], tell: '담 위에 엎드려 윗도리를 아래로 늘어뜨렸다. 가브리엘이 뛰어올라 소매 끝을 붙잡았다.' });
    if (!(await haul())) {
      await cue({ added: true, sound: 'thud', gab: { pose: 'land', lift: 0 }, tell: '젖은 소매가 손에서 미끄러졌다. “다시 잡아!” 가브리엘은 다가오는 불빛을 보더니 고개를 저었다.' });
      return 's27b';
    }
    await night('slum', { isamu: { wear: 'bare', x: 620, pose: 'fly', dir: 1, z: 190, size: 0.54, lift: 520, face: 'shout', item: null }, gab: { x: 340, pose: 'fly', dir: 1, z: 170, size: 0.54, lift: 560, face: 'shout', item: null } });
    await cue({ sound: 'swish', hit: 120, then: { isamu: { pose: 'land', face: '', fast: true }, gab: { pose: 'land', face: '', fast: true } }, sound2: 'thud', shake: true, tell: '둘은 나란히 담 밖으로 뛰어내렸다. 젖은 땅이 발바닥을 때렸다. 바깥이다.' });
    return 's43';
  },
  // 가브리엘이 시간을 벌어 준다
  async s27b() {
    run.ally = false;
    await night('yard', { gab: { x: 400, pose: 'point', dir: 1, z: 170, size: 0.54, face: 'shout', item: null } });
    await cue({ shake: true, say: [['gab', '먼저 가, 형제!\n내가 시간을 벌지!', 'shout']] });
    await cue({ added: true, sound: 'steps', beam: 640, gab: { x: 640, pose: 'run', pace: 330, face: '' }, hit: 900, then: { guard: { x: 150, pose: 'run', dir: 1, from: 'left', pace: 420, z: 200 } }, sound2: 'siren', tell: '가브리엘이 불빛 속으로 뛰어들었다. 간수들이 그를 쫓는 사이 나는 담 꼭대기에 다리를 걸쳤다.' });
    await night('slum', { isamu: { wear: 'bare', x: 460, pose: 'fly', dir: 1, z: 190, size: 0.54, lift: 520, face: '', item: null } });
    await cue({ sound: 'thud', hit: 120, then: { isamu: { pose: 'land', fast: true } }, sound2: 'thunder', flash: true, tell: '나는 혼자 담 밖으로 떨어졌다.' });
    return 's43';
  },
  async s43() {
    rain(true);
    const both = run.ally;
    await night('slum', { isamu: { wear: 'bare', x: both ? 420 : 520, pose: 'wary', dir: 1, z: 190, size: 0.54, face: '', item: null }, ...(both ? { gab: { x: 170, pose: 'wary', dir: 1, z: 160, size: 0.54, face: '', item: null } } : {}) });
    await cue({ sound: 'steps', tell: '담 너머는 미로 같은 빈민가였다. 날이 밝으면 끝장이다.' });
    if (both) {
      await cue({ added: true, gab: { x: 760, dir: -1, pose: 'offer', pace: 420, face: 'smile' }, isamu: { wear: '' }, tell: '“이거, 네 거잖아.” 가브리엘이 담을 넘을 때까지 놓지 않은 윗도리를 내밀었다. 나는 물을 짤 새도 없이 꿰입었다.' });
      await cue({ added: true, gab: { pose: 'point', dir: 1 }, say: [['isamu', '어, 어디지?']], tell: '“이쪽이야, 형제. 새벽에 화물열차가 지나가. 거기 타면 네 아버지 얘길 해 줄게.”' });
    } else await cue({ sound: 'siren', beam: 520, guard: { x: 140, pose: 'point', dir: 1, from: 'left', z: 150 }, isamu: { x: 640, face: 'startled' }, say: [['guard', '찾았다!', 'shout']], tell: '사이렌이 골목 끝까지 따라왔다. 담 안쪽에서는 아직도 가브리엘의 이름을 부르는 고함이 들린다.' });
    return report(run.ally ? '둘이 넘었다' : '혼자 넘었다', [
      ['가브리엘', run.ally ? '함께 담을 넘었다' : '나를 보내고 남았다'],
      ['지나온 길', ROUTES[run.path]],
    ], [`다음 장: ${run.ally ? '도망자' : '여덟 밤'}.`],
    Object.keys(ROUTES), ['photo', 'ledger'], onward(4, run.ally ? 'd1' : 'e1'), ['2장부터 다시', () => startFresh('c2')]);
  },
};
