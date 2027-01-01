// 1장 「함정」, 종이 인형극. 줄거리, 갈림길, 저장하는 값은 play-ch1.js와 같다.
import { run, rain, alertBy, hurt, ask, keep, report, onward, route } from '../../engine/core.js';
import { scene, cue } from '../../engine/stage.js';
import { woodChair } from './props.js';
import { identikit, findLie, stayAwake } from './games.js';

/** 이 장에서 쓰는 인형과 종이 */
export const ART = 'isamu suit tee det1 det2 alice guard baton father diana dianaT vendor vendorS chief chiefD envoy envoyS lawyer judge pFather pMother pElder clay tablet report cuffs phone sealed lamp1 table woodchair stall vitrine van patrol tourists digA digC mug1 mug2 mug3 mug4 money bunk bars sofa trunk coke claysole evidence plane sea museum store dig market hotel police hall trial castle wall gate';

const ROUTES = { hold: '끝까지 버텼다', sign: '진술서에 서명했다', bluff: '거짓 자백으로 떠보았다' };
// 상판은 y 729~767이다. 스탠드 받침과 서류도 상판과 같은 깊이에서 움직인다.
const TABLE = { table: { x: 500, y: 1035, k: 1, z: 230 }, lamp1: { x: 700, y: 767, k: 0.69, z: 231, flip: -1, support: 'table' } };
/* 호텔 방: 왼쪽에 소파, 문 오른쪽에 전화 */
const ON_SOFA = { x: 335, y: 831, k: 0.62, z: 61, up: 1 };
const ROOM = { sofa: { x: 270, y: 985, k: 0.95, z: 60 }, phone: { x: 730, y: 690, k: 0.55, z: 10 } };
/* 취조실: 이사무는 왼쪽에 앉고 형사 둘이 오른쪽에 선다 */
const SEAT = { x: 240, handZ: 232, pose: 'chair', dir: 1, z: 150, wear: 'tee', face: '', item: null };
const D1 = { x: 640, pose: 'stand', dir: -1, z: 140, face: '', item: null }, D2 = { x: 850, pose: 'cross', dir: -1, z: 110, face: '', item: null };
const quiz = ({ isamu = SEAT, det1 = D1, det2 = D2 } = {}, cards = {}) => scene('police', {
  light: 'lamp', isamu, det1, det2, cards: { woodchair: woodChair(isamu), ...TABLE, ...cards },
});
const signing = () => quiz({ isamu: { ...SEAT, pose: 'write', item: 'pen' }, det1: { ...D1, x: 660 } }, { report: { x: 495, y: 766, k: 0.9, scaleY: 0.15, z: 231, support: 'table' } });
const JAIL = { bunk: { x: 720, y: 935, k: 0.66, z: 20 } };

