// 기획서 4·5: 스탯이 스토리에 주는 효과와 에피소드 위험도
// 위장도 1당 위험 상승량 0.8% 감소 · 매력 1당 스토리 호감도 1% 증가
// 정신력 1당 흥분 위험 회피 확률: 4~6월은 1.1% (최대 90%, 초반 난이도 하향) · 7월부터는 기획서대로 0.7%

// 에피소드 위험도가 여기에 닿으면 즉시 정체가 들킴 (에피소드마다 0부터 다시 쌓임)
export const RISK_LIMIT = 100;

// excite: 흥분·당황 (정신력으로 피할 수 있음) · bleed: 출혈처럼 실제로 피가 나는 위험 (위장도 감소만 적용)
// suspect: 대답 때문에 의심을 사는 위험 (정신력 회피 없이 위장도 감소만 적용)
// calm: 진정하거나 상처를 가려 위험도가 내려감 (amount는 음수, 보정 없이 그대로 적용)
// reveal: 직접 정체를 드러내거나 피를 맛보게 함 (위장도·정신력과 상관없이 바로 위험도 100, amount는 무시)
export type RiskKind = 'excite' | 'bleed' | 'suspect' | 'calm' | 'reveal';

export interface Risk {
  // 기본 위험 상승량 (위장도 0 기준)
  amount: number;
  kind: RiskKind;
}

const DISGUISE_RISK_CUT = 0.008;
const CHARM_AFFECTION_BONUS = 0.01;
// 초반(4~6월 에피소드)에는 흥분 위험을 더 잘 피하게 해 난이도를 낮춤
const EASY_LAST_MONTH = 6;
const EASY_MENTAL_AVOID_RATE = 0.011;
const EASY_MENTAL_AVOID_MAX = 0.9;
// 7월부터: 기획서 원래 수치 (정신력 100이면 70%)
const MENTAL_AVOID_RATE = 0.007;
// 12월: 히로인이 이미 정체를 알고 있어 신분을 숨길 필요가 없음 → 위장도 감소를 적용하지 않음
const NO_DISGUISE_MONTH = 12;

// step 단위로 반올림 (중간값은 큰 쪽으로, 소수 오차는 무시)
const roundTo = (value: number, step: number) => Math.round(value / step + 1e-9) * step;

// 위장도를 반영한 위험 상승량, 가까운 10 단위로 반올림 (5 미만이면 0)
// 예: 기본 +40 → 위장도 50이면 24 → +20, 100이면 8 → +10
export function getRiskAmount(base: number, disguise: number) {
  return roundTo(base * (1 - DISGUISE_RISK_CUT * disguise), 10);
}

// 정신력으로 흥분 위험을 피할 확률
// 4~6월: 정신력 30이면 33%, 50이면 55%, 82 이상이면 90% · 7월부터: 50이면 35%, 100이면 70%
// month가 없으면(개발용 등) 초반 수치로 계산
export function getAvoidChance(kind: RiskKind, mental: number, month?: number) {
  if (kind !== 'excite') return 0;
  if (month === undefined || month <= EASY_LAST_MONTH) return Math.min(EASY_MENTAL_AVOID_MAX, EASY_MENTAL_AVOID_RATE * mental);
  return MENTAL_AVOID_RATE * mental;
}

// 이번 위험의 결과: 피했으면 0, 아니면 위장도를 반영한 상승량 (내려가는 건 그대로)
// reduced: 위장도 덕분에 원래 상승량보다 적게 오름 (정신력으로 피했으면 false)
// month: 에피소드가 열리는 달 (회피 확률이 달라지고, 12월은 위장도를 적용하지 않음)
export function rollRisk({ amount, kind }: Risk, disguise: number, mental: number, month?: number) {
  if (kind === 'reveal') return { avoided: false, reduced: false, amount: RISK_LIMIT };
  if (amount < 0) return { avoided: false, reduced: false, amount };
  if (Math.random() < getAvoidChance(kind, mental, month)) return { avoided: true, reduced: false, amount: 0 };
  if (month === NO_DISGUISE_MONTH) return { avoided: false, reduced: false, amount };
  const reduced = getRiskAmount(amount, disguise);
  return { avoided: false, reduced: reduced < amount, amount: reduced };
}

// 매력을 반영한 스토리 호감도, 가까운 5 단위로 반올림 (오르는 쪽에만 적용, 내려가는 건 그대로)
// 예: +10 → 매력 50이면 +15, 100이면 +20
export function boostAffection(value: number, charm: number) {
  return value > 0 ? roundTo(value * (1 + CHARM_AFFECTION_BONUS * charm), 5) : value;
}
