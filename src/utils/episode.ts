import hayeongImg from '../img/character/hayeong/hayeong_main.png';
import minjiImg from '../img/character/minji/minji_default.png';
import siyeongImg from '../img/character/siyeong/siyeong_default.png';
import emilyImg from '../img/character/emily/emily_default.png';
import studyroomImg from '../img/background/studyroom.png';
import dormRoomBg from '../img/background/하영 기숙사 내부_독백.png';
import classroomBg from '../img/background/강의실_4월.png';
import ballroomBg from '../img/background/무도회_5월.png';
import barBg from '../img/background/술집_6월.png';
import poolBg from '../img/background/수영장_78월.png';
import studyroomBg from '../img/background/스터디룸_9월.png';
import maidCafeBg from '../img/background/메이드카페_10월.png';
import dormBackBg from '../img/background/11월/기숙사 뒷편_민지.png';
import nightStreetBg from '../img/background/11월/밤거리_민지.png';
import clawMachineBg from '../img/background/11월/인형뽑기_민지.png';
import alleyBg from '../img/background/11월/골목길_민지.png';
import roseGardenBg from '../img/background/11월/장미정원_에밀리.png';
import dormHallBg from '../img/background/11월/기숙사 복도_시영&민지.png';
import dormRooftopBg from '../img/background/11월/기숙사 옥상_시영.png';
import winterDormBackBg from '../img/background/12월/기숙사 뒷편(겨울)_시영.png';
import winterStreetBg from '../img/background/12월/밤거리(겨울)_민지.png';
import secretPassageBg from '../img/background/12월/비밀통로_민지.png';
import humanPassageBg from '../img/background/12월/인간세계 통로(공식)_에밀리.png';
import innerRoseGardenBg from '../img/background/12월/장미정원 안쪽_에밀리.png';
import winterRoseGardenBg from '../img/background/12월/장미정원(겨울)_에밀리.png';
import minji1Img from '../img/date_art/minji_1.png';
import minji2Img from '../img/date_art/minji_2.png';
import minji3Img from '../img/date_art/minji_3.png';
import minji4Img from '../img/date_art/minji_4.png';
import siyeong1Img from '../img/date_art/siyeong_1.png';
import siyeong2Img from '../img/date_art/siyeong_2.png';
import siyeong3Img from '../img/date_art/siyeong_3.png';
import siyeong4Img from '../img/date_art/siyeong_4.png';
import emily1Img from '../img/date_art/emily_1.png';
import emily2Img from '../img/date_art/emily_2.png';
import emily3Img from '../img/date_art/emily_3.png';
import emily4Img from '../img/date_art/emily_4.png';
import type { Risk } from './storyStats';
import type { StatKey } from '../components/StatsBox';
import { loadChoices } from './storage';

// 히로인
export type Heroine = 'minji' | 'siyeong' | 'emily';

export const HEROINES: Heroine[] = ['minji', 'siyeong', 'emily'];

export type Speaker = 'player' | Heroine;

// 플레이어(주인공) 이름은 고정
export const PLAYER_NAME = '박하영';

export const SPEAKERS: Record<Speaker, { name: string; image: string }> = {
  player: { name: PLAYER_NAME, image: hayeongImg },
  minji: { name: '민지', image: minjiImg },
  siyeong: { name: '시영', image: siyeongImg },
  emily: { name: '에밀리', image: emilyImg },
};

// 표정 (없으면 기본 표정)
// 'smile': 작은 미소 · 'bigsmile': 큰 미소 · 'shy_smile': 수줍은 미소(에밀리는 부끄러움) · 'less': 시무룩·짜증(화남)
// 'surprised_soft': 살짝 놀람 · 'sad': 슬픔(민지는 울음) · 'angry': 화남(시영은 삐침) · 'scorn': 경멸(시영 독설 · 민지 지침)
// 'crave': 흡혈 충동 · 'surprised': 놀람 · 'special': 에밀리 부끄러움 · 시영 얀데레 · 민지 멍함
export type Expression =
  | 'smile'
  | 'bigsmile'
  | 'shy_smile'
  | 'less'
  | 'surprised_soft'
  | 'sad'
  | 'angry'
  | 'scorn'
  | 'crave'
  | 'surprised'
  | 'special';

// 스탠딩 일러스트 의상 (= 파일 이름 앞 에피소드 번호)
// 00 오프닝(트레이닝복) · 01 교복 · 02 가면무도회 · 03 하복 · 04 수영복 · 05 9월 교복(시영 포니테일) · 06 메이드복 · 07 11월 겨울 사복 · 08 12월 겨울 사복
export type Outfit = '00' | '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08';

// 스탠딩 일러스트: src/img/character/ep*/(에피소드)_(캐릭터)_(표정).png
const STANDINGS: Record<string, string> = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>('../img/character/ep*/*.png', { eager: true, query: '?url', import: 'default' }),
  ).map(([path, url]) => [path.split('/').pop()!.replace('.png', ''), url]),
);

const CHARACTER_NUMBERS: Record<Speaker, number> = { emily: 21, siyeong: 22, minji: 23, player: 24 };

// 표정별로 찾아볼 표정 번호 (앞에서부터 이 의상에 있는 그림을 씀)
// 31 기본 · 32 작은 미소 · 33 큰 미소 · 34 슬픔(민지 울음) · 35 화남(시영 삐침) · 36 경멸(시영 독설 · 민지 지침)
// 37 흡혈 충동 · 38 놀람 · 39 에밀리 부끄러움 · 시영 얀데레 · 민지 멍함
const EXPRESSION_NUMBERS: Record<Expression, number[]> = {
  smile: [32, 33],
  bigsmile: [33, 32],
  shy_smile: [32, 33],
  less: [35, 36, 34],
  surprised_soft: [38],
  sad: [34],
  angry: [35, 36],
  scorn: [36, 35],
  crave: [37],
  surprised: [38],
  special: [39],
};
// 캐릭터마다 다르게 찾는 표정 (에밀리 39는 부끄러움이라 수줍은 미소에 씀)
const EXPRESSION_NUMBERS_BY_SPEAKER: Partial<Record<Speaker, Partial<Record<Expression, number[]>>>> = {
  emily: { shy_smile: [39, 32], less: [36, 35, 34] },
  siyeong: { less: [34] },
};
// 표정 그림이 없을 때 대신 쓰는 순서 (기본 → 작은 미소 → …)
const DEFAULT_NUMBERS = [31, 32, 33, 34, 38, 36, 35, 39, 37];

// 이 의상에 그림이 없으면 같이 쓰는 의상
// 9월(05)은 4월(01)과 같은 교복이라 4월 그림을 같이 씀 (시영은 포니테일이라 9월 그림만)
// 박하영은 오프닝(00) · 교복(01) · 하복(03)만 있어서 여름은 하복, 나머지는 교복
function outfitsFor(speaker: Speaker, outfit: Outfit): Outfit[] {
  if (speaker === 'player') return [outfit, outfit === '04' ? '03' : '01'];
  if (outfit === '05' && speaker !== 'siyeong') return ['05', '01'];
  return [outfit];
}

function standing(speaker: Speaker, outfit: Outfit, numbers: number[]) {
  for (const n of numbers)
    for (const o of outfitsFor(speaker, outfit)) {
      const url = STANDINGS[`${o}_${CHARACTER_NUMBERS[speaker]}_${n}`];
      if (url) return url;
    }
  return undefined;
}

// 이 캐릭터의 이 표정 이미지 (의상이 없으면 교복)
// 이 의상에 그 표정이 없으면 비슷한 표정 → 기본 표정 순으로, 스탠딩 그림이 아예 없으면 예전 캐릭터 이미지
export function portraitImage(speaker: Speaker, expression?: Expression, outfit: Outfit = '01') {
  const wanted = expression ? (EXPRESSION_NUMBERS_BY_SPEAKER[speaker]?.[expression] ?? EXPRESSION_NUMBERS[expression]) : [];
  return standing(speaker, outfit, [...wanted, ...DEFAULT_NUMBERS]) ?? SPEAKERS[speaker].image;
}

// 이 의상의 스탠딩 그림 전부 (에피소드를 시작할 때 미리 불러옴)
export function outfitImages(outfit: Outfit = '01'): string[] {
  const speakers = Object.keys(CHARACTER_NUMBERS) as Speaker[];
  return [
    ...new Set(
      speakers.flatMap((s) =>
        outfitsFor(s, outfit).flatMap((o) =>
          Object.entries(STANDINGS)
            .filter(([key]) => key.startsWith(`${o}_${CHARACTER_NUMBERS[s]}_`))
            .map(([, url]) => url),
        ),
      ),
    ),
  ];
}

// 일러스트(CG): src/img/cg/(에피소드)_(CG 번호).png
const CGS: Record<string, string> = Object.fromEntries(
  Object.entries(import.meta.glob<string>('../img/cg/*.png', { eager: true, query: '?url', import: 'default' })).map(
    ([path, url]) => [path.split('/').pop()!.replace('.png', ''), url],
  ),
);
// 예: cg('02_49')
const cg = (name: string) => CGS[name];

export type Affection = Record<Heroine, number>;

export interface Choice {
  text: string;
  // 히로인별 호감도 변화량
  affection: Partial<Affection>;
  // 스탯 변화량 (예: { mental: -3 }). 에피소드를 무사히 끝냈을 때만 반영
  stats?: Partial<Record<StatKey, number>>;
  // 선택 직후 이어지는 대사
  reply: EpisodeLine[];
  // 있으면 이 조건을 만족할 때만 선택지가 보임 (지금까지의 호감도 + 이번 에피소드에서 오른 호감도 기준)
  when?: (affection: Affection) => boolean;
  // 있으면 답변 대사가 끝나면 남은 대사 없이 에피소드를 끝냄
  ends?: boolean;
  // 있으면 이 조건을 만족할 때만 고를 수 있음 (만족하지 않으면 잠긴 채로 보이고 lockedText를 덧붙임)
  enabledWhen?: (affection: Affection) => boolean;
  lockedText?: string;
}

export interface EpisodeLine {
  // 없으면 나레이션
  speaker?: Speaker;
  // 초상화 없는 NPC 이름 (speaker가 없을 때만 씀, 예: '교수님')
  name?: string;
  // {name} → 플레이어 이름
  text: string;
  // 말하는 캐릭터의 표정. 없으면 기본 표정 (종류는 Expression 참고. 이 의상에 없는 표정은 비슷한 표정으로)
  // 같이 서 있는 다른 캐릭터는 자기가 마지막으로 말할 때의 표정을 유지함
  expression?: Expression;
  // 더빙 음성 (src/voice 아래 경로, 확장자 빼고. 예: 'ep1/민지1' → src/voice/ep1/민지1.mp3)
  // 여러 명이 같이 말하면 배열로 (동시에 재생)
  voice?: string | string[];
  // 있으면 이 대사부터 배경을 바꿈 (장면 전환)
  background?: string;
  // 있으면 이 대사부터 캐릭터 이미지를 내림 (다음에 히로인이 말하면 다시 등장)
  hidePortrait?: boolean;
  // 있으면 이 대사부터 화면 전체에 일러스트(CG)를 보여주고 캐릭터 이미지는 내림
  // 다음에 cg를 다시 지정하거나 null로 지우거나 배경이 바뀔 때까지 유지
  cg?: string | null;
  // 있으면 이 대사부터 여러 캐릭터를 같이 세움 (왼쪽부터, 최대 3명. 예: ['emily', 'minji'])
  // 그중 누가 말하는 동안 유지되고, 무대에 없는 캐릭터가 말하면 다시 그 캐릭터 1명만 섬
  stage?: Speaker[];
  // 대사창 대신 화면 효과로 보여줌 ('system-error': 대사마다 붉은 오류 창을 새로 띄움)
  effect?: 'system-error';
  // 있으면 이 대사 동안 배경을 어둡게 함 (poster가 있으면 자동으로 어두워짐)
  dim?: boolean;
  // 있으면 이 대사 동안 화면 가운데에 종이(공고문 등)를 펼쳐 보여줌
  // 같은 이미지를 이어서 쓰면 펼치는 연출 없이 그대로 두고 확대·강조만 바뀜
  poster?: Poster;
  // 있으면 이 대사가 나올 때 에피소드 위험도가 오름 (위장도만큼 줄고, 흥분 위험은 정신력으로 피할 수 있음)
  // 예: { amount: 40, kind: 'excite' } (비키니를 봄) · { amount: 30, kind: 'bleed' } (손가락을 베임) · { amount: 10, kind: 'suspect' } (거짓말을 의심받음)
  // { amount: -10, kind: 'calm' }처럼 음수면 그대로 내려감 (0 아래로는 안 내려감)
  // 선택지의 답변 대사에 넣으면 그 선택지를 골랐을 때만 오름
  risk?: Risk;
  // 이 대사에서 위험도가 100에 닿으면 에피소드의 badEnding 대신 이 장면을 보여줌 (예: 직접 정체를 드러낸 경우)
  badEnding?: EpisodeLine[];
  // 있으면 이 대사가 나올 때 선택지 없이 호감도가 바뀜 (선택지와 같이 매력 보너스 적용)
  affection?: Partial<Affection>;
  // 있으면 이 대사 후 선택지 표시
  choices?: Choice[];
  // 있으면 이 조건을 만족할 때만 나오는 대사 (호감도 기준은 Choice.when과 같음)
  when?: (affection: Affection) => boolean;
}

// 화면 가운데에 펼치는 종이 (위치·크기는 모두 이미지 기준 %)
export interface Poster {
  image: string;
  // 확대해서 볼 지점 (예: { x: 68, y: 88, scale: 2 }). 바뀌면 천천히 확대·이동
  zoom?: { x: number; y: number; scale: number };
}

// 대사 목록(선택지 답변 포함)에 위험도가 오르는 대사가 있는지
export function hasRisk(lines: EpisodeLine[]): boolean {
  return lines.some((l) => !!l.risk || l.choices?.some((c) => hasRisk(c.reply)));
}

export interface Episode {
  // 컬렉션에 기록할 때 쓰는 고유 키
  id: string;
  title: string;
  // 일러스트 (데이트를 끝내면 공개, 컬렉션 카드에도 씀. 없으면 배경 + 등장 캐릭터로 대신 그림)
  illust?: string;
  // 에피소드 배경 이미지 (없으면 기본 배경)
  background?: string;
  // 캐릭터 스탠딩 일러스트 의상 (없으면 교복 01)
  outfit?: Outfit;
  // 현재 상황 창 아이콘 (이모지)
  icon?: string;
  lines: EpisodeLine[];
  // 위험도가 100에 닿으면 그 대사 바로 뒤에 이어지는 배드엔딩 장면 (끝나면 정체 발각 연출)
  badEnding?: EpisodeLine[];
}

// 뱀파이어 테마에 맞춰 준비된 배경 (나머지 그림 배경은 EpisodeScene에서 임시로 school.jpg로 보여줌)
export const READY_BACKGROUNDS = new Set<string>([
  dormRoomBg,
  studyroomImg,
  classroomBg,
  ballroomBg,
  barBg,
  poolBg,
  studyroomBg,
  maidCafeBg,
  dormBackBg,
  nightStreetBg,
  clawMachineBg,
  alleyBg,
  roseGardenBg,
  dormHallBg,
  dormRooftopBg,
  winterDormBackBg,
  winterStreetBg,
  secretPassageBg,
  humanPassageBg,
  innerRoseGardenBg,
  winterRoseGardenBg,
]);

// 11월 데이트: 호감도 80 이상이면 초대받고 데이트 상대로 고를 수 있음
const DATE_AFFECTION = 80;
const canDate = (heroine: Heroine) => (affection: Affection) => affection[heroine] >= DATE_AFFECTION;
const anyDate = (affection: Affection) => HEROINES.some((h) => affection[h] >= DATE_AFFECTION);
const noDate = (affection: Affection) => !anyDate(affection);
// 호감도가 모자라 고를 수 없는 데이트 선택지에 붙는 안내
const DATE_LOCKED = `호감도 ${DATE_AFFECTION} 필요`;

// 조건을 만족할 때만 나오는 장면
function onlyIf(when: (affection: Affection) => boolean, lines: EpisodeLine[]): EpisodeLine[] {
  return lines.map((line) => ({ ...line, when }));
}

// 루트 안 어디서 위험도 100에 닿아도 그 루트의 배드엔딩이 나오게 모든 대사(선택지 답변 포함)에 붙임
function withBadEnding(lines: EpisodeLine[], badEnding: EpisodeLine[]): EpisodeLine[] {
  return lines.map((line) => ({
    ...line,
    badEnding: line.badEnding ?? badEnding,
    ...(line.choices && { choices: line.choices.map((c) => ({ ...c, reply: withBadEnding(c.reply, badEnding) })) }),
  }));
}

// 11월 민지 루트. 둘만의 인간 세상
const MINJI_ROUTE = withBadEnding(
  [
    // 지난번에 못 놀았잖아
    { text: '민지에게 가겠다고 연락하자마자 답이 왔다.', background: dormRoomBg },
    { speaker: 'minji', text: '「빨리 나와. 기다리다 얼어 죽겠다.」', expression: 'less', voice: 'ep7/민지/민지10(카톡)' },
    { text: '나는 겉옷을 걸치고 기숙사 뒤쪽으로 나갔다. 민지는 모자를 눌러쓰고 나를 기다리고 있었다.', background: dormBackBg },
    { speaker: 'player', text: '몰래 간다더니 왜 이렇게 당당하게 서 있어?' },
    { speaker: 'minji', text: '괜찮아~ 그냥 산책 나온 줄 알겠지. 얼른 가자!', expression: 'smile', voice: 'ep7/민지/민지11' },
    { text: '민지가 알아낸 기숙사 뒤편의 비밀 통로를 지나자 익숙한 밤거리가 펼쳐졌다. 편의점 간판과 버스 정류장, 지나가는 사람들까지 전부 반가웠다.', hidePortrait: true, background: nightStreetBg },
    { speaker: 'minji', text: '와. 저번에는 알바하느라 제대로 못 봤는데, 여기 진짜 볼 거 많다.', expression: 'bigsmile', voice: 'ep7/민지/민지12' },
    { speaker: 'player', text: '그때 너 손님 피 냄새 맡고 달려들 뻔한 건 기억하지?' },
    { speaker: 'minji', text: '아 너무 쪽팔린다… 그 때는 내가 진짜 미쳤었나 봐.', expression: 'less', voice: 'ep7/민지/민지13' },
    { speaker: 'minji', text: '오늘은 안 그럴 거야. 오늘은 중요한 날이니깐.', voice: 'ep7/민지/민지14' },
    { speaker: 'player', text: '정말이지?' },
    { speaker: 'minji', text: '의심하는거야? 그럼 네가 계속 옆에서 보고 있어.', expression: 'smile', voice: 'ep7/민지/민지15' },
    // 위험 상황 ① 민지가 팔을 잡아당김
    { text: '민지가 내 팔을 잡아 자기 쪽으로 끌었다. 갑자기 몸이 가까워지자 얼굴이 뜨거워졌다.', risk: { amount: 30, kind: 'excite' }, cg: cg('07_72') },
    // 선택지 1. 민지와 나란히 걷기
    {
      text: '민지가 내 팔을 잡은 채 나를 올려다봤다.',
      choices: [
        {
          text: '사람 많으니까 천천히 가자.',
          affection: {},
          reply: [
            { text: '나는 팔에 힘을 빼고 민지 옆으로 한 걸음 물러섰다.' },
            { speaker: 'minji', text: '뭐야, 도망가려고? 알았어. 대신 내 옆에 붙어 있어.', expression: 'less', voice: 'ep7/민지/민지16' },
          ],
        },
        {
          text: '그럼 오늘은 네가 날 이끌어 줘.',
          affection: { minji: 5 },
          reply: [
            { speaker: 'minji', text: '오? 그럼 오늘 내가 가자는 데 다 가는 거다?', expression: 'bigsmile', voice: 'ep7/민지/민지17' },
            { text: '민지는 잡고 있던 내 팔을 놓는 대신 손을 꼭 잡았다. 차가운 손과 달리 내 손은 점점 뜨거워졌다.', risk: { amount: 20, kind: 'excite' } },
          ],
        },
        {
          text: '네가 옆에 오는 게 싫어. 혼자 앞서 가.',
          affection: { minji: -15 },
          stats: { mental: -3 },
          reply: [
            { speaker: 'minji', text: '야, 너 그럼 왜 나왔어.', expression: 'less', voice: 'ep7/민지/민지18', risk: { amount: 70, kind: 'excite' } },
            { speaker: 'player', text: '미안. 불안해서 괜히 너한테 화냈어.' },
            { speaker: 'minji', text: '그럼 처음부터 불안하다고 말해야지.', expression: 'less', voice: 'ep7/민지/민지19' },
          ],
        },
      ],
    },
    { text: '민지가 길 건너편을 가리켰다. 불빛이 번쩍이는 작은 오락실이었다.', cg: null },
    { speaker: 'minji', text: '저기 가자. 나 저런 거 처음 봐.', expression: 'bigsmile', voice: 'ep7/민지/민지20' },
    { speaker: 'player', text: '저기? 사람 많을 텐데 괜찮겠어?' },
    { speaker: 'minji', text: '왜, 또 내가 사고 칠까 봐? 걱정 마. 이번엔 얌전히 있을게.', expression: 'smile', voice: 'ep7/민지/민지21' },
    { speaker: 'player', text: '그런 뜻이 아니라…….' },
    { speaker: 'minji', text: 'ㅎㅎ농담이야. 걱정되면 나만 보고 있어.', expression: 'shy_smile', voice: 'ep7/민지/민지22' },

    // 민지가 고른 인형
    { text: '오락실 안에서 민지는 인형 뽑기 기계 앞에 멈춰 섰다. 안에는 작은 토끼 인형이 잔뜩 쌓여 있었다.', background: clawMachineBg },
    { speaker: 'player', text: '토끼 좋아해?' },
    { speaker: 'minji', text: '딱히? 근데 저거 너 닮았어.', expression: 'smile', voice: 'ep7/민지/민지23' },
    { speaker: 'player', text: '어디가?' },
    { speaker: 'minji', text: '겁먹은 눈. 지금 네 표정이랑 똑같잖아.', expression: 'bigsmile', voice: 'ep7/민지/민지24' },
    { text: '민지는 동전을 넣고 집게를 움직였다. 한 번, 두 번 실패하더니 입술을 삐죽 내밀었다.' },
    { speaker: 'minji', text: '아, 이거 왜 이렇게 힘이 없어? 내가 직접 들어가는 게 빠르겠다.', expression: 'less', voice: 'ep7/민지/민지25' },
    { speaker: 'player', text: '그건 안 되지! 잠깐, 옆에 걸 잡아 봐. 이쪽이 더 잘 잡힐 것 같은데.' },
    { speaker: 'minji', text: '너 이거 해 봤어?', expression: 'surprised_soft', voice: 'ep7/민지/민지26' },
    { speaker: 'player', text: '어…… 그냥 본 적이 있어서.' },
    { speaker: 'minji', text: '너 저번 수업 때도 그러더니, 인간 세상에 대해 되게 잘 아네?', expression: 'smile', voice: 'ep7/민지/민지27' },
    { text: '심장이 철렁했다. 나는 급히 기계 안쪽을 가리켰다.' },
    { speaker: 'player', text: '거기! 지금 내려!' },
    { text: '민지가 버튼을 누르자 집게가 토끼 인형을 잡았다. 덜컹거리던 인형이 출구로 떨어졌다.' },
    { speaker: 'minji', text: '어! 됐다! 봤지? 내가 뽑았어!', expression: 'bigsmile', voice: 'ep7/민지/민지28' },
    { speaker: 'player', text: '내가 옆에서 알려줬거든?' },
    { speaker: 'minji', text: '그래. 같이 한걸로 하자. 이건 너 가져.', expression: 'smile', voice: 'ep7/민지/민지29', cg: cg('07_73') },
    { text: '민지는 인형에 달린 고리를 내 손에 쥐여 줬다. 나는 작은 토끼를 들어 올렸다. 가면무도회에서 민지가 썼던 토끼 가면이 떠올랐다.' },
    { speaker: 'player', text: '이거 나 주려고 뽑은 거야?' },
    { speaker: 'minji', text: '너 닮아서 주는 거야. 왜 싫어?', expression: 'shy_smile', voice: 'ep7/민지/민지30' },
    { speaker: 'player', text: '아니, 좋아. 고마워.' },
    { text: '민지는 아무렇지 않은 척 다른 쪽을 봤다. 그런데 귀가 조금 빨개진 것 같았다.' },

    // 상처에서 나는 냄새
    { text: '오락실을 나와 인형을 가방에 달려고 고리를 만졌다. 그때 고리 끝에 손가락이 긁혔다.', background: nightStreetBg },
    { speaker: 'player', text: '아…….' },
    { text: '손끝에 작은 피가 맺혔다. 민지는 아직 옆 가게의 진열장을 보고 있었다.' },
    // 위험 상황 ② 출혈 (실제 피가 나서 정신력 회피 없이 위장도만 적용) + 선택지 2. 피가 난 손가락
    {
      speaker: 'player',
      text: '(……큰일이다. 바로 가려야 해.)',
      risk: { amount: 80, kind: 'bleed' },
      choices: [
        {
          text: '손가락을 소매로 바로 감싸고 민지에게서 한 걸음 물러난다.',
          affection: {},
          reply: [
            { text: '나는 재빨리 소매로 손가락을 감쌌다. 피가 밖으로 더 번지지 않도록 꼭 눌렀다.', risk: { amount: -10, kind: 'calm' } },
            { speaker: 'minji', text: '너 갑자기 왜 그래?', expression: 'surprised_soft', voice: 'ep7/민지/민지31' },
            { speaker: 'player', text: '아, 아무것도 아니야. 조금 긁혔어.' },
          ],
        },
        {
          text: '“이 정도는 괜찮아.” 하고 인형부터 민지에게 보여 준다.',
          affection: { minji: 5 },
          reply: [
            { text: '나는 상처를 가리지 않은 채 인형을 들어 보였다. 그 사이 손끝에서 난 피 냄새가 민지 쪽으로 퍼졌다.', risk: { amount: 70, kind: 'bleed' } },
            { speaker: 'minji', text: '…응? 하영아, 너 손 다쳤어?', expression: 'surprised_soft', voice: 'ep7/민지/민지32' },
            { text: '나는 뒤늦게 손가락을 소매로 감쌌다. 민지의 눈이 내 손에서 떨어지지 않았다.' },
          ],
        },
        {
          text: '피가 난 손가락을 민지의 코앞에 내민다.',
          affection: {},
          stats: { disguise: -5 },
          reply: [
            { speaker: 'minji', text: '……잠깐. 이 냄새…… 그때 그 손님한테서 났던…….', expression: 'surprised_soft', voice: 'ep7/민지/민지33', risk: { amount: 90, kind: 'bleed' } },
            { text: '나는 뒤늦게 손을 빼 소매로 감쌌다. 피가 멈추지 않아 손끝이 떨렸다.' },
          ],
        },
      ],
    },
    { speaker: 'minji', text: '다쳤어? 손 줘 봐.', voice: 'ep7/민지/민지34' },
    { speaker: 'player', text: '별거 아니야. 조금 긁혔다니까.' },
    { speaker: 'minji', text: '아까부터 왜 그렇게 숨겨? 내가 너 잡아먹기라도 할까 봐?', expression: 'smile', voice: 'ep7/민지/민지35' },
    { text: '평소 같았으면 장난처럼 들렸을 말이었다. 하지만 민지의 시선이 내 손끝에 머문 순간, 아무 대답도 할 수 없었다.' },
    { speaker: 'minji', text: '……야. 너 진짜 무서워하는 거야?', expression: 'less', voice: 'ep7/민지/민지36' },
    { text: '나는 민지를 데리고 사람들의 발길이 뜸한 골목 입구로 물러났다. 감싼 손가락은 아직 조금 따끔거렸다.', background: alleyBg },
    { speaker: 'minji', text: '너 오늘 이상해. 나오니깐 좋아하는 것 같다 가도, 내가 가까이 가면 자꾸 겁먹고.', expression: 'less', voice: 'ep7/민지/민지37' },
    { text: '민지가 내 손을 다시 잡으려다 멈췄다.' },
    { speaker: 'minji', text: '하영아. 너 나한테 숨기는 거 있지?', voice: 'ep7/민지/민지38' },

    // 민지에게 하는 고백
    { speaker: 'player', text: '(언제까지 숨길 수 있을까. 다음에도 이렇게 다치면? 그때도 민지를 속일 수 있을까?)' },
    { speaker: 'player', text: '민지야. 나 사실…… 인간이야.' },
    { text: '민지의 표정이 굳었다.' },
    { speaker: 'minji', text: '……뭐?', expression: 'surprised_soft', voice: 'ep7/민지/민지39' },
    { speaker: 'player', text: '네가 좋아한다고 했던 냄새도…… 아마 내 피 냄새였을 거야.' },
    { speaker: 'minji', text: '…야. 그런 걸로 장난치는 거 아니야', expression: 'less', voice: 'ep7/민지/민지40' },
    { speaker: 'player', text: '장난 아니야.' },
    { text: '민지는 한동안 아무 말도 하지 않았다. 그러더니 내 쪽으로 한 걸음 다가왔다.' },
    { speaker: 'minji', text: '…그럼 너, 처음 만났을 때부터 지금까지 날 속인 거야?', expression: 'less', voice: 'ep7/민지/민지41' },
    { speaker: 'player', text: '들키면 죽을까 봐 말할 수가 없었어.' },
    { speaker: 'minji', text: '내가 네 앞에서 인간 피 먹고 싶다고 떠든 것도 다 들었잖아.', expression: 'less', voice: 'ep7/민지/민지42' },
    // 선택지 3. 민지에게 대답하기
    {
      speaker: 'minji',
      text: '…그때 무슨 생각 했어? 내가 널 잡아먹을까 봐 무서웠어?',
      expression: 'less',
      voice: 'ep7/민지/민지43',
      choices: [
        {
          text: '처음엔 무서웠어. 그래도 지금은 너를 믿고 싶어.',
          affection: { minji: 10 },
          reply: [
            { speaker: 'minji', text: '…그래. 안 무서웠다면 그게 더 이상한 거겠지.', voice: 'ep7/민지/민지44' },
            { speaker: 'minji', text: '근데 지금은 믿어 보고 싶다고? 너, 그 말 책임질 수 있어?', expression: 'shy_smile', voice: 'ep7/민지/민지45' },
          ],
        },
        {
          text: '응. 네가 날 잡아먹을까 봐 무서웠어.',
          affection: { minji: 5 },
          reply: [
            { speaker: 'minji', text: '하…… 그렇게 대놓고 들으니까 좀 상처긴 하네.', expression: 'less', voice: 'ep7/민지/민지46' },
            { speaker: 'minji', text: '…뭐, 내가 네 앞에서 했던 말들을 생각하면 그럴 수 있지.', voice: 'ep7/민지/민지47' },
          ],
        },
        {
          text: '너 같은 뱀파이어는 절대 믿을 수 없어.',
          affection: { minji: -20 },
          stats: { mental: -5 },
          reply: [
            { speaker: 'minji', text: '……그렇게 생각했으면 왜 나랑 여기까지 왔는데?', expression: 'less', voice: 'ep7/민지/민지48', risk: { amount: 70, kind: 'excite' } },
            { speaker: 'player', text: '미안해. 지금 너무 무서워서 너한테 화풀이했어. 그래도 너를 믿고 싶어.' },
            { speaker: 'minji', text: '…하아. 무서운 건 알겠는데, 그런 말까지 할 필요는 없잖아.', expression: 'less', voice: 'ep7/민지/민지49' },
          ],
        },
      ],
    },
    { text: '민지는 내 소매를 붙잡았다. 피가 배어 나온 부분을 보던 민지의 눈빛이 아까와 달라졌다.' },
    { speaker: 'minji', text: '나 지금도 네 피 냄새 맡으니까… 솔직히 엄청 먹고 싶어.', voice: 'ep7/민지/민지50' },
    { text: '나는 몸을 굳혔다. 민지의 손에 힘이 들어갔다가, 곧 천천히 풀렸다.' },
    { speaker: 'minji', text: '그래도 걱정 마. 너한테 무슨 짓 하기 싫어서 꾹 참고 있으니까.', expression: 'less', voice: 'ep7/민지/민지51' },
    { text: '민지는 내 손을 놓고 주머니를 뒤졌다. 조금 전 가게에서 받아 둔 휴지를 꺼내 내밀었다.' },
    { speaker: 'minji', text: '자, 이걸로 감아. 너 진짜 손 많이 간다?', expression: 'smile', voice: 'ep7/민지/민지52' },
    { speaker: 'player', text: '너…… 화 안 났어?' },
    { speaker: 'minji', text: '화났지. 엄청. 지금도 속았다는 생각하면 좀 짜증 나.', expression: 'less', voice: 'ep7/민지/민지53' },
    { speaker: 'minji', text: '근데 네가 인간이라고 해서 우리가 같이 보낸 시간까지 가짜가 되는 건 아니잖아.', voice: 'ep7/민지/민지54' },
    { text: '나는 휴지로 손가락을 감쌌다. 민지는 조금 떨어진 곳에서 그 모습을 가만히 보고 있었다.' },
    { speaker: 'player', text: '다른 사람들한테 말할 거야?' },
    { speaker: 'minji', text: '날 그렇게 생각한 거야? 나도 생각이란게 있거든. 네가 인간이라는 걸 알면 다른 애들이 가만히 있겠어?', expression: 'surprised_soft', voice: 'ep7/민지/민지55' },
    { speaker: 'minji', text: '대신 앞으로 나한테 솔직해지겠다고 약속해. 무서우면 무섭다고, 돌아가고 싶으면 돌아가고 싶다고 말해.', voice: 'ep7/민지/민지56' },
    { speaker: 'player', text: '……응. 노력할게.' },
    { speaker: 'minji', text: '노력 말고. 약속.', expression: 'smile', voice: 'ep7/민지/민지57' },
    { text: '민지가 손가락을 내밀었다. 나는 다치지 않은 손으로 민지의 손가락을 걸었다.', cg: cg('07_74') },

    // 12월로 이어지는 약속
    { text: '학교로 돌아가는 길, 민지는 아까 뽑은 토끼 인형이 내 가방에 달려 있는지 몇 번이나 확인했다.', background: nightStreetBg },
    { speaker: 'minji', text: '근데 넌 언젠가는 인간 세상으로 돌아가겠지?', voice: 'ep7/민지/민지58' },
    { speaker: 'player', text: '……응. 원래 내가 살던 곳이니까.' },
    { speaker: 'minji', text: '그럼 나는…?', expression: 'less', voice: 'ep7/민지/민지59' },
    { text: '나는 민지를 바라봤다. 민지는 앞을 보며 걸었지만 내 대답을 기다리고 있었다.' },
    { speaker: 'minji', text: '나도 같이 가고 싶다고 하면, 너는 어떨 것 같아?', expression: 'shy_smile', voice: 'ep7/민지/민지60' },
    { speaker: 'player', text: '그건…….' },
    { speaker: 'minji', text: '아, 나 그냥 지금 대답 안들을래. 12월에 답 해줘.', expression: 'smile', voice: 'ep7/민지/민지61' },
    { speaker: 'minji', text: '그때까지 나 피해 다니면 진짜 화낸다.', expression: 'bigsmile', voice: 'ep7/민지/민지62' },
    { text: '말은 그렇게 하면서도 민지는 내 다친 손이 아닌 반대쪽 손을 잡았다.' },
    { text: '나는 이번에는 피하지 않았다.' },
    { name: 'END', text: '민지와 나눈 비밀' },
  ],
  // 민지 루트 배드엔딩. 피 냄새에 이끌려
  [
    { speaker: 'minji', text: '잠깐…… 이 냄새, 인간 피야……?', expression: 'surprised_soft', voice: 'ep7/민지/민지63' },
    { text: '민지가 숨을 들이마셨다. 나를 보던 눈빛이 점점 달라졌다.' },
    { speaker: 'player', text: '민지야, 잠깐만…….' },
    { speaker: 'minji', text: '……너무…… 맛있는 냄새가 나……', expression: 'less', voice: 'ep7/민지/밈지64' },
    { text: '민지는 나를 붙잡은 손을 놓지 못했다. 내가 몸을 빼려 했지만 이미 늦었다.', cg: cg('09_93') },
    { text: '결국 나는 민지에게 인간의 피를 빼앗긴 채 쓰러졌다.', hidePortrait: true },
    { name: 'BAD END', text: '참지 못한 식욕' },
  ],
);

