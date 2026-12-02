import { useEffect, useState, type CSSProperties } from 'react';
import Dialog from './ui/Dialog';
import Button from './ui/Button';
import { SETTINGS_KEYS, TEXT_SPEEDS, useStoredState, type TextSpeed } from '../utils/storage';
import { DEFAULT_SFX_VOLUME, playSound } from '../utils/sfx';
import { canFullscreen, enterFullscreen, exitFullscreen, useIsFullscreen } from '../utils/fullscreen';

// 개발자 모드를 켤 때 입력하는 비밀번호
const DEV_PASSWORD = 'hayeonglove';

interface Props {
  volume: number;
  onChangeVolume: (volume: number) => void;
  // 더빙 음성 음량
  voiceVolume: number;
  onChangeVoiceVolume: (volume: number) => void;
  textSpeed: TextSpeed;
  onChangeTextSpeed: (speed: TextSpeed) => void;
  // 개발자 모드 줄 (에피소드 도중처럼 넘기지 않으면 숨김)
  devMode?: boolean;
  onChangeDevMode?: (on: boolean) => void;
  // 개발자 모드: 에피소드를 골라 바로 보는 테스트 화면
  onOpenDevEpisodes?: () => void;
  // 메인 화면 가이드 다시 보기 (넘기지 않으면 버튼을 숨김)
  onOpenGuide?: () => void;
  // 넘기지 않으면 게임 종료 버튼을 숨김
  onExit?: () => void;
  // 에피소드 다시 보기 중: 넘기면 다시 보기 끝내기 버튼을 보여줌 (진행에 영향이 없어 확인 없이 바로 나감)
  onEndReplay?: () => void;
  onClose: () => void;
}

