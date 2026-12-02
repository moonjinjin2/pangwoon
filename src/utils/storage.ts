import { useEffect, useState } from 'react';
import type { Affection } from './episode';
import { START_GAME_DATE } from './gameDate';

export const DATE_KEY = 'gameDate';

// 게임 진행 상황 (새 게임 시작 시 모두 지움)
export const PROGRESS_KEYS = {
  plans: 'plans',
  stats: 'stats',
  coins: 'coins',
  affection: 'affection',
  // 상점 가챠로 뽑은 아이템 보관함
  items: 'items',
  collection: 'collection',
  choices: 'choices',
  // 에피소드 id → 그 에피소드에서 실제로 오른 호감도 (앨범 대표 히로인)
  episodeAffection: 'episodeAffection',
  seenDates: 'seenDates',
  // 에피소드 id → 끝까지 봤을 때 실제로 화면에 나온 일러스트(CG) (일러스트 앨범)
  seenCgs: 'seenCgs',
  dangerWarned: 'dangerWarned',
  exposed: 'exposed',
  // 메인 화면 가이드를 아직 안 봤음 (오프닝 영상 전에 true로 저장)
  guidePending: 'guidePending',
  // 매달 1주차 시작 때 저장해 두는 진행 상황 (배드 엔딩 후 부활하면 여기로 돌아감)
  checkpoint: 'checkpoint',
} as const;

// 환경 설정 (새 게임을 시작해도 유지)
export const SETTINGS_KEYS = {
  bgmVolume: 'bgmVolume',
  // 더빙 음성 음량
  voiceVolume: 'voiceVolume',
  // 버튼·가챠 효과음 음량
  sfxVolume: 'sfxVolume',
  textSpeed: 'textSpeed',
  // 설정의 개발자 모드 (에피소드 바로 보기 등 테스트 기능)
  devMode: 'devMode',
} as const;

// 게임을 깨거나 새로 시작해도 남는 해금 기록 (시작 화면 갤러리)
export const UNLOCK_KEYS = {
  // 지금까지 한 번이라도 본 일러스트(CG) 파일 이름 목록
  unlockedCgs: 'unlockedCgs',
  // 뽑기 연출을 끝까지 한 번 봤음 (그 뒤부터 연출 건너뛰기 가능)
  gachaSeen: 'gachaSeen',
} as const;

// 대사 한 글자가 나오는 간격(ms)
export const TEXT_SPEEDS = [
  { key: 'slow', label: '느리게', ms: 70 },
  { key: 'normal', label: '보통', ms: 40 },
  { key: 'fast', label: '빠르게', ms: 15 },
] as const;

export type TextSpeed = (typeof TEXT_SPEEDS)[number]['key'];

export const DEFAULT_TEXT_SPEED: TextSpeed = 'normal';

export function load(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // 저장 실패 시에도 현재 세션에서는 계속 진행
  }
}