// 11월 에밀리 루트. 대답을 기다리는 정원
const EMILY_ROUTE = withBadEnding(
  [
    // 학교 뒤 정원
    { text: '에밀리에게 정원으로 가겠다고 답장을 보냈다.', background: dormRoomBg },
    { text: '학교 뒤편으로 향하자 사람들의 목소리가 멀어졌다. 정원 안쪽에는 가로등 불빛이 희미하게 닿고 있었다.', background: roseGardenBg },
    { text: '에밀리는 꽃이 핀 화단 앞에 서 있었다. 내가 다가가자 나를 보더니 살짝 고개를 돌렸다.', stage: ['emily'], cg: cg('07_75') },
    { speaker: 'emily', text: '왔구나. 너무 늦어서 그냥 갈려고 했는데.', voice: 'ep7/에밀리/에밀리5' },
    { speaker: 'player', text: '나 그렇게 늦지 않았는데?' },
    { speaker: 'emily', text: '그렇다면 내가 조금 일찍 온 모양이지.', voice: 'ep7/에밀리/에밀리6' },
    { text: '에밀리는 내 얼굴을 한 번 보고는 앞장서 걸었다. 나는 그 옆에 나란히 섰다.', cg: null },
    { speaker: 'player', text: '그런데 여기서 무슨 이야기를 하려고 부른 거야?' },
    { speaker: 'emily', text: '인간 세상에서 돌아온 뒤로 계속 마음에 걸리는 일이 있었는데.', voice: 'ep7/에밀리/에밀리7' },
    { speaker: 'player', text: '메이드카페에서 민지가 소란 피운 일?' },
    { speaker: 'emily', text: '손님이 다쳤을 때, 너는 민지를 막으면서도 손님의 상태를 살피더군.', voice: 'ep7/에밀리/에밀리8' },
    { speaker: 'emily', text: '그리고 그때 네게서 희미하게 나던 향이…… 손님의 피 냄새와 비슷했어.', voice: 'ep7/에밀리/에밀리9' },
    { text: '에밀리의 말에 몸이 굳었다. 그날 내 상처를 들키지 않으려고 숨겼는데, 냄새는 감추지 못한 걸까.' },
    { speaker: 'player', text: '손님 피 냄새가 내 옷에 밴 거 아닐까?' },
    { speaker: 'emily', text: '처음엔 나도 그렇게 생각했지. 하지만 네가 인간 세상에 대해 지나치게 익숙한 것도 그렇고……', voice: 'ep7/에밀리/에밀리10' },
    { speaker: 'emily', text: '그래서 네가 인간일지도 모른다고 생각했단다.', voice: 'ep7/에밀리/에밀리11' },
    { speaker: 'player', text: '……뭐?' },
    { speaker: 'emily', text: '네 입으로 직접 듣고 싶어. 너 정체가 뭐야?', voice: 'ep7/에밀리/에밀리12' },
    { speaker: 'emily', text: '하영아. 내가 잘못 짚은 거라면, 지금 말해줘.', voice: 'ep7/에밀리/에밀리13' },
    { text: '나는 입을 열었다가 다물었다. 에밀리는 재촉하지 않고 내 얼굴을 바라봤다.' },
    { speaker: 'emily', text: '지금 당장 대답하지 않아도 괜찮아. 조금 걷자. 준비가 되면 그때 이야기해 주렴.', voice: 'ep7/에밀리/에밀리14' },
    { text: '에밀리는 천천히 앞장섰다. 나는 떨리는 손을 주머니에 넣고 그 뒤를 따라갔다.' },

    // 에밀리가 보여 준 꽃
    { text: '에밀리는 정원 한쪽에 남아 있는 붉은 장미 앞에서 멈췄다.' },
    { speaker: 'emily', text: '날이 추워졌는데 아직 피어 있네. 지난번에 왔을 때보다 더 붉어진 것 같아.', voice: 'ep7/에밀리/에밀리15' },
    { text: '에밀리는 내 대답을 기다려 주려는 듯 장미를 바라봤다. 침묵이 길어지자 나도 꽃으로 시선을 돌렸다.' },
    { speaker: 'player', text: '에밀리는 꽃 좋아해?' },
    { speaker: 'emily', text: '싫어하지 않아. 빨간 장미는 아름답지만 동시에 꽤 솔직한 꽃이거든. 사랑과 욕망이라는 감정을 숨김없이 드러내니까.', voice: 'ep7/에밀리/에밀리16' },
    { speaker: 'emily', text: '그러고 보니 누군가와 여기에 온 건 처음이군.', voice: 'ep7/에밀리/에밀리17' },
    // 위험 상황 ① 에밀리가 가까이 다가옴 + 선택지 1. 장미 앞에서
    {
      text: '에밀리가 꽃을 살펴보며 내 쪽으로 몸을 기울였다. 은발이 내 어깨 가까이 흘러내렸다.',
      risk: { amount: 30, kind: 'excite' },
      choices: [
        {
          text: '여기 예쁘다. 불러 줘서 고마워.',
          affection: { emily: 5 },
          reply: [
            { speaker: 'emily', text: '내가 고른 곳이니까 당연히 아름답지.', voice: 'ep7/에밀리/에밀리18' },
            { text: '에밀리는 꽃 쪽으로 고개를 돌렸지만, 입가에 작은 미소가 걸려 있었다.' },
          ],
        },
        {
          text: '꽃보다 네가 더 눈에 들어오는데.',
          affection: { emily: 10 },
          reply: [
            { speaker: 'emily', text: '……뭐?', voice: 'ep7/에밀리/에밀리19' },
            { text: '에밀리가 갑자기 나를 돌아봤다. 얼굴이 더 가까워지자 심장이 빨리 뛰었다.', risk: { amount: 20, kind: 'excite' } },
            { speaker: 'emily', text: '그런 말을 아무렇지도 않게 하는구나. 너, 정말…….', voice: 'ep7/에밀리/에밀리20' },
            { text: '에밀리는 말을 끝내지 못하고 한 걸음 물러섰다. 귀가 조금 빨개져 있었다.' },
          ],
        },
        {
          text: '너랑 있는 건 시간 낭비야.',
          affection: { emily: -15 },
          stats: { charm: -3 },
          reply: [
            { speaker: 'emily', text: '…그렇게까지 말할 필요는 없지 않니?', voice: 'ep7/에밀리/에밀리21', risk: { amount: 70, kind: 'excite' } },
            { speaker: 'player', text: '미안해. 네가 무슨 말을 할지 무서워서 괜히 날카롭게 말했어.' },
            { speaker: 'emily', text: '괜찮아. 하지만 내 이야기는 끝까지 들어 줬으면 좋겠구나.', voice: 'ep7/에밀리/에밀리22' },
          ],
        },
      ],
    },
    { speaker: 'player', text: '그 꽃, 가까이서 봐도 돼?' },
    { speaker: 'emily', text: '조심하렴. 줄기에 가시가 있으니까.', voice: 'ep7/에밀리/에밀리23' },
    { text: '내가 꽃 쪽으로 손을 뻗은 순간, 옷소매가 가지에 걸렸다. 빼내려다가 가시에 손끝이 긁혔다.' },
    { speaker: 'player', text: '아…….' },
    // 위험 상황 ② 출혈 (실제 피가 나서 정신력 회피 없이 위장도만 적용) + 선택지 2. 가시에 긁힌 손
    {
      text: '손가락에 붉은 피가 맺혔다. 에밀리가 내 손을 바라봤다.',
      cg: cg('07_76'),
      risk: { amount: 80, kind: 'bleed' },
      choices: [
        {
          text: '손수건으로 곧바로 상처를 감싼다.',
          affection: {},
          reply: [
            { text: '나는 주머니에서 손수건을 꺼내 손가락을 감쌌다.', risk: { amount: -10, kind: 'calm' } },
            { speaker: 'emily', text: '우선 상처부터 지혈하렴. 손수건을 꽉 누르고 있어.', voice: 'ep7/에밀리/에밀리24' },
          ],
        },
        {
          text: '“괜찮아.” 하고 손을 가리지 않은 채 에밀리에게 다가간다.',
          affection: {},
          reply: [
            { text: '피가 맺힌 손을 내린 채 괜찮다고 말하려는 순간, 에밀리의 표정이 굳었다.', risk: { amount: 70, kind: 'bleed' } },
            { text: '나는 뒤늦게 손수건으로 손을 감쌌다. 에밀리는 물러서지도 못한 채 내 손을 바라보고 있었다.' },
          ],
        },
        {
          text: '가시에 긁힌 손을 가리지 않은 채 에밀리에게 보여 준다.',
          affection: {},
          stats: { disguise: -5 },
          reply: [
            { text: '에밀리의 시선이 내 손끝에 고정됐다. 나는 그녀의 눈빛이 달라지는 걸 보고 급히 손수건을 꺼냈다.', risk: { amount: 90, kind: 'bleed' } },
          ],
        },
      ],
    },
    { speaker: 'emily', text: '하영아. 방금 그 냄새…….', voice: 'ep7/에밀리/에밀리25' },
    { speaker: 'player', text: '꽃 냄새 아니야?' },
    { speaker: 'emily', text: '내가 그런 것도 구별하지 못할 거라 생각하니?', voice: 'ep7/에밀리/에밀리26' },
    { text: '에밀리가 가까이 다가왔다가 멈췄다. 평소 같으면 내 반응을 놀렸을 텐데, 지금은 웃고 있지 않았다.', cg: null },
    { speaker: 'emily', text: '네 피에서 나는 향이야. 틀림없어. 내가 맡았던 인간의 피 냄새와 똑같아…….', voice: 'ep7/에밀리/에밀리27' },
    { text: '에밀리는 말끝을 흐렸다. 나는 손수건을 쥔 손에 힘을 줬다.' },
    { text: '에밀리는 이미 나를 의심하고 있었다. 더 숨기려 해도 이제는 내 입으로 말해야 할 것 같았다.' },

    // 에밀리에게 하는 고백
    { speaker: 'player', text: '에밀리. 나 네게 할 말이 있어.' },
    { speaker: 'emily', text: '뭔데?', voice: 'ep7/에밀리/에밀리28' },
    { speaker: 'player', text: '나…… 뱀파이어가 아니야. 인간이야.' },
    { speaker: 'emily', text: '…정말이었구나.', voice: 'ep7/에밀리/에밀리29' },
    { text: '에밀리는 내 손과 얼굴을 번갈아 바라봤다. 의심은 했어도 직접 듣고 나니 믿기 어려운 것 같았다.' },
    { speaker: 'emily', text: '네가 진짜 인간이라고?', voice: 'ep7/에밀리/에밀리30' },
    { speaker: 'emily', text: '처음부터? 우리가 처음 수업에서 만났을 때부터?', voice: 'ep7/에밀리/에밀리31' },
    { speaker: 'player', text: '응. 처음부터.' },
    { text: '에밀리는 나에게서 한 걸음 물러났다. 손을 뻗으면 닿을 수 있던 거리가 갑자기 멀어진 것 같았다.' },
    { speaker: 'emily', text: '역시…… 그때 내가 맡았던 향도 네 피 냄새였구나.', voice: 'ep7/에밀리/에밀리32' },
    { speaker: 'player', text: '내 피 냄새였을 거야.' },
    { speaker: 'emily', text: '잠깐…… 막상 직접 들으니 머릿속이 정리가 안 되는군.', voice: 'ep7/에밀리/에밀리33' },
    { text: '에밀리는 이마를 짚었다. 무언가 말을 하려다가 다시 입을 다물었다.', cg: cg('07_77') },
    { speaker: 'player', text: '미안해. 말하고 싶었는데, 네가 날 어떻게 볼지 무서웠어.' },
    { speaker: 'emily', text: '내가 널 잡아먹을까 봐?', voice: 'ep7/에밀리/에밀리34' },
    { speaker: 'player', text: '……응. 처음에는 그랬어.' },
    { speaker: 'emily', text: '처음에는?', voice: 'ep7/에밀리/에밀리35' },
    // 선택지 3. 에밀리에게 전할 말
    {
      speaker: 'player',
      text: '지금은 네가 나한테 어떤 대답을 할지 더 무서워.',
      choices: [
        {
          text: '너와 보낸 시간까지 거짓말이었던 건 아니야.',
          affection: { emily: 10 },
          reply: [
            { speaker: 'emily', text: '……참 곤란하게 만드는구나.', voice: 'ep7/에밀리/에밀리36' },
            { speaker: 'emily', text: '너를 탓하고 싶다가도, 함께했던 시간이 떠올라 쉽게 그러지도 못하겠어.', voice: 'ep7/에밀리/에밀리37' },
          ],
        },
        {
          text: '널 속여서 미안해. 화가 나는 것도 이해해.',
          affection: { emily: 5 },
          reply: [
            { speaker: 'emily', text: '화가 나지 않는다면 거짓말이겠지.', voice: 'ep7/에밀리/에밀리38' },
            { speaker: 'emily', text: '하지만 네가 왜 말하지 못했는지는 어느 정도 이해해.', voice: 'ep7/에밀리/에밀리39' },
          ],
        },
        {
          text: '네가 뭘 느끼든 나랑 상관없어.',
          affection: { emily: -20 },
          stats: { charm: -5 },
          reply: [
            { speaker: 'emily', text: '나를 속인 것도 모자라 그런 말까지 하는구나.', voice: 'ep7/에밀리/에밀리40', risk: { amount: 70, kind: 'excite' } },
            { speaker: 'player', text: '미안해. 겁이 나서 모진 말을 했어. 너와 보낸 시간은 진심이었어.' },
            { speaker: 'emily', text: '…그런 말을 이제 와서 한들 무슨 소용이겠니.', voice: 'ep7/에밀리/에밀리41' },
          ],
        },
      ],
    },
    { speaker: 'emily', text: '나는 왜인지 모르겠는데 계속 너한테 끌렸어. 근데 이유가 네 피 때문이라면…', voice: 'ep7/에밀리/에밀리42', cg: null },
    { text: '말을 잇던 에밀리가 고개를 저었다.' },
    { speaker: 'emily', text: '너와 함께 있을 때 내가 느꼈던 감정까지 전부 가짜였다고 생각하고 싶지는 않아.', voice: 'ep7/에밀리/에밀리43' },
    { speaker: 'emily', text: '그런데 네가 인간이라는 걸 알게 되니 그 기억들을 어떻게 받아들여야 할지 모르겠어.', voice: 'ep7/에밀리/에밀리44' },
    { speaker: 'player', text: '내가 인간이라서 싫어졌어?' },
    { speaker: 'emily', text: '지금 바로… 대답할 수 있는 질문은 아닌거 같아.', voice: 'ep7/에밀리/에밀리45' },
    { text: '잠깐 침묵이 흘렀다. 에밀리는 여전히 나를 바라보고 있었지만, 이전처럼 다가오지는 않았다.' },
    { speaker: 'emily', text: '다른 사람에게도 말했니?', voice: 'ep7/에밀리/에밀리46' },
    { speaker: 'player', text: '아니. 지금은 너한테만 말한 거야.' },
    { speaker: 'emily', text: '한 가지는 약속할게. 다른 사람에게 네 정체를 말하는 일은 없을 거야.', voice: 'ep7/에밀리/에밀리47' },
    { text: '나는 그제야 조금 숨을 쉴 수 있었다. 하지만 에밀리의 표정은 여전히 복잡했다.' },

    // 아직 하지 못한 대답
    { speaker: 'emily', text: '하영아. 나에게 시간을 줄 수 있니?', voice: 'ep7/에밀리/에밀리48' },
    { speaker: 'player', text: '시간?' },
    { speaker: 'emily', text: '너를 어떻게 대해야 할지, 그리고 내가 네 곁에 있어도 되는지 생각하고 싶어.', voice: 'ep7/에밀리/에밀리49' },
    { speaker: 'emily', text: '네 피 냄새를 맡고도 아무렇지 않을 자신은 없어…… 그래도 너는 나에게 특별한 사람이야.', voice: 'ep7/에밀리/에밀리50' },
    { speaker: 'player', text: '……응. 기다릴게.' },
    { speaker: 'emily', text: '미안하구나. 먼저 너를 불러 놓고 이런 부탁까지 하게 되어서.', voice: 'ep7/에밀리/에밀리51' },
    { speaker: 'player', text: '아니야. 내가 이제야 솔직히 말했잖아.' },
    { text: '에밀리는 내 손에 감긴 손수건을 한 번 더 바라봤다.' },
    { speaker: 'emily', text: '상처는 잘 가리고 다니고 오늘처럼 피가 나면 바로 숨기고.', voice: 'ep7/에밀리/에밀리52' },
    { speaker: 'player', text: '알겠어.' },
    { speaker: 'emily', text: '그리고…… 12월에 다시 여기서 만나자. 그때는 내가 먼저 이야기할게.', voice: 'ep7/에밀리/에밀리53' },
    { text: '에밀리는 나보다 먼저 정원을 나갔다. 붙잡고 싶었지만 지금은 그러지 않았다.', hidePortrait: true },
    { speaker: 'player', text: '(12월. 그때 에밀리는 나에게 어떤 말을 할까.)' },
    { text: '나는 손수건을 꼭 쥔 채 한동안 장미 앞에 서 있었다.' },
    { name: 'END', text: '아직 끝나지 않은 대답' },
  ],
  // 에밀리 루트 배드엔딩. 장미 아래의 냄새
  [
    { speaker: 'emily', text: '이 향…… 인간의 피잖아.', voice: 'ep7/에밀리/에밀리54' },
    { text: '에밀리의 시선이 내 손에 고정됐다. 가까이 다가온 얼굴에서 평소의 여유가 사라져 있었다.' },
    { speaker: 'player', text: '에밀리, 잠깐만…….' },
    { speaker: 'emily', text: '물러나…… 아니, 잠깐…….', voice: 'ep7/에밀리/에밀리55' },
    { text: '에밀리는 내 손을 놓으려 했지만 짙어진 피 냄새를 견디지 못했다.', cg: cg('09_94') },
    { text: '그날 밤, 나는 정원에서 정체를 들킨 채 목숨을 잃었다.', hidePortrait: true },
    { name: 'BAD END', text: '장미 아래의 인간' },
  ],
);

// 11월 시영 루트. 내가 무서워
const SIYEONG_ROUTE = withBadEnding(
  [
    // 울고 있던 이유
    { text: '시영이의 이야기를 들은 뒤 겉옷을 걸치고 다시 나왔다. 시영이는 복도 의자에 앉아 있었다. 눈가는 조금 진정됐지만 여전히 나를 보는 표정이 불안했다.', stage: ['siyeong'], background: dormHallBg },
    { speaker: 'player', text: '시영아. 어디로 가고 싶어?' },
    { speaker: 'siyeong', text: '옥상에 가자. 거기는 지금 아무도 없을 거야.', voice: 'ep7/시영/시영8' },
    { text: '우리는 말없이 기숙사 계단을 올라갔다. 옥상 문을 열자 차가운 밤바람이 불어왔다.', background: dormRooftopBg, stage: ['siyeong'] },
    { text: '시영이는 난간 앞에 섰다가 품에 꼭 쥐고 있던 작은 방울을 내려다봤다.', cg: cg('07_79') },
    { speaker: 'player', text: '그거…… 고양이 거야?' },
    { speaker: 'siyeong', text: '응. 학교로 데려왔을 때 달아 줬어. 내가 방에 들어가면 이 소리부터 들렸는데…….', voice: 'ep7/시영/시영9' },
    { text: '시영이는 방울을 손가락으로 살짝 움직였다. 작은 소리가 한 번 나고 멈췄다.' },
    { speaker: 'siyeong', text: '어제 물그릇이 깨지면서 그 애가 발을 다쳤어. 바로 상처를 봐줬어야 했는데…….', voice: 'ep7/시영/시영10' },
    { speaker: 'siyeong', text: '피 냄새가 나니까 갑자기 아무 생각도 안 났어. 그 애가 놀라서 벗어나려고 했는데도… 나는 멈추지 못했어.', voice: 'ep7/시영/시영11' },
    { speaker: 'player', text: '시영아…….' },
    { speaker: 'siyeong', text: '내가 매일 안아 주던 애야. 나를 보면 먼저 다가왔는데…… 내가 그 애를 죽였어.', voice: 'ep7/시영/시영12' },
    { text: '시영이는 방울을 쥔 손을 가슴에 붙였다. 한참을 고개 숙이고 있던 시영이가 다시 입을 열었다.', cg: null },
    { speaker: 'siyeong', text: '나 왜 뱀파이어로 태어났을까. 그냥 인간으로 태어났으면 좋았을 텐데…….', voice: 'ep7/시영/시영13' },
    { speaker: 'siyeong', text: '가끔은 내가 무서워. 소중한 애한테도 그런 짓을 했는데, 또 이성을 잃으면 어떡하지?', voice: 'ep7/시영/시영14' },
    { speaker: 'player', text: '많이 무서웠겠다. 혼자 계속 그 생각을 하고 있었어?' },
    { speaker: 'siyeong', text: '응. 너한테까지 이런 모습 보여 주기 싫었는데…… 혼자 있으니까 견딜 수가 없었어.', voice: 'ep7/시영/시영15' },
    { text: '시영이가 천천히 내 소매를 잡았다. 손끝이 떨리고 있었다.' },
    { speaker: 'siyeong', text: '하영아…… 잠깐만 안아도 돼?', voice: 'ep7/시영/시영16' },
    { speaker: 'player', text: '응. 괜찮아.' },
    // 위험 상황 ① 시영이 하영을 안음
    { text: '시영이가 내 허리를 끌어안았다. 나는 조심스럽게 시영이의 등을 토닥였다. 갑자기 가까워진 거리에 얼굴이 뜨거워졌다.', risk: { amount: 50, kind: 'excite' } },
    { text: '그때 시영이의 손이 멈췄다. 내 어깨에 닿아 있던 얼굴이 조금 들렸다.' },
    { speaker: 'siyeong', text: '…하영아. 너 인간이지?', voice: 'ep7/시영/시영17', cg: cg('07_80') },
    { speaker: 'player', text: '뭐……?' },
    { speaker: 'siyeong', text: '나 사실…어릴 때 인간을 먹어 본 적 있어. 가까이서 냄새를 맡으니까…… 확실히 알겠어.', voice: 'ep7/시영/시영18' },
    { text: '온몸이 굳었다. 들키지 않으려고 억눌렀던 두려움이 한꺼번에 밀려왔다. 긴장할수록 피가 빠르게 돌고, 냄새도 짙어질 것이다.' },
    { speaker: 'siyeong', text: '정신 차려야 해…… 하영이한테 이러면 안 돼….', voice: 'ep7/시영/시영19' },
    // 선택지 1. 정체를 알아챈 시영
    {
      text: '시영이는 나를 안은 팔을 놓으려는 듯했지만 손에 힘이 들어갔다. 떨리던 눈이 내 목을 향했다.',
      cg: null,
      choices: [
        {
          text: '시영아, 나를 봐. 천천히 떨어져 줘.',
          affection: { siyeong: 5 },
          reply: [
            { text: '나는 숨을 천천히 내쉬며 시영이의 어깨를 붙잡았다.' },
            { speaker: 'siyeong', text: '응… 놓아야 하는데…', voice: 'ep7/시영/시영20' },
          ],
        },
        {
          text: '괜찮아. 네가 날 해치지 않을 거라고 믿어.',
          affection: { siyeong: 10 },
          reply: [
            { text: '나는 시영이를 다독이려고 안고 있던 팔에 힘을 줬다. 가까이 닿아 있는 동안 불안해진 몸에서 피가 더 빠르게 돌았다.', risk: { amount: 20, kind: 'excite' } },
          ],
        },
        {
          text: '네가 무서워. 괴물 같아.',
          affection: { siyeong: -20 },
          stats: { mental: -5 },
          reply: [
            { speaker: 'siyeong', text: '…괴물이라고…?', voice: 'ep7/시영/시영21', risk: { amount: 80, kind: 'excite' } },
            { text: '시영이의 손에 힘이 들어갔다. 나는 놀라 급히 말을 고쳤다.' },
            { speaker: 'player', text: '미안해. 무서워서 심하게 말했어. 일단 나를 놓아 줘.' },
          ],
        },
      ],
    },
    { speaker: 'siyeong', text: '하영아, 미안해. 빨리…… 나한테서 도망가.', voice: 'ep7/시영/시영22' },
    { speaker: 'player', text: '시영아, 같이 진정하자. 일단 손부터 놔 줘.' },
    { speaker: 'siyeong', text: '안 돼…… 나 또…….', voice: 'ep7/시영/시영23' },
    { text: '시영이가 갑자기 내 팔을 잡아당겼다. 나는 뒤로 물러나려 했지만 시영이는 나를 붙잡은 채 벽 쪽으로 밀어붙였다.', cg: cg('07_81') },
    { speaker: 'player', text: '시영아! 잠깐만!' },
    // 위험 상황 ② 몸싸움 중 피가 빠르게 돈다 + 선택지 2. 시영이를 떼어 놓기
    {
      text: '내 목을 향해 다가오는 시영이의 어깨를 붙잡고 밀어냈다. 우리는 옥상 문 앞에서 몸이 엉킨 채 휘청거렸다. 겁이 날수록 피가 빨리 돌았다.',
      risk: { amount: 60, kind: 'excite' },
      choices: [
        {
          text: '“시영아, 나야! 잠깐만 멈춰!”',
          affection: {},
          reply: [
            { text: '나는 시영이의 팔을 밀어내며 숨을 가다듬으려 했다. 내 목소리에 시영이의 손이 잠깐 멈췄다.', risk: { amount: -10, kind: 'calm' } },
          ],
        },
        {
          text: '시영이를 밀치고 옥상 문으로 뛰어간다.',
          affection: {},
          reply: [
            { text: '급하게 문을 열려다 문고리의 날카로운 부분에 손이 긁혔다. 상처에서 피가 나자 시영이의 시선이 내 손으로 쏠렸다.', risk: { amount: 70, kind: 'bleed' } },
            { text: '나는 급히 소매로 상처를 감쌌다. 뒤따라온 시영이가 다시 내 팔을 붙잡았다.' },
          ],
        },
        {
          text: '문고리에 긁힌 손을 가리지 않고 시영이를 밀어낸다.',
          affection: {},
          stats: { disguise: -5 },
          reply: [
            { text: '옥상 문고리를 잡다가 손끝이 쓸렸다. 그 손으로 시영이를 밀어내자 피 냄새가 가까이 퍼졌고 시영이의 눈빛이 흔들렸다.', risk: { amount: 90, kind: 'bleed' } },
            { speaker: 'player', text: '안 돼…… 시영아, 잠깐만!' },
            { text: '나는 뒤늦게 소매로 상처를 감쌌다.' },
          ],
        },
      ],
    },
    { speaker: 'player', text: '시영아, 무서워…… 제발 나 좀 놔 줘.' },
    { text: '그 말에 시영이의 손이 굳었다. 시영이는 내 얼굴을 바라보다가, 내 팔을 붙잡고 있던 자기 손으로 시선을 내렸다.', cg: null },
    { speaker: 'siyeong', text: '내가…… 하영이한테도…….', voice: 'ep7/시영/시영24' },
    { text: '시영이의 손가락 사이에서 아까 쥐고 있던 방울이 바닥으로 떨어졌다. 작은 소리에 시영이의 눈빛이 흔들렸다.' },
    { speaker: 'siyeong', text: '그 애한테 했던 짓을…… 너한테도 하려고 했어.', voice: 'ep7/시영/시영25' },
    { text: '시영이는 내 팔을 놓고 뒷걸음질 쳤다. 나도 벽에 기댄 채 거칠어진 숨을 골랐다.' },
    { speaker: 'player', text: '시영아…….' },
    { speaker: 'siyeong', text: '미안해. 나 진짜 너를…….', voice: 'ep7/시영/시영26' },
    { text: '시영이는 끝내 말을 잇지 못했다. 떨어진 방울을 주워 쥔 채 내 곁을 피해 옥상 문으로 달려갔다.' },
    { speaker: 'player', text: '시영아, 잠깐만!' },
    { text: '문이 닫혔다. 나는 시영이를 쫓아가지 못하고 그 자리에 서 있었다.', hidePortrait: true },
    { text: '시영이는 내가 인간이라는 걸 알아챘다. 그리고 나를 놓아줬지만, 서로에게 하고 싶은 말은 아무것도 끝내지 못했다.' },
    { text: '그날 이후 시영이에게 연락했지만 답이 오지 않았다. 다시 마주하면 무슨 말을 해야 할까. 그 답을 찾지 못한 채 11월이 지나갔다.' },
    { name: 'END', text: '닫힌 옥상 문' },
  ],
  // 시영 루트 배드엔딩. 멈추지 못한 충동
  [
    { speaker: 'siyeong', text: '하영아…… 도망가…….', voice: 'ep7/시영/시영27' },
    { text: '시영이는 나를 놓으려고 했지만 짙어진 피 냄새에 다시 내 팔을 붙잡았다.', cg: cg('09_95') },
    { speaker: 'player', text: '시영아, 제발……!' },
    { speaker: 'siyeong', text: '미안해…… 이번에도 멈출 수가 없어…….', voice: 'ep7/시영/시영28' },
    { text: '시영이를 밀어내려 했지만 몸에 힘이 풀렸다. 그날 밤, 나는 옥상에서 피를 빼앗기고 목숨을 잃었다.', hidePortrait: true },
    { name: 'BAD END', text: '멈추지 못한 손' },
  ],
);

// 12월: 11월에 함께한 히로인 (11월 선택 기록으로 정함, 아무도 고르지 않았으면 'none')
// 에피소드 테스트 화면에서는 setDecemberPartnerOverride로 바꿔서 봄
export type DecemberPartner = Heroine | 'none';
let decemberPartnerOverride: DecemberPartner | null = null;

export function setDecemberPartnerOverride(partner: DecemberPartner | null) {
  decemberPartnerOverride = partner;
}

// 11월 선택 기록: [첫 선택지, 데이트 상대 선택지(0 민지 · 1 에밀리 · 2 시영 · 3 혼자)]
// 첫 선택지에서 연락을 끊었으면(④) 데이트 상대 선택 없이 끝나서 기록이 하나뿐
const NOVEMBER_PARTNERS: DecemberPartner[] = ['minji', 'emily', 'siyeong', 'none'];

export function getDecemberPartner(): DecemberPartner {
  if (decemberPartnerOverride) return decemberPartnerOverride;
  const picks = loadChoices('month-11');
  return NOVEMBER_PARTNERS[picks?.[1] ?? 3] ?? 'none';
}

const partnerIs = (partner: DecemberPartner) => () => getDecemberPartner() === partner;

