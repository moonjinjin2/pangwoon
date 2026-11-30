import { useEffect, useState } from 'react';
import { PLAYER_NAME } from '../utils/episode';
import { formatFullDate } from '../utils/gameDate';
import { usePlayOnce } from '../utils/sfx';
import type { EndingKind } from './StatsBox';
import ChoiceButton from './ui/ChoiceButton';
import healthCg from '../img/cg/BAD_01_체력0.png';
import exposedCg from '../img/cg/BAD_02_위험도100.png';

interface Props {
  // health: 건강 악화(체력 0), exposed: 정체 발각(에피소드 위험도 100)
  kind: EndingKind;
  gameDate: string;
  // 부활할 수 있는지 (없으면 부활 버튼 없이 처음으로만)
  canRevive: boolean;
  // 이번 달 1주차로 돌아감
  onRevive: () => void;
  onRestart: () => void;
}

const ENDINGS: Record<EndingKind, { title: string; cg: string; story: (name: string) => string[] }> = {
  health: {
    title: '건강 악화',
    cg: healthCg,
    story: (name) => ['몸을 돌보지 않고 버텨온 나날들.', '바닥난 체력은 결국 한계를 넘었고,', `${name}은 병상에서 다시 일어나지 못했다...`],
  },
  exposed: {
    title: '정체 발각',
    cg: exposedCg,
    story: (name) => ['끝까지 숨겨왔던 비밀.', '드러난 송곳니와 붉게 빛나는 눈동자 앞에서,', `${name}의 평범한 대학 생활은 그날로 끝이 났다...`],
  },
};

// 연출 단계: 붉게 번쩍 → 심전도가 멈춤 → 화면이 어두워지며 엔딩 문구 → 처음으로 버튼
const PHASE_TIMES = [1600, 3000, 4600];

// 체력이 0이 되거나 정체가 들키면 보는 배드 엔딩 (게임 끝)
export default function BadEnding({ kind, gameDate, canRevive, onRevive, onRestart }: Props) {
  const [phase, setPhase] = useState(0);
  const month = Number(gameDate.split('-')[1]);
  // 부활할 수 있으면 부활하기 / 타이틀로, 없으면 처음으로 (진행 상황이 지워짐)
  const buttons = [
    ...(canRevive
      ? [{ label: '부활하기', sub: `${month}월 1주차로`, onClick: onRevive }]
      : []),
    { label: canRevive ? '타이틀로' : '처음으로', sub: undefined, onClick: onRestart },
  ];
  const [selected, setSelected] = useState(0);
  const done = phase >= 3;
  const { title, cg, story } = ENDINGS[kind];

  // 숨이 죽어가는 소리
  usePlayOnce('dead');

  useEffect(() => {
    const timers = PHASE_TIMES.map((ms, i) => window.setTimeout(() => setPhase((p) => Math.max(p, i + 1)), ms));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!done) return;
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected((prev) => (prev + 1) % buttons.length);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!e.repeat) buttons[selected]?.onClick();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className={`bad-ending bad-ending--${phase}`} role="dialog" aria-modal aria-label={`${title} 엔딩`}>
      {/* 심전도가 멈춘 뒤 엔딩 일러스트가 떠오름 */}
      <div className="bad-ending__cg" style={{ backgroundImage: `url(${cg})` }} aria-hidden />
      <div className="bad-ending__flash" aria-hidden />
      {/* 뛰던 심전도가 일직선으로 */}
      <svg className="bad-ending__ecg" viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden>
        <path className="bad-ending__beat" d="M0 50h120l15-30 20 70 20-80 15 40h110l15-30 20 70 20-80 15 40h230" />
        <path className="bad-ending__flat" d="M0 50h600" />
      </svg>
      <div className="bad-ending__text">
        <p className="bad-ending__tag">BAD ENDING</p>
        <h2 className="bad-ending__title">{title}</h2>
        <p className="bad-ending__date">{formatFullDate(gameDate)}</p>
        <p className="bad-ending__story">
          {story(PLAYER_NAME).map((line, i) => (
            <span key={i}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </p>
        {/* 시작 화면 메뉴와 같은 모양 (위아래로, 고른 줄이 붉게 빛나며 양옆 장식선) */}
        <ul className="g-choices start__menu bad-ending__menu">
          {buttons.map(({ label, sub, onClick }, i) => (
            <li key={label}>
              <ChoiceButton selected={selected === i} disabled={!done} onSelect={() => setSelected(i)} onClick={onClick}>
                {label}
                {sub && <small className="bad-ending__menu-sub">{sub}</small>}
              </ChoiceButton>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
