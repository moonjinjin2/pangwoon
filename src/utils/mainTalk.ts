import { DANGER_WARNING, type Stats } from '../components/StatsBox';
import { GIFT_PRICE } from '../components/AffectionBox';
import { getLockedWeek, type Activity } from './activity';
import { HEROINES, type Affection, type Heroine } from './episode';

// 메인 화면 대화창 기본 대사 (주차가 바뀌면 다시 이 대사로)
export const DEFAULT_MAIN_LINE = '오늘은 어떤 걸 해볼까?';

// 체력이 이 값 미만이면 쉬자는 대사 (경고 수치 미만이면 쉬자는 대사만)
const TIRED_HEALTH = 60;
// 매력·정신력이 이 값 미만이면 올리자는 대사 (둘 중 낮은 쪽만)
const LOW_STAT = 60;
// 위장도가 이 값 미만이면 상점 아이템을 찾자는 대사
const LOW_DISGUISE = 30;
// 체력이 이 값 이상이면 힘이 넘친다는 대사
const FULL_HEALTH = 85;
// 매력·정신력이 이 값 이상이면 자랑하는 대사
const HIGH_STAT = 80;
// 자금이 이 값 이상이면 넉넉하다는 대사
const RICH_COINS = 300000;

const LINES = {
  // 체력 경고 수치 미만: 이때는 쉬자는 대사만
  exhausted: [
    '죽을 것 같아... 오늘은 누워서 쉬고 싶어.',
    '머리가 핑 돌아... 이러다 정말 쓰러지겠어. 좀 쉬자.',
    '다리에 힘이 하나도 안 들어가... 침대로 가야겠어.',
    '눈앞이 자꾸 깜깜해져... 지금 뭘 더 하면 진짜 끝장이야.',
    '숨 쉬는 것도 버거워... 오늘은 아무것도 안 할래.',
    '이러다 강의실에서 쓰러져서 보건실이라도 가면... 인간인 거 다 들통날 거야.',
    '뱀파이어들은 지치지도 않는 것 같던데... 난 이제 한계야.',
    '제발... 오늘만큼은 침대랑 한 몸이 될래.',
    '여기서 쓰러지면 피 냄새부터 퍼질 텐데... 쉬어야 해.',
  ],
  tired: [
    '몸이 좀 무겁네... 이번 주는 쉬엄쉬엄 쉬어 갈까?',
    '요즘 좀 무리했나... 침대에서 뒹굴고 싶다.',
    '하품이 멈추질 않아. 밤에 활동하는 척하느라 잠이 너무 모자라.',
    '어깨가 뻐근해... 이번 주는 좀 느긋하게 보내자.',
    '아직 버틸 만하지만... 쓰러지기 전에 쉬는 게 현명하겠지.',
    '이불이 나를 부르고 있어... 거절하기 힘든데.',
  ],
  // 체력이 넉넉할 때
  energetic: [
    '오늘은 컨디션 최고야! 뭐든 할 수 있을 것 같아.',
    '몸이 가벼워. 이럴 때 바짝 해 두자!',
    '푹 쉬었더니 힘이 넘치네. 이번 주는 좀 무리해도 괜찮겠어.',
  ],
  broke: [
    '지갑이 텅 비었어... 학사 알바라도 해야겠다.',
    '돈이 없으면 아무것도 못 해. 이번 주는 일하자.',
    '통장 잔고를 보니 눈물이 나... 알바 자리 아직 남아 있겠지?',
    '위장 용품도 사려면 돈이 필요한데... 일단 벌고 보자.',
    '선물 하나 살 돈도 없다니... 학사 사무실에 가 봐야겠어.',
    '인간 세상에서도 가난했는데, 여기서도 가난하구나...',
  ],
  // 채혈은 한 달에 한 주만, 체력이 넉넉할 때만 권함
  blood: [
    '급하게 돈이 필요하면... 채혈이라도 해 볼까? 피 뽑는 건 좀 무섭지만.',
    '이번 달 채혈은 아직 안 했지. 한 번 크게 벌어 볼까?',
    '체력은 충분하니까... 채혈 한 번 정도는 괜찮지 않을까?',
  ],
  // 돈이 넉넉할 때
  rich: [
    '지갑이 두둑하니까 마음까지 든든하네~',
    '돈이 꽤 모였어. 상점 구경이라도 가 볼까?',
    '이 돈이면 당분간은 걱정 없겠다.',
  ],
  mental: [
    '조금만 긴장해도 심장이 쿵쾅거려... 뱀파이어들이 그 소리 듣기 전에 마음을 다스려야 해.',
    '당황하면 얼굴이 빨개지는 게 문제야. 뱀파이어는 얼굴이 안 빨개진다고!',
    '누가 "인간"이라는 말만 꺼내도 식은땀이 나... 명상이라도 해야겠어.',
    '심장이 너무 쉽게 두근거려. 침착해지는 연습이 필요해.',
    '데이트 중에 허둥대면 끝이야. 마음을 단단히 다져 두자.',
    '촛불 켜 놓고 가만히 앉아 있고 싶어. 머릿속이 너무 시끄러워.',
  ],
  // 정신력이 높을 때
  calm: ['요즘은 마음이 꽤 차분해. 웬만한 질문엔 눈 하나 깜짝 안 할 자신 있어.', '명상 덕분인가, 머리가 맑아. 심장도 얌전하고. 이 상태 그대로만 가자.'],
  charm: [
    '거울 속 내가 너무 혈색이 좋아 보여... 화이트태닝이라도 받아 볼까?',
    '뱀파이어들은 다들 창백하고 예쁜데, 나만 너무 평범해 보여.',
    '볼이 발그레한 뱀파이어라니, 수상하잖아. 피부 관리 좀 해야겠어.',
    '창백하고 신비로운 분위기... 나한테는 아직 멀었나 봐.',
    '데이트 전에 외모부터 좀 가꿔 둬야겠어.',
  ],
  // 매력이 높을 때
  charming: ['오늘따라 거울 속 내가 꽤 뱀파이어 같아 보이는데? 후후.', '요즘 지나가는 뱀파이어들이 자꾸 쳐다보는 것 같아. 설마 들킨 건 아니겠지?'],
  disguise: [
    '이대로면 인간인 게 들킬지도 몰라... 상점에서 쓸 만한 걸 찾아볼까?',
    '가짜 송곳니가 빠지기라도 하면 어쩌지... 위장에 좀 더 신경 써야겠어.',
    '뱀파이어인 척하는 것도 준비가 필요해. 상점에 들러 볼까?',
  ],
  episode: [
    '오늘은 왠지 특별한 일이 생길 것 같은 예감이 들어...',
    '가슴이 이상하게 두근거려. 오늘 무슨 일이 있으려나?',
    '오늘은 평소랑 공기가 달라. 마음 단단히 먹고 나가자.',
    '이번 달 마지막 날이네... 뭔가 기다리고 있을 것 같아.',
  ],
  // 언제든 나올 수 있는 혼잣말
  idle: [
    '뱀파이어 대학에서 인간으로 살아남기... 쉽지 않네.',
    '오늘도 아무한테도 들키지 않기를.',
    '학식에 피 말고 밥은 언제 나오는 걸까... 삼각김밥 먹고 싶다.',
    '종이에 손가락만 베여도 큰일이야. 오늘도 조심, 또 조심.',
    '뭐부터 하면 좋을까...',
    '계획표를 다시 한번 볼까?',
  ],
};