// 12월 민지 루트. 너와 함께 가는 곳
const MINJI_ROUTE_12 = withBadEnding(
  [
    // 11월의 질문
    { text: '12월이 되었다. 그날 밤 인간 세상에서 돌아온 뒤로도 민지가 마지막에 했던 말이 계속 떠올랐다.', background: dormRoomBg, hidePortrait: true },
    { text: '‘나도 같이 가고 싶다고 하면, 너는 어떨 것 같아?’' },
    { text: '그때 나는 제대로 대답하지 못했다. 인간이라는 걸 밝히고도 무사했다는 안도감과 민지의 눈빛이 한꺼번에 떠올랐기 때문이다.' },
    { text: '휴대폰이 울렸다. 민지에게서 사진이 한 장 도착했다.' },
    { text: '사진 속에는 지난번 오락실에서 뽑았던 것과 같은 토끼 인형이 있었다. 그 옆에는 과자와 음료가 잔뜩 놓여 있었다.' },
    { speaker: 'minji', text: '「네 토끼. 친구 생김. 준비하고 나와.」', expression: 'smile', voice: 'ep8/민지/민지1' },
    { speaker: 'player', text: '「갑자기 어디를?」' },
    { speaker: 'minji', text: '「나와 보면 알지. 10분 준다.」', voice: 'ep8/민지/민지2' },
    { text: '메시지에 답을 쓰기도 전에 전화가 걸려 왔다.' },
    { speaker: 'minji', text: '야, 설마 아직도 누워 있어?', expression: 'less', voice: 'ep8/민지/민지3' },
    { speaker: 'player', text: '네가 방금 연락했잖아.' },
    { speaker: 'minji', text: '그러니까 10분 줬잖아. 따뜻하게 입고 나와. 기숙사 뒤에서 기다릴게.', voice: 'ep8/민지/민지4' },
    { text: '전화를 끊기 직전, 민지의 목소리가 한 번 더 들렸다.' },
    { speaker: 'minji', text: '그리고 저번에 내가 물어본 거. 오늘은 대답 듣고 싶어.', voice: 'ep8/민지/민지5' },

    // 이번에는 네가 가고 싶은 곳
    { text: '민지는 지난번 인간 세상으로 향했던 비밀 통로 앞에 서 있었다. 한 손에는 봉투를 들고 있었다.', background: secretPassageBg, stage: ['minji'], cg: cg('08_82') },
    { speaker: 'player', text: '또 몰래 나가는 거야?' },
    { speaker: 'minji', text: '응. 이번에도 다른 애들 말고 우리 둘이.', expression: 'smile', voice: 'ep8/민지/민지6' },
    { speaker: 'player', text: '그 봉투에 든 건 뭐야?' },
    { speaker: 'minji', text: '가 보면 알아. 얼른 가자.', voice: 'ep8/민지/민지7' },
    { text: '민지는 앞장서 통로 안으로 들어갔다. 나는 가방에 달린 토끼 인형을 한 번 만진 뒤 그 뒤를 따라갔다.' },
    { text: '통로를 지나자 겨울밤의 차가운 공기가 얼굴에 닿았다. 늦은 시간에도 불이 켜진 편의점과 버스 정류장이 보였다.', background: winterStreetBg, hidePortrait: true },
    { speaker: 'minji', text: '자, 어디 갈래?', voice: 'ep8/민지/민지8' },
    { speaker: 'player', text: '응? 네가 가자고 한 거 아니었어?' },
    { speaker: 'minji', text: '저번에는 내가 가고 싶은 데만 갔잖아. 오늘은 네가 가고 싶은 데 가자고.', voice: 'ep8/민지/민지9' },
    { speaker: 'player', text: '민지가 웬일이야.' },
    { speaker: 'minji', text: '왜. 싫어? 그럼 옷이나 보러 가고.', expression: 'less', voice: 'ep8/민지/민지10' },
    { speaker: 'player', text: '아니, 좋아. 그러면 내가 자주 가던 곳이 있어.' },
    { text: '나는 민지를 데리고 작은 공원 옆 벤치로 갔다. 학교에 가기 전 이 근처에서 버스를 기다리곤 했다.' },
    { speaker: 'minji', text: '여기였어? 엄청 특별한 데일 줄 알았는데.', voice: 'ep8/민지/민지11' },
    { speaker: 'player', text: '특별한 데는 아니야. 그냥 예전에 자주 앉아 있었거든.' },
    { speaker: 'minji', text: '너 여기 앉아서 뭐 했는데?', voice: 'ep8/민지/민지12' },
    { speaker: 'player', text: '버스 기다리고, 휴대폰 보고……. 가끔 아무 생각 없이 앉아 있기도 했어.' },
    { speaker: 'minji', text: '그럼 내가 같이 아무 생각 안 해 줄게.', expression: 'smile', voice: 'ep8/민지/민지13' },
    { text: '민지는 벤치에 앉으며 자기 옆자리를 두드렸다. 나는 웃으며 그 옆에 앉았다.' },
    { speaker: 'minji', text: '아, 맞다. 이거.', voice: 'ep8/민지/민지14' },
    { text: '민지가 봉투에서 따뜻한 음료와 붕어빵을 꺼냈다.' },
    { speaker: 'player', text: '언제 샀어?' },
    { speaker: 'minji', text: '너 기다리면서 네가 좋아할 것 같아서 샀는데…', expression: 'shy_smile', voice: 'ep8/민지/민지15' },
    { speaker: 'player', text: '응. 엄청 좋아해.' },
    { speaker: 'minji', text: '다행이네. 안 좋아하면 네 것까지 내가 먹으려고 했거든.', expression: 'bigsmile', voice: 'ep8/민지/민지16' },
    { speaker: 'player', text: '결국 네가 먹고 싶어서 산 거 아니야?' },
    { speaker: 'minji', text: '허. 나를 뭘로 보는거야.', expression: 'less', voice: 'ep8/민지/민지17' },
    { text: '민지가 내 손에 음료를 쥐여 줬다. 차가워진 손에 온기가 천천히 퍼졌다.' },
    { speaker: 'minji', text: '여기 오니까 좋아?', expression: 'smile', voice: 'ep8/민지/민지18' },
    { speaker: 'player', text: '응. 익숙해서 그런가. 예전에는 이런 데 앉아 있는 게 당연했는데.' },
    { speaker: 'minji', text: '다음에도 같이 오자. 네가 또 보여 주고 싶은 곳 있으면 거기도 가고.', voice: 'ep8/민지/민지19' },
    { speaker: 'player', text: '너 옷 보러 가고 싶다며.' },
    { speaker: 'minji', text: '그건 다음에 가면 되지. 오늘은 네가 가고 싶은 데 온 거잖아.', voice: 'ep8/민지/민지20' },
    { text: '민지는 봉투 속 붕어빵을 내 쪽으로 밀었다. 나는 하나를 꺼내 반으로 나눠 민지에게 건넸다.' },

    // 민지가 생각한 밤
    { speaker: 'minji', text: '있잖아. 저번에 네가 인간이라고 했을 때 나 진짜 충격 받았다?', voice: 'ep8/민지/민지21' },
    { text: '민지는 장난스러운 표정을 거두고 손에 든 붕어빵을 바라봤다.' },
    { speaker: 'minji', text: '처음엔 네가 날 계속 속였다는 게 짜증 났어. 내가 네 앞에서 인간 피 먹고 싶다는 소리까지 했는데 넌 얼마나 무서웠을까 싶기도 했고.', expression: 'less', voice: 'ep8/민지/민지22' },
    { speaker: 'player', text: '솔직히 그때는 도망가고 싶었어.' },
    { speaker: 'minji', text: '알아. 나중에 생각해 보니까 네 표정이 진짜 그랬더라.ㅋㅋ', expression: 'bigsmile', voice: 'ep8/민지/민지23' },
    { speaker: 'minji', text: '근데 나도 좀 혼란스러웠어. 네가 인간이라는 걸 알고 나니까, 너한테 무슨 말을 해야 할지 모르겠더라고.', voice: 'ep8/민지/민지24' },
    { speaker: 'player', text: '뭐가 헷갈렸는데?' },
    { speaker: 'minji', text: '내가 왜 너를 좋아하게 된 건지.', voice: 'ep8/민지/민지25' },
    { text: '민지가 잠시 말을 멈췄다. 그러더니 나를 똑바로 봤다.' },
    { speaker: 'minji', text: '나 사실 첫 수업 때부터 너한테 관심 있었어.', expression: 'shy_smile', voice: 'ep8/민지/민지26' },
    { speaker: 'player', text: '첫 수업 때부터?' },
    { speaker: 'minji', text: '응. 너 얼굴 보고.', voice: 'ep8/민지/민지27' },
    { speaker: 'player', text: '……얼굴?' },
    { speaker: 'minji', text: '나 사실 너 같은 너드남 좋아하거든', expression: 'bigsmile', voice: 'ep8/민지/민지28' },
    { speaker: 'player', text: '그렇게 솔직하게 말한다고?' },
    { speaker: 'minji', text: '그럼 거짓말해? 처음부터 네 성격이 어쩌고 했으면 너도 안 믿었을걸.', voice: 'ep8/민지/민지29' },
    { speaker: 'player', text: '그건 그렇지.' },
    { speaker: 'minji', text: '그래서 처음에는 그냥 잘생겼다고 생각했어. 말 걸어 보고 싶었고.', expression: 'smile', voice: 'ep8/민지/민지30' },
    { speaker: 'minji', text: '근데 네가 인간이라는 걸 알고 나니까 내가 너 자체를 좋아한 게 맞나 싶더라. 혹시 네 피 냄새 때문에 계속 네 옆에 있고 싶었던 건 아닐까 하고.', expression: 'less', voice: 'ep8/민지/민지31' },
    { speaker: 'player', text: '그래서 요즘 계속 생각하고 있었어?' },
    { speaker: 'minji', text: '응. 나도 내 마음을 모르겠어서 짜증 났어.', voice: 'ep8/민지/민지32' },
    { speaker: 'minji', text: '근데 밤마다 네 생각이 나는 거야. 네가 내 앞에 있는 것도 아니고, 네 냄새가 나는 것도 아닌데.', voice: 'ep8/민지/민지33' },
    { speaker: 'minji', text: '네 얼굴도 생각나고, 저번에 인형 뽑으면서 옆에서 자꾸 참견하던 것도 생각나고. 네가 오늘은 뭐 했을까 궁금하고.', expression: 'smile', voice: 'ep8/민지/민지34' },
    { speaker: 'minji', text: '메이드카페 일도 생각났어. 지금 생각해보니. 너 진짜 무서웠을 텐데도 나를 막았잖아.', voice: 'ep8/민지/민지35' },
    { text: '나는 그날 민지의 팔을 붙잡았던 일을 떠올렸다. 민지는 손에 남은 붕어빵을 내려놓고 말을 이었다.' },
    { speaker: 'minji', text: '그러다 알았어. 처음에는 네 얼굴이 내 취향이라 관심을 가졌고, 지금은 그냥 네가 좋은 거라고.', expression: 'shy_smile', voice: 'ep8/민지/민지36' },
    { speaker: 'minji', text: '그러니까 네가 인간이든 뭐든 상관없어.', voice: 'ep8/민지/민지37' },
    { speaker: 'minji', text: '네 피 냄새랑 상관없이 난 네 생각을 할 거야. 지금도 그러고 있으니까.', voice: 'ep8/민지/민지38' },
    { speaker: 'minji', text: '나는 네가 좋아. 네가 인간이든 뱀파이어든 상관없어. 그냥 네가 좋아. 그게 전부야.', expression: 'shy_smile', voice: 'ep8/민지/민지39' },
    // 위험 상황 ① 민지의 고백과 가까워진 손
    { text: '민지의 손이 내 손등 위로 올라왔다. 갑작스러운 고백에 얼굴이 뜨거워지고 피가 빠르게 도는 게 느껴졌다.', risk: { amount: 40, kind: 'excite' }, cg: cg('08_83') },
    // 선택지 1. 민지의 고백
    {
      speaker: 'minji',
      text: '너는 어때? 혹시 나 짝사랑인가..?',
      expression: 'less',
      voice: 'ep8/민지/민지40',
      choices: [
        {
          text: '잠시 숨을 고르고 민지에게 대답한다.',
          affection: { minji: 5 },
          reply: [
            { speaker: 'player', text: '나도 네가 좋아. 갑자기 네가 그렇게 말하니까 좀 놀랐어.', risk: { amount: -10, kind: 'calm' } },
            { speaker: 'minji', text: '놀랐다고 그렇게 오래 쳐다봐? 나도 창피하거든…', expression: 'shy_smile', voice: 'ep8/민지/민지41' },
          ],
        },
        {
          text: '민지의 손을 꼭 잡으며 마음을 전한다.',
          affection: { minji: 10 },
          reply: [
            { speaker: 'player', text: '나도 네가 좋아. 네가 내 옆에 있어 줬으면 좋겠어.', risk: { amount: 20, kind: 'excite' } },
            { speaker: 'minji', text: '…야. 그렇게 갑자기 손 잡으면 놀라잖아…이거 꿈 아니지..?', expression: 'surprised_soft', voice: 'ep8/민지/민지42' },
          ],
        },
        {
          text: '“네가 좋아하는 건 결국 내 피뿐이잖아.”',
          affection: { minji: -15 },
          stats: { mental: -3 },
          reply: [
            { speaker: 'minji', text: '내가 방금 얼마나 용기 내서 말한 건데…… 넌 그렇게 받아들였구나.', expression: 'less', voice: 'ep8/민지/민지43', risk: { amount: 70, kind: 'excite' } },
            { speaker: 'player', text: '미안해. 네 마음을 못 믿어서가 아니라 내가 아직 무서웠어. 나도 네가 좋아.' },
            { speaker: 'minji', text: '무서운 건 이해해. 그렇다고 내 마음까지 네가 멋대로 정하지 마.', expression: 'less', voice: 'ep8/민지/민지44' },
          ],
        },
      ],
    },
    { text: '민지는 한동안 내 얼굴을 보더니 작게 웃었다.', cg: cg('08_84') },
    { speaker: 'minji', text: '너도 나 좋아한다는 말 들으니깐… 행복하다~', expression: 'bigsmile', voice: 'ep8/민지/민지45' },
    { speaker: 'minji', text: '근데 저번에 내가 했던 질문은 아직 대답 안 했어.', voice: 'ep8/민지/민지46', cg: null },
    { speaker: 'player', text: '내가 인간 세상으로 돌아갈 때 너도 같이 가고 싶다고 했던 거?' },
    { speaker: 'minji', text: '응. 너도 나랑 같이 있고 싶은지 궁금해.', voice: 'ep8/민지/민지47' },
    { speaker: 'player', text: '같이 있고 싶어. 근데 솔직히 걱정도 돼. 여기는 인간들이 사는 곳이고, 너는 피 냄새에 끌릴 수 있잖아.' },
    { speaker: 'minji', text: '그건 나도 알아... 저번에 네 손 다쳤을 때도 엄청 먹고 싶었어.', expression: 'less', voice: 'ep8/민지/민지48' },
    { speaker: 'minji', text: '지금도 네 냄새가 나면 신경 쓰여. 좋아한다고 해서 그게 갑자기 없어지는 건 아니더라.', voice: 'ep8/민지/민지49' },
    // 위험 상황 ② 지난달 상처를 떠올림
    { text: '민지가 내 피 냄새에 끌린다는 말을 하자 지난달 상처가 났던 순간이 다시 떠올랐다. 두려워진 몸에서 피가 빨라졌다.', risk: { amount: 30, kind: 'excite' } },
    { speaker: 'player', text: '그럼 너도 힘들지 않을까?' },
    { speaker: 'minji', text: '힘들겠지. 그래도 너랑 같이 있는 거를 포기하고 싶진 않아.', voice: 'ep8/민지/민지50' },
    { speaker: 'minji', text: '내가 못 참을 것 같으면 도망이라도 칠게..! 그리고 너도 무서우면 괜찮은 척하지 말고 말해.', voice: 'ep8/민지/민지51' },
    { speaker: 'player', text: '알겠어. 그리고 다른 사람들한테도 손대면 안 돼.' },
    { speaker: 'minji', text: '…그… 한 입도 안 되는거지…?', expression: 'shy_smile', voice: 'ep8/민지/민지52' },
    { speaker: 'player', text: '안 돼.' },
    { speaker: 'minji', text: '알았어… 네가 그렇게 쳐다보면 하고 싶어도 못하겠다.', expression: 'less', voice: 'ep8/민지/민지53' },
    { speaker: 'minji', text: '대신 너도 약속해. 나 버리고 가지 않겠다고.', voice: 'ep8/민지/민지54' },
    { speaker: 'player', text: '응. 너한테 먼저 말할게.' },

    // 이번에는 함께
    { text: '민지가 주머니에서 밴드를 꺼내 내게 내밀었다. 지난번 오락실을 나온 뒤 내 손가락을 감쌌던 휴지가 떠올랐다.' },
    { speaker: 'minji', text: '저번에는 휴지밖에 없었잖아. 또 다치면 이거 써.', voice: 'ep8/민지/민지55' },
    { speaker: 'player', text: '이것도 나 주려고 챙겨 온 거야?' },
    { speaker: 'minji', text: '응. 네가 내 앞에서 또 피 흘리면 나도 곤란하니까.', voice: 'ep8/민지/민지56' },
    { speaker: 'player', text: '고마워. 잘 가지고 있을게.' },
    { speaker: 'minji', text: '그리고 저 토끼도 부적처럼 계속 달고 다녀. 내가 뽑아 준 거니까.', expression: 'smile', voice: 'ep8/민지/민지57' },
    { speaker: 'player', text: '알겠어. 민지가 뽑고 내가 알려 준 거.' },
    { speaker: 'minji', text: '야, 마지막에 버튼은 내가 눌렀거든?', expression: 'less', voice: 'ep8/민지/민지58' },
    // 위험 상황 ③ 어깨에 기대는 민지
    { text: '웃고 있던 민지가 갑자기 내 어깨에 머리를 기댔다. 가까워진 얼굴에 다시 피가 빠르게 도는 것 같았다.', risk: { amount: 50, kind: 'excite' } },
    // 선택지 2. 민지에게 전할 대답
    {
      speaker: 'minji',
      text: '하영아. 그럼… 우리 이제 사귀는 거지?',
      expression: 'shy_smile',
      voice: 'ep8/민지/민지59',
      choices: [
        {
          text: '민지를 바라보며 천천히 대답한다.',
          affection: { minji: 5 },
          reply: [
            { speaker: 'player', text: '응. 앞으로는 네 남자친구 할게.', risk: { amount: -10, kind: 'calm' } },
            { speaker: 'minji', text: '좋아. 그럼 이제 다른 애들한테 그렇게 잘해주지마.', expression: 'smile', voice: 'ep8/민지/민지60' },
          ],
        },
        {
          text: '민지를 안으며 대답한다.',
          affection: { minji: 10 },
          reply: [
            { speaker: 'player', text: '응. 나도 네 남자친구 하고 싶어.', risk: { amount: 30, kind: 'excite' } },
            { speaker: 'minji', text: '…그렇게 안고 말하면 나 진짜 평생 안 놓아준다?', expression: 'shy_smile', voice: 'ep8/민지/민지61' },
          ],
        },
        {
          text: '“넌 뱀파이어니까 내 곁에 오지 마.”',
          affection: { minji: -20 },
          stats: { mental: -5 },
          ends: true,
          reply: [
            { speaker: 'minji', text: '……내가 뭘 해도 결국 그렇게 보는구나…', expression: 'less', voice: 'ep8/민지/민지62' },
            { text: '민지는 내 대답을 한동안 기다렸지만 나는 아무 말도 하지 못했다.' },
            { speaker: 'minji', text: '알았어. 네가 원하지 않는다면 더는 따라가지 않을게.', expression: 'less', voice: 'ep8/민지/민지63' },
            { text: '민지는 내가 건넨 손을 잡지 않고 돌아섰다.', hidePortrait: true },
            { name: '연애 실패', text: '끝내 이어지지 못한 마음' },
          ],
        },
      ],
    },
    { speaker: 'minji', text: '뭐, 나중에 생각이 바뀌어서 네가 뱀파이어 싫다고 해도 소용없다?', expression: 'smile', voice: 'ep8/민지/민지64' },
    { speaker: 'player', text: '싫다고 한 적 없는데.' },
    { speaker: 'minji', text: '그럼 됐어. 앞으로 네가 보여 주고 싶은 곳 다 보여줘.', expression: 'bigsmile', voice: 'ep8/민지/민지65' },
    { speaker: 'player', text: '대신 너도 가고 싶은 데 말해. 다음에는 같이 옷 보러 가자.' },
    { speaker: 'minji', text: '진짜? 그럼 네 옷부터 고를 거야. 내 취향으로.', expression: 'bigsmile', voice: 'ep8/민지/민지66' },
    { speaker: 'player', text: '내 의견은?' },
    { speaker: 'minji', text: '그때 가서 들어 볼게~', expression: 'smile', voice: 'ep8/민지/민지67' },
    { text: '우리는 벤치에 나란히 앉아 남은 붕어빵을 나눠 먹었다. 민지는 내가 고른 음료를 한 모금 빼앗아 마시고는 다음에는 이걸로 사야겠다고 말했다.' },
    { text: '돌아갈 시간이 되자 민지가 먼저 일어나 내게 손을 내밀었다.', cg: cg('08_85') },
    { speaker: 'minji', text: '가자, 내 남자친구.', expression: 'shy_smile', voice: 'ep8/민지/민지68' },
    { text: '나는 민지의 손을 잡았다. 언젠가 다시 돌아올 길을, 이번에는 함께 걸었다.' },
    { name: 'HAPPY END', text: '민지와 함께하는 두 세계' },
  ],
  // 민지 루트 배드엔딩. 놓치고 만 약속
  [
    { speaker: 'minji', text: '하영아…… 잠깐 떨어져. 네 냄새가 너무 강해.', expression: 'less', voice: 'ep8/민지/민지69' },
    { text: '민지는 뒤로 물러나려 했지만 끝내 충동을 이기지 못했다. 그날 밤 나는 민지에게 피를 빼앗기고 쓰러졌다.', hidePortrait: true, cg: cg('09_93') },
    { name: 'BAD END', text: '놓치고 만 약속' },
  ],
);

// 12월 에밀리 루트. 네가 처음 물어본 것
const EMILY_ROUTE_12 = withBadEnding(
  [
    // 약속했던 정원
    { text: '12월이 되었다. 지난달 에밀리는 학교 뒤 정원에서 내게 시간을 달라고 했다.', background: dormRoomBg, hidePortrait: true },
    { text: '내가 인간이라는 말을 듣고도, 에밀리는 다른 사람에게 내 정체를 말하지 않았다. 하지만 나를 어떻게 대해야 할지는 아직 모르겠다고 했다.' },
    { text: '‘12월에 다시 여기서 만나자. 그때는 내가 먼저 이야기할게.’' },
    { text: '그 약속을 떠올리며 정원에 들어섰다. 날이 추워져 화단에는 꽃이 거의 남아 있지 않았다.', background: winterRoseGardenBg },
    { text: '에밀리는 지난번 장미가 피어 있던 자리 앞에 서 있었다. 손에는 작은 화분이 들려 있었다.', stage: ['emily'], cg: cg('08_86') },
    { speaker: 'emily', text: '왔구나.', voice: 'ep8/에밀리/에밀리1' },
    { speaker: 'player', text: '응. 기다렸어?' },
    { speaker: 'emily', text: '조금. 이번에도 내가 먼저 왔네.', voice: 'ep8/에밀리/에밀리2' },
    { speaker: 'player', text: '지난번처럼 네가 일찍 온 거겠지.' },
    { speaker: 'emily', text: '…그렇다고 하자.', voice: 'ep8/에밀리/에밀리3' },
    { text: '에밀리는 가볍게 대답했지만 곧 화분을 바라봤다. 나는 그녀가 무슨 말을 꺼낼지 기다렸다.', cg: null },
    { speaker: 'emily', text: '그날 이후로 네 생각 많이 했어.', voice: 'ep8/에밀리/에밀리4' },
    { speaker: 'player', text: '……응.' },
    { speaker: 'emily', text: '네가 인간일지도 모른다고 의심은 했지만, 네 입으로 직접 들으니까 생각보다 머릿속이 복잡해지더라.', voice: 'ep8/에밀리/에밀리5' },
    { speaker: 'emily', text: '솔직히 배신감도 컸어. 왜 처음부터 솔직하게 말하지 않았을까 하고.', voice: 'ep8/에밀리/에밀리6' },
    { speaker: 'player', text: '미안해. 너한테까지 숨기고 싶었던 건 아니었어.' },
    { speaker: 'emily', text: '알아. 네가 얼마나 무서웠을지 생각하지 못한 건 아니야.', voice: 'ep8/에밀리/에밀리7' },
    { speaker: 'emily', text: '내가 인간이었다면 뱀파이어들 사이에서 쉽게 정체를 밝힐 수 있었을까? 난 절대 못 했을 것 같아.', voice: 'ep8/에밀리/에밀리8' },
    { speaker: 'emily', text: '이해는 되는데…… 한편으론 씁쓸하더라. 네가 혼자 그만큼 두려워하는 동안 나는 아무것도 모르고 네 향기가 좋다고만 했으니까.', voice: 'ep8/에밀리/에밀리9' },
    { speaker: 'player', text: '그래도 네가 그날 내 말 들어 줘서 다행이었어.' },
    { speaker: 'emily', text: '……내가 곧바로 대답하지 못한 건 미안하구나.', voice: 'ep8/에밀리/에밀리10' },
    { speaker: 'player', text: '아니야. 기다리겠다고 한 건 나였으니까.' },
    { text: '에밀리는 그제야 작게 숨을 내쉬었다. 나는 그녀의 손에 들린 화분을 바라봤다.' },
    { speaker: 'player', text: '그건 뭐야?' },
    { speaker: 'emily', text: '지난번에 네가 봤던 장미란다. 더 추워지기 전에 화분으로 옮겼어.', voice: 'ep8/에밀리/에밀리11' },
    { speaker: 'player', text: '꽃은 졌네.' },
    { speaker: 'emily', text: '응. 그래도 잘 돌보면 내년에 다시 필 거야.', voice: 'ep8/에밀리/에밀리12' },
    { speaker: 'emily', text: '안쪽으로 옮겨 두려고 했는데, 네가 오면 같이 가고 싶어서 기다리고 있었어.', voice: 'ep8/에밀리/에밀리13' },
    { text: '나는 에밀리가 내미는 화분을 받아 들었다. 두 사람은 정원 안쪽, 바람이 덜 드는 곳으로 천천히 걸었다.' },

    // 꽃을 좋아하냐고 물었던 사람
    { speaker: 'player', text: '꽃을 직접 돌보고 있었구나. 몰랐어.', background: innerRoseGardenBg, stage: ['emily'] },
    { speaker: 'emily', text: '네가 저번에 꽃을 좋아하냐고 물었잖아?', voice: 'ep8/에밀리/에밀리14' },
    { speaker: 'player', text: '응. 기억나.' },
    { speaker: 'emily', text: '그때 네게 싫어하지 않는다고 했지만... 사실은… 좋아해.', voice: 'ep8/에밀리/에밀리15' },
    { speaker: 'player', text: '왜 그때는 그렇게만 말했어?' },
    { speaker: 'emily', text: '네가 물어볼 줄 몰랐거든.', voice: 'ep8/에밀리/에밀리16' },
    { speaker: 'emily', text: '사람들은 대부분 나라는 사람보다 내가 어떤 집안에서 자랐는지, 얼마나 가진 게 많은지를 먼저 보더라.', voice: 'ep8/에밀리/에밀리17' },
    { speaker: 'emily', text: '그런데 너는 내 옆에서 꽃을 한참 보더니, 내가 꽃을 좋아하냐고 물었지.', voice: 'ep8/에밀리/에밀리18' },
    { speaker: 'player', text: '그냥 네가 계속 보고 있어서 궁금했어.' },
    { speaker: 'emily', text: '알아. 그래서 더 기억에 남았어.', voice: 'ep8/에밀리/에밀리19' },
    { speaker: 'emily', text: '내가 무엇을 갖고 있는지가 아니라 내가 무엇을 좋아하는지 물어봐 준 것 같았거든.', voice: 'ep8/에밀리/에밀리20' },
    { text: '우리는 화분을 내려놓고 나란히 섰다. 에밀리는 장미의 잎을 조심스럽게 만졌다.' },
    { speaker: 'emily', text: '나는 예전부터 가지고 싶은 것이 있으면 가져야 직성이 풀리는 성격이었어.', voice: 'ep8/에밀리/에밀리21' },
    { speaker: 'emily', text: '원하는 것을 얻는 데 익숙했지. 사람들도 내가 다가가면 대체로 내게 맞춰 줬어.', voice: 'ep8/에밀리/에밀리22' },
    { speaker: 'emily', text: '그런데 너는 달랐어. 내가 너한테 관심 있다고 티를 내도 가까이 오지 않고, 내게서 뭘 얻으려는 모습도 보이지 않았지.', voice: 'ep8/에밀리/에밀리23' },
    { speaker: 'player', text: '그때는 네가 무서웠으니까…….' },
    { speaker: 'emily', text: '지금은 알지. 그때의 나는 네가 나를 피하는 이유도 모르고 자존심만 상해 있었어.', voice: 'ep8/에밀리/에밀리24' },
    { speaker: 'emily', text: '그런데 네가 나를 피하면 서운하고, 다른 사람과 웃고 있는 걸 보면 괜히 신경이 쓰였어. 그때는 내가 왜 그러는지 몰랐지만.', voice: 'ep8/에밀리/에밀리25' },
    { speaker: 'emily', text: '어느 순간부터는 네 앞에서만 내 감정을 숨기지 못했어. 네가 나를 바라봐 주기를 더 바라고 있었지.', voice: 'ep8/에밀리/에밀리26' },
    { speaker: 'player', text: '에밀리가 먼저?' },
    { speaker: 'emily', text: '그래, 내가 먼저. 그렇게 놀랄 일이니?', voice: 'ep8/에밀리/에밀리27' },
    { speaker: 'player', text: '조금. 너는 항상 자신 있어 보였거든.' },
    { speaker: 'emily', text: '너 앞에서는 그렇지도 않았어. 티가 안 났다면 다행이지만.', voice: 'ep8/에밀리/에밀리28' },
    { text: '에밀리는 말을 끝내고 내 얼굴을 살폈다. 그녀가 무슨 마음으로 이 한 달을 보냈는지 이제야 조금 알 것 같았다.' },
    // 위험 상황 ① 에밀리의 대답을 기다림
    { text: '에밀리의 대답이 어떤 것일지 떠올리자 다시 긴장됐다. 말이 길어질수록 피 냄새가 짙어지는 건 아닐까.', risk: { amount: 30, kind: 'excite' } },

    // 에밀리의 대답
    { speaker: 'emily', text: '처음에 나는 네 향기에 이끌렸어. 가까이 가고 싶어서 몇 번이고 핑계를 만들었지.', voice: 'ep8/에밀리/에밀리29' },
    { speaker: 'emily', text: '그래서 네가 인간이라는 걸 알았을 때 더 혼란스러웠어. 내가 원했던 것이 너인지, 네 향기인지부터 생각해야 했으니까.', voice: 'ep8/에밀리/에밀리30' },
    { speaker: 'player', text: '지금은…… 알겠어?' },
    { speaker: 'emily', text: '응. 향기가 없을 때도 네가 한 말들이 떠올랐어. 정원에서 내 대답을 기다리던 얼굴도, 내게 미안하다고 하던 목소리도.', voice: 'ep8/에밀리/에밀리31' },
    { speaker: 'emily', text: '너를 원한다는 마음은 네가 인간인 사실을 알고 나서도 사라지지 않았어.', voice: 'ep8/에밀리/에밀리32' },
    // 위험 상황 ② 에밀리의 대답을 기다림 + 선택지 1. 에밀리에게
    {
      text: '에밀리가 나를 바라봤다. 내가 숨겨 온 사실을 다시 꺼내는 것만으로도 긴장돼 피가 빠르게 돌았다.',
      risk: { amount: 40, kind: 'excite' },
      choices: [
        {
          text: '“기다려 줘서 고마워. 네 이야기를 끝까지 듣고 싶어.”',
          affection: { emily: 5 },
          reply: [
            { speaker: 'emily', text: '내가 하려던 말이 아직 남았다는 걸 어떻게 알았니?', voice: 'ep8/에밀리/에밀리33', risk: { amount: -10, kind: 'calm' } },
            { speaker: 'player', text: '네 표정을 보면 알 것 같아서.' },
          ],
        },
        {
          text: '“네가 어떻게 생각했는지 계속 궁금했어.”',
          affection: { emily: 10 },
          reply: [
            { speaker: 'emily', text: '…나만 그런 게 아니었구나.', voice: 'ep8/에밀리/에밀리34' },
            { text: '에밀리가 한 걸음 가까이 왔다. 내 마음을 들킨 것 같아 피가 조금 더 빠르게 돌았다.', risk: { amount: 10, kind: 'excite' } },
          ],
        },
        {
          text: '“넌 내 피 때문에 이러는 거지? 네 마음은 믿을 수 없어.”',
          affection: { emily: -15 },
          stats: { mental: -3 },
          reply: [
            { speaker: 'emily', text: '내가 그동안 무슨 생각을 했는지 듣기도 전에 그렇게 말하는구나.', voice: 'ep8/에밀리/에밀리35', risk: { amount: 70, kind: 'excite' } },
            { speaker: 'player', text: '미안해. 또 무서워져서 네 말을 막았어. 끝까지 듣고 싶어.' },
          ],
        },
      ],
    },
    { speaker: 'emily', text: '재물과 권력 같은 건 이미 싫증난지 오래였어. 모두가 내게 주어진 것을 부러워했지만, 나는 정작 내가 뭘 원하는지 모르고 있었지.', voice: 'ep8/에밀리/에밀리36' },
    { speaker: 'emily', text: '내가 원하는 대로 산다고 생각했는데, 어느 순간부터는 내가 정해진 모습대로 행동하고 있다는 느낌이 들더구나.', voice: 'ep8/에밀리/에밀리37' },
    { speaker: 'emily', text: '나 자신을 잃어버린 지 오래됐다고… 다시는 찾지 못할 거라고 생각했어.', voice: 'ep8/에밀리/에밀리38' },
    { speaker: 'emily', text: '그런데 너 앞에서는 화가 나면 화를 내고, 서운하면 서운해하고…… 숨기고 싶던 감정까지 전부 드러나 버렸지.', voice: 'ep8/에밀리/에밀리39' },
    { speaker: 'player', text: '나한테 화냈던 것도 네 진짜 모습이었어?' },
    { speaker: 'emily', text: '당연하지. 네가 얼마나 사람을 답답하게 만드는데.', voice: 'ep8/에밀리/에밀리40' },
    { text: '에밀리는 잠깐 눈을 흘기더니 이내 웃었다.' },
    { speaker: 'emily', text: '네 앞에서는 내가 이런 사람이었구나 하고 새롭게 알게 됐어. 너와 있을 때는 나 자신을 느낄 수 있어지.', voice: 'ep8/에밀리/에밀리41' },
    { speaker: 'emily', text: '그래서 내가 하고 싶은 말은…….', voice: 'ep8/에밀리/에밀리42' },
    { text: '에밀리는 한 번 시선을 내렸다가 다시 나를 바라봤다.' },
    { speaker: 'emily', text: '나를 인간 세상에 데려가 줄 수 있겠니?', voice: 'ep8/에밀리/에밀리43' },
    { speaker: 'player', text: '내가…… 너를?' },
    { speaker: 'emily', text: '네가 언젠가 인간 세상으로 돌아가고 싶다면, 그곳에 나도 함께 가고 싶어.', voice: 'ep8/에밀리/에밀리44' },
    { speaker: 'emily', text: '네가 살던 곳을 보고 싶고, 네가 좋아하던 것들을 알고 싶어. 그리고 이번에는 내가 원하는 걸 직접 선택해 보고 싶어.', voice: 'ep8/에밀리/에밀리45' },
    { speaker: 'emily', text: '아무리 생각해 봐도 네가 없는 세상은 나에게 의미가 없어.', voice: 'ep8/에밀리/에밀리46' },
    { speaker: 'emily', text: '그래. 나는 너를 원해, 하영아. 너는 어때…….?', voice: 'ep8/에밀리/에밀리47' },
    { speaker: 'emily', text: '싫다면… 아무 말 없이 가줬으면 해. 이번에는 네 마음을 억지로 붙잡고 싶지 않으니까.', voice: 'ep8/에밀리/에밀리48' },
    { text: '에밀리는 내 대답을 기다렸다. 늘 여유롭던 그녀가 손가락을 꼭 쥐고 있었다.' },
    // 위험 상황 ③ 에밀리의 고백 + 선택지 2. 에밀리에게 전할 마음
    {
      text: '가까이 다가가고 싶은 마음에 얼굴이 뜨거워졌다. 피 냄새가 짙어질까 봐 나는 잠시 호흡을 가다듬었다.',
      risk: { amount: 50, kind: 'excite' },
      choices: [
        {
          text: '“나도 네가 좋아. 네가 원하는 곳을 함께 찾아가자.”',
          affection: { emily: 5 },
          reply: [{ speaker: 'emily', text: '…정말 나와 함께 가 주겠다는 거니?', voice: 'ep8/에밀리/에밀리49' }],
        },
        {
          text: '“나도 너를 원해. 조금 더 가까이 가도 될까?”',
          affection: { emily: 10 },
          reply: [
            { speaker: 'emily', text: '응. 나도 네 곁에 있고 싶어.', voice: 'ep8/에밀리/에밀리50' },
            { text: '에밀리가 내게 한 걸음 더 다가왔다. 그 얼굴을 가까이서 바라보자 내 몸에서 피가 더 빠르게 돌았다.', risk: { amount: 40, kind: 'excite' } },
          ],
        },
        {
          text: '“네 마음보다 네 집안 재산이 더 궁금해.”',
          affection: { emily: -20 },
          stats: { charm: -5 },
          ends: true,
          reply: [
            { speaker: 'emily', text: '너까지… 내게 그런 것을 바랐던 거니?', voice: 'ep8/에밀리/에밀리51' },
            { text: '에밀리는 한동안 나를 바라보다가 천천히 고개를 돌렸다.' },
            { speaker: 'emily', text: '오늘 이후로 안 마주치면 좋겠어. 너랑 만남은 여기까지야.', voice: 'ep8/에밀리/에밀리52' },
            { text: '나는 그녀를 붙잡지 못한 채 정원을 떠났다.', hidePortrait: true },
            { name: '연애 실패', text: '끝내 이어지지 못한 마음' },
          ],
        },
      ],
    },
    { speaker: 'player', text: '나도 네가 좋아. 네가 인간인 나를 어떻게 볼지 무서웠는데, 그래도 네 대답을 듣고 싶어서 기다렸어.' },
    { speaker: 'emily', text: '그럼…… 너도 나와 같은 마음이었던 거구나.', voice: 'ep8/에밀리/에밀리53' },
    { speaker: 'player', text: '응. 앞으로 어디로 갈지는 같이 정하자.' },
    { speaker: 'emily', text: '좋아. 이제 우리가 원하는 것들을 함께 만들어 가자.', voice: 'ep8/에밀리/에밀리54' },
    { text: '에밀리는 내 손 쪽을 바라보더니 조심스럽게 물었다.' },
    { speaker: 'emily', text: '지금 손을… 잡아도 괜찮겠니?', voice: 'ep8/에밀리/에밀리55' },
    { speaker: 'player', text: '응. 괜찮아.' },
    { text: '우리는 천천히 손을 잡았다. 에밀리는 내 얼굴을 한 번 확인하고 나서야 손가락에 힘을 줬다.', cg: cg('08_87') },
    { speaker: 'emily', text: '하영아. 두려우면 내게 꼭 말해줬으면 해. 나도 힘들 때는 숨기지 않을 테니.', voice: 'ep8/에밀리/에밀리56' },
    { speaker: 'player', text: '응. 서로 말하자.' },

    // 둘이 정하는 곳
    { text: '며칠 뒤, 나는 에밀리와 함께 인간 세상으로 이어지는 통로 앞에 섰다. 오늘 밤은 내가 살던 곳을 그녀에게 보여 주기로 했다.', background: humanPassageBg, stage: ['emily'] },
    { speaker: 'player', text: '준비됐어?' },
    { speaker: 'emily', text: '응. 네가 데려가 주겠다고 했으니 믿고 따라갈게.', voice: 'ep8/에밀리/에밀리57' },
    { speaker: 'player', text: '이번에는 네가 가고 싶은 곳도 말해 줘. 내가 전부 정하면 안 된다며.' },
    { speaker: 'emily', text: '맞아. 그럼 네가 좋아하던 가게에 먼저 가자.', voice: 'ep8/에밀리/에밀리58' },
    { speaker: 'player', text: '내가 좋아하던 가게?' },
    { speaker: 'emily', text: '오늘은 네가 좋아하는 것을 묻고 싶어.', voice: 'ep8/에밀리/에밀리59' },
    { text: '나는 에밀리를 바라봤다. 그녀는 부끄러운 듯 고개를 돌렸지만 잡고 있던 손은 놓지 않았다.', cg: cg('08_88') },
    { speaker: 'emily', text: '그리고 다음에는 특별히 여러 색의 장미가 만발한 넓은 초원에 데려가 주도록 하지.', voice: 'ep8/에밀리/에밀리60' },
    { speaker: 'player', text: '좋아. 그때는 내가 먼저 기다리고 있을게.' },
    { speaker: 'emily', text: '흥. 이번에도 내가 먼저 와 있을걸.', voice: 'ep8/에밀리/에밀리61' },
    { text: '에밀리는 내 손을 잡은 채 먼저 통로 안으로 걸었다. 나는 그 옆에서 함께 발을 옮겼다.' },
    { speaker: 'emily', text: '하영아.', voice: 'ep8/에밀리/에밀리62' },
    { speaker: 'player', text: '응?' },
    { speaker: 'emily', text: '데려가 줘서 고마워.', voice: 'ep8/에밀리/에밀리63' },
    { name: 'HAPPY END', text: '에밀리와 함께 고른 길' },
  ],
  // 에밀리 루트 배드엔딩. 전하지 못한 대답
  [
    { speaker: 'emily', text: '물러나…… 지금은 네 향을 견딜 수가 없어.', voice: 'ep8/에밀리/에밀리64' },
    { text: '에밀리는 내게서 물러나려 했지만 짙어진 피 냄새에 이성을 잃었다. 나는 정원에서 목숨을 잃었다.', hidePortrait: true, cg: cg('09_94') },
    { name: 'BAD END', text: '전하지 못한 대답' },
  ],
);

