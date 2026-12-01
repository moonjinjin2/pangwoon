import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import StatPopupView, { type StatPopupKind } from './StatPopup';
import schoolImg from '../img/background/school.jpg';
import SettingsModal from './SettingsModal';
import MenuButton from './ui/MenuButton';
import Button from './ui/Button';
import ChoiceButton from './ui/ChoiceButton';
import Dialog from './ui/Dialog';
import Panel from './ui/Panel';
import ProgressBar from './ui/ProgressBar';
import TalkBox from './ui/TalkBox';
import { INITIAL_STATS, type StatKey, type Stats } from './StatsBox';
import { HEROINES, PLAYER_NAME, READY_BACKGROUNDS, SPEAKERS, portraitImage, portraitLift, portraitScale,outfitImages, getEpisodeCgs, getReplayLines, hasRisk, type Affection, type Choice, type Episode, type EpisodeLine, type Expression, type Heroine, type Outfit, type Poster, type Speaker } from '../utils/episode';
import { RISK_LIMIT, boostAffection, rollRisk } from '../utils/storyStats';
import { voiceUrl } from '../utils/voice';
import { getMonth } from '../utils/gameDate';
import { warmImage } from '../utils/preload';
import { loadSound, playUrl, type Playback } from '../utils/audio';
import { DEFAULT_TEXT_SPEED, SETTINGS_KEYS, TEXT_SPEEDS, useStoredState } from '../utils/storage';
import DangerWarning from './DangerWarning';
import { playSound, usePlayOnce } from '../utils/sfx';
import { episodeBgm, useBgm, useLowerBgmVolume } from '../utils/bgm';

// 히로인 대사가 나오기 시작하면 낮추는 배경음악 음량 (0~100)
const EPISODE_TALK_BGM_VOLUME = 10;
// 마지막 히로인 대사 뒤로 독백·나레이션이 이만큼 이어지면 원래 음량으로 돌려놓음 (히로인이 다시 말하면 또 낮춤)
const TALK_END_LINES = 4;

// 자동 진행 시 문장이 다 나온 뒤 기다리는 시간
const AUTO_MS = 1500;

// 위험도가 100에 닿은 뒤 발각 연출을 보여주고 엔딩으로 넘어가기까지
// 위험도가 100에 닿은 대사를 다 보여준 뒤 발각 연출까지 기다리는 시간
const EXPOSE_DELAY_MS = 2000;
// 발각 연출을 보여주는 시간 (끝나면 엔딩으로)
const EXPOSED_MS = 4500;

// 지금 대사부터 몇 대사 앞까지 이미지·음성을 미리 준비할지
const PREPARE_AHEAD = 4;

const RISK_COLOR = '#ff4d6a';
// 위험도가 이 이상이면 위험도 상자 테를 붉게 강조하고 화면 가장자리도 붉게 맥박침
const RISK_WARN = 60;

// 대사가 나오며 오른 위험도 (avoided: 정신력으로 피함 · reduced: 위장도로 상승량이 줄어듦)
type RiskHit = { amount: number; avoided: boolean; reduced: boolean };

// 뒤로가기로 되돌아갈 때 쓰는 대사 하나 시점의 진행 상태
interface BackSnapshot {
  lines: EpisodeLine[];
  picks: number[];
  index: number;
  affection: Partial<Affection>;
  statChanges: Partial<Record<StatKey, number>>;
  riskTotal: number;
  cgSeenLine: EpisodeLine | null;
}

// 스탯 덕분에 위기를 넘겼을 때 화면 가운데에 띄우는 팝업 (확인을 누르면 닫힘)
// 위장도: 상승량이 줄었을 때 · 정신력: 흥분 위험을 피했을 때 · 매력: 호감도 보너스가 붙었을 때
type StatPopup = StatPopupKind;

// 종이를 확대해서 그 지점을 화면 가운데로 (종이 밖이 보이지 않게 가장자리에서 멈춤)
function posterTransform(zoom: Poster['zoom']) {
  if (!zoom) return undefined;
  const edge = 50 / zoom.scale;
  const clamp = (v: number) => Math.min(100 - edge, Math.max(edge, v));
  return `scale(${zoom.scale}) translate(${50 - clamp(zoom.x)}%, ${50 - clamp(zoom.y)}%)`;
}

interface Props {
  // 상단 창 제목에 표시 (에피소드 #0, #1 …)
  number: number;
  // 상단 창에 표시 (예: '데이트 · 민지'). 첫 부분은 태그로, 나머지는 날짜 옆에
  label: string;
  episode: Episode;
  // 'YYYY-MM-DD' (다시 보기처럼 날짜가 없으면 현재 상황 창에 날짜를 빼고 보여줌)
  date?: string;
  // 배경 이미지 주소, 또는 직접 그린 배경
  background?: string | ReactNode;
  // 주인공 대사에서도 주인공 이미지를 보여줄지 (기본은 대사만)
  showPlayer?: boolean;
  // 컬렉션에서 다시 볼 때 그때 고른 선택지 번호들 (선택지 대신 고른 대사가 바로 나오고, 호감도는 바뀌지 않음)
  replay?: number[];
  // 이번 에피소드에서 선택지로 바뀐 호감도 합계, 고른 선택지 번호들, 선택지로 바뀐 스탯 합계, 실제로 나온 일러스트
  onDone: (affection: Partial<Affection>, picks?: number[], stats?: Partial<Record<StatKey, number>>, cgs?: string[]) => void;
  // 설정의 게임 종료 (넘기지 않으면 설정 창에 게임 종료 버튼이 없음)
  onExit?: () => void;
  // 다시 보기 도중 설정에서 끝내고 나감 (넘기지 않으면 버튼이 없음)
  onEndReplay?: () => void;
  // 위장도·정신력(위험도)과 매력(호감도 보너스)에 쓰는 현재 스탯
  stats?: Stats;
  // 지금까지의 호감도 (호감도 조건이 있는 대사·선택지를 보여줄지 정할 때 씀)
  affection?: Affection;
  // 위험도가 100에 닿아 정체가 들켰을 때 (넘기지 않으면 들켜도 계속 진행)
  onExposed?: () => void;
}

// 스탠딩 그림 비율 (가로 / 세로), 에피소드를 다시 열어도 바로 쓰게 모듈에 보관
const PORTRAIT_RATIOS = new Map<string, number>();
// 스탠딩 그림의 실제 세로 픽셀 (크기 배율 계산에 씀, 비율과 같이 기록)
const PORTRAIT_PIXEL_HEIGHTS = new Map<string, number>();

// 스탠딩 높이 (.episode__character의 height와 같아야 함)
const PORTRAIT_HEIGHT = 'min(92vh, 120vw)';