// 달마다 떠오르는 혼잣말: 그 달 말일 에피소드를 앞둔 기대와 지난달 에피소드의 기억 (8월은 에피소드 없음)
const MONTH_LINES: Partial<Record<number, string[]>> = {
  // 4월 말: 첫 수업 (현대 사회 생존학)
  4: ['곧 첫 수업이야. 현대 사회 생존학...? 취업 관련 수업인가?', '강의실 창문마다 두꺼운 커튼이라니... 이 학교 좀 이상해.'],
  // 5월 말: 가면무도회
  5: [
    '뱀파이어 대학이라니... 들키면 바로 도축행이야. 정신 차리자.',
  ],
  // 6월 말: 기말고사 뒤 술자리
  6: [
    '소 피가 들어간 포도주라니... 무도회 생각만 하면 아직도 속이 울렁거려.',
    '술 마시면 얼굴 빨개지고 심장도 빨리 뛸 텐데... 큰일이다.',
  ],
  // 7월 말: 에밀리 가문의 워터파크
  7: [
    '에밀리네 가문 전용 워터파크에 초대받았어... 수영복이라니, 진정해야 해.',
    '흥분하면 피가 빨리 돌아서 피 냄새가 짙어져. 워터파크에선 정말 조심하자.',
  ],
  // 8월: 에피소드 없음
  8: ['워터파크에서 안 들킨 게 기적이야... 아직도 심장이 두근거려.'],
  // 9월 말: 중간고사 공부모임
  9: [
    '1학기는 살아남느라 성적이 완전히 망했어... 이번엔 공부 좀 해야지.',
    '혼자 공부하긴 막막한데... 도서관에서 같이 공부할 사람 없으려나.',
  ],
  // 10월 말: 인간 사회 적응 실습 (메이드카페)
  10: [
    '곧 인간 사회 적응 실습이야. 인간 세상에 다시 갈 수 있다니!',
  ],
  // 11월 말: 기숙사의 밤
  11: [
    '메이드카페에서 손님이 다쳤던 날... 다시 생각해도 아찔해.',
    '창문을 열면 바람이 차네. 벌써 11월이야.',
  ],
  // 12월 말: 두 세계 사이에서
  12: ['벌써 12월이라니... 올해 마지막은 누구랑 보내게 될까.', '인간 세상과 이곳... 나는 결국 어디에 남게 될까.'],
};

