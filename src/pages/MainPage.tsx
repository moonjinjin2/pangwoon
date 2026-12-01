import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import backgroundImg from '../img/background/room.png';
import hayeongImg from '../img/character/hayeong/hayeong_main.png';
import MonthPlan, { type Activity } from '../components/MonthPlan';
import Backdrop from '../components/Backdrop';
import { ActivityResult, ActivityScene } from '../components/Activity';
import AffectionBox, { GIFT_AFFECTION, GIFT_PRICE, MAX_AFFECTION } from '../components/AffectionBox';
import EpisodeScene from '../components/EpisodeScene';
import FundsAlert from '../components/FundsAlert';
import GuideTour from '../components/GuideTour';
import Icon from '../components/Icon';
import StatsBox, { DANGER_KINDS, INITIAL_STATS, clampStats, isDanger, isGameOver, type DangerKind, type EndingKind, type StatKey } from '../components/StatsBox';
import DangerWarning, { DangerAlert } from '../components/DangerWarning';
import BadEnding from '../components/BadEnding';
import SettingsModal from '../components/SettingsModal';
import TopMenu from '../components/TopMenu';
import WeekCard from '../components/WeekCard';
import HexButton from '../components/ui/HexButton';
import TalkBox from '../components/ui/TalkBox';
import CollectionPage from './CollectionPage';
import DevEpisodePage from './DevEpisodePage';
import ShopPage from './ShopPage';
import { playSound } from '../utils/sfx';
import { MAIN_GUIDE } from '../utils/guide';
import { DEFAULT_MAIN_LINE, getNextMainLine } from '../utils/mainTalk';
import { MAIN_BGM, useBgm } from '../utils/bgm';
import { ACTIVITIES, getLockedWeek, getWeekCost, getWeekResult, rollDays, type Effect, type Grade } from '../utils/activity';
import type { Item } from '../utils/gacha';
import { HEROINES, PLAYER_NAME, cgName, getEpisode, hasMainEpisode, type Affection, type Heroine } from '../utils/episode';
import { getWeekIndex, isEpisodeDay } from '../utils/gameDate';
import { DEFAULT_TEXT_SPEED, PROGRESS_KEYS, SETTINGS_KEYS, canRevive, getCheckpointDate, getNextEpisodeNumber, saveCheckpoint, markCollected, saveChoices, saveEpisodeAffection, saveSeenCgs, unlockCgs, useStoredState } from '../utils/storage';

interface Props {
  gameDate: string;
  // 설정의 게임 종료: 시작 화면으로
  onExit: () => void;
  // 엔딩 후 처음으로: 시작 화면으로 (부활할 수 있으면 시작 화면에서 부활 가능, 없으면 진행 상황을 지움)
  onGameOver: () => void;
  // 엔딩 후 부활: 이번 달 1주차 체크포인트로 되돌림
  onRevive: () => void;
  onProceed?: () => void;
}

const initialPlans: Activity[] = ['job', 'rest', 'job', 'tanning'];

// 시작 자금
const START_COINS = 0;

const initialAffection: Affection = { minji: 0, siyeong: 0, emily: 0 };

const initialDangerWarned: Record<DangerKind, boolean> = { health: false };

// 호감도는 비공개, 골드를 내야 볼 수 있음