export default function SettingsModal({
  volume,
  onChangeVolume,
  voiceVolume,
  onChangeVoiceVolume,
  textSpeed,
  onChangeTextSpeed,
  devMode,
  onChangeDevMode,
  onOpenDevEpisodes,
  onOpenGuide,
  onExit,
  onEndReplay,
  onClose,
}: Props) {
  // 게임 종료 전 한 번 더 확인 (진행 상황은 저장돼 있어 이어하기로 돌아올 수 있음)
  const [confirmExit, setConfirmExit] = useState(false);
  // 효과음 음량 (효과음은 저장된 값을 바로 읽어 쓰므로 여기서만 다룸)
  const [sfxVolume, setSfxVolume] = useStoredState(SETTINGS_KEYS.sfxVolume, DEFAULT_SFX_VOLUME);
  const fullscreen = useIsFullscreen();
  // 개발자 모드 켜기: 비밀번호 입력칸 (null이면 닫힘)
  const [devPassword, setDevPassword] = useState<string | null>(null);
  const [devPasswordWrong, setDevPasswordWrong] = useState(false);
  const closeDevPassword = () => {
    setDevPassword(null);
    setDevPasswordWrong(false);
  };
  const submitDevPassword = () => {
    if (devPassword === DEV_PASSWORD) {
      onChangeDevMode?.(true);
      closeDevPassword();
    } else {
      setDevPasswordWrong(true);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      // 비밀번호 입력 중이면 입력칸만 닫음
      if (devPassword !== null) closeDevPassword();
      else onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, devPassword]);

  return (
    <Dialog title="설정" icon="gear" onClose={onClose} closeOnBackdrop className="settings-dialog">
      <div className="settings">
        {/* 묶음은 데스크톱에선 없는 것처럼(display: contents), 폰 가로 화면에선 좌우 2열 */}
        <div className="settings__group">
          <label className="settings__row">
            <span className="settings__label">배경 음량</span>
            <input
              className="settings__slider"
              type="range"
              min={0}
              max={100}
              value={volume}
              style={{ '--fill': `${volume}%` } as CSSProperties}
              onChange={(e) => onChangeVolume(Number(e.target.value))}
            />
            <span className="settings__value">{volume}</span>
          </label>
          <label className="settings__row">
            <span className="settings__label">음성 음량</span>
            <input
              className="settings__slider"
              type="range"
              min={0}
              max={100}
              value={voiceVolume}
              style={{ '--fill': `${voiceVolume}%` } as CSSProperties}
              onChange={(e) => onChangeVoiceVolume(Number(e.target.value))}
            />
            <span className="settings__value">{voiceVolume}</span>
          </label>
          <label className="settings__row">
            <span className="settings__label">효과음 음량</span>
            <input
              className="settings__slider"
              type="range"
              min={0}
              max={100}
              value={sfxVolume}
              style={{ '--fill': `${sfxVolume}%` } as CSSProperties}
              onChange={(e) => setSfxVolume(Number(e.target.value))}
              // 손을 뗄 때 바뀐 크기로 한 번 들려줌
              onPointerUp={() => setTimeout(() => playSound('select'))}
            />
            <span className="settings__value">{sfxVolume}</span>
          </label>
          <div className="settings__row settings__row--stack" role="radiogroup" aria-label="텍스트 속도">
            <span className="settings__label">텍스트 속도</span>
            <div className="settings__options">
              {TEXT_SPEEDS.map(({ key, label }) => (
                <Button
                  key={key}
                  variant="ghost"
                  role="radio"
                  aria-checked={key === textSpeed}
                  active={key === textSpeed}
                  onClick={() => onChangeTextSpeed(key)}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>
        </div>
        <div className="settings__group">
          {/* 전체 화면을 지원하는 브라우저에서만 (아이폰 사파리는 지원하지 않아 숨김) */}
          {canFullscreen() && (
            <div className="settings__row settings__row--stack" role="radiogroup" aria-label="전체 화면">
              <span className="settings__label">전체 화면</span>
              <div className="settings__options">
                {[
                  { on: false, label: '끄기' },
                  { on: true, label: '켜기' },
                ].map(({ on, label }) => (
                  <Button
                    key={label}
                    variant="ghost"
                    role="radio"
                    aria-checked={on === fullscreen}
                    active={on === fullscreen}
                    onClick={on ? enterFullscreen : exitFullscreen}
                  >
                    {label}
                  </Button>
                ))}
              </div>
            </div>
          )}
          {onOpenGuide && (
            <Button variant="ghost" onClick={onOpenGuide}>
              가이드 다시 보기
            </Button>
          )}
          {onChangeDevMode && (
            <div className="settings__row settings__row--stack" role="radiogroup" aria-label="개발자 모드">
              <span className="settings__label">개발자 모드</span>
              <div className="settings__options">
                {[
                  { on: false, label: '끄기' },
                  { on: true, label: '켜기' },
                ].map(({ on, label }) => (
                  <Button
                    key={label}
                    variant="ghost"
                    role="radio"
                    aria-checked={on === devMode}
                    active={on === devMode}
                    // 켤 때는 비밀번호를 먼저 물어봄
                    onClick={() => {
                      if (on && !devMode) {
                        setDevPassword('');
                        return;
                      }
                      closeDevPassword();
                      onChangeDevMode(on);
                    }}
                  >
                    {label}
                  </Button>
                ))}
              </div>
              {devPassword !== null && (
                <form
                  className="settings__password"
                  onSubmit={(e) => {
                    e.preventDefault();
                    submitDevPassword();
                  }}
                >
                  <input
                    className="settings__password-input"
                    type="password"
                    placeholder="비밀번호"
                    aria-label="개발자 모드 비밀번호"
                    autoFocus
                    value={devPassword}
                    onChange={(e) => {
                      setDevPassword(e.target.value);
                      setDevPasswordWrong(false);
                    }}
                  />
                  {devPasswordWrong && <p className="settings__password-error">비밀번호가 맞지 않아요</p>}
                  <div className="settings__actions">
                    <Button type="submit">확인</Button>
                    <Button variant="ghost" onClick={closeDevPassword}>
                      취소
                    </Button>
                  </div>
                </form>
              )}
              {devMode && (
                <Button variant="ghost" onClick={onOpenDevEpisodes}>
                  🛠 에피소드 테스트
                </Button>
              )}
            </div>
          )}
        </div>
        {onEndReplay && (
          <>
            <div className="settings__divider" aria-hidden />
            {/* 활동 결과창의 확인 버튼처럼 반짝이는 명판 */}
            <Button className="settings__end-replay" onClick={onEndReplay}>
              다시 보기 끝내기
            </Button>
          </>
        )}
        {onExit && (
          <>
            <div className="settings__divider" aria-hidden />
            {confirmExit ? (
              <div className="settings__confirm">
                <p>타이틀로 돌아갈까요?<br />진행 상황은 저장돼요.</p>
                <div className="settings__actions">
                  <Button onClick={onExit}>종료</Button>
                  <Button variant="ghost" onClick={() => setConfirmExit(false)}>취소</Button>
                </div>
              </div>
            ) : (
              <Button onClick={() => setConfirmExit(true)}>게임 종료</Button>
            )}
          </>
        )}
      </div>
    </Dialog>
  );
}
