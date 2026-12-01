import { useEffect, useState } from 'react';

// 전체 화면을 지원하는지 (아이폰 사파리는 페이지 전체 화면을 지원하지 않아 false)
export function canFullscreen() {
  return typeof document !== 'undefined' && !!document.fullscreenEnabled;
}

// 손가락으로 조작하는 기기(폰·태블릿)인지
export function isTouchDevice() {
  return typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
}

// 전체 화면으로 바꾸고 가로로 고정 (버튼을 누른 순간에만 허용되므로 클릭 처리 안에서 불러야 함)
export function enterFullscreen() {
  if (!canFullscreen() || document.fullscreenElement) return;
  document.documentElement
    .requestFullscreen({ navigationUI: 'hide' })
    .then(() => {
      // 가로 고정은 일부 브라우저(안드로이드 크롬 등)에서만 되고, 안 되면 그냥 넘어감
      const orientation = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
      return orientation.lock?.('landscape');
    })
    .catch(() => {
      // 거절되거나 지원하지 않으면 그대로 진행
    });
}

export function exitFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
}

// 폰에서 게임을 시작할 때 자동으로 전체 화면 (주소창이 화면을 가리지 않게)
export function enterFullscreenOnTouch() {
  if (isTouchDevice()) enterFullscreen();
}

// 지금 전체 화면인지 (사용자가 뒤로 가기 등으로 빠져나와도 따라 바뀜)
export function useIsFullscreen() {
  const [on, setOn] = useState(() => typeof document !== 'undefined' && !!document.fullscreenElement);
  useEffect(() => {
    const update = () => setOn(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', update);
    return () => document.removeEventListener('fullscreenchange', update);
  }, []);
  return on;
}
