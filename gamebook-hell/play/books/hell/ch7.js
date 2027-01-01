// 7장 「바다」, 종이 인형극. 줄거리, 갈림길, 저장하는 값은 play-ch7.js와 같다.
import { run, rain, alertBy, hurt, onward, ask, keep, report, finale, route } from '../../engine/core.js';
import { scene, cue, dolls } from '../../engine/stage.js';
import { woodChair } from './props.js';
import { sail } from './games.js';

/** 이 장에서 쓰는 인형과 종이 */
export const ART = 'isamu priest officer tee dad gab alice cort soldier soldierS raft raftS chaser rock fin drum can ship uniform fishnews net rack calendar bag ledger news cart woodchair hug piggy rocks sea beach village street lounge cabin station reeds';

const ROUTES = { kept: '장부를 지켰다', thrown: '장부를 바다에 던졌다', bare: '처음부터 빈손이었다' };
const crew = () => 1 + !run.flags.left + !!run.flags.pair;
const I = { x: 300, pose: 'stand', dir: 1, z: 190, face: '', item: null, lift: 0 }, D = { x: 640, pose: 'sad', dir: -1, z: 160, face: '', item: null, lift: 0 }, G = { x: 830, pose: 'stand', dir: -1, z: 130, face: '', item: null, lift: 0 };
const with1 = (o = {}) => ({ isamu: { ...I, ...o.isamu }, ...(run.flags.left ? {} : { dad: { ...D, ...o.dad } }), ...(run.flags.pair ? { gab: { ...G, ...o.gab } } : {}) });
// 뗏목 그림마다 갑판의 높이가 다르다. 앉은 인형의 엉덩이가 갑판에 닿게 띄운다.
const deck = () => run.flags.drum === false ? 199 : 226;
const afloat = (hero = {}) => {
  const small = run.flags.drum === false, lift = deck(), side = small ? 170 : 190;
  const seat = { pose: 'seated', size: 0.4, lift };
  return scene('sea', { light: 'night', ...with1({
    isamu: { ...seat, x: crew() === 1 ? 480 : 520 - side, z: 176, ...hero },
    dad: { ...seat, x: 520 + side, z: 170 },
    gab: { ...seat, x: run.flags.left ? 520 + side : 532, z: 164, lift: lift + 14 },
  }), cards: { [small ? 'raftS' : 'raft']: { x: 520, y: 1000, k: 1.35, z: 180 } } });
};