// 12월 시영 루트. 다시 잡는 손
const SIYEONG_ROUTE_12 = withBadEnding(
  [
    // 대답하지 못했던 연락
    { text: '12월이 되었지만 나는 지난달 옥상에서 있었던 일을 잊지 못했다.', background: dormRoomBg, hidePortrait: true },
    { text: '시영이는 나를 안은 순간 내가 인간이라는 걸 알아챘다. 그리고 이성을 잃고 내게 달려들었다가, 간신히 나를 놓고 도망쳤다.' },
    { text: '그날 이후 몇 번이나 연락했지만 답이 오지 않았다. 나도 시영이가 걱정되면서, 다시 만나는 건 두려웠다.' },
    { text: '그러던 밤 휴대폰이 울렸다.' },
    { speaker: 'siyeong', text: '「하영아. 그날 도망가서 미안해.」', voice: 'ep8/시영/시영1' },
    { speaker: 'siyeong', text: '「할 말이 있어. 무서우면 오지 않아도 돼.」', voice: 'ep8/시영/시영2' },
    { speaker: 'siyeong', text: '「기숙사 뒤쪽 나무 아래에서 기다릴게.」', voice: 'ep8/시영/시영3' },
    { text: '나는 문자를 몇 번이고 읽었다. 그날 시영이의 손에서 벗어나지 못했을 때의 두려움이 다시 밀려왔다.', hidePortrait: true },
    { text: '그래도 시영이의 이야기를 듣고 싶었다. 나는 겉옷을 입고 기숙사 뒤로 나갔다.' },
    { text: '나무 아래에 시영이가 서 있었다. 손에는 작은 방울이 들려 있었다.', background: winterDormBackBg, stage: ['siyeong'], cg: cg('08_89') },
    { speaker: 'player', text: '시영아.' },
    { text: '시영이는 나를 보고 한 걸음 다가오려다가 멈췄다.', cg: null },
    { speaker: 'siyeong', text: '왔구나……. 여기서 얘기할까..? 내가 가까이 가면 너가 무서워 할 거 같아서…', voice: 'ep8/시영/시영4' },
    { speaker: 'player', text: '응. 여기서도 잘 들려.' },
    // 위험 상황 ① 옥상에서의 일을 떠올림 + 선택지 1. 시영이와 다시 만나다
    {
      text: '가까이 가지 않았는데도 옥상에서의 일이 떠올랐다. 긴장하자 몸에서 피가 빨리 도는 게 느껴졌다.',
      risk: { amount: 50, kind: 'excite' },
      choices: [
        {
          text: '“여기서 천천히 이야기하자.”',
          affection: { siyeong: 5 },
          reply: [
            { text: '나는 제자리에 서서 천천히 숨을 골랐다. 시영이도 나를 따라 작게 숨을 내쉬었다.', risk: { amount: -10, kind: 'calm' } },
            { speaker: 'siyeong', text: '응. 기다려 줘서 고마워.', voice: 'ep8/시영/시영5' },
          ],
        },
        {
          text: '“조금 가까이 가도 괜찮아?”',
          affection: { siyeong: 10 },
          reply: [
            { speaker: 'siyeong', text: '응… 너만 괜찮다면 한 걸음 정도…', voice: 'ep8/시영/시영6' },
            { text: '시영이가 고개를 끄덕였다. 내가 한 걸음 다가가자 반가움과 두려움이 함께 밀려와 피가 더 빨리 돌았다.', risk: { amount: 20, kind: 'excite' } },
          ],
        },
        {
          text: '“넌 소중한 고양이까지 죽인 괴물이야.”',
          affection: { siyeong: -20 },
          stats: { mental: -5 },
          reply: [
            { speaker: 'siyeong', text: '…나도 내가 무서워. 하지만 네 입으로 들으니까 더 아프다.', voice: 'ep8/시영/시영7', risk: { amount: 70, kind: 'excite' } },
            { speaker: 'player', text: '미안해. 그날이 무서웠다고 네게 그런 말을 하면 안 됐어.' },
            { speaker: 'siyeong', text: '나도 내 자신이 너무 미워.', voice: 'ep8/시영/시영8' },
          ],
        },
      ],
    },
    { speaker: 'siyeong', text: '그날 내가…… 조절도 못하고, 내가 좋아하는 사람을 물 뻔했어.', voice: 'ep8/시영/시영9' },
    { speaker: 'siyeong', text: '네가 무섭다고 했는데도 바로 놓지 못했어. 정말 미안해.', voice: 'ep8/시영/시영10' },
    { speaker: 'player', text: '그때 나 많이 무서웠어. 네가 날 놓지 않으면 어떻게 될지 몰랐으니까.' },
    { speaker: 'siyeong', text: '알아. 그 말을 네 입으로 들으니까 나는 진짜 최악이다…', voice: 'ep8/시영/시영11' },
    { text: '시영이는 방울을 쥔 손에 힘을 줬다. 작은 소리가 났다.' },
    { speaker: 'siyeong', text: '그 애를 죽였을 때도, 하영이를 붙잡았을 때도…… 내가 대체 왜 그랬을까 계속 생각했어.', voice: 'ep8/시영/시영12' },
    { speaker: 'siyeong', text: '너무 소중한 애였는데. 내가 방에 들어오면 제일 먼저 와서 몸을 비볐어.', voice: 'ep8/시영/시영13' },
    { speaker: 'siyeong', text: '내가 안아 주던 손으로 그 애를 다치게 했어. 그런데 너한테도 똑같은 짓을 할 뻔했어.', voice: 'ep8/시영/시영14' },
    { speaker: 'siyeong', text: '내가 왜 뱀파이어로 태어났을까. 그냥 인간으로 태어났으면 좋았을 텐데…….', voice: 'ep8/시영/시영15' },
    { speaker: 'siyeong', text: '가끔은 나 자신이 너무 무서워.', voice: 'ep8/시영/시영16' },
    { text: '나는 무슨 말을 해야 할지 몰랐다. 시영이의 손에 들린 방울을 보며 잠시 기다렸다.' },
    { speaker: 'player', text: '그 애가 여기 오는 걸 좋아했어?' },
    { speaker: 'siyeong', text: '응. 내가 데리고 나오면 이 나무 밑에 꼭 앉아있었어. 저기 떨어진 잎도 혼자 쫓아다니고…….', voice: 'ep8/시영/시영17' },
    { text: '시영이의 목소리가 떨렸다. 방울을 내려다보던 눈에서 눈물이 떨어졌다.' },
    { speaker: 'siyeong', text: '나는 자꾸 마지막 순간만 생각나. 그 애가 나한테서 도망가려고 했던 모습이.', voice: 'ep8/시영/시영18' },
    { speaker: 'player', text: '그 모습이 잊히지 않겠지. 그래도 네가 그 애 이야기를 하고 싶을 때는 나한테도 들려줘.' },
    { speaker: 'siyeong', text: '…응. 나도 그 애가 좋아했던 것들을 잊고 싶지 않아.', voice: 'ep8/시영/시영19' },

    // 가면무도회 때부터 의심했어
    { speaker: 'siyeong', text: '그리고 네가 인간이라는 건… 나한테 상관없어.', voice: 'ep8/시영/시영20' },
    { speaker: 'siyeong', text: '사실 가면무도회 때부터 인간이 아닐까 생각했어.', voice: 'ep8/시영/시영21' },
    { speaker: 'player', text: '가면무도회 때부터?' },
    { speaker: 'siyeong', text: '가면무도회 때 네 손목의 핏줄을 봤어. 어릴 때 내가 먹었던 인간이랑 똑같더라…', voice: 'ep8/시영/시영22' },
    { speaker: 'siyeong', text: '그때부터 의심을 하고 있었는데, 아닐거라는 생각을 하려고 했어.', voice: 'ep8/시영/시영23' },
    { speaker: 'player', text: '그래서 저번에 나를 안았을 때…….' },
    { speaker: 'siyeong', text: '응… 가까이서 네 냄새를 맡으니까… 확실히 알겠더라. 더는 모른 척할 수 없었어.', voice: 'ep8/시영/시영24' },
    { speaker: 'player', text: '그동안 알고도 내 옆에 있었던 거야?' },
    { speaker: 'siyeong', text: '응. 네가 인간일지도 모른다고 생각해도… 너가 좋았어…', voice: 'ep8/시영/시영25' },
    { speaker: 'siyeong', text: '네가 다른 사람한테 웃어주면… 나한테만 웃어주지라는 생각을 했고, 가끔은… 세상에 너랑 나만 있으면 좋겠다…라는 생각을 했어.', voice: 'ep8/시영/시영26' },
    { speaker: 'siyeong', text: '내가 널 좋아할수록 더 가까이 가고 싶었어.. 그런데 너를 다치게 할까 봐 무서워.', voice: 'ep8/시영/시영27' },
    { text: '시영이는 나를 바라보다가 눈물을 닦았다. 그러고는 처음 이곳에 나를 부른 이유를 말했다.' },
    { speaker: 'siyeong', text: '그래서… 오늘은 너한테… 부탁이 하나 있어.', voice: 'ep8/시영/시영28' },
    { speaker: 'siyeong', text: '나한테… 더 이상 가까이 오지 말아 줘.', voice: 'ep8/시영/시영29' },
    { speaker: 'player', text: '시영아…….' },
    { speaker: 'siyeong', text: '네가 진짜 너무 좋은데… 내가 또 너를 다치게 할 거야. 네가 무섭다고 해도 바로 놓을 자신이 없어…', voice: 'ep8/시영/시영30' },
    // 위험 상황 ② 옥상에서의 몸싸움을 떠올림
    { text: '시영이의 말에 옥상에서 붙잡혔던 순간이 다시 떠올랐다. 무서워진 나는 천천히 숨을 내쉬었다.', risk: { amount: 30, kind: 'excite' } },
    { text: '시영이는 말을 끝내지 못하고 울음을 삼켰다. 나는 시영이에게 다가가고 싶었지만, 그녀가 부탁한 만큼 거리를 두었다.' },
    { speaker: 'player', text: '네가 왜 그런 부탁을 하는지 알겠어. 나도 그날은 정말 무서웠으니까.' },
    { speaker: 'siyeong', text: '응…', voice: 'ep8/시영/시영31' },
    { speaker: 'player', text: '그런데 네가 날 놓아준 다음에도 나는 네가 걱정됐어. 네가 혼자 어떻게 지내는지 알고 싶었어.' },
    { speaker: 'player', text: '지금 당장 그날을 없던 일처럼 할 수는 없어. 그래도 네가 싫어진 건 아니야.' },
    { speaker: 'siyeong', text: '정말…… 내가 보고 싶었어?', voice: 'ep8/시영/시영32' },
    { speaker: 'player', text: '응. 네가 무서웠던 것도 사실이고, 네가 보고 싶었던 것도 사실이야.' },

    // 다시 만나는 방법
    { speaker: 'siyeong', text: '나… 혼자서는 또 못 멈출까 봐… 보건실에서 진정제를… 받아왔어.', voice: 'ep8/시영/시영33' },
    { speaker: 'siyeong', text: '가까운 사람을 다치게 할 뻔했다고 말했어. 아 걱정마… 네가 인간이라는 건 말하지 않았어', voice: 'ep8/시영/시영34' },
    { speaker: 'player', text: '많이 힘들었겠다.' },
    { speaker: 'siyeong', text: '응. 그래도 또 그런 일이 일어나면 안 되니까… 방법을 찾아보고 싶었어.', voice: 'ep8/시영/시영35' },
    { speaker: 'siyeong', text: '피 냄새 때문에 힘들어지면 바로 약 먹고, 괜찮은 척하지 말고 말하기로 했어. 그게 아직은 제일 중요하대.', voice: 'ep8/시영/시영36' },
    { speaker: 'player', text: '나도 무서우면 말할게. 네가 멈춰 달라고 해도 바로 멈출 거고.' },
    { speaker: 'siyeong', text: '하영아. 네가 그렇게 말해 주니까…… 나 사실 아직 네 곁에 있고 싶어.', voice: 'ep8/시영/시영37' },
    { speaker: 'player', text: '나도 네 곁에 있고 싶어. 시영아, 나는 네가 좋아.' },
    { speaker: 'siyeong', text: '나도… 너를 좋아해. 네가 인간인 걸 알아도. 너가 날 무서워해도… 좋아해.', voice: 'ep8/시영/시영38' },
    { text: '시영이는 내 쪽을 바라보며 조금 웃었다. 그러다 다시 조심스러운 얼굴로 물었다.' },
    { speaker: 'siyeong', text: '나 네 손을 잡고 싶은데…… 잠깐만 잡고 있어도 될까…?', voice: 'ep8/시영/시영39' },
    // 위험 상황 ③ 시영이의 조심스러운 부탁 + 선택지 2. 시영이의 부탁
    {
      text: '11월 옥상에서 잡혔던 팔이 떠올랐다. 동시에 시영이와 손을 잡고 싶은 마음에 피가 빠르게 돌기 시작했다.',
      risk: { amount: 50, kind: 'excite' },
      choices: [
        {
          text: '“좋아. 그런데 우리 조금만 더 이야기하다가 잡자.”',
          affection: { siyeong: 5 },
          reply: [{ speaker: 'siyeong', text: '응…… 나도 그러고 싶어. 조금만 더 이야기하다가…….', voice: 'ep8/시영/시영40' }],
        },
        {
          text: '“응. 잠깐 손잡자.”',
          affection: { siyeong: 10 },
          reply: [
            { text: '나는 천천히 손을 내밀었다. 시영이는 내 손을 잡았지만 곧 손끝에 힘을 풀었다.', risk: { amount: 40, kind: 'excite' } },
            { speaker: 'siyeong', text: '하영아… 미안해. 지금… 조금 위험한 거 같아…', voice: 'ep8/시영/시영41' },
            { speaker: 'player', text: '응. 괜찮아.' },
            { text: '나는 바로 손을 놓았다. 시영이는 한 걸음 물러난 뒤 숨을 골랐다.' },
          ],
        },
        {
          text: '“그냥 참으면 되잖아. 네 문제니까 알아서 해.”',
          affection: { siyeong: -20 },
          stats: { charm: -5 },
          ends: true,
          reply: [
            { speaker: 'siyeong', text: '나도 혼자 참으려고 했어. 또 너를 다치게 할까 봐 무서웠단 말이야.', voice: 'ep8/시영/시영42' },
            { text: '시영이는 방울을 꼭 쥐고 내게서 한 걸음 물러났다.' },
            { speaker: 'siyeong', text: '오늘은 그만 갈게. 지금은 네 옆에 있을 수 없을 것 같아.', voice: 'ep8/시영/시영43' },
            { text: '나는 시영이를 붙잡지 못했다.', hidePortrait: true },
            { name: '연애 실패', text: '끝내 이어지지 못한 마음' },
          ],
        },
      ],
    },
    { speaker: 'siyeong', text: '날 기다려 줘서 고마워. 오늘 이 거리가 제일 좋은 거 같아.', voice: 'ep8/시영/시영44' },
    { speaker: 'player', text: '응. 급하게 하지 않아도 돼.' },
    { speaker: 'siyeong', text: '… 다음에도 너를 만나고 싶어. 너는 어때…?', voice: 'ep8/시영/시영45' },
    { speaker: 'player', text: '나도. 네가 편한 날에 연락해 줘.' },
    { speaker: 'siyeong', text: '이번에는 꼭 연락할게. 혼자 도망가지 않고.', voice: 'ep8/시영/시영46' },

    // 우리가 다시 잡은 손
    { text: '그날 이후 우리는 조금씩 다시 만났다. 처음에는 나무 아래에서 떨어져 앉아 이야기했고, 만나는 시간이 끝나면 다음에 언제 볼지 함께 정했다.', hidePortrait: true },
    { text: '시영이는 충동이 두려울 때 나를 피하기만 하지 않고 먼저 말해 줬다. 나도 두려움이 올라오는 날에는 숨기지 않았다.' },
    { text: '어느 날 시영이는 고양이의 방울과 사진 한 장을 가지고 나왔다.', cg: cg('08_90') },
    { speaker: 'siyeong', text: '이때는 내 가방 안에 들어가 있었어. 아무리 불러도 안 나오더라.', voice: 'ep8/시영/시영47' },
    { speaker: 'player', text: '얼굴만 빼꼼 내밀고 있네.' },
    { speaker: 'siyeong', text: '응. 내가 사진을 찍으니까 그제야 나왔어.', voice: 'ep8/시영/시영48' },
    { text: '시영이는 사진을 오래 바라봤다. 눈가가 조금 붉어졌지만 이번에는 그 애의 마지막 모습만 이야기하지 않았다.' },
    { speaker: 'siyeong', text: '아직도 많이 보고 싶어. 내가 한 일을 잊지 못 할 거 같아.', voice: 'ep8/시영/시영49' },
    { speaker: 'siyeong', text: '그래도 이제는 이 애랑 좋았던 순간들을 더 많이 기억하고 싶어.', voice: 'ep8/시영/시영50' },
    { speaker: 'player', text: '응. 나한테도 자주 보여 줘.' },
    { text: '그날 돌아가는 길에 시영이가 내 옆으로 다가왔다. 그리고 내 손을 바라봤다.', cg: null },
    { speaker: 'siyeong', text: '하영아. 오늘… 손잡아도 돼?', voice: 'ep8/시영/시영51' },
    { speaker: 'player', text: '응. 나도 잡고 싶어.' },
    { text: '시영이가 조심스럽게 내 손을 잡았다. 우리는 서로의 걸음에 맞춰 천천히 걸었다.', cg: cg('08_91') },
    { speaker: 'siyeong', text: '나 이제 하영이 여자친구 해도 돼?', voice: 'ep8/시영/시영52' },
    { speaker: 'player', text: '응. 내 여자친구 해 줘.' },
    { speaker: 'siyeong', text: '그럼 다른 사람한테 너무 다정하게 웃지 마. 나 질투하니까.', voice: 'ep8/시영/시영53' },
    { speaker: 'player', text: '알겠어. 시영이가 제일 좋아.' },
    { speaker: 'siyeong', text: '……그 말 한 번만 더 해 줘.', voice: 'ep8/시영/시영54' },
    { speaker: 'player', text: '시영이가 제일 좋아.' },
    { text: '시영이는 내 손을 조금 더 꼭 잡았다. 나는 시영이에게 웃어 보였고, 시영이도 나를 따라 웃었다.' },
    { name: 'HAPPY END', text: '시영과 다시 잡은 손' },
  ],
  // 시영 루트 배드엔딩. 멈추지 못한 손
  [
    { speaker: 'siyeong', text: '안 돼…… 나 또 너를…….', voice: 'ep8/시영/시영55' },
    { text: '시영이는 나에게서 물러나려 했지만 피 냄새 앞에서 끝내 멈추지 못했다. 그날 밤 나는 시영이에게 목숨을 잃었다.', hidePortrait: true, cg: cg('09_95') },
    { name: 'BAD END', text: '멈추지 못한 손' },
  ],
);

// 12월 혼자 루트 (11월에 누구와도 데이트하지 않은 경우)
const ALONE_ROUTE_12: EpisodeLine[] = [
  { text: '12월이 되었다. 기숙사 창밖으로 차가운 바람이 불었다.', background: dormRoomBg, hidePortrait: true },
  { text: '나는 여전히 아무에게도 내가 인간이라고 말하지 못했다. 비밀을 털어놓을 만큼 가까운 사람도 아직은 없었다.' },
  { text: '방학이 시작된 날 밤, 나는 혼자 인간 세상으로 가는 통로 앞에 섰다. 지난 실습에서 지났던 길이다.', background: humanPassageBg, cg: cg('08_92') },
  { speaker: 'player', text: '……잠깐만 다녀오자.' },
  { text: '통로 너머에는 익숙한 불빛과 사람들이 있었다. 나는 한동안 그 거리를 바라보다가 천천히 걸었다.', background: winterStreetBg },
  { text: '아직 앞으로 어떻게 살아갈지는 정하지 못했다. 그래도 오늘은 그리웠던 곳에 내 발로 돌아왔다.' },
  { name: 'NORMAL END', text: '혼자 건넌 밤' },
];

