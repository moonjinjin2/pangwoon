import { useEffect, useRef, type ReactElement } from 'react';

// 스탯(위장도·정신력·매력) 덕분에 위기를 넘겼을 때 화면 가운데 띄우는 팝업
// 진한 자주색 판 + 로즈골드 두 줄 테두리 + 네 모서리 덩굴 장식 + 위쪽 문장(紋章) + 확인 버튼
export type StatPopupKind = 'disguise' | 'mental' | 'charm';

const CONTENT: Record<StatPopupKind, { title: string; lines: [string, string] }> = {
  disguise: { title: '위장도', lines: ['내 향을 조금 감췄다.', '뱀파이어들이 눈치채진 못했겠지…?'] },
  mental: { title: '정신력', lines: ['정신력으로 간신히 버텼다.', '다음에도 버틸 수 있을까…?'] },
  charm: { title: '매력', lines: ['내 매력이 통했나 보다.', '나를 보는 눈빛이 달라진 것 같은데?'] },
};

// 로즈골드 금속 그라데이션 (SVG마다 id가 겹치지 않게 접두어를 붙임)
function Metal({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#f8e4c6" />
      <stop offset=".35" stopColor="#d9a77c" />
      <stop offset=".65" stopColor="#8a5a3a" />
      <stop offset="1" stopColor="#e6bf94" />
    </linearGradient>
  );
}

// 네 꼭짓점 별빛 (위·아래 가운데, 버튼 양옆에 씀)
function Sparkle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden>
      <defs>
        <Metal id="sp-metal" />
      </defs>
      <path d="M20 0C21.5 13 27 18.5 40 20 27 21.5 21.5 27 20 40 18.5 27 13 21.5 0 20 13 18.5 18.5 13 20 0Z" fill="url(#sp-metal)" />
    </svg>
  );
}

// 모서리 덩굴 장식 (왼쪽 위 기준, 나머지는 CSS로 뒤집음)
function Corner({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) {
  return (
    <svg className={`stat-popup__corner stat-popup__corner--${pos}`} viewBox="0 0 80 80" aria-hidden>
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M6 74V20Q6 6 20 6h54" strokeWidth="1.6" />
        <path d="M14 20c10 0 16 6 16 14 0 6-5 9-9 7-3-2-2-6 1-6" strokeWidth="1.5" />
        <path d="M20 14c0-8 6-12 13-11M14 20c-8 0-12 6-11 13" strokeWidth="1.2" />
        <path d="M30 34c6 6 14 8 22 6M34 30c6-6 8-14 6-22" strokeWidth="1.2" opacity=".8" />
      </g>
      <g fill="currentColor">
        <path d="M44 40c4-4 9-4 12-1-4 3-8 4-12 1Z" />
        <path d="M40 44c-4 4-4 9-1 12 3-4 4-8 1-12Z" />
        <circle cx="20" cy="20" r="2.4" />
      </g>
    </svg>
  );
}

// 금빛 잎사귀 가지 (왼쪽 기준, 오른쪽은 뒤집음)
function Laurel({ flip = false }: { flip?: boolean }) {
  const leaves = [
    [30, 74, -40],
    [24, 62, -55],
    [20, 49, -65],
    [19, 36, -75],
    [21, 23, -90],
    [36, 64, 20],
    [31, 51, 10],
    [29, 38, 0],
    [29, 25, -10],
  ];
  return (
    <svg className={`stat-popup__laurel${flip ? ' stat-popup__laurel--flip' : ''}`} viewBox="0 0 60 90" aria-hidden>
      <defs>
        <Metal id="lr-metal" />
      </defs>
      <path d="M46 86Q22 64 25 12" fill="none" stroke="url(#lr-metal)" strokeWidth="1.8" strokeLinecap="round" />
      {leaves.map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="8" ry="3" transform={`rotate(${r} ${x} ${y})`} fill="url(#lr-metal)" />
      ))}
    </svg>
  );
}