export const scenes = {
  async h1() {
    keep('h1'); rain(false);
    const { uniform, harbor, left, pair, clean } = run.flags;
    await scene('rocks', { light: 'night',
      ...(pair ? { gab: { ...G, x: 210, dir: 1, pose: 'run', from: 'left', pace: 260 } } : {}),
      ...(left ? { isamu: { ...I, x: 560, pose: 'run', from: 'left', pace: 380 } }
        : { cards: { piggy: { x: 330, y: 1010, k: 1, z: 180 } } }),
    });
    await cue({ added: !!uniform, sound: 'steps', ...(!left ? { cards: { piggy: { x: 620, speed: 0.8, hop: 10 } } } : {}), tell: uniform
      ? `${clean ? '세탁선은 아직 부두에 매여 있었다.' : '자루가 찢어질 때 챙긴 군복은 무사했다.'} 비상벨이 울리자 간수들이 배로 몰려갔다. 나는 바위 해안으로 방향을 틀었다.`
      : `담 밖은 바위투성이 해안이다. 뒤에서 개 짖는 소리가 들린다.${left ? ' 돌아보지 않으려고 이를 악물었다.' : ''}` });
    await cue({ added: true, sound: 'thunder', ...(left ? { isamu: { pose: 'wary' } } : {}), tell: '본토까지 2킬로미터. 헤엄쳐 볼까 하는 사이 발밑에 뜬 나뭇조각이 벌써 방파제 끝까지 떠밀려 갔다.' });
    if (!uniform) {
      const go = await ask({ text: `항구 끝에 오두막 창고가 보인다. ${harbor ? '군복을 숨겨 둔 곳이다. ' : '무엇이 있을지는 모른다. '}들르면 그만큼 추격이 가까워진다.`, names: ['창고에 들른다', '바로 물가로 간다'], late: 1 });
      if (go === 0) {
        run.flags.uniform = true; alertBy(harbor ? 8 : 20);
        await scene('rocks', { light: 'night', isamu: { ...I, x: 560, pose: 'offer', item: 'uniform' } });
        await cue({ sound: 'keys', show: ['uniform', '장교 군복'], tell: harbor ? '문 뒤의 바구니를 들추자 군복이 그대로 있었다.' : '캄캄한 선반을 한참 더듬었다. 세탁소로 갈 장교 군복이 걸려 있었다.' });
        await cue({ sound: 'steps', beam: true, isamu: { x: 380, dir: -1, pose: 'hold' }, hit: 1100, then: { isamu: { item: null, pose: 'wary' } }, tell: '군복을 기름종이에 싸서 등에 묶었다. 불빛이 부두 끝에서 흔들린다.' });
      }
    }
    return 'h2';
  },
  async h2() {
    keep('h2');
    const n = crew();
    await scene('rocks', { light: 'night', ...with1({ isamu: { x: 418 }, dad: { x: 249, dir: 1, z: 110, size: 0.5 }, gab: { x: 128, dir: 1, z: 90, size: 0.46 } }), cards: { drum: { x: 608, y: 1000, k: 0.95, z: 150 }, can_1: { x: 774, y: 1020, k: 0.57, z: 190 }, can_2: { x: 850, y: 1010, k: 0.57, z: 180 } } });
    await cue({ added: true, isamu: { pose: 'point' }, tell: run.flags.harbor
      ? '절벽 아래로 굴려 둔 세제통이 바위틈에 그대로 있었다. 옆에는 빈 드럼통과 그물, 파도에 떠밀려 온 문짝도 있었다.'
      : '파도가 밀어다 놓은 그물을 당기자 빈 세제통이 줄줄이 딸려 나왔다. 부두엔 밧줄로 묶인 드럼통과 낡은 문짝도 있었다.' });
    const pickOne = await ask({ text: `무엇을 엮어 뗏목을 만들까? 탈 사람은 ${['', '나 하나', '둘', '셋'][n]}이다.`, names: ['드럼통: 튼튼하지만 둔하다', '세제통: 가볍지만 약하다'], late: 0 });
    run.flags.drum = pickOne === 0;
    if (pickOne) await cue({ sound: 'keys', isamu: { x: 326, pose: 'give', handZ: 205 }, cards: { drum: null, can_1: null, can_2: null, raftS: { x: 650, y: 1020, k: 1.31, z: 200 } }, tell: '빈 세제통을 그물로 묶었다. 물에 띄우자 나뭇잎처럼 가볍게 돌았다.' });
    else await cue({ added: true, sound: 'thud', isamu: { x: 326, pose: 'give', handZ: 205 }, cards: { drum: null, can_1: null, can_2: null, raft: { x: 650, y: 1020, k: 1.31, z: 200 } }, tell: '드럼통 셋을 밧줄로 묶고 문짝을 얹었다. 한쪽 끝을 발로 꾹 밟았다가 떼자 금세 수면 위로 솟았다.' });
    await afloat();
    await cue({ sound: 'thunder', tell: n === 1 ? '혼자다. 노를 저을 때마다 벽 두드리던 소리가 귓가에 맴돌았다.' : `파도가 뗏목을 들었다 놓았다. ${run.flags.pair ? '가브리엘이 이를 드러내고 웃었다. “비행기보다는 낫군!”' : '아버지가 밧줄을 손목에 감았다. “내 걱정 말고 앞을 봐라.”'}` });
    rain(true);
    keep('h2sea');
    return 'h2sea';
  },
  async h2sea() {
    rain(true);
    const hits = await sail(false), limit = run.flags.drum ? 3 : 2;
    if (hits >= limit) {
      hurt();
      await afloat({ x: 305, pose: 'reach', lift: 38, z: 210, face: 'hurt' });
      await cue({ added: true, sound: 'crash', shake: true, flash: true, cards: { [run.flags.drum ? 'drum' : 'can']: { x: 760, y: 1020, k: 0.5, z: 200, up: 1, rot: 0.6, speed: 0.6, to: { x: 1150, rot: 2.4 } } }, tell: '통 하나가 떨어져 나갔다. 물에 뛰어들어 풀린 줄을 다시 조이는데, 무언가 차가운 것이 다리를 스쳤다.' });
      await afloat();
      await cue({ added: true, sound: 'swish', tell: `${run.flags.pair ? '가브리엘이 내 팔을 잡아 끌어 올렸다.' : run.flags.left ? '밧줄을 타고 간신히 기어올랐다.' : '아버지가 내민 밧줄을 붙잡고 기어올랐다.'} 숨을 돌릴 틈도 없이 등 뒤에서 엔진 소리가 났다.` });
    } else {
      await afloat();
      await cue({ sound: 'swish', tell: '섬의 불빛이 주먹만 해졌다. 절반은 왔다. 그때 뒤에서 엔진 소리가 들렸다.' });
    }
    return 'h3';
  },
  async h3() {
    keep('h3'); rain(true);
    const { book, left } = run.flags;
    await scene('sea', { light: 'night', cort: { x: 500, pose: 'point', dir: -1, z: 90, size: 0.42, lift: 250, face: 'shout', item: null }, cards: { chaser: { x: 500, y: 1010, k: 1.45, z: 130 } } });
    await cue({ sound: 'siren', shake: true, flash: true, beam: 500, tell: book
      ? '순시선이다. 뱃머리에 코르테로가 서 있다. “장부를 내놔라! 그것만 주면 못 본 걸로 하지!”'
      : '순시선이다. 뱃머리에 코르테로가 서 있다. “살아서는 못 건넌다, 호머!”' });
    if (book) {
      // 동료들 반대편, 뗏목 끝에 걸터앉아 바다 쪽으로 던진다.
      const lift = deck() - 92;
      await afloat({ x: 365, dir: -1, pose: 'chair', lift, item: 'ledger' });
      const go = await ask({ text: `저 배에 받히면 모두 가라앉는다. 장부는 다이애나를 무너뜨릴 가장 확실한 증거다.${left ? '' : ' 아버지는 아무 말 없이 나를 보고 있다.'}`, names: ['장부를 던진다', '바위 사이로 달아난다'], late: 1 });
      if (go === 0) {
        run.flags.book = false; run.flags.thrown = true; route('thrown');
        await cue({ added: true, sound: 'beat', isamu: { pose: 'toss', fast: true, lift }, hit: 350, then: { isamu: { item: null }, cards: { ledger: { x: 210, y: 520, k: 0.55, z: 230, up: 1, to: { x: -150, y: 940, rot: -4 }, speed: 1.6 } } }, sound2: 'swish', tell: '장부를 힘껏 던졌다. 불빛이 그쪽으로 돌아갔다. 코르테로가 찢어진 기름종이만 건져 올리는 사이 뗏목은 모래톱에 닿았다.' });
        return 'h4';
      }
    }
    keep('h3run');
    return 'h3run';
  },
  async h3run() {
    rain(true);
    const hits = await sail(true), { book } = run.flags;
    route(book ? 'kept' : 'bare');
    if (hits >= (run.flags.drum ? 3 : 2)) {
      hurt();
      await scene('beach', { light: 'night', isamu: { ...I, x: 460, pose: 'wobble', lift: -90, face: 'hurt' }, cards: { [run.flags.drum ? 'drum' : 'can']: { x: 760, y: 1010, k: 0.8, z: 120, rot: 0.5 } } });
      await cue({ sound: 'crash', shake: true, flash: true, tell: `뗏목이 부서졌다. 하지만 발이 바닥에 닿았다. 코르테로의 배도 암초에 걸려 멈춰 섰다. ${book ? '장부는 기름종이 덕에 가장자리만 젖었다.' : '욕설이 파도에 묻혔다.'}`, clue: book ? 'book' : '' });
      if (crew() > 1) await cue({ added: true, tell: run.flags.left
        ? '“여기 발이 닿아, 형제!” 바위 뒤에서 가브리엘이 손을 흔들었다.'
        : `물 위로 밧줄이 팽팽하게 당겨졌다. ${run.flags.pair ? '가브리엘과 함께' : '두 발로 바닥을 버티고'} 줄 끝을 붙든 아버지를 모래톱까지 끌어 올렸다.` });
    } else {
      await scene('sea', { light: 'night', cort: { x: 540, pose: 'choke', dir: -1, z: 90, size: 0.4, lift: 240, face: 'shout', item: null }, cards: { chaser: { x: 520, y: 990, k: 1.35, z: 130, rot: -0.12 }, rock: { x: 330, y: 1030, k: 1.2, z: 190 } } });
      await cue({ sound: 'crash', shake: true, tell: `쿵. 순시선이 암초에 올라탔다. 코르테로의 욕설이 파도에 묻혔다.${book ? ' 장부는 젖지 않았다.' : ''}`, clue: book ? 'book' : '' });
    }
    return 'h4';
  },
  async h4() {
    keep('h4'); rain(false);
    const { thrown, left, pair } = run.flags;
    const n = crew(), rest = { pose: 'floor', face: 'smile', size: n === 3 ? 0.46 : 0.54 };
    await scene('beach', { light: 'dusk', ...with1({
      isamu: n === 1 ? { x: 330, pose: 'slump' } : { ...rest, x: n === 3 ? 158 : 205 },
      dad: { ...rest, x: n === 3 ? 610 : 760 },
      gab: { ...rest, pose: 'seated', x: n === 3 ? 830 : 760 },
    }) });
    if (n === 1) await cue({ sound: 'swish', tell: '바다를 건넜다. 나 혼자서.' });
    else await cue({ sound: 'swish', tell: '바다를 건넜다. 살아서, 함께.' });
    if (left) await cue({ added: true, sound: 'beat', isamu: { face: '' }, tell: '주저앉은 채 모래에 8을 썼다. 파도가 숫자를 지우기 전에 일어섰다. 아버지께 돌아오겠다고 약속했다.' });
    if (thrown && !left) {
      await cue({ sound: 'beat', dad: { pose: 'give' }, isamu: { face: '' }, tell: `서명이 든 장부는 가라앉았다. 젖은 모래 위에 누워 아버지가 말했다. “종이는 또 만들면 된다. 너는 못 만들어.”${pair ? ' 가브리엘이 하늘을 보고 웃었다.' : ''}` });
      if (run.flags.proof) await cue({ added: true, sound: 'swish', isamu: { pose: 'give' }, tell: '“앨리스가 미술관 장부를 베껴 뒀어요.” “그럼 그걸로 따져 물어라. 창고에서 사라진 물건이 다 어디로 갔느냐고.”' });
      const go = await ask({ text: '장부 없이 다이애나와 맞설 수 있을까? 이대로 이름을 바꾸고 사라질 수도 있다.', names: ['조용히 살기로 한다', '그래도 미술관으로 간다'], calmly: true });
      if (go === 0) return 'h4end';
    }
    await cue({ added: true, tell: run.flags.spot
      ? '부두 너머로 기차가 기적을 울렸다. 세탁선이 돌아오는 날이면 저 역에서 기다리겠다던 앨리스의 말이 떠올랐다.'
      : '마을 입구에 검문소가 보였다. 그 너머로 기차가 기적을 울렸다. 항구로 가는 첫차를 타려면 저 길을 지나야 한다.' });
    if (n > 1) {
      await scene('village', { light: 'dusk', isamu: { ...I, x: 240, pose: 'wary' }, cards: { cart: { x: 645, y: 1010, k: 0.9, z: 100 } } });
      await cue({ added: true, sound: 'steps', tell: `역전 장터로 가는 짐수레가 있었다. ${left ? '가브리엘을' : pair ? '아버지와 가브리엘을' : '아버지를'} 짚더미에 숨겼다. 역 앞에서 다시 만나기로 하고 혼자 큰길로 나섰다.` });
    }
    return 'h5';
  },
  // 엔딩 3
  async h4end() {
    const { pair } = run.flags;
    await scene('village', { light: 'day', isamu: { ...I, x: 190, wear: 'tee', pose: 'give', face: 'smile' }, dad: { ...D, x: 690, pose: 'floor', dir: 1 }, cards: { net: { x: 420, y: 1040, k: 1.1, z: 230 } } });
    await cue({ added: true, sound: 'swish', tell: '새벽에 그물을 걷으러 나온 노인이 우리를 태워 주었다. “남쪽까지 가는데, 뱃삯은 일로 갚을 텐가?” 나는 그날 처음으로 그물 깁는 법을 배웠다.' });
    await cue({ added: true, tell: '그렇게 남쪽 어촌에 눌러앉았다. 마을 사람들은 우리를 성 대신 새로 얻은 배 이름으로 불렀다. 앨리스에게만 그 이름을 적어 보냈다.' });
    await scene('village', { light: 'dusk', isamu: { ...I, x: 170, wear: 'tee', face: 'smile' }, dad: { ...D, x: 520, pose: 'offer', face: 'smile', item: 'news' }, ...(pair ? { gab: { ...G, x: 790, pose: 'cross', face: 'smile' } } : { alice: { ...G, x: 790, face: 'smile' } }) });
    await cue({ sound: 'swish', tell: `${pair ? '저녁이면 가브리엘이 고친 배에서 엔진 소리가 난다.' : '여름이면 안경 쓴 손님이 가방을 들고 찾아온다. 앨리스다.'} 신문에는 다이애나의 미술관이 상을 받았다는 기사가 실렸다.` });
    await cue({ sound: 'swish', dad: { item: null }, show: 'fishnews', tell: '아버지는 신문지로 생선을 쌌다.' });
    await cue({ sound: 'win', light: 'day', dad: { item: null, pose: 'stand', dir: 1 }, tell: '바다가 가져간 것과 돌려준 것을 헤아려 본다. 나는 이 셈이 마음에 든다.' });
    return finale(3, [['아버지', '날마다 바다를 본다'], [pair ? '가브리엘' : '앨리스', pair ? '배를 고친다' : '여름마다 온다'], ['장부', '바다 밑에 있다']], '모두 살았다. 다만 다이애나도 그대로다. 마지막 갈림길로 돌아가면 다른 길을 고를 수 있다.');
  },
  // 비상선
  async h5() {
    keep('h5');
    let priest = false;
    if (!run.flags.uniform) {
      await scene('street', { light: 'dusk', isamu: { ...I, x: 280, pose: 'wary', from: 'left', pace: 260 }, cards: { rack: { x: 700, y: 985, k: 0.95, z: 60 } } });
      await cue({ sound: 'steps', tell: '동트기 전의 마을. 문이 열린 세탁소가 있다. 옷걸이에 옷 두 벌.' });
      await cue({ sound: 'beat', show: 'calendar', tell: '벽에는 성 베드로 성당의 달력이 걸려 있다. “새벽 미사 여섯 시”.' });
      priest = (await ask({ text: '죄수복을 벗어야 한다.', names: ['사제의 옷', '장교의 옷'], late: 1 })) === 0;
    }
    if (priest) {
      await scene('street', { light: 'day', isamu: { ...I, x: 330, wear: 'priest', from: 'left', pace: 220 } });
      await cue({ sound: 'swish', tell: '검은 옷이 몸에 꼭 맞았다. 큰길에는 이미 비상선이 쳐져 있다.' });
      await scene('street', { light: 'day', isamu: { ...I, x: 250, wear: 'priest' }, cards: { soldier: { x: 730, y: 1010, k: 1, z: 150 } } });
      await cue({ sound: 'keys', say: [['soldier', '거기 서!', 'shout'], ['soldier', '어딜 가는 거냐?']] });
      await cue({ isamu: { pose: 'hold' }, say: [['soldier', '못 보던\n얼굴인데.'], ['isamu', '성당으로\n돌아가는\n길이오.']] });
      const right = await ask({ text: '“그 성당 새벽 미사가 몇 시요?” 군인이 물었다.', names: ['다섯 시', '여섯 시', '일곱 시'], late: 0 });
      if (right === 1) {
        await cue({ sound: 'beat', cards: { soldier: null, soldierS: { x: 760, y: 1010, k: 1, z: 140 } }, isamu: { x: 480, pose: 'wary', pace: 110 }, tell: '나는 성호를 그었다. “늦으시겠습니다, 신부님.” 군인이 총을 내렸다. 나는 천천히 걸었다. 뛰지 않으려고 온 힘을 다했다.' });
      } else { hurt(); await cue({ sound: 'beat', hit: 350, then: { isamu: { x: 520, pose: 'push', face: 'shout' }, cards: { soldier: { x: 860, rot: 0.5 } } }, sound2: 'crash', shake: true, flash: true, alert: 20, tell: '총구가 올라왔다. 나는 군인을 밀치고 골목으로 뛰었다. 담 세 개를 넘고서야 발소리가 멎었다.' }); }
    } else {
      await scene('street', { light: 'day', isamu: { ...I, x: 330, wear: 'officer', from: 'left', pace: 220 } });
      await cue({ sound: 'swish', tell: '단추를 끝까지 채우고 모자를 눌러썼다. 큰길에는 이미 비상선이 쳐져 있다.' });
      await scene('street', { light: 'day', isamu: { ...I, x: 270, wear: 'officer', pose: 'wary' }, cards: { soldierS: { x: 740, y: 1010, k: 1, z: 150 } } });
      await cue({ sound: 'steps', sound2: 'swish', hit: 400, isamu: { x: 330, pace: 90 }, tell: '군인이 차렷하고 경례를 했다. 나는 걸음을 늦추지 않았다.' });
      await cue({ isamu: { pose: 'point' }, say: [['isamu', '확실하게\n감시하도록.'], ['soldierS', '아, 예.\n중위님.']] });
    }
    return 'h6';
  },
  async h6() {
    // h5에서 검문을 통과한 차림 그대로 열차에 오른다.
    const { watched, proof, pair, left, spot } = run.flags, wear = dolls.get('isamu').wear;
    await scene('station', { light: 'day', isamu: { ...I, x: 270, wear, pose: 'wary', from: 'left', pace: 230 }, cards: crew() > 1 ? { cart: { x: 645, y: 1010, k: 0.9, z: 100 } } : {} });
    await cue({ sound: 'swish', tell: crew() === 1 ? '역 앞이다. 혼자 걷는 길이 이렇게 길 줄 몰랐다.' : `역 앞이다. ${[pair && '가브리엘', !left && '아버지'].filter(Boolean).join('과 ')}${left ? '은' : '는'} 짐수레의 짚더미 속에 누워 있다.` });
    await scene('lounge', { light: 'day', alice: { x: 660, pose: proof ? 'lap' : 'chairsad', dir: -1, z: 120, face: '', item: proof ? 'bag' : null } });
    await cue({ added: true, tell: watched ? '추방당했던 앨리스가 긴 의자에 앉아 있었다. 다른 이름의 여권으로 돌아온 뒤, 항구로 가는 유일한 역에서 매일 첫차를 기다렸다고 했다.'
      : proof ? '긴 의자에 앨리스가 앉아 있다. 미술관 장부 사본이 든 가방을 꼭 안고 있다. “밤새 검문소가 늘길래 여기로 오면 만날 것 같았어요.”'
      : spot ? '긴 의자에 앨리스가 앉아 있다. 약속대로 세탁선이 돌아오는 날마다 이 자리를 지켰다고 했다.'
      : '긴 의자에 앨리스가 앉아 있다. “라디오에서 지옥섬에 탈옥수가 생겼대요. 항구로 가는 기차는 다 여길 지나니까…”' });
    await cue({ sound: 'steps', isamu: { ...I, x: 270, wear, from: 'left', pose: 'offer', face: 'smile' }, alice: { x: 520, pose: 'offer', face: 'smile', item: null }, hit: 600, sound2: 'win', tell: '둘 다 한참 동안 말을 하지 못했다.' });
    await cue({ added: true, sound: 'beat', isamu: { face: '' }, alice: { face: 'startled' }, tell: left
      ? '“앨리스, 아버지가 살아 계셔. 아직 섬에 계셔.” 내 손을 잡은 앨리스가 고개를 끄덕였다. “그럼 우선 그분이 살아 계시다는 걸 세상에 알려요.”'
      : '“저기 수레 옆을 봐.” 창밖에서 아버지가 손을 들어 보이셨다. 앨리스가 유리창에 두 손을 댔다. “이사장님…!”' });
    if (spot && !pair) await cue({ added: true, tell: '“가브리엘은?” “건너편 승강장에 있어요. 절 따라다니던 사내들을 반대편 기차로 유인하겠대요.”' });
    if (crew() > 1) await cue({ added: true, sound: 'steps', tell: `차장이 등을 돌린 틈에 ${left ? '가브리엘이' : pair ? '가브리엘이 아버지를 업고' : '내가 아버지를 업고'} 짐칸에 올랐다. 종점에서 만나기로 하고 앨리스와 객실로 갔다.` });
    const isamu = { ...I, x: 218, wear, pose: 'chair' }, alice = { x: 778, pose: 'chair', dir: -1, z: 170, face: '', item: 'news' };
    await scene('cabin', { light: 'dusk', isamu, alice, cards: { woodchair: woodChair(isamu), woodchair_2: woodChair(alice) } });
    await cue({ sound: 'swish', tell: '열차가 움직이자 앨리스가 신문을 펼쳤다. “오늘 밤 미술관에서 경매가 열려요. 다이애나가 소장품을 모두 팔고 떠나려는 거예요.”' });
    await cue({ added: true, sound: 'beat', alice: { pose: 'chairpoint' }, tell: '“미국까지 무슨 수로…” 앨리스가 광고 맨 아래를 짚었다. 호머 미술관 항구 분관. 종점에서 걸어서 십 분 거리였다.' });
    if (wear === 'priest') await cue({ added: true, sound: 'swish', alice: { pose: 'chairpoint', item: 'uniform' }, tell: '“분관 경비대에 보낼 옷을 한 벌 빼뒀어요.” 앨리스가 가방에서 장교 군복을 꺼냈다. “이제 갈아입으시죠, 신부님.”' });
    return ending();
  },
};

/** 7장을 마친 화면 */
function ending() {
  const { left, book, thrown, pair } = run.flags;
  return report('바다', [
    ['장부', book ? '지켜 냈다' : thrown ? '바다에 던졌다' : '섬에 남겨 두었다'],
    ['함께 건넌 사람', [!left && '아버지', pair && '가브리엘'].filter(Boolean).join(', ') || '아무도 없다'],
  ], ['다음 장: 호머 미술관. 이제 마지막이다.'], Object.keys(ROUTES), ['book'], onward(8, 'i1'));
}
