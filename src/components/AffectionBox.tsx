import Icon from './Icon';
import Button from './ui/Button';
import Panel from './ui/Panel';
import ProgressBar from './ui/ProgressBar';
import { HEROINES, SPEAKERS, type Affection, type Heroine } from '../utils/episode';

export const MAX_AFFECTION = 100;

// 선물 한 번 가격과 오르는 호감도
export const GIFT_PRICE = 100000;
export const GIFT_AFFECTION = 10;

const AFFECTION_COLOR = '#ee6a82';

interface Props {
  affection: Affection;
  coins: number;
  onGift: (heroine: Heroine) => void;
}

// 메인 화면 오른쪽 상태 정보 아래에 늘 떠 있는 호감도 상자
export default function AffectionBox({ affection, coins, onGift }: Props) {
  const affordable = coins >= GIFT_PRICE;

  return (
    <Panel
      title="호감도"
      icon="heart"
      extra={
        <span className="g-affection__price">
          선물 1회 {GIFT_PRICE.toLocaleString()}G · 호감도 +{GIFT_AFFECTION}
        </span>
      }
    >
      <ul className="g-affection">
        {HEROINES.map((key) => {
          const { name, image } = SPEAKERS[key];
          const maxed = affection[key] >= MAX_AFFECTION;
          return (
            <li key={key} className="g-affection__item">
              <span className={`g-affection__face face face--${key}`} style={{ backgroundImage: `url(${image})` }} aria-hidden />
              <span className="g-affection__name">{name}</span>
              <span className="g-affection__value">
                {affection[key]} / {MAX_AFFECTION}
              </span>
              <ProgressBar className="g-affection__bar" value={affection[key]} max={MAX_AFFECTION} color={AFFECTION_COLOR} />
              <Button
                variant="ghost"
                className="g-affection__gift"
                disabled={!affordable || maxed}
                title={
                  maxed
                    ? '호감도가 이미 최대예요'
                    : affordable
                      ? `${GIFT_PRICE.toLocaleString()} 골드로 선물하기 (호감도 +${GIFT_AFFECTION})`
                      : '골드가 부족해요'
                }
                onClick={() => onGift(key)}
              >
                <Icon name="gift" />
                선물하기
              </Button>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
