import { useEffect, useState } from 'react';
import backgroundImg from '../img/background/room.png';
import Backdrop from '../components/Backdrop';
import Icon from '../components/Icon';
import IllustView from '../components/IllustView';
import { Glyph, glyphs } from '../components/DecoFrame';
import { CgGallery, loadCurrentGameCgs } from './CollectionPage';
import { cgName, cgUrl, type Episode } from '../utils/episode';
import { loadUnlockedCgs, unlockCgs } from '../utils/storage';

interface Props {
  onClose: () => void;
}

// 시작 화면 갤러리: 지금까지 한 번이라도 본 일러스트(CG)를 모아 봄 (게임을 깨거나 새로 시작해도 유지)
export default function GalleryPage({ onClose }: Props) {
  const [unlocked] = useState(() => {
    // 해금 기록이 생기기 전 세이브에서 본 일러스트도 함께 기록
    unlockCgs(loadCurrentGameCgs().flatMap((url) => cgName(url) ?? []));
    return new Set(loadUnlockedCgs().flatMap((name) => cgUrl(name) ?? []));
  });
  const [viewing, setViewing] = useState<{ cg: string; episode: Episode } | null>(null);

  useEffect(() => {
    // 일러스트를 크게 보고 있을 때는 그 창만 닫히게 함
    if (viewing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, viewing]);

  return (
    <>
      <div className="album">
        <Backdrop src={backgroundImg} tint />
        <header className="page-top">
          <button className="page-top__back" onClick={onClose} aria-label="뒤로">
            <Glyph grid={glyphs.prev} />
          </button>
          <h2 className="page-top__ribbon">
            <Icon name="book" className="page-top__icon" />
            갤러리
          </h2>
        </header>
        <div className="album__body album__body--single">
          <CgGallery unlocked={unlocked} onView={(cg, episode) => setViewing({ cg, episode })} />
        </div>
      </div>
      {viewing && <IllustView illust={viewing.cg} title={viewing.episode.title} onClose={() => setViewing(null)} />}
    </>
  );
}