// 호감도가 가장 높은 히로인을 떠올리는 대사
const HEROINE_LINES: Record<Heroine, string[]> = {
  minji: [
    '민지는 지금 뭐 하고 있을까...?',
    '민지 웃는 얼굴이 자꾸 생각나네...',
    '민지랑 같이 있으면 시간 가는 줄 모르겠어.',
    '다음에 민지 만나면 무슨 얘기 하지?',
  ],
  siyeong: [
    '시영이는 지금 뭐 하고 있을까...?',
    '시영이 눈빛은 가끔 진짜 무서울 때가 있어... 혹시 내 피 냄새를 맡은 건 아니겠지?',
    '시영이는 내가 어디 있는지 늘 아는 것 같아. 기분 탓이겠지?',
    '시영이랑 있으면 심장이 두근거려. 좋아서인지 무서워서인지...',
  ],
  emily: [
    '에밀리는 지금 뭐 하고 있을까...?',
    '에밀리 앞에만 서면 왜 이렇게 긴장되지...',
    '에밀리는 늘 당당해서 멋있어.',
    '에밀리가 날 보고 웃어 줄 때면 하루가 다 괜찮아져.',
    '에밀리한테 어울리는 사람이 되고 싶어.',
    '에밀리랑 다시 마주치면 이번엔 말 더듬지 말아야지.',
  ],
};

// 선물 살 돈이 있을 때 히로인별 대사
const GIFT_LINES: Record<Heroine, string[]> = {
  minji: ['돈이 좀 모였네. 민지한테 선물이라도 해 볼까?', '민지가 좋아할 만한 게 뭐가 있을까? 선물 사 가고 싶다.'],
  siyeong: ['돈이 좀 모였네. 시영이한테 선물이라도 해 볼까?', '시영이한테 선물 주면 엄청 좋아하겠지... 조금 무서울 정도로.'],
  emily: ['돈이 좀 모였네. 에밀리한테 선물이라도 해 볼까?', '에밀리는 눈이 높을 텐데... 어떤 선물이면 좋아할까?'],
};

interface TalkState {
  stats: Stats;
  affection: Affection;
  coins: number;
  plans: Activity[];
  week: number;
  month: number;
  episodeDay: boolean;
}

// 지금 상황에 어울리는 대사 후보
function getCandidates({ stats, affection, coins, plans, week, month, episodeDay }: TalkState): string[] {
  if (stats.health < DANGER_WARNING) return LINES.exhausted;

  const lines: string[] = [];
  if (episodeDay) lines.push(...LINES.episode);
  if (stats.health < TIRED_HEALTH) lines.push(...LINES.tired);
  if (stats.health >= FULL_HEALTH) lines.push(...LINES.energetic);
  if (coins < GIFT_PRICE) {
    lines.push(...LINES.broke);
    if (stats.health >= TIRED_HEALTH && getLockedWeek(plans, week, 'blood') === null) lines.push(...LINES.blood);
  }
  if (coins >= RICH_COINS) lines.push(...LINES.rich);
  const lowStat = stats.mental <= stats.charm ? 'mental' : 'charm';
  if (stats[lowStat] < LOW_STAT) lines.push(...LINES[lowStat]);
  if (stats.mental >= HIGH_STAT) lines.push(...LINES.calm);
  if (stats.charm >= HIGH_STAT) lines.push(...LINES.charming);
  if (stats.disguise < LOW_DISGUISE) lines.push(...LINES.disguise);
  lines.push(...(MONTH_LINES[month] ?? []), ...LINES.idle);

  // 호감도가 가장 높은 히로인 (모두 0이면 없음, 동점이면 그중 하나)
  const top = Math.max(...HEROINES.map((h) => affection[h]));
  if (top > 0) {
    const favorites = HEROINES.filter((h) => affection[h] === top);
    const favorite = favorites[Math.floor(Math.random() * favorites.length)];
    lines.push(...HEROINE_LINES[favorite]);
    if (coins >= GIFT_PRICE) lines.push(...GIFT_LINES[favorite]);
  }
  return lines;
}

// 대화창을 누를 때마다 보여줄 다음 대사 (방금 대사와 겹치지 않게)
export function getNextMainLine(state: TalkState, current: string): string {
  const candidates = getCandidates(state).filter((line) => line !== current);
  if (candidates.length === 0) return current === DEFAULT_MAIN_LINE ? '뭐부터 하면 좋을까...' : DEFAULT_MAIN_LINE;
  return candidates[Math.floor(Math.random() * candidates.length)];
}