// 임시 에피소드. 달(1~12)별로 지정하고, 없는 달은 DEFAULT_EPISODE
// id는 처음 나온 달 기준이라 지금 달과 다를 수 있음 (저장된 컬렉션·선택 기록과 맞추려고 바꾸지 않음)
const EPISODES: Record<number, Episode> = {
  // EP 1. 첫 수업
  4: {
    id: 'first-class',
    title: '첫 수업',
    icon: '📖',
    outfit: '01',
    background: classroomBg,
    lines: [
      { text: '대학교에서 처음으로 수업을 듣는 날이다.' },
      { text: '강의실 문 앞에서 한참을 서 있었다. 안에서는 학생들이 떠드는 소리가 들려왔다.' },
      { speaker: 'player', text: '(첫 수업이라 그런지 괜히 긴장된다. 늦기 전에 자리에 앉아야겠다.)' },
      { text: '나는 심호흡을 한 번 하고 조심스럽게 문을 열었다.' },
      { text: '강의실은 내가 알던 대학교 강의실과 크게 다르지 않았다. 칠판이 있고, 책상이 줄지어 놓여 있고, 학생들은 삼삼오오 모여 얘기를 하고 있었다.' },
      { text: '평범한 대학 강의실 같았다. 창문마다 두꺼운 커튼이 쳐져 있다는 점만 빼면.' },
      { text: '나는 강의실 뒤쪽 빈자리에 앉아 가방을 무릎 위에 올렸다.' },
      { speaker: 'player', text: '(첫 수업은 어떤 내용일까.)' },
      { text: '시간표를 한 번 더 확인하고 앞을 바라봤다.' },
      { text: '잠시 뒤, 교수가 강의실에 들어왔다. 떠들던 학생들이 하나둘 입을 다물었다.' },
      { name: '교수', text: '반갑습니다. 이번 학기 현대 사회 생존학을 맡은 교수입니다.' },
      { text: '교수는 칠판에 ‘인간 사회’라고 적었다. 그 아래에는 ‘생존’이라는 단어가 적혔다.' },
      { speaker: 'player', text: '(‘인간 사회’라니. 우리가 사는 사회를 말하는 건가?)' },
      { speaker: 'player', text: '(강의 이름이 현대 사회 생존학이어서 취업이나 사회생활에 관한 수업인 줄 알았다.)' },
      { name: '교수', text: '여러분은 대학을 마친 뒤 우리가 사는 차원을 떠나 인간들 사이에서 살아가게 됩니다.' },
      { speaker: 'player', text: '(……차원?)' },
      { text: '나는 시간표를 다시 확인했다. 현대 사회 생존학. 강의실을 잘못 찾아온 건 아닌데.' },
      { text: '교수의 말을 듣던 옆자리 학생들이 작은 목소리로 이야기했다.' },
      { name: '학생 1', text: '야, 너 인간 세상 가 본 적 있어?' },
      { name: '학생 2', text: '아니. 근데 나가면 제일 먼저 인간부터 보고 싶어.' },
      { name: '학생 1', text: '보기만 하게?' },
      { name: '학생 2', text: '뭐, 기회가 되면 맛도 봐야지.' },
      { speaker: 'player', text: '(……맛을 봐?)' },
      { speaker: 'player', text: '(내가 방금 제대로 들은 건가. 사람을 보러 가서 맛을 본다고?)' },
      { text: '어떤 게임 이야기를 하는 건가. 둘 다 웃지도 않고 이야기하니 괜히 끼어들기가 어려웠다.' },
      { name: '교수', text: '스무 살이 되는 해부터 인간 세상에 갈 수 있고, 그곳에서 여든 살까지 살아남아야 진정한 뱀파이어로 인정받아 다시 돌아올 수 있죠.' },
      { speaker: 'player', text: '(……뱀파이어?)' },
      { text: '나는 고개를 들어 강의실을 둘러봤다. 누군가는 책을 펴고 있었고, 누군가는 태연하게 필기하고 있었다.' },
      { speaker: 'player', text: '(다들 아무렇지도 않다. 방금 들은 게 수업을 위한 설정인가?)' },
      { name: '교수', text: '당장 혼자 보내지는 않습니다. 앞으로 4년 동안 인간의 생활 방식과 심리, 예절을 배우고 현장 실습도 나갈 겁니다.' },
      { name: '교수', text: '인간들은 뱀파이어가 존재한다는 사실을 모릅니다. 여러분이 무엇을 먹는지도, 어떤 생활을 하는지도 모르죠.' },
      { name: '교수', text: '그들에게 정체를 들키지 않고 살아가는 것. 그게 이 수업의 목적입니다.' },
      { speaker: 'player', text: '(인간에게 정체를 들키지 않는다고? 대학 첫 수업에 이런 걸 배우는 거였어?)' },
      { text: '설정이라고 하기에는 교수의 목소리가 너무 진지했다.' },
      { name: '교수', text: '주로 밤에 활동해야 하니 야간에 일할 수 있는 직업을 선택하는 학생들이 많습니다. 편의점, 호텔, 병원처럼요.' },
      { speaker: 'minji', text: '교수님, 그럼 인간들이랑 매일 붙어 있어야 하는 거예요?', voice: 'ep1/민지/민지1' },
      { name: '교수', text: '직업에 따라 다르겠지만, 그럴 수도 있겠죠.' },
      { speaker: 'minji', text: '와…… 맨날 보고 있으면 그냥 한 번쯤 먹고 싶어질 것 같은데.', expression: 'smile', voice: 'ep1/민지/민지2' },
      { text: '말을 마친 앞줄 여자애가 옆을 돌아보며 웃었다. 입술 사이로 보인 송곳니가 조금씩 길어졌다.', cg: cg('01_43') },
      { text: '방금까지는 저렇지 않았는데. 나는 눈을 비비고 다시 봤다. 여자애는 아무 일도 없다는 듯 입을 다물었다.' },
      { text: '주변을 둘러봤지만 그걸 이상하게 보는 사람은 아무도 없었다.', hidePortrait: true, cg: null },
      { name: '교수', text: '그 욕구를 들키지 않는 법을 배우는 겁니다. 눈앞의 인간에게 정신이 팔려서 정체가 드러나면, 다른 인간들과 섞여 사는 건 어려워지니까요.' },
      { text: '뒤쪽에서 몇몇 학생이 고개를 끄덕였다. 나는 굳은 손으로 가방끈을 움켜쥐었다.' },
      { speaker: 'player', text: '(처음엔 학생들이 이상한 농담을 한다고 생각했다. 교수님도 수업을 위해 설정을 잡은 줄 알았다.)' },
      { speaker: 'player', text: '(그런데 방금 본 건 뭘까. 정말 이곳이 뱀파이어가 다니는 학교라면…….)' },
      { speaker: 'player', text: '(그리고 저 애들이 말하는 인간이 나라는 걸 알게 되면?)' },
      { text: '나는 자리에서 일어나려다 멈췄다. 문까지 가려면 다른 학생들 사이를 지나가야 한다.' },
      { speaker: 'player', text: '(지금 갑자기 나갔다가 주목받으면 어떡하지. 일단 수업이 끝날 때까지 조용히 있어 보자.)' },

      // 네 사람이 한 조
      { name: '교수', text: '첫날부터 실제 상황을 생각해 봅시다. 네 명씩 조를 만들어서 자료를 나눠 드릴게요.' },
      { speaker: 'player', text: '(네 명씩……? 혼자 조용히 앉아 있으면 끝날 줄 알았는데.)' },
      { text: '교수는 명단을 보며 이름을 불렀다.' },
      { name: '교수', text: '{name}, 송민지, 에밀리, 서시영 학생이 한 조입니다. 저쪽 빈 책상에 모이세요.', cg: cg('01_44') },
      { text: '앞줄에 앉아 있던 여자애가 의자를 뒤로 밀고 일어났다.', cg: null },
      { speaker: 'minji', text: '아, 첫날부터 조별 과제야?', expression: 'less', voice: 'ep1/민지/민지3' },
      { text: '은발의 여자애가 책을 챙기며 그쪽을 바라봤다.', cg: cg('01_45') },
      { speaker: 'emily', text: '불만이 있다면 교수님께 직접 말씀드리렴. 들릴 만큼 중얼거리지 말고.', stage: ['minji', 'emily'], voice: 'ep1/에밀리/에밀리1', cg: null },
      { speaker: 'minji', text: '내가 너한테 말했냐?', expression: 'less', voice: 'ep1/민지/민지4' },
      { speaker: 'emily', text: '듣기 싫어도 들렸으니까 하는 말이지.', voice: 'ep1/에밀리/에밀리2' },
      { text: '둘은 잠깐 서로를 노려봤지만, 교수가 자료를 들고 다가오자 각자 자리에 앉았다.' },
      { text: '마지막으로 검은 머리의 여자애가 책을 안고 조용히 걸어왔다. 내 맞은편에 앉더니 작게 고개를 숙였다.', cg: cg('01_46') },
      { speaker: 'siyeong', text: '서시영이라고 해요…… 잘 부탁드려요.', stage: ['siyeong', 'emily'], voice: 'ep1/시영/시영1', cg: null },
      { speaker: 'player', text: '아, 응. 나는 {name}이야.' },
      { speaker: 'emily', text: '소개는 다 끝난 거니? 그럼 일단 읽어 보자. 수업이 끝나기 전까지 제출해야 하니깐.', voice: 'ep1/에밀리/에밀리3' },
      { text: '교수가 우리 조의 책상에 상황이 적힌 종이와 빈 답안지를 내려놓았다.' },
      { name: '과제', text: '[상황: 인간 세상의 카페에서 마감 근무를 하고 있다. 함께 일하던 인간 동료가 식기를 정리하다 컵을 깨뜨려 손을 베었고, 매장 안에는 아직 나가기 전인 손님들이 남아 있다.]' },
      { name: '과제', text: '[뱀파이어의 정체를 들키지 않고 상황을 수습하는 방법을 순서대로 적으시오.]' },
      { speaker: 'player', text: '(……왜 하필 사람이 다치는 상황이야.)' },
      { speaker: 'minji', text: '인간이 다쳤으면 피가 나겠네.', voice: 'ep1/민지/민지5' },
      { speaker: 'siyeong', text: '손님도 있으니까…… 바로 다가가면 안 되겠죠?', voice: 'ep1/시영/시영2' },
      { speaker: 'minji', text: '손님부터 내보내면 되지. 그다음에 둘이 남으면…….', expression: 'smile', voice: 'ep1/민지/민지6' },
      { speaker: 'emily', text: '손님을 내보낸 뒤 동료까지 사라지면 당연히 범인은 너겠지. 머리는 폼으로 있니?', voice: 'ep1/에밀리/에밀리4' },
      { speaker: 'minji', text: '왜 지랄이야? 장난친 거지!', expression: 'less', voice: 'ep1/민지/민지7', cg: cg('01_47') },
      { speaker: 'emily', text: '네 표정만 봐도 너가 뭘 할지 눈에 보여.', voice: 'ep1/에밀리/에밀리5' },
      { speaker: 'player', text: '일단은…… 다친 사람이 얼마나 다쳤는지 확인해야 하지 않을까?', cg: null },
      { text: '세 사람의 시선이 나에게 향했다.' },
      { speaker: 'player', text: '많이 다쳤으면 도움을 불러야 할 수도 있으니까.' },
      { speaker: 'siyeong', text: '아…… 그렇네요. 도움을 부를 곳도 적어야겠네요.', voice: 'ep1/시영/시영3' },
      { text: '시영이는 답안지 위에 연필을 올렸다. 잠시 망설이다가 나를 봤다.' },
      { speaker: 'siyeong', text: '인간 세상에서는…… 어디에… 연락해야 하는 거지…?', voice: 'ep1/시영/시영4' },
      { speaker: 'player', text: '응급 상황이면 119에…….' },
      { text: '말을 끝내기도 전에 입을 다물었다.' },
      { speaker: 'player', text: '(아, 나도 모르게 대답해 버렸다.)' },
      { speaker: 'minji', text: '119? 그게 뭔데?', expression: 'surprised_soft', voice: 'ep1/민지/민지8' },
      { speaker: 'player', text: '그게…….' },
      { text: '우리 쪽을 지나가던 교수가 발을 멈췄다.' },
      { name: '교수', text: '{name} 학생은 그 번호를 어디서 알았죠?' },
      { speaker: 'player', text: '(갑자기 머릿속이 하얘졌다. 내가 인간이라는 걸 들킨 건 아니겠지?)' },
      // 위험 상황 ① 교수의 질문에 당황함
      { text: '당황해서 피가 빠르게 도는 게 느껴졌다. 진정해야 하는데 자꾸 입이 말랐다.', risk: { amount: 10, kind: 'excite' } },
      // 선택지 1. 어떻게 알았다고 대답할까 (위험도 100에 닿으면 즉시 배드엔딩)
      {
        speaker: 'player',
        text: '(뭐라고 대답하지……?)',
        choices: [
          {
            text: '인간 사회에 관한 자료를 찾아보다가 봤어요.',
            affection: {},
            reply: [
              { name: '교수', text: '미리 공부해 왔군요. 나라에 따라 번호가 다를 수 있으니 실습을 나가기 전에는 해당 지역의 번호를 확인해야 합니다.' },
              { speaker: 'player', text: '네. 조심할게요.' },
              { speaker: 'player', text: '(다행이다. 더 묻지는 않는 것 같다.)' },
            ],
          },
          {
            text: '그냥…… 알고 있었어요.',
            affection: {},
            reply: [
              { name: '교수', text: '그냥 알고 있었다고요?', risk: { amount: 20, kind: 'excite' } },
              { speaker: 'player', text: '아, 그게…… 전에 인간 사회에 관한 걸 찾아보다가 본 것 같아요.' },
              { text: '급하게 말을 고쳤다. 교수는 나를 잠시 바라보다가 답안지를 내려다봤다.' },
              { name: '교수', text: '알고 있는 건 좋지만, 어디서 본 정보인지 확인하는 습관도 들이세요. 잘못된 정보는 실습에서 위험해질 수 있습니다.' },
            ],
          },
          {
            text: '제가 인간이라서 당연히 알죠.',
            affection: {},
            reply: [
              // 직접 정체를 드러내 즉시 발각 (위장도·정신력으로 피할 수 없음)
              { text: '교수의 표정이 굳었다. 교실 안의 시선이 한꺼번에 내게 쏠렸다.', risk: { amount: 100, kind: 'reveal' } },
            ],
          },
        ],
      },
      { speaker: 'minji', text: '너 그런 것도 미리 찾아본 거야? 생각보다 뭘 좀 많이 아네?', expression: 'smile', stage: ['minji', 'siyeong', 'emily'], voice: 'ep1/민지/민지9' },
      { speaker: 'player', text: '아…… 그냥 조금.' },
      { speaker: 'emily', text: '적어도 아무 생각 없이 말하는 것보다는 확실히 낫네.', voice: 'ep1/에밀리/에밀리6' },
      { speaker: 'minji', text: '뭐? 너 지금 나한테 하는 말이지?', expression: 'less', voice: 'ep1/민지/민지10' },
      { speaker: 'emily', text: '찔린다면 네 얘기겠지.', voice: 'ep1/에밀리/에밀리7' },
      { text: '또 싸우려는 건가. 나는 얼른 답안지를 가리켰다.' },
      { speaker: 'player', text: '그래서…… 이제 뭘 먼저 적을까?' },

      // 조별 답안
      { speaker: 'siyeong', text: '다친 사람을 도우면서…… 다른 손님들에게 이상하게 보이지 않아야 해요.', voice: 'ep1/시영/시영5' },
      { speaker: 'minji', text: '손님들 있으면 귀찮으니까, 난 일단 가게 앞부터 정리할래.', voice: 'ep1/민지/민지11' },
      { speaker: 'emily', text: '가게를 네 마음대로 비울 수 있을 것 같니? 점장한테 연락해서 상황을 알리는 게 먼저지.', voice: 'ep1/에밀리/에밀리8' },
      { speaker: 'siyeong', text: '구급상자는…… 중요하니깐… 어디에 있는지 알아 둬야 할 것 같아요.', voice: 'ep1/시영/시영6' },
      { text: '셋 다 한마디씩 했지만, 답안지에는 아직 아무것도 적히지 않았다.' },
      { text: '시영이가 연필을 든 채 나를 바라봤다.' },
      // 선택지 2. 어떤 의견부터 적을까
      {
        speaker: 'siyeong',
        text: '하영아, 뭘 먼저 쓰면 좋을까?',
        voice: 'ep1/시영/시영7',
        choices: [
          {
            text: '에밀리 말대로 점장에게 연락하는 것부터 적자.',
            affection: { emily: 5 },
            reply: [
              { speaker: 'emily', text: '그래. 혼자 처리할 수 없을 때는 책임자부터 불러야지.', voice: 'ep1/에밀리/에밀리9' },
              { speaker: 'minji', text: 'ㅎ, 지 말 맞다고 하니까 표정 풀리는 거 봐.', expression: 'smile', voice: 'ep1/민지/민지12' },
              { speaker: 'emily', text: '시끄러워. 나머지 의견도 이어서 적으면 되잖니.', voice: 'ep1/에밀리/에밀리10' },
            ],
          },
          {
            text: '민지 말대로 다른 손님들이 다치지 않게 입구부터 정리하자.',
            affection: { minji: 5 },
            reply: [
              { speaker: 'minji', text: '그렇지. 사람들 계속 들어오면 더 정신없잖아.', expression: 'bigsmile', voice: 'ep1/민지/민지13' },
              { speaker: 'emily', text: '입구만 막고 끝낼 생각은 설마… 아니겠지?', voice: 'ep1/에밀리/에밀리11' },
              { speaker: 'minji', text: '알아서 다음 것도 적을 거거든? 좀 기다려 봐.', expression: 'less', voice: 'ep1/민지/민지14' },
            ],
          },
          {
            text: '시영이 말대로 구급상자를 가져와서 옆에 두자.',
            affection: { siyeong: 5 },
            reply: [
              { speaker: 'siyeong', text: '내 의견…… 괜찮았어?', voice: 'ep1/시영/시영11' },
              { speaker: 'player', text: '응. 바로 필요한 물건이 어디 있는지 알아야 하니까.' },
              { speaker: 'siyeong', text: '알겠어. 그럼 내가 적을게.', voice: 'ep1/시영/시영9' },
              { text: '시영이는 아까보다 조금 빠르게 답안지를 채워 나갔다.' },
            ],
          },
          {
            text: '셋 다 쓸모없는 의견이야. 그냥 내 말대로 해.',
            affection: { minji: -15, emily: -15, siyeong: -15 },
            stats: { mental: -3 },
            reply: [
              { speaker: 'minji', text: '야, 네가 뭔데 남의 말을 그렇게 잘라?', expression: 'less', risk: { amount: 40, kind: 'excite' }, voice: 'ep1/민지/민지15' },
              { speaker: 'emily', text: '의견을 말하라고 해 놓고 모욕할 생각이었니?', voice: 'ep1/에밀리/에밀리12' },
              { speaker: 'player', text: '미안해. 너무 예민하게 말했어. 너희 의견도 같이 적자.' },
              { speaker: 'siyeong', text: '……응. 그럼 다시 이야기해 보자.' },
            ],
          },
        ],
      },
      { text: '네 사람은 손님이 다치지 않도록 주변을 정리하고, 점장에게 알리고, 필요한 구급 물품을 준비한다는 순서로 답안을 완성했다.', stage: ['minji', 'siyeong', 'emily'] },
      { text: '상태가 심각하면 인간 세상의 응급 연락처에 도움을 요청하는 것도 적었다.' },
      { speaker: 'minji', text: '됐다. 이 정도면 괜찮은 거 아니야?', expression: 'smile', voice: 'ep1/민지/민지16' },
      { speaker: 'emily', text: '아직 하나 빠졌어. 네가 피 냄새 맡고 달려드는 걸 어떻게 막을 건지.', voice: 'ep1/에밀리/에밀리13' },
      { speaker: 'minji', text: '아, 진짜. 너는 피 냄새 나면 아무렇지도 않나 보지?', expression: 'less', voice: 'ep1/민지/민지17' },
      { speaker: 'emily', text: '적어도 사람들 앞에서 침 흘리고 있지는 않겠지.', voice: 'ep1/에밀리/에밀리14' },
      { text: '교수가 두 사람의 목소리를 듣고 우리 조에 다가왔다.' },
      { name: '교수', text: '좋은 지적이 나왔군요. 상황은 정리했지만, 다친 인간 곁에는 여전히 여러분이 있습니다.' },
      { name: '교수', text: '상처에서 나는 냄새를 맡고 본능이 올라온다면 어떻게 해야 하죠?' },
      { speaker: 'minji', text: '잠깐 자리를 비우면 되지 않아요? 계속 쳐다보고 있으면 더 땡길 거 같은데.', voice: 'ep1/민지/민지18' },
      { name: '교수', text: '그렇습니다. 다른 사람에게 상황을 맡기고 냄새에서 벗어나는 것도 방법이에요. 다만 이유 없이 달아나거나 노골적으로 피를 탐내면 인간들도 이상하게 여기겠죠.' },
      { speaker: 'siyeong', text: '냄새가…… 그렇게 강하게 나나요?', voice: 'ep1/시영/시영10' },
      { name: '교수', text: '살아 있는 인간의 따뜻한 피는 보관된 피와 다릅니다. 특히 이성의 피 냄새에 강하게 끌려 흥분하거나 본능을 억누르기 어려워지는 경우도 있죠.' },
      { name: '교수', text: '피를 흘리지 않더라도 긴장하거나 흥분해서 피가 빠르게 돌면, 평소보다 체취가 짙어질 수 있습니다. 상처가 나면 냄새는 훨씬 직접적으로 퍼지고요.' },
      { speaker: 'player', text: '(피를 흘리지 않아도……?)' },
      { speaker: 'player', text: '(그럼 내가 겁을 먹거나 흥분하는 것만으로도 위험해질 수 있다는 거잖아.)' },
      { name: '교수', text: '평소의 체취만으로 상대가 인간인지 바로 알 수 있는 건 아닙니다. 하지만 냄새가 짙어지거나 피가 직접 드러난다면 이야기가 달라지죠.' },
      { speaker: 'minji', text: '와…… 그럼 실제로 맡으면 진짜 못 참을 수도 있겠네.', expression: 'surprised_soft', voice: 'ep1/민지/민지19' },
      { name: '교수', text: '그래서 배우는 겁니다. 눈앞의 인간에게 이끌리더라도 자신의 정체를 감출 수 있어야 인간 사회에 남을 수 있으니까요.' },
      { speaker: 'player', text: '(나는 피 냄새가 나지 않게 조심해야 한다. 이 학교에서 살아나갈 수 있을까…….)', hidePortrait: true },
    ],
    badEnding: [
      { name: '교수', text: '방금 인간이라고 했습니까?' },
      { text: '입을 막았지만 이미 늦었다.', hidePortrait: true },
      { name: 'BAD END', text: '직접 드러난 비밀' },
    ],
  },
  // EP 2. 가면무도회
  5: {
    id: 'month-4',
    title: '가면무도회',
    icon: '🎭',
    outfit: '02',
    lines: [
      // 가면무도회의 초대
      { text: '문자가 날아왔다.', background: dormRoomBg },
      { text: '오랜 전통에 따라 가면무도회가 열리니 각자 알맞은 가면을 쓰고 파티에 오라고 한다.' },
      { speaker: 'player', text: '(과연 뱀파이어 대학다운 모습이다. 나가긴 가야겠지…)' },
      { text: '근처 문구점에서 가면을 사서 무도회장으로 갔다.' },

      // 무도회장
      { speaker: 'player', text: '(대학교에 이런 장소가…?)', background: ballroomBg },
      { text: '위대한 개츠비도 이런 성대한 파티를 열 수 없을 것 같은 파티가 열리고 있었다.' },
      { text: '어지러워서 구경만 하고 있던 도중 누가 뒤에서 건드렸다.' },
      { text: '토끼 가면을 쓴, 약간 키 작은 여자였다. 낯익은 목소리를 듣고 누군지 알 수 있었다.', cg: cg('02_48') },
      { speaker: 'minji', text: '야, 너 혼자 여기서 뭐 해?', voice: 'ep2/민지/민지1' },
      { speaker: 'player', text: '아, 민지야. 그냥 구경하고 있었어…' },
      { speaker: 'minji', text: '뭐 이런 거 처음 본 것 마냥 구경하고 있어?', voice: 'ep2/민지/민지2', cg: null },
      { speaker: 'minji', text: '여기 포도주 맛있더라~. 소 피가 들어가서 그런가 더 풍미가 돋아.', expression: 'smile', voice: 'ep2/민지/민지3' },
      { speaker: 'player', text: '(소 피?…)' },
      { text: '한 모금 마셔보려고 했는데 그 마음이 싹 가셨다.' },
      { speaker: 'minji', text: '음? 안 먹는 걸 보니 귀족 자제분이신가? 아니면 인간 피가 아니라서 안 먹는 거야?', voice: 'ep2/민지/민지4' },
      { speaker: 'player', text: '아… 아니. 그냥 내가 오늘 속이 좀.' },
      { speaker: 'minji', text: '그냥 술을 싫어하나? 그럴 수 있지! 나는 완전 좋아하는데~', expression: 'bigsmile', voice: 'ep2/민지/민지5' },
      { speaker: 'minji', text: '살아있는 인간 피가 들어간 포도주를 먹는 게 내 소원인데… 특히 20대 남자 피.', expression: 'shy_smile', voice: 'ep2/민지/민지6' },
      { speaker: 'minji', text: '완전 드라이한 맛으로 풍미가 몸속 구석구석 퍼진다던데~ 음.', expression: 'smile', voice: 'ep2/민지/민지7' },
      { speaker: 'player', text: '(아… 진짜 도망치고 싶다. 도저히 제정신으로 대화할 수가 없네.)' },
      // 선택지 1. 민지에게 대답하기 (위험도 100에 닿으면 즉시 배드엔딩)
      {
        speaker: 'player',
        text: '(정신 차리자. 들키면 바로 도축행이다…)',
        choices: [
          {
            text: '응, 나도야… 한 번 먹어보고 싶네.',
            affection: { minji: 10 },
            reply: [
              { speaker: 'minji', text: '그래? 너 뭘 좀 아는 애구나?! 다음에 같이 먹어보자!', expression: 'bigsmile', voice: 'ep2/민지/민지8' },
              { speaker: 'player', text: '(같이는 무슨… 내가 그 포도주가 될 것 같은데.)' },
            ],
          },
          {
            text: '나는 아직 잘 모르겠어.',
            affection: { minji: 5 },
            reply: [{ speaker: 'minji', text: '하긴, 아직 안 먹어봤으면 모르지. 나중에 같이 도전해 보자.', expression: 'smile', voice: 'ep2/민지/민지9' }],
          },
          {
            text: '그런 얘기는 좀 무서운데…',
            affection: { minji: -5 },
            reply: [{ speaker: 'minji', text: '에이, 뭘 그런 걸로 무서워해. 너 생각보다 겁이 많구나?', expression: 'less', voice: 'ep2/민지/민지10' }],
          },
          {
            text: '인간 피를 먹고 싶다니, 너 진짜 역겹다.',
            affection: { minji: -15 },
            stats: { mental: -3 },
            reply: [
              { speaker: 'minji', text: '뭐? 지금 나한테 뭐라고 했어?', expression: 'less', voice: 'ep2/민지/민지11' },
              { text: '민지가 내 쪽으로 다가왔다. 괜히 다투다 피 냄새까지 짙어질까 봐 긴장됐다.', risk: { amount: 40, kind: 'excite' } },
              { speaker: 'player', text: '미안. 내가 너무 예민하게 말했어.' },
              { speaker: 'minji', text: '다음부터 말조심해.', expression: 'less', voice: 'ep2/민지/민지12' },
            ],
          },
        ],
      },
      { speaker: 'minji', text: '근데 너 내 가면 쓴 모습도 바로 알아보네?', expression: 'smile', voice: 'ep2/민지/민지13' },
      { speaker: 'player', text: '목소리 듣자마자 알았어…' },
      { text: '민지가 웃으며 내 손을 덥석 잡았다.' },
      // 위험 상황 ① 민지가 손을 잡음
      { text: '갑자기 여자와 손을 잡으니 좀 흥분이 됐다. 심장이 괜히 빠르게 뛰었다.', risk: { amount: 20, kind: 'excite' } },
      { speaker: 'minji', text: '오늘도 너한테 맛있는 냄새가 난다…?', expression: 'surprised_soft', voice: 'ep2/민지/민지14' },
      { text: '민지는 내 목으로 코끝을 다가가 냄새를 맡으려고 한다.' },
      { speaker: 'emily', text: '야, 송민지. 뭐하냐?', stage: ['minji', 'emily'], voice: 'ep2/에밀리/에밀리1' },
      { text: '갑작스러운 목소리에 뒤를 돌아보니 은발의 에밀리가 고양이 가면을 쓰고 서 있었다.' },
      { speaker: 'minji', text: '아니 얘 좀 향기가 좋아서.', voice: 'ep2/민지/민지15' },
      { speaker: 'emily', text: '그렇다고 그렇게 달라붙냐? 천박하게.', voice: 'ep2/에밀리/에밀리2', cg: cg('02_49') },
      { speaker: 'minji', text: '응…? 너 진짜 죽을래?', expression: 'less', voice: 'ep2/민지/민지16' },
      { text: '두 여자가 나를 두고 싸우는데 기쁘지 않고 그냥 무서웠다.' },
      { speaker: 'siyeong', text: '그… 그만하세요.', stage: ['minji', 'siyeong', 'emily'], voice: 'ep2/시영/시영1', cg: cg('02_50') },
      { text: '유령 가면을 쓴 시영이가 조심스럽게 말했다.' },
      { speaker: 'siyeong', text: '벌써부터 싸우면… 퇴학당해요…', voice: 'ep2/시영/시영2', cg: null },
      { speaker: 'minji', text: '아오 내가 착하니깐 한 번만 봐준다. 너 진짜 말 조심해라, 에밀리.', expression: 'less', voice: 'ep2/민지/민지17' },
      { speaker: 'minji', text: '나는 귀족 자제라고 봐주는 거 없어.', expression: 'less', voice: 'ep2/민지/민지18' },
      { speaker: 'emily', text: '…천박하게. 이래서 못 사는 애들이랑 상종하는 게 아니라니깐.', voice: 'ep2/에밀리/에밀리3' },
      { speaker: 'minji', text: '아, 진짜 현피 뜰까…?', expression: 'less', voice: 'ep2/민지/민지19' },
      { speaker: 'siyeong', text: '그… 그만요.', voice: 'ep2/시영/시영3' },
      { speaker: 'minji', text: '아니 시영아… 얘 말하는 것 좀 봐. 내가 화가 나는 게 당연한 거 아냐?', expression: 'less', voice: 'ep2/민지/민지20' },
      { speaker: 'minji', text: '근데 너 아까부터 왜 나만 막아? 너도 뒤질래?', expression: 'less', voice: 'ep2/민지/민지21' },
      { speaker: 'siyeong', text: '아… 아니요!!! 죄송해요… 저분은 좀 많이 무서워서…', voice: 'ep2/시영/시영4' },
      { speaker: 'minji', text: '뭐, 너도 죽자.', expression: 'less', voice: 'ep2/민지/민지22' },
      { text: '상황이 더 커지기 전, 대기하고 있던 선도부 무리가 다가와 민지를 끌고 갔다.', stage: ['siyeong', 'emily'] },

      // 에밀리의 질문
      { text: '고양이 가면을 쓴 에밀리도 끌려가는 민지를 바라보다가 말을 걸었다.', cg: cg('02_51') },
      { speaker: 'emily', text: '너도 귀족 자제인가? 계속 식욕이 도는 게 좋은 향수를 쓰는 것 같네.', voice: 'ep2/에밀리/에밀리4' },
      { speaker: 'emily', text: '음. 어떤 걸 쓰는지 알 수 있나?', voice: 'ep2/에밀리/에밀리5' },
      { speaker: 'player', text: '(돈 없어서 향수 안 쓰는데…)', cg: null },
      // 선택지 2. 무슨 향수를 쓰냐는 질문 (긴장해서 피 냄새가 짙어짐: 정신력 회피 후 위장도 적용)
      {
        speaker: 'player',
        text: '(뭔가 안 쓴다고 하면 들킬 것 같다.)',
        choices: [
          {
            text: '에르메스 향수야.',
            affection: {},
            reply: [
              { speaker: 'emily', text: '그 브랜드에선 이런 향이 없는 거로 아는데?', voice: 'ep2/에밀리/에밀리6' },
              { text: '아… 괜히 아는 척했나. 에밀리의 눈빛에 긴장하자 피 냄새가 조금 짙어졌다.', risk: { amount: 10, kind: 'excite' } },
            ],
          },
          {
            text: '향수는 안 뿌려.',
            affection: { emily: 5 },
            reply: [
              { speaker: 'emily', text: '그럼 네 체향인 건가…? 그렇군…', voice: 'ep2/에밀리/에밀리7' },
              { text: '에밀리는 잠시 나를 바라보더니 고개를 돌렸다.' },
            ],
          },
          {
            text: '그건 알려 줄 수 없어.',
            affection: {},
            reply: [
              { speaker: 'emily', text: '허. 알려줄 수 없다니… 그다지 궁금하지도 않았어. 흥미가 떨어졌다. 이만 가보도록 하지.', risk: { amount: 10, kind: 'excite' }, voice: 'ep2/에밀리/에밀리8' },
            ],
          },
          {
            text: '네가 알 필요 없어. 향수도 모르는 게 귀족이야?',
            affection: { emily: -15 },
            stats: { mental: -3 },
            reply: [
              { speaker: 'emily', text: '방금 뭐라고 했니?', voice: 'ep2/에밀리/에밀리9' },
              { text: '그녀가 정색하자 당황한 몸에서 피가 빠르게 돌았다.', risk: { amount: 40, kind: 'excite' } },
              { speaker: 'player', text: '미안해. 그렇게 말하려던 건 아니었어.' },
              { speaker: 'emily', text: '생각을 좀 하고 말하렴.', voice: 'ep2/에밀리/에밀리10' },
            ],
          },
        ],
      },

      // 시영의 부탁
      { text: '옆에 있던 시영이도 나에게 말을 걸었다.' },
      { speaker: 'siyeong', text: '하영아… 너도 여기 있었구나.', stage: ['siyeong'], voice: 'ep2/시영/시영5' },
      { speaker: 'siyeong', text: '내가 원래 말을 잘 못 거는데… 냄새에 이끌려 오니깐 너 앞이었어.', voice: 'ep2/시영/시영6' },
      { speaker: 'siyeong', text: '뭔가 너한테 본능적으로 끌리는 느낌… 앗, 내가 무슨 말을 하는 거지… 미안… 다 잊어줘.', voice: 'ep2/시영/시영7' },
      { speaker: 'siyeong', text: '그… 부탁이 있는데… 혹시 손목 한 번만 물어봐도 될까…?', voice: 'ep2/시영/시영8', cg: cg('02_52') },
      { speaker: 'player', text: '뭐, 뭐라고?' },
      { speaker: 'player', text: '(잠깐, 손목을 문다고? 여기서 피가 나면 바로 끝이다. 뭐라고 대답해야 하지?)' },
      // 선택지 3. 시영의 부탁
      {
        text: '시영이는 내가 소매로 가린 손목을 잠깐 바라봤다. 무언가 떠올린 듯했지만 이내 시선을 내렸다.',
        cg: null,
        choices: [
          {
            text: '손목은 안 돼. 대신 저기서 음료라도 마실래?',
            affection: {},
            reply: [
              { speaker: 'siyeong', text: '아… 응. 괜히 이상한 부탁해서 미안해.', voice: 'ep2/시영/시영9' },
              { text: '나는 손목을 뒤로 감추고 가볍게 웃었다. 일단 물리는 건 피했다.' },
            ],
          },
          {
            text: '손목은 좀 그렇고… 손 정도는 잡아도 돼.',
            affection: { siyeong: 5 },
            reply: [
              { speaker: 'siyeong', text: '소, 손을…? 그럼 잠깐만…', voice: 'ep2/시영/시영10' },
              { text: '시영이 조심스럽게 내 손을 잡았다. 가까이서 얼굴을 보니 또 심장이 빨라지기 시작했다.', risk: { amount: 30, kind: 'excite' } },
            ],
          },
          {
            text: '너라면… 한 번 정도는 괜찮아.',
            affection: { siyeong: 10 },
            reply: [
              { speaker: 'siyeong', text: '저, 정말…?', voice: 'ep2/시영/시영11' },
              { text: '시영이 내 손목을 붙잡고 천천히 가까이 다가왔다.' },
              { speaker: 'player', text: '(어쩌려고 이런 말을 한 거지? 심장이 터질 듯이 뛰었다.)', risk: { amount: 70, kind: 'excite' } },
            ],
          },
          {
            text: '좋아. 지금 내 손목을 물어 봐.',
            affection: {},
            reply: [
              { speaker: 'siyeong', text: '……정말?', voice: 'ep2/시영/시영12' },
              // 실제로 피가 나 즉시 발각 (위장도·정신력으로 피할 수 없음)
              {
                text: '송곳니가 손목에 닿자 피가 흘렀다. 붉게 맺힌 피의 냄새가 곧바로 주위로 퍼졌다.',
                risk: { amount: 100, kind: 'reveal' },
                badEnding: [
                  { text: '시영의 눈빛이 달라졌다. 나는 뒤늦게 손목을 감쌌지만 이미 늦었다.', hidePortrait: true },
                  { name: 'BAD END', text: '직접 드러난 비밀' },
                ],
              },
            ],
          },
        ],
      },
      { speaker: 'siyeong', text: '아 아냐… 포도주를 너무 많이 마셨나… 계속 이상한 말을 하네… 미안해.', voice: 'ep2/시영/시영13' },
      { text: '시영은 얼굴을 붉히며 한 걸음 뒤로 물러났다. 다행히 물리지는 않았다.' },
      { speaker: 'siyeong', text: '이만 나도 가 볼게… 더 있으면 계속 실수할 거 같아.', voice: 'ep2/시영/시영14' },
      { text: '이렇게 가면무도회는 끝났다.', hidePortrait: true },
      { text: '하나 알 수 있는 점은 살아남기 위해서 정신을 똑바로 차려야 한다는 점이었다.' },
      { speaker: 'player', text: '(너무 피곤하다…)' },
      { speaker: 'player', text: '(다음 수업에도 세 명을 마주칠 텐데… 최대한 조심해야겠다.)' },
    ],
    badEnding: [
      { speaker: 'siyeong', text: '잠깐만… 하영이한테서 나는 이 냄새…?' },
      { text: '시영의 시선이 내 손목에 멈췄다. 긴장해서 피가 빨리 돌자 인간의 피 냄새가 짙어졌다.' },
      { name: '주변 학생', text: '이 냄새… 인간의 피잖아.' },
      { text: '주변에 있던 뱀파이어들이 하나둘 고개를 돌렸다. 도망치려고 했지만 이미 사람들이 내 앞을 막고 있었다.', hidePortrait: true },
      { text: '나는 가면도 벗지 못한 채 무도회장에서 죽었다.' },
      { name: 'BAD END', text: '가면 뒤의 인간' },
    ],
  },
  // EP 3. 기말고사 뒤 술자리
  6: {
    id: 'month-5',
    title: '기말고사 뒤 술자리',
    icon: '🍷',
    outfit: '03',
    lines: [
      { text: '기말고사가 끝난 기념으로 술자리가 열렸다. 바로 도망가고 싶었지만 다 참여하라고 해서 결국 가게 됐다.', background: dormRoomBg },

      // 기말고사 뒤 술자리
      { text: '여기 음식은 고기와 포도주가 전부였다.', background: barBg },
      { text: '그래서 고기 요리는 진짜 차원이 달랐다. 레어를 싫어하는데 딱 알맞은 굽기였다.' },
      { text: '나도 모르게 고기를 먹으면서 포도주를 마시게 됐다.' },
      { text: '한 잔을 비우고 나니 얼굴이 뜨거워졌다. 술기운 때문인지 심장도 조금씩 빨리 뛰기 시작했다.' },
      // 위험 상황 ① 포도주
      { speaker: 'player', text: '(아, 맞다. 흥분하면 안 되는데. 벌써부터 이러면 어떡하지?)', risk: { amount: 20, kind: 'excite' } },
      { speaker: 'minji', text: '야, 너 오랜만이다. 가면무도회 때 그 웃긴 가면 너 맞지?', expression: 'smile', voice: 'ep3/민지/민지1' },
      { text: '고개를 돌리자 송민지가 내 옆자리에 털썩 앉았다.' },
      { speaker: 'minji', text: '하.. 그때 선도부한테 끌려간거 아직도 어이없네. 뭐 그래도 오늘은 막을 사람은 없잖아?', expression: 'less', voice: 'ep3/민지/민지2' },
      { speaker: 'player', text: '뭘 하려고…?' },
      { speaker: 'minji', text: '야, 좀 더 가까이 와 봐.', expression: 'shy_smile', voice: 'ep3/민지/민지3' },
      { speaker: 'minji', text: '음, 너 옆에 앉으니까 이제 확실해졌다. 너 옆에 있으면 좀 오싹오싹하고 흥분되는 게…', expression: 'shy_smile', voice: 'ep3/민지/민지4' },
      { speaker: 'player', text: '흥분되는 게…?' },
      { text: '약간 눈이 돌아 있는 듯한 모습으로 나를 바라봐서 들키는 건가 무서웠다.' },
      { speaker: 'minji', text: '나 아무래도 너 좋아하나봐ㅋㅋ 너 나랑 사귈래?', expression: 'bigsmile', voice: 'ep3/민지/민지5', cg: cg('03_53') },
      { text: '…응? 너무 뜬금없이 고백을 받아 그냥 벙지게 되었다.' },
      { text: '뭔가 그동안 살 생각만 하니까 예쁘다고 생각이 들지 않았는데, 송민지는 귀여우면서 예뻐서 나도 모르게 볼이 빨개졌다.' },
      // 위험 상황 ② 민지의 고백 + 선택지 1. 민지의 갑작스러운 고백
      {
        text: '잠깐, 사귀자고? 심장이 뛰는 게 느껴질 정도로 빨라졌다.',
        risk: { amount: 20, kind: 'excite' },
        choices: [
          {
            text: '나도 너랑 더 친해지고 싶어.',
            affection: { minji: 5 },
            reply: [
              { speaker: 'minji', text: '아 진짜? 나 그럼 기대해도 되는건가? 흐흥~', expression: 'bigsmile', voice: 'ep3/민지/민지6', cg: null },
              { speaker: 'player', text: '(아니, 친해지고 싶다고 했지 사귀겠다고는 안 했는데…)' },
            ],
          },
          {
            text: '갑자기라 좀 놀랐어.',
            affection: { minji: 5 },
            reply: [{ speaker: 'minji', text: '하긴, 내가 좀 갑작스러웠지? 그래도 잘 생각해 봐!', expression: 'smile', voice: 'ep3/민지/민지7', cg: null }],
          },
          {
            text: '장난은 그만해.',
            affection: { minji: -5 },
            reply: [{ speaker: 'minji', text: '이게 장난같아? 진지하게 말한건데… 너 은근 상처 준다.', expression: 'less', voice: 'ep3/민지/민지8', cg: null }],
          },
          {
            text: '너랑 친해지고 싶은 사람은 없을걸?',
            affection: { minji: -15 },
            stats: { mental: -3 },
            reply: [
              { speaker: 'minji', text: '야, 내가 고백하니깐 만만하냐?', expression: 'less', voice: 'ep3/민지/민지9', cg: null },
              { text: '민지가 잔을 내려놓고 내 얼굴을 노려봤다.', risk: { amount: 40, kind: 'excite' } },
              { speaker: 'player', text: '미안해. 갑자기 놀라서 말이 심했어.' },
              { speaker: 'minji', text: '상처 받았어. 다음에도 그렇게 말하기만 해봐.', expression: 'less', voice: 'ep3/민지/민지10' },
            ],
          },
        ],
      },
      { speaker: 'emily', text: '야, 너 또 얘 괴롭히니?', stage: ['minji', 'emily'], voice: 'ep3/에밀리/에밀리1' },
      { text: '은발 초미녀가 말을 걸었다.' },
      { text: '진짜 다행이다. 민지가 더 다가왔으면 심장이 더 빨리 뛰어서 피 냄새가 짙어졌을 것이다.' },
      { text: '개총과 수업에서 봤던 에밀리였다. 귀족 자제라 그런지 여전히 싸가지가 좀 없는 듯했다.' },
      { speaker: 'minji', text: '아, 또 너냐. 내가 그때 너 때문에 창피당한 거 생각하면 진짜…', expression: 'less', voice: 'ep3/민지/민지11' },
      { speaker: 'emily', text: '뭐, 니가 잘못한 건데. 창피할게 있니? 행동을 똑바로 하면 그럴 일도 없었을텐데. 에휴..', voice: 'ep3/에밀리/에밀리2' },
      { speaker: 'minji', text: '와, 내가 원래 이런 애가 아니거든? 근데 너는 진짜… 죽이고 싶다. 현피 뜰래?', expression: 'less', voice: 'ep3/민지/민지12' },
      { speaker: 'emily', text: '뭐래 꺼져. 그런 저급한 단어를 쓰다니.. 수준하곤.', voice: 'ep3/에밀리/에밀리3' },
      { speaker: 'player', text: '(아니, 지금 막으러 온 거 아니었어? 둘이 또 싸우려고 하는데…)' },
      { speaker: 'emily', text: '흠, 이 냄새가 오랜만이라 그런가? 더 끌리네.', voice: 'ep3/에밀리/에밀리4' },
      { speaker: 'emily', text: '그래서 오늘도 어떤 향수 쓰는지 안 알려줄거니?', voice: 'ep3/에밀리/에밀리5' },
      { speaker: 'player', text: '향수? 그 얘기를 또 왜…' },
      { speaker: 'emily', text: '계속 궁금했거든. 진짜 니 향인지.', voice: 'ep3/에밀리/에밀리6' },
      { text: '에밀리가 냄새를 맡으려 가까이 왔다.' },

      // 쏟아진 포도주
      { text: '그때 잔을 들고 다가오던 서시영이 에밀리와 나를 번갈아 봤다. 시영의 눈빛이 갑자기 이상해졌다.', stage: ['siyeong'] },
      { speaker: 'siyeong', text: '…너무 가까운거 아니에요….?', voice: 'ep3/시영/시영1' },
      { text: '갑자기 서시영이 빈손으로 에밀리를 힘껏 밀쳤다.' },
      { speaker: 'siyeong', text: '하영이한테 떨어져요!', voice: 'ep3/시영/시영2' },
      { text: '그 바람에 시영이 들고 있던 포도주 잔이 기울었다. 붉은 포도주가 에밀리의 흰 셔츠 위로 쏟아졌다.', cg: cg('03_54') },
      { speaker: 'emily', text: '…이게 뭐하는 짓이야?!', voice: 'ep3/에밀리/에밀리7' },
      { speaker: 'siyeong', text: '앗… 죄, 죄송해요!', voice: 'ep3/시영/시영3' },
      { text: '젖은 흰 셔츠 너머로 에밀리가 입은 검은색 브래지어의 윤곽이 비쳤다.' },
      { text: '에밀리는 자기 옷을 내려다보더니 얼굴이 빨개져서 급하게 팔로 몸을 가렸다.' },
      { speaker: 'emily', text: '뭘 보고 있어. 다 고개 돌려!', voice: 'ep3/에밀리/에밀리8', stage: ['emily'] },
      { text: '아니, 이런 상황에서 왜 하필 내 쪽을 보는 거야. 나도 모르게 얼굴이 뜨거워지고 심장이 빠르게 뛰었다.' },
      // 선택지 2. 당황한 에밀리에게 (위험 상황 ③, 위험도 100에 닿으면 즉시 배드엔딩)
      {
        speaker: 'player',
        text: '(정신 차려, {name}. 여기서 피 냄새가 짙어지면 진짜 끝이다…!)',
        cg: null,
        choices: [
          {
            text: '에밀리, 잠깐! 이거라도 가려!',
            affection: { emily: 5 },
            reply: [
              { text: '나는 고개를 돌린 채 입고 있던 겉옷을 벗어 에밀리에게 내밀었다.' },
              { speaker: 'emily', text: '…고, 고맙다. 그리고 계속 돌아보고 있어.', voice: 'ep3/에밀리/에밀리9' },
              { text: '에밀리가 옷을 받아 몸을 가렸다. 그래도 심장이 조금은 빨라졌다.', risk: { amount: 10, kind: 'excite' } },
            ],
          },
          {
            text: '내가 가려줄게, 이쪽으로 와.',
            affection: { emily: 10 },
            reply: [
              { text: '나는 겉옷을 펼쳐 들고 에밀리 앞으로 다가갔다. 가까이 서자 심장이 더 빠르게 뛰었다.', risk: { amount: 40, kind: 'excite' } },
              // 위험도 100 미만으로 살아남았을 때
              { speaker: 'emily', text: '너…너무 가까운데… 그래도... 고맙다.', voice: 'ep3/에밀리/에밀리10' },
              { text: '에밀리는 황급히 내 겉옷을 받아 몸을 가렸다.' },
            ],
          },
          {
            text: '어… 에밀리…',
            affection: {},
            reply: [
              { text: '너무 당황해서 고개를 돌려야 한다는 생각도 늦었다. 심장이 빨리 뛰고 피 냄새가 짙어졌다.', risk: { amount: 60, kind: 'excite' } },
              // 위험도 100 미만으로 살아남았을 때
              { speaker: 'emily', text: '야, 미쳤니? 고개 돌리라고.', voice: 'ep3/에밀리/에밀리11' },
              { text: '나는 화들짝 놀라 뒤를 돌아봤다. 하지만 이미 너무 늦은 건 아닐까?' },
            ],
          },
          {
            text: '에밀리가 수건을 달라고 해도 계속 쳐다보며 놀린다.',
            affection: { emily: -15 },
            stats: { charm: -3 },
            reply: [
              { speaker: 'emily', text: '야! 뭘 보고만 있어? 수건 달라고!', voice: 'ep3/에밀리/에밀리12' },
              { text: '얼굴이 뜨거워지자 나는 뒤늦게 고개를 돌리고 수건을 건넸다.', risk: { amount: 60, kind: 'excite' } },
              // 위험도 100 미만으로 살아남았을 때
              { speaker: 'player', text: '미안해. 내가 잘못했어.' },
              { speaker: 'emily', text: '이번만 넘어가주도록 하지.', voice: 'ep3/에밀리/에밀리13' },
            ],
          },
        ],
      },
      { text: '에밀리는 시영에게 무슨 일을 당했는지 모르는 표정으로 상황을 파악하려고 했다. 평소와 다른 모습이 조금 웃겼다.' },
      { speaker: 'emily', text: '감히…? 이게 대체 뭐 하는 짓이지?', voice: 'ep3/에밀리/에밀리14' },
      { speaker: 'siyeong', text: '죄, 죄송해요… 그치만 하영이한테 너무 가까이 붙어서…', voice: 'ep3/시영/시영4' },
      { speaker: 'minji', text: '캬하하하하! 꼴이 좋아! 시영아 진짜 잘했어.', expression: 'bigsmile', voice: 'ep3/민지/민지13' },
      { speaker: 'emily', text: '너 지금 웃었니? 너도 같이 죽고 싶은가 봐.', voice: 'ep3/에밀리/에밀리17' },
      { speaker: 'minji', text: '어우, 귀족님 화나셨네~ 소인은 이만 돌아볼게요~', expression: 'smile', voice: 'ep3/민지/민지14' },
      // 선택지 3. 시영에게 말하기
      {
        speaker: 'siyeong',
        text: '하영이는…. 제가 이미 찜해뒀단 말이에요!',
        voice: 'ep3/시영/시영5',
        choices: [
          {
            text: '시영아, 괜찮아? 에밀리한텐 같이 사과하자.',
            affection: { siyeong: 5 },
            reply: [{ speaker: 'siyeong', text: '좀 무서워서... 사과하러… 같이… 가줄래…?', voice: 'ep3/시영/시영6' }],
          },
          {
            text: '다들 진정해. 차례대로 얘기하자.',
            affection: { siyeong: 5 },
            reply: [{ speaker: 'siyeong', text: '네… 일단 진정할게요.', voice: 'ep3/시영/시영7' }],
          },
          {
            text: '시영아, 좀 무섭다…',
            affection: { siyeong: -5 },
            reply: [{ speaker: 'siyeong', text: '아… 미안해. 무섭게 하려던 건 아니었는데…', voice: 'ep3/시영/시영8' }],
          },
          {
            text: '네가 분위기 다 망쳤어. 그냥 가.',
            affection: { siyeong: -15 },
            stats: { mental: -3 },
            reply: [
              { speaker: 'siyeong', text: '……미안해. 내가 갑자기 급발진을 해서…. 많이 화났지…', voice: 'ep3/시영/시영9' },
              { text: '시영이가 손을 떨며 고개를 숙이자 나는 내가 심하게 말했다는 걸 깨달았다.', risk: { amount: 40, kind: 'excite' } },
              { speaker: 'player', text: '미안해. 일부러 그런 것도 아닌데 내가 화풀이했어.' },
            ],
          },
        ],
      },
      { speaker: 'minji', text: '아니 그건… 아닌거 같은데. 방금 너가 한 행동은 좋았지만, 하영이는 양보 못 해.', voice: 'ep3/민지/민지15' },
      { speaker: 'emily', text: '다 닥쳐, 좋은 말로 할 때. 이래서 귀족은 귀족끼리가 어울리는 법. 어디 가문도 없는 놈들이…', voice: 'ep3/에밀리/에밀리15' },
      { speaker: 'minji', text: '아니, 네가 뭔데 끼어들어? 옷이나 가리고 있어.', expression: 'less', voice: 'ep3/민지/민지16' },
      { speaker: 'emily', text: '야, 송민지. 너 한마디만 더 해라?', voice: 'ep3/에밀리/에밀리16' },
      { speaker: 'siyeong', text: '하영이는… 두 분한테 안 줄 거예요.', voice: 'ep3/시영/시영10' },
      { text: '세 명이 날 두고 싸우는데 이게 대체 좋아해야 하는지 무서워해야 하는지 모르겠지만, 초절정 미녀들이 날 두고 싸우다니 그냥 좋았다.', cg: cg('03_55') },
      { text: '물론 심장이 또 뛰기 시작하면 좋다고만 할 수는 없겠지만…' },
      { text: '나는 조용히 물 한 잔을 마시며 다시 한번 마음을 가라앉혔다.', hidePortrait: true },
    ],
    badEnding: [
      { speaker: 'siyeong', text: '잠깐만… 하영이한테서 나는 이 냄새…' },
      { text: '시영이 내 쪽을 바라봤다. 손으로 가슴을 누르며 진정하려고 했지만 이미 늦었다.' },
      { speaker: 'minji', text: '하영아? 이 냄새… 설마…', expression: 'surprised_soft' },
      { speaker: 'emily', text: '인간의 피다.' },
      { text: '순식간에 주변이 조용해졌다. 그러더니 여기저기서 의자가 밀리는 소리가 났다.', hidePortrait: true },
      { text: '도망치려고 자리에서 일어났지만 학생들이 이미 내 앞을 막고 있었다.' },
      { text: '결국 나는 술자리에서 정체를 들킨 채 죽었다.' },
      { name: 'BAD END', text: '술자리의 인간' },
    ],
  },
  // EP 4. 워터파크 (여름방학)
  7: {
    id: 'month-7',
    title: '에밀리 가문의 워터파크',
    icon: '🌊',
    outfit: '04',
    lines: [
      { text: '오늘은 에밀리 가문 전용의 워터파크를 가기로 한 날이다.', background: dormRoomBg },
      { speaker: 'player', text: '(내가 여자랑 워터파크를 가다니…… 그것도 여자 3명이랑…… 이게 대체 무슨 복이란 말인가.)' },
      { text: '뱀파이어라는 점을 제외하고는 일반 사람과 똑같아서 이제는 별다른 느낌이 들지 않는다.' },
      { text: '근데 오늘은 비키니 볼 생각에 벌써 흥분되기 시작했다. 하, 오늘은 진짜 조심해야 하는데.' },
      { text: '내가 흥분하면 심장이 빨리 뛰고 피도 빠르게 돌아서 피 냄새가 짙어진다. 냄새를 들키면 큰일이니까 최대한 진정하자.' },
      { text: '에밀리의 워터파크는 그냥 다른 느낌이었다. 실내에 바다를 그대로 옮겨 놓은 듯한 커다란 파도풀이 있었다.', background: poolBg },
      { speaker: 'player', text: '(나는 또 피로 되어 있는 워터파크인 줄 알고 좀 많이 놀랐네.)' },

      // 워터파크에 도착
      { speaker: 'minji', text: '야, 뭐해ㅐㅐ. {name}, 너 왜 아직도 바지 입고 있어! 안 벗으면 내가 벗긴다?', expression: 'bigsmile', voice: 'ep4/민지/민지1' },
      { speaker: 'emily', text: '아, 벌써 현기증이 날거 같네. 그냥 {name}만 초대하는 건데.', stage: ['minji', 'emily'], voice: 'ep4/에밀리/에밀리1' },
      { speaker: 'siyeong', text: '제, 제가 벗길게요!', stage: ['minji', 'siyeong', 'emily'], voice: 'ep4/시영/시영1' },
      { speaker: 'player', text: '진짜 뭐라는 거야.' },
      { text: '나는 뒤를 돌아봤다.' },
      { speaker: 'player', text: '헉.' },
      // TODO(CG): 여자 세 명의 비키니 샷 (준비되면 일러스트로 교체)
      { text: '에밀리는 도도하게 서 있고, 민지는 당당하게 웃고 있다. 시영이는 얼굴을 붉힌 채 나를 바라본다.' },
      { speaker: 'player', text: '(셋 다 비키니잖아…… 아니, 다 너무 예쁜데? 나 이거 눈을 어디다 둬야 하는 거야?!)' },
      { speaker: 'player', text: '(아, 보지 말아야 하는데 눈이 자꾸 간다…….)' },
      // 위험 상황 ① 수영복을 처음 보고 당황
      { text: '순간 얼굴이 조금 뜨거워졌다. 놀란 건 맞지만 아직은 괜찮겠지……?', risk: { amount: 10, kind: 'excite' } },
      { speaker: 'emily', text: '{name}. 왜 그렇게 빤히 보는거지? 내 비키니가 그렇게 잘 어울리나?', cg: cg('04_56'), voice: 'ep4/에밀리/에밀리2' },
      { speaker: 'player', text: '어…… 응. 진짜 잘 어울려.' },
      { text: '에밀리가 잠시 시선을 피했다가 다시 나를 본다.' },
      { speaker: 'emily', text: '흥. 그런 건 굳이 말 안해도 알아.', affection: { emily: 5 }, voice: 'ep4/에밀리/에밀리3' },
      { text: '나는 괜히 더 쳐다봤다가 들킬까 봐 한 번 숨을 고르고 고개를 돌렸다.', cg: null },
      { speaker: 'minji', text: '야 너 어디봐. 이 누님의 모습을 제대로 봐 둬야지. 인생에 한 번밖에 없는 기회라고.', expression: 'smile', voice: 'ep4/민지/민지2' },
      { speaker: 'minji', text: '뭐 나랑 사귀면 평생 볼 수도 있고?', expression: 'shy_smile', voice: 'ep4/민지/민지3' },
      { speaker: 'siyeong', text: '어..어! 저랑 사귀면 더한 것도 보여드릴게요!', voice: 'ep4/시영/시영2' },
      { speaker: 'emily', text: '어…? 미친건가? 하… 그냥 닥치고 있어. 수준 떨어지게 하지 말고.', voice: 'ep4/에밀리/에밀리4' },
      { speaker: 'player', text: '(뱀파이어 학교 만세! 대만세! 조상님 감사합니다ㅠㅠㅠㅠ……)' },
      // 위험 상황 ② 두 사람의 장난에 당황
      { text: '아니, 이러면 안 되는데. 방금 말에 또 조금 흥분해 버렸다.', risk: { amount: 10, kind: 'excite' } },

      // 민지와 파도풀
      { text: '민지가 먼저 파도풀에 뛰어들었다가 물가로 올라온다. 젖은 머리카락을 뒤로 넘기자 어깨에 물방울이 맺힌다.', stage: ['minji'], cg: cg('04_57') },
      { speaker: 'player', text: '(물에 젖은 민지를 보니까 평소랑 또 다른 느낌이었다. 아…… 진짜 심장 좀 진정해라.)' },
      { text: '그때 파도가 한 번 더 밀려와 민지가 발을 헛디뎠다. 옆에 있던 나를 잡으면서 민지의 허벅지가 내 다리에 살짝 스쳤다.', cg: null },
      { speaker: 'minji', text: '꺅! 야, 미안. 이건 진짜 실수야!', expression: 'surprised_soft', voice: 'ep4/민지/민지4' },
      { speaker: 'player', text: '아, 알아! 너 괜찮아?' },
      { text: '민지는 내 팔을 잡고 일어서더니 내 얼굴을 빤히 봤다.' },
      // 선택지 1. 민지에게 대답하기 (고른 위험도 하나만 적용)
      {
        speaker: 'minji',
        text: '하영아, 근데 왜 그렇게 봐? 내 수영복 예뻐?',
        expression: 'shy_smile',
        voice: 'ep4/민지/민지5',
        choices: [
          {
            text: '일단 안 다쳐서 다행이다. 미끄러우니까 조심해.',
            affection: {},
            reply: [
              { text: '나는 민지가 균형을 잡은 걸 확인하고 자연스럽게 한 걸음 물러섰다.' },
              { speaker: 'minji', text: '에이, 걱정하는 거야? 나 생각보다 튼튼해!', expression: 'smile', voice: 'ep4/민지/민지6' },
            ],
          },
          {
            text: '어…… 응. 잘 어울려.',
            affection: { minji: 5 },
            reply: [
              { speaker: 'minji', text: '그렇게 볼 거면 그냥 처음부터 이쁘다고 하지~', expression: 'smile', voice: 'ep4/민지/민지7' },
              { text: '민지가 웃으면서 더 다가오자 나도 모르게 얼굴이 조금 빨개졌다.', risk: { amount: 10, kind: 'excite' } },
            ],
          },
          {
            text: '너무 예뻐서 계속 쳐다보게 돼.',
            affection: { minji: 10 },
            reply: [
              { speaker: 'minji', text: '뭐야, 오늘 왜 이렇게 솔직해? 너 자꾸 그러면 나 헷갈린다?', expression: 'shy_smile', voice: 'ep4/민지/민지8' },
              { text: '민지랑 계속 가까이 있으니 점점 더 두근거렸다. 아, 피 냄새가 짙어지면 안 되는데…….', risk: { amount: 20, kind: 'excite' } },
            ],
          },
        ],
      },
      { speaker: 'emily', text: '오늘 하루만이라도 얌전히 굴 수는 없겠니?', stage: ['minji', 'emily'], voice: 'ep4/에밀리/에밀리5' },
      { speaker: 'minji', text: '왜? 너도 하영이가 잡아줬으면 좋겠어?', expression: 'smile', voice: 'ep4/민지/민지9' },
      { speaker: 'emily', text: '흥. 내가 너랑 같은 줄 알아?', voice: 'ep4/에밀리/에밀리6' },

      // 시영의 수건
      { text: '파도풀 옆에는 네 사람의 수건이 놓여 있다. 그 옆에는 물놀이 중 다칠 때 쓸 수 있는 간이 구급함도 있었다.', hidePortrait: true },
      { text: '시영이 수건 옆에서 조심스럽게 나를 불렀다.' },
      { speaker: 'siyeong', text: '저…… 하영아. 내 수영복은…… 어때?', cg: cg('04_58'), voice: 'ep4/시영/시영3' },
      { speaker: 'player', text: '어? 응, 시영이도 진짜 잘 어울려. 예뻐.' },
      { text: '시영이 얼굴을 붉히며 수건을 살짝 끌어당긴다.' },
      { speaker: 'siyeong', text: '그, 그렇게 보면 부끄러워… 그래도 하영이가 봐주는건 좋아..', affection: { siyeong: 5 }, voice: 'ep4/시영/시영4' },
      // 위험 상황 ③ 시영과의 대화
      { speaker: 'player', text: '(아까는 더한 것도 보여 줄 수 있다더니…… 이렇게 부끄러워하니까 또 귀엽네…….)', risk: { amount: 10, kind: 'excite' } },

      // 파도풀의 소동
      { speaker: 'minji', text: '우리 하영이 놀리는 재미가 있네. 시영아 뭐해? 이리 와봐.', expression: 'bigsmile', stage: ['minji', 'siyeong'], cg: null, voice: 'ep4/민지/민지10' },
      { text: '민지가 시영에게 눈치를 준다. 둘은 에밀리의 양옆으로 다가갔다.' },
      { speaker: 'siyeong', text: '지, 진짜로 해요…?', voice: 'ep4/시영/시영5' },
      { speaker: 'minji', text: '당연하지. 내가 다리 할게.', expression: 'smile', voice: 'ep4/민지/민지11' },
      { text: '민지가 에밀리의 무릎을 차 무릎을 꿇리고 다리를 잡았다.' },
      { speaker: 'minji', text: '시영아 빨리 와! 뭐해!', expression: 'bigsmile', voice: 'ep4/민지/민지12' },
      { speaker: 'siyeong', text: '어…어…네!', voice: 'ep4/시영/시영6' },
      { text: '시영이 에밀리의 손을 잡는다.' },
      { name: '민지·시영', text: '하나, 둘, 셋!!!!', voice: ['ep4/민지/민지13', 'ep4/시영/시영7'] },
      { text: '그냥 파도풀에 던지는 장난이었지만 에밀리는 굉장히 과장되게 멀리멀리 날아갔다. 무슨 사람을 공 던지듯이……?' },
      { text: '에밀리는 저 멀리 떨어진 뒤 사람을 죽일 듯한 표정으로 접영을 하며 헤엄쳐 왔다.' },
      { text: '그런데 파도풀 가장자리에 닿을 때 물에 휩쓸린 비키니 끈이 풀려버렸다. 에밀리는 깜짝 놀라 수영복을 붙잡았다.', cg: cg('04_59') },
      { speaker: 'emily', text: '꺄악! 야, 너네 때문에 끈 풀렸잖아! 미친 거 아니야?!', voice: 'ep4/에밀리/에밀리7' },
      { speaker: 'emily', text: '{name}, 거기 수건 좀 줘!', voice: 'ep4/에밀리/에밀리8' },
      // 선택지 2. 당황한 에밀리를 도와주기 (고른 위험도 하나만 적용)
      {
        speaker: 'player',
        text: '(어, 어?! 지금 어떻게 해야 하지? 수건은 바로 내 옆에 있다.)',
        cg: null,
        choices: [
          {
            text: '시선을 돌린 채 옆에 있던 수건을 바로 건네준다.',
            affection: { emily: 5 },
            reply: [
              { speaker: 'player', text: '에밀리, 여기! 나, 나 아무것도 못 봤어!!' },
              { text: '나는 에밀리 쪽을 보지 않고 수건만 건넸다. 놀라긴 했지만 수건을 찾는 데 집중하니 금방 정신이 들었다.' },
              { speaker: 'emily', text: '……고마운데, 절대로 고개 돌리지 마.', voice: 'ep4/에밀리/에밀리9', stage: ['emily'] },
            ],
          },
          {
            text: '너무 놀라 잠깐 그 자리에 굳어 있는다.',
            affection: { emily: -5 },
            reply: [
              { speaker: 'player', text: '어…… 어?!', risk: { amount: 10, kind: 'excite' } },
              { text: '에밀리는 내가 멈춰 있는 사이 직접 수건을 잡아당겨 몸을 감쌌다. 나는 뒤늦게야 고개를 돌렸다.' },
              { speaker: 'emily', text: '수건 달라고 했잖아! 왜 멀뚱히 서 있어?!', voice: 'ep4/에밀리/에밀리10', stage: ['emily'] },
            ],
          },
        ],
        stage: []
      },
      { speaker: 'emily', text: '송민지, 서시영 너희 둘은 진짜 후회하게 만들어 주지.', voice: 'ep4/에밀리/에밀리11' },
      { speaker: 'minji', text: '음, 저거는 잡히면 진짜 죽일 기세인데?', stage: ['minji', 'siyeong', 'emily'], voice: 'ep4/민지/민지14' },
      { speaker: 'siyeong', text: '……저 어떡해요….?', voice: 'ep4/시영/시영8' },

      // 시영이의 손
      { speaker: 'minji', text: '어ㅎㅎ, 빈틈 찾았다! 하영아, 빨리 시영이 팔 잡아!!!', expression: 'bigsmile', voice: 'ep4/민지/민지15' },
      { speaker: 'player', text: '어, 어?' },
      { text: '나도 모르게 시영이의 팔을 잡아 버렸다.' },
      { speaker: 'siyeong', text: '하영이가…… 내 손을……!', stage: ['siyeong'], voice: 'ep4/시영/시영9' },
      { text: '시영이 얼굴을 붉힌 채 내 손을 꼭 잡는다.' },
      { speaker: 'siyeong', text: '하영아…… 손 놓지마….', voice: 'ep4/시영/시영10' },
      // 선택지 3. 시영에게 대답하기 (진정하면 위험도 감소)
      {
        text: '시영이 손은 차가운데 내 손은 점점 뜨거워지는 느낌이었다. 아, 또 흥분하면 안 되는데…….',
        choices: [
          {
            text: '잠깐만. 다들 뭐 하려는지부터 들어보자.',
            affection: {},
            reply: [
              { text: '나는 손에 힘을 조금 빼고 숨을 골랐다. 잠깐이나마 진정하니 몸의 열이 가라앉았다.', risk: { amount: -10, kind: 'calm' } },
              { speaker: 'siyeong', text: '응… 그래도 손은 잡고 있어도 돼?', voice: 'ep4/시영/시영11' },
            ],
          },
          {
            text: '응, 조금만 더 잡고 있을게.',
            affection: { siyeong: 5 },
            reply: [
              { speaker: 'siyeong', text: '저, 정말…? 좋아…', voice: 'ep4/시영/시영12' },
              { text: '시영이가 기쁜 듯 웃었다. 그 얼굴을 보니 나도 살짝 두근거렸다.' },
            ],
          },
          {
            text: '나도 시영이 손 좀 더 잡고 싶었어.',
            affection: { siyeong: 10 },
            reply: [
              { speaker: 'siyeong', text: '하영이도…? 그럼 더 꽉 잡고 있자..', voice: 'ep4/시영/시영13' },
              { text: '시영이가 내 쪽으로 바짝 다가왔다. 가까이서 손을 잡고 있으니 점점 흥분이 됐다.', risk: { amount: 10, kind: 'excite' } },
            ],
          },
        ],
      },
      { speaker: 'minji', text: '하영아, 앞에 에밀리 쪽으로 던져!', expression: 'bigsmile', stage: ['minji', 'siyeong'], voice: 'ep4/민지/민지16' },
      { speaker: 'player', text: '? 뭐라고?' },
      { speaker: 'siyeong', text: '네?! 자, 잠깐만요!!', voice: 'ep4/시영/시영14' },
      { speaker: 'minji', text: '하나, 둘, 셋!!!', expression: 'bigsmile', voice: 'ep4/민지/민지17' },
      { text: '시영이 에밀리 쪽으로 날아가며 물보라가 일어난다.' },
      { speaker: 'siyeong', text: '꺄아아아악!!', voice: 'ep4/시영/시영15' },
      { speaker: 'emily', text: '야! 너희 진짜 미친거야!?', stage: ['minji', 'siyeong', 'emily'], voice: 'ep4/에밀리/에밀리12' },
      { text: '시영은 정확히 에밀리와 적중했다. 나는 둘을 말리려고 급하게 다가가다가 물가에서 발을 헛디뎠다.' },
      { text: '넘어지지 않으려고 바닥에 짚은 손바닥이 쓸렸다. 손을 들어보니 작게 상처가 나서 피가 배어 나오고 있었다.' },
      // 위험 상황 ④ 출혈 (실제 피가 나서 정신력 회피 없이 위장도만 적용) + 선택지 4. 손바닥에서 피가 났을 때
      {
        speaker: 'player',
        text: '(……잠깐. 이거 내 피잖아?! 피 냄새가 퍼지기 전에 가려야 해!)',
        risk: { amount: 20, kind: 'bleed' },
        choices: [
          {
            text: '곧바로 수건으로 손을 감싸고 구급함에서 방수 밴드를 붙인다.',
            affection: {},
            reply: [
              { text: '나는 수건으로 손을 감싼 채 잠깐 구급함 쪽으로 물러났다.' },
              { text: '빨리 상처를 가린 덕분에 피가 더 번지지 않았고, 잠시 뒤 피 냄새도 옅어졌다.', risk: { amount: -10, kind: 'calm' } },
              { speaker: 'minji', text: '하영아, 갑자기 어디 가?', expression: 'surprised_soft', voice: 'ep4/민지/민지18' },
              { speaker: 'player', text: '아, 아니! 나 잠깐 수건 좀 쓰려고!' },
            ],
          },
          {
            text: '“이 정도는 괜찮겠지.” 하고 상처를 그대로 둔다.',
            affection: {},
            reply: [
              { text: '별일 아닐 거라 생각했는데 물기 사이로 피가 더 번졌다. 그제야 나는 놀라서 수건으로 손을 감쌌다.', risk: { amount: 40, kind: 'bleed' } },
              { speaker: 'siyeong', text: '하영아…? 여기서 나는 이 냄새…', voice: 'ep4/시영/시영16' },
              { text: '아직 눈치채지 못한 것 같다. 하지만 이미 퍼진 피 냄새를 바로 없앨 수는 없었다.' },
            ],
          },
        ],
      },
      { text: '그다음에 흥분한 에밀리와의 난장판으로 낭만적인 워터파크 여행이 아니라 정말 시끌벅적하게 끝났는데, 그게 나름 추억이었다. 절대 잊을 수 없는?', stage: ['minji', 'siyeong', 'emily'] },
      // TODO(CG): 회상 CG (준비되면 일러스트로 교체)
      { text: '물에 젖은 세 사람이 파도풀에 있다. 민지는 웃고 있고, 에밀리는 수건을 붙잡은 채 민지를 노려본다. 시영이는 얼굴을 붉힌 채 내 옆에 붙어 있다.' },
    ],
    badEnding: [
      { speaker: 'minji', text: '어…? 잠깐만. 이 낯선 냄새 뭐야?', expression: 'surprised_soft', stage: ['minji', 'siyeong', 'emily'], voice: 'ep4/민지/민지19' },
      { speaker: 'siyeong', text: '하영이한테… 수업 시간에 맡아본… 인간 피 냄새가 나요…', voice: 'ep4/시영/시영17' },
      { speaker: 'emily', text: '너 설마… 인간이었니…?', voice: 'ep4/에밀리/에밀리13' },
      { text: '피 냄새를 맡은 세 사람의 시선이 동시에 나를 향했다. 이미 너무 늦었다.' },
      { text: '에밀리가 부르자 멀리 있던 가문의 직원들이 다가왔다. 나는 빠져나갈 틈도 없이 그 자리에서 붙잡혔다.', hidePortrait: true },
      { text: '결국 즐거울 줄만 알았던 워터파크에서 정체를 들키고 죽었다.' },
      { name: 'BAD END', text: '피 냄새가 퍼진 워터파크' },
    ],
  },
  // EP 5. 중간고사 공부모임
  9: {
    id: 'month-6',
    title: '중간고사 공부모임',
    icon: '📚',
    outfit: '05',
    lines: [
      { speaker: 'player', text: '(1학기는 생존에 신경을 쓰다보니 성적이 너무 망했어. 공부를 하긴 해야겠지……)', background: studyroomBg },
      { text: '얼떨결에 그 멤버로 도서관에서 공부하게 되었다……' },
      { speaker: 'siyeong', text: '모르는거 다 물어봐. 내가 다…… 알려줄게……', stage: ['siyeong'], voice: 'ep5/시영/시영1' },
      { speaker: 'siyeong', text: '나에 대한 것도……ㅎ', voice: 'ep5/시영/시영2' },
      { speaker: 'minji', text: '시영아, 지금 너 얼굴 진짜 무서워.', expression: 'less', stage: ['minji', 'siyeong'], voice: 'ep5/민지/민지1' },
      { text: '시영이의 가방에서 작은 방울 소리가 났다. 가방을 열던 시영이는 안에 달린 방울을 조심스럽게 만졌다.' },
      { speaker: 'player', text: '그 방울은 뭐야?', stage: ['siyeong'] },
      { speaker: 'siyeong', text: '집에서 키우는 고양이꺼야. 내가 이걸 흔들면 자다가도 달려와.', voice: 'ep5/시영/시영3' },
      { speaker: 'player', text: '고양이를 키웠구나.' },
      { speaker: 'siyeong', text: '응. 다음에 사진 보여 줄게. 나를 보면 먼저 다가오는 게 정말 귀여워.', voice: 'ep5/시영/시영4' },
      { text: '시영이는 내 옆으로 의자를 끌고 오더니 갑자기 머리끈을 꺼냈다.' },
      { speaker: 'siyeong', text: '으으… 아… 머리가 자꾸 내려와서… 머리 좀… 묶어야 겠다…', voice: 'ep5/시영/시영5' },
      { text: '아니, 머리 묶는데 왜 이상한 소리를 내는 거야. 시영이는 일부러 내 쪽을 힐끔 보면서 머리를 천천히 묶었다.', cg: cg('05_60') },
      { text: '머리를 묶으니 목덜미가 보였다. 괜히 시선을 어디에 둬야 할지 모르겠고 심장이 조금씩 빨리 뛰는 것 같았다.' },
      // 선택지 1. 시영의 묶은 머리 (흥분 위험 ①, 생존 시 호감도 적용)
      {
        speaker: 'siyeong',
        text: '하영아… 나 머리 묶은 거… 어때?',
        voice: 'ep5/시영/시영6',
        cg: null,
        choices: [
          {
            text: '머리 묶으니까 공부하기 편하겠다.',
            affection: {},
            reply: [
              { speaker: 'siyeong', text: '응… 이제 하영이한테 문제 더 잘 알려줄 수 있겠다…ㅎ', risk: { amount: 10, kind: 'excite' }, voice: 'ep5/시영/시영7' },
            ],
          },
          {
            text: '시영아, 머리 묶으니까 잘 어울려.',
            affection: { siyeong: 5 },
            reply: [
              { speaker: 'siyeong', text: '저, 정말…? 그럼 앞으로 하영이 앞에서는 계속 묶고 있을게…', voice: 'ep5/시영/시영8' },
              { text: '이렇게 좋아할 줄 알았으면 좀 더 덤덤하게 말할걸… 심장이 점점 빨라진다.', risk: { amount: 20, kind: 'excite' } },
            ],
          },
          {
            text: '그렇게 가까이 있으면 나도 두근거리잖아.',
            affection: { siyeong: 10 },
            reply: [
              { speaker: 'siyeong', text: '하영이도 두근거려…? 나랑 똑같네… 그럼 조금만 더 가까이 가도 돼…?', voice: 'ep5/시영/시영9' },
              { text: '시영이가 더 가까이 다가왔다. 아, 내가 왜 그런 말을 했지? 심장이 터질 것 같다.', risk: { amount: 40, kind: 'excite' } },
            ],
          },
          {
            text: '네가 뭘 해도 안 어울려. 쳐다보지 마.',
            affection: { siyeong: -15 },
            stats: { charm: -3 },
            reply: [
              { speaker: 'siyeong', text: '…아… 그렇게까지 말할 줄은 몰랐어… 알겠어… 이제 안 쳐다볼게…', voice: 'ep5/시영/시영10' },
              { text: '시영이의 표정을 보자 내가 무슨 말을 했는지 뒤늦게 실감났다.', risk: { amount: 50, kind: 'excite' } },
              { speaker: 'player', text: '미안해. 당황해서 심하게 말했어.' },
            ],
          },
        ],
      },

      // 공부는 뒷전
      { speaker: 'minji', text: '하영아…… 나 문제 좀 알려줘. 이거, 이거, 이것까지!!!!!!! 하나도 모르겠어.', expression: 'bigsmile', voice: 'ep5/민지/민지2' },
      { speaker: 'minji', text: '어 잘 안들리는데… 좀만 더 붙어서 설명해줄래?', expression: 'shy_smile', voice: 'ep5/민지/민지3' },
      { text: '민지가 내 쪽으로 바짝 붙어오자 에밀리가 민지의 책을 날려버리면서 말했다.' },
      { speaker: 'emily', text: '하…… 공부할 생각이 없다면 방해라도 하지 말지.', voice: 'ep5/에밀리/에밀리1' },
      { speaker: 'emily', text: '입만 움직이지 말고 머리도 좀 써보렴. 머리는 장식이니?', voice: 'ep5/에밀리/에밀리2' },
      { speaker: 'minji', text: '너 연필로 찍혀 본 적 없지? 내가 색다른 경험 좀 시켜 줄까?', expression: 'smile', voice: 'ep5/민지/민지4' },
      { speaker: 'player', text: '얘들아 제발 조용히 좀 해줘ㅠㅠㅠㅠ 나도 공부 좀 하자.' },
      { text: '내가 너무나도 실수했다. 얘네들이 그래도 상위권이고 그나마 같이 하자고 해서 도움이 될 줄 알았는데 공부에 집중을 하나도 못 하겠다.' },
      { speaker: 'minji', text: '그래. 하영이 집중해야 한다니깐 진짜 공부하자.', voice: 'ep5/민지/민지5' },
      { text: '민지가 다시 주워 온 책을 펴는 척하더니 나한테 바짝 다가와 귓속말했다.' },
      { speaker: 'minji', text: '모르는 문제 있으면 이따가 밖으로 몰래 부를게ㅎㅎ. 하영아~', expression: 'shy_smile', voice: 'ep5/민지/민지6' },
      { speaker: 'player', text: '힉!!!' },
      { text: '갑자기 귀에 바람이 닿아서 놀랐다. 얼굴이 뜨거워지고 심장도 두근거리기 시작했다.' },
      { speaker: 'minji', text: '으으으… 아, 가슴 무거워. 공부하기 힘들다..', voice: 'ep5/민지/민지7' },
      { text: '민지는 일부러 들으라는 듯 이상한 소리를 내더니 가슴을 책상 위에 턱 올려놓고 나를 바라봤다.', cg: cg('05_61') },
      { speaker: 'minji', text: '하영아, 이렇게 있으면 더 편할까?', expression: 'shy_smile', voice: 'ep5/민지/민지8' },
      // 선택지 2. 민지의 귓속말 (흥분 위험 ②, 귓속말과 책상 장면을 합쳐 한 번만 판정)
      {
        text: '아니 얘도 대체 왜 이러는 거야. 지금 기말고사 공부하러 온 거 맞아?',
        choices: [
          {
            text: '여기 이 문제부터 풀어보자.',
            affection: {},
            reply: [
              { speaker: 'minji', text: '에이, 반응이 왜 그래. 알았어, 진짜 공부할게.', expression: 'less', voice: 'ep5/민지/민지9' },
              { text: '나는 애써 문제집을 바라봤다. 그래도 아직 심장이 조금 빨랐다.', risk: { amount: 10, kind: 'excite' } },
            ],
          },
          {
            text: '그렇게 가까이 오니까 집중이 안 되잖아.',
            affection: { minji: 5 },
            reply: [
              { speaker: 'minji', text: '어? 나 때문에 집중이 안 돼? 그럼 좀 더 가까이 가볼까?', expression: 'smile', voice: 'ep5/민지/민지10' },
              { speaker: 'player', text: '아, 아니! 그런 뜻이 아닌데…!', risk: { amount: 30, kind: 'excite' } },
            ],
          },
          {
            text: '둘이 몰래 나가서 더 가까이 알려줄까?',
            affection: { minji: 10 },
            reply: [
              { speaker: 'minji', text: '뭐야, 너도 나랑 단둘이 있고 싶었구나? 지금 나갈까?', expression: 'bigsmile', voice: 'ep5/민지/민지11' },
              { speaker: 'player', text: '지, 지금 말고… 일단 공부부터 하자!' },
              { text: '내가 무슨 소리를 한 거지. 민지가 웃으면서 더 다가오자 심장이 미친 듯이 뛰었다.', risk: { amount: 50, kind: 'excite' } },
            ],
          },
          {
            text: '넌 공부 못 하니까 그냥 가만히 있어.',
            affection: { minji: -15 },
            stats: { mental: -3 },
            reply: [
              { speaker: 'minji', text: '뭐? 네가 나보다 잘하면 얼마나 잘한다고.', expression: 'less', voice: 'ep5/민지/민지12' },
              { text: '민지가 의자를 밀며 일어나자 나는 급히 손을 내저었다.', risk: { amount: 50, kind: 'excite' } },
              { speaker: 'player', text: '미안해. 집중이 안 돼서 괜히 너한테 화냈어.' },
            ],
          },
        ],
      },
      { text: '그때 시영이가 필통에서 슬며시 가위를 꺼내길래 얼른 집어넣게 했다.', cg: null },
      { speaker: 'player', text: '시, 시영아. 가위는 왜 꺼내는 거야? 다시 넣자…', stage: [] },
      { speaker: 'siyeong', text: '아… 그냥… 연필을 깎으려고…', voice: 'ep5/시영/시영11' },
      { speaker: 'emily', text: '시영아, 어디 아프니? 그거 샤프잖아.', voice: 'ep5/에밀리/에밀리3' },

      // 에밀리와 단둘이
      { speaker: 'emily', text: '음, 벌써 시간이 이렇게 됐네. 조금만 쉴까?', voice: 'ep5/에밀리/에밀리4' },
      { text: '민지는 자고 있고 시영이는 집중하고 있었다. 민지 자고 있는 모습이 꽤나 귀여워 보이기도 했다.', cg: cg('05_62') },
      { speaker: 'player', text: '음, 그러면 커피 좀 먹을까?' },
      { speaker: 'emily', text: '좋은 생각이다. 시영아, 너 할거 없지. 커피 좀 사와.', voice: 'ep5/에밀리/에밀리5', cg: null },
      { speaker: 'siyeong', text: '내…내가…왜… 가야해…', stage: ['siyeong', 'emily'], voice: 'ep5/시영/시영12' },
      { speaker: 'emily', text: '둘이서 할 이야기가 있는데, 하.. 좀 다녀오지 그래?', voice: 'ep5/에밀리/에밀리6' },
      { speaker: 'siyeong', text: '단…둘이…? 그럼 안 가고 싶은데…', voice: 'ep5/시영/시영13' },
      { text: '에밀리가 눈을 부릅뜨며 시영이를 노려봤다.' },
      { speaker: 'siyeong', text: '히익!!! 아… 알겠어, 다녀올게…ㅠㅠㅠ', voice: 'ep5/시영/시영14' },
      { text: '시영이가 커피를 가지러 가고, 자고 있는 민지를 빼면 나와 에밀리 둘만 남았다.', stage: ['emily'] },
      { speaker: 'emily', text: '드디어 갔네. 둘이서만 공부하는 게 너한테도 더 좋았을 텐데 쓰레기들이 너무 많이 꼈다. 그치?', voice: 'ep5/에밀리/에밀리7' },
      { speaker: 'emily', text: '전부터 궁금했는데. 너는 어디 가문이지? 말하기 싫으면 말 안 해도 돼.', voice: 'ep5/에밀리/에밀리8' },
      { speaker: 'player', text: '아…… 대체 뭐라고 답해야 하지……' },
      { text: '에밀리가 내 손목을 보더니 의자를 조금씩 내 쪽으로 끌고 왔다.' },
      { speaker: 'emily', text: '쉬는시간이고 나랑 단 둘이 있는데 굳이 책만 보고 있을 필요는 없지 않나?', voice: 'ep5/에밀리/에밀리9' },
      { speaker: 'player', text: '채, 책 말고 뭘 보려고…?' },
      { speaker: 'emily', text: '글쎄… 근데 도서관이… 좀… 더운 거 같지 않니?', voice: 'ep5/에밀리/에밀리10' },
      { text: '에밀리가 갑자기 단추를 하나씩 풀기 시작했다.', cg: cg('05_63') },
      { speaker: 'player', text: '뭐, 뭐라고?!' },
      { speaker: 'emily', text: '후후 대체 뭘 기대하는거지? 단추 2개만 풀었을 뿐인데, 쫄기는ㅋ', voice: 'ep5/에밀리/에밀리11' },
      { text: '얘 지금 무슨 말을 하는 거야?! 얼굴은 뜨겁고, 에밀리는 자꾸 가까이 오고, 심장은 점점 더 빨라진다.' },
      // 선택지 3. 에밀리의 유혹 (흥분 위험 ③, 위험도 100에 닿으면 즉시 배드엔딩)
      {
        speaker: 'emily',
        text: '얼굴이 빨개졌군. 내가 이렇게 다가오는게 싫지만은 않은 모양이지?',
        voice: 'ep5/에밀리/에밀리12',
        cg: null,
        choices: [
          {
            text: '그런 이야기는 그만하고, 문제부터 풀자.',
            affection: {},
            reply: [
              { speaker: 'emily', text: '흥, 재미없는 녀석. 그래 내가 특별히 알려주도록 하지.', voice: 'ep5/에밀리/에밀리13' },
              { text: '나는 손목을 슬쩍 감추고 다시 책을 폈다.', risk: { amount: 10, kind: 'excite' } },
            ],
          },
          {
            text: '네가 그렇게 말하니까 더 긴장되잖아.',
            affection: { emily: 5 },
            reply: [
              { speaker: 'emily', text: '내 말 한마디에 긴장하는 건가? 후후, 생각보다 귀엽네?', voice: 'ep5/에밀리/에밀리14' },
              { text: '에밀리가 웃으며 조금 더 다가왔다. 피 냄새가 짙어져서 들키는 건 아니겠지…?', risk: { amount: 40, kind: 'excite' } },
            ],
          },
          {
            text: '손목이 궁금하면 더 가까이 와서 봐.',
            affection: { emily: 10 },
            reply: [
              { speaker: 'emily', text: '…정말 내가 가까이 가도 괜찮겠니?', voice: 'ep5/에밀리/에밀리15' },
              { text: '에밀리가 내 손목을 잡고 천천히 얼굴을 가까이했다. 그 순간 심장이 터질 듯이 뛰기 시작했다.' },
              { speaker: 'player', text: '(잠깐만, 나 지금 무슨 짓을 한 거야!!! 이러다 진짜 들키겠는데?!)', risk: { amount: 60, kind: 'excite' } },
            ],
          },
          {
            text: '네 향기 때문에 역겨우니까 꺼져.',
            affection: { emily: -15 },
            stats: { charm: -3 },
            reply: [
              { speaker: 'emily', text: '……흥. 내가 너한테 그런 모욕까지 들어야 하나?', voice: 'ep5/에밀리/에밀리16' },
              { text: '에밀리가 차갑게 나를 바라봤다. 나는 그제야 말을 너무 심하게 했다는 걸 깨달았다.', risk: { amount: 60, kind: 'excite' } },
              { speaker: 'player', text: '미안해. 당황해서 상처 주는 말을 했어.' },
            ],
          },
        ],
      },
      { text: '에밀리가 무언가 더 말하려던 순간, 문 쪽에서 익숙한 목소리가 들렸다.' },

      // 쏟아진 커피
      { speaker: 'siyeong', text: '커피…… 가…… 가져왔어ㅓㅓㅓㅓㅓㅓ!!!', stage: ['siyeong', 'emily'], voice: 'ep5/시영/시영15', cg: cg('05_64') },
      { text: '시영이가 문턱에 걸려 넘어지면서 커피를 에밀리한테 부어버렸고, 그 커피가 민지와 나한테도 튀었다.' },
      { speaker: 'minji', text: '아! 뜨, 뜨거워어어어!!!!!!', expression: 'surprised_soft', voice: 'ep5/민지/민지13' },
      { text: '에밀리가 정통으로 맞아버려 그 도도하던 에밀리가 그렇게 날뛰는 모습을 처음 봤다. 그냥 막 펄쩍펄쩍하고 뛰는 게 개웃겼다.', cg: null },
      { speaker: 'emily', text: '아 뜨거워!!! 야, 서시영! 너 지금 뭐 하는 거야!!!', voice: 'ep5/에밀리/에밀리17' },
      { speaker: 'siyeong', text: '아… 죄, 죄송해요… 일부러 그런 게 아니라…', voice: 'ep5/시영/시영16' },
      { speaker: 'emily', text: '너 지난번 술자리에서도 그러더니!!!', voice: 'ep5/에밀리/에밀리18' },
      { text: '에밀리는 뜨거움이 가신 뒤에 시영이의 귓방망이를 개 세게 때렸다.', cg: cg('05_65') },
      { speaker: 'siyeong', text: '아…아…아…', voice: 'ep5/시영/시영17' },
      { speaker: 'emily', text: '감히… 사과하면 다 해결될 줄 알아? 내 얼굴에 화상이라도 남았으면 어쩌려고!', voice: 'ep5/에밀리/에밀리19', cg: null },
      { text: '에밀리가 또 때리려고 하는 걸 내가 가서 간신히 막았다.' },
      { speaker: 'player', text: '일부러 한 거 아니니까 거기까지만 하자.', stage: [] },
      { text: '에밀리는 억울하다는 듯이 나를 바라봤다.', stage: ['emily'] },
      { speaker: 'emily', text: '아니 ……내가 얼마나 놀랐는지 봤잖아. 그런데 나보고 참으라고?', voice: 'ep5/에밀리/에밀리20' },
      { text: '에밀리는 갑자기 눈물을 보이면서 그냥 가버렸다.', stage: ['minji', 'siyeong'] },
      { speaker: 'player', text: '(아, 많이 밉보인 것 같은데… 어쩌지…)', stage: [] },
      { speaker: 'minji', text: '저 싸가지가 울기도 하네? 시영아 잘했어! 그래도 내 셔츠 세탁비는 네가 내라?', expression: 'smile', voice: 'ep5/민지/민지14' },
      { speaker: 'player', text: '민지…야, 제발 눈치 좀…' },
      { speaker: 'minji', text: '아니, 받을거는 받아야지!!', expression: 'less', voice: 'ep5/민지/민지15' },
      { text: '시영이는 뺨을 맞은 그 상태에서 울먹거리고 있었다.' },
      { speaker: 'siyeong', text: '히그히극… 제가 하는 일 다 이런 식으로 되고… 말도 잘 못하고…흑흑', voice: 'ep5/시영/시영18' },
      { speaker: 'player', text: '아냐, 시영이 과탑이잖아. 에밀리도 순간적으로 화나서 그랬을 거야.' },
      { speaker: 'player', text: '너무 걱정하지 말고 표정 풀어. 공부 다시 하자. 나 모르는 부분들이 너무 많더라.' },
      { speaker: 'minji', text: '어! 나도! 모르는 문제 많아!', expression: 'bigsmile', voice: 'ep5/민지/민지16' },
      { text: '민지도 신나서 따라붙었다. 민지의 책을 다시 내 쪽으로 당겨 같이 문제를 보기 시작했다.' },
    ],
  },
  // EP 6. 메이드카페의 첫 출근
  10: {
    id: 'month-9',
    title: '메이드카페의 첫 출근',
    icon: '☕',
    outfit: '06',
    background: maidCafeBg,
    lines: [
      // 고수익 아르바이트
      { text: '인간 사회 적응 실습으로 인간 세상에 온 첫날이었다.' },
      { text: '네 사람은 생활비를 벌기 위해 밤에 할 수 있는 아르바이트를 찾던 중, 민지가 발견한 공고 앞에 모여 있었다.' },
      { name: 'SYSTEM', text: '「야간 메이드카페 단기 아르바이트 모집」 일주일 근무 / 높은 시급 / 식사 제공' },
      { speaker: 'minji', text: '야, 여기봐. 다른 가게보다 돈을 더 많이 주는데?', expression: 'bigsmile', voice: 'ep6/민지/민지1' },
      { speaker: 'player', text: '그러네. 다른 데보다 훨씬 많이 준다.' },
      { speaker: 'emily', text: '……메이드카페? 그게 뭐지..?', stage: ['minji', 'emily'], voice: 'ep6/에밀리/에밀리1' },
      { speaker: 'minji', text: '뭐하는지 뭐가 중요해. 돈 더 준다잖아!', voice: 'ep6/민지/민지2' },
      { speaker: 'emily', text: '하, 너는 돈이 중요하니? 어떤 일을 하는지가 중요하지.', voice: 'ep6/에밀리/에밀리2' },
      { speaker: 'minji', text: '그럼 넌 빠져. 우리끼리 갈게.', expression: 'smile', voice: 'ep6/민지/민지3' },
      { speaker: 'emily', text: '뭐… 누가 안 간다고 했니?', voice: 'ep6/에밀리/에밀리3' },
      { speaker: 'siyeong', text: '저는… 하영이가 가면 갈래요.', stage: ['minji', 'siyeong', 'emily'], voice: 'ep6/시영/시영1' },
      { text: '결국 네 사람은 함께 메이드카페를 찾아갔고, 일손이 필요했던 점장은 그날 밤부터 일해 볼 수 있겠냐고 물었다.' },
      { text: '나는 집사복을, 세 사람은 메이드복을 받아 들고 탈의실로 들어갔다.', hidePortrait: true },

      // 메이드복을 입은 세 사람
      { text: '먼저 나온 건 민지였다. 짧은 프릴이 달린 앞치마를 정리하던 민지가 나를 보더니 한 바퀴 돌아 보였다.' },
      { speaker: 'minji', text: '어때? 나 이런 것도 잘 어울리지?', expression: 'bigsmile', voice: 'ep6/민지/민지4' },
      { speaker: 'player', text: '어… 응. 생각보다 잘 어울리는데?' },
      { speaker: 'minji', text: '생각보다?', expression: 'less', voice: 'ep6/민지/민지5' },
      { speaker: 'player', text: '아니, 그게 아니라…' },
      { speaker: 'minji', text: 'ㅋㅋㅋ 당황하는 모습 좀 봐 너무 귀여운거 아니야?', expression: 'bigsmile', voice: 'ep6/민지/민지6' },
      { text: '민지가 내 집사복 넥타이를 손가락으로 툭 건드렸다. 가까이 다가온 얼굴을 보고 있자 괜히 시선을 어디에 둬야 할지 모르겠다.' },
      // 위험 상황 ① 민지가 가까이 다가옴
      { text: '얼굴이 뜨거워지고 심장이 조금 빨라졌다. 이러다 내 피 냄새가 짙어질지도 모른다. 나는 들키지 않게 숨을 골랐다.', risk: { amount: 10, kind: 'excite' } },
      { text: '그때 에밀리가 탈의실에서 나왔다. 단정하게 입은 메이드복이 평소의 도도한 모습과는 또 다른 느낌이었다.', stage: ['minji', 'emily'] },
      { speaker: 'minji', text: '와. 귀족 아가씨가 메이드복을 다 입네?', expression: 'smile', voice: 'ep6/민지/민지7' },
      { speaker: 'emily', text: '이정도야. 어려운 일도 아니지.', voice: 'ep6/에밀리/에밀리4' },
      { speaker: 'minji', text: '그래? 아까 탈의실에서는 “프릴은 왜 이렇게 많은 거야” 하던데~', expression: 'smile', voice: 'ep6/민지/민지8' },
      { speaker: 'emily', text: '넌 그걸 또 몰래 훔쳐 듣니?', voice: 'ep6/에밀리/에밀리5' },
      { speaker: 'minji', text: '네 목소리가 큰거야.', voice: 'ep6/민지/민지9' },
      { speaker: 'emily', text: '야, 송민지. 봐주는 것도 한계가 있어.', voice: 'ep6/에밀리/에밀리6' },
      { text: '두 사람이 서로 노려보는 사이, 시영이가 탈의실 문을 조금 열고 고개를 내밀었다.' },
      { speaker: 'siyeong', text: '그… 저… 나가도 돼요?', stage: ['siyeong'], voice: 'ep6/시영/시영2' },
      { speaker: 'player', text: '응? 당연하지.' },
      { text: '시영이는 앞치마 끝을 만지작거리며 천천히 나왔다. 내 쪽을 보다가 눈이 마주치자 바로 시선을 내렸다.', cg: cg('06_66') },
      { speaker: 'siyeong', text: '하영아… 이상하지 않아?', voice: 'ep6/시영/시영3', stage: ['siyeong'] },
      { speaker: 'player', text: '아니. 잘 어울려.' },
      { speaker: 'siyeong', text: '저, 정말?', voice: 'ep6/시영/시영4', cg: null },
      { speaker: 'player', text: '응. 예뻐.' },
      { text: '시영이의 얼굴이 빨개졌다. 그러더니 내 옆으로 와서 작은 목소리로 말했다.' },
      { speaker: 'siyeong', text: '내 첫 메이드복을 하영이가 처음으로 본거네…', voice: 'ep6/시영/시영5' },
      { speaker: 'minji', text: '어? 우리도 여기 있는데?', expression: 'surprised_soft', voice: 'ep6/민지/민지10', stage: ['minji', 'siyeong'] },
      { speaker: 'siyeong', text: '…나왔을 때… 하영이가 제일 먼저 봤어요…', voice: 'ep6/시영/시영6' },

      // 하영이 손님 역할
      { text: '영업이 시작되기 전, 점장은 네 사람에게 인사와 주문받는 법을 알려 줬다.', hidePortrait: true },
      { name: '점장', text: '처음이니까 서로 손님 역할을 해 보면서 연습해 보세요. 저는 주방 준비하고 있을게요.' },
      { text: '점장이 자리를 비우자 민지가 메뉴판을 들어 올렸다.', stage: ['minji', 'siyeong', 'emily'] },
      { speaker: 'minji', text: '이런 일 쯤이야. 사람이랑 말하는거, 내가 제일 잘하는건데?', expression: 'bigsmile', voice: 'ep6/민지/민지11' },
      { speaker: 'emily', text: '말만 잘하면 뭐해. 메뉴판을 거꾸로 드는데.', voice: 'ep6/에밀리/에밀리7' },
      { speaker: 'minji', text: '아…, 또 화나게 만드네', expression: 'less', voice: 'ep6/민지/민지12' },
      { speaker: 'siyeong', text: '그…그만요… 저희끼리 뭉쳐야죠…', voice: 'ep6/시영/시영7' },
      { speaker: 'minji', text: '그럼 너가 먼저 해보던가. 하영아, 네가 손님 해.', voice: 'ep6/민지/민지13' },
      { speaker: 'player', text: '내가?' },
      { speaker: 'minji', text: '응. 우리 둘 중에 누가 더 잘하는지 골라 줘.', expression: 'smile', voice: 'ep6/민지/민지14' },
      { speaker: 'siyeong', text: '저…도 해도 될까요…?', voice: 'ep6/시영/시영8' },
      { speaker: 'emily', text: '시영이 너도?', voice: 'ep6/에밀리/에밀리8' },
      { speaker: 'siyeong', text: '네. 저도 하영이 시중 들고 싶어요…', voice: 'ep6/시영/시영9' },
      { text: '결국 나는 테이블에 앉았고, 세 사람은 돌아가며 나를 손님으로 응대하기로 했다.', hidePortrait: true },

      // 민지의 시중
      { text: '민지가 내 앞에 메뉴판을 놓으며 활짝 웃었다.', stage: ['minji'], cg: cg('06_67') },
      { speaker: 'minji', text: '어서 오세요, 주인님. 오늘은 어떤 걸로 준비해 드릴까요?', expression: 'bigsmile', voice: 'ep6/민지/민지15' },
      { text: '평소와 다르게 상냥한 목소리였다. 내가 메뉴판을 보는 동안 민지는 의자를 내 옆으로 살짝 끌어왔다.', cg: null },
      { speaker: 'player', text: '손님 옆에 앉아도 되는 거야?' },
      { speaker: 'minji', text: '주인님은 내가 옆에 있으면 싫어?', expression: 'shy_smile', voice: 'ep6/민지/민지16' },
      { speaker: 'player', text: '싫은 건 아닌데…' },
      { speaker: 'minji', text: '그럼 됐네.', expression: 'smile', voice: 'ep6/민지/민지17' },
      { text: '민지가 손을 뻗어 조금 비뚤어진 내 넥타이를 바로잡았다. 손끝이 목 가까이에 닿자 나도 모르게 몸이 굳었다.' },
      { speaker: 'minji', text: '흐흥, 역시 내 손을 거치니까 훨씬 낫네.', expression: 'smile', voice: 'ep6/민지/민지18' },
      { speaker: 'player', text: '원래는 아니었다는 거야?' },
      { speaker: 'minji', text: '원래는 귀여웠고, 지금은 좀 멋있다는 거지~', expression: 'shy_smile', voice: 'ep6/민지/민지19' },
      { text: '민지는 내 반응을 살피더니 만족한 듯 웃었다.' },
      { speaker: 'minji', text: '이따가 누구 고를거야? 나 고르면 오늘 서.비.스가 있을지…도…?', expression: 'bigsmile', voice: 'ep6/민지/민지20' },

      // 에밀리의 시중
      { text: '민지가 물러나자 에밀리가 찻잔과 접시를 들고 내 앞으로 왔다. 찻잔을 조심스럽게 내려놓은 뒤, 메뉴판을 펼쳐 보였다.', stage: ['emily'] },
      { speaker: 'emily', text: '오늘의 차를 준비해 드렸습니다. 단맛이 필요하시면 말씀해주세요.', voice: 'ep6/에밀리/에밀리10', cg: cg('06_68') },
      { speaker: 'player', text: '어… 고마워.' },
      { speaker: 'emily', text: '손님께서는 편하게 말씀하셔도 됩니다. 다른 필요한 것은 없으신가요?', voice: 'ep6/에밀리/에밀리11' },
      { text: '아까 민지와 다툴 때와는 달리 말투도, 표정도 완벽하게 메이드 같았다.', cg: null },
      { speaker: 'minji', text: '오, 좀 하는데? 집에서 맨날 시중만 받던 애가.', expression: 'smile', stage: ['minji', 'emily'], voice: 'ep6/민지/민지21' },
      { speaker: 'emily', text: '지금 집중하고 있으니, 조용히 하렴.', voice: 'ep6/에밀리/에밀리9' },
      { text: '에밀리는 다시 나를 바라보더니 살짝 몸을 숙였다.', stage: ['emily'] },
      { speaker: 'emily', text: '박하, 아니… 주인님. 제 시중은 마음에 드시나요?', voice: 'ep6/에밀리/에밀리12' },
      { text: '얼굴이 가까워지자 찻잔을 들려던 손이 멈췄다.' },
      // 위험 상황 ② 에밀리의 얼굴이 가까워짐
      { speaker: 'player', text: '(너무 가까운데… 진정하자. 피 냄새가 짙어지기라도 하면 큰일이다.)', risk: { amount: 10, kind: 'excite' } },
      { speaker: 'player', text: '으, 응. 잘하는 것 같아.' },
      { speaker: 'emily', text: '그것…뿐인가요?', voice: 'ep6/에밀리/에밀리13' },
      { speaker: 'player', text: '잘 어울리고… 예뻐.' },
      { speaker: 'emily', text: '뭐…?', voice: 'ep6/에밀리/에밀리14' },
      { text: '에밀리는 대답하지 않고 몸을 일으켰다. 귀가 살짝 빨개진 것 같았지만 모르는 척했다.' },
      { speaker: 'emily', text: '흥. 보는 눈은 있어가지고.', voice: 'ep6/에밀리/에밀리15' },

      // 시영의 시중
      { text: '마지막으로 시영이가 내 앞에 섰다. 두 손을 앞에 모으고 한참을 망설이더니 조심스럽게 입을 열었다.', stage: ['siyeong'] },
      { speaker: 'siyeong', text: '어서 오세요… 주인님.', voice: 'ep6/시영/시영10' },
      { speaker: 'minji', text: '목소리가 너무 작아. 손님이 못 듣겠다.', stage: ['minji', 'siyeong'], voice: 'ep6/민지/민지22' },
      { speaker: 'siyeong', text: '아… 죄송해요. 다시…', voice: 'ep6/시영/시영11' },
      { speaker: 'player', text: '나는 잘 들었어. 천천히 해도 돼.' },
      { text: '내 말에 시영이는 작게 고개를 끄덕였다. 그리고 내 앞에 놓인 찻잔을 보고는 냅킨을 가져와 옆에 놓았다.', stage: ['siyeong'] },
      { speaker: 'siyeong', text: '저… 혹시 뜨거우시면 이 냅킨 쓰세요. 아까 손을 급하게 떼시는 걸 봐서…', voice: 'ep6/시영/시영12' },
      { speaker: 'player', text: '그거 봤어?' },
      { speaker: 'siyeong', text: '네. 계속 보고 있었어요…', voice: 'ep6/시영/시영13' },
      { text: '시영이는 수줍게 웃더니 내 손 가까이에 자기 손을 살짝 올렸다.' },
      // 위험 상황 ③ 시영의 손이 가까이 다가옴
      { text: '차가운 손이 가까이 오자 조금 진정됐던 심장이 다시 빨라졌다. 나는 시선을 찻잔으로 옮기고 천천히 숨을 내쉬었다.', risk: { amount: 10, kind: 'excite' } },
      { speaker: 'siyeong', text: '주인님…제가 옆에 앉아도 되…될까요…?', voice: 'ep6/시영/시영14' },
      { speaker: 'player', text: '어…어 앉아도 되지…?' },
      { speaker: 'siyeong', text: '하영…아… 아니… 주인님… 제…제가 음식 먹여드려도 되…될까요…?', voice: 'ep6/시영/시영15', cg: cg('06_69') },
      { text: '옆에서 듣고 있던 에밀리가 한숨을 쉬었다.', stage: ['siyeong', 'emily'], cg: null },
      { speaker: 'emily', text: '듣고 있는 내가 다 답답하네. 손님이 기다리다 지쳐서 돌아가겠어.', voice: 'ep6/에밀리/에밀리16' },
      { speaker: 'siyeong', text: '…왜… 그러세요…ㅠㅠ', voice: 'ep6/시영/시영16' },
      { speaker: 'emily', text: '아… 그렇게까지 상처받을 일인가? ……미안하다. 말이 좀 심했어.', voice: 'ep6/에밀리/에밀리17' },
      { speaker: 'minji', text: '캬~ 역시 귀족님. 인성부터 남다르시네?', expression: 'less', stage: ['minji', 'siyeong', 'emily'], voice: 'ep6/민지/민지23' },

      // 누구의 시중을 받고 싶은가? (선택지 1. 고른 히로인에게만 호감도)
      {
        text: '세 사람의 시선이 동시에 나를 향했다. 다들 정말 내가 누구를 고를지 기다리고 있었다.',
        choices: [
          {
            text: '나는 민지의 시중이 제일 좋았어.',
            affection: { minji: 10 },
            reply: [
              { speaker: 'minji', text: '역시! 하영이는 나 고를 줄 알았다니까.', expression: 'bigsmile', voice: 'ep6/민지/민지24' },
              { speaker: 'emily', text: '방금 손님 옆에 멋대로 앉았는데도?', voice: 'ep6/에밀리/에밀리18' },
              { speaker: 'minji', text: '손님이 좋다잖아. 그렇지, 주인님?', expression: 'shy_smile', voice: 'ep6/민지/민지25' },
              { text: '민지가 내 어깨에 팔을 살짝 걸쳤다. 기분 좋게 웃는 모습을 보니 나도 괜히 얼굴이 뜨거워졌다.' },
              { speaker: 'siyeong', text: '…제가… 더 분발할게요…', voice: 'ep6/시영/시영17' },
            ],
          },
          {
            text: '나는 에밀리의 시중을 받고 싶어.',
            affection: { emily: 10 },
            reply: [
              { speaker: 'emily', text: '흠. 당연한 결과로군.', voice: 'ep6/에밀리/에밀리19' },
              { speaker: 'minji', text: '풉, 당연한 결과래. 아까 하영이한테 얼굴 들이밀던 건 누구였더라?', expression: 'less', voice: 'ep6/민지/민지26' },
              { speaker: 'emily', text: '손님과 눈을 맞춘 것뿐이야.', voice: 'ep6/에밀리/에밀리20' },
              { speaker: 'player', text: '그래도 진짜 잘 어울렸어.' },
              { speaker: 'emily', text: '…너는 참 사람을 부끄럽게 만드는 재주가 있군.', voice: 'ep6/에밀리/에밀리21' },
              { text: '에밀리는 고개를 돌렸지만, 입가에 미소가 살짝 걸려 있었다.' },
            ],
          },
          {
            text: '나는 시영이의 시중을 받고 싶어.',
            affection: { siyeong: 10 },
            reply: [
              { speaker: 'siyeong', text: '저, 정말? 나 골라 준 거야?', voice: 'ep6/시영/시영18' },
              { speaker: 'player', text: '응. 내가 필요한 것도 먼저 챙겨 줬잖아.' },
              { speaker: 'siyeong', text: '그럼… 오늘은 내가 계속 챙겨도 돼?', voice: 'ep6/시영/시영19' },
              { speaker: 'minji', text: '야, 이제 연습 끝났어. 진짜 손님 챙겨야지. 일 안 할거야?', expression: 'less', voice: 'ep6/민지/민지27' },
              { speaker: 'siyeong', text: '알아요. 그래도 하영이는 제가 챙길 거예요.', voice: 'ep6/시영/시영20' },
              { text: '시영이는 내 옆에 서서 내 소매를 살짝 붙잡았다.' },
            ],
          },
          {
            text: '셋 다 별로야. 다들 그만 좀 해.',
            affection: { minji: -15, emily: -15, siyeong: -15 },
            stats: { charm: -5 },
            reply: [
              { speaker: 'minji', text: '야, 고르라고 했지. 무시하라고 했어?', expression: 'less', voice: 'ep6/민지/민지28', risk: { amount: 60, kind: 'excite' } },
              { speaker: 'emily', text: '지금 그게 무슨 무례한 태도지?', voice: 'ep6/에밀리/에밀리22' },
              { speaker: 'siyeong', text: '…열심히 했는데.', voice: 'ep6/시영/시영21' },
              { speaker: 'player', text: '미안해. 내가 괜히 심하게 말했어.' },
            ],
          },
        ],
      },
      { text: '주방에서 나온 점장이 우리 쪽을 바라봤다.' },
      { name: '점장', text: '연습은 다 했어요? 이제 곧 문 열게요.' },
      { speaker: 'minji', text: '네! 저희 준비됐어요!', expression: 'bigsmile', voice: 'ep6/민지/민지29' },

      // 첫 손님과 피 냄새
      { text: '처음에는 생각보다 일이 잘 풀렸다.', hidePortrait: true },
      { text: '민지는 밝게 손님을 맞이했고, 에밀리는 차분하게 주문을 받았다. 시영이는 내 옆에서 주문서를 정리하며 빠진 것이 없는지 확인했다.' },
      { speaker: 'player', text: '(이 정도면 오늘 무사히 끝낼 수 있겠는데?)' },
      { text: '그때 민지가 차를 가져다준 테이블에서 작은 소리가 났다.' },
      { name: '손님', text: '아…' },
      { text: '손님이 찻잔을 들다가 금이 가 있던 손잡이가 부러진 것이다. 깨진 부분에 손가락이 긁혔는지, 손끝에 붉은 피가 맺혔다.' },
      { speaker: 'minji', text: '손님, 괜찮으세…', expression: 'surprised_soft', stage: ['minji'], voice: 'ep6/민지/민지30' },
      { text: '말을 하던 민지가 그대로 얼어붙었다. 손님의 손끝에서 뿜어져 나온 따뜻한 피 냄새가 코끝을 찔렀다.' },
      { text: '민지의 동공이 미세하게 흔들리더니, 순식간에 초점이 흐려졌다. 식도를 타고 뜨거운 갈증이 치밀어 오르는 듯, 민지가 거친 숨을 들이켰다.' },
      { speaker: 'minji', text: '…피?', voice: 'ep6/민지/민지31' },
      { name: '손님', text: '네? 저기, 직원분…?' },
      { text: '민지가 테이블을 짚으며 몸을 확 기울였다. 이성을 잃은 짐승처럼, 피가 맺힌 손님의 손가락을 향해 맹렬히 달려든 것이다.' },
      { text: '나는 반사적으로 몸을 날려 두 사람 사이로 끼어들었다.' },
      { speaker: 'player', text: '민지야, 안 돼!!' },
      { speaker: 'minji', text: '비켜…! 저거, 저거 내 거야…!', expression: 'less', voice: 'ep6/민지/민지32' },
      { text: '민지의 눈빛이 완전히 돌아 있었다. 평소처럼 장난기 어린 표정은 온데간데없고, 오직 먹잇감을 노리는 포식자의 얼굴이었다.' },
      { text: '나는 필사적으로 민지의 허리와 팔을 끌어안고 뒤로 잡아당겼다. 하지만 뱀파이어의 완력은 인간인 내가 감당하기엔 너무 셌다. 민지가 나를 매단 채로 한 걸음씩 손님에게 다가갔다.' },
      { name: '손님', text: '으악! 뭐, 뭐야! 이 사람 왜 이래요?!' },
      { text: '겁에 질린 손님이 의자째 뒤로 나자빠졌다. 그 사이 카운터에서 뛰쳐나온 점장이 손님을 감싸 안으며 뒤로 물러섰다.' },
      { text: '하지만 민지는 멈추지 않았다. 나를 뿌리치려 팔을 휘두르며 기어코 손님 쪽으로 다시 달려들려 했다.' },
      { speaker: 'minji', text: '이거 놔! 저거 내꺼라니깐?', expression: 'less', voice: 'ep6/민지/민지33' },
      { speaker: 'player', text: '에밀리! 시영아! 빨리 좀 도와줘!!' },
      { text: '사태의 심각성을 깨달은 에밀리가 비명을 지르듯 소리치며 달려와 민지의 반대쪽 팔과 어깨를 온몸으로 짓눌렀다.', stage: ['minji', 'emily'], cg: cg('06_70') },
      { speaker: 'emily', text: '야, 송민지! 정신 안 차려?! 여기서 물면 다 끝장이야!', voice: 'ep6/에밀리/에밀리23' },
      { speaker: 'minji', text: '아, 시끄러워! 저리 꺼져!', expression: 'less', voice: 'ep6/민지/민지34' },
      { speaker: 'emily', text: '이성을 완전히 잃었네…! 시영아, 다리 잡아!', voice: 'ep6/에밀리/에밀리24' },
      { text: '시영이까지 달려들어 민지의 다리와 허리를 껴안았다. 네 사람이 한 덩어리가 되어 바닥을 뒹굴듯 몸싸움을 벌였다. 민지가 발버둥 칠 때마다 주변 테이블과 의자가 요란한 소리를 내며 쓰러졌다.', stage: ['minji', 'siyeong', 'emily'], cg: null },
      { speaker: 'siyeong', text: '민지야, 진정해! 나 따라서 심호흡해!', voice: 'ep6/시영/시영22' },
      { speaker: 'minji', text: '놔, 놓으라고……!', expression: 'less', voice: 'ep6/민지/민지35' },
      { text: '한참을 씩씩거리며 몸부림치던 민지는, 세 사람이 온몸으로 찍어 누른 채 숨을 막고 나서야 겨우 거친 숨을 몰아쉬며 힘을 풀었다.' },
      { name: '점장', text: '……지금 뭐 하는 겁니까?!' },
      { text: '싸늘하게 가라앉은 목소리에 고개를 들자, 사색이 된 점장이 우리를 내려다보고 있었다. 주변 손님들은 이미 구석으로 피신해 경악한 표정으로 스마트폰을 쥐고 있었다.' },
      { speaker: 'player', text: '저, 점장님, 그게…' },
      { speaker: 'minji', text: '저…정말 죄송합니다…', expression: 'less', voice: 'ep6/민지/민지36' },
      { name: '점장', text: '손님이 다쳤는데 직원이 손님한테 달려들면 어떡해요! 사람 물기라도 할 기세였잖아요!' },
      { text: '점장은 바닥에 나뒹구는 깨진 찻잔과 엉망이 된 홀, 그리고 바닥에 엉켜 있는 우리 네 사람을 번갈아 봤다.' },
      { name: '점장', text: '당장 옷 갈아입고 나가세요. 오늘 근무비는 드릴 테니, 내일부터는 절대 나오지 마세요!' },
      { speaker: 'player', text: '네? 점장님, 잠깐만요…', stage: [] },
      { name: '점장', text: '한 번만 더 소란 피우면 경찰 부릅니다!' },
      { text: '그렇게 우리의 메이드카페 아르바이트는 첫날, 그것도 오픈 한 시간 만에 최악의 형태로 끝이 났다.', hidePortrait: true },
    ],
  },
  // EP 7. 기숙사의 밤 (호감도 80 이상인 히로인과 데이트)
  11: {
    id: 'month-11',
    title: '기숙사의 밤',
    icon: '🌙',
    outfit: '07',
    background: dormRoomBg,
    lines: [
      // 공통 스토리
      { text: '어느덧 11월이 되었다. 기숙사 창문을 열자 차가운 바람이 들어왔다.' },
      { text: '인간 세상에서 돌아온 지도 시간이 꽤 지났다. 그날 메이드카페에서 손님이 다치고, 피 냄새에 이끌린 민지를 겨우 말렸던 일이 아직도 생생하다.' },
      { text: '나는 휴대폰을 켰다. 인간 세상에서 찍었던 거리 사진 한 장이 남아 있었다. 환하게 켜진 가게들과 늦은 시간까지 걷고 있는 사람들.' },
      { text: '그곳에 있을 때는 당연했던 풍경인데, 지금 보니 괜히 오래 바라보게 된다.' },
      { speaker: 'player', text: '……돌아가고 싶다.' },
      { text: '말하고 나서야 내 목소리가 생각보다 컸다는 걸 알았다. 나는 급히 방문 쪽을 바라봤다.' },
      { text: '다행히 복도는 조용했다. 나는 휴대폰을 내려놓고 창문을 닫았다.' },
      // 공통 선택지. 먼저 연락할 사람 (④를 고르면 초대·데이트 없이 11월 종료)
      {
        text: '창문을 닫고 나니 오늘은 먼저 누군가에게 연락하고 싶어졌다. 나는 휴대폰을 다시 들었다.',
        choices: [
          {
            text: '민지에게 “저번 일 이후로 괜찮았어? 계속 신경 쓰였어.” 하고 연락한다.',
            affection: { minji: 10 },
            reply: [{ speaker: 'minji', text: '「뭐야, 나 걱정했어? 나도 너한테 할 말 있었는데.」', expression: 'smile', voice: 'ep7/민지/민지1' }],
          },
          {
            text: '에밀리에게 “그때 네가 함께 막아 줘서 고마웠어.” 하고 연락한다.',
            affection: { emily: 10 },
            reply: [{ speaker: 'emily', text: '「마침 나도 너에게 할 이야기가 있어.」', voice: 'ep7/에밀리/에밀리1' }],
          },
          {
            text: '시영에게 “지난번에 네가 옆에 있어서 안심됐어. 오늘은 괜찮아?” 하고 연락한다.',
            affection: { siyeong: 10 },
            reply: [{ speaker: 'siyeong', text: '「고마워…… 조금 있다가 만나서 얘기해도 될까?」', voice: 'ep7/시영/시영1' }],
          },
          {
            text: '세 사람에게 “너희 같은 뱀파이어는 전부 괴물이야. 다시 연락하지 마.”라고 보낸다.',
            affection: { minji: -15, emily: -15, siyeong: -15 },
            stats: { mental: -5 },
            ends: true,
            reply: [
              { speaker: 'minji', text: '「뭐? 너 진짜 우리를 그렇게 생각하고 있었어?」', expression: 'less', voice: 'ep7/민지/민지2' },
              { speaker: 'emily', text: '「그동안 내가 너를 잘못 봤던 모양이군.」', voice: 'ep7/에밀리/에밀리2' },
              { speaker: 'siyeong', text: '「……알겠어. 더는 찾아가지 않을게.」', voice: 'ep7/시영/시영2' },
              { text: '그날 세 사람은 더 이상 연락하지 않았다. 나는 내 말이 담긴 화면을 바라보다가 휴대폰을 껐다.', hidePortrait: true },
              { name: 'END', text: '스스로 끊은 연락' },
            ],
          },
        ],
      },

      // 민지의 방문 (민지 호감도 80 이상)
      ...onlyIf(canDate('minji'), [
        { text: '똑똑똑!', hidePortrait: true },
        { speaker: 'minji', text: '{name}! 너 안에 있지? 문 열어 봐.', expression: 'bigsmile', voice: 'ep7/민지/민지3' },
        { text: '문을 열자 민지가 주위를 한 번 살피더니 내 방 안으로 고개를 들이밀었다.', cg: cg('07_71') },
        { speaker: 'player', text: '왜? 무슨 일 있어?' },
        { speaker: 'minji', text: '쉿. 목소리 좀 낮춰 봐.', voice: 'ep7/민지/민지4' },
        { text: '민지는 복도에 아무도 없는 걸 확인하고 내 쪽으로 바짝 다가왔다.', cg: null },
        { speaker: 'minji', text: '우리 저번에 인간 세상 갔을 때 재밌는 게 너무 많더라고~~ 경치도 좋고 맛있는 것도 많고~', expression: 'bigsmile', voice: 'ep7/민지/민지5' },
        { speaker: 'player', text: '그랬지. 근데 갑자기 그 얘기는 왜?' },
        { speaker: 'minji', text: '나랑 몰래 나가자. 내가 비밀 통로를 알아냈어.', expression: 'shy_smile', voice: 'ep7/민지/민지6' },
        { speaker: 'player', text: '뭐? 몰래?' },
        { speaker: 'minji', text: '응. 다른 애들 말고 단둘이.', voice: 'ep7/민지/민지7' },
        { speaker: 'minji', text: '왜, 싫어……?', expression: 'less', voice: 'ep7/민지/민지8' },
        { speaker: 'player', text: '(인간 세상에 다시 갈 수 있다고? 반갑기도 했지만 민지와 단둘이라니 걱정부터 앞섰다.)' },
        { speaker: 'minji', text: '나 너 기다릴 거야. 알겠지?', expression: 'smile', voice: 'ep7/민지/민지9' },
        { text: '민지는 내 대답을 재촉하듯 바라보다가 복도 쪽으로 걸어갔다.' },
      ]),

      // 에밀리의 초대 (에밀리 호감도 80 이상)
      ...onlyIf(canDate('emily'), [
        { text: '휴대폰이 짧게 울렸다. 에밀리에게서 온 문자였다.', hidePortrait: true },
        { speaker: 'emily', text: '「오늘 밤 학교 뒤 정원으로 올 수 있니? …긴히 할 이야기가 있는데……」', voice: 'ep7/에밀리/에밀리3' },
        { text: '곧이어 문자가 하나 더 왔다.' },
        { speaker: 'emily', text: '「다른 아이들에게는 말하지 말고. 너와 단둘이 이야기하고 싶으니까.」', voice: 'ep7/에밀리/에밀리4' },
        { speaker: 'player', text: '(정원에서 단둘이? 에밀리가 무슨 일로 나를 부른 걸까.)' },
        { speaker: 'player', text: '(저번 인간 세상 실습에서 내 모습을 보고 뭔가 눈치챈 걸까. 설마 내가 인간이라는 걸…….)' },
      ]),

      // 울면서 찾아온 시영 (시영 호감도 80 이상)
      ...onlyIf(canDate('siyeong'), [
        { text: '잠시 뒤 방문을 두드리는 소리가 났다. 작고 조심스러운 소리였다.', hidePortrait: true },
        { text: '문을 열자 시영이가 서 있었다. 내 얼굴을 보자마자 시영이는 고개를 숙였다.', stage: ['siyeong'], cg: cg('07_78') },
        { speaker: 'player', text: '시영아? 무슨 일이야?' },
        { speaker: 'siyeong', text: '하영아…… 나, 어떡하지.', voice: 'ep7/시영/시영3' },
        { text: '시영이의 목소리가 떨렸다. 자세히 보니 눈가가 빨갰다.' },
        { speaker: 'player', text: '시영아, 천천히 말해 봐.' },
        { speaker: 'siyeong', text: '학교에 와서 내가 키우던 고양이…… 전에 얘기했었지.', voice: 'ep7/시영/시영4', cg: null },
        { speaker: 'siyeong', text: '어제 그 애가 죽었어… 나때문이야…', voice: 'ep7/시영/시영5' },
        { text: '시영이는 말을 마치자마자 눈물을 흘렸다. 나는 무슨 말을 해야 할지 몰라 잠시 서 있었다.' },
        { speaker: 'player', text: '…그랬구나. 시영아, 나 여기 있어.' },
        { speaker: 'siyeong', text: '방에 혼자 있으니까 자꾸 생각나서… 혼자 있고 싶지 않아…', voice: 'ep7/시영/시영6' },
        { text: '시영이는 눈물을 훔치고 내 소매를 꼭 붙잡았다.' },
        { speaker: 'siyeong', text: '나랑 잠깐 나갈래? 너랑 둘이 있고 싶어.', voice: 'ep7/시영/시영7' },
        { speaker: 'player', text: '응. 우선 내가 네 곁에 있어 줄게.' },
        { text: '나는 시영이를 복도의 의자에 앉히고 잠시 이야기를 들어 주었다.', background: dormHallBg, stage: ['siyeong'] },
      ]),

      // 데이트 상대 선택 (세 히로인 모두 보이고, 호감도 80 이상인 히로인만 고를 수 있음)
      {
        text: '오늘 밤은 누구와 함께할까?',
        hidePortrait: true,
        choices: [
          { text: '민지와 함께 몰래 인간 세상으로 간다.', affection: {}, enabledWhen: canDate('minji'), lockedText: DATE_LOCKED, reply: MINJI_ROUTE },
          { text: '에밀리가 부른 학교 뒤 정원으로 간다.', affection: {}, enabledWhen: canDate('emily'), lockedText: DATE_LOCKED, reply: EMILY_ROUTE },
          { text: '시영이와 함께 나가 이야기를 듣는다.', affection: {}, enabledWhen: canDate('siyeong'), lockedText: DATE_LOCKED, reply: SIYEONG_ROUTE },
          // 아무도 고를 수 없을 때만 나옴 (세 히로인 모두 호감도 80 미만)
          {
            text: '오늘 밤은 혼자 보낸다.',
            affection: {},
            when: noDate,
            reply: [
              { text: '나는 다시 휴대폰에 켜 둔 인간 세상의 사진을 바라봤다. 누군가에게 속마음을 털어놓고 싶었지만, 아직은 누구도 믿을 만큼 가까워지지 못한 것 같다.', hidePortrait: true },
              { speaker: 'player', text: '조금만 더 버티자…….' },
              { text: '나는 휴대폰을 끄고 침대에 누웠다. 창문 밖에는 차가운 밤이 이어지고 있었다.' },
            ],
          },
        ],
      },
    ],
  },
  // EP 8. 12월 엔딩 (11월에 함께한 히로인의 루트로 이어지고, 루트마다 위험도는 0부터)
  12: {
    id: 'month-12',
    title: '두 세계 사이에서',
    icon: '❄️',
    outfit: '08',
    background: dormRoomBg,
    lines: [
      ...onlyIf(partnerIs('minji'), MINJI_ROUTE_12),
      ...onlyIf(partnerIs('emily'), EMILY_ROUTE_12),
      ...onlyIf(partnerIs('siyeong'), SIYEONG_ROUTE_12),
      ...onlyIf(partnerIs('none'), ALONE_ROUTE_12),
    ],
  },
};