export const scenes = {
  async c1() {
    keep('c1'); rain(false);
    const hall = { vitrine: { x: 730, y: 975, k: 0.9, z: 60 } };
    await scene('museum', { light: 'day', cards: hall });
    await cue({ tell: '여름, 호머 미술관.' });
    await cue({ added: true, sound: 'steps', isamu: { wear: 'suit', x: 300, pose: 'stand', dir: 1, from: 'left', pace: 330, z: 190 }, tell: '나는 이곳에서 자랐다. 대학에서 고미술을 공부한 뒤, 이곳에 연구원으로 돌아왔다.' });
    await cue({ isamu: { pose: 'offer', face: 'smile' }, say: [['isamu', '난 이사무 호머. 미국인\n아버지와 일본인 어머니\n사이에서 태어났다.']] });
    await scene('museum', { light: 'day', cards: { pFather: { x: 500, y: 780, k: 1, z: 30 }, pElder: { x: 200, y: 720, k: 0.66, z: 10 }, pMother: { x: 800, y: 720, k: 0.66, z: 10 } } });
    await cue({ tell: '아버지 사뮤엘은 몇 개 회사의 중역과 미술관의 이사장을 맡고 있다. 어머니는 내가 15살일 때 돌아가셨다.' });
    await scene('store', { light: 'night', cards: { father: { x: 420, y: 1000, k: 1, z: 140 } } });
    await cue({ added: true, sound: 'beat', tell: '내가 미술관에 출근하기 시작할 무렵, 아버지는 밤마다 수장고에 혼자 남아 계셨다. 무엇을 찾는지는 말씀해 주지 않으셨다.' });
    await cue({ added: true, sound: 'steps', cards: { father: { x: 250, k: 0.92 }, diana: { x: 760, y: 1010, k: 1.02, z: 190 } }, tell: '아버지는 어머니가 돌아가신 뒤 다이애나와 재혼하셨다. 새어머니가 내게 따뜻한 말을 건넨 적은 한 번도 없었다.' });
    await cue({ sound: 'beat', cards: { father: { x: -260 } }, tell: '다이애나는 아버지가 수장고에서 나올 때마다 복도에 서 있었다.' });
    await scene('museum', { light: 'day', isamu: { wear: 'suit', x: 270, pose: 'stand', dir: 1, z: 190, face: '' }, alice: { x: 700, pose: 'offer', dir: -1, z: 170, face: 'smile', from: 'right' } });
    await cue({ sound: 'steps', say: [['alice', '마야의 예술엔\n독특한 품격이\n있네요.']], tell: '조수 앨리스. 마야 숫자를 나보다 빨리 읽는 사람이다.' });
    await cue({ alice: { pose: 'stand', face: '' }, isamu: { pose: 'offer' }, say: [['isamu', '그래. 게다가 마야의\n문화엔 수수께끼가\n많지.']] });
    await cue({ sound: 'beat', isamu: { pose: 'hold' }, alice: { pose: 'point' }, show: 'tablet', tell: '마야 사람들은 점 하나로 1을, 막대 하나로 5를 적었다. 막대 하나에 점 셋이면 8. 아버지가 가장 좋아하는 숫자였다.' });
    await cue({ added: true, alice: { pose: 'stand', face: 'smile' }, isamu: { face: 'smile' }, tell: '앨리스가 쪽지에 그렇게 적어 오면 여덟 시에 만나자는 뜻이었다. 나도 그 옆에 막대 하나와 점 셋을 그려 돌려주곤 했다.' });
    await cue({ added: true, alice: { pose: 'point', face: '' }, isamu: { pose: 'stand', face: '' }, tell: '“여기서 글이 끊겨요.” 앨리스가 발굴단에서 보내온 탁본 끝을 짚었다. “나머지는 내가 직접 가서 베껴 올게.”' });
    await scene('dig', { light: 'day', isamu: { wear: 'tee', x: 300, pose: 'stand', dir: 1, z: 200, from: 'left', pace: 300, face: '' }, cards: { digA: { x: 610, y: 930, k: 0.72, z: 30, flip: -1 }, digC: { x: 850, y: 955, k: 0.72, z: 45 } } });
    await cue({ added: true, sound: 'steps', tell: '탁본이 온 곳은 유카탄 반도 정글 속의 마야 유적이었다. 나는 C 유적 발굴단에 합류했다. 딱 한 해만 있을 작정이었다.' });
    await cue({ added: true, isamu: { face: 'smile', pose: 'up' }, tell: '한 줄을 다 읽고 나면 그 아래서 또 한 줄이 나왔다. 돌아갈 날이 다가오자 나는 발굴단에 한 해 더 남기로 했다.' });
    await scene('sea', { light: 'dusk', cards: { plane: { x: 860, y: 330, k: 0.55, z: 20, up: 1 } } });
    await cue({ added: true, sound: 'thunder', cards: { plane: { x: 330, y: 760, rot: -0.5, speed: 1.3 } }, hit: 2300, then: { cards: { plane: null } }, sound2: 'crash', shake: true, flash: true, tell: '그 무렵 아버지의 비행기가 바다에 떨어졌다. 그 소식은 내게 닿지 않았다. 집에서 장례를 치르던 날에도 나는 아버지께 편지를 쓰고 있었다.' });
    return 'c1market';
  },
  async c1market() {
    keep('c1market'); rain(false);
    const shop = { stall: { x: 690, y: 975, k: 1, z: 40 } };
    await scene('market', { light: 'day', isamu: { wear: 'tee', x: 180, pose: 'stand', dir: 1, z: 190, from: 'left', pace: 260, face: '' }, cards: { ...shop, tourists: { x: 400, y: 930, k: 0.7, z: 20 } } });
    await cue({ added: true, sound: 'steps', tell: '두 달째 답장이 없었다. 정글에선 편지가 그쯤 늦는 일도 흔했다. 모처럼 시내에 나와 아버지께 부칠 선물을 찾다가 광장의 노점 앞에 멈춰 섰다.' });
    await scene('market', { light: 'day', isamu: { wear: 'tee', x: 260, pose: 'stand', dir: 1, z: 190, face: '' }, cards: { ...shop, vendor: { x: 700, y: 1000, k: 1, z: 160, flip: -1 } } });
    await cue({ sound: 'swish', say: [['vendor', '손님, 선물로\n하나 어때요?']] });
    await cue({ isamu: { pose: 'offer' }, show: 'clay', tell: '조잡한 기념품 사이에 하나, 손때가 다른 흙인형이 섞여 있다.' });
    const pick = await ask({ text: '흥정하기 전에 무엇을 할까?', names: ['흙인형을 살펴본다', '노점상과 이야기한다'], calmly: true });
    if (pick === 0) {
      run.flags.doll = true;
      await cue({ sound: 'keys', isamu: { pose: 'hold', item: 'clay', via: [640, 620], face: 'startled' }, say: [['isamu', '안에서 뭔가\n바스락거린다.']] });
      await cue({ sound: 'beat', show: 'claysole', tell: '발바닥에는 막대 하나와 점 셋이 새겨져 있다. 8. 누군가 나중에 새긴 자국이다.' });
    } else {
      run.flags.face = true;
      await cue({ added: true, cards: { vendor: { x: 640, y: 1090, k: 1.3 } }, tell: '“이것도 직접 만드셨나요?” “그럼요. 어제 가마에서 꺼냈습죠!” 노점상이 얼굴을 바짝 들이밀었다.' });
      await cue({ tell: '짙게 그늘진 큰 눈, 뭉툭한 코, 이를 다 드러낸 웃음. 한번 보면 잊기 힘든 얼굴이다.' });
    }
    await cue({ added: true, isamu: { face: '' }, tell: '“5달러만 주쇼.” 나는 주머니에서 잔돈을 꺼내 세어 보았다. “2달러면 사겠는데요.”' });
    await cue({ sound: 'swish', isamu: { pose: 'stand', item: null, face: '' }, cards: { vendor: { x: 700, y: 1000, k: 1 } }, say: [['vendor', '2달러로\n깎아드립죠.']] });
    await cue({ sound: 'swish', isamu: { pose: 'offer', item: 'money', x: 330 }, hit: 1000, sound2: 'swish', then: { isamu: { item: null }, cards: { money: { x: 450, y: 740, k: 0.62, z: 230, up: 1, speed: 5, to: { x: 640, y: 700 } } }, hit: 700, sound2: 'thud', pop: [500, 300, '댕', 90], then: { cards: { money: null }, isamu: { pose: 'hold', item: 'clay', via: [640, 620] } } }, tell: '돈을 건네는 순간, 광장의 성당에서 종이 네 번 울렸다.' });
    return 'c1hotel';
  },
  async c1hotel() {
    keep('c1hotel');
    await scene('hotel', { light: 'dusk', isamu: { wear: 'tee', x: 290, pose: 'chair', dir: 1, z: 180, item: 'clay', face: '' }, cards: ROOM });
    await cue({ added: true, tell: run.flags.face
      ? '호텔 방에서 인형을 다시 살폈다. 어제 구웠다던 인형의 등이 오랜 손때로 반질반질했다.'
      : '호텔 방에서 인형을 다시 살폈다. 발바닥에 새긴 금은 날카로운데, 등은 오랜 세월 손때가 묻어 반질반질했다.' });
    await cue({ say: [['isamu', '어떻게 봐도\n진짜 같은걸…']] });
    await cue({ added: true, isamu: { face: 'startled' }, tell: '내일 발굴단장에게 보여 주려고 인형을 싸다가 손이 멎었다. 분명히 잠가 두고 나간 트렁크가 조금 벌어져 있었다.' });
    await cue({ sound: 'crash', shake: true, alert: 10, isamu: { pose: 'wary', face: 'startled' }, say: [[[760, 420], '경찰이다!\n열어!', 'shout', '경찰']] });
    const pick = await ask({ text: '문이 부서지기 직전이다. 몇 초밖에 없다!', names: ['흙인형을 숨긴다', '앨리스에게 전화한다'], late: 0 });
    if (pick === 1) {
      run.flags.alice = true;
      await cue({ sound: 'keys', isamu: { x: 560, pose: 'phone', item: 'handset', face: 'shout' }, cards: { clay: ON_SOFA }, say: [['isamu', '앨리스!\n경찰이 왔어!', 'shout']], tell: '“이사무? 거기 무슨 일이…” 거기까지였다. 그래도 앨리스는 들었다.' });
    } else await cue({ sound: 'steps', isamu: { x: 640, pose: 'crouch', dir: -1 }, hit: 1100, then: { isamu: { item: null }, cards: { clay: { x: 470, y: 990, k: 0.62, z: 50, rot: -1.5, up: 1, speed: 3.2, to: { x: 300 } } } }, sound2: 'swish', tell: '흙인형을 소파 밑으로 밀어 넣었다.' });
    await scene('hotel', { light: 'dusk', isamu: { wear: 'tee', x: 215, pose: 'choke', dir: 1, z: 180, item: null, face: 'startled' }, cards: { ...ROOM, clay: pick === 0 ? { x: 330, y: 990, k: 0.62, z: 50, rot: -1.5, up: 1 } : ON_SOFA, chief: { x: 585, y: 1010, k: 0.91, z: 150 } }, guard: { x: 805, pose: 'wary', dir: -1, z: 100, from: 'right', face: '' } });
    await cue({ sound: 'crash', shake: true, flash: true, say: [['chief', '아무도\n움직이지 마!\n가택수색이다!', 'shout']], tell: '잠금쇠가 터져 나갔다.' });
    await cue({ say: [['chief', '유적 발굴 현장에서\n출토품을 훔쳤다는\n밀고 전화가 있었다.']] });
    const hidden = pick === 0;
    await cue({ sound: 'steps', guard: { x: hidden ? 540 : 520, pose: 'crouch', dir: -1, z: 200 }, hit: hidden ? 1300 : 1200, then: { guard: { x: 480, pose: 'offer', item: 'clay', dir: 1 }, cards: { clay: null } }, sound2: 'swish', say: [['guard', '서장님!\n도난품을\n발견했습니다!', '', '경찰']],
      ...(hidden && { alert: 8, tell: '소파 밑에 숨긴 인형은 금세 들켰다. 그런데 서장은 다른 물건은 쳐다보지도 않았다. 처음부터 흙인형만 찾고 있었다.' }) });
    await scene('hotel', { light: 'dusk', isamu: { wear: 'tee', x: 230, pose: 'offer', dir: 1, z: 190, item: null, face: 'shout' }, guard: { x: 820, pose: 'stand', dir: -1, z: 110, item: null }, cards: { ...ROOM, chiefD: { x: 545, y: 1010, k: 0.88, z: 150 } } });
    await cue({ say: [['isamu', '훔친 게 아냐!\n산 거라고!', 'shout']] });
    await cue({ sound: 'thud', guard: { x: 720, pose: 'crouch' }, isamu: { pose: 'stand', face: '' }, cards: { trunk: { x: 790, y: 1030, k: 0.75, z: 200 } }, hit: 900, then: { guard: { x: 825, pose: 'hold', z: 180, item: 'coke' } }, sound2: 'swish', say: [['guard', '녀석의 트렁크에\n이런 게...', '', '경찰']] });
    await cue({ sound: 'thunder', shake: 0.6, show: ['coke', '코카인'], say: [['chiefD', '코카인이로군.']] });
    await cue({ sound: 'crash', shake: true, flash: true, isamu: { pose: 'point', face: 'shout' }, say: [['isamu', '날조야!\n난 마약 따위 갖고\n있지 않았어!', 'shout']] });
    await cue({ sound: 'steps', guard: { x: 505, pose: 'grab', item: null, z: 140 }, cards: { chiefD: { x: 770 } }, hit: 800, sound2: 'keys', shake: true, then: { guard: { pose: 'offer', x: 525 }, isamu: { pose: 'cuffed', item: 'cuffs', face: 'hurt' } }, tell: '차가운 쇠가 손목을 물었다. “기다려! 난 아무 짓도 안 했어!”' });
    await cue({ guard: { pose: 'stand', x: 510, z: 100 }, say: [['isamu', '이러면 후회할 거야.'], ['chiefD', '흥! 웃기는군!']] });
    await scene('market', { light: 'night', cards: { patrol: { x: 700, y: 960, k: 1, z: 60 } }, isamu: { wear: 'tee', x: 330, pose: 'cuffed', item: 'cuffs', dir: 1, z: 190, face: 'hurt' }, guard: { x: 120, pose: 'push', dir: 1, z: 150, item: null } });
    await cue({ sound: 'steps', isamu: { x: 620, pace: 300 }, guard: { x: 390, pace: 300 }, hit: 1300, sound2: 'thud', then: { isamu: null, guard: { pose: 'stand' }, hit: 500, sound2: 'siren', then: { cards: { patrol: { x: 1700, speed: 1.1 } } } }, tell: '이렇게 난 체포되었다.' });
    await cue({ sound: 'beat', show: ['evidence', '증거물'], tell: '흙인형은 증거물 봉투에 담겨 어디론가 사라졌다.' });
    return 'c1police';
  },
  async c1police() {
    keep('c1police');
    await quiz();
    await cue({ sound: 'siren', tell: '경찰서 지하, 취조실.' });
    await cue({ det1: { pose: 'point' }, say: [['det1', '네가 훔쳤다는 거,\n다 알아!'], ['det2', '그 외에도 뭔가\n숨기고 있지?']] });
    await cue({ isamu: { face: 'shout' }, say: [['isamu', '아무 것도 몰라!\n난 결백해!', 'shout']] });
    await cue({ sound: 'swish', det1: { pose: 'wind', x: 650, face: 'shout' }, hit: 420, then: { det1: { pose: 'slam', x: 690, fast: true }, isamu: { face: 'startled' }, hit: 170, sound2: 'crash', shake: true, pop: [465, 720, '쾅', 110] }, tell: '주먹이 책상을 내리쳤다. “시치미 떼지 마! 물건은 어디서 났어?”' });
    await cue({ sound: 'slap', shake: true, det1: { x: 730, pose: 'stand' }, det2: { x: 470, pose: 'push', z: 145 }, isamu: { pose: 'chairback', face: 'hurt' }, say: [['isamu', '윽!']] });
    await cue({ det2: { x: 850, pose: 'cross', z: D2.z }, det1: { pose: 'stand', x: 600, face: '' }, isamu: { pose: 'chair', face: '' }, say: [['det1', '공범은 누구지?\n흑막이 있을 거\n아냐?']] });
    await cue({ isamu: { face: 'shout' }, say: [['isamu', '노점에서 샀소!\n조사해보면\n알 것 아니요!', 'shout']] });
    const miss = await findLie(quiz);
    await cue({ added: true, sound: 'crash', isamu: { pose: 'chairpoint', face: 'shout' }, det1: { face: 'uneasy' }, say: [['isamu', '난 네 시에 샀다!\n밀고는\n세 시였다며?', 'shout']], tell: '“돈을 건넬 때 성당 종이 네 번 울렸어. 한 시간 뒤에 내가 인형을 받는 걸 대체 누가 봤다는 거야?”' });
    if (!miss) alertBy(-12);
    await cue({ isamu: { pose: 'chair', face: '' }, det1: { ...(miss ? { pose: 'hold', item: 'report' } : { pose: 'cross' }), face: miss ? '' : 'uneasy' }, tell: miss ? '두 형사는 못 들은 척 서류를 넘겼다. “…노점상 얼굴이나 대 봐.”' : '두 형사가 서로를 쳐다보았다. 콧수염 형사의 목소리가 작아졌다. “…노점상 얼굴이나 대 봐.”' });
    const right = await identikit();
    if (right === 3) {
      await quiz({ det1: null, isamu: { ...SEAT, x: 180 } }, { vendorS: { x: 590, y: 1000, k: 1, z: 150 } });
      await cue({ sound: 'steps', tell: '그림을 본 형사들은 한 시간도 안 되어 노점상을 데려왔다.' });
      await cue({ say: [['vendorS', '유적의 흙인형을 훔치는\n걸 도왔습죠. 네, 네...'], ['vendorS', '그 사람에게\n부탁받아서...']] });
      await cue({ added: true, isamu: { face: 'startled' }, cards: { vendorS: { y: 1080, k: 1.25 } }, hit: 900, then: { show: ['sealed', '호머 미술관의 문장'] }, sound2: 'beat', tell: '내게서 2달러를 받은 손으로 그가 나를 가리켰다. 웃옷 안에서 지폐가 삐져나온 봉투가 보였다. 호머 미술관의 문장이 찍혀 있었다.', clue: 'envelope' });
    } else {
      await quiz();
      await cue({ sound: 'thud', shake: true, alert: 8, det1: { pose: 'point', face: 'shout' }, det2: { face: 'shout' }, say: [['det2', '헛소릴\n하다니!', 'shout'], ['det1', '우릴 얕보지 마!', 'shout']] });
      await cue({ added: true, isamu: { pose: 'chairsad' }, det1: { pose: 'stand', face: '' }, det2: { face: '' }, tell: '시장에 다녀온 형사가 빈손으로 돌아왔다. 내가 그린 얼굴과 닮은 사람은 한 명도 찾지 못했다고 했다.' });
    }
    return 'c1room';
  },
  async c1room() {
    keep('c1room');
    await quiz();
    await cue({ added: true, det1: { pose: 'cross' }, tell: run.clues.includes('envelope')
      ? '노점상이 나가자 형사는 문을 닫았다. “공범이 다 불었어. 이젠 네 차례야.”'
      : '형사가 몽타주를 구겨 버렸다. “그럼 네가 샀다는 걸 증명해 줄 사람이 하나도 없군.”' });
    await cue({ isamu: { face: 'shout' }, say: [['isamu', '난 결백해.\n변호사를\n불러줘!']] });
    await cue({ sound: 'thud', isamu: { face: '' }, det1: { pose: 'offer', item: 'report', x: 660, face: 'shout' }, show: ['report', '진술서'], say: [['det1', '진술서에\n사인하란\n말이다!', 'shout']] });
    const pick = await ask({ text: '진술서에는 하지도 않은 일이 빽빽하게 적혀 있다.', names: ['끝까지 버틴다', '서명한다', '거짓 자백으로 떠본다'], late: 0 });
    return ['c1hold', 'c1sign', 'c1bluff'][pick];
  },
  async c1hold() {
    route('hold'); run.flags.signed = false;
    const isamu = { ...SEAT, x: 420, handZ: null };
    await scene('police', { light: 'lamp', isamu, det1: { ...D1, pose: 'wind' }, cards: { woodchair: woodChair(isamu) } });
    await cue({ sound: 'swish', det1: { pose: 'swing', x: 600, face: 'shout', fast: true }, hit: 140, sound2: 'slap', shake: true, flash: true, pop: [470, 470, '퍽', 110], then: { isamu: { x: 260, pose: 'down', face: 'hurt', fast: true }, cards: { woodchair: { x: 455, y: 945, rot: -1.48 } } }, tell: '솥뚜껑 같은 손이 날아왔다. 의자째 바닥에 나뒹굴었다.' });
    hurt();
    const tired = { ...SEAT, pose: 'chairsad', face: 'hurt' }, leaning = { ...D1, x: 714, pose: 'slam' };
    await quiz({ isamu: tired, det1: leaning });
    await cue({ added: true, tell: '의자를 일으켜 나를 다시 앉혔다. 몇 시간째 고개만 떨구면 형사가 스탠드를 눈앞에 들이댔다.' });
    await cue({ say: [['det1', '자고 싶으면\n진술서에 사인해!']] });
    if (await stayAwake(() => quiz({ isamu: tired, det1: { ...leaning, face: 'shout' }, det2: null }), TABLE.lamp1)) {
      await quiz({ isamu: { ...SEAT, pose: 'chairsad' }, det1: { ...D1, x: 610, dir: 1 }, det2: { ...D2, x: 870 } });
      await cue({ tell: '얼마나 지났을까. 형사들은 내가 잠든 줄 알고 목소리를 낮추었다.' });
      await cue({ sound: 'beat', det1: { face: 'uneasy' }, det2: { pose: 'offer' }, tell: '“서장이 왜 이리 서두르지?” “미국에서 또 전화가 왔대. 그 부인이 오늘 안에 끝내라는군.”', clue: 'lady' });
    } else {
      await quiz({ isamu: { ...SEAT, pose: 'chairsad', face: 'hurt' } });
      await cue({ sound: 'thud', say: [['isamu', '부, 부탁이니...\n잠 좀 자게 해줘...']], tell: '눈앞이 캄캄해졌다. 멀리서 전화벨이 울리고, 누군가 “미국에서 온 전화”라고 말한 것 같다.' });
    }
    await scene('wall', { light: 'dusk', isamu: { wear: 'tee', x: 330, pose: 'grab', dir: 1, z: 120, face: 'shout', item: null }, guard: { x: 800, pose: 'stand', dir: -1, z: 200 }, cards: { bars: { x: 480, y: 1000, k: 1.05, z: 160 } } });
    await cue({ sound: 'crash', shake: true, say: [['isamu', '변호사를\n불러줘!', 'shout']], tell: '끝내 서명하지 않았다. 진술서의 빈칸은 그대로 남았다.' });
    return 'c1phone';
  },
  async c1sign() {
    route('sign'); run.flags.signed = true;
    await signing();
    await cue({ sound: 'keys', say: [['isamu', '맞아 죽을 수는 없다.\n난 살아서 결백을 밝히기로\n하고 이름을 적었다.']] });
    await cue({ sound: 'swish', det1: { pose: 'offer', x: 720, item: 'report' }, isamu: { pose: 'chairsad', item: null }, cards: { report: null }, say: [['det1', '처음부터\n얌전히 나왔다면\n좋았을 것을.']] });
    await cue({ sound: 'steps', say: [['det2', '그러면 아픈 꼴을 안\n당했을 것 아닌가.']] });
    await cue({ sound: 'steps', det1: { out: 'right', pose: 'run' }, tell: '형사는 서명을 확인하자마자 시계를 보고 방을 뛰쳐나갔다. 누군가에게 보고할 시간인 모양이다.' });
    return 'c1phone';
  },
  async c1bluff() {
    route('bluff'); run.flags.signed = true;
    await quiz({ isamu: { ...SEAT, pose: 'chairpoint' }, det1: { ...D1, item: 'report', pose: 'hold' } });
    await cue({ say: [['isamu', '좋아.\n시킨 사람을\n말하지.']], tell: '형사의 펜이 멈췄다. 누구 이름을 대야 이 녀석들이 흔들릴까?' });
    const pick = await ask({ text: '한마디로 떠볼 기회는 한 번뿐이다.', names: ['미술관의 높은 사람이다', '그 노점상이다'], late: 1 });
    if (pick === 0) await cue({ added: true, sound: 'beat', alert: 15, det1: { face: 'uneasy' }, det2: { pose: 'wary', x: 830, face: 'shout' }, hit: 1500, then: { det1: { dir: 1, pose: 'stomp', x: 622 }, hit: 380, sound2: 'thud', shake: 0.6, pop: [800, 900, '콱', 80], then: { det1: { pose: 'stand' }, det2: { pose: 'choke', face: 'shout' } } }, tell: '두 형사의 얼굴이 굳었다. “그 부인이 우리한테 시킨 걸 네가 어떻게…” 콧수염 형사가 동료의 발을 밟았다.', clue: 'lady' });
    else await cue({ sound: 'thud', det2: { face: 'laugh' }, say: [['det2', '하하!\n그 친구가?', 'shout'], ['det1', '받아 적어!']], tell: '형사들은 웃음을 터뜨렸다. 이 방에서 노점상을 두려워하는 사람은 없다.' });
    await cue({ det1: { pose: 'offer', dir: -1, x: 660, item: 'report', face: '' }, det2: { pose: 'cross', x: 850, face: '' }, isamu: { pose: 'chair' }, say: [['det1', '어쨌든 자백은\n자백이지.\n서명해.']], tell: '떠보려고 한 말이 그대로 조서가 되었다.' });
    await signing();
    await cue({ added: true, sound: 'keys', tell: '“이것만 쓰면 당장 집에 전화하게 해 주지.” 아버지 목소리가 듣고 싶었다. 나는 조서 맨 밑에 내 이름을 적었다.' });
    return 'c1phone';
  },
  // 아버지의 소식을 듣는다
  async c1phone() {
    keep('c1phone');
    const CALL = { wear: 'tee', x: 300, pose: 'phone', item: 'handset', dir: 1, z: 190, face: '' }, wall = { phone: { x: 470, y: 640, k: 0.7, z: 20 } };
    await scene('hall', { light: 'dusk', isamu: CALL, guard: { x: 860, pose: 'cross', dir: -1, z: 120 }, cards: wall });
    await cue({ added: true, tell: run.flags.signed
      ? '복도에서 기다리던 비밀경찰이 내 서명을 짚었다. “20만 달러면 이 종이를 찢어 주지. 집에 부탁해 봐.”'
      : '간수가 바뀔 때까지 철창을 붙들고 변호사를 찾았다. 마침내 문이 열렸다. “직접 불러. 전화는 복도에 있어.”' });
    await cue({ sound: 'keys', say: [['isamu', '단 한 통의 전화가 허락되었다.\n난 미국의 집으로 전화를 걸었다.']] });
    await scene('hall', { light: 'dusk', isamu: { ...CALL, x: 250 }, cards: { ...wall, dianaT: { x: 730, y: 1020, k: 0.95, z: 190 } } });
    await cue({ added: true, tell: '“다이애나, 저예요. 유물을 훔쳤다고 잡혀 왔어요. 이곳 사정을 잘 아는 변호사를 좀 구해 주세요.”' });
    await cue({ sound: 'beat', say: [['dianaT', '호머 미술관의 명예를\n더럽힌 널 도와줄 순\n없다!']] });
    const pick = await ask({ text: '수화기 너머는 다이애나다. 시간이 얼마 없다.', names: ['아버지를 바꿔 달라고 한다', '흙인형 이야기를 꺼낸다'], late: 0 });
    if (pick === 1) {
      run.flags.diana = true;
      await cue({ added: true, tell: '“광장에서 인형 하나 산 게 다예요.” 수화기 너머에서 숨을 들이켜는 소리가 났다.' });
      await cue({ added: true, sound: 'beat', say: [['dianaT', '…그 흙인형,\n지금 누가\n갖고 있지?']], tell: '“경찰이요. 그런데 흙으로 만든 건 어떻게 아셨어요?” 대답이 없었다. “아버지 좀 바꿔 주세요.”' });
    } else {
      await cue({ added: true, tell: '“그럼 아버지 좀 바꿔 주세요. 편지에 답이 없어서 그러는데, 어디 편찮으세요?”' });
    }
    await cue({ say: [['dianaT', '네 아버지는 죽었다.\n두 달 전,\n비행기 사고로.']] });
    await cue({ sound: 'crash', shake: true, flash: true, isamu: { face: 'startled' }, say: [['isamu', '뭐, 뭐라고요!?', 'shout'], ['isamu', '아무도 내게\n알려 주지 않았다.']] });
    await scene('hall', { light: 'night', isamu: { ...CALL, x: 420, pose: 'sad', item: null, face: '' }, cards: { phone: { x: 640, y: 640, k: 0.7, z: 20 } } });
    await cue({ sound: 'beat', hit: 300, sound2: 'thud', tell: pick === 0 ? '“장례는 치렀다. 바다에 떨어져 시신은 찾지 못했지만.” 전화는 그대로 끊겼다. 시신을 찾지 못했다고?' : '전화는 그대로 끊겼다. 아버지가 돌아가셨는데, 왜 흙인형부터 물었을까?' });
    return 'c1court';
  },
  async c1court() {
    keep('c1court');
    const { signed } = run.flags;
    await scene('wall', { light: 'dusk', isamu: { wear: '', x: 210, pose: 'floor', dir: 1, z: 170, face: '', item: null }, cards: { ...JAIL, lawyer: { x: 740, y: 1000, k: 1, z: 170, flip: -1 } } });
    await cue({ added: true, tell: signed
      ? '20만 달러 대신 재판을 택했다. 이튿날 구치소로 옮겨진 내게 법원에서 보낸 변호사가 찾아왔다.'
      : '이튿날 구치소로 옮겨졌다. 법원에서 보냈다는 변호사가 내 앞에 서류를 펼쳤다.' });
    await cue({ say: [['lawyer', signed ? '진술서에 서명한 게\n실수였습니다.' : '서명하지 않은 건\n잘한 일입니다.']] });
    if (signed) await cue({ added: true, tell: run.path === 'bluff'
      ? '“형사들을 떠보려고 한 말입니다. 집에 전화하려면 서명부터 하라고 했어요.” 변호사가 조서의 마지막 줄을 다시 읽었다.'
      : '“계속 맞다가는 죽을 것 같았어요.” 변호사가 내 뺨의 멍을 보고 수첩에 무언가를 적었다.' });
    await cue({ added: true, tell: '성당 종 이야기를 하자 변호사의 펜이 멈췄다. “신고가 세 시, 거래가 네 시라고요? 밀고 전화를 받은 기록부터 봐야겠군요.”' });
    await cue({ sound: 'thud', isamu: { pose: 'point', face: 'shout' }, say: [['isamu', '난 결백해!\n어떻게 되든\n철저하게 싸우겠어!', 'shout']] });
    await scene('trial', { light: 'day', isamu: { wear: '', x: 130, pose: 'cuffed', item: 'cuffs', dir: 1, z: 200, face: '' }, cards: { judge: { x: 740, y: 960, k: 0.95, z: 60 }, lawyer: { x: 450, y: 1010, k: 0.9, z: 170 } } });
    await cue({ sound: 'steps', tell: '몇 시간 후, 재판이 열렸다. 배심원도 반대심문도 없는 졸속재판이었다.' });
    await cue({ added: true, tell: '“재판장님, 경찰서의 전화 접수 대장을 요청합니다.” 판사는 고개도 들지 않고 변호사가 내민 신청서를 밀어냈다.' });
    await cue({ sound: 'thud', cards: { lawyer: { x: 465, y: 1025, k: 0.95 } }, say: [['lawyer', '항의합니다!\n전 이 재판에\n이의를...', 'shout'], ['judge', '유죄를\n선고한다.']] });
    await cue({ sound: 'crash', shake: true, pop: [700, 560, '탕', 100], isamu: { face: 'startled' }, say: [['judge', '폐정한다!', 'shout']] });
    await scene('hall', { light: 'dusk', isamu: { wear: '', x: 380, pose: 'cuffed', item: 'cuffs', dir: 1, z: 170, face: '' }, guard: { x: 740, pose: 'stand', dir: 1, z: 140 } });
    await cue({ sound: 'keys', isamu: { x: 470, pace: 120 }, guard: { x: 830, pace: 120 }, say: [['isamu', signed ? '서명이 결정타였다.\n징역 20년.' : '자백이 없어 형은 줄었다.\n그래도 징역 10년.']] });
    return 'c1envoy';
  },
  async c1envoy() {
    keep('c1envoy');
    await scene('wall', { light: 'night', isamu: { wear: '', x: 195, pose: 'floor', dir: 1, z: 180, face: '', item: null }, cards: { ...JAIL, envoy: { x: 730, y: 1010, k: 1, z: 160 } } });
    await cue({ sound: 'steps', tell: '구치소의 밤. 미국 대사관 직원이라는 사내가 철문을 열고 들어와 마주 앉았다. 밤인데도 선글라스를 쓰고 있었다.' });
    await cue({ added: true, sound: 'beat', say: [['envoy', '난 당신을\n출소시키기 위해\n손을 썼소.']], tell: '“고향이 어디시오? 아, 시카고! 나도 그 바닷가를 좋아하지.” 미시간호를 두고 하는 말일까? 신분증을 보여 달랬더니 슬쩍 말을 돌렸다.' });
    await cue({ say: [['envoy', '3일 후 죄수호송차로\n형무소에 보내지는데...'], ['envoy', '그 도중에 구출해서\n대사관이 보호할 거요.']] });
    await cue({ isamu: { face: 'startled' }, say: [['isamu', '가능합니까,\n그런 일이?'], ['envoy', '아아... 다만,\n운전수와 간수를\n매수할 필요가 있소.']] });
    await scene('wall', { light: 'night', isamu: { wear: '', x: 195, pose: 'floor', dir: 1, z: 180, face: '', item: null }, cards: { ...JAIL, envoyS: { x: 720, y: 1050, k: 1.1, z: 190 } } });
    await cue({ sound: 'beat', say: [['envoyS', '1만 달러면 충분하오.\n어쩌시겠소?']] });
    await cue({ added: true, tell: '나도 모르게 옷 안쪽을 짚었다. 발굴지에 더 머물려고 따로 챙겨 둔 돈이 꼭 그만큼이었다.' });
    const pick = await ask({ text: '1만 달러. 몸에 지닌 돈의 전부다.', names: ['받아들인다', '거절한다'], late: 1 });
    const VAN = { van: { x: 330, y: 985, k: 1, z: 150 } };
    if (pick === 1) {
      await cue({ added: true, isamu: { pose: 'floor', face: '' }, cards: { envoyS: { x: 1400, speed: 2 } }, tell: '“신분증부터 보여 주시죠.” 이번엔 나도 물러서지 않았다. 사내는 한마디 대꾸도 없이 나가 버렸다.' });
      await scene('market', { light: 'day', cards: VAN });
      await cue({ sound: 'steps', cards: { van: { x: 620, speed: 0.8 } }, tell: '그리고 3일 후, 구치소에서 R형무소로 이송되었다.' });
    } else {
      run.flags.broke = true;
      await cue({ added: true, isamu: { face: '' }, tell: '“광장 성당 앞에서 차가 서면 내리시오. 내가 계단 아래에서 기다리겠소.” 흙인형을 산 노점 바로 건너편이었다.' });
      await cue({ sound: 'swish', isamu: { pose: 'give', item: 'money' }, hit: 1000, then: { isamu: { pose: 'floor', item: null }, cards: { money: { x: 415, y: 870, k: 0.62, z: 240, up: 1, speed: 4, to: { x: 650, y: 760 } } }, hit: 800, then: { cards: { money: null } } }, sound2: 'swish', tell: '난 대사관 직원에게 1만 달러를 건넸다.' });
      await scene('market', { light: 'day', cards: VAN });
      await cue({ added: true, sound: 'steps', cards: { van: { x: 1000, speed: 0.7 } }, tell: '사흘 뒤, 창살 너머로 성당 계단이 보였다. 아무도 없었다. 호송차는 속도도 줄이지 않고 광장을 지나쳤다.' });
      await scene('hall', { light: 'day', isamu: { wear: '', x: 330, pose: 'point', dir: 1, z: 180, face: 'shout', item: null }, guard: { x: 700, pose: 'stand', dir: -1, z: 150, item: 'baton' } });
      await cue({ say: [['isamu', '어이! 약속은\n어떻게 된 거야?', 'shout']] });
      await cue({ sound: 'swish', guard: { pose: 'swing', x: 620, fast: true }, hit: 140, sound2: 'slap', flash: true, shake: true, pop: [440, 440, '퍽', 110], then: { isamu: { pose: 'slump', face: 'hurt', x: 210, fast: true } }, say: [['guard', '무슨 소리야,\n이자식!', 'shout', '호송원']] });
      hurt();
      const fresh = !run.clues.includes('envelope');
      await cue({ guard: { pose: 'stand', x: 730 }, say: [['isamu', '그자는 가짜였다.']] });
      await cue({ sound: 'beat', show: ['sealed', '호머 미술관의 문장'], tell: `그제야 떠올랐다. 그자가 돈을 쓸어 담던 봉투에${fresh ? '는' : '도'} 호머 미술관의 문장이 찍혀 있었다.`, clue: 'envelope' });
    }
    await scene('castle', { light: 'day', cards: { van: { x: 250, y: 1000, k: 0.5, z: 120 } } });
    await cue({ sound: 'thunder', cards: { van: { x: 560, y: 930, k: 0.32, speed: 0.8 } }, say: [[[500, 330], 'R형무소...']], tell: '빈민가 한가운데 솟은 성벽.' });
    await scene('gate', { light: 'day', isamu: { wear: '', x: 420, pose: 'stand', dir: 1, z: 180, from: 'left', pace: 200, face: '', item: null }, guard: { x: 160, pose: 'stand', dir: 1, z: 150, from: 'left', pace: 200, item: 'baton' } });
    if (!run.flags.broke) await cue({ added: true, tell: '죄수복으로 갈아입을 때 옷 속의 1만 달러를 바짓단으로 옮겨 숨겼다. 걸음을 뗄 때마다 지폐가 발목을 간질였다.' });
    await cue({ added: true, sound: 'steps', hit: 1300, sound2: 'crash', shake: true, then: { light: 'night', isamu: { back: true } }, tell: '죄수복 차림으로 안뜰에 들어서자 등 뒤에서 문이 닫혔다. 바깥의 햇빛이 한 줄로 가늘어지다가 사라졌다.' });
    return ending();
  },
};

/** 1장을 마친 화면 */
function ending() {
  const { signed, doll, face, alice, diana, broke } = run.flags;
  const knows = [
    doll && '흙인형 안에 무언가 들어 있다', face && '노점상의 얼굴을 똑똑히 기억한다',
    alice && '앨리스가 체포 소식을 들었다', diana && '다이애나는 흙인형을 알고 있다', broke && '가진 돈을 모두 잃었다',
  ].filter(Boolean);
  return report('함정', [
    ['취조실에서', ROUTES[run.path]],
    ['형량', signed ? '징역 20년' : '징역 10년'],
    ['남은 것', knows.join(', ')],
  ], [`다음 장: 우리 속.${run.wound ? ' 그 사이 상처 하나가 아문다.' : ''}`],
  Object.keys(ROUTES), ['lady', 'envelope'], onward(2, 'c2'));
}