export default function MainPage({ gameDate, onExit, onGameOver, onRevive, onProceed }: Props) {
  // 진행 상황은 새로고침해도 유지되도록 저장
  const [storedPlans, setPlans] = useStoredState(PROGRESS_KEYS.plans, initialPlans);
  // 예전 저장에 지금은 없는 활동(공부·쉬기 등)이 남아 있으면 그 주는 기본 활동으로
  // 채혈은 한 달에 한 주만: 예전 저장에 여러 주가 잡혀 있으면 첫 주만 남김
  const plans = storedPlans.map((plan, i) => {
    if (!(plan in ACTIVITIES)) return initialPlans[i];
    const lockedWeek = getLockedWeek(storedPlans, i, plan);
    return lockedWeek !== null && lockedWeek < i ? initialPlans[i] : plan;
  });
  const [stats, setStats] = useStoredState(PROGRESS_KEYS.stats, INITIAL_STATS);
  const [coins, setCoins] = useStoredState(PROGRESS_KEYS.coins, START_COINS);
  // 에피소드 위험도가 100에 닿아 정체가 들킴 (배드 엔딩)
  const [exposed, setExposed] = useStoredState(PROGRESS_KEYS.exposed, false);
  // 이번 주 활동 비용이 모자라 진행하지 못할 때 띄우는 알림
  const [fundsAlert, setFundsAlert] = useState(false);
  const [affection, setAffection] = useStoredState(PROGRESS_KEYS.affection, initialAffection);
  const [playing, setPlaying] = useState(false);
  // 활동 움짤이 끝나면 메인 화면으로 돌아와 결과창 표시
  const [showResult, setShowResult] = useState(false);
  // 이번 주차 5일치 성공/실패 (진행하기 누를 때 정함)
  const [days, setDays] = useState<Grade[]>([]);
  const [shopOpen, setShopOpen] = useState(false);
  // 프롤로그 직후 첫 방문 가이드 (끝까지 보거나 건너뛰면 다시 안 뜸, 설정에서 다시 보기)
  const [guideOpen, setGuideOpen] = useStoredState(PROGRESS_KEYS.guidePending, false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  // 본 데이트를 다시 보는 데이트 앨범
  // 스탯이 경고 수치에 닿은 걸 이미 알렸는지 (벗어났다 다시 닿으면 또 알림)
  const [dangerWarned, setDangerWarned] = useStoredState(PROGRESS_KEYS.dangerWarned, initialDangerWarned);
  const [dangerAlert, setDangerAlert] = useState<DangerKind | null>(null);
  const [devMode, setDevMode] = useStoredState(SETTINGS_KEYS.devMode, false);
  // 개발자 모드: 에피소드를 골라 바로 보는 테스트 화면
  const [devEpisodesOpen, setDevEpisodesOpen] = useState(false);
  const [volume, setVolume] = useStoredState(SETTINGS_KEYS.bgmVolume, 30);
  const [voiceVolume, setVoiceVolume] = useStoredState(SETTINGS_KEYS.voiceVolume, 80);
  const [textSpeed, setTextSpeed] = useStoredState(SETTINGS_KEYS.textSpeed, DEFAULT_TEXT_SPEED);

  const week = getWeekIndex(gameDate);
  const month = Number(gameDate.split('-')[1]);
  // 말일은 메인 에피소드 날 (메인 에피소드가 없는 달은 말일을 건너뛰지만, 이미 말일에 저장된 경우 평소처럼)
  const episodeDay = isEpisodeDay(gameDate) && hasMainEpisode(month);

  // 대화창을 누르면 지금 상황에 맞는 추천·혼잣말로 바뀜
  // 처음 들어왔을 때는 기본 대사, 활동·에피소드를 마치고 날짜가 넘어가면 바뀐 상황에 맞는 혼잣말로 자동으로 바뀜
  const [talkLine, setTalkLine] = useState(DEFAULT_MAIN_LINE);
  const nextTalk = () => setTalkLine((current) => getNextMainLine({ stats, affection, coins, plans, week, month, episodeDay }, current));
  const talkDate = useRef(gameDate);
  useEffect(() => {
    if (talkDate.current === gameDate) return;
    talkDate.current = gameDate;
    nextTalk();
  }, [gameDate]);

  const changePlan = (week: number, activity: Activity) => {
    setPlans((prev) => prev.map((p, i) => (i === week ? activity : p)));
  };

  const finishActivity = useCallback(() => {
    setPlaying(false);
    setShowResult(true);
  }, []);

  // 결과창 확인 시 이번 주차 활동 결과를 반영하고 다음 주로 넘어감
  // 스탯·자금 변화량 반영 (스탯은 각자의 범위 안으로)
  const applyEffect = ({ coins: coinChange = 0, ...statChanges }: Effect) => {
    setStats((prev) => {
      const next = { ...prev };
      for (const [key, value] of Object.entries(statChanges) as [StatKey, number][]) {
        next[key] = (next[key] ?? 0) + value;
      }
      return clampStats(next);
    });
    setCoins((prev) => prev + coinChange);
  };

  const finishWeek = () => {
    applyEffect(getWeekResult(plans[week], days));
    setShowResult(false);
    onProceed?.();
  };

  // 에피소드를 끝까지 보면 컬렉션에 기록하고 선택지 호감도를 반영
  const completeEpisode = (number: number, id: string, changes: Partial<Affection>, picks?: number[], cgs?: string[]) => {
    markCollected(number, id, gameDate);
    if (picks) saveChoices(id, picks);
    if (cgs) {
      saveSeenCgs(id, cgs);
      unlockCgs(cgs.flatMap((url) => cgName(url) ?? []));
    }
    saveEpisodeAffection(id, changes);
    setAffection((prev) => {
      const next = { ...prev };
      for (const key of HEROINES) {
        next[key] = Math.max(0, Math.min(MAX_AFFECTION, next[key] + (changes[key] ?? 0)));
      }
      return next;
    });
  };

  // 말일 에피소드가 끝나면 선택지 스탯 변화를 반영하고 다음 달로
  const finishEpisode = (changes: Partial<Affection>, picks?: number[], statChanges?: Effect, cgs?: string[]) => {
    completeEpisode(getNextEpisodeNumber(), getEpisode(month).id, changes, picks, cgs);
    if (statChanges) applyEffect(statChanges);
    setPlaying(false);
    onProceed?.();
  };

  // 상점에서 아이템을 사용하면 스탯과 (선물 세트는) 히로인 호감도를 올림
  const applyItems = (items: Item[]) => {
    for (const item of items) applyEffect(item.stats);
    setAffection((prev) => {
      const next = { ...prev };
      for (const { gift } of items) {
        if (gift) next[gift.heroine] = Math.min(MAX_AFFECTION, next[gift.heroine] + gift.affection);
      }
      return next;
    });
  };

  // 에피소드에서 들키면 정체 발각, 체력 0이면 사망 엔딩
  const ending: EndingKind | null = exposed ? 'exposed' : (DANGER_KINDS.find((kind) => isGameOver(kind, stats)) ?? null);
  const healthDanger = isDanger('health', stats);

  // 매달 1주차(1일)가 되면 진행 상황을 체크포인트로 저장 (배드 엔딩 후 부활하면 여기로 돌아옴)
  // 위의 저장 훅들이 이번 변화를 먼저 저장한 뒤에 실행되도록 그 아래에 둠
  // 이미 죽은 상태로 다음 달이 됐으면 저장하지 않아서 지난 체크포인트로 돌아감
  useEffect(() => {
    if (gameDate.endsWith('-01') && !ending && getCheckpointDate() !== gameDate) saveCheckpoint(gameDate);
  }, [gameDate, ending]);

  // 들키면 에피소드를 닫고 바로 엔딩
  const expose = useCallback(() => {
    setExposed(true);
    setPlaying(false);
  }, [setExposed]);

  // 활동·장면·결과창이 끝나 메인 화면으로 돌아온 뒤에 경고·엔딩을 띄움
  const busy = playing || showResult;

  // 메인 화면 배경음악 (에피소드를 보는 동안은 에피소드 곡으로 바뀌고, 엔딩 화면에서는 멈춤)
  useBgm(ending && !busy ? null : MAIN_BGM);

  useEffect(() => {
    const danger: Record<DangerKind, boolean> = { health: healthDanger };
    // 경고 수치에서 벗어난 스탯은 다시 닿으면 또 알림
    const recovered = DANGER_KINDS.filter((kind) => dangerWarned[kind] && !danger[kind]);
    if (recovered.length > 0) {
      setDangerWarned((prev) => ({ ...prev, ...Object.fromEntries(recovered.map((kind) => [kind, false])) }));
      return;
    }
    if (ending || busy || dangerAlert) return;
    const next = DANGER_KINDS.find((kind) => danger[kind] && !dangerWarned[kind]);
    if (!next) return;
    setDangerWarned((prev) => ({ ...prev, [next]: true }));
    setDangerAlert(next);
  }, [healthDanger, ending, busy, dangerAlert, dangerWarned, setDangerWarned]);

  const proceed = () => {
    if (!episodeDay) {
      if (coins < getWeekCost(plans[week])) {
        setFundsAlert(true);
        return;
      }
      setDays(rollDays());
    }
    setPlaying(true);
  };

  const giveGift = (heroine: Heroine) => {
    if (coins < GIFT_PRICE || affection[heroine] >= MAX_AFFECTION) return;
    setCoins(coins - GIFT_PRICE);
    setAffection({ ...affection, [heroine]: Math.min(MAX_AFFECTION, affection[heroine] + GIFT_AFFECTION) });
    playSound('likability');
  };

  return (
    <div className="main">
      <Backdrop src={backgroundImg} />
      {/* 밝은 배경 위에 어두운 막을 덮어 고딕풍 HUD가 잘 보이게 */}
      <div className="main__shade" aria-hidden />
      {/* 체력 경고 심장 소리는 메인 화면에서만 (에피소드·활동·상점·앨범 화면으로 넘어가면 멈춤) */}
      {healthDanger && <DangerWarning sound={!playing && !devEpisodesOpen && !shopOpen && !collectionOpen} />}
      <div className="main__left">
        <div className="school">
          <span className="school__crest">
            <Icon name="crest" />
          </span>
          <span className="school__text">
            <strong className="school__name">{PLAYER_NAME}</strong>
            <span className="school__en">PANGWOON UNIVERSITY</span>
          </span>
        </div>
        <WeekCard gameDate={gameDate} />
        <MonthPlan gameDate={gameDate} plans={plans} onChangePlan={changePlan} />
      </div>
      <img className="main__hero" src={hayeongImg} alt="하영" />
      <TopMenu
        coins={coins}
        onShop={() => setShopOpen(true)}
        onCollection={() => setCollectionOpen(true)}
        onSettings={() => setSettingsOpen(true)}
      />
      <div className="main__right">
        <StatsBox stats={stats} />
        <AffectionBox affection={affection} coins={coins} onGift={giveGift} />
      </div>
      {/* 하단: 대화창 + 행동 선택 창 */}
      <div className="main__bottom">
        <div
          className="main__talk"
          role="button"
          tabIndex={0}
          aria-label="하영의 혼잣말 듣기"
          onClick={nextTalk}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              nextTalk();
            }
          }}
        >
          <TalkBox speaker={PLAYER_NAME}>{talkLine}</TalkBox>
        </div>
        <div className="main__action">
          <ActionBox
            onProceed={proceed}
            // 말일 에피소드 날 안내
            notice={
              episodeDay ? (
                <>
                  <Icon name="sparkle" />
                  메인 에피소드 발생!
                </>
              ) : undefined
            }
          />
        </div>
      </div>
      {playing &&
        (episodeDay ? (
          <EpisodeScene
            label={`${month}월 에피소드`}
            episode={getEpisode(month)}
            number={getNextEpisodeNumber()}
            date={gameDate}
            stats={stats}
            affection={affection}
            onExposed={expose}
            onDone={finishEpisode}
            onExit={onExit}
          />
        ) : (
          <ActivityScene weekLabel={`${month}월 ${week + 1}주`} activity={plans[week]} days={days} onFinish={finishActivity} />
        ))}
      {showResult && <ActivityResult activity={plans[week]} days={days} onConfirm={finishWeek} />}
      {fundsAlert && (
        <FundsAlert activity={plans[week]} cost={getWeekCost(plans[week])} coins={coins} onClose={() => setFundsAlert(false)} />
      )}
      {shopOpen && (
        <ShopPage
          coins={coins}
          stats={stats}
          onSpend={(amount) => setCoins((prev) => prev - amount)}
          onUseItems={applyItems}
          onClose={() => setShopOpen(false)}
        />
      )}
      {devEpisodesOpen && (
        <DevEpisodePage gameDate={gameDate} onClose={() => setDevEpisodesOpen(false)} />
      )}
      {collectionOpen && <CollectionPage onClose={() => setCollectionOpen(false)} />}
      {guideOpen && <GuideTour steps={MAIN_GUIDE} onClose={() => setGuideOpen(false)} />}
      {dangerAlert && !ending && <DangerAlert kind={dangerAlert} stats={stats} onClose={() => setDangerAlert(null)} />}
      {ending && !busy && (
        <BadEnding
          kind={ending}
          gameDate={gameDate}
          canRevive={canRevive()}
          onRevive={onRevive}
          onRestart={onGameOver}
        />
      )}
      {settingsOpen && (
        <SettingsModal
          volume={volume}
          onChangeVolume={setVolume}
          voiceVolume={voiceVolume}
          onChangeVoiceVolume={setVoiceVolume}
          textSpeed={textSpeed}
          onChangeTextSpeed={setTextSpeed}
          devMode={devMode}
          onChangeDevMode={setDevMode}
          onOpenDevEpisodes={() => {
            setSettingsOpen(false);
            setDevEpisodesOpen(true);
          }}
          onOpenGuide={() => {
            setSettingsOpen(false);
            setGuideOpen(true);
          }}
          onExit={onExit}
          onClose={() => setSettingsOpen(false)}
        />
      )}
    </div>
  );
}

interface ActionBoxProps {
  onProceed: () => void;
  // 일정 진행 버튼 위에 띄우는 말풍선 (이벤트·에피소드 날 안내)
  notice?: ReactNode;
}

// 일정 진행 버튼 (클릭으로만 실행, 단축키 없음)
function ActionBox({ onProceed, notice }: ActionBoxProps) {
  return (
    <div className="g-actions">
      <div className="g-actions__item">
        {notice && <span className="main__bubble">{notice}</span>}
        <HexButton icon="calendar" label="진행하기" selected sfx="confirm" onClick={onProceed} />
      </div>
    </div>
  );
}