const DEFAULT_EPISODE: Episode = {
  id: 'month-default',
  title: '한 달을 돌아보며',
  icon: '📅',
  lines: [
    { text: '어느새 한 달이 지나갔다. 강의가 끝나자 시영이 머뭇거리며 다가온다.' },
    {
      speaker: 'siyeong',
      text: '저, 저기…! 하영 씨, 이번 달은… 어떠셨어요?',
      choices: [
        {
          text: '정신없었지만 조금 성장한 것 같아.',
          affection: { siyeong: 10 },
          reply: [{ speaker: 'siyeong', text: '그쵸…! 저 다 봤어요. 하영 씨 요즘 진짜 열심히 하는 거.' }],
        },
        {
          text: '음… 그냥 그랬지, 뭐.',
          affection: { siyeong: 0 },
          reply: [{ speaker: 'siyeong', text: '그, 그렇구나… 다음 달엔 제가 좀 더 재밌게 해드릴 수 있으면 좋겠어요.' }],
        },
        {
          text: '시영이랑 자주 봐서 좋았어.',
          affection: { siyeong: 15 },
          reply: [{ speaker: 'siyeong', text: '헤헤… 저, 저도요. 사실 제일 기다린 게 그 시간이었어요.' }],
        },
      ],
    },
    { speaker: 'siyeong', text: '다음 달에도… 오늘처럼 같이 있어도 되죠?' },
  ],
};