export function remove(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

export function clearProgress() {
  for (const key of Object.values(PROGRESS_KEYS)) remove(key);
}

// 체크포인트에 담는 진행 상황 (체크포인트 자신, 가이드 표시 여부는 제외)
const CHECKPOINT_EXCLUDED: string[] = [PROGRESS_KEYS.checkpoint, PROGRESS_KEYS.guidePending];
const SNAPSHOT_KEYS = Object.values(PROGRESS_KEYS).filter((key) => !CHECKPOINT_EXCLUDED.includes(key));

interface Checkpoint {
  // 돌아갈 게임 날짜 (그 달 1일)
  date: string;
  // 진행 상황 키 → 저장돼 있던 값 (없던 키는 null)
  data: Record<string, string | null>;
}

function loadCheckpoint(): Checkpoint | null {
  const raw = load(PROGRESS_KEYS.checkpoint);
  if (raw === null) return null;
  try {
    const parsed = JSON.parse(raw);
    return typeof parsed?.date === 'string' && isPlainObject(parsed.data) ? parsed : null;
  } catch {
    return null;
  }
}

// 지금 저장된 진행 상황을 그 날짜의 체크포인트로 저장
export function saveCheckpoint(date: string) {
  const data = Object.fromEntries(SNAPSHOT_KEYS.map((key) => [key, load(key)]));
  save(PROGRESS_KEYS.checkpoint, JSON.stringify({ date, data }));
}

export function getCheckpointDate() {
  return loadCheckpoint()?.date ?? null;
}

// 부활할 수 있는지 (돌아갈 체크포인트가 있어야 함, 부활 횟수는 무제한)
// 첫 달(4월)에 죽으면 돌아가 봐야 새 게임과 같으므로 부활 없이 처음으로
export function canRevive() {
  const checkpoint = loadCheckpoint();
  return checkpoint !== null && checkpoint.date !== START_GAME_DATE;
}

// 체크포인트의 진행 상황으로 되돌림 (돌아간 날짜, 부활할 수 없으면 null)
export function restoreCheckpoint() {
  const checkpoint = loadCheckpoint();
  if (!checkpoint) return null;
  for (const key of SNAPSHOT_KEYS) {
    const value = checkpoint.data[key];
    if (typeof value === 'string') save(key, value);
    else remove(key);
  }
  return checkpoint.date;
}

function isPlainObject(value: unknown): value is object {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// 저장된 JSON을 불러옴 (없거나 깨졌으면 기본값, 객체는 기본값 위에 덮어씌워 새 필드도 채움)
export function loadJSON<T>(key: string, fallback: T): T {
  const raw = load(key);
  if (raw === null) return fallback;
  try {
    const parsed = JSON.parse(raw);
    if (isPlainObject(fallback)) return isPlainObject(parsed) ? { ...fallback, ...parsed } : fallback;
    return typeof parsed === typeof fallback ? parsed : fallback;
  } catch {
    return fallback;
  }
}

// 컬렉션: 에피소드 번호(#0, #1 …) → 그때 본 에피소드 id
export type Collection = Record<string, string>;

export function loadCollection() {
  return normalizeCollection(loadJSON<Collection>(PROGRESS_KEYS.collection, {}), loadSeenDates()).collection;
}

// 같은 에피소드가 여러 회차로 기록된 경우(같은 달을 다시 본 예전 기록 등) 가장 최근 회차 하나만 남기고
// 회차 번호를 본 순서대로 다시 매김 (#0 프롤로그는 그대로). 본 날짜도 새 번호에 맞춰 옮김
export function normalizeCollection(collection: Collection, seen: Record<string, string>) {
  const sorted = Object.entries(collection)
    .map(([key, id]) => ({ number: Number(key), id }))
    .sort((a, b) => a.number - b.number);
  const latest = new Map<string, number>();
  for (const { number, id } of sorted) latest.set(id, number);
  const next: Collection = {};
  const nextSeen: Record<string, string> = {};
  let count = 0;
  for (const { number, id } of sorted) {
    if (latest.get(id) !== number) continue;
    const renumbered = number === 0 ? 0 : ++count;
    next[renumbered] = id;
    if (seen[number]) nextSeen[renumbered] = seen[number];
  }
  return { collection: next, seen: nextSeen };
}

// 다음에 볼 에피소드의 회차 번호 (프롤로그 #0 다음부터 본 순서대로)
export function getNextEpisodeNumber() {
  return Math.max(0, ...Object.keys(loadCollection()).map(Number)) + 1;
}

// 에피소드를 컬렉션에 기록한 회차 번호 (없으면 undefined)
export function getCollectedNumber(id: string) {
  const entry = Object.entries(loadCollection()).find(([, value]) => value === id);
  return entry && Number(entry[0]);
}

// 이미 끝까지 본 에피소드인지
export function isCollected(id: string) {
  return Object.values(loadCollection()).includes(id);
}

// 끝까지 본 에피소드를 그 회차 번호로 컬렉션에 기록 (본 게임 날짜도 함께)
// 이미 본 에피소드를 다시 끝내면 새 회차를 만들지 않고 원래 회차를 덮어씀 (한 달에 한 에피소드만 남게)
export function markCollected(number: number, id: string, date: string) {
  // 예전 기록을 먼저 정리해야 number(정리된 기준의 다음 회차)가 다른 에피소드를 덮지 않음
  const prev = normalizeCollection(loadJSON<Collection>(PROGRESS_KEYS.collection, {}), loadSeenDates());
  const { collection, seen } = normalizeCollection({ ...prev.collection, [number]: id }, { ...prev.seen, [number]: date });
  save(PROGRESS_KEYS.collection, JSON.stringify(collection));
  save(PROGRESS_KEYS.seenDates, JSON.stringify(seen));
}

// 회차 번호 → 그 에피소드를 본 게임 날짜 ('YYYY-MM-DD', 앨범·데이트 기록에 시기로 표시)
export function loadSeenDates() {
  return loadJSON<Record<string, string>>(PROGRESS_KEYS.seenDates, {});
}

// 에피소드 id → 끝까지 봤을 때 고른 선택지 번호들 (나온 순서대로, 다시 보기에서 그대로 재생)
export type ChoiceRecord = Record<string, number[]>;

export function loadChoices(id: string): number[] | undefined {
  return loadJSON<ChoiceRecord>(PROGRESS_KEYS.choices, {})[id];
}

export function saveChoices(id: string, picks: number[]) {
  save(PROGRESS_KEYS.choices, JSON.stringify({ ...loadJSON<ChoiceRecord>(PROGRESS_KEYS.choices, {}), [id]: picks }));
}

// 에피소드 id → 끝까지 봤을 때 히로인별로 오른 호감도 (매력 보너스·조건부 장면까지 반영된 실제 값)
export type EpisodeAffectionRecord = Record<string, Partial<Affection>>;

export function loadEpisodeAffection(id: string): Partial<Affection> | undefined {
  return loadJSON<EpisodeAffectionRecord>(PROGRESS_KEYS.episodeAffection, {})[id];
}

export function saveEpisodeAffection(id: string, gained: Partial<Affection>) {
  save(
    PROGRESS_KEYS.episodeAffection,
    JSON.stringify({ ...loadJSON<EpisodeAffectionRecord>(PROGRESS_KEYS.episodeAffection, {}), [id]: gained }),
  );
}

// 에피소드 id → 실제로 본 일러스트 (기록이 생기기 전에 본 에피소드는 undefined)
export function loadSeenCgs(id: string): string[] | undefined {
  return loadJSON<Record<string, string[]>>(PROGRESS_KEYS.seenCgs, {})[id];
}

export function saveSeenCgs(id: string, cgs: string[]) {
  save(PROGRESS_KEYS.seenCgs, JSON.stringify({ ...loadJSON<Record<string, string[]>>(PROGRESS_KEYS.seenCgs, {}), [id]: cgs }));
}

// 지금까지 본 일러스트 파일 이름 (모든 게임 합쳐서)
export function loadUnlockedCgs(): string[] {
  const list = loadJSON<string[]>(UNLOCK_KEYS.unlockedCgs, []);
  return Array.isArray(list) ? list.filter((name) => typeof name === 'string') : [];
}

// 본 일러스트를 해금 기록에 더함 (이미 있는 건 그대로)
export function unlockCgs(names: string[]) {
  const prev = loadUnlockedCgs();
  const next = [...new Set([...prev, ...names])];
  if (next.length !== prev.length) save(UNLOCK_KEYS.unlockedCgs, JSON.stringify(next));
}

// 같은 키를 쓰는 다른 화면(예: 메인 화면과 에피소드 화면의 설정)에 바뀐 값을 알리는 이벤트
const STORED_STATE_EVENT = 'stored-state';

// 컴포넌트 밖에서 값을 바꿈 (저장하고, 같은 키를 쓰는 useStoredState에도 알림)
export function setStoredState<T>(key: string, value: T) {
  save(key, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent(STORED_STATE_EVENT, { detail: { key, value } }));
}

// useState와 같지만 값이 바뀔 때마다 localStorage에 저장해 새로고침해도 유지됨
// 같은 키를 쓰는 다른 컴포넌트와도 값이 맞춰짐
export function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => loadJSON(key, initial));

  useEffect(() => {
    save(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent(STORED_STATE_EVENT, { detail: { key, value } }));
  }, [key, value]);

  useEffect(() => {
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<{ key: string; value: T }>).detail;
      // 같은 값이면 그대로 둬서 서로 다시 알리며 도는 일이 없게 함
      if (detail.key === key) setValue((prev) => (Object.is(prev, detail.value) ? prev : detail.value));
    };
    window.addEventListener(STORED_STATE_EVENT, onChange);
    return () => window.removeEventListener(STORED_STATE_EVENT, onChange);
  }, [key]);

  return [value, setValue] as const;
}
