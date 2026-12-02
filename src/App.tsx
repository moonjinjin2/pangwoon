import { useEffect, useState } from 'react';
import StartPage from './pages/StartPage';
import MainPage from './pages/MainPage';
import IntroVideo from './components/IntroVideo';
import endingVideo from './img/ending.mp4';
import { hasMainEpisode } from './utils/episode';
import { START_GAME_DATE, getMonth, getNextWeekDate, isEpisodeDay } from './utils/gameDate';
import { DATE_KEY, PROGRESS_KEYS, canRevive, clearProgress, getCheckpointDate, load, loadJSON, remove, restoreCheckpoint, save } from './utils/storage';
import { DANGER_KINDS, INITIAL_STATS, isGameOver } from './components/StatsBox';
import LoadingScreen from './components/LoadingScreen';
import { CORE_IMAGES, useMinLoading, usePreload } from './utils/preload';

type Screen = 'start' | 'intro' | 'main' | 'ending';

// 12월 말일 에피소드가 마지막 (끝나면 엔딩 크레딧)
// 어떤 엔딩(해피·연애 실패·혼자)으로 끝나든, 혹은 날짜가 이미 그 뒤로 넘어가 있어도 다음 달로 가지 않고 크레딧
const FINALE_DATE = `${START_GAME_DATE.slice(0, 4)}-12-31`;
const isPastFinale = (date: string) => date > FINALE_DATE;

// 지금 보고 있는 화면 (탭을 닫으면 사라지므로 새로 접속하면 시작 화면, 새로고침하면 보던 화면 유지)
const SCREEN_KEY = 'screen';

function loadScreen(hasSave: boolean): Screen {
  try {
    const saved = sessionStorage.getItem(SCREEN_KEY);
    if (saved === 'main' && hasSave) return saved;
  } catch {
    // ignore
  }
  return 'start';
}

// 저장된 게임이 배드 엔딩 상태인지 (정체 발각 또는 체력 0)
function isSavedGameOver() {
  const stats = loadJSON(PROGRESS_KEYS.stats, INITIAL_STATS);
  return loadJSON(PROGRESS_KEYS.exposed, false) || DANGER_KINDS.some((kind) => isGameOver(kind, stats));
}