export function getEpisode(month: number) {
  return EPISODES[month] ?? DEFAULT_EPISODE;
}

// 메인 에피소드가 없는 달 (말일 에피소드 없이 바로 다음 달로)
const NO_EPISODE_MONTHS = new Set([8]);

export function hasMainEpisode(month: number) {
  return !NO_EPISODE_MONTHS.has(month);
}

// 메인 에피소드가 나오는 달 (4~12월 중 에피소드 없는 달 빼고)
export const MAIN_EPISODE_MONTHS = Array.from({ length: 9 }, (_, i) => i + 4).filter(hasMainEpisode);

// 대본이 들어간 메인 에피소드 (아직 없으면 undefined)
export function getMainEpisode(month: number): Episode | undefined {
  return EPISODES[month];
}

// 데이트 에피소드 (히로인별 순서대로)
export const DATE_EPISODES: Record<Heroine, Episode[]> = {
  // 첫 만남(4월) → 9~11월 히로인 선택 데이트: 기획 고민 → 축제의 질투 → 모교 타임캡슐
  minji: [
    {
      id: 'date-minji-1',
      title: '대학 와서도 너냐?',
      illust: minji1Img,
      background: studyroomImg,
      lines: [
        // SCENE 1. 익숙한 얼굴 — 캠퍼스
        { text: '개강총회 다음 날. {name}은 강의실을 찾기 위해 캠퍼스를 걷고 있다.' },
        { text: '그때 뒤에서 누군가 {name}의 어깨를 툭 친다.' },
        { speaker: 'minji', text: '야! 하영아!', expression: 'bigsmile' },
        { speaker: 'player', text: '어, 송민지.' },
        { speaker: 'minji', text: '뭐야, 반응 왜 이렇게 심심해?', expression: 'less' },
        { speaker: 'player', text: '어제도 봤잖아.' },
        { speaker: 'minji', text: '아니, 대학에서 고등학교 친구 만나면 좀 반가워해야 하는 거 아니냐?', expression: 'less' },
        { speaker: 'player', text: '어제 개총에서도 계속 붙어 있었는데?' },
        { speaker: 'minji', text: '아, 그랬나..?', expression: 'shy_smile' },
        { text: '민지는 자연스럽게 {name}의 옆에 선다.' },
        { speaker: 'minji', text: '근데 너 강의실 어디야?' },
        { speaker: 'player', text: '공학관 302호.' },
        { speaker: 'minji', text: '어? 나도 거긴데?', expression: 'surprised_soft' },
        { speaker: 'player', text: '같은 수업인가 보네.' },
        {
          speaker: 'minji',
          text: '와, 대학교까지… 참 질긴 인연이다',
          expression: 'smile',
          choices: [
            {
              text: '왜? 난 너랑 같은 수업이라 좋은데.',
              affection: { minji: 2 },
              reply: [
                { speaker: 'minji', text: '…어?', expression: 'surprised_soft' },
                { speaker: 'player', text: '아는 사람 있으면 편하잖아.' },
                { speaker: 'minji', text: '아, 뭐야! 난 또 무슨 말이라고. ㅋㅋㅋ', expression: 'shy_smile' },
              ],
            },
            {
              text: '잘됐네. 같이 가자.',
              affection: { minji: 1 },
              reply: [
                { speaker: 'minji', text: '오케이! 길은 알지?', expression: 'smile' },
                { speaker: 'player', text: '응. 이쪽이야.' },
                { speaker: 'minji', text: '역시 너 따라오길 잘했다.', expression: 'bigsmile' },
              ],
            },
            {
              text: '그러게. 대학 와서도 못 벗어나네.',
              affection: { minji: 0 },
              reply: [
                { speaker: 'minji', text: '야! 그건 내가 할 말이거든?', expression: 'less' },
                { speaker: 'player', text: '먼저 아는 척한 건 너잖아.' },
                { speaker: 'minji', text: '아오, 진짜 얄미워!', expression: 'less' },
              ],
            },
          ],
        },
        { speaker: 'minji', text: '(대학 와서도 얘랑 같이 다니게 될 줄이야. 뭐… 나쁘진 않네.)', expression: 'smile' },
      ],
    },
  ],
  // 첫 만남(5월) → 9~11월 히로인 선택 데이트: 괴담 취향 → 축제 귀신의 집 → 괴담 전시회 초대
  siyeong: [
    {
      id: 'date-siyeong-1',
      title: '어색한 두 사람',
      illust: siyeong1Img,
      background: studyroomImg,
      lines: [
        // SCENE 1. 두 번째 만남 — 도서관
        { text: '과제를 하기 위해 도서관을 찾은 {name}. 빈자리를 찾던 중 혼자 노트북을 보고 있는 시영을 발견한다.' },
        { speaker: 'player', text: '어, 서시영?' },
        { speaker: 'siyeong', text: '…아, 하영님. 안녕하세요.' },
        { speaker: 'player', text: '여기 앉아도 돼?' },
        { speaker: 'siyeong', text: '…네. 아무도 없어요.' },
        { text: '{name}이 자리에 앉자 두 사람 사이에 어색한 침묵이 흐른다.' },
        { speaker: 'player', text: '과제 중이야?' },
        { speaker: 'siyeong', text: '네… 프로그래밍 과제요.' },
        { speaker: 'player', text: '어려워?' },
        { speaker: 'siyeong', text: '…아니요. 거의 다 끝났어요.' },
        { speaker: 'player', text: '벌써? 난 아직 시작도 못 했는데.' },
        {
          text: '시영은 무슨 말을 해야 할지 몰라 노트북 화면만 바라본다.',
          choices: [
            {
              text: '혹시 나중에 모르는 거 있으면 물어봐도 돼?',
              affection: { siyeong: 2 },
              reply: [
                { speaker: 'siyeong', text: '…저한테요?' },
                { speaker: 'player', text: '응. 잘하는 것 같아서.' },
                { speaker: 'siyeong', text: '…네. 제가 아는 거라면 도와드릴게요.' },
              ],
            },
            {
              text: '과제 빨리 끝냈네. 대단하다.',
              affection: { siyeong: 1 },
              reply: [
                { speaker: 'siyeong', text: '…아, 감사합니다.' },
                { speaker: 'player', text: '나도 얼른 해야겠다.' },
                { speaker: 'siyeong', text: '…네. 힘내세요.' },
              ],
            },
            {
              text: '그럼 난 과제 좀 할게.',
              affection: { siyeong: 0 },
              reply: [
                { speaker: 'siyeong', text: '…네.' },
                { speaker: 'player', text: '그럴 일은 없겠지만 필요하면 불러.' },
                { speaker: 'siyeong', text: '…아, 알겠습니다.' },
              ],
            },
          ],
        },

        // SCENE 2. 작은 실수
        { text: '잠시 후, {name}이 노트북으로 과제를 하던 중 화면을 보며 한숨을 쉰다.' },
        { speaker: 'player', text: '아… 왜 안 되지?' },
        { text: '시영은 옆에서 조심스럽게 화면을 바라본다.' },
        { speaker: 'siyeong', text: '…저기.' },
        { speaker: 'player', text: '응?' },
        { speaker: 'siyeong', text: '…괄호가 하나 빠진 것 같아요.' },
        { speaker: 'player', text: '어? 진짜네.' },
        { text: '{name}이 코드를 수정하자 프로그램이 정상적으로 실행된다.' },
        { speaker: 'player', text: '와, 고마워. 덕분에 살았다.' },
        { speaker: 'siyeong', text: '…아니에요.' },
        { speaker: 'player', text: '너 진짜 잘한다.' },
        { speaker: 'siyeong', text: '…그냥 자주 해봐서요.' },
        {
          text: '시영은 다시 자신의 노트북을 바라보지만 입가에 작은 미소가 떠오른다.',
          choices: [
            {
              text: '다음에도 같이 과제할래? 너랑 하니까 든든한데.',
              affection: { siyeong: 2 },
              reply: [
                { speaker: 'siyeong', text: '…저, 저랑요?' },
                { speaker: 'player', text: '응. 혼자 하는 것보다 좋을 것 같아서.' },
                { speaker: 'siyeong', text: '…네. 저도 좋아요.' },
              ],
            },
            {
              text: '고마워. 다음에 음료수라도 사줄게.',
              affection: { siyeong: 1 },
              reply: [
                { speaker: 'siyeong', text: '…그렇게까지 안 하셔도 되는데.' },
                { speaker: 'player', text: '도움받았으니까.' },
                { speaker: 'siyeong', text: '…그럼 감사히 받을게요.' },
              ],
            },
            {
              text: '이제 되네. 나머지는 혼자 할 수 있겠다.',
              affection: { siyeong: 0 },
              reply: [
                { speaker: 'siyeong', text: '…아, 네.' },
                { speaker: 'player', text: '고마워.' },
                { speaker: 'siyeong', text: '…도움이 됐다니 다행이에요.' },
              ],
            },
          ],
        },

        // SCENE 3. 이벤트 마무리
        { text: '과제를 마친 {name}이 짐을 정리한다.' },
        { speaker: 'player', text: '나 먼저 갈게. 다음에 봐.' },
        { speaker: 'siyeong', text: '…네. 조심히 가세요.' },
        { text: '{name}이 도서관을 나가려는 순간, 시영이 작은 목소리로 부른다.' },
        { speaker: 'siyeong', text: '…하영님.' },
        { speaker: 'player', text: '응?' },
        { speaker: 'siyeong', text: '…다음에 과제하다 막히시면 말씀해 주세요.' },
        { speaker: 'player', text: '응. 고마워, 시영아.' },
        { text: '{name}이 떠난 뒤 시영은 다시 노트북을 바라본다.' },
        { speaker: 'siyeong', text: '(…생각보다 이야기하기 편한 분이네요.)' },
      ],
    },
  ],
  // 첫 만남(6월) → 9~11월 히로인 선택 데이트: 우산 → 축제 사격 내기 → 발레 공연 초대
  emily: [
    {
      id: 'date-emily-1',
      title: '마음에 안 드는 스케치',
      illust: emily1Img,
      background: studyroomImg,
      lines: [
        // SCENE 1. 마음에 안 드는 그림 — 실습실
        { text: '수업이 끝난 실습실. 대부분의 학생이 돌아간 가운데 에밀리는 태블릿 앞에 앉아 그림을 수정하고 있다.' },
        { text: '{name}은 두고 온 충전기를 찾으러 실습실에 들어온다.' },
        { speaker: 'player', text: '아직 안 갔어?' },
        { speaker: 'emily', text: '보면 몰라? 과제 중이잖아.' },
        { speaker: 'player', text: '캐릭터 디자인?' },
        { speaker: 'emily', text: '응. 근데 영 마음에 안 들어.' },
        { text: '에밀리는 스타일러스로 캐릭터의 얼굴을 몇 번 수정하더니 한숨을 쉰다.' },
        { speaker: 'emily', text: '아, 진짜 왜 이렇게 어색하지?' },
        { speaker: 'player', text: '표정이?' },
        { speaker: 'emily', text: '뭐?' },
        { speaker: 'player', text: '눈은 웃고 있는데 입은 화난 것 같아서.' },
        { text: '에밀리는 화면을 다시 살펴본다.' },
        { speaker: 'emily', text: '…….' },
        { speaker: 'emily', text: '그러네?' },
        { text: '에밀리는 입꼬리 부분을 수정한다.' },
        { speaker: 'emily', text: '하. 몇 시간째 보고 있었는데 그걸 못 봤네.' },
        { speaker: 'player', text: '오래 보면 그럴 수 있지.' },
        { speaker: 'emily', text: '너 그림 볼 줄 알아?' },
        { speaker: 'player', text: '잘은 몰라. 그냥 어색해 보여서.' },
        { speaker: 'emily', text: '흥. 그래도 보는 눈은 있네.' },
        { text: '에밀리는 수정한 그림을 {name} 쪽으로 돌린다.' },
        {
          speaker: 'emily',
          text: '자, 그럼 이것도 봐봐. 어느 쪽이 나아?',
          choices: [
            {
              text: '왼쪽. 표정이 캐릭터 성격이랑 더 잘 맞아.',
              affection: { emily: 2 },
              reply: [
                { speaker: 'emily', text: '오, 이유까지 말하네?' },
                { speaker: 'player', text: '네가 설명한 성격이랑 잘 어울리니까.' },
                { speaker: 'emily', text: '흥. 생각보다 보는 눈이 있네.' },
              ],
            },
            {
              text: '왼쪽이 더 괜찮은 것 같아.',
              affection: { emily: 1 },
              reply: [
                { speaker: 'emily', text: '왜?' },
                { speaker: 'player', text: '좀 더 자연스러워 보여.' },
                { speaker: 'emily', text: '나도 그렇게 생각하긴 했어.' },
              ],
            },
            {
              text: '둘 다 비슷한데? 아무거나 해.',
              affection: { emily: 0 },
              reply: [
                { speaker: 'emily', text: '뭐? 아무거나?' },
                { speaker: 'player', text: '큰 차이는 없어 보여서.' },
                { speaker: 'emily', text: '하아… 괜히 물어봤네.' },
              ],
            },
          ],
        },

        // SCENE 2. 완성된 그림
        { text: '에밀리는 수정한 그림을 저장한다.' },
        { speaker: 'emily', text: '됐어. 이 정도면 괜찮겠네.' },
        { speaker: 'player', text: '다행이네.' },
        { speaker: 'emily', text: '근데 너 아까부터 왜 안 가?' },
        { speaker: 'player', text: '충전기 찾으러 왔는데.' },
        { speaker: 'emily', text: '그럼 찾았으면 가면 되잖아.' },
        { speaker: 'player', text: '네가 계속 물어봐서.' },
        { speaker: 'emily', text: '…….' },
        { speaker: 'emily', text: '하, 그건 그렇네.' },
        { text: '에밀리는 잠시 머뭇거리다가 화면을 다시 보여준다.' },
        { speaker: 'emily', text: '마지막으로 하나만 더 물어볼게.' },
        { speaker: 'player', text: '응.' },
        {
          speaker: 'emily',
          text: '이거 지금 제출해도 괜찮을 것 같아?',
          choices: [
            {
              text: '네가 그린 그림이니까 네가 만족하는 게 중요하지.',
              affection: { emily: 2 },
              reply: [
                { speaker: 'emily', text: '내가 만족하는 게 중요하다고?' },
                { speaker: 'player', text: '응. 네 작품이잖아.' },
                { speaker: 'emily', text: '…흥. 그런 말은 좀 마음에 드네.' },
              ],
            },
            {
              text: '조금 쉬었다가 다시 보면 괜찮을 거야.',
              affection: { emily: 1 },
              reply: [
                { speaker: 'emily', text: '…그럴까?' },
                { speaker: 'player', text: '오래 봐서 더 어색하게 느껴질 수도 있어.' },
                { speaker: 'emily', text: '그래. 잠깐 쉬어야겠네.' },
              ],
            },
            {
              text: '그 정도면 됐잖아. 그냥 제출해.',
              affection: { emily: 0 },
              reply: [
                { speaker: 'emily', text: '난 아직 마음에 안 드는데?' },
                { speaker: 'player', text: '과제 기준으로는 충분해 보여서.' },
                { speaker: 'emily', text: '하아… 넌 예술가의 마음을 몰라.' },
              ],
            },
          ],
        },

        // SCENE 3. 이벤트 마무리
        { text: '에밀리는 가방을 챙기며 자리에서 일어난다.' },
        { speaker: 'emily', text: '아무튼 오늘은 도움 좀 됐어.' },
        { speaker: 'player', text: '다행이네.' },
        { speaker: 'emily', text: '다음에도 그림 봐달라고 하면 제대로 봐줘야 해.' },
        { speaker: 'player', text: '알겠어.' },
        { speaker: 'emily', text: '흥. 약속했다?' },
        { text: '에밀리는 먼저 실습실을 나선다.' },
        { speaker: 'emily', text: '(…생각보다 괜찮은 애네.)' },
      ],
    },
  ],
};