// 무대 위치(화면 너비 %)에 그림을 세우되, 넓은 그림은 화면 밖으로 잘리지 않게 안쪽으로 당김
function portraitLeft(position: number, ratio?: number, scale = 1) {
  if (!ratio) return `${position}%`;
  const half = `${PORTRAIT_HEIGHT} * ${(ratio * scale) / 2}`;
  return `clamp(calc(${half}), ${position}%, calc(100% - ${half}))`;
}

// 무대에서 빠진 캐릭터가 서서히 사라지는 시간 (.episode__character의 opacity 전환 0.25s보다 조금 길게)
const CAST_LEAVE_MS = 300;

// 무대에 선 캐릭터 한 명
interface CastEntry {
  s: Speaker;
  src: string;
  // 무대 위치 (화면 너비 %)
  position: number;
  className: string;
}

// 무대 위치가 바뀔 때 비켜서는 시간 (.episode__character--moving의 left 전환 시간과 같게)
const MOVE_MS = 350;

// 히로인 스탠딩 한 명
// 그림 요소 두 장을 겹쳐 두고, 표정이 바뀌면 숨겨 둔 뒤쪽 요소에 새 그림을 넣어 그 요소의 디코딩이 끝난 뒤에 앞뒤를 바꿈
// 보이는 그림의 주소를 바로 바꾸면 사파리는 큰 PNG를 다시 그리는 동안 한두 프레임 비거나 깨져서 지지직거림
// 두 요소는 처음부터 같이 만들어 두므로 표정이 바뀌어도 다시 페이드인하며 깜박이지 않음
function StandingImage({ src, className, position, ratios, onRatio }: {
  src: string;
  className: string;
  // 무대 위치 (화면 너비 %)
  position: number;
  ratios: Record<string, number>;
  onRatio: (src: string, img: HTMLImageElement) => void;
}) {
  const refs = [useRef<HTMLImageElement>(null), useRef<HTMLImageElement>(null)];
  // 두 요소에 들어 있는 그림 주소와 지금 보이는 요소 번호
  const [layers, setLayers] = useState<(string | undefined)[]>([src, undefined]);
  const [front, setFront] = useState(0);
  const back = 1 - front;
  // 새 그림을 뒤쪽 요소에 넣음
  useEffect(() => {
    if (src === layers[front] || src === layers[back]) return;
    setLayers((prev) => prev.map((url, i) => (i === back ? src : url)));
  }, [src, front]);
  // 뒤쪽 요소가 새 그림을 다 디코딩하면 앞으로 (디코딩에 실패해도 바꿈)
  useEffect(() => {
    const url = layers[back];
    const img = refs[back].current;
    if (!url || url !== src || !img) return;
    let alive = true;
    const swap = () => {
      if (!alive) return;
      onRatio(url, img);
      setFront(back);
    };
    img.decode().then(swap, swap);
    return () => {
      alive = false;
    };
  }, [layers, back, src]);
  // 다른 캐릭터가 등장·퇴장해서 무대 위치가 바뀌면 그때만 부드럽게 비켜섬 (표정·포즈가 바뀔 때는 바로 바뀜)
  const prevPosition = useRef(position);
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    if (prevPosition.current === position) return;
    prevPosition.current = position;
    setMoving(true);
    const timer = setTimeout(() => setMoving(false), MOVE_MS);
    return () => clearTimeout(timer);
  }, [position]);
  // 위치가 바뀐 바로 그 화면부터 이동 효과가 걸려 있어야 해서 아직 기록 전이면 바로 이동 중으로 봄
  if (moving || prevPosition.current !== position) className += ' episode__character--moving';
  // 캔버스 크기가 달라도 캐릭터가 같은 크기로 보이게 그림 세로 픽셀에 비례해서 그림
  // 긴 그림은 머리 위치를 맞추고 아래쪽을 화면 밖으로 내리고, 짧은 그림은 바닥에 붙임
  const layerStyle = (url: string | undefined): CSSProperties => {
    if (!url) return {};
    const ratio = ratios[url];
    const scale = portraitScale(url, ratio ? PORTRAIT_PIXEL_HEIGHTS.get(url) : undefined);
    const lift = portraitLift(url);
    const drop = scale > 1 ? `${PORTRAIT_HEIGHT} * ${1 - scale}` : '0px';
    return {
      left: portraitLeft(position, ratio, scale),
      ...(scale !== 1 && { height: `calc(${PORTRAIT_HEIGHT} * ${scale})` }),
      ...((scale > 1 || lift) && { bottom: `calc(${drop} + ${lift}px)` }),
    };
  };
  return (
    <>
      {layers.map((url, i) => (
        <img
          key={i}
          ref={refs[i]}
          className={className}
          style={{ ...layerStyle(url), ...(i !== front && { visibility: 'hidden' }) }}
          src={url}
          // 보이는 순간 디코딩을 미루지 않게 (미리 디코딩해 두므로 멈칫하지는 않음)
          decoding="sync"
          onLoad={(e) => url && onRatio(url, e.currentTarget)}
          alt=""
          aria-hidden={i !== front}
        />
      ))}
    </>
  );
}

