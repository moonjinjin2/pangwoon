import { useEffect, useState } from 'react';
import introVideo from '../img/intro.mp4';
import { useDefaultSfxVolume } from '../utils/sfx';
import Icon from './Icon';

// 인트로 화면에서는 음량을 조절할 수 없으므로, 저장된 설정과 상관없이 기본 설정값(배경음악 기본 50)으로 재생
const INTRO_VOLUME = 50;

interface Props {
  // 재생할 영상 (기본은 오프닝 영상, 엔딩 크레딧에도 같이 씀)
  src?: string;
  onDone: () => void;
}

// 처음 입학할 때 보는 오프닝 영상 (텍스트 프롤로그 대신). 끝나거나 건너뛰면 onDone
export default function IntroVideo({ src = introVideo, onDone }: Props) {
  // 건너뛰기 버튼 클릭 소리도 기본 설정값으로
  useDefaultSfxVolume();
  // 인트로 영상만 음소거 (설정 음량에는 영향 없음)
  const [muted, setMuted] = useState(false);

  // Esc로 건너뜀
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onDone();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onDone]);

  return (
    <div className="intro-video">
      <video
        className="intro-video__player"
        src={src}
        autoPlay
        playsInline
        muted={muted}
        ref={(el) => {
          if (el) el.volume = INTRO_VOLUME / 100;
        }}
        onEnded={onDone}
        // 못 불러오면 멈춰 있지 않고 바로 넘어감
        onError={onDone}
      />
      <button
        type="button"
        className="intro-video__mute"
        aria-label={muted ? '소리 켜기' : '음소거'}
        aria-pressed={muted}
        onClick={() => setMuted((m) => !m)}
      >
        <Icon name={muted ? 'volumeOff' : 'volume'} />
      </button>
      <button type="button" className="intro-video__skip" onClick={onDone}>
        건너뛰기 ▸
      </button>
    </div>
  );
}