function Game() {
  // 저장된 게임이 있는지 (게임 날짜가 저장돼 있으면 이어하기 가능)
  const [hasSave, setHasSave] = useState(() => load(DATE_KEY) !== null);
  const [gameDate, setGameDate] = useState(() => load(DATE_KEY) ?? START_GAME_DATE);
  // 처음 접속하면 시작 화면부터 (저장된 게임이 있으면 이어하기로 메인 화면), 새로고침하면 보던 화면 그대로
  const [screen, setScreen] = useState<Screen>(() => loadScreen(hasSave));
  // 부활하면 메인 화면을 새로 그려 되돌린 진행 상황을 다시 불러옴
  const [mainKey, setMainKey] = useState(0);

  useEffect(() => {
    try {
      sessionStorage.setItem(SCREEN_KEY, screen);
    } catch {
      // 저장 실패 시 새로고침하면 시작 화면부터
    }
  }, [screen]);
  // 화면 전환 (out: 검은 화면으로 어두워진 뒤 fadeTo 화면으로, in: 다시 밝아짐)
  const [fade, setFade] = useState<'out' | 'in' | null>(null);
  const [fadeTo, setFadeTo] = useState<Screen>('main');

  const fadeToScreen = (next: Screen) => {
    if (fade) return;
    setFadeTo(next);
    setFade('out');
  };

  // 엔딩 크레딧은 다른 전환 중이어도 반드시 넘어감 (무시되면 날짜가 다음 달로 넘어갈 수 있음)
  const goToEnding = () => {
    setFadeTo('ending');
    setFade('out');
  };

  // 예전 버그로 12월 뒤(1월~)로 넘어가 저장된 게임은 이어하거나 새로고침하면 바로 엔딩 크레딧
  useEffect(() => {
    if (screen === 'main' && isPastFinale(gameDate)) setScreen('ending');
  }, [screen, gameDate]);

  // 오프닝 영상이 끝나거나 건너뛰면 메인 화면으로
  const handleIntroDone = () => fadeToScreen('main');

  const handleNewGame = () => {
    save(DATE_KEY, START_GAME_DATE);
    clearProgress();
    // 메인 화면에 처음 들어가면 가이드를 보여줌
    save(PROGRESS_KEYS.guidePending, 'true');
    setHasSave(true);
    setGameDate(START_GAME_DATE);
    // 오프닝은 영상으로
    setScreen('intro');
  };

  const handleFadeEnd = () => {
    if (fade === 'out') {
      setScreen(fadeTo);
      setFade('in');
    } else {
      setFade(null);
    }
  };

  const fadeOverlay = fade && <div className={`fade fade--${fade}`} onAnimationEnd={handleFadeEnd} />;

  // 진행 상황은 그대로 두고 시작 화면으로 (이어하기로 돌아올 수 있음)
  const handleExit = () => setScreen('start');

  // 엔딩 후 시작 화면으로. 부활할 수 있으면 진행 상황을 남겨 두고 시작 화면에서 부활할 수 있게 함
  // 부활할 수 없으면(첫 달 등) 게임이 끝나므로 진행 상황을 모두 지움 (이어하기 불가)
  const handleGameOver = () => {
    if (canRevive()) {
      setScreen('start');
      return;
    }
    clearProgress();
    remove(DATE_KEY);
    setHasSave(false);
    setGameDate(START_GAME_DATE);
    setScreen('start');
  };

  // 이번 달 1주차 체크포인트로 되돌리고 메인 화면으로 (부활 횟수 제한 없음)
  const handleRevive = () => {
    const date = restoreCheckpoint();
    if (!date) return;
    save(DATE_KEY, date);
    setGameDate(date);
    setMainKey((k) => k + 1);
    setScreen('main');
  };

  // 엔딩 크레딧으로 넘어가면 게임을 다 깬 것이라 진행 상황을 지움 (메인 화면이 내려간 뒤에 지워야 마지막 변화가 다시 저장되지 않음)
  useEffect(() => {
    if (screen !== 'ending') return;
    clearProgress();
    remove(DATE_KEY);
    setHasSave(false);
    setGameDate(START_GAME_DATE);
  }, [screen]);

  // 엔딩 크레딧이 끝나거나 건너뛰면 시작 화면으로
  const handleEndingDone = () => fadeToScreen('start');

  const handleProceed = () => {
    // 마지막 달 에피소드를 마치면(또는 이미 그 뒤라면) 다음 달로 넘어가지 않고 엔딩 크레딧
    if (gameDate >= FINALE_DATE) {
      goToEnding();
      return;
    }
    let next = getNextWeekDate(gameDate);
    // 메인 에피소드가 없는 달은 말일을 건너뛰고 다음 달로
    if (isEpisodeDay(next) && !hasMainEpisode(getMonth(next))) next = getNextWeekDate(next);
    if (isPastFinale(next)) {
      goToEnding();
      return;
    }
    save(DATE_KEY, next);
    setGameDate(next);
  };

  let page;
  if (screen === 'start') {
    // 배드 엔딩 상태로 저장돼 있고 부활할 수 있으면 이어하기 대신 부활하기
    const checkpointDate = hasSave && isSavedGameOver() && canRevive() ? getCheckpointDate() : null;
    page = (
      <StartPage
        onNewGame={handleNewGame}
        onContinue={hasSave ? () => setScreen('main') : undefined}
        revive={
          checkpointDate
            ? { month: Number(checkpointDate.split('-')[1]), onRevive: handleRevive }
            : undefined
        }
      />
    );
  } else if (screen === 'intro') page = <IntroVideo onDone={handleIntroDone} />;
  else if (screen === 'ending') page = <IntroVideo key="ending" src={endingVideo} onDone={handleEndingDone} />;
  else
    page = (
      <MainPage
        key={mainKey}
        gameDate={gameDate}
        onExit={handleExit}
        onGameOver={handleGameOver}
        onRevive={handleRevive}
        onProceed={handleProceed}
      />
    );

  return (
    <>
      {page}
      {fadeOverlay}
    </>
  );
}

// 로딩 화면을 최소 2초 보여주고, 다 차면 잠깐 머문 뒤 0.5초 동안 서서히 사라지게 함
const MIN_LOADING_MS = 2000;
const LOADING_FADE_MS = 500;

export default function App() {
  // 화면을 옮길 때 이미지가 깨져 보이지 않게 처음에 모두 불러옴
  const { done, progress } = usePreload(CORE_IMAGES);
  const loading = useMinLoading(done, progress, MIN_LOADING_MS, LOADING_FADE_MS);
  // 이미지를 다 불러오면 게임 화면을 로딩 화면 뒤에 미리 깔아 둠
  return (
    <>
      {done && <Game />}
      {!loading.gone && <LoadingScreen progress={loading.progress} leaving={loading.leaving} />}
    </>
  );
}