export default function EpisodeScene({ number, label, episode, date, background = episode.background ?? schoolImg, showPlayer = false, replay, onDone, onExit, onEndReplay, stats = INITIAL_STATS, affection: baseAffection, onExposed }: Props) {
  // 선택지를 고르면 그 답변 대사가 끼워지므로 대사 목록을 상태로 관리
  const [lines, setLines] = useState(() => (replay ? getReplayLines(episode.lines, replay) : episode.lines));
  // 고른 선택지 번호 (나온 순서대로 기록해 다시 보기에 씀)
  const [picks, setPicks] = useState<number[]>([]);
  const [typed, setTyped] = useState(0);
  const [affection, setAffection] = useState<Partial<Affection>>({});
  // 선택지로 바뀐 스탯 합계 (에피소드를 무사히 끝내면 반영)
  // 호감도 조건을 만족하는 대사·선택지인지 (지금까지의 호감도 + 이번 에피소드에서 오른 호감도)
  const visible = (l: { when?: (affection: Affection) => boolean }) => {
    if (!l.when) return true;
    const total = Object.fromEntries(HEROINES.map((h) => [h, (baseAffection?.[h] ?? 0) + (affection[h] ?? 0)])) as Affection;
    return l.when(total);
  };
  // from 번째부터 처음으로 보이는 대사 (없으면 -1)
  const nextVisible = (from: number, current = lines) => current.findIndex((l, i) => i >= from && visible(l));
  // 첫 대사도 조건을 만족하는 대사부터 (12월처럼 루트별 대사가 앞에 몰려 있으면 0번이 다른 루트 대사일 수 있음)
  const [index, setIndex] = useState(() => Math.max(0, nextVisible(0)));
  const [statChanges, setStatChanges] = useState<Partial<Record<StatKey, number>>>({});
  // 이번 에피소드의 위험도 (다시 보기에서는 오르지 않음)
  // 대사마다 한 번 굴린 결과를 기억해 둠 (뒤로 갔다가 다시 넘겨도 같은 결과가 나오게)
  const rolledRisks = useRef(new Map<EpisodeLine, RiskHit | null>());
  const hitRisk = (l: EpisodeLine): RiskHit | null => {
    if (!l.risk || replay) return null;
    if (!rolledRisks.current.has(l)) rolledRisks.current.set(l, rollRisk(l.risk, stats.disguise, stats.mental, date ? getMonth(date) : undefined));
    return rolledRisks.current.get(l)!;
  };
  // total: 쌓인 위험도 · last: 방금 대사에서 오른 위험도 (다음 대사로 넘어가면 사라짐)
  const [risk, setRisk] = useState(() => {
    const hit = hitRisk(lines[index]);
    return { total: Math.min(RISK_LIMIT, hit?.amount ?? 0), last: hit };
  });
  const showRisk = !replay && hasRisk(episode.lines);
  // 위험도가 100에 닿음 (잠시 대사를 넘길 수 없고, 배드엔딩 장면이 있으면 그 장면을 본 뒤 발각 연출)
  const caughtAt = (total: number) => total >= RISK_LIMIT && !!onExposed;
  const caught = caughtAt(risk.total);
  // 배드엔딩 장면을 보는 중
  const [badEnd, setBadEnd] = useState(false);
  // 발각 연출 중
  const [exposed, setExposed] = useState(false);
  usePlayOnce('exposed', exposed);
  // 대사를 넘길 수 없는 동안 (들킨 직후 · 발각 연출 중)
  const blocked = (caught && !badEnd) || exposed;
  // 방금 고른 선택지의 호감도 변화 (다음 대사로 넘어가면 사라짐)
  const [feedback, setFeedback] = useState<Partial<Affection> | null>(null);
  // 띄울 스탯 팝업 (앞에서부터 하나씩 보여 주고, 확인을 누르면 다음 팝업)
  const [popups, setPopups] = useState<StatPopup[]>([]);
  // 다시 보기에서는 띄우지 않고, 이미 기다리는 종류는 또 넣지 않음
  const queuePopups = (kinds: StatPopup[]) => {
    if (replay || kinds.length === 0) return;
    setPopups((prev) => [...prev, ...kinds.filter((k, i) => !prev.includes(k) && kinds.indexOf(k) === i)]);
  };
  const closePopup = () => {
    playSound('confirm');
    setPopups((prev) => prev.slice(1));
  };
  const [auto, setAuto] = useState(false);
  // 뒤로가기로 돌아갈 수 있는 이전 대사들의 상태 (선택지를 고르면 비움: 고른 선택지는 되돌릴 수 없음)
  const [history, setHistory] = useState<BackSnapshot[]>([]);
  const [logOpen, setLogOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  // 선택지에서 강조된 항목 (방향키·마우스로 고르고 Enter/Space로 선택)
  const [choiceIndex, setChoiceIndex] = useState(0);
  // CG가 떠 있는 대사에 선택지가 있으면 CG를 먼저 보여 주고, 한 번 넘기면 선택지를 띄움 (넘긴 대사를 기억)
  const [cgSeenLine, setCgSeenLine] = useState<EpisodeLine | null>(null);
  // 이번에 실제로 화면에 나온 일러스트 (나온 순서대로, 일러스트 앨범에 기록)
  const [seenCgs, setSeenCgs] = useState<string[]>([]);
  // 선택지 중 'CG 보기'를 누르고 있는 동안 화면 UI를 숨기고 CG만 보여줌
  const [peeking, setPeeking] = useState(false);
  // 설정에서 고른 텍스트 속도·음량 (에피소드 도중에도 우측 상단 설정에서 바꿀 수 있음)
  const [textSpeed, setTextSpeed] = useStoredState(SETTINGS_KEYS.textSpeed, DEFAULT_TEXT_SPEED);
  const [volume, setVolume] = useStoredState(SETTINGS_KEYS.bgmVolume, 50);
  const [voiceVolume, setVoiceVolume] = useStoredState(SETTINGS_KEYS.voiceVolume, 80);
  // 지금 재생 중인 더빙 음성 (자동 진행은 음성이 끝날 때까지 기다림)
  const voiceRef = useRef<Playback[]>([]);
  const [voicePlaying, setVoicePlaying] = useState(false);
  const typeMs = (TEXT_SPEEDS.find((s) => s.key === textSpeed) ?? TEXT_SPEEDS[1]).ms;

  const fill = (text: string) => text.split('{name}').join(PLAYER_NAME);
  const nameOf = (speaker: keyof typeof SPEAKERS) => SPEAKERS[speaker].name;

  const line = lines[index];
  const text = fill(line.text);
  const speaker = line.speaker && SPEAKERS[line.speaker];
  const speakerName = line.speaker ? nameOf(line.speaker) : line.name;
  // 주인공은 이미지 없이 대사만 나오고 (showPlayer면 주인공 이미지도 보여줌),
  // 히로인 이미지는 주인공 대사·나레이션 중에도 유지해 번갈아 깜박이지 않게 함
  const portraitOf = (l: (typeof lines)[number]) => (l.speaker && (showPlayer || l.speaker !== 'player') ? l.speaker : undefined);
  // i번째 대사에서 이 캐릭터의 스탠딩 의상: 지금까지 나온 대사 중 마지막으로 지정된 wear (없거나 null이면 에피소드 의상)
  const outfitAt = (i: number, s: Speaker): Outfit | undefined => {
    for (let j = Math.min(i, lines.length - 1); j >= 0; j--) {
      const wear = lines[j].wear;
      if (wear && s in wear) return wear[s] ?? episode.outfit;
    }
    return episode.outfit;
  };
  // 이번 장면의 시작: 배경이 바뀌거나(장면 전환) 이미지를 내리는 대사. 그보다 앞에서 나온 캐릭터는 이어서 보여주지 않음
  let sceneStart = index;
  while (sceneStart > 0 && !lines[sceneStart].background && !lines[sceneStart].hidePortrait) sceneStart--;
  // 이번 장면의 무대: 보통은 마지막으로 말한 캐릭터 1명
  // 대사에 stage가 있으면 그 대사부터 지정한 캐릭터들을 같이 세우고,
  // 그중 누가 말하는 동안 유지함 (무대에 없는 캐릭터가 말하면 다시 그 캐릭터 1명)
  let stage: Speaker[] = [];
  // 캐릭터별 표정: 이번 장면에서 그 캐릭터가 마지막으로 말한 대사의 표정
  const expressions: Partial<Record<Speaker, Expression>> = {};
  for (let i = sceneStart; i <= index; i++) {
    const s = portraitOf(lines[i]);
    if (s && !stage.includes(s)) stage = [s];
    if (lines[i].stage) stage = lines[i].stage!;
    if (s) expressions[s] = lines[i].expression;
  }
  // 이번 장면에 이미 등장한 캐릭터가 있으면 이미지 없는 주인공 대사 중에도 계속 보여줌
  const portraitVisible = stage.length > 0 && !!speaker;
  // 실루엣 여부: 이미지가 보이는 대사(누군가 말하는 대사)에서만 바뀌고, 이미지가 내려가 있는 동안에는 직전 상태를 유지
  // (실루엣 대사 뒤 내레이션에서 이미지가 페이드아웃하는 동안 원본이 드러나지 않게)
  let silhouette = false;
  for (let i = index; i >= sceneStart; i--) {
    if (lines[i].silhouette || lines[i].speaker) {
      silhouette = !!lines[i].silhouette;
      break;
    }
  }
  // 아직 아무도 등장하지 않았으면 다음에 등장할 캐릭터를 투명하게 깔아둠 (첫 등장도 페이드인)
  const upcoming = lines.slice(index).map(portraitOf).find(Boolean);
  const shownSpeakers = stage.length > 0 ? stage : upcoming ? [upcoming] : [];
  // 1명이면 가운데, 2명이면 좌우, 3명이면 좌·중·우 (화면 너비 기준 %)
  // 여러 명이 무대에 있을 때 지금 말하는 캐릭터만 밝게, 나머지는 살짝 어둡게 (주인공 대사·내레이션이면 모두 그대로)
  const activeSpeaker = shownSpeakers.length > 1 && line.speaker && shownSpeakers.includes(line.speaker) ? line.speaker : undefined;
  const stagePositions = [[50], [50], [30, 70], [28, 50, 72]][Math.min(shownSpeakers.length, 3)];
  // 무대에 서는 캐릭터 (그림·위치·모양)
  const castEntries: CastEntry[] = shownSpeakers.map((s, i) => ({
    s,
    src: portraitImage(s, expressions[s], outfitAt(index, s)),
    position: stagePositions[i],
    className: `episode__character episode__character--${s}${portraitVisible ? ' episode__character--shown' : ''}${activeSpeaker && activeSpeaker !== s ? ' episode__character--dim' : ''}${silhouette ? ' episode__character--silhouette' : ''}`,
  }));
  // 무대에서 빠진 캐릭터는 바로 지우지 않고 그 자리에서 서서히 사라지게 잠시 남겨 둠 (바로 지우면 깜박이는 것처럼 보임)
  // 이미 서 있는 그림 요소의 순서가 바뀌면 브라우저가 요소를 다시 붙이면서 전환 효과가 끊기므로, 그리는 순서는 처음 선 순서대로 두고 새 캐릭터만 뒤에 붙임
  const lastCast = useRef(new Map<Speaker, CastEntry>());
  const castKey = shownSpeakers.join(',');
  const [cast, setCast] = useState<{ key: string; order: Speaker[]; leaving: CastEntry[] }>({ key: castKey, order: shownSpeakers, leaving: [] });
  if (cast.key !== castKey) {
    const leaving = [
      ...cast.leaving.filter((e) => !shownSpeakers.includes(e.s)),
      ...cast.order
        .filter((s) => !shownSpeakers.includes(s) && !cast.leaving.some((e) => e.s === s))
        .flatMap((s) => {
          const last = lastCast.current.get(s);
          return last ? [{ ...last, className: last.className.replace(' episode__character--shown', '') }] : [];
        }),
    ];
    const kept = cast.order.filter((s) => shownSpeakers.includes(s) || leaving.some((e) => e.s === s));
    setCast({ key: castKey, order: [...kept, ...shownSpeakers.filter((s) => !kept.includes(s))], leaving });
  }
  useLayoutEffect(() => {
    lastCast.current = new Map(castEntries.map((e) => [e.s, e]));
  });
  // 사라지는 효과(.episode__character의 opacity 전환)가 끝나면 지움
  useEffect(() => {
    if (cast.leaving.length === 0) return;
    const timer = setTimeout(() => setCast((c) => ({ ...c, order: c.order.filter((s) => c.key.split(',').includes(s)), leaving: [] })), CAST_LEAVE_MS);
    return () => clearTimeout(timer);
  }, [cast.leaving]);
  const shownCast = cast.order.flatMap((s) => {
    const entry = castEntries.find((e) => e.s === s) ?? cast.leaving.find((e) => e.s === s);
    return entry ? [entry] : [];
  });
  // 스탠딩 그림마다 가로세로 비율이 달라서(팔을 벌린 그림은 가로로 넓음) 불러온 뒤 비율을 기억해 둠
  const [portraitRatios, setPortraitRatios] = useState<Record<string, number>>(() => Object.fromEntries(PORTRAIT_RATIOS));
  const rememberRatio = (src: string, img: HTMLImageElement) => {
    if (!img.naturalHeight || PORTRAIT_RATIOS.has(src)) return;
    const ratio = img.naturalWidth / img.naturalHeight;
    PORTRAIT_RATIOS.set(src, ratio);
    PORTRAIT_PIXEL_HEIGHTS.set(src, img.naturalHeight);
    setPortraitRatios((prev) => ({ ...prev, [src]: ratio }));
  };
  // 에피소드 배경음악 (곡이 없는 에피소드는 무음)
  // 히로인과 대화하는 동안은 대사·더빙이 잘 들리게 설정의 배경음악 음량을 10으로 낮춤
  // 마지막 히로인 대사 뒤로 독백·나레이션이 TALK_END_LINES줄 이어지면 원래 음량으로 (설정이 10보다 작으면 계속 그대로)
  const isHeroine = (l: EpisodeLine) => !!l.speaker && (HEROINES as readonly string[]).includes(l.speaker);
  let lastHeroineLine = index;
  while (lastHeroineLine >= 0 && !isHeroine(lines[lastHeroineLine])) lastHeroineLine--;
  const talking = lastHeroineLine >= 0 && lines.slice(lastHeroineLine + 1, index + 1).filter(visible).length < TALK_END_LINES;
  useBgm(episodeBgm(episode) ?? null);
  useLowerBgmVolume(talking, EPISODE_TALK_BGM_VOLUME);
  const typing = typed < text.length;
  // 지금 보이는 선택지 (호감도 조건을 만족하지 않는 선택지는 숨김)
  const options = line.choices?.filter(visible);
  const optionsReady = !typing && !!options;
  // 보이지만 조건이 모자라 고를 수 없는 선택지 (잠긴 채로 표시)
  const enabled = (choice: Choice) => {
    if (!choice.enabledWhen) return true;
    const total = Object.fromEntries(HEROINES.map((h) => [h, (baseAffection?.[h] ?? 0) + (affection[h] ?? 0)])) as Affection;
    return choice.enabledWhen(total);
  };
  // 강조된 선택지가 잠겨 있으면 고를 수 있는 첫 선택지를 강조
  const selectedChoice = options && !enabled(options[choiceIndex] ?? options[0]) ? Math.max(0, options.findIndex(enabled)) : choiceIndex;
  // 시스템 오류 효과: 오류 대사마다 창을 새로 띄움
  const systemError = line.effect === 'system-error';

  // 새 대사가 나올 때마다 대사 출력 소리 (개발 모드 StrictMode에서 두 번 울리지 않게 마지막 대사를 기억)
  const spokenLine = useRef<EpisodeLine | null>(null);
  useEffect(() => {
    if (spokenLine.current === line || !text) return;
    spokenLine.current = line;
    playSound('speech');
  }, [line, text]);
  const poster = line.poster;
  // 일러스트(CG): 마지막으로 지정된 cg (그 사이에 배경이 바뀌었거나 null로 지웠으면 없음)
  let cg: string | undefined;
  for (let i = index; i >= 0; i--) {
    if (lines[i].cg !== undefined) {
      cg = lines[i].cg ?? undefined;
      break;
    }
    if (lines[i].background) break;
  }
  useEffect(() => {
    if (cg) setSeenCgs((prev) => (prev.includes(cg) ? prev : [...prev, cg]));
  }, [cg]);
  // CG가 있으면 한 번 넘긴 뒤에 선택지를 띄움
  const waitingCg = optionsReady && !!cg && cgSeenLine !== line;
  const choosing = optionsReady && !waitingCg;
  // 장면 전환: 지금까지 나온 대사 중 마지막으로 지정된 배경 (없으면 에피소드 배경)
  let lineBackground: string | undefined;
  for (let i = index; !lineBackground && i >= 0; i--) lineBackground = lines[i].background;
  // TODO(임시): 뱀파이어 테마 배경이 준비될 때까지 준비된 배경(READY_BACKGROUNDS) 말고는 모두 school.jpg로 (에피소드·대사별 배경 지정은 그대로 둠)
  const pickedBackground = lineBackground ?? background;
  const shownBackground = typeof pickedBackground === 'string' && !READY_BACKGROUNDS.has(pickedBackground) ? schoolImg : pickedBackground;

  // 이 에피소드 의상의 캐릭터 이미지와 일러스트를 미리 내려받아 둠 (처음 등장할 때 비어 보이지 않게)
  // 한꺼번에 디코딩하면 시작할 때 화면이 멈칫하고, 붙잡아 두지 않은 디코딩 결과는 브라우저가 버려서
  // 여기서는 받기만 하고 디코딩은 아래에서 곧 나올 그림만 함
  useEffect(() => {
    const images = [...Object.values(SPEAKERS).map((s) => s.image), ...outfitImages(episode.outfit), ...getEpisodeCgs(episode)];
    for (const image of images) new Image().src = image;
  }, [episode]);

  // 대사가 바뀌면 그 대사의 더빙 음성을 재생 (넘기면 이전 음성은 끊음)
  // 여러 개면 동시에 재생하고, 모두 끝나야 자동 진행
  // 다음 몇 대사에 나올 스탠딩·일러스트·배경·종이 이미지와 음성을 미리 준비해 둠 (나오는 순간 멈칫하지 않게)
  // 스탠딩은 디코딩이 끝나면 비율도 기억해 둬서 처음 등장할 때 자리를 다시 잡느라 미끄러지지 않게 함
  useEffect(() => {
    lines.slice(index, index + PREPARE_AHEAD).forEach((l, k) => {
      const at = index + k;
      const speaker = portraitOf(l);
      const portraits = [
        ...(speaker ? [portraitImage(speaker, l.expression, outfitAt(at, speaker))] : []),
        ...(l.stage ?? []).filter((s) => s !== speaker).map((s) => portraitImage(s, undefined, outfitAt(at, s))),
      ];
      for (const url of portraits) {
        const img = warmImage(url);
        if (!PORTRAIT_RATIOS.has(url)) img.decode().then(() => rememberRatio(url, img), () => {});
      }
      for (const url of [l.cg, l.background, l.poster?.image]) if (url) warmImage(url);
      const keys = typeof l.voice === 'string' ? [l.voice] : (l.voice ?? []);
      for (const key of keys) {
        const url = voiceUrl(key);
        if (url) loadSound(url);
      }
    });
  }, [lines, index]);

  useEffect(() => {
    const keys = typeof line.voice === 'string' ? [line.voice] : (line.voice ?? []);
    const urls = keys.map(voiceUrl).filter((url): url is string => !!url);
    if (urls.length === 0) return;
    // 브라우저가 자동 재생을 막거나 파일이 없으면 음성 없이 끝난 것으로 처리됨
    const playbacks = urls.map((url) => playUrl(url, { volume: voiceVolume / 100 }));
    voiceRef.current = playbacks;
    let alive = true;
    setVoicePlaying(true);
    Promise.all(playbacks.map((p) => p.ended)).then(() => {
      if (alive) setVoicePlaying(false);
    });
    return () => {
      alive = false;
      for (const playback of playbacks) playback.stop();
      voiceRef.current = [];
      setVoicePlaying(false);
    };
  }, [line]);

  // 재생 중에 음성 음량을 바꾸면 바로 반영
  useEffect(() => {
    for (const playback of voiceRef.current) playback.setVolume(voiceVolume / 100);
  }, [voiceVolume]);

  // 한 글자씩 타이핑
  useEffect(() => {
    if (!typing) return;
    const timer = setTimeout(() => setTyped((t) => t + 1), typeMs);
    return () => clearTimeout(timer);
  }, [typing, typed, typeMs]);

  // 호감도 변화를 더하고 (오르는 호감도에는 매력 보너스) 화면에 표시
  // skipped: 스킵으로 건너뛴 대사의 변화라 매력 팝업은 띄우지 않음
  const gainAffection = (changes: Partial<Affection>[], skipped = false) => {
    const gained: Partial<Affection> = {};
    // 매력 보너스로 호감도가 원래보다 더 올랐는지
    let charmed = false;
    for (const change of changes) {
      for (const [key, value] of Object.entries(change) as [Heroine, number][]) {
        const boosted = boostAffection(value, stats.charm);
        if (boosted > value) charmed = true;
        gained[key] = (gained[key] ?? 0) + boosted;
      }
    }
    if (Object.keys(gained).length === 0) return;
    if (charmed && !skipped) queuePopups(['charm']);
    setAffection((prev) => {
      const sum = { ...prev };
      for (const [key, value] of Object.entries(gained) as [Heroine, number][]) {
        sum[key] = (sum[key] ?? 0) + value;
      }
      return sum;
    });
    // 다시 보기에서는 호감도가 바뀌지 않으므로 표시하지 않음
    if (!replay) {
      setFeedback(gained);
      if (Object.values(gained).some((v) => v > 0)) playSound('likability');
      else if (Object.values(gained).some((v) => v < 0)) playSound('likabilityDown');
    }
  };

  // target 번째 대사로 이동하며 그 사이(건너뛴 대사 포함)에 나온 위험·호감도를 반영
  // skipped: 스킵으로 건너뛴 거라 정신력·위장도·매력 팝업은 띄우지 않음 (수치만 반영)
  const moveTo = (target: number, current = lines, skipped = false) => {
    // 뒤로가기로 돌아올 수 있게 지금 상태를 기록
    const snapshot: BackSnapshot = { lines, picks, index, affection, statChanges, riskTotal: risk.total, cgSeenLine };
    setHistory((prev) => [...prev, snapshot]);
    let total = risk.total;
    let last: RiskHit | null = null;
    const changes: Partial<Affection>[] = [];
    const saved: StatPopup[] = [];
    // 스킵으로 건너뛴 대사의 일러스트도 본 것으로 기록 (갤러리에서 열리게)
    setSeenCgs((prev) => addCgs(prev, current, index + 1, target));
    for (let i = index + 1; i <= target; i++) {
      if (!visible(current[i])) continue;
      const hit = hitRisk(current[i]);
      if (hit) {
        total += hit.amount;
        last = hit;
        if (hit.avoided) saved.push('mental');
        if (hit.reduced) saved.push('disguise');
      }
      if (current[i].affection && !replay) changes.push(current[i].affection!);
    }
    total = Math.max(0, Math.min(RISK_LIMIT, total));
    setRisk({ total, last });
    if (!skipped) queuePopups(saved);
    // 위험도 문구와 같이 효과음 (정신력으로 회피했으면 위험도가 내려갈 때와 같은 소리)
    if (last) {
      if (last.avoided || last.amount < 0) playSound('riskDown');
      else if (last.amount > 0) playSound('riskUp');
    }
    gainAffection(changes, skipped);
    // 결국 들켰으면 넘긴 위기 팝업은 띄우지 않음 (이번 선택지로 붙은 매력 팝업까지 지움)
    if (caughtAt(total)) setPopups([]);
    setIndex(target);
    setTyped(0);
    return total;
  };

  const next = (current = lines) => {
    const target = nextVisible(index + 1, current);
    if (target === -1) finish();
    else moveTo(target, current);
  };

  // from~to 번째 대사 중 화면에 나오는 대사의 일러스트를 prev에 더함 (중복 없이)
  const addCgs = (prev: string[], current: EpisodeLine[], from: number, to: number) => {
    const added = current.slice(from, to + 1).flatMap((l) => (l.cg && visible(l) ? [l.cg] : []));
    return added.every((c) => prev.includes(c)) ? prev : [...new Set([...prev, ...added])];
  };

  // 배드엔딩 장면이 끝나면 발각 연출로
  // cgs: 방금 스킵으로 건너뛰어 아직 seenCgs에 반영되지 않은 일러스트까지 넣은 목록
  const finish = (cgs = seenCgs) => (badEnd ? setExposed(true) : onDone(affection, picks, statChanges, cgs));

  // 다음 대사로 (마지막 대사였으면 에피소드 종료)
  const proceed = () => {
    if (nextVisible(index + 1) !== -1) {
      setFeedback(null);
      next();
    } else {
      finish();
    }
  };

  // 타이핑 중이면 문장을 바로 다 보여주고, 아니면 다음 대사로 (선택지가 떠 있으면 무시)
  const advance = () => {
    if (popups.length > 0) {
      closePopup();
    } else if (blocked) {
      return;
    } else if (typing) {
      setTyped(text.length);
    } else if (waitingCg) {
      setCgSeenLine(line);
    } else if (!choosing) {
      proceed();
    }
  };

  // 다음 선택지까지 건너뜀 (더 없으면 에피소드 종료)
  const skip = () => {
    if (choosing || blocked) return;
    if (waitingCg) {
      setCgSeenLine(line);
      return;
    }
    const target = lines.findIndex((l, i) => i >= index && l.choices && visible(l));
    if (target === -1) {
      // 남은 대사의 위험도도 반영해서, 100에 닿으면 마지막 대사에서 들킴
      let last = lines.length - 1;
      while (last > index && !visible(lines[last])) last--;
      const total = badEnd || last === index ? 0 : moveTo(last, lines, true);
      if (caughtAt(total)) setTyped(Infinity);
      else finish(addCgs(seenCgs, lines, index + 1, last));
      return;
    }
    setFeedback(null);
    moveTo(target, lines, true);
    setTyped(Infinity);
  };

  // 호감도가 오르는 선택지 (고르면 호감도 효과음만 나게 클릭음·대사 출력음을 뺌)
  const raisesAffection = (choice: Choice) => !replay && Object.values(choice.affection).some((v) => v > 0);

  const choose = (choice: Choice) => {
    setChoiceIndex(0);
    setPicks((prev) => [...prev, line.choices!.indexOf(choice)]);
    // 에피소드를 끝내는 선택지면 남은 대사를 버림
    const current = [...lines.slice(0, index + 1), ...choice.reply, ...(choice.ends ? [] : lines.slice(index + 1))];
    setLines(current);
    // 바로 이어지는 대사는 출력음 없이 (이미 울린 것으로 기억)
    if (raisesAffection(choice)) spokenLine.current = current[index + 1] ?? null;
    gainAffection([choice.affection]);
    if (choice.stats && !replay) {
      setStatChanges((prev) => {
        const sum = { ...prev };
        for (const [key, value] of Object.entries(choice.stats!) as [StatKey, number][]) sum[key] = (sum[key] ?? 0) + value;
        return sum;
      });
    }
    next(current);
    setHistory([]);
  };

  // 이전 대사로 되돌림 (그 대사 이후에 오른 위험도·호감도도 함께 되돌리고, 문장은 다 나온 상태로)
  const canGoBack = history.length > 0 && !blocked && !badEnd;
  const goBack = () => {
    if (!canGoBack) return;
    const prev = history[history.length - 1];
    setHistory(history.slice(0, -1));
    setLines(prev.lines);
    setPicks(prev.picks);
    setIndex(prev.index);
    setAffection(prev.affection);
    setStatChanges(prev.statChanges);
    setRisk({ total: prev.riskTotal, last: null });
    setCgSeenLine(prev.cgSeenLine);
    setFeedback(null);
    setPopups([]);
    setAuto(false);
    setTyped(Infinity);
  };

  // 위험도가 100에 닿으면 그 대사를 다 보여주고 잠시 뒤 배드엔딩 장면(없으면 바로 발각 연출), 연출이 끝나면 엔딩으로
  useEffect(() => {
    if (!caught || typing || exposed || badEnd) return;
    const timer = setTimeout(() => {
      const badEnding = lines[index].badEnding ?? episode.badEnding;
      if (!badEnding) {
        setExposed(true);
        return;
      }
      // 남은 대사 대신 배드엔딩 장면으로 (배드엔딩 첫 대사가 CG를 따로 정하지 않았으면 떠 있던 CG는 지움)
      setBadEnd(true);
      const [first, ...rest] = badEnding;
      setLines((prev) => [...prev.slice(0, index + 1), first.cg === undefined ? { ...first, cg: null } : first, ...rest]);
      setIndex(index + 1);
      setTyped(0);
      setFeedback(null);
      setRisk((prev) => ({ ...prev, last: null }));
    }, EXPOSE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [caught, typing, exposed, badEnd, episode, index]);

  useEffect(() => {
    if (!exposed) return;
    const timer = setTimeout(() => onExposed?.(), EXPOSED_MS);
    return () => clearTimeout(timer);
  }, [exposed, onExposed]);

  // 자동 진행
  useEffect(() => {
    if (blocked || !auto || typing || voicePlaying || choosing || logOpen || settingsOpen) return;
    const timer = setTimeout(advance, AUTO_MS);
    return () => clearTimeout(timer);
  });

  // 'CG 보기'를 누르고 있다가 손을 떼면 (버튼이 숨은 사이 떼도) 다시 UI를 보여줌
  useEffect(() => {
    if (!peeking) return;
    const stop = () => setPeeking(false);
    const onKeyUp = (e: KeyboardEvent) => e.key.toLowerCase() === 'h' && stop();
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
    window.addEventListener('blur', stop);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
      window.removeEventListener('blur', stop);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [peeking]);
  const canPeek = choosing && !!cg;
  useEffect(() => {
    if (!canPeek) setPeeking(false);
  }, [canPeek]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // 설정 창은 Esc를 직접 받아 닫힘
      if (settingsOpen || blocked) return;
      // 스탯 팝업이 떠 있으면 Enter·Space·Esc로 닫기만 함 (뒤의 선택지가 골라지지 않게)
      if (popups.length > 0) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
          e.preventDefault();
          closePopup();
        }
        return;
      }
      // 선택지에서 H를 누르고 있으면 CG만 보기
      if (canPeek && e.key.toLowerCase() === 'h') {
        e.preventDefault();
        setPeeking(true);
        return;
      }
      if (logOpen) {
        if (e.key === 'Escape') setLogOpen(false);
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
        // 이전 대사로
        e.preventDefault();
        goBack();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        // 다시 보기에서는 ESC가 나가기
        if (onEndReplay) onEndReplay();
        else skip();
      } else if (choosing && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
        e.preventDefault();
        // 잠긴 선택지는 건너뛰고 다음으로
        const count = options!.length;
        const step = e.key === 'ArrowUp' ? count - 1 : 1;
        let i = selectedChoice;
        do i = (i + step) % count;
        while (!enabled(options![i]) && i !== selectedChoice);
        setChoiceIndex(i);
      } else if (choosing && e.key === 'Enter') {
        // 스페이스는 대사 넘기기용이라 연타하다 선택지가 골라지지 않게 Enter로만 선택
        e.preventDefault();
        if (enabled(options![selectedChoice])) choose(options![selectedChoice]);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        advance();
      } else if (choosing) {
        // 숫자 키로 선택
        const choice = options![Number(e.key) - 1];
        if (choice && enabled(choice)) choose(choice);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const [tag, ...labelRest] = label.split(' · ');
  const subtitle = labelRest.join(' · ');

  const feedbackItems = feedback ? (Object.entries(feedback) as [Heroine, number][]).filter(([, v]) => v !== 0) : [];

  return (
    <div
      className={peeking ? 'episode episode--peek' : 'episode'}
      onClick={advance}
      // 더블·트리플 클릭으로 단어/문단이 선택되는 것 방지
      onMouseDown={(e) => e.detail > 1 && e.preventDefault()}
    >
      {typeof shownBackground === 'string' ? (
        // 배경이 바뀌면 새로 그려서 페이드인
        <img key={shownBackground} className="episode__bg" src={shownBackground} alt="" aria-hidden />
      ) : (
        shownBackground
      )}

      {/* 일러스트(CG) 뒤에 까는 흐린 같은 그림 (CG 액자는 아래 에피소드 정보 다음에 그림) */}
      {cg && <img key={`backdrop-${cg}`} className="episode__cg-backdrop" src={cg} alt="" aria-hidden />}

      <div className="episode__cast" hidden={!!cg}>
        {shownCast.map(({ s, src, position, className }) => (
          <StandingImage key={s} src={src} className={className} position={position} ratios={portraitRatios} onRatio={rememberRatio} />
        ))}
      </div>

      {/* 대사창 뒤 하단 그림자: 위로 올린 스탠딩의 잘린 아랫부분을 가림 */}
      {!cg && <div className="episode__talk-shade" aria-hidden />}

      {(line.dim || poster) && <div className="episode__dim" aria-hidden />}

      {poster && (
        <div className="poster" aria-hidden>
          <div key={poster.image} className="poster__paper">
            <div className="poster__sheet" style={{ transform: posterTransform(poster.zoom) }}>
              <img className="poster__image" src={poster.image} alt="" />
            </div>
          </div>
        </div>
      )}

      {/* 위험도가 높으면 체력 경고처럼 화면 가장자리가 붉게 맥박침 */}
      {showRisk && risk.total >= RISK_WARN && <DangerWarning />}

      <div className="g-episode__menu" onClick={(e) => e.stopPropagation()}>
        {/* 에피소드 위험도 (100이면 정체 발각): 눈에 잘 띄게 설정 버튼 왼쪽에 따로 */}
        {showRisk && (
          <div className={risk.total >= RISK_WARN ? 'g-episode__risk g-episode__risk--high' : 'g-episode__risk'}>
            <span className="g-episode__risk-head">
              <span className="g-episode__risk-label">⚠ 위험도</span>
              <span className="g-episode__risk-value">
                <strong>{risk.total}</strong> / {RISK_LIMIT}
              </span>
            </span>
            <ProgressBar className="g-episode__risk-bar" value={risk.total} max={RISK_LIMIT} color={RISK_COLOR} />
          </div>
        )}
        <MenuButton icon="gear" label="설정" onClick={() => setSettingsOpen(true)} />
      </div>

      <div className="g-episode__status" onClick={(e) => e.stopPropagation()}>
        <Panel title={`EPISODE #${number}`} icon="book" extra={<span className="g-episode__tag">{tag}</span>}>
          <strong className="g-episode__title">{episode.title}</strong>
          {subtitle && <span className="g-episode__sub">{subtitle}</span>}
        </Panel>
      </div>

      {/* 일러스트(CG): 원본보다 크게 늘리지 않게 대사창 위에 액자로 띄우고, 남는 화면은 같은 그림을 흐리게 깔아 채움 (바뀌면 새로 그려서 등장)
          에피소드 정보 박스보다 뒤에 그려서 CG가 겹치면 CG가 앞에 보임 */}
      {cg && (
        <div className="episode__cg" aria-hidden>
          <img key={cg} className="episode__cg-img" src={cg} alt="" />
        </div>
      )}


      {/* 정신력으로 피한 위험은 가운데 팝업으로 알려서 여기엔 표시하지 않음 */}
      {(feedbackItems.length > 0 || (risk.last && !risk.last.avoided)) && (
        <div className="g-episode__affection">
          {risk.last &&
            !risk.last.avoided &&
            (risk.last.amount < 0 ? (
              <span className="g-episode__affection--down">💧 진정했다! 위험도 {risk.last.amount}</span>
            ) : (
              <span className="g-episode__affection--risk">⚠ 위험도 +{risk.last.amount}</span>
            ))}
          {feedbackItems.map(([key, value]) => (
            <span key={key} className={value > 0 ? 'g-episode__affection--up' : 'g-episode__affection--down'}>
              {value > 0 ? '♥' : '💔'} {SPEAKERS[key].name} 호감도 {value > 0 ? '+' : ''}
              {value}
            </span>
          ))}
        </div>
      )}

      {/* 스탯 덕분에 위기를 넘긴 팝업 (확인 버튼이나 화면 어디를 눌러도 닫힘) */}
      {popups.length > 0 && (
        <div
          className="g-episode__stat-popup"
          onClick={(e) => {
            e.stopPropagation();
            closePopup();
          }}
        >
          <StatPopupView key={popups[0]} kind={popups[0]} onClose={closePopup} />
        </div>
      )}

      {choosing && (
        <div className="g-episode__choices" onClick={(e) => e.stopPropagation()}>
          <Panel
            title="선택"
            icon="sparkle"
            extra={
              cg && (
                <button
                  type="button"
                  className="g-episode__peek"
                  title="누르고 있는 동안 CG만 보기 (H)"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    setPeeking(true);
                  }}
                  onContextMenu={(e) => e.preventDefault()}
                >
                  CG 보기
                </button>
              )
            }
          >
            <ul className="g-choices">
              {options!.map((choice, i) => (
                <li key={i}>
                  <ChoiceButton
                    number={i + 1}
                    selected={selectedChoice === i}
                    disabled={!enabled(choice)}
                    silent={raisesAffection(choice)}
                    onSelect={() => enabled(choice) && setChoiceIndex(i)}
                    onClick={() => choose(choice)}
                  >
                    {fill(choice.text)}
                    {!enabled(choice) && choice.lockedText && <span className="g-choice__locked">🔒 {choice.lockedText}</span>}
                  </ChoiceButton>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      )}

      {systemError && (
        <div className="sys-error">
          <div key={index} className="sys-error__window" role="alert">
            <div className="sys-error__title">⚠ SYSTEM ERROR</div>
            <p className="sys-error__text">
              {text.slice(0, typed)}
              <span className="sys-error__cursor" aria-hidden>_</span>
            </p>
          </div>
        </div>
      )}

      <TalkBox
        className="g-episode__talk"
        speaker={speakerName}
        player={line.speaker === 'player'}
        // 캐릭터면 이름표 앞에 얼굴 (이미지 없는 NPC는 이름만)
        face={
          line.speaker && (
            <span className={`g-talk__face face face--${line.speaker}`} style={{ backgroundImage: `url(${SPEAKERS[line.speaker].image})` }} aria-hidden />
          )
        }
        showNext={!typing && !choosing}
        controls={
          <div className="g-talk__controls" onClick={(e) => e.stopPropagation()}>
            <Button variant="ghost" onClick={goBack} disabled={!canGoBack} title="← / Backspace">
              <svg viewBox="0 0 10 10" aria-hidden>
                <path d="M8 1.5L3 5l5 3.5z" />
              </svg>
              이전
            </Button>
            <Button variant="ghost" active={auto} onClick={() => setAuto(!auto)}>
              <svg viewBox="0 0 10 10" aria-hidden>
                <path d="M2 1l7 4-7 4z" />
              </svg>
              자동
            </Button>
            <Button variant="ghost" data-sfx="page" onClick={() => setLogOpen(true)}>
              <svg viewBox="0 0 10 10" aria-hidden>
                <path d="M1 2h8v1.2H1zM1 4.4h8v1.2H1zM1 6.8h8V8H1z" />
              </svg>
              로그
            </Button>
            {onEndReplay ? (
              // 다시 보기에서는 스킵 대신 나가기 (진행에 영향이 없어 확인 없이 바로 나감)
              <Button variant="ghost" onClick={onEndReplay} title="ESC">
                <svg viewBox="0 0 10 10" aria-hidden>
                  <path d="M2 2l6 6M8 2l-6 6" stroke="currentColor" strokeWidth="1.6" fill="none" />
                </svg>
                나가기
              </Button>
            ) : (
              <Button variant="ghost" onClick={skip} disabled={choosing} title="ESC">
                <svg viewBox="0 0 10 10" aria-hidden>
                  <path d="M0 1.5l5 3.5-5 3.5zM5 1.5l5 3.5-5 3.5z" />
                </svg>
                스킵
              </Button>
            )}
          </div>
        }
      >
        {systemError ? '' : text.slice(0, typed)}
      </TalkBox>

      {exposed && (
        <div className="g-episode__exposed" role="alert" onClick={(e) => e.stopPropagation()}>
          <p className="g-episode__exposed-tag">RISK {RISK_LIMIT}</p>
          <p className="g-episode__exposed-title">정체가 들켰다...!</p>
        </div>
      )}

      {settingsOpen && (
        <SettingsModal
          volume={volume}
          onChangeVolume={setVolume}
          voiceVolume={voiceVolume}
          onChangeVoiceVolume={setVoiceVolume}
          textSpeed={textSpeed}
          onChangeTextSpeed={setTextSpeed}
          onExit={onExit}
          onClose={() => setSettingsOpen(false)}
        />
      )}

      {logOpen && (
        <Dialog title="로그" icon="book" onClose={() => setLogOpen(false)} closeOnBackdrop className="g-log">
          <ol className="g-log__list">
            {lines.slice(0, index + 1).map((l, i) => (
              <li key={i} className="g-log__item">
                {(l.speaker || l.name) && <span className="g-log__name">{l.speaker ? nameOf(l.speaker) : l.name}</span>}
                <p className={l.speaker || l.name ? 'g-log__text' : 'g-log__text g-log__text--narration'}>
                  {l.effect === 'system-error' && '[SYSTEM ERROR] '}
                  {fill(l.text)}
                </p>
              </li>
            ))}
          </ol>
        </Dialog>
      )}
    </div>
  );
}