// 정신력: 보랏빛 달 + 연꽃 + 별빛
function MentalEmblem() {
  return (
    <svg className="stat-popup__emblem-art" viewBox="0 0 160 140" aria-hidden>
      <defs>
        <radialGradient id="mt-moon" cx=".45" cy=".4" r=".6">
          <stop offset="0" stopColor="#e8d6ff" />
          <stop offset=".55" stopColor="#9b6fe0" />
          <stop offset="1" stopColor="#4a2a86" />
        </radialGradient>
        <radialGradient id="mt-glow">
          <stop offset="0" stopColor="#b98cff" stopOpacity=".55" />
          <stop offset="1" stopColor="#b98cff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mt-lotus" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3e6ff" />
          <stop offset="1" stopColor="#a77be8" />
        </linearGradient>
      </defs>
      <circle cx="80" cy="66" r="66" fill="url(#mt-glow)" />
      <circle cx="80" cy="62" r="46" fill="url(#mt-moon)" opacity=".9" />
      <circle cx="80" cy="62" r="46" fill="none" stroke="#e8d6ff" strokeWidth="2" opacity=".8" />
      <path d="M96 24a40 40 0 1 1-46 62 36 36 0 1 0 46-62Z" fill="#2c1440" opacity=".45" />
      <path d="M30 70c20-18 52-4 72-26M40 86c24-6 46 4 74-14" fill="none" stroke="#d8bfff" strokeWidth="1.5" opacity=".7" />
      <g fill="url(#mt-lotus)" stroke="#fff" strokeOpacity=".5" strokeWidth=".8">
        <path d="M80 82c-8 10-8 22 0 30 8-8 8-20 0-30Z" />
        <path d="M80 112c-6-12-16-20-28-20 2 12 12 20 28 20Z" />
        <path d="M80 112c6-12 16-20 28-20-2 12-12 20-28 20Z" />
        <path d="M80 112c-12-4-24-2-32 4 10 4 22 4 32-4Z" />
        <path d="M80 112c12-4 24-2 32 4-10 4-22 4-32-4Z" />
      </g>
      <g fill="#f2e8ff">
        <path d="M24 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" />
        <path d="M138 34l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5Z" />
        <circle cx="130" cy="16" r="1.6" />
        <circle cx="34" cy="104" r="1.4" />
        <circle cx="126" cy="98" r="1.4" />
      </g>
    </svg>
  );
}

// 매력: 빛나는 보석 하트
function CharmEmblem() {
  return (
    <svg className="stat-popup__emblem-art" viewBox="0 0 120 110" aria-hidden>
      <defs>
        <radialGradient id="ch-glow">
          <stop offset="0" stopColor="#ff7d9a" stopOpacity=".6" />
          <stop offset="1" stopColor="#ff7d9a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ch-gem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd3dc" />
          <stop offset=".45" stopColor="#f0708d" />
          <stop offset="1" stopColor="#a3203f" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="54" r="54" fill="url(#ch-glow)" />
      <path d="M60 96 18 52C6 38 14 14 38 14c12 0 19 8 22 14 3-6 10-14 22-14 24 0 32 24 20 38Z" fill="url(#ch-gem)" />
      <g fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1">
        <path d="M18 52 44 46 60 28 76 46 102 52M44 46 60 96 76 46M38 14 44 46M82 14 76 46M44 46H76" />
      </g>
      <path d="M32 24c-8 4-10 14-6 20l10-16Z" fill="#fff" opacity=".55" />
      <path d="M60 96 18 52C6 38 14 14 38 14c12 0 19 8 22 14 3-6 10-14 22-14 24 0 32 24 20 38Z" fill="none" stroke="#ffe1e7" strokeWidth="1.5" opacity=".8" />
    </svg>
  );
}