// 데이트 에피소드 이름표 (예: '에밀리 · 데이트 1'). 데이트가 아니면 undefined
export function getDateLabel(episode: Episode) {
  for (const partner of HEROINES) {
    const order = DATE_EPISODES[partner].findIndex((e) => e.id === episode.id);
    if (order !== -1) return `${SPEAKERS[partner].name} · 데이트 ${order + 1}`;
  }
}

// 3월 게임 시작 날짜 (오프닝은 영상으로 대신해서 대본 없음)
export const PROLOGUE_DATE = '2026-03-02';

// 전체 에피소드 목록 (컬렉션에 기록된 id로 에피소드를 찾을 때 씀)
export const EPISODE_CATALOG: Episode[] = [
  ...Object.values(EPISODES),
  DEFAULT_EPISODE,
  ...HEROINES.flatMap((h) => DATE_EPISODES[h]),
];

// 개발자 모드 에피소드 선택 화면에 보여줄 메인 에피소드 (달별, 기본)
export const MAIN_EPISODE_LIST: { label: string; episode: Episode }[] = [
  ...Object.entries(EPISODES).map(([month, episode]) => ({ label: `${month}월`, episode })),
  { label: '기본', episode: DEFAULT_EPISODE },
];

// 다시 보기용 대사: 고른 선택지를 주인공 대사로 바꾸고 그 답변을 바로 이어 붙임
// (선택 기록이 생기기 전에 본 에피소드는 기록이 없으므로 첫 번째 선택지로 보여줌)
export function getReplayLines(lines: EpisodeLine[], picks: number[]): EpisodeLine[] {
  let k = 0;
  // 에피소드를 끝내는 선택지를 골랐으면 그 뒤 대사는 넣지 않음
  let ended = false;
  const expand = (list: EpisodeLine[]): EpisodeLine[] => {
    const result: EpisodeLine[] = [];
    for (const line of list) {
      if (ended) break;
      if (!line.choices) {
        result.push(line);
        continue;
      }
      const choice = line.choices[picks[k++]] ?? line.choices[0];
      const { choices: _choices, ...rest } = line;
      result.push(rest, { speaker: 'player' as const, text: choice.text }, ...expand(choice.reply));
      if (choice.ends) ended = true;
    }
    return result;
  };
  return expand(lines);
}

// 에피소드에 나오는 일러스트(CG) 목록 (선택지 답변 속 CG·데이트 일러스트 포함, 나오는 순서대로, 중복 없이)
export function getEpisodeCgs(episode: Episode): string[] {
  const cgs: string[] = [];
  const collect = (lines: EpisodeLine[]) => {
    for (const l of lines) {
      if (l.cg) cgs.push(l.cg);
      l.choices?.forEach((c) => collect(c.reply));
    }
  };
  collect(episode.lines);
  if (episode.illust) cgs.push(episode.illust);
  return [...new Set(cgs)];
}

// 에피소드에서 히로인별로 오른 호감도 (고른 선택지 기준, 기록이 없으면 첫 번째 선택지. 매력 보너스는 빼고 원래 수치로)
// 선택지 순서는 getReplayLines와 같게 셈
export function getEpisodeAffection(lines: EpisodeLine[], picks: number[]): Partial<Affection> {
  const gained: Partial<Affection> = {};
  const add = (affection?: Partial<Affection>) => {
    for (const [heroine, value] of Object.entries(affection ?? {}) as [Heroine, number][]) gained[heroine] = (gained[heroine] ?? 0) + value;
  };
  let k = 0;
  let ended = false;
  const walk = (list: EpisodeLine[]) => {
    for (const line of list) {
      if (ended) return;
      add(line.affection);
      if (!line.choices) continue;
      const choice = line.choices[picks[k++]] ?? line.choices[0];
      add(choice.affection);
      walk(choice.reply);
      if (choice.ends) ended = true;
    }
  };
  walk(lines);
  return gained;
}

// 에피소드의 대표 캐릭터: 이번 에피소드에서 호감도가 가장 많이 오른 히로인
// gained는 끝까지 봤을 때 저장한 실제 값. 없으면(저장 기능 전에 본 에피소드) 고른 선택지로 다시 계산
// 오른 히로인이 없으면 주인공이 아닌 첫 화자, 그것도 없으면 주인공. 동점이면 먼저 말한 히로인
export function getMainSpeaker(episode: Episode, picks: number[] = [], saved?: Partial<Affection>): Speaker {
  const first = episode.lines.find((l) => l.speaker && l.speaker !== 'player')?.speaker;
  const gained = Object.entries(saved ?? getEpisodeAffection(episode.lines, picks)) as [Heroine, number][];
  const best = gained
    .filter(([, value]) => value > 0)
    .sort(([a, x], [b, y]) => y - x || Number(b === first) - Number(a === first))[0]?.[0];
  return best ?? first ?? 'player';
}
