import { useEffect } from 'react';

interface Props {
  illust: string;
  title: string;
  onClose: () => void;
}

// CG를 화면 가득 보여줌. 클릭·Enter·ESC로 닫기
export default function IllustView({ illust, title, onClose }: Props) {
  useEffect(() => {
    // 뒤에 깔린 책(ESC로 닫힘)이나 포커스된 버튼(Enter로 눌림)까지 키가 가지 않게 먼저 받아서 막음
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' && e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      e.stopPropagation();
      onClose();
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [onClose]);

  return (
    <div
      className="illust"
      role="dialog"
      aria-modal
      aria-label={`${title} 일러스트`}
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <figure className="illust__frame">
        <img className="illust__img" src={illust} alt={title} />
        <figcaption className="illust__caption">
          <strong className="illust__title">{title}</strong>
        </figcaption>
      </figure>
      <p className="illust__hint">클릭해서 닫기</p>
    </div>
  );
}