// 위장도: 금빛 가면 + 위쪽 왕관 장식
function DisguiseEmblem() {
  return (
    <svg className="stat-popup__emblem-art" viewBox="0 0 160 110" aria-hidden>
      <defs>
        <linearGradient id="dg-mask" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbe8d4" />
          <stop offset=".5" stopColor="#e2a98a" />
          <stop offset="1" stopColor="#a8664a" />
        </linearGradient>
        <Metal id="dg-metal" />
      </defs>
      <g fill="none" stroke="url(#dg-metal)" strokeWidth="1.6" strokeLinecap="round">
        <path d="M80 4C74 16 70 26 80 40 90 26 86 16 80 4Z" fill="url(#dg-metal)" />
        <path d="M80 40c-10-6-20-6-26 2 8 0 16 0 26-2ZM80 40c10-6 20-6 26 2-8 0-16 0-26-2Z" fill="url(#dg-metal)" />
        <path d="M60 30c-4-8 2-14 8-10M100 30c4-8-2-14-8-10" />
      </g>
      <path
        d="M80 58C70 48 46 42 20 50c2 22 16 40 40 40 12 0 16-8 20-14 4 6 8 14 20 14 24 0 38-18 40-40-26-8-50-2-60 8Z"
        fill="url(#dg-mask)"
        stroke="#fff3e4"
        strokeOpacity=".6"
        strokeWidth="1.4"
      />
      <ellipse cx="54" cy="64" rx="15" ry="8" transform="rotate(10 54 64)" fill="#2a0d1c" />
      <ellipse cx="106" cy="64" rx="15" ry="8" transform="rotate(-10 106 64)" fill="#2a0d1c" />
      <g fill="none" stroke="#9c5a40" strokeWidth="1" opacity=".7">
        <path d="M30 56c6 4 8 12 4 18M130 56c-6 4-8 12-4 18M68 80c4 2 8 2 12-2 4 4 8 4 12 2" />
      </g>
      <g fill="url(#dg-metal)">
        <path d="M14 76l1.6 4.4L20 82l-4.4 1.6L14 88l-1.6-4.4L8 82l4.4-1.6Z" />
        <path d="M146 76l1.6 4.4L152 82l-4.4 1.6L146 88l-1.6-4.4L140 82l4.4-1.6Z" />
      </g>
    </svg>
  );
}

const EMBLEMS: Record<StatPopupKind, () => ReactElement> = {
  mental: MentalEmblem,
  charm: CharmEmblem,
  disguise: DisguiseEmblem,
};

interface Props {
  kind: StatPopupKind;
  onClose: () => void;
}

export default function StatPopup({ kind, onClose }: Props) {
  const { title, lines } = CONTENT[kind];
  const Emblem = EMBLEMS[kind];
  const buttonRef = useRef<HTMLButtonElement>(null);

  // 뜨자마자 확인 버튼에 초점 (키보드 처리는 장면 쪽에서 함)
  useEffect(() => {
    buttonRef.current?.focus({ preventScroll: true });
  }, [kind]);

  return (
    <div className={`stat-popup stat-popup--${kind}`} role="alertdialog" aria-modal aria-label={title}>
      {kind === 'charm' && <div className="stat-popup__arch" aria-hidden />}
      <Sparkle className="stat-popup__star stat-popup__star--top" />
      <Sparkle className="stat-popup__star stat-popup__star--bottom" />
      <Corner pos="tl" />
      <Corner pos="tr" />
      <Corner pos="bl" />
      <Corner pos="br" />

      <div className="stat-popup__emblem">
        {kind !== 'charm' && <Laurel />}
        <Emblem />
        {kind !== 'charm' && <Laurel flip />}
      </div>

      <div className="stat-popup__heading">
        {kind === 'charm' && <span className="stat-popup__rule stat-popup__rule--short" aria-hidden />}
        <h2 className="stat-popup__title">{title}</h2>
        {kind === 'charm' && <span className="stat-popup__rule stat-popup__rule--short stat-popup__rule--flip" aria-hidden />}
      </div>
      {kind !== 'charm' && <span className="stat-popup__rule" aria-hidden />}

      <p className="stat-popup__text">
        {lines[0]}
        <br />
        {lines[1]}
      </p>

      <div className="stat-popup__actions">
        <Sparkle className="stat-popup__btn-star" />
        <button
          ref={buttonRef}
          type="button"
          className="stat-popup__confirm"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          확인
        </button>
        <Sparkle className="stat-popup__btn-star" />
      </div>
    </div>
  );
}
