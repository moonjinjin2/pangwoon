import { useEffect, useState } from 'react';
import backgroundImg from '../img/background/intro.png';
import Backdrop from '../components/Backdrop';
import ChoiceButton from '../components/ui/ChoiceButton';
import GalleryPage from './GalleryPage';
import petalVideo from '../img/fall_pental.mp4';
import { useDefaultSfxVolume } from '../utils/sfx';
import { enterFullscreenOnTouch } from '../utils/fullscreen';

const PETAL_VIDEO_START = 5; // 벚꽃 영상 시작 지점(초)

interface Props {
  onNewGame: () => void;
  // 저장된 진행 상황이 없으면 이어하기를 막음
  onContinue?: () => void;
  // 배드 엔딩 상태로 저장돼 있으면 이어하기 대신 부활하기 (돌아갈 달)
  revive?: { month: number; onRevive: () => void };
}

export default function StartPage({ onNewGame, onContinue, revive }: Props) {
  // 시작 화면에서는 음량을 조절할 수 없으므로 버튼 클릭 소리는 기본 설정값으로
  useDefaultSfxVolume();

  // 저장된 게임이 있는데 새로 시작하려 하면 진행 상황이 지워진다고 한 번 더 확인
  const [confirming, setConfirming] = useState(false);
  // 이어할 게임이 있으면 이어하기를 먼저 강조
  const [selected, setSelected] = useState(onContinue ? 1 : 0);
  // 본 일러스트를 모아 보는 갤러리
  const [galleryOpen, setGalleryOpen] = useState(false);

  const openConfirm = () => {
    setConfirming(true);
    setSelected(1);
  };
  const closeConfirm = () => {
    setConfirming(false);
    setSelected(0);
  };

  const items = confirming
    ? [
      { label: '새로 입학', onSelect: onNewGame },
      { label: '취소', onSelect: closeConfirm },
    ]
    : [
      { label: '새로 입학하기', onSelect: onContinue ? openConfirm : onNewGame },
      revive
        ? { label: `${revive.month}월로 부활`, onSelect: revive.onRevive }
        : { label: '이어하기', onSelect: onContinue },
      { label: '갤러리', onSelect: () => setGalleryOpen(true) },
    ];
  const enabled = items.map(({ onSelect }) => !!onSelect);

  // 방향키로 고르고 Enter로 실행 (막힌 항목은 건너뜀)
  useEffect(() => {
    const move = (step: number) => {
      setSelected((prev) => {
        let next = prev;
        do next = (next + step + items.length) % items.length;
        while (!enabled[next]);
        return next;
      });
    };
    const onKeyDown = (e: KeyboardEvent) => {
      // 갤러리가 열려 있으면 메뉴는 키를 받지 않음
      if (galleryOpen) return;
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        move(-1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        move(1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        items[selected].onSelect?.();
      } else if (e.key === 'Escape' && confirming) {
        e.preventDefault();
        closeConfirm();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="start">
      <Backdrop src={backgroundImg} />
      {/* 앞부분은 꽃잎이 덜 차 있어서 시작 지점부터 재생하고, 반복할 때도 그 지점으로 돌아감 */}
      <video
        className="start__petal-video"
        src={`${petalVideo}#t=${PETAL_VIDEO_START}`}
        autoPlay
        muted
        playsInline
        aria-hidden
        onEnded={(e) => {
          e.currentTarget.currentTime = PETAL_VIDEO_START;
          e.currentTarget.play();
        }}
      />
      <div className="start__panel">
        <h1 className="start__title">
          <span>
            야(<em className="start__title-accent">夜</em>)행성
          </span>
          <span>특별전형</span>
        </h1>
        {confirming && (
          <p className="start__confirm">
            저장된 진행 상황이 사라져요.
            <br />
            새로 입학할까요?
          </p>
        )}
        <ul className={confirming ? 'g-choices start__menu start__menu--confirm' : 'g-choices start__menu'}>
          {items.map(({ label, onSelect }, i) => (
            <li key={label}>
              <ChoiceButton
                selected={selected === i}
                disabled={!onSelect}
                onSelect={() => setSelected(i)}
                onClick={
                  onSelect &&
                  (() => {
                    // 폰에서는 시작할 때 전체 화면으로 (주소창이 화면을 가리지 않게)
                    enterFullscreenOnTouch();
                    onSelect();
                  })
                }
              >
                {label}
              </ChoiceButton>
            </li>
          ))}
        </ul>
      </div>
      {galleryOpen && <GalleryPage onClose={() => setGalleryOpen(false)} />}
    </div>
  );
}
