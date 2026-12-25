export type ElementId = 'fire' | 'water' | 'thunder' | 'nature';
export type CreatureCategory = 'kaiju' | 'insect';

export type KaijuTypeId =
  | 'dino'
  | 'dragon'
  | 'robot'
  | 'beast'
  | 'kabuto'
  | 'kuwagata'
  | 'hunter'
  | 'flier';

export type InsectVisualStyle =
  | 'y-horn'
  | 'long-horn'
  | 'three-horn'
  | 'heavy-beetle'
  | 'o-jaw'
  | 'long-jaw'
  | 'curved-jaw'
  | 'crown-jaw'
  | 'mantis'
  | 'hornet'
  | 'aquatic'
  | 'ladybug-jewel'
  | 'dragonfly'
  | 'butterfly'
  | 'hopper'
  | 'cicada';

export interface InsectEducationalInfo {
  habitat: string;
  food: string;
  realSize: string;
  trivia: string;
}

export interface QuestItem {
  id: string;
  emoji: string;
  title: string;
  shortSpeechName: string;
  timeOfDay: 'morning' | 'night';
  cardBg: string;
  borderAccent: string;
  iconBg: string;
}

export const QUEST_LIST: QuestItem[] = [
  {
    id: 'wake-up',
    emoji: '☀️',
    title: 'あさ おきる',
    shortSpeechName: 'あさ おきる',
    timeOfDay: 'morning',
    cardBg: 'from-yellow-400/25 to-amber-500/15',
    borderAccent: 'border-yellow-400/60',
    iconBg: 'bg-yellow-400/30',
  },
  {
    id: 'morning-milk',
    emoji: '🥛',
    title: 'あさ ぎゅうにゅうを のむ',
    shortSpeechName: 'あさの ぎゅうにゅう',
    timeOfDay: 'morning',
    cardBg: 'from-sky-400/25 to-blue-500/15',
    borderAccent: 'border-sky-300/60',
    iconBg: 'bg-sky-400/30',
  },
  {
    id: 'breakfast',
    emoji: '🍙',
    title: 'あさごはんを たべる',
    shortSpeechName: 'あさごはん',
    timeOfDay: 'morning',
    cardBg: 'from-orange-500/25 to-amber-500/15',
    borderAccent: 'border-orange-400/60',
    iconBg: 'bg-orange-500/30',
  },
  {
    id: 'morning-teeth',
    emoji: '🪥',
    title: 'あさはみがきを する',
    shortSpeechName: 'あさはみがき',
    timeOfDay: 'morning',
    cardBg: 'from-cyan-500/25 to-sky-500/15',
    borderAccent: 'border-cyan-400/60',
    iconBg: 'bg-cyan-500/30',
  },
  {
    id: 'toilet',
    emoji: '🚽',
    title: 'トイレに いく',
    shortSpeechName: 'トイレ',
    timeOfDay: 'morning',
    cardBg: 'from-rose-500/25 to-pink-500/15',
    borderAccent: 'border-rose-400/60',
    iconBg: 'bg-rose-500/30',
  },
  {
    id: 'shoes',
    emoji: '👟',
    title: 'くつを そろえる',
    shortSpeechName: 'くつそろえ',
    timeOfDay: 'morning',
    cardBg: 'from-emerald-500/25 to-teal-500/15',
    borderAccent: 'border-emerald-400/60',
    iconBg: 'bg-emerald-500/30',
  },
  {
    id: 'go-nursery',
    emoji: '🎒',
    title: 'ほいくえんに いく',
    shortSpeechName: 'ほいくえんに いく',
    timeOfDay: 'morning',
    cardBg: 'from-lime-500/25 to-green-500/15',
    borderAccent: 'border-lime-400/60',
    iconBg: 'bg-lime-500/30',
  },
  {
    id: 'return-nursery',
    emoji: '🏠',
    title: 'ほいくえんから かえる',
    shortSpeechName: 'ほいくえんから かえる',
    timeOfDay: 'night',
    cardBg: 'from-teal-500/25 to-cyan-500/15',
    borderAccent: 'border-teal-400/60',
    iconBg: 'bg-teal-500/30',
  },
  {
    id: 'toys',
    emoji: '📦',
    title: 'おもちゃの おかたづけ',
    shortSpeechName: 'おもちゃの おかたづけ',
    timeOfDay: 'night',
    cardBg: 'from-amber-500/25 to-yellow-500/15',
    borderAccent: 'border-amber-400/60',
    iconBg: 'bg-amber-500/30',
  },
  {
    id: 'dinner',
    emoji: '🍛',
    title: 'よるごはんを たべる',
    shortSpeechName: 'よるごはん',
    timeOfDay: 'night',
    cardBg: 'from-orange-500/25 to-rose-500/15',
    borderAccent: 'border-orange-400/60',
    iconBg: 'bg-orange-500/30',
  },
  {
    id: 'bath',
    emoji: '🛁',
    title: 'おふろに はいる',
    shortSpeechName: 'おふろ',
    timeOfDay: 'night',
    cardBg: 'from-blue-500/25 to-cyan-500/15',
    borderAccent: 'border-blue-400/60',
    iconBg: 'bg-blue-500/30',
  },
  {
    id: 'night-teeth',
    emoji: '🪥',
    title: 'よるはみがきを する',
    shortSpeechName: 'よるはみがき',
    timeOfDay: 'night',
    cardBg: 'from-purple-500/25 to-indigo-500/15',
    borderAccent: 'border-purple-400/60',
    iconBg: 'bg-purple-500/30',
  },
  {
    id: 'pajamas',
    emoji: '👕',
    title: 'パジャマに きがえる',
    shortSpeechName: 'お着替え',
    timeOfDay: 'night',
    cardBg: 'from-indigo-500/25 to-blue-500/15',
    borderAccent: 'border-indigo-400/60',
    iconBg: 'bg-indigo-500/30',
  },
  {
    id: 'night-toilet',
    emoji: '🚽',
    title: 'ねるまえ トイレに いく',
    shortSpeechName: 'ねるまえの トイレ',
    timeOfDay: 'night',
    cardBg: 'from-indigo-600/30 to-purple-800/25',
    borderAccent: 'border-indigo-400/60',
    iconBg: 'bg-indigo-600/30',
  },
  {
    id: 'sleep',
    emoji: '🛌',
    title: 'お布団で ねる',
    shortSpeechName: 'おやすみ',
    timeOfDay: 'night',
    cardBg: 'from-slate-700/40 to-indigo-900/30',
    borderAccent: 'border-indigo-400/60',
    iconBg: 'bg-indigo-600/30',
  },
];

export interface ElementOption {
  id: ElementId;
  emoji: string;
  label: string;
  speechLabel: string;
  bgGradient: string;
  borderClass: string;
  activeRing: string;
  confettiColors: string[];
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
  insectFieldEmoji: string;
  insectFieldLabel: string;
  insectSpeechLabel: string;
}

export const ELEMENT_OPTIONS: ElementOption[] = [
  {
    id: 'fire',
    emoji: '🔥',
    label: 'ほのお',
    speechLabel: 'ほのおタイプ！メラメラあついぞ！これマジでやばいねー！',
    bgGradient: 'from-red-600 via-orange-500 to-amber-400',
    borderClass: 'border-orange-400',
    activeRing: 'ring-4 ring-yellow-300 shadow-[0_0_25px_rgba(249,115,22,0.8)]',
    confettiColors: ['#ef4444', '#f97316', '#facc15', '#fef08a'],
    primaryHex: '#ef4444',
    secondaryHex: '#f97316',
    accentHex: '#fde047',
    insectFieldEmoji: '☀️',
    insectFieldLabel: 'せかいのジャングル',
    insectSpeechLabel: 'せかいのジャングル！でっかい むしが いっぱいだ！',
  },
  {
    id: 'water',
    emoji: '💧',
    label: 'みず',
    speechLabel: 'みずタイプ！ザブーンと超ビッグウェーブ！つよすぎるー！',
    bgGradient: 'from-blue-600 via-cyan-500 to-sky-300',
    borderClass: 'border-cyan-300',
    activeRing: 'ring-4 ring-cyan-200 shadow-[0_0_25px_rgba(6,182,212,0.8)]',
    confettiColors: ['#2563eb', '#06b6d4', '#38bdf8', '#e0f2fe'],
    primaryHex: '#0284c7',
    secondaryHex: '#06b6d4',
    accentHex: '#bae6fd',
    insectFieldEmoji: '💧',
    insectFieldLabel: 'みずべ・おおぞら',
    insectSpeechLabel: 'みずべと おおぞら！きれいな むしや およぐ むしが いるぞ！',
  },
  {
    id: 'thunder',
    emoji: '⚡',
    label: 'かみなり',
    speechLabel: 'かみなりタイプ！ビリビリしびれるー！神ってるね！',
    bgGradient: 'from-amber-500 via-yellow-400 to-lime-300',
    borderClass: 'border-yellow-300',
    activeRing: 'ring-4 ring-white shadow-[0_0_25px_rgba(250,204,21,0.9)]',
    confettiColors: ['#eab308', '#facc15', '#fde047', '#ffffff'],
    primaryHex: '#eab308',
    secondaryHex: '#facc15',
    accentHex: '#fef9c3',
    insectFieldEmoji: '⚡',
    insectFieldLabel: '黄金・レアの森',
    insectSpeechLabel: 'おうごんと レアの森！まぼろしの むしを さがそう！',
  },
  {
    id: 'nature',
    emoji: '🌿',
    label: 'しぜん',
    speechLabel: 'しぜんタイプ！もりもりパワー全開！レッツゴー！',
    bgGradient: 'from-emerald-600 via-green-500 to-lime-400',
    borderClass: 'border-lime-300',
    activeRing: 'ring-4 ring-lime-200 shadow-[0_0_25px_rgba(34,197,94,0.8)]',
    confettiColors: ['#16a34a', '#22c55e', '#84cc16', '#dcfce7'],
    primaryHex: '#16a34a',
    secondaryHex: '#4ade80',
    accentHex: '#d9f99d',
    insectFieldEmoji: '🌳',
    insectFieldLabel: 'にほんの雑木林',
    insectSpeechLabel: 'にほんの ぞうきばやし！カブトムシや クワガタが いるぞ！',
  },
];

export interface KaijuTypeOption {
  id: KaijuTypeId;
  emoji: string;
  label: string;
  speechLabel: string;
}

export const KAIJU_TYPE_OPTIONS: KaijuTypeOption[] = [
  {
    id: 'dino',
    emoji: '🦖',
    label: 'きょうりゅう',
    speechLabel: 'きょうりゅう！ドッスン！超でっかくてかっこいいー！',
  },
  {
    id: 'dragon',
    emoji: '🐉',
    label: 'ドラゴン',
    speechLabel: 'ドラゴン！ブンブンお空をとぶぞ！やばいねー！',
  },
  {
    id: 'robot',
    emoji: '🤖',
    label: 'ロボット',
    speechLabel: 'ロボット！ガシーン！超ハイテクで神ってるー！',
  },
  {
    id: 'beast',
    emoji: '🦁',
    label: 'ビースト',
    speechLabel: 'ビースト！ガルルル！スピードマックス！レッツゴー！',
  },
];

export const INSECT_TYPE_OPTIONS: KaijuTypeOption[] = [
  {
    id: 'kabuto',
    emoji: '🪲',
    label: 'カブトムシ系',
    speechLabel: 'カブトムシの なかま！おおきな ツノで つきあげるぞ！',
  },
  {
    id: 'kuwagata',
    emoji: '✂️',
    label: 'クワガタ系',
    speechLabel: 'クワガタの なかま！おおアゴで ガッチリ はさむぞ！',
  },
  {
    id: 'hunter',
    emoji: '🐝',
    label: 'カマキリ・ハチ系',
    speechLabel: 'ハンターこんちゅう！カマや ハリで ねらいうちだ！',
  },
  {
    id: 'flier',
    emoji: '🦋',
    label: 'トンボ・チョウ系',
    speechLabel: 'おおぞらの こんちゅう！すごい スピードで とぶぞ！',
  },
];

export type EvolutionStage = 1 | 2 | 3; // 1:キッズ期(Lv1-2), 2:成長期(Lv3-4), 3:究極キング期(Lv5+)

export interface KaijuSkill {
  id: string;
  name: string;
  unlockLevel: number; // 1, 2, 3, 5
  mpCost: number;      // 例: 0, 10, 20, 35
  power: number;       // 例: 28, 50, 80, 130
  description: string;
  isUltimate?: boolean;
}

export type AwakeningStar = 0 | 1 | 2 | 3; // 0:通常, 1:★1黄金, 2:★2ダイヤ, 3:★3虹色ゴッド
export const MAX_AWAKENING_STAR = 3;

/**
 * 案A：超覚醒に必要な「けいけんち玉」の個数（王道ステップアップ型）
 * ★0 → ★1（黄金）: 3個
 * ★1 → ★2（ダイヤ）: 5個
 * ★2 → ★3（虹色ゴッド【極】）: 8個
 */
export function getAwakeningCost(currentStar: AwakeningStar): number {
  if (currentStar === 0) return 3;
  if (currentStar === 1) return 5;
  if (currentStar === 2) return 8;
  return 0;
}

export type EquipmentRarity = 'R' | 'SR' | 'SSR' | 'UR';

export interface EquipmentItem {
  id: string;
  name: string;
  emoji: string;
  icon?: string;
  rarity: EquipmentRarity;
  titleBadge: string;
  description: string;
  flavor?: string;
  hpBonus: number;
  mpBonus: number;
  atkBonus: number;
  defBonus: number;
  spdBonus: number;
  attackBonus: number;
  defenseBonus: number;
  speedBonus: number;
  casinoOnly?: boolean;
  casinoCost?: number;
}

export interface KaijuProgress {
  level: number;
  exp: number;
  awakeningStar?: AwakeningStar;
  equippedItemId?: string;
}

export interface KaijuComputedStats {
  level: number;
  exp: number;
  nextLevelExp: number;
  stage: EvolutionStage;
  awakeningStar: AwakeningStar;
  awakeningTitle: string;
  displayName: string;
  stageTitle: string;
  maxHp: number;
  maxMp: number;
  attack: number;
  defense: number;
  speed: number;
  unlockedSkills: KaijuSkill[];
  allSkills: KaijuSkill[];
  equippedItem?: EquipmentItem;
  equippedItemLevel?: number;
}

export interface KaijuData {
  id: string;
  dexNumber: number;
  element: ElementId;
  type: KaijuTypeId;
  name: string;
  roar: string;
  specialMove: string;
  stars: number;
  titleBadge: string;
  description: string;
  stageNames?: [string, string, string];
  baseStats?: { hp: number; mp: number; atk: number; def: number; spd: number };
  skills?: KaijuSkill[];
  category?: CreatureCategory;
  insectStyle?: InsectVisualStyle;
  realColors?: { primary: string; secondary: string; accent: string };
  insectInfo?: InsectEducationalInfo;
}

/**
 * 今後のモンスター追加を簡単にするヘルパー関数
 */
export function createCustomKaiju(
  partial: Partial<KaijuData> & Pick<KaijuData, 'id' | 'name' | 'element' | 'type' | 'specialMove'>
): KaijuData {
  return {
    dexNumber: partial.dexNumber ?? 99,
    roar: partial.roar ?? 'ガオーッ！',
    stars: partial.stars ?? 5,
    titleBadge: partial.titleBadge ?? 'でんせつの かいじゅう',
    description: partial.description ?? 'すごい パワーを ひめた まぼろしの かいじゅうだ！',
    ...partial,
  };
}

export const defineKaiju = createCustomKaiju;

const RAW_KAIJU_LIST: KaijuData[] = [
  // 🔥 ほのお × 4タイプ
  {
    id: 'fire-dino',
    dexNumber: 1,
    element: 'fire',
    type: 'dino',
    name: 'マグマティラノ',
    roar: 'ガオーッ！',
    specialMove: 'しゃくねつ メテオバイト',
    stars: 5,
    titleBadge: 'ばくねつ きょうりゅう',
    description: 'せなかの かざんから メラメラほのおを ふきだす 最強のティラノかいじゅう！',
  },
  {
    id: 'fire-dragon',
    dexNumber: 2,
    element: 'fire',
    type: 'dragon',
    name: 'バーニングドラゴ',
    roar: 'ギュオォーン！',
    specialMove: 'フレア・トルネード',
    stars: 5,
    titleBadge: 'かえん ドラゴン',
    description: 'おおきな ほのおの つばさで たいようまで とんでいく 伝説のドラゴン！',
  },
  {
    id: 'fire-robot',
    dexNumber: 3,
    element: 'fire',
    type: 'robot',
    name: 'ブレイズカイザー',
    roar: 'ピピピ・ガシーン！',
    specialMove: 'ロケット・ファイヤーパンチ',
    stars: 5,
    titleBadge: 'しゃくねつ きょだいロボ',
    description: 'むねの ファイヤーエンジンが フル回転！どんな いわも パンチで くだくぞ！',
  },
  {
    id: 'fire-beast',
    dexNumber: 4,
    element: 'fire',
    type: 'beast',
    name: 'フレイムレオ',
    roar: 'ガルルルッ！',
    specialMove: 'バーニング・クロー',
    stars: 4,
    titleBadge: 'ほのおの らいおん王',
    description: '黄金に もえる たてがみが カッコいい！ほのおの 爪で 闇を きりさくぞ！',
  },

  // 💧 みず × 4タイプ
  {
    id: 'water-dino',
    dexNumber: 5,
    element: 'water',
    type: 'dino',
    name: 'アクアスピノ',
    roar: 'ザッパーン！ガオー！',
    specialMove: 'うずしお テイルスマッシュ',
    stars: 5,
    titleBadge: 'しんかい きょうりゅう',
    description: 'せなかの 巨大な ヒレで うみを まっぷたつに わって すすむ かいじゅう！',
  },
  {
    id: 'water-dragon',
    dexNumber: 6,
    element: 'water',
    type: 'dragon',
    name: 'ポセイドンドラゴ',
    roar: 'シャアァーッ！',
    specialMove: 'ハイドロ・レーザーストリーム',
    stars: 5,
    titleBadge: 'うみの 守護神ドラゴン',
    description: 'クリスタルのように かがやく ウロコをもつ、うみの 王様ドラゴン！',
  },
  {
    id: 'water-robot',
    dexNumber: 7,
    element: 'water',
    type: 'robot',
    name: 'ハイドロメカオー',
    roar: 'ガシャン・スプラッシュ！',
    specialMove: 'ちょうこうあつ ウォーターキャノン',
    stars: 4,
    titleBadge: 'しんかい せんとうロボ',
    description: 'りょうかたの キャノン砲から ジェット水流を 発射する レスキューロボ！',
  },
  {
    id: 'water-beast',
    dexNumber: 8,
    element: 'water',
    type: 'beast',
    name: 'スプラッシュウルフ',
    roar: 'アオーーン！',
    specialMove: 'ブリザード・ファング',
    stars: 4,
    titleBadge: 'ひょうがの おおカミ',
    description: 'みずの うえを 音もなく はしりぬける、こおりと みずの スピードスター！',
  },

  // ⚡ かみなり × 4タイプ
  {
    id: 'thunder-dino',
    dexNumber: 9,
    element: 'thunder',
    type: 'dino',
    name: 'サンダーレックス',
    roar: 'バリバリッ！ガオー！',
    specialMove: 'ひゃくまんボルト かみつき',
    stars: 5,
    titleBadge: 'いなずま きょうりゅう',
    description: 'ほえるだけで カミナリが おちる！黄金の トゲを もつ 超発電きょうりゅう！',
  },
  {
    id: 'thunder-dragon',
    dexNumber: 10,
    element: 'thunder',
    type: 'dragon',
    name: 'イナズマドラゴ',
    roar: 'ゴロゴロ・ギャオー！',
    specialMove: 'ライトニング・ノヴァ',
    stars: 5,
    titleBadge: 'らいじん ドラゴン',
    description: 'カミナリ雲の なかから 光の スピードで おりてくる 無敵の 黄金ドラゴン！',
  },
  {
    id: 'thunder-robot',
    dexNumber: 11,
    element: 'thunder',
    type: 'robot',
    name: 'ボルトタイタン',
    roar: 'ピピピ・ボルテージマックス！',
    specialMove: 'ギガボルト・サンダービーム',
    stars: 5,
    titleBadge: 'ちょうでんじ ロボ',
    description: '全身が プラズマエネルギーで 動く 最先端の スーパーロボットかいじゅう！',
  },
  {
    id: 'thunder-beast',
    dexNumber: 12,
    element: 'thunder',
    type: 'beast',
    name: 'ライジンタイガー',
    roar: 'ガォォーーン！',
    specialMove: 'イナズマ・ソニックダッシュ',
    stars: 4,
    titleBadge: 'せんこうの トラかいじゅう',
    description: 'カミナリよりも はやく 走る！黄金の しまもようが バチバチ 光るぞ！',
  },

  // 🌿 しぜん × 4タイプ
  {
    id: 'nature-dino',
    dexNumber: 13,
    element: 'nature',
    type: 'dino',
    name: 'ガイアトリケラ',
    roar: 'ドシーーーン！ガオー！',
    specialMove: 'だいちの メガホーン突撃',
    stars: 4,
    titleBadge: 'たいぼくの きょうりゅう',
    description: '3本の 巨大な ツノと エメラルドの よろいで どんな 攻撃も はじきかえす！',
  },
  {
    id: 'nature-dragon',
    dexNumber: 14,
    element: 'nature',
    type: 'dragon',
    name: 'エメラルドドラゴ',
    roar: 'キュルル・ギャオー！',
    specialMove: 'リーフストーム・ブレス',
    stars: 5,
    titleBadge: 'しんりんの 聖竜',
    description: '宝石の ような みどりの つばさを もつ、森と 地球を まもる ドラゴン！',
  },
  {
    id: 'nature-robot',
    dexNumber: 15,
    element: 'nature',
    type: 'robot',
    name: 'フォレストガーディアン',
    roar: 'ガシーン・システム起動！',
    specialMove: 'ガイア・ドリルクラッシャー',
    stars: 4,
    titleBadge: 'こだい 遺跡の 巨神ロボ',
    description: 'ジャングルの 古代遺跡から 目覚めた、草木と クリスタルで 輝く メカ巨人！',
  },
  {
    id: 'nature-beast',
    dexNumber: 16,
    element: 'nature',
    type: 'beast',
    name: 'ジャングルコング',
    roar: 'ウホホーッ！ドゴーン！',
    specialMove: 'アースシェイカー・ドラミング',
    stars: 5,
    titleBadge: 'もりの 剛腕キング',
    description: '両手で むねを 叩くと 大地が ゆれる！やさしい 心と 怪力を もつ 王様！',
  },

  // 🌟 追加モンスター No.17〜20（createCustomKaiju による拡張）
  createCustomKaiju({
    id: 'fire-dragon-2',
    dexNumber: 17,
    element: 'fire',
    type: 'dragon',
    name: 'メテオレックスドラゴ',
    roar: 'ドゴォォーン！ギャオー！',
    specialMove: 'コズミック・メテオストライク',
    stars: 5,
    titleBadge: 'うちゅう ほのお竜',
    description: 'うちゅうから いんせきと いっしょに やってきた 超パワフルな ほのおドラゴン！',
  }),
  createCustomKaiju({
    id: 'water-robot-2',
    dexNumber: 18,
    element: 'water',
    type: 'robot',
    name: 'アビスポセイドンロボ',
    roar: 'ピピピ・アクアバースト！',
    specialMove: 'ディープオーシャン・トライデント',
    stars: 5,
    titleBadge: 'しんかい 王様ロボ',
    description: 'うみの そこから あらわれた 黄金のトライデントを もつ 最強クラスの水中ロボ！',
  }),
  createCustomKaiju({
    id: 'thunder-beast-2',
    dexNumber: 19,
    element: 'thunder',
    type: 'beast',
    name: 'ゴッドサンダーフェンリル',
    roar: 'バリバリ・アオォォーン！',
    specialMove: 'プラズマ・ファングラッシュ',
    stars: 5,
    titleBadge: 'しんわの 雷狼',
    description: '神話に でてくる カミナリの オオカミ！ひとっとびで 雲の上まで かけあがるぞ！',
  }),
  createCustomKaiju({
    id: 'nature-dino-2',
    dexNumber: 20,
    element: 'nature',
    type: 'dino',
    name: 'エンシェントガイアレックス',
    roar: 'ズシィィーン！ガオーッ！',
    specialMove: 'ジュラシック・フォレストロア',
    stars: 5,
    titleBadge: 'こだい 森林王ティラノ',
    description: '何億年も 生きる 森の 巨大ティラノ！せなかに 大きな クリスタルツリーが そびえるぞ！',
  }),

  // 💥 鳥山明風・特別コラボレーション怪獣 No.21〜24
  createCustomKaiju({
    id: 'fire-db-tyranno',
    dexNumber: 21,
    element: 'fire',
    type: 'dino',
    name: 'スーパーティラノ',
    roar: 'ハァァッ！カメハメ・ガオーッ！',
    specialMove: 'ちょうかえん気功波',
    stars: 5,
    titleBadge: '超サイヤせんし恐竜',
    description: '黄金に 逆立つ ほのおの 髪型！両手から はなつ『ちょうかえん気功波』は どんな 敵も ふきとばすぞ！',
  }),
  createCustomKaiju({
    id: 'water-arale-robo',
    dexNumber: 22,
    element: 'water',
    type: 'robot',
    name: 'カプセルポッポ',
    roar: 'キーン！んちゃ・ガシャン！',
    specialMove: 'んちゃ砲・ジェットスプラッシュ',
    stars: 5,
    titleBadge: 'ペンギン村の丸型メカ',
    description: '天使の 羽がついた まるっこい カプセルロボ！『んちゃ砲』から すさまじい 水流ビームを 発射するぞ！',
  }),
  createCustomKaiju({
    id: 'thunder-db-dragon',
    dexNumber: 23,
    element: 'thunder',
    type: 'dragon',
    name: 'スカウタードラゴ',
    roar: 'いでよ神龍！ピピッ！',
    specialMove: '戦闘力53万ボルト・サンダー',
    stars: 5,
    titleBadge: '戦闘力計測ドラゴン',
    description: '片目に 赤い スカウターを つけた 神秘の ドラゴン！あいての パワーを 計測して 電撃を お見舞いするぞ！',
  }),
  createCustomKaiju({
    id: 'nature-arale-gatchan',
    dexNumber: 24,
    element: 'nature',
    type: 'beast',
    name: 'ガッチャビースト',
    roar: 'クピポーーッ！バリバリッ！',
    specialMove: 'クピポ・メガバイト',
    stars: 5,
    titleBadge: 'むじゃきな天使モンスター',
    description: '頭に 天使の 輪と 小さな 羽を もつ 元気いっぱいビースト！どんな 硬い ものも バリバリ 食べちゃうぞ！',
  }),

  // 🔥💧⚡🌿 新追加・超個性派レジェンド怪獣 No.25〜28（各属性1体ずつ）
  createCustomKaiju({
    id: 'fire-goku-beast',
    dexNumber: 25,
    element: 'fire',
    type: 'beast',
    name: 'キン斗ゴクウ',
    roar: 'オッス！オラと しょうぶだーっ！',
    specialMove: 'にょいぼう・大車輪ファイヤー',
    stars: 5,
    titleBadge: '筋斗雲の 炎神モンキー',
    description: '黄金の 筋斗雲に のって 空を とぶ ほのおの バトルモンキー！のびる 如意棒で どんな 悪者も ぶっとばすぞ！',
    stageNames: ['プチキン斗ゴクウ', 'キン斗ゴクウ', '超ゴッドキン斗ゴクウ'],
  }),
  createCustomKaiju({
    id: 'water-plesio-dino',
    dexNumber: 26,
    element: 'water',
    type: 'dino',
    name: 'ブリザードプレシオ',
    roar: 'キュォォォーン！ザッパーン！',
    specialMove: 'ぜったいれいど・ブリザードカノン',
    stars: 5,
    titleBadge: 'ひょうがの 首長竜王',
    description: 'ながい 首と 氷の クリスタルアーマーを もつ 巨大な 首長竜！口から 絶対零度の 冷凍ビームを はっしゃするぞ！',
    stageNames: ['プチプレシオ', 'ブリザードプレシオ', 'キングブリザードプレシオ'],
  }),
  createCustomKaiju({
    id: 'thunder-shogun-robo',
    dexNumber: 27,
    element: 'thunder',
    type: 'robot',
    name: 'ライジンショーグンロボ',
    roar: 'イザ尋常に・サンダー斬り！！',
    specialMove: 'らいじん二刀流・イナズマスラッシュ',
    stars: 5,
    titleBadge: '二刀流・雷神武者ロボ',
    description: '黄金の 三日月カブトと 雷神太鼓を せおった 戦国将軍ロボット！2本の イナズマレーザー刀で 電光石火の 斬撃を くりだすぞ！',
    stageNames: ['プチショーグンロボ', 'ライジンショーグンロボ', '大将軍ライジンカイザー'],
  }),
  createCustomKaiju({
    id: 'nature-crystal-dragon',
    dexNumber: 28,
    element: 'nature',
    type: 'dragon',
    name: 'クリスタルシェンロン',
    roar: 'フォォォーン！ねがいを かなえよう！',
    specialMove: 'しんりん七星・エメラルドノヴァ',
    stars: 5,
    titleBadge: '七宝玉の 森林神龍',
    description: 'エメラルドと 虹色の クリスタルに かがやく 森の 東洋神龍！7つの 森の 宝玉から 神秘の エネルギー波を 放つぞ！',
    stageNames: ['プチシェンロン', 'クリスタルシェンロン', '神龍王クリスタルシェンロン'],
  }),

  // ⚡ ポケモン風・大人気モンスター No.29〜36（各属性2体ずつ・全8体）
  createCustomKaiju({
    id: 'fire-pkmn-salamander',
    dexNumber: 29,
    element: 'fire',
    type: 'dragon',
    name: 'サラマンドラ',
    roar: 'グワオーッ！メラメラッ！',
    specialMove: 'だいもんじ・フレアドライブ',
    stars: 5,
    titleBadge: 'しっぽに炎がともる 竜戦士',
    description: 'しっぽの 先に 炎を やどす 小さな 竜の せんし！ピンチに なると 炎が 爆発して 巨大な 竜の パワーを 発揮するぞ！',
    stageNames: ['プチサラマン', 'サラマンドラ', '紅蓮メガサラマンドラ'],
  }),
  createCustomKaiju({
    id: 'fire-pkmn-fox',
    dexNumber: 30,
    element: 'fire',
    type: 'beast',
    name: 'ヒノキツネ',
    roar: 'コンコン！フレアッ！',
    specialMove: 'かえんほうしゃ・きゅうびのまい',
    stars: 5,
    titleBadge: 'ふわもこ 炎の 子ギツネ',
    description: 'モフモフした 炎の しっぽを もつ チャーミングな 子ギツネ！うれしいと しっぽから キラキラした 火の粉を まきちらすぞ！',
    stageNames: ['プチヒノコ', 'ヒノキツネ', '炎神九尾・ヒノエンペラー'],
  }),
  createCustomKaiju({
    id: 'water-pkmn-turtle',
    dexNumber: 31,
    element: 'water',
    type: 'dino',
    name: 'アクアカメドン',
    roar: 'カメーッ！ザッパーン！',
    specialMove: 'ハイドロキャノン・ロケット体当たり',
    stars: 5,
    titleBadge: 'こうかく砲撃甲羅竜',
    description: 'かたい 甲羅の せなかに ２門の 水流キャノンを つんだ カメ恐竜！甲羅に こもって ロケットの ように 突撃するぞ！',
    stageNames: ['プチカメドン', 'アクアカメドン', '甲殻巨神ギガカメドン'],
  }),
  createCustomKaiju({
    id: 'water-pkmn-dragon',
    dexNumber: 32,
    element: 'water',
    type: 'dragon',
    name: 'アクアカイリュー',
    roar: 'キュロロローン！スプラッシュ！',
    specialMove: 'りゅうのいぶき・オーシャングライド',
    stars: 5,
    titleBadge: 'うみを泳ぐ 優雅な波乗り竜',
    description: 'クリスタルのような 角と 水滴の つばさを もつ やさしい 海竜！海を すべるように およぎ、大きな 波を あやつるぞ！',
    stageNames: ['プチウミリュウ', 'アクアカイリュー', '蒼海龍神ネオカイリュー'],
  }),
  createCustomKaiju({
    id: 'thunder-pkmn-mouse',
    dexNumber: 33,
    element: 'thunder',
    type: 'beast',
    name: 'ボルトチュウ',
    roar: 'ピッピカ！チューッ！',
    specialMove: 'ひゃくまんボルト・ボルテッカー',
    stars: 5,
    titleBadge: 'でんき袋の でんげきネズミ',
    description: '赤い ほっぺに 電気袋を もつ 大人気のでんきネズミ！イナズマ型の しっぽを ふりまわして 100万ボルトの 電撃を 放つぞ！',
    stageNames: ['プチボルト', 'ボルトチュウ', '超雷神ギガボルトチュウ'],
  }),
  createCustomKaiju({
    id: 'thunder-pkmn-gear',
    dexNumber: 34,
    element: 'thunder',
    type: 'robot',
    name: 'プラズマギア',
    roar: 'ピピピ・ジジジッ！電磁誘導！',
    specialMove: 'ちょうでんじ砲・マグネットボム',
    stars: 5,
    titleBadge: '空中浮遊の 磁石メカ',
    description: 'りょうてに 磁石を つけて 空中に フワフワ うく 不思議な ロボット！まわりの 金属を ひきよせて 強力な 電磁波ビームを うつぞ！',
    stageNames: ['プチギア', 'プラズマギア', '超電磁合体マグネカイザー'],
  }),
  createCustomKaiju({
    id: 'nature-pkmn-brachio',
    dexNumber: 35,
    element: 'nature',
    type: 'dino',
    name: 'ハナブラキオ',
    roar: 'パオーン！フワフワッ！',
    specialMove: 'ソーラービーム・つるのムチ',
    stars: 5,
    titleBadge: 'せなかに大輪が咲く 巨樹恐竜',
    description: 'せなかに 色あざやかな 巨大な 花を さかせた 首長恐竜！たいようの 光を 吸収して 強烈な ソーラービームを はっしゃするぞ！',
    stageNames: ['プチハナツボミ', 'ハナブラキオ', '大樹神メガハナブラキオ'],
  }),
  createCustomKaiju({
    id: 'nature-pkmn-golem',
    dexNumber: 36,
    element: 'nature',
    type: 'robot',
    name: 'フォレストゴーレム',
    roar: 'ゴゴゴ…森ヲマモル！',
    specialMove: 'ウッドハンマー・リーフセイバー',
    stars: 5,
    titleBadge: 'こけむす 古代植物メカ',
    description: '古代の 遺跡と 植物が 合体して うまれた 守護神ゴーレム！胸の エメラルドコアから 森の エネルギーを 両腕の 剣に 集めて 叩き斬る！',
    stageNames: ['プチゴーレム', 'フォレストゴーレム', '古代樹神エンペラーゴーレム'],
  }),

  // ⭐ じょうくん大興奮！大人気ポケモン・スーパースター No.37〜44（全8体）
  createCustomKaiju({
    id: 'fire-pkmn-charizard',
    dexNumber: 37,
    element: 'fire',
    type: 'dragon',
    name: 'リザードン',
    roar: 'ウォォォーッ！かえんほうしゃ！',
    specialMove: 'ブラストバーン・フレアドライブ',
    stars: 5,
    titleBadge: '灼熱のメガ進化かえん竜',
    description: 'しっぽの 先に 炎を やどす 伝説のかえん竜！キング形態に しんかすると メガリザードンに なり、青い炎の 翼で 大空から 究極の 一撃を 放つぞ！',
    stageNames: ['ヒトカゲ', 'リザードン', 'メガリザードン'],
  }),
  createCustomKaiju({
    id: 'fire-pkmn-scorbunny',
    dexNumber: 38,
    element: 'fire',
    type: 'beast',
    name: 'ヒバニー',
    roar: 'バニバニッ！ファイヤーー！',
    specialMove: 'かえんボール・ニトロチャージ',
    stars: 5,
    titleBadge: 'げんきいっぱい 炎のウサギ',
    description: '鼻に バンドエイドを つけた 元気いっぱいの 炎ウサギ！キング形態に しんかすると エースバーンに なり、足技と 巨大な 火炎ボールで ゴールを 奪うぞ！',
    stageNames: ['ヒバニー', 'ラビフット', 'エースバーン'],
  }),
  createCustomKaiju({
    id: 'water-pkmn-greninja',
    dexNumber: 39,
    element: 'water',
    type: 'beast',
    name: 'ゲッコウガ',
    roar: 'コォォッ！水遁・みずしゅりけん！',
    specialMove: 'きょだい水しゅりけん・アクアブレイク',
    stars: 5,
    titleBadge: '神出鬼没の水流ニンジャ',
    description: '舌のマフラーを 首に まいた 水の ニンジャ！キング形態に しんかすると サトシゲッコウガに なり、背中の 巨大な 水手裏剣を 投げつけるぞ！',
    stageNames: ['ケロマツ', 'ゲコガシラ', 'サトシゲッコウガ'],
  }),
  createCustomKaiju({
    id: 'water-pkmn-piplup',
    dexNumber: 40,
    element: 'water',
    type: 'dino',
    name: 'ポッチャマ',
    roar: 'ポチャポチャッ！ザッパーン！',
    specialMove: 'ハイドロポンプ・ドリルくちばし',
    stars: 5,
    titleBadge: 'プライド高き 水のペンギン',
    description: 'まあるい 姿と つぶらな 瞳が 大人気！キング形態に しんかすると 鋼鉄の 翼をもつ 皇帝エンペルトに なり、荒波を 切り裂くぞ！',
    stageNames: ['ポッチャマ', 'ポッタイシ', 'エンペルト'],
  }),
  createCustomKaiju({
    id: 'thunder-pkmn-lucario',
    dexNumber: 41,
    element: 'thunder',
    type: 'beast',
    name: 'ルカリオ',
    roar: 'ウォォッ！波導は 我にあり！',
    specialMove: 'はどうだん・インファイト',
    stars: 5,
    titleBadge: 'あおき波導の オーラ戦士',
    description: 'あいての 考えや 動きを 波導で 見通す かっこいい オーラ戦士！キング形態に しんかすると メガルカリオに なり、すべての 悪を 打ち砕く！',
    stageNames: ['リオル', 'ルカリオ', 'メガルカリオ'],
  }),
  createCustomKaiju({
    id: 'thunder-pkmn-miraidon',
    dexNumber: 42,
    element: 'thunder',
    type: 'dragon',
    name: 'ミライドン',
    roar: 'アギャッス！バリバリバーン！',
    specialMove: 'イナズマドライブ・ハドロンエンジン',
    stars: 5,
    titleBadge: 'みらいの いなずま伝説竜',
    description: '未来の 世界から やってきた 伝説の 雷竜！胸の ジェットエンジンから 超電撃を 放ち、光の スピードで 大空を かけぬけるぞ！',
    stageNames: ['ちびミライドン', 'ミライドン', 'アルティメットミライドン'],
  }),
  createCustomKaiju({
    id: 'nature-pkmn-eevee',
    dexNumber: 43,
    element: 'nature',
    type: 'beast',
    name: 'イーブイ',
    roar: 'ブイブイッ！♪',
    specialMove: 'とっておき・ナインエボルブースト',
    stars: 5,
    titleBadge: '可能性無限の もふもふ進化獣',
    description: 'もふもふの 首毛と 愛くるしい 瞳を もつ 大人気の モンスター！キング形態に しんかすると ぜんぶの 属性の 力を 宿した 奇跡の姿に なるぞ！',
    stageNames: ['イーブイ', 'ニンフィア', 'レインボーイーブイキング'],
  }),
  createCustomKaiju({
    id: 'nature-pkmn-bulbasaur',
    dexNumber: 44,
    element: 'nature',
    type: 'dino',
    name: 'フシギダネ',
    roar: 'ダネダネッ！フシギッ！',
    specialMove: 'ソーラービーム・はなふぶき',
    stars: 5,
    titleBadge: '背中にタネをもつ 不思議恐竜',
    description: '背中に 植物の タネを せおった ふしぎな 恐竜！キング形態に しんかすると メガフシギバナに なり、大自然の ソーラービームを はなつぞ！',
    stageNames: ['フシギダネ', 'フシギソウ', 'メガフシギバナ'],
  }),

  // =========================================================================
  // ⭐ じょうくん大興奮！大人気ポケモン・スーパースター追加 No.45〜48（全4体）
  // =========================================================================
  createCustomKaiju({
    id: 'fire-pkmn-koraidon',
    dexNumber: 45,
    element: 'fire',
    type: 'dino',
    name: 'コライドン',
    roar: 'アギャスッ！メラメラバーン！',
    specialMove: 'アクセルブレイク・ひのこのこどう',
    stars: 5,
    titleBadge: 'こだいの だいねっけつ伝説竜',
    description: '古代の世界から やってきた 伝説の 炎竜！胸の 巨大タイヤと 強靭な 四肢で 大地を 疾走し、太陽の 炎を まとって 突進するぞ！',
    stageNames: ['ちびコライドン', 'コライドン', '完全態コライドン'],
  }),
  createCustomKaiju({
    id: 'water-pkmn-gyarados',
    dexNumber: 46,
    element: 'water',
    type: 'dragon',
    name: 'ギャラドス',
    roar: 'ギャオォォォッ！ハイドロバースト！',
    specialMove: 'アクアテール・りゅうのいかり',
    stars: 5,
    titleBadge: '大波を呼ぶ 荒ぶる暴風竜',
    description: 'コイキングが 厳しい修行の末に 大進化をとげた 伝説の海竜！キング形態にしんかすると 怒りのメガギャラドスとなり、大津波を まきおこして 敵を のみこむぞ！',
    stageNames: ['コイキング', 'ギャラドス', 'メガギャラドス'],
  }),
  createCustomKaiju({
    id: 'thunder-pkmn-rayquaza',
    dexNumber: 47,
    element: 'thunder',
    type: 'dragon',
    name: 'レックウザ',
    roar: 'キュロロロロッ！天をも裂く 雷竜！',
    specialMove: 'ガリョウテンセイ・ドラゴニックボルテックス',
    stars: 5,
    titleBadge: '天空のオゾン層に棲む 伝説の緑竜',
    description: '雲を 突きぬけ オゾン層を 翔けめぐる 伝説の天空竜！キング形態にしんかすると 金色の 長いヒゲが 輝く「メガレックウザ」となり、天変地異の 雷撃を 落とすぞ！',
    stageNames: ['ちびレックウザ', '天空竜レックウザ', 'メガレックウザ'],
  }),
  createCustomKaiju({
    id: 'nature-pkmn-sprigatito',
    dexNumber: 48,
    element: 'nature',
    type: 'beast',
    name: 'ニャオハ',
    roar: 'ニャオッ！フワフワ〜ン！',
    specialMove: 'トリックフラワー・マジカルリーフ',
    stars: 5,
    titleBadge: '甘えんぼうな くさねこポケモン',
    description: '前脚を ふみふみすると あまい 香りで まわりの みんなを メロメロにする 草ねこ！キング形態にしんかすると 仮面のマジシャン「マスカーニャ」となり、花爆弾で 敵を ノックアウト！',
    stageNames: ['ニャオハ', 'ニャローテ', 'マスカーニャ'],
  }),

  // =========================================================================
  // 🦸 アベンジャーズ・伝説のスーパーヒーロー怪獣 No.49〜52（全4体）
  // =========================================================================
  createCustomKaiju({
    id: 'fire-avengers-ironman',
    dexNumber: 49,
    element: 'fire',
    type: 'robot',
    name: 'アイアンマン',
    roar: '私が アイアンマンだ！アークリアクター全開！',
    specialMove: 'ユニビーム・ナノリパルサーキャノン',
    stars: 5,
    titleBadge: '真紅と黄金の天才 パワードスーツ英雄',
    description: '赤と金の ハイテクパワードスーツを まとった アベンジャーズの頭脳！キング形態にしんかすると 超巨大パワードスーツ「ハルクバスター」を装着して どんな巨大怪獣も ふっ飛ばすぞ！',
    stageNames: ['マーク1', 'アイアンマン', 'ハルクバスター'],
  }),
  createCustomKaiju({
    id: 'water-avengers-captain',
    dexNumber: 50,
    element: 'water',
    type: 'beast',
    name: 'キャプテン・アメリカ',
    roar: 'アベンジャーズ… アッセンブル！',
    specialMove: 'ヴィブラニウム・シールドスロー',
    stars: 5,
    titleBadge: '不屈の魂をもつ 伝説のスーパーソルジャー',
    description: '絶対に 壊れない 星の盾をもつ アベンジャーズの 誇り高きリーダー！キング形態にしんかすると 雷神のハンマーをも構えた「高潔の勇者」となり、盾と雷撃の 究極コンビで 仲間を守るぞ！',
    stageNames: ['ちびキャップ', 'キャプテン・アメリカ', '高潔の勇者(ムジョルニア装備)'],
  }),
  createCustomKaiju({
    id: 'thunder-avengers-thor',
    dexNumber: 51,
    element: 'thunder',
    type: 'dragon',
    name: 'ソー',
    roar: '我が名はソー！雷神の力を見るがよい！',
    specialMove: 'ゴッド・サンダーストーム＆ストームブレイカー',
    stars: 5,
    titleBadge: 'アスガルドの雷神・天翔ける雷光の王',
    description: '雷のハンマー「ムジョルニア」と大斧「ストームブレイカー」を操る アスガルドの雷神！キング形態にしんかすると 双眸が 青白く輝く「覚醒王ソー」となり、全宇宙を 揺るがす 神鳴りを落とすぞ！',
    stageNames: ['ちびソー', '雷神ソー', '覚醒王ソー'],
  }),
  createCustomKaiju({
    id: 'nature-avengers-spiderman',
    dexNumber: 52,
    element: 'nature',
    type: 'beast',
    name: 'スパイダーマン',
    roar: '親愛なる隣人、スパイダーマン登場！シュッ！',
    specialMove: 'ギガウェブ・スイングストライク',
    stars: 5,
    titleBadge: '摩天楼を翔ける 親愛なるクモ戦士',
    description: '手首から 強力な クモの糸を 発射して ビルの間を 飛びまわる 世界的人気ヒーロー！キング形態にしんかすると 金色の4本のアームが生えた「アイアン・スパイダー」となり、変幻自在の 空中戦を くり出すぞ！',
    stageNames: ['ピーター・パーカー', 'スパイダーマン', 'アイアン・スパイダー'],
  }),

  // =========================================================================
  // 🦖 王道・伝説の特撮怪獣 No.53〜60（全8体）
  // =========================================================================
  createCustomKaiju({
    id: 'fire-tokusatsu-godzilla',
    dexNumber: 53,
    element: 'fire',
    type: 'dino',
    name: 'ゴジラ',
    roar: 'ギャオォォォーーン！！海を揺るがす怪獣王！',
    specialMove: '放射熱線・バーニングスパイラル',
    stars: 5,
    titleBadge: '深海から目覚めし 怪獣王',
    description: '太古の 海底より 蘇りし 世界最強の 怪獣王！キング形態に しんかすると 全身が 赤く燃えたぎる「バーニングゴジラ」となり、超高熱の 放射熱線で すべてを 焼きつくすぞ！',
    stageNames: ['ちびゴジラ', '怪獣王ゴジラ', 'バーニングゴジラ'],
    realColors: { primary: '#334155', secondary: '#0f172a', accent: '#f97316' },
  }),
  createCustomKaiju({
    id: 'thunder-tokusatsu-ghidorah',
    dexNumber: 54,
    element: 'thunder',
    type: 'dragon',
    name: 'キングギドラ',
    roar: 'ギロロロロッ！ギエェーッ！宇宙最強の三頭竜！',
    specialMove: '引力光線・トリプルライトニングストーム',
    stars: 5,
    titleBadge: '宇宙より飛来せし 黄金の三頭竜',
    description: '巨大な 二本の 翼と 三つの 首をもつ 宇宙怪獣！キング形態に しんかすると メタリックに サイボーグ化された「メカキングギドラ」となり、胸の マシンハンドで 敵を 捕獲するぞ！',
    stageNames: ['ちびギドラ', '三つ首竜キングギドラ', 'メカキングギドラ'],
    realColors: { primary: '#eab308', secondary: '#ca8a04', accent: '#fef08a' },
  }),
  createCustomKaiju({
    id: 'thunder-tokusatsu-mechagodzilla',
    dexNumber: 55,
    element: 'thunder',
    type: 'robot',
    name: 'メカゴジラ',
    roar: 'ズガガガガッ！三式機龍・戦闘モード起動！',
    specialMove: 'メガバスター・アブソリュートゼロ',
    stars: 5,
    titleBadge: '人類最後の希望・対怪獣特生自衛隊機',
    description: '怪獣王ゴジラに 立ち向かうため 作られた 最強ロボット！キング形態に しんかすると 胸部から すべてを 凍結粉砕する「絶対零度・アブソリュート機龍」へと 変貌を遂げるぞ！',
    stageNames: ['メカゴジラ初期型', '三式機龍メカゴジラ', 'アブソリュート機龍'],
    realColors: { primary: '#94a3b8', secondary: '#475569', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'nature-tokusatsu-mothra',
    dexNumber: 56,
    element: 'nature',
    type: 'beast',
    name: 'モスラ',
    roar: 'キィィーーン！バサバサッ！インファント島の守護神！',
    specialMove: '超音波ビーム・黄金の鱗粉ストーム',
    stars: 5,
    titleBadge: '心優しき 地球の巨大守護神',
    description: '愛と 平和を 守る インファント島の 巨大蛾怪獣！キング形態に しんかすると 七色の 翼が 輝く「レインボーモスラ」となり、神聖な 鱗粉ストームで 邪悪な 敵を 浄化するぞ！',
    stageNames: ['モスラ幼虫', 'モスラ成虫', 'レインボーモスラ'],
    realColors: { primary: '#f97316', secondary: '#1e293b', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'water-tokusatsu-gamera',
    dexNumber: 57,
    element: 'water',
    type: 'dino',
    name: 'ガメラ',
    roar: 'ガオォォッ！シュルルルン！子どもたちの味方！',
    specialMove: '回転ジェット・ウルティメイトプラズマ',
    stars: 5,
    titleBadge: '回転ジェットで空を飛ぶ 大怪獣',
    description: '古代アトランティスが 生み出した 子どもたちの 守護神亀！キング形態に しんかすると 胸の 甲羅を 開いて 地球の マナを 放つ「ウルティメイトプラズマガメラ」となるぞ！',
    stageNames: ['ちびガメラ', '大怪獣ガメラ', 'ウルティメイトガメラ'],
    realColors: { primary: '#047857', secondary: '#064e3b', accent: '#fbbf24' },
  }),
  createCustomKaiju({
    id: 'fire-tokusatsu-zetton',
    dexNumber: 58,
    element: 'fire',
    type: 'robot',
    name: 'ゼットン',
    roar: 'ゼッ…トォン…ピポポポポ…！無敵の宇宙恐竜！',
    specialMove: '一兆度の火球・キャッチリングバースト',
    stars: 5,
    titleBadge: 'ウルトラ戦士をも倒した 無敵の宇宙恐竜',
    description: '漆黒の ボディに オレンジの 発光器官を もつ 宇宙恐竜！キング形態に しんかすると 巨大な カマの腕を もつ「ハイパーゼットン」となり、一兆度の 火球で 敵を 消滅させるぞ！',
    stageNames: ['ちびゼットン', '宇宙恐竜ゼットン', 'ハイパーゼットン'],
    realColors: { primary: '#0f172a', secondary: '#1e293b', accent: '#f97316' },
  }),
  createCustomKaiju({
    id: 'water-tokusatsu-baltan',
    dexNumber: 59,
    element: 'water',
    type: 'beast',
    name: 'バルタン星人',
    roar: 'フォッフォッフォッフォッ！宇宙忍者見参！',
    specialMove: '白色破壊光線・赤色凍結スプレー',
    stars: 5,
    titleBadge: '巨大なハサミと分身術をもつ 宇宙忍者',
    description: '大きな ハサミと セミのような 顔をもつ 宇宙忍者！キング形態に しんかすると 無数の 分身を 繰り出す「分身バルタンキング」となり、赤と 白の 光線で 敵を 翻弄するぞ！',
    stageNames: ['こどもバルタン', '宇宙忍者バルタン星人', '分身バルタンキング'],
    realColors: { primary: '#0284c7', secondary: '#0f172a', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'nature-tokusatsu-eleking',
    dexNumber: 60,
    element: 'nature',
    type: 'dragon',
    name: 'エレキング',
    roar: 'クピピピッ！バリバリバーン！湖の放電竜！',
    specialMove: '放電光弾・エレクトリックテールバインド',
    stars: 5,
    titleBadge: '三日月アンテナが回る 宇宙怪獣',
    description: '白と 黒の 縞模様と 頭の 三日月アンテナが 特徴の 湖の 怪獣！キング形態に しんかすると 全身から 百万ボルトの 電撃を 放射する「放電怪獣エレキング・MAX」となるぞ！',
    stageNames: ['ちびエレキング', '月光怪獣エレキング', '放電エレキング・MAX'],
    realColors: { primary: '#fef08a', secondary: '#1e293b', accent: '#38bdf8' },
  }),

  // =========================================================================
  // ⚡ 大人気ポケモン・スーパースター第3弾 No.61〜68（全8体）
  // =========================================================================
  createCustomKaiju({
    id: 'thunder-pkmn-mewtwo',
    dexNumber: 61,
    element: 'thunder',
    type: 'robot',
    name: 'ミュウツー',
    roar: 'フハハ…私は 負けるわけにはいかない！',
    specialMove: 'サイコブレイク・無限念動波',
    stars: 5,
    titleBadge: '遺伝子工学が生み出した 最強のサイコ戦士',
    description: '幻のポケモン「ミュウ」の 遺伝子から 生み出された 最強の ポケモン！キング形態に しんかすると 頭部から 伸びる 巨大な 触手と 圧倒的サイコパワーをもつ「メガミュウツーY」になるぞ！',
    stageNames: ['ちびミュウ', '最強ミュウツー', 'メガミュウツーY'],
    realColors: { primary: '#c084fc', secondary: '#581c87', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'nature-pkmn-gengar',
    dexNumber: 62,
    element: 'nature',
    type: 'beast',
    name: 'ゲンガー',
    roar: 'ケケケッ！うしろを 見てごらん…！',
    specialMove: 'シャドーボール・キョダイゲンエイ',
    stars: 5,
    titleBadge: '影から忍び寄る いたずらシャドー',
    description: '真紅の 瞳と 大きな 笑顔が 不気味で 可愛い シャドーポケモン！キング形態に しんかすると 地面から 巨大な 口を 広げた「キョダイマックスゲンガー」となり、影の 世界へ 敵を 引きずり込むぞ！',
    stageNames: ['ゴース', 'ゴースト', 'キョダイマックスゲンガー'],
    realColors: { primary: '#7c3aed', secondary: '#3b0764', accent: '#ef4444' },
  }),
  createCustomKaiju({
    id: 'water-pkmn-kyogre',
    dexNumber: 63,
    element: 'water',
    type: 'dragon',
    name: 'カイオーガ',
    roar: 'ゴオォォォッ！大津波を呼ぶ 海の巨竜！',
    specialMove: 'こんげんのはどう・ハイドロタイフーン',
    stars: 5,
    titleBadge: '大海原を創り出した はじまりの超海竜',
    description: '空を おおう 豪雨を 降らせて 海を 広げたと 伝わる 伝説の ポケモン！キング形態に しんかすると 体内から 青白い エネルギーが あふれる「ゲンシカイオーガ」となり、大津波を 起こすぞ！',
    stageNames: ['ちびカイオーガ', '海底巨竜カイオーガ', 'ゲンシカイオーガ'],
    realColors: { primary: '#2563eb', secondary: '#1e3a8a', accent: '#ef4444' },
  }),
  createCustomKaiju({
    id: 'fire-pkmn-groudon',
    dexNumber: 64,
    element: 'fire',
    type: 'dino',
    name: 'グラードン',
    roar: 'グガァァァッ！大地を割る 灼熱の熱気！',
    specialMove: 'だんがいのつるぎ・ソーラーマグマブレイク',
    stars: 5,
    titleBadge: '大地を創り広げた はじまりの大陸恐竜',
    description: '光と 熱気で 水を 蒸発させ 大地を 広げたと 伝わる 伝説の ポケモン！キング形態に しんかすると マグマの エネルギーで 赤熱した「ゲンシグラードン」となり、鋭い 溶岩の 刃で 攻撃するぞ！',
    stageNames: ['ちびグラードン', '大陸恐竜グラードン', 'ゲンシグラードン'],
    realColors: { primary: '#dc2626', secondary: '#7f1d1d', accent: '#fbbf24' },
  }),
  createCustomKaiju({
    id: 'water-pkmn-lugia',
    dexNumber: 65,
    element: 'water',
    type: 'beast',
    name: 'ルギア',
    roar: 'クオォォーーン！深海の守護神見参！',
    specialMove: 'エアロブラスト・ハイドロダイブ',
    stars: 5,
    titleBadge: '激しい嵐を鎮める 海の守護神',
    description: '深海の 底で 静かに 眠り、羽ばたくと 40日続く 嵐を 起こす 伝説の鳥竜！キング形態に しんかすると 漆黒の 覇気を まとった「シャドールギア」となり、神聖な 空気の 衝撃波を はなつぞ！',
    stageNames: ['ちびルギア', '海の神ルギア', 'シャドールギア'],
    realColors: { primary: '#e2e8f0', secondary: '#1e3a8a', accent: '#3b82f6' },
  }),
  createCustomKaiju({
    id: 'fire-pkmn-hooh',
    dexNumber: 66,
    element: 'fire',
    type: 'dragon',
    name: 'ホウオウ',
    roar: 'ピロロロロッ！七色の奇跡の光！',
    specialMove: 'せいなるほのお・レインボーフェニックス',
    stars: 5,
    titleBadge: '七色の翼をもつ 伝説の不死鳥',
    description: '虹の ふもとに 棲み、飛んだ あとには 虹が 残ると 言われる 聖なる 不死鳥！キング形態に しんかすると 黄金の オーラに 包まれた「シャイニングホウオウ」となり、聖なる 炎で 敵を 浄化するぞ！',
    stageNames: ['ちびホウオウ', '虹の神ホウオウ', 'シャイニングホウオウ'],
    realColors: { primary: '#ef4444', secondary: '#15803d', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'nature-pkmn-garchomp',
    dexNumber: 67,
    element: 'nature',
    type: 'dino',
    name: 'ガブリアス',
    roar: 'シャァァッ！音速を超える マッハ竜！',
    specialMove: 'ドラゴンクロー・音速じしんダイブ',
    stars: 5,
    titleBadge: 'ジェット機並みのスピードで飛ぶ マッハ竜',
    description: '翼のような 腕を 折りたたみ ジェット戦闘機に 負けない スピードで 飛ぶ 陸竜！キング形態に しんかすると 両腕が 鋭い カマに 変化した「メガガブリアス」となり、猛烈な 連続斬撃を くり出す！',
    stageNames: ['フカマル', 'ガバイト', 'メガガブリアス'],
    realColors: { primary: '#1e3a8a', secondary: '#dc2626', accent: '#fbbf24' },
  }),
  createCustomKaiju({
    id: 'thunder-pkmn-arceus',
    dexNumber: 68,
    element: 'thunder',
    type: 'dragon',
    name: 'アルセウス',
    roar: 'すべての 宇宙を 創りし 光を 放つ…！',
    specialMove: 'さばきのつぶて・マルチジェネシス',
    stars: 5,
    titleBadge: '1000本の腕で宇宙を創造した 伝説の創世神',
    description: 'まだ 世界が なかった ころに 最初に 生まれたと 伝えられる 幻の 創造神！キング形態に しんかすると 黄金の 車輪が 神々しく 輝く「創世神アルセウス【完全態】」となり、裁きの 光弾を 雨あられと 降らせるぞ！',
    stageNames: ['ちびセウス', '創造神アルセウス', '創世神アルセウス【完全態】'],
    realColors: { primary: '#f8fafc', secondary: '#ca8a04', accent: '#38bdf8' },
  }),

  // =========================================================================
  // 😈 ドラクエ風・伝説の4大魔王（ボス討伐でまれに仲間になる！ No.53〜No.56）
  // =========================================================================
  createCustomKaiju({
    id: 'fire-dq-ryuo',
    dexNumber: 45,
    element: 'fire',
    type: 'dragon',
    name: 'りゅうおう',
    roar: 'フォッフォッフォ！世界の半分を やろう！',
    specialMove: 'しゃくねつの 業火・ベギラゴン',
    stars: 5,
    titleBadge: '世界の半分を統べる 悪の化身',
    description: '紫の 魔道士から 巨大な 紫の ドラゴンへと 変身する 伝説の大魔王！キング形態に しんかすると 闇の覇者・真りゅうおうとなり 灼熱の 煉獄炎を 吐きだすぞ！',
    stageNames: ['りゅうおう(魔道士)', '竜王(ドラゴン)', '闇の覇者・真りゅうおう'],
  }),
  createCustomKaiju({
    id: 'water-dq-hargon',
    dexNumber: 46,
    element: 'water',
    type: 'dino',
    name: 'ハーゴン＆シドー',
    roar: 'グオォォォッ！すべてを 破壊する！！',
    specialMove: '絶対零度・邪神イオナズン',
    stars: 5,
    titleBadge: '邪神官が呼び出しし 破壊の邪神',
    description: '邪神の 杖を あやつる 大神官ハーゴンと、6本腕をもつ 破壊神シドーの 最強大魔王タッグ！キング形態に しんかすると 邪神の 真の力が 解き放たれるぞ！',
    stageNames: ['大神官ハーゴン', '破壊神シドー', '邪神ハーゴン＆真シドー'],
  }),
  createCustomKaiju({
    id: 'thunder-dq-dreamb',
    dexNumber: 47,
    element: 'thunder',
    type: 'robot',
    name: 'ダークドレアム',
    roar: 'ワタシハ 破壊ト 殺リクノ 神ナリ！！',
    specialMove: 'ギガスロー・グランドクロス',
    stars: 5,
    titleBadge: '二刀流の魔剣をもつ 破壊と殺りくの神',
    description: '巨大な 二刀流の 魔神剣を ふるい、黄金の 雷で すべてを なぎ払う 伝説の魔神！キング形態に しんかすると どんな 大魔王をも 圧倒する 究極の力を 得るぞ！',
    stageNames: ['プチドレアム', '魔神ダークドレアム', '破壊神・真ダークドレアム'],
  }),
  createCustomKaiju({
    id: 'nature-dq-pisaro',
    dexNumber: 56,
    element: 'nature',
    type: 'beast',
    name: 'デスピサロ',
    roar: 'グガァァァッ！進化の秘法よ！！',
    specialMove: 'いてつく波動・暗黒マダンテ',
    stars: 5,
    titleBadge: '進化の秘法で 覚醒せし 魔族の王',
    description: '黄金の うでわで「進化の秘法」を つかい、4本の 剛腕をもつ 巨大魔獣へと 変貌した 魔族の王！キング形態に しんかすると 神をも 超える 究極進化をとげるぞ！',
    stageNames: ['魔剣士ピサロ', 'デスピサロ', '究極進化・真デスピサロ'],
  }),
  createCustomKaiju({
    id: 'fire-dq-mildrath',
    dexNumber: 57,
    element: 'fire',
    type: 'beast',
    name: 'ミルドラース',
    roar: 'フハハハ… 愚かな人間どもよ、魔界の炎に焼かれるがよい！',
    specialMove: '煉獄の業火・真イオナズン',
    stars: 5,
    titleBadge: '冥界の底に君臨せし 魔界の王',
    description: '白髪の老人魔導士から、黄金の巨大な角と鋭い爪をもつ魔界の巨獣へと変貌をとげる大魔王！キング形態にしんかすると全魔界を統べる「魔界神・真ミルドラース」となり、大地をも溶かす灼熱の爆炎を放つぞ！',
    stageNames: ['魔導士ミルドラース', '大魔王ミルドラース', '魔界神・真ミルドラース'],
  }),
  createCustomKaiju({
    id: 'water-dq-zoma',
    dexNumber: 58,
    element: 'water',
    type: 'robot',
    name: '大魔王ゾーマ',
    roar: '我が名はゾーマ… 全てを滅ぼす者なり！',
    specialMove: 'いてつく波動・真マヒャデドス',
    stars: 5,
    titleBadge: '凍てつく波動を放つ 漆黒の絶対大魔王',
    description: '青い肌と漆黒のローブ、威厳ある邪悪な角冠を戴くドラクエ史上最高峰の大魔王！キング形態にしんかすると「闇の衣」をまとい、すべての攻撃を無力化する凍てつく波動と絶対零度の吹雪で世界を凍てつかせるぞ！',
    stageNames: ['ちびゾーマ', '大魔王ゾーマ', '闇の衣・真ゾーマ'],
  }),
  createCustomKaiju({
    id: 'thunder-dq-estark',
    dexNumber: 59,
    element: 'thunder',
    type: 'dino',
    name: '地獄の帝王エスターク',
    roar: 'グハハハッ！何者だ 我が眠りを妨げる者は！',
    specialMove: 'ジゴスパーク・しゃくねつの地獄剣',
    stars: 5,
    titleBadge: '太古の眠りより目覚めし 地獄の帝王',
    description: '地底深くで幾万年も眠り続けていた伝説の帝王！巨大な二刀の大剣を振るい、キング形態にしんかすると青白く神気覚醒した「真エスターク」となり、雷光をまとった神速の連撃ですべてを切り裂くぞ！',
    stageNames: ['プチエスターク', '地獄の帝王エスターク', '覚醒帝王・真エスターク'],
  }),
  createCustomKaiju({
    id: 'nature-dq-rhapthorne',
    dexNumber: 60,
    element: 'nature',
    type: 'dragon',
    name: '暗黒神ラプソーン',
    roar: 'グオォォォン… 暗黒の世が 訪れたのだ！',
    specialMove: '暗黒彗星・神罰マダンテ',
    stars: 5,
    titleBadge: '暗黒の結界を破りし 巨神・暗黒神',
    description: '暗黒の結界を破って世界を闇に沈めた巨大な暗黒神！キング形態にしんかすると全宇宙の闇を取り込んだ「真・暗黒巨神ラプソーン」となり、天空から無数の暗黒彗星とマダンテを降り注がせるぞ！',
    stageNames: ['小悪魔ラプソーン', '暗黒神ラプソーン', '真・暗黒巨神ラプソーン'],
  }),
  createCustomKaiju({
    id: 'fire-dq-vearn',
    dexNumber: 69,
    element: 'fire',
    type: 'robot',
    name: '真・大魔王バーン',
    roar: '知らなかったのか…？ 大魔王からは 逃げられない…！！',
    specialMove: '天地魔闘の構え・カイザーフェニックス',
    stars: 5,
    titleBadge: '👑 全魔界の絶対神・天地魔闘の構え',
    description: '老バーンから真の肉体を取り戻した 究極絶対の最強大魔王！神の技「天地魔闘の構え」であらゆる攻撃を破り、暗黒の不死鳥「カイザーフェニックス」ですべてを灰燼に帰す！',
    stageNames: ['大魔王バーン(老人)', '大魔王バーン(真の肉体)', '鬼眼王・真バーン'],
  }),

  // =========================================================================
  // 🐉 ドラゴンボール・伝説の超戦士 No.70〜73（孫悟空・ベジータ・ピッコロ・ブロリー）
  // =========================================================================
  createCustomKaiju({
    id: 'fire-db-goku',
    dexNumber: 70,
    element: 'fire',
    type: 'beast',
    name: '孫悟空',
    roar: 'オラ悟空！いっちょやってみっか！',
    specialMove: 'かめはめ波・超元気玉',
    stars: 5,
    titleBadge: '地球育ちの伝説の超サイヤ人',
    description: '強敵と戦うのが大好きな地球育ちのサイヤ人！キング形態にしんかすると神の領域「身勝手の極意」へと覚醒し、銀色の超オーラをまとって超光速のかめはめ波を放つぞ！',
    stageNames: ['孫悟空', '超サイヤ人孫悟空', '身勝手の極意・孫悟空'],
    realColors: { primary: '#f97316', secondary: '#1d4ed8', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'thunder-db-vegeta',
    dexNumber: 71,
    element: 'thunder',
    type: 'beast',
    name: 'ベジータ',
    roar: 'オレはサイヤ人の王子、ベジータ様だ！',
    specialMove: 'ファイナルフラッシュ・ギャリック砲',
    stars: 5,
    titleBadge: '誇り高き戦闘民族サイヤ人の王子',
    description: '限界を超え続ける誇り高きサイヤ人の王子！キング形態にしんかすると破壊神の力に目覚めた「我儘の極意・ベジータ」となり、すべてを粉砕する紫のビッグバンアタックを炸裂させるぞ！',
    stageNames: ['ベジータ', '超サイヤ人ベジータ', '我儘の極意・ベジータ'],
    realColors: { primary: '#1e3a8a', secondary: '#ffffff', accent: '#eab308' },
  }),
  createCustomKaiju({
    id: 'nature-db-piccolo',
    dexNumber: 72,
    element: 'nature',
    type: 'dino',
    name: 'ピッコロ',
    roar: '待たせたな…！魔貫光殺砲ーーッ！！',
    specialMove: '魔貫光殺砲・激震魔球',
    stars: 5,
    titleBadge: 'ナメック星の叡智と武の超戦士',
    description: '冷静沈着な頭脳と高い戦闘力をもつナメック星の超戦士！キング形態にしんかすると潜在能力が極限突破した「オレンジピッコロ」となり、超巨大な剛腕と激震の魔弾で敵を圧倒するぞ！',
    stageNames: ['ピッコロ', '超ナメック星人ピッコロ', 'オレンジピッコロ'],
    realColors: { primary: '#16a34a', secondary: '#581c87', accent: '#f97316' },
  }),
  createCustomKaiju({
    id: 'nature-db-broly',
    dexNumber: 73,
    element: 'nature',
    type: 'dragon',
    name: 'ブロリー',
    roar: 'ウガァァァッ！！オレの力は…無限だぁぁぁっ！！',
    specialMove: 'ギガンティックミーティア・オメガブラスター',
    stars: 5,
    titleBadge: '暴走せし 伝説の超サイヤ人',
    description: '底なしの潜在能力を秘めた伝説の超サイヤ人！キング形態にしんかするとエメラルドの超闘気をまとった「伝説の超サイヤ人・フルパワーブロリー」となり、惑星をも粉砕する巨大エネルギー弾を叩き込むぞ！',
    stageNames: ['ブロリー(怒り)', '超サイヤ人ブロリー', '伝説の超サイヤ人ブロリー'],
    realColors: { primary: '#84cc16', secondary: '#15803d', accent: '#dc2626' },
  }),

  // =========================================================================
  // 🍄 スーパーマリオ・キノコ王国の英雄たち（マリオ・ルイージ・クッパ・ヨッシー）
  // =========================================================================
  createCustomKaiju({
    id: 'fire-mario-mario',
    element: 'fire',
    type: 'beast',
    name: 'マリオ',
    roar: 'マンマ・ミーア！レッツゴー！',
    specialMove: 'ファイアフラワー・スーパースターラッシュ',
    stars: 5,
    titleBadge: 'キノコ王国のスーパースター',
    description: 'どんな困難もジャンプで乗り越えるキノコ王国の大ヒーロー！キング形態にしんかすると無敵の「スーパースター・マリオ」となり、全身が虹色に輝きながら超スピードで敵をふきとばすぞ！',
    stageNames: ['マリオ', 'ファイアマリオ', '無敵スター・マリオ'],
    realColors: { primary: '#dc2626', secondary: '#2563eb', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'thunder-mario-luigi',
    element: 'thunder',
    type: 'beast',
    name: 'ルイージ',
    roar: 'オバケなんてこわくないぞ！レッツゴー、ルイージ！',
    specialMove: 'オバキューム・グレートサンダーボルト',
    stars: 5,
    titleBadge: '奇跡を起こす緑の勇者',
    description: 'ちょっぴり臆病だけど勇気は人一倍なマリオの双子の弟！キング形態にしんかすると電撃をまとう「エレキサンダー・ルイージ」となり、オバキュームから放つメガボルトショックで悪霊も魔王も一網打尽だ！',
    stageNames: ['ルイージ', 'オバキューム・ルイージ', 'エレキサンダー・ルイージ'],
    realColors: { primary: '#16a34a', secondary: '#1e3a8a', accent: '#22c55e' },
  }),
  createCustomKaiju({
    id: 'fire-mario-bowser',
    element: 'fire',
    type: 'dragon',
    name: '大魔王クッパ',
    roar: 'ガハハハッ！ワガハイこそが最強の大魔王クッパ様だ！',
    specialMove: 'ギガファイアブレス・スピニングシェル',
    stars: 5,
    titleBadge: 'トゲ甲羅の大魔王',
    description: '鋭いトゲ甲羅と灼熱の火炎放射をもつカメ族の大魔王！キング形態にしんかすると超巨大な漆黒の「フューリークッパ」へと暴走進化し、空を覆うほどのメガトン火炎弾で大地を揺るがすぞ！',
    stageNames: ['クッパ', 'ギガクッパ', 'フューリークッパ'],
    realColors: { primary: '#eab308', secondary: '#15803d', accent: '#ef4444' },
  }),
  createCustomKaiju({
    id: 'nature-mario-yoshi',
    element: 'nature',
    type: 'dino',
    name: 'ヨッシー',
    roar: 'ヨッシ〜！ぽこぽこタマゴなげ〜！',
    specialMove: 'メガタマゴキャノン・ヒップドロップ',
    stars: 5,
    titleBadge: '頼れる大食漢の恐竜ヒーロー',
    description: 'なんでもペロリと食べちゃう優しくて力持ちな恐竜！キング形態にしんかすると羽が生えた「フライング・ヨッシー」となり、空高くからレインボーエッグの連射ヒップドロップで大爆発を起こすぞ！',
    stageNames: ['ヨッシー', 'タマゴシューター・ヨッシー', 'レインボー・メガヨッシー'],
    realColors: { primary: '#22c55e', secondary: '#ffffff', accent: '#ef4444' },
  }),

  // =========================================================================
  // ⛏️ マインクラフト・無限世界の冒険者＆魔獣（スティーブ・クリーパー・エンダーマン・エンダードラゴン）
  // =========================================================================
  createCustomKaiju({
    id: 'water-mc-steve',
    element: 'water',
    type: 'robot',
    name: 'スティーブ',
    roar: 'ダイヤのつるぎで勝負だ！マイクラの世界を冒険するぞ！',
    specialMove: 'ネザライトフルアーマー・ダイヤモンドスラッシュ',
    stars: 5,
    titleBadge: '無限の世界を生き抜く伝説のクラフター',
    description: '木を素手でなぎ倒し、無限の世界を建築・冒険する伝説のクラフター！キング形態にしんかすると最強装備「ネザライト神装スティーブ」となり、ダイヤモンドの剣と不死のトーテムで完全無欠の強さを誇るぞ！',
    stageNames: ['スティーブ', 'ダイヤモンド・スティーブ', 'ネザライト神装・スティーブ'],
    realColors: { primary: '#06b6d4', secondary: '#3b82f6', accent: '#7c3aed' },
  }),
  createCustomKaiju({
    id: 'nature-mc-creeper',
    element: 'nature',
    type: 'beast',
    name: 'クリーパー',
    roar: 'シューーーッ……ドッカーーーン！！！',
    specialMove: 'メガトン自爆ブラスト・帯電ハイパーボム',
    stars: 5,
    titleBadge: '足音なき神出鬼没の爆発王',
    description: '足音もなく忍び寄り、緑のモザイク模様で擬態する大人気モンスター！キング形態にしんかすると雷に打たれて青い電磁オーラを放つ「青雷の帯電クリーパー」となり、通常の倍以上の超巨大クレーター爆発を叩き込むぞ！',
    stageNames: ['クリーパー', '起爆クリーパー', '青雷の帯電クリーパー'],
    realColors: { primary: '#22c55e', secondary: '#15803d', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'thunder-mc-enderman',
    element: 'thunder',
    type: 'robot',
    name: 'エンダーマン',
    roar: 'ヴヴヴ…目を合わすな！テレポートだ！',
    specialMove: 'ディメンションテレポート・エンダーパールボム',
    stars: 5,
    titleBadge: '異次元を跳躍する漆黒の影',
    description: '異次元エンドからやってきた長身の漆黒の怪物！目を見た者をどこまでも瞬間移動で追い詰める。キング形態にしんかすると「虚空の覇者・エンダーロード」となり、紫の空間歪曲オーラとともに地形ブロックを丸ごと投げ飛ばすぞ！',
    stageNames: ['エンダーマン', '激昂エンダーマン', '虚空の覇者・エンダーロード'],
    realColors: { primary: '#0f172a', secondary: '#a855f7', accent: '#e879f9' },
  }),
  createCustomKaiju({
    id: 'water-mc-enderdragon',
    element: 'water',
    type: 'dragon',
    name: 'エンダードラゴン',
    roar: 'グオオオッ！虚空の覇者、エンダードラゴンだ！',
    specialMove: 'ドラゴンブレス・エンドクリスタルバースト',
    stars: 5,
    titleBadge: '果ての世界を支配する虚空の黒竜',
    description: '異次元「ジ・エンド」の空に君臨する巨大な漆黒のドラゴン！キング形態にしんかするとエンドクリスタルの全エネルギーを取り込んだ「覚醒・神話竜エンダードラゴン」となり、紫の酸性ドラゴンブレスで大地を一瞬で灰燼に帰すぞ！',
    stageNames: ['エンダードラゴン', '黒曜石の暴君エンダードラゴン', '覚醒・神話竜エンダードラゴン'],
    realColors: { primary: '#1e1b4b', secondary: '#9333ea', accent: '#ec4899' },
  }),

  // =========================================================================
  // ⚔️ 鬼滅の刃・鬼殺隊と柱たち（竈門炭治郎・竈門禰豆子・我妻善逸・嘴平伊之助・煉獄杏寿郎・冨岡義勇・胡蝶しのぶ・宇髄天元）
  // =========================================================================
  createCustomKaiju({
    id: 'water-kmt-tanjiro',
    element: 'water',
    type: 'beast',
    name: '竈門炭治郎',
    roar: '心を燃やせ！全集中・水の呼吸！！',
    specialMove: 'ヒノカミ神楽・碧羅の天',
    stars: 5,
    titleBadge: '不屈の心を宿す日の呼吸の継承者',
    description: '家族思いでまっすぐな心をもつ鬼殺隊の剣士！キング形態にしんかすると日輪刀が真っ赤に染まる「ヒノカミ神楽・極限炭治郎」となり、燃え盛る巨大な炎龍の斬撃で悪鬼を一刀両断するぞ！',
    stageNames: ['竈門炭治郎', '水の呼吸・炭治郎', 'ヒノカミ神楽・極限炭治郎'],
    realColors: { primary: '#15803d', secondary: '#0f172a', accent: '#ef4444' },
  }),
  createCustomKaiju({
    id: 'fire-kmt-nezuko',
    element: 'fire',
    type: 'beast',
    name: '竈門禰豆子',
    roar: 'ムーッ！血鬼術・爆血ーーッ！！',
    specialMove: '血鬼術・爆血烈火脚',
    stars: 5,
    titleBadge: '人を守り鬼と戦う心優しき鬼の妹',
    description: '竹筒をくわえ、人を喰らわず睡眠で回復する心優しき妹！キング形態にしんかすると額に角が生え全身に葉紋様が浮かぶ「鬼化進行・覚醒禰豆子」となり、紅蓮に燃え上がるピンクの爆血炎で敵を浄化するぞ！',
    stageNames: ['竈門禰豆子', '爆血・禰豆子', '鬼化進行・覚醒禰豆子'],
    realColors: { primary: '#f472b6', secondary: '#78350f', accent: '#ef4444' },
  }),
  createCustomKaiju({
    id: 'thunder-kmt-zenitsu',
    element: 'thunder',
    type: 'beast',
    name: '我妻善逸',
    roar: '雷の呼吸・壱ノ型…霹靂一閃・神速ッ！！',
    specialMove: '霹靂一閃・八連・火雷神',
    stars: 5,
    titleBadge: '一撃必殺の金色の閃光',
    description: '普段は臆病だが眠りに落ちると神速の居合斬りを放つ剣士！キング形態にしんかすると目覚めたまま放つ究極奥義「雷の呼吸・漆ノ型・火雷神」となり、金色の雷龍となって光速で戦場を駆け抜けるぞ！',
    stageNames: ['我妻善逸', '居合抜刀・善逸', '漆ノ型・火雷神善逸'],
    realColors: { primary: '#facc15', secondary: '#f97316', accent: '#ffffff' },
  }),
  createCustomKaiju({
    id: 'nature-kmt-inosuke',
    element: 'nature',
    type: 'beast',
    name: '嘴平伊之助',
    roar: '猪突猛進！猪突猛進！！オレ様のお通りだァッ！！',
    specialMove: '獣の呼吸・伍ノ牙・狂い裂き',
    stars: 5,
    titleBadge: '野生の勘と二刀流の猪頭剣士',
    description: '猪の頭をかぶり、山で育った超人的な柔軟性と感覚をもつ野性児！キング形態にしんかすると「獣王覚醒・伊之助」となり、ギザギザの二刀流日輪刀を嵐のように振り回して敵陣を粉砕するぞ！',
    stageNames: ['嘴平伊之助', '二刀流・伊之助', '獣王覚醒・伊之助'],
    realColors: { primary: '#94a3b8', secondary: '#1e3a8a', accent: '#3b82f6' },
  }),
  createCustomKaiju({
    id: 'fire-kmt-rengoku',
    element: 'fire',
    type: 'beast',
    name: '煉獄杏寿郎',
    roar: '心を燃やせ！炎の呼吸・奥義…玖ノ型・煉獄ーーッ！！',
    specialMove: '炎の呼吸・奥義・玖ノ型・煉獄',
    stars: 5,
    titleBadge: '熱き魂をもつ誇り高き炎柱',
    description: '無限列車で人々を守り抜いた、炎のように熱い魂をもつ鬼殺隊の炎柱！キング形態にしんかすると紅蓮の闘気が全身から噴き上がる「炎柱・奥義玖ノ型煉獄」となり、地を薙ぎ大地を融かす灼熱の猛虎と業火を放つぞ！',
    stageNames: ['煉獄杏寿郎', '炎の呼吸・盛炎のうねり', '炎柱・奥義玖ノ型煉獄'],
    realColors: { primary: '#f97316', secondary: '#dc2626', accent: '#fde047' },
  }),
  createCustomKaiju({
    id: 'water-kmt-giyu',
    element: 'water',
    type: 'beast',
    name: '冨岡義勇',
    roar: '生殺与奪の権を他人に握らせるな！全集中・拾壱ノ型…凪！',
    specialMove: '水の呼吸・拾壱ノ型・凪',
    stars: 5,
    titleBadge: '静水のごとき無敵の間合いを誇る水柱',
    description: '炭治郎を鬼殺隊へと導いた冷静沈着な水柱！キング形態にしんかすると完全静寂の結界をまとう「拾壱ノ型・神域の凪・義勇」となり、敵のあらゆる攻撃を波紋ひとつ立てず無力化して反撃の激流を浴びせるぞ！',
    stageNames: ['冨岡義勇', '水柱・義勇', '拾壱ノ型・神域の凪・義勇'],
    realColors: { primary: '#1e3a8a', secondary: '#991b1b', accent: '#0284c7' },
  }),
  createCustomKaiju({
    id: 'nature-kmt-shinobu',
    element: 'nature',
    type: 'beast',
    name: '胡蝶しのぶ',
    roar: 'もしも〜し、大丈夫ですか？蟲の呼吸・蝶ノ舞・戯れ！',
    specialMove: '蟲の呼吸・蝶ノ舞・戯れ・藤の花連撃',
    stars: 5,
    titleBadge: '蝶のように舞い藤の毒を放つ蟲柱',
    description: '優雅な笑顔の裏に強い意志を秘めた鬼殺隊の蟲柱！キング形態にしんかすると無数の虹色のアゲハ蝶が舞い散る「蟲柱・胡蝶の舞・極」となり、超光速の細剣突きで瞬く間に藤の花の猛毒を注入するぞ！',
    stageNames: ['胡蝶しのぶ', '蟲の呼吸・しのぶ', '蟲柱・胡蝶の舞・極'],
    realColors: { primary: '#a855f7', secondary: '#14b8a6', accent: '#ffffff' },
  }),
  createCustomKaiju({
    id: 'thunder-kmt-tengen',
    element: 'thunder',
    type: 'beast',
    name: '宇髄天元',
    roar: 'ド派手に行くぜェッ！音の呼吸・譜面が完成したァ！！',
    specialMove: '音の呼吸・伍ノ型・鳴弦奏々・爆破双刀',
    stars: 5,
    titleBadge: 'ド派手を愛する祭りの神・音柱',
    description: '巨大な鎖付き二刀流日輪刀と爆薬を自在に操る元忍の音柱！キング形態にしんかすると敵の攻撃リズムを完全に読み切る「祭りの神・譜面完成・天元」となり、雷鳴を轟かせる大爆発のシンフォニーで敵を木端微塵にするぞ！',
    stageNames: ['宇髄天元', '音の呼吸・天元', '祭りの神・譜面完成・天元'],
    realColors: { primary: '#facc15', secondary: '#0f172a', accent: '#dc2626' },
  }),

  // =========================================================================
  // ⚡ ポケモン・伝説と究極の激闘（エースバーン・カメックス・ディアルガ・ザシアン）
  // =========================================================================
  createCustomKaiju({
    id: 'fire-pkmn-cinderace',
    element: 'fire',
    type: 'beast',
    name: 'エースバーン',
    roar: 'バァーンッ！燃えるシュートを叩き込むぜ！',
    specialMove: 'キョダイカックス・かえんばん',
    stars: 5,
    titleBadge: 'ストライカー・火炎のウサギ騎士',
    description: '華麗なリフティングで火の玉サッカーボールを操る大人気ストライカー！キング形態にしんかすると巨大な超火球に乗った「キョダイマックス・エースバーン」となり、空から燃え盛る大隕石シュートをゴールに突き刺すぞ！',
    stageNames: ['エースバーン', '火炎ストライカー・エースバーン', 'キョダイマックス・エースバーン'],
    realColors: { primary: '#ffffff', secondary: '#dc2626', accent: '#f97316' },
  }),
  createCustomKaiju({
    id: 'water-pkmn-blastoise',
    element: 'water',
    type: 'dino',
    name: 'カメックス',
    roar: 'カメェェッ！背中の2門ロケット砲、フルパワー発射！',
    specialMove: 'ハイドロポンプ・キョダイホウゲキ',
    stars: 5,
    titleBadge: '二連重砲の甲羅戦車',
    description: '頑丈な甲羅に2門の超巨大水流ロケット砲を装備したカメ怪獣！キング形態にしんかすると背中に巨大な主砲と無数の大砲を載せた「キョダイマックス・カメックス」となり、津波のような高圧水流でどんな岩山も撃ち砕くぞ！',
    stageNames: ['カメックス', 'メガカメックス', 'キョダイマックス・カメックス'],
    realColors: { primary: '#2563eb', secondary: '#78350f', accent: '#94a3b8' },
  }),
  createCustomKaiju({
    id: 'thunder-pkmn-dialga',
    element: 'thunder',
    type: 'dragon',
    name: 'ディアルガ',
    roar: 'ゴオオォォッ！時を司る伝説の神竜、ディアルガ！',
    specialMove: 'ときのほうこう・ロアオブタイム',
    stars: 5,
    titleBadge: '時間を司るダイヤモンドの伝説神竜',
    description: 'シンオウ神話に語り継がれる、時間の流れを生み出し支配する伝説のポケモン！キング形態にしんかすると胸のダイヤモンドが眩く輝く「オリジンフォルム・ディアルガ」となり、時空を歪めて敵の動きを止め、次元を断ち切る咆哮を放つぞ！',
    stageNames: ['ディアルガ', '古代鋼竜ディアルガ', 'オリジンフォルム・ディアルガ'],
    realColors: { primary: '#1e3a8a', secondary: '#60a5fa', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'nature-pkmn-zacian',
    element: 'nature',
    type: 'beast',
    name: 'ザシアン',
    roar: 'ウォオオッ！妖精王の聖剣、きょじゅうざん！！',
    specialMove: 'きょじゅうざん・ベヒーモスブレード',
    stars: 5,
    titleBadge: '聖剣をくわえし歴戦の妖精王',
    description: 'ガラル地方を厄災から救った、金色の聖剣をくわえて戦う伝説の勇者！キング形態にしんかすると黄金の翼状の装甲をまとった「剣の王・聖神ザシアン」となり、どんな巨大な怪獣をも光の一太刀で真っ二つに斬り裂くぞ！',
    stageNames: ['ザシアン', '歴戦の勇者ザシアン', '剣の王・聖神ザシアン'],
    realColors: { primary: '#0284c7', secondary: '#f43f5e', accent: '#facc15' },
  }),

  // =========================================================================
  // 🪲 実在こんちゅう大図鑑 No.25〜No.60（全36種）
  // =========================================================================

  // --- カブトムシ系（kabuto：10種 No.25〜No.34） ---
  createCustomKaiju({
    id: 'nature-kabuto-1',
    dexNumber: 25,
    category: 'insect',
    element: 'nature',
    type: 'kabuto',
    name: 'カブトムシ',
    insectStyle: 'y-horn',
    roar: 'ブォォン！ガツン！',
    specialMove: 'すくいあげ ツノなげ',
    stars: 5,
    titleBadge: '日本の森の王様',
    description: '先が4つに分かれたY字のツノで、あいてを豪快に投げ飛ばす日本の大人気カブトムシ！',
    realColors: { primary: '#5c2818', secondary: '#3e1a0f', accent: '#fbbf24' },
    insectInfo: {
      habitat: '日本のクヌギやコナラの雑木林',
      food: 'あまい樹液・昆虫ゼリー',
      realSize: '約 6〜8 センチ',
      trivia: '先が4つに分かれたY字のツノを相手のお腹の下に入れて、豪快に投げ飛ばす日本の森の王様！',
    },
  }),
  createCustomKaiju({
    id: 'nature-kabuto-2',
    dexNumber: 26,
    category: 'insect',
    element: 'nature',
    type: 'kabuto',
    name: 'コカブト',
    insectStyle: 'y-horn',
    roar: 'ブブッ！カチッ！',
    specialMove: 'ミニホーン・タックル',
    stars: 4,
    titleBadge: '肉食のミニカブト',
    description: '小柄だけど力持ち！樹液ではなく他の小さな虫を食べる珍しい肉食カブトムシ！',
    realColors: { primary: '#1e293b', secondary: '#334155', accent: '#94a3b8' },
    insectInfo: {
      habitat: '日本の森や林',
      food: 'ほかの小さな虫（肉食）',
      realSize: '約 2 センチ',
      trivia: '樹液ではなく他の虫を食べる珍しいカブトムシ！胸に丸いへこみがあるのが特徴だよ！',
    },
  }),
  createCustomKaiju({
    id: 'fire-kabuto-1',
    dexNumber: 27,
    category: 'insect',
    element: 'fire',
    type: 'kabuto',
    name: 'ヘラクレスオオカブト',
    insectStyle: 'long-horn',
    roar: 'ブォォォン！ガシィッ！',
    specialMove: 'ヘラクレス・ギガホーン投げ',
    stars: 5,
    titleBadge: '世界最大のカブトムシ',
    description: '世界最長の巨大なツノをもつ無敵の王者！自分の体重の100倍を持ち上げる怪力！',
    realColors: { primary: '#eab308', secondary: '#1e293b', accent: '#fef08a' },
    insectInfo: {
      habitat: '中南米の熱帯雨林（ジャングル）',
      food: '樹液や腐ったフルーツ',
      realSize: '約 15〜17 センチ（世界最大！）',
      trivia: '世界でいちばん大きなカブトムシ！自分の体重の100倍もの重さを持ち上げられる超ちからもち！',
    },
  }),
  createCustomKaiju({
    id: 'fire-kabuto-2',
    dexNumber: 28,
    category: 'insect',
    element: 'fire',
    type: 'kabuto',
    name: 'エレファスゾウカブト',
    insectStyle: 'heavy-beetle',
    roar: 'ズシィィン！ブォン！',
    specialMove: 'ヘビー級 メガスタンプ',
    stars: 5,
    titleBadge: '世界最重量の重戦車',
    description: 'カブトムシの中で体重世界一！全身に黄金色のビロード毛が生えた巨大重戦車！',
    realColors: { primary: '#ca8a04', secondary: '#422006', accent: '#fde047' },
    insectInfo: {
      habitat: 'メキシコ〜中央アメリカの森',
      food: '樹液や甘い果物',
      realSize: '約 12〜13 センチ（世界最重量！）',
      trivia: 'カブトムシの中で体重が世界一おもい重戦車！体中に黄色くて細かいビロードのような毛が生えているよ！',
    },
  }),
  createCustomKaiju({
    id: 'fire-kabuto-3',
    dexNumber: 29,
    category: 'insect',
    element: 'fire',
    type: 'kabuto',
    name: 'ゴライアスオオツノハナムグリ',
    insectStyle: 'heavy-beetle',
    roar: 'ブォォォーーン！',
    specialMove: 'ゴライアス・ジェット体当たり',
    stars: 5,
    titleBadge: '世界最大級のコガネムシ',
    description: '白と黒の幾何学模様が超クール！ジェット機のように高速飛行する巨大甲虫！',
    realColors: { primary: '#f8fafc', secondary: '#451a03', accent: '#f59e0b' },
    insectInfo: {
      habitat: 'アフリカのジャングル',
      food: '樹液や熟した果物',
      realSize: '約 10〜11 センチ',
      trivia: '白と黒のカッコいいしま模様！後ろ羽だけを広げてジェット機のように速く飛ぶ世界最大級のコガネムシ！',
    },
  }),
  createCustomKaiju({
    id: 'water-kabuto-1',
    dexNumber: 30,
    category: 'insect',
    element: 'water',
    type: 'kabuto',
    name: 'ネプチューンオオカブト',
    insectStyle: 'three-horn',
    roar: 'ブォン！ザッパーン！',
    specialMove: 'ネプチューン・4本ヅノホールド',
    stars: 5,
    titleBadge: '海の神の名をもつ漆黒大角',
    description: '長い胸角の横に2本の小角を持つ合計4本ツノ！漆黒のボディが神々しい大カブト！',
    realColors: { primary: '#0f172a', secondary: '#1e293b', accent: '#38bdf8' },
    insectInfo: {
      habitat: '南米アンデス山脈の涼しい森',
      food: '木や果物の汁',
      realSize: '約 13〜14 センチ',
      trivia: '海の神様（ネプチューン）の名前を持ち、長いツノの横に小さなツノがある合計4本ツノの黒い大カブト！',
    },
  }),
  createCustomKaiju({
    id: 'water-kabuto-2',
    dexNumber: 31,
    category: 'insect',
    element: 'water',
    type: 'kabuto',
    name: 'サタンオオカブト',
    insectStyle: 'long-horn',
    roar: 'ブォォン！シュバッ！',
    specialMove: 'サタン・クラウドバスター',
    stars: 5,
    titleBadge: '霧の森の幻黒カブト',
    description: '雲の上の霧深い森に棲む幻の黒カブト！胸角の裏側に生えるオレンジ色の毛が目印！',
    realColors: { primary: '#1e293b', secondary: '#0f172a', accent: '#f97316' },
    insectInfo: {
      habitat: 'ボリビアの霧が深い山の森',
      food: '樹液や果物',
      realSize: '約 10〜11 センチ',
      trivia: '雲の上の涼しい森にだけ住む幻の黒カブト！上のツノの裏側にオレンジ色のフサフサした毛が生えているよ！',
    },
  }),
  createCustomKaiju({
    id: 'thunder-kabuto-1',
    dexNumber: 32,
    category: 'insect',
    element: 'thunder',
    type: 'kabuto',
    name: 'コーカサスオオカブト',
    insectStyle: 'three-horn',
    roar: 'バリバリッ！ブォォン！',
    specialMove: 'スリーホーン・フルチャージ',
    stars: 5,
    titleBadge: 'アジア最強の暴れん坊',
    description: '金属光沢の青緑ボディと3本の長大なツノ！相手を挟み上げてへし折るアジア最強格！',
    realColors: { primary: '#064e3b', secondary: '#0f172a', accent: '#facc15' },
    insectInfo: {
      habitat: '東南アジアのジャングル',
      food: '樹液や甘い果物',
      realSize: '約 12〜13 センチ',
      trivia: '3本の長いツノと青緑に光る金属のようなボディを持つ、アジア最強の暴れん坊カブトムシ！',
    },
  }),
  createCustomKaiju({
    id: 'thunder-kabuto-2',
    dexNumber: 33,
    category: 'insect',
    element: 'thunder',
    type: 'kabuto',
    name: 'アトラスオオカブト',
    insectStyle: 'three-horn',
    roar: 'ブォン！ガシィッ！',
    specialMove: 'アトラス・トリプルホーン',
    stars: 4,
    titleBadge: '巨人神のトリプルホーン',
    description: '天を支える巨人の名をもつ3本角！敏捷な動きと激しい闘争心で大人気のカブト！',
    realColors: { primary: '#451a03', secondary: '#1c1917', accent: '#fbbf24' },
    insectInfo: {
      habitat: '東南アジアの森',
      food: '樹液や果物',
      realSize: '約 8〜10 センチ',
      trivia: '地球を支える巨人の神様「アトラス」の名前がついた、3本ツノがカッコいい大人気カブトムシ！',
    },
  }),
  createCustomKaiju({
    id: 'thunder-kabuto-3',
    dexNumber: 34,
    category: 'insect',
    element: 'thunder',
    type: 'kabuto',
    name: 'ゴホンヅノカブト',
    insectStyle: 'three-horn',
    roar: 'ブォォン！ドゴォン！',
    specialMove: 'ファイブホーン・クラッシュ',
    stars: 5,
    titleBadge: '驚異の五本角甲虫',
    description: '頭と胸に合計5本ものツノ！鮮やかな黄褐色の上羽をもち、竹林に集まる珍種！',
    realColors: { primary: '#d97706', secondary: '#1e293b', accent: '#fde047' },
    insectInfo: {
      habitat: '東南アジアの高い山の竹林',
      food: '竹から出る樹液',
      realSize: '約 7〜8 センチ',
      trivia: 'なんと頭と胸に合計5本ものツノが生えているびっくりカブトムシ！黄色い羽もおしゃれだね！',
    },
  }),

  // --- クワガタムシ系（kuwagata：9種 No.35〜No.43） ---
  createCustomKaiju({
    id: 'nature-kuwagata-1',
    dexNumber: 35,
    category: 'insect',
    element: 'nature',
    type: 'kuwagata',
    name: 'オオクワガタ',
    insectStyle: 'o-jaw',
    roar: 'ガシィッ！ギチチッ！',
    specialMove: 'おおアゴ まんりきばさみ',
    stars: 5,
    titleBadge: '日本の黒いダイヤ',
    description: '極太の大アゴと重厚な黒光り！3〜4年も長生きする日本を代表するクワガタの王様！',
    realColors: { primary: '#1e293b', secondary: '#0f172a', accent: '#ef4444' },
    insectInfo: {
      habitat: '日本のクヌギの古い森',
      food: 'クヌギの甘い樹液',
      realSize: '約 5〜7.5 センチ',
      trivia: '「黒いダイヤ」と呼ばれる日本のクワガタの王様！木の穴（ウロ）に隠れて冬眠し、3〜4年も長生きするよ！',
    },
  }),
  createCustomKaiju({
    id: 'nature-kuwagata-2',
    dexNumber: 36,
    category: 'insect',
    element: 'nature',
    type: 'kuwagata',
    name: 'ノコギリクワガタ',
    insectStyle: 'curved-jaw',
    roar: 'ジャキィン！ガシッ！',
    specialMove: 'すいぎゅう ギザギザなげ',
    stars: 4,
    titleBadge: '水牛大顎のファイター',
    description: '水牛のツノのように湾曲したギザギザ大アゴ！赤褐色で戦闘力バツグンの人気者！',
    realColors: { primary: '#7c2d12', secondary: '#431407', accent: '#fb923c' },
    insectInfo: {
      habitat: '日本の雑木林',
      food: 'クヌギやコナラの樹液',
      realSize: '約 5〜7 センチ',
      trivia: '水牛（ウシ）のツノのように大きく曲がったギザギザの大アゴが自慢！木を蹴るとポロッと落ちてくるよ！',
    },
  }),
  createCustomKaiju({
    id: 'nature-kuwagata-3',
    dexNumber: 37,
    category: 'insect',
    element: 'nature',
    type: 'kuwagata',
    name: 'ミヤマクワガタ',
    insectStyle: 'crown-jaw',
    roar: 'ギチチッ！ガシィン！',
    specialMove: 'おうかん ミヤマホールド',
    stars: 5,
    titleBadge: '深山の王冠クワガタ',
    description: '頭の後ろに王冠状の突起と金色の微毛！涼しい高山を好む気品あふれるクワガタ！',
    realColors: { primary: '#78350f', secondary: '#451a03', accent: '#facc15' },
    insectInfo: {
      habitat: '日本の涼しい山の森',
      food: '樹液',
      realSize: '約 5〜7.5 センチ',
      trivia: '「ミヤマ」は深い山という意味！頭の後ろに王冠のような出っ張りがあり、体に金色のうぶ毛が生えているよ！',
    },
  }),
  createCustomKaiju({
    id: 'fire-kuwagata-1',
    dexNumber: 38,
    category: 'insect',
    element: 'fire',
    type: 'kuwagata',
    name: 'ギラファノコギリクワガタ',
    insectStyle: 'long-jaw',
    roar: 'シャキィィン！ガシッ！',
    specialMove: 'ロングシザー・ギロチン',
    stars: 5,
    titleBadge: '世界最長のキリンクワガタ',
    description: '体長の半分を占める超長大なギザギザ大アゴ！キリンの名をもつ世界最長のクワガタ！',
    realColors: { primary: '#1e293b', secondary: '#ea580c', accent: '#fde047' },
    insectInfo: {
      habitat: '東南アジアの森',
      food: '広葉樹の樹液',
      realSize: '約 11〜12 センチ（世界最長！）',
      trivia: '「ギラファ」はキリンという意味！体の半分くらいある超ロングな大アゴを持つ、世界でいちばん長いクワガタ！',
    },
  }),
  createCustomKaiju({
    id: 'fire-kuwagata-2',
    dexNumber: 39,
    category: 'insect',
    element: 'fire',
    type: 'kuwagata',
    name: 'パラワンオオヒラタクワガタ',
    insectStyle: 'o-jaw',
    roar: 'ゴキィッ！ガシィィン！',
    specialMove: 'パラワン・クラッシュバイス',
    stars: 5,
    titleBadge: '挟力世界最強の巨兵',
    description: '太く長い大アゴの挟む力は甲虫界最強！どんな相手も真っ二つにする無敗のファイター！',
    realColors: { primary: '#0f172a', secondary: '#334155', accent: '#f43f5e' },
    insectInfo: {
      habitat: 'フィリピンのパラワン島',
      food: '樹液や果物',
      realSize: '約 10〜11 センチ',
      trivia: '挟む力がクワガタの中で世界最強クラス！指を挟まれると血が出るほどパワフルなファイターだよ！',
    },
  }),
  createCustomKaiju({
    id: 'water-kuwagata-1',
    dexNumber: 40,
    category: 'insect',
    element: 'water',
    type: 'kuwagata',
    name: 'ニジイロクワガタ',
    insectStyle: 'curved-jaw',
    roar: 'キララン♪ ガシッ！',
    specialMove: 'レインボー・プリズムはさみ',
    stars: 5,
    titleBadge: '世界一美しい七色甲虫',
    description: '緑・赤・金の七色に輝く奇跡のクワガタ！反り上がった大アゴも特徴的な美の象徴！',
    realColors: { primary: '#0d9488', secondary: '#db2777', accent: '#facc15' },
    insectInfo: {
      habitat: 'オーストラリアの熱帯雨林',
      food: '樹液',
      realSize: '約 5〜6 センチ',
      trivia: '光の当たり方で緑・赤・青の七色にピカピカ輝く、世界でいちばん美しいクワガタムシ！',
    },
  }),
  createCustomKaiju({
    id: 'water-kuwagata-2',
    dexNumber: 41,
    category: 'insect',
    element: 'water',
    type: 'kuwagata',
    name: 'ルリクワガタ',
    insectStyle: 'o-jaw',
    roar: 'キラーン♪ カチッ！',
    specialMove: 'サファイア・ミニピンチ',
    stars: 4,
    titleBadge: '瑠璃色の宝石ミニクワガタ',
    description: '青く美しく輝く小さな宝石クワガタ！ブナの高山林でひっそり暮らす幻の美虫！',
    realColors: { primary: '#2563eb', secondary: '#1e3a8a', accent: '#93c5fd' },
    insectInfo: {
      habitat: '日本の高い山のブナ林',
      food: '木の芽の汁',
      realSize: '約 1.2 センチ',
      trivia: '小指の爪くらい小さいけれど、青い宝石サファイアのようにキラキラ輝く森の宝物だよ！',
    },
  }),
  createCustomKaiju({
    id: 'thunder-kuwagata-1',
    dexNumber: 42,
    category: 'insect',
    element: 'thunder',
    type: 'kuwagata',
    name: 'オウゴンオニクワガタ',
    insectStyle: 'long-jaw',
    roar: 'ピカーン！ジャキィン！',
    specialMove: 'ゴールデン・シザーブレイク',
    stars: 5,
    titleBadge: '全身黄金の金メダル甲虫',
    description: '乾くと全身が金メダルのように眩しく輝く！波打つ大アゴをもつ黄金の鬼クワガタ！',
    realColors: { primary: '#eab308', secondary: '#a16207', accent: '#fef08a' },
    insectInfo: {
      habitat: '東南アジアの高い山の森',
      food: '樹液',
      realSize: '約 7〜8 センチ',
      trivia: '全身が金メダルのようにピカピカの黄金色！雨が降ると黒っぽくなり、乾くとまた金色に戻る不思議なクワガタ！',
    },
  }),
  createCustomKaiju({
    id: 'thunder-kuwagata-2',
    dexNumber: 43,
    category: 'insect',
    element: 'thunder',
    type: 'kuwagata',
    name: 'タランドゥスオオツヤクワガタ',
    insectStyle: 'o-jaw',
    roar: 'ブルブルッ！ガシィン！',
    specialMove: 'バイブレーション・クラッシュ',
    stars: 5,
    titleBadge: '漆黒ピアノ光沢の震動王',
    description: 'ピアノのように艶やかな黒漆の体！威嚇するときに全身をバイブレーション震動させる！',
    realColors: { primary: '#090d16', secondary: '#334155', accent: '#fde047' },
    insectInfo: {
      habitat: 'アフリカのコンゴの森',
      food: '樹液やキノコ',
      realSize: '約 8〜9 センチ',
      trivia: 'グランドピアノのように黒くてツヤツヤ！威嚇するときに携帯電話みたいにブルブル体を震わせるよ！',
    },
  }),

  // --- カマキリ・ハチ・水生・甲虫系（hunter：9種 No.44〜No.52） ---
  createCustomKaiju({
    id: 'nature-hunter-1',
    dexNumber: 44,
    category: 'insect',
    element: 'nature',
    type: 'hunter',
    name: 'オオカマキリ',
    insectStyle: 'mantis',
    roar: 'シャキィン！シュバッ！',
    specialMove: 'でんこうせっか カマおとし',
    stars: 5,
    titleBadge: '草むらの名ハンター',
    description: 'トゲの生えた2本の大カマを電光石火で振り下ろす！草むら最強のプレデター！',
    realColors: { primary: '#16a34a', secondary: '#15803d', accent: '#bbf7d0' },
    insectInfo: {
      habitat: '日本の草原や森のまわり',
      food: 'バッタやチョウなどの虫',
      realSize: '約 8〜9.5 センチ',
      trivia: 'ギザギザのトゲがついた2本の大きなカマを0.1秒以下の速さで振り下ろす、草むらの名ハンター！',
    },
  }),
  createCustomKaiju({
    id: 'nature-hunter-2',
    dexNumber: 45,
    category: 'insect',
    element: 'nature',
    type: 'hunter',
    name: 'ナナホシテントウ',
    insectStyle: 'ladybug-jewel',
    roar: 'プイーン♪ キラッ！',
    specialMove: 'ラッキー・セブンアタック',
    stars: 4,
    titleBadge: '畑をまもる赤の星',
    description: '鮮やかな赤い背中に黒い星が7つ！害虫アブラムシを退治してくれる畑の味方！',
    realColors: { primary: '#ef4444', secondary: '#0f172a', accent: '#fde047' },
    insectInfo: {
      habitat: '日本中の野原・畑・公園',
      food: 'アブラムシ（野菜の害虫）',
      realSize: '約 0.8 センチ',
      trivia: '真っ赤な背中に黒い星が7つ！大切な野菜を枯らすアブラムシを毎日たくさん食べてくれる正義の味方！',
    },
  }),
  createCustomKaiju({
    id: 'nature-hunter-3',
    dexNumber: 46,
    category: 'insect',
    element: 'nature',
    type: 'hunter',
    name: 'ヤマトタマムシ',
    insectStyle: 'ladybug-jewel',
    roar: 'キラーン！ブーン♪',
    specialMove: 'エメラルド・ジュエルフラッシュ',
    stars: 5,
    titleBadge: '千年褪せぬ虹色の国宝虫',
    description: '緑と赤の金属光沢ストライプ！死後も何千年も色あせない日本の伝統的な宝石昆虫！',
    realColors: { primary: '#10b981', secondary: '#e11d48', accent: '#fde047' },
    insectInfo: {
      habitat: '日本のエノキやケヤキの森',
      food: 'エノキの葉っぱ',
      realSize: '約 3〜4 センチ',
      trivia: '何千年も色が消えない緑と赤の虹色ボディ！昔のお姫様の宝箱（玉虫厨子）の飾りにも使われた日本の宝石昆虫！',
    },
  }),
  createCustomKaiju({
    id: 'fire-hunter-1',
    dexNumber: 47,
    category: 'insect',
    element: 'fire',
    type: 'hunter',
    name: 'ハナカマキリ',
    insectStyle: 'mantis',
    roar: 'ヒラヒラ♪ シャキィン！',
    specialMove: 'フラワー・カモフラージュ斬り',
    stars: 5,
    titleBadge: '蘭の花に擬態する妖精',
    description: 'ピンクと白のランの花びらに完全擬態！蜜を吸いに来た獲物を一撃で仕留める！',
    realColors: { primary: '#f472b6', secondary: '#fdf2f8', accent: '#fde047' },
    insectInfo: {
      habitat: '東南アジアの熱帯雨林',
      food: '花に来るチョウやハチ',
      realSize: '約 6 センチ',
      trivia: 'ピンクと白の美しいランのお花にそっくり！自分がお花になりきって、蜜を吸いに来た虫をキャッチするよ！',
    },
  }),
  createCustomKaiju({
    id: 'fire-hunter-2',
    dexNumber: 48,
    category: 'insect',
    element: 'fire',
    type: 'hunter',
    name: 'カレハカマキリ',
    insectStyle: 'mantis',
    roar: 'カサカサ…シュバッ！',
    specialMove: 'かれは・シャドウストライク',
    stars: 4,
    titleBadge: '枯葉に溶け込む忍者',
    description: '胸の広がりも羽も本物の枯れ葉そのもの！見破ることが不可能な擬態の達人！',
    realColors: { primary: '#92400e', secondary: '#451a03', accent: '#fcd34d' },
    insectInfo: {
      habitat: '東南アジアの森',
      food: '小さな昆虫',
      realSize: '約 8 センチ',
      trivia: '胸や足に葉っぱのようなヒラヒラがついていて、茶色い枯れ葉にしか見えないかくれんぼの天才忍者！',
    },
  }),
  createCustomKaiju({
    id: 'water-hunter-1',
    dexNumber: 49,
    category: 'insect',
    element: 'water',
    type: 'hunter',
    name: 'タガメ',
    insectStyle: 'aquatic',
    roar: 'ザブッ！ガシィッ！',
    specialMove: 'すいちゅう タガメホールド',
    stars: 5,
    titleBadge: '水中の肉食王者',
    description: '強力な前足で魚やカエルを捕獲！お尻の呼吸管で水中に潜伏する日本最大の水生昆虫！',
    realColors: { primary: '#475569', secondary: '#1e293b', accent: '#38bdf8' },
    insectInfo: {
      habitat: 'きれいな田んぼや池',
      food: '小魚やカエル・オタマジャクシ',
      realSize: '約 5〜6.5 センチ',
      trivia: '水の中の最強ハンター！お尻の先にあるストローのような管を水面に出して息をしながら獲物を待ち伏せするよ！',
    },
  }),
  createCustomKaiju({
    id: 'water-hunter-2',
    dexNumber: 50,
    category: 'insect',
    element: 'water',
    type: 'hunter',
    name: 'ゲンゴロウ',
    insectStyle: 'aquatic',
    roar: 'スイスイ♪ ザッパーン！',
    specialMove: 'ハイドロ・スイムタックル',
    stars: 4,
    titleBadge: '水中のスピードスイマー',
    description: 'オールのような毛深い後ろ足で高速遊泳！水生甲虫界きってのトップスイマー！',
    realColors: { primary: '#064e3b', secondary: '#0f172a', accent: '#fbbf24' },
    insectInfo: {
      habitat: '水草のあるきれいな池や小川',
      food: '水の中の小さな生き物',
      realSize: '約 3.5〜4 センチ',
      trivia: '毛がたくさん生えた後ろ足をボートのオールのように同時に動かして、水の中をスイスイ高速で泳ぐ名人！',
    },
  }),
  createCustomKaiju({
    id: 'thunder-hunter-1',
    dexNumber: 51,
    category: 'insect',
    element: 'thunder',
    type: 'hunter',
    name: 'オオスズメバチ',
    insectStyle: 'hornet',
    roar: 'ブォォォン！カチカチッ！',
    specialMove: 'マッハ40・ニードルストライク',
    stars: 5,
    titleBadge: '時速40キロの空の猛毒針',
    description: '時速40キロで飛行する世界最大のスズメバチ！強力な毒針と大アゴをもつ最強ハンター！',
    realColors: { primary: '#f59e0b', secondary: '#0f172a', accent: '#fef08a' },
    insectInfo: {
      habitat: '日本やアジアの森',
      food: '樹液やほかの昆虫',
      realSize: '約 4〜5 センチ（世界最大のハチ！）',
      trivia: '時速40キロのスピードで1日に100キロも飛べる世界最大のハチ！森で見かけても絶対に近づかないでね！',
    },
  }),
  createCustomKaiju({
    id: 'thunder-hunter-2',
    dexNumber: 52,
    category: 'insect',
    element: 'thunder',
    type: 'hunter',
    name: 'プラチナコガネ',
    insectStyle: 'ladybug-jewel',
    roar: 'ピカーーン！キラッ！',
    specialMove: 'プラチナ・ミラーリフレクト',
    stars: 5,
    titleBadge: '白銀の純銀ミラー甲虫',
    description: '本物のプラチナ鏡のように景色を反射する！雲霧林に住む奇跡の白銀コガネムシ！',
    realColors: { primary: '#e2e8f0', secondary: '#94a3b8', accent: '#fef08a' },
    insectInfo: {
      habitat: '中央アメリカ・コスタリカの森',
      food: '木の葉っぱ',
      realSize: '約 2.5〜3 センチ',
      trivia: '塗装したのではなく、本物の銀や鏡のように自分の顔が映るほどピカピカ反射する奇跡の宝石コガネムシ！',
    },
  }),

  // --- トンボ・チョウ・バッタ・セミ系（flier：8種 No.53〜No.60） ---
  createCustomKaiju({
    id: 'nature-flier-1',
    dexNumber: 53,
    category: 'insect',
    element: 'nature',
    type: 'flier',
    name: 'トノサマバッタ',
    insectStyle: 'hopper',
    roar: 'ビョーーーン！バサバサッ！',
    specialMove: 'スーパージャンプ・キック',
    stars: 4,
    titleBadge: '大跳躍の草原の殿様',
    description: 'ビル5階分に相当する圧倒的跳躍力！後ろ足の超ハイジャンプと力強い羽ばたき！',
    realColors: { primary: '#22c55e', secondary: '#78350f', accent: '#bbf7d0' },
    insectInfo: {
      habitat: '広い草原や川のちかく',
      food: 'ススキなどのイネ科の草',
      realSize: '約 5〜6.5 センチ',
      trivia: '太くて筋肉モリモリの後ろ足でハイジャンプ！人間でいうとビル5階建てを飛び越えるほどのジャンプ力だよ！',
    },
  }),
  createCustomKaiju({
    id: 'nature-flier-2',
    dexNumber: 54,
    category: 'insect',
    element: 'nature',
    type: 'flier',
    name: 'クマゼミ',
    insectStyle: 'cicada',
    roar: 'シャワシャワシャワーーッ！',
    specialMove: 'シャワシャワ・ソニックボイス',
    stars: 4,
    titleBadge: '大合唱の夏将軍',
    description: '透明な大羽と黒い剛健ボディ！夏の朝に大音量「シャワシャワ」と鳴く日本最大級のセミ！',
    realColors: { primary: '#1e293b', secondary: '#0f172a', accent: '#38bdf8' },
    insectInfo: {
      habitat: '日本の公園や森の木',
      food: '木の枝の汁（ストローの口で吸う）',
      realSize: '約 6〜7 センチ',
      trivia: '透明でキラキラした羽を持つ日本最大級のセミ！何年も土の中で暮らしてから、夏に地上へ出て大合唱するよ！',
    },
  }),
  createCustomKaiju({
    id: 'fire-flier-1',
    dexNumber: 55,
    category: 'insect',
    element: 'fire',
    type: 'flier',
    name: 'アレキサンドラトリバネアゲハ',
    insectStyle: 'butterfly',
    roar: 'バサバサッ！キラキラ♪',
    specialMove: 'ジャングル・ウイングストーム',
    stars: 5,
    titleBadge: '世界最大の伝説の巨蝶',
    description: '開長約28cm！鳥のように巨大でエメラルドと黄金に輝く、世界で最も大きな蝶！',
    realColors: { primary: '#10b981', secondary: '#0f172a', accent: '#fde047' },
    insectInfo: {
      habitat: 'パプアニューギニアの熱帯雨林',
      food: 'ハイビスカスなどの花の蜜',
      realSize: '羽を広げて 約 28 センチ（世界最大！）',
      trivia: '鳥（トリ）の羽のように大きくてエメラルド色に輝く、世界でいちばん大きな伝説のチョウチョ！',
    },
  }),
  createCustomKaiju({
    id: 'fire-flier-2',
    dexNumber: 56,
    category: 'insect',
    element: 'fire',
    type: 'flier',
    name: 'ナミアゲハ',
    insectStyle: 'butterfly',
    roar: 'ヒラヒラ♪ フワッ！',
    specialMove: 'スワローテイル・ダンス',
    stars: 4,
    titleBadge: '親しみ深き黄の燕尾蝶',
    description: '黄色と黒の優雅なアゲハ模様！お庭や野原を軽やかに舞う日本で最も身近な名蝶！',
    realColors: { primary: '#facc15', secondary: '#1e293b', accent: '#ef4444' },
    insectInfo: {
      habitat: '日本中の庭・公園・野原',
      food: 'お花の蜜（幼虫はミカンの葉）',
      realSize: '羽を広げて 約 9〜11 センチ',
      trivia: '緑色の幼虫（アオムシ）は、鳥に食べられないように頭からオレンジ色の臭いツノを出してビックリさせるよ！',
    },
  }),
  createCustomKaiju({
    id: 'water-flier-1',
    dexNumber: 57,
    category: 'insect',
    element: 'water',
    type: 'flier',
    name: 'モルフォチョウ',
    insectStyle: 'butterfly',
    roar: 'キラリーン♪ ヒラヒラ！',
    specialMove: 'かがやく りんぷんフラッシュ',
    stars: 5,
    titleBadge: '生きた宝石の青の翅',
    description: '飛行機からも輝きが見える神秘のメタリックブルー！アマゾンに舞う生きた青い宝石！',
    realColors: { primary: '#0284c7', secondary: '#38bdf8', accent: '#e0f2fe' },
    insectInfo: {
      habitat: '中南米のアマゾン川流域の森',
      food: '熟した果物の汁や樹液',
      realSize: '羽を広げて 約 12〜15 センチ',
      trivia: '「生きた宝石」と呼ばれる青い羽は、飛行機の上からでもキラッと見えるほど強く光るんだよ！',
    },
  }),
  createCustomKaiju({
    id: 'water-flier-2',
    dexNumber: 58,
    category: 'insect',
    element: 'water',
    type: 'flier',
    name: 'ギンヤンマ',
    insectStyle: 'dragonfly',
    roar: 'ビュウウウン！ピタッ！',
    specialMove: 'ハイスピード・アクアグライド',
    stars: 5,
    titleBadge: '水辺の超音速グライダー',
    description: '鮮やかな黄緑と水色のボディ！水面すれすれを超高速で飛びピタッと止まる空中名人！',
    realColors: { primary: '#06b6d4', secondary: '#22c55e', accent: '#bae6fd' },
    insectInfo: {
      habitat: '池や田んぼ・小川の上空',
      food: '空を飛んでいる蚊やハエ',
      realSize: '約 7〜8 センチ',
      trivia: '胸が緑色でお腹が鮮やかな水色！日本最速クラスのスピードで飛び、空中でピタッと止まるホバリングも得意！',
    },
  }),
  createCustomKaiju({
    id: 'thunder-flier-1',
    dexNumber: 59,
    category: 'insect',
    element: 'thunder',
    type: 'flier',
    name: 'オニヤンマ',
    insectStyle: 'dragonfly',
    roar: 'ブォォォン！ギュイーン！',
    specialMove: 'じそく70キロ スカイダイブ',
    stars: 5,
    titleBadge: '時速70キロの空の王者',
    description: 'エメラルドグリーンの複眼と黄黒ストライプ！時速70kmで飛びハチすら捕食する日本最大のトンボ！',
    realColors: { primary: '#1e293b', secondary: '#facc15', accent: '#4ade80' },
    insectInfo: {
      habitat: '日本のきれいな小川や森',
      food: 'ハチやアブ・ほかのトンボ',
      realSize: '約 9〜11 センチ（日本最大のトンボ！）',
      trivia: 'エメラルドグリーンの大きな複眼と黄色と黒のしま模様！時速70キロで飛び、スズメバチさえ捕まえて食べる空の王者！',
    },
  }),
  createCustomKaiju({
    id: 'thunder-flier-2',
    dexNumber: 60,
    category: 'insect',
    element: 'thunder',
    type: 'flier',
    name: 'オオムラサキ',
    insectStyle: 'butterfly',
    roar: 'バサッ！ビシッ！',
    specialMove: 'エンペラー・パープルストーム',
    stars: 5,
    titleBadge: '日本の国蝶・紫の皇帝',
    description: '高貴な紫に輝く日本の国蝶！樹液の餌場でスズメバチも蹴散らす力強いタテハチョウ！',
    realColors: { primary: '#7c3aed', secondary: '#1e1b4b', accent: '#fde047' },
    insectInfo: {
      habitat: '日本のクヌギやエノキの雑木林',
      food: 'クヌギの樹液や熟した果物',
      realSize: '羽を広げて 約 10〜11 センチ',
      trivia: '日本の「国のチョウ（国蝶）」に選ばれている王様！花の蜜ではなく、カブトムシと一緒に木の樹液を飲みに来る力強いチョウだよ！',
    },
  }),
  createCustomKaiju({
    id: 'nature-omega-hercules',
    dexNumber: 61,
    category: 'insect',
    element: 'nature',
    type: 'kabuto',
    name: 'ヘラクレス・オメガ',
    insectStyle: 'long-horn',
    roar: 'ガシィィィン！！黄金のハサミで 挟み砕く！',
    specialMove: '皇帝黄金覇道・オメガギガホーン',
    stars: 5,
    titleBadge: '👑 黄金に輝く 昆虫界の絶対皇帝',
    description: '全身が純金のように輝く、全甲虫の頂点に君臨する絶対皇帝！伝説の宝箱の守護神！',
    realColors: { primary: '#f59e0b', secondary: '#78350f', accent: '#fef08a' },
    insectInfo: {
      habitat: '天空の幻影島',
      food: '黄金の昆虫ゼリー',
      realSize: '約 25 センチ（幻の超巨大個体！）',
      trivia: '天下一トーナメントを勝ち抜いた勇者のみが出会える、黄金色に輝く奇跡のカブトムシ！',
    },
    stageNames: ['幼虫皇帝', '金甲ヘラクレス', '黄金皇帝ヘラクレス・オメガ'],
  }),
  // =========================================================================
  // ⚔️ 鬼滅の刃・追加キャラクター（神祖・上弦の鬼・柱たち）
  // =========================================================================
  createCustomKaiju({
    id: 'fire-kmt-yoriichi',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: '継国縁壱',
    roar: '道を極めた者が辿り着く場所はいつも同じだ。全集中・日の呼吸！',
    specialMove: '日の呼吸・拾参ノ型・日輪黎明',
    stars: 5,
    titleBadge: '神の御業を宿す始まりの呼吸の剣士',
    description: '鬼殺隊の開祖であり、かつて無惨をも圧倒した史上最強の神速剣士！キング形態にしんかすると神祖の闘気と真紅の赫刀が光り輝く「始まりの呼吸・神祖縁壱」となり、十三の型を連続で繰り出しあらゆる悪鬼を両断するぞ！',
    stageNames: ['若き縁壱', '継国縁壱', '始まりの呼吸・神祖縁壱'],
    realColors: { primary: '#b91c1c', secondary: '#1e293b', accent: '#fbbf24' },
  }),
  createCustomKaiju({
    id: 'water-kmt-muzan',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: '鬼舞辻無惨',
    roar: '私は限りなく完璧に近い生物だ！黒血枳棘・消し飛びたまえ！！',
    specialMove: '血鬼術・黒血枳棘・衝撃波',
    stars: 5,
    titleBadge: '千年の時を生きるすべての鬼の始祖',
    description: '千年以上にわたり鬼を支配し続ける絶対的な支配者！キング形態にしんかすると背中から無数の触手管刃がうねり狂う「最終形態・完全無惨」となり、大地を粉砕する超高密度衝撃波と毒の触手嵐で敵を圧倒するぞ！',
    stageNames: ['月彦の姿', '鬼舞辻無惨', '最終形態・完全無惨'],
    realColors: { primary: '#0f172a', secondary: '#991b1b', accent: '#f8fafc' },
  }),
  createCustomKaiju({
    id: 'thunder-kmt-akaza',
    element: 'thunder',
    type: 'beast',
    category: 'kaiju',
    name: '猗窩座',
    roar: '術式展開・破壊殺・羅針！お前も鬼にならないか？',
    specialMove: '破壊殺・滅式・蒼天砕き',
    stars: 5,
    titleBadge: '至高の領域を追い求める上弦の参',
    description: '強さのみを至高と信じ、素手格闘の極みを極めた上弦の参！キング形態にしんかすると足元に十二星座の雪の結晶陣が煌めく「破壊殺・羅針極・猗窩座」となり、闘気を感知して神速の衝撃波拳を雨あられと撃ち込むぞ！',
    stageNames: ['狛治', '猗窩座', '破壊殺・羅針極・猗窩座'],
    realColors: { primary: '#f43f5e', secondary: '#0284c7', accent: '#f8fafc' },
  }),
  createCustomKaiju({
    id: 'nature-kmt-kokushibo',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: '黒死牟',
    roar: '私を超えられぬ…月の呼吸・拾陸ノ型・月虹・孤の夕映え…！',
    specialMove: '月の呼吸・拾陸ノ型・月虹・孤の夕映え',
    stars: 5,
    titleBadge: '六つ目の異形にして武の頂点・上弦の壱',
    description: '数百年の修練により月の呼吸を極限まで鍛え上げた最強の上弦！キング形態にしんかすると刀身から無数の刃が生え散る「月魄・鬼神黒死牟」となり、振るう刀から無数の三日月刃が舞い散り周囲の大地ごと切り裂くぞ！',
    stageNames: ['継国巌勝', '黒死牟', '月魄・鬼神黒死牟'],
    realColors: { primary: '#6b21a8', secondary: '#1e1b4b', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'thunder-kmt-doma',
    element: 'thunder',
    type: 'beast',
    category: 'kaiju',
    name: '童磨',
    roar: 'ねえねえ仲良くしようよ〜！血鬼術・霧氷・結晶ノ御子！',
    specialMove: '血鬼術・霧氷・改・結晶ノ御子',
    stars: 5,
    titleBadge: '凍てつく冷気を操る飄々たる上弦の弐',
    description: '感情を持たず笑みを絶やさない、冷気を操る上弦の弐！キング形態にしんかすると巨大な氷の菩薩を顕現させる「血鬼術・霧氷菩薩・童磨」となり、対戦相手の呼吸をも凍りつかせる絶対零度の蓮華吹雪を吹き荒れさせるぞ！',
    stageNames: ['教祖童磨', '童磨', '血鬼術・霧氷菩薩・童磨'],
    realColors: { primary: '#fef08a', secondary: '#991b1b', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'water-kmt-muichiro',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: '時透無一郎',
    roar: '邪魔になるからさ、早く消えてくれない？霞の呼吸・漆ノ型・朧！',
    specialMove: '霞の呼吸・漆ノ型・朧',
    stars: 5,
    titleBadge: 'わずか二ヶ月で柱となった天才剣士',
    description: '日の呼吸の血を引く、史上最年少の霞柱！キング形態にしんかすると目にも止まらぬ変幻自在の緩急を放つ「赫刀・極限無一郎」となり、白煙の霞に溶け込んで敵の視覚を惑わし必殺の一閃を叩き込むぞ！',
    stageNames: ['無一郎', '時透無一郎', '赫刀・極限無一郎'],
    realColors: { primary: '#14b8a6', secondary: '#0f172a', accent: '#ffffff' },
  }),
  createCustomKaiju({
    id: 'fire-kmt-mitsuri',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: '甘露寺蜜璃',
    roar: 'キャッ！私、胸がキュンキュンしちゃう！恋の呼吸・乱れ爪ーッ！',
    specialMove: '恋の呼吸・伍ノ型・揺らめく恋情・乱れ爪',
    stars: 5,
    titleBadge: '常人の八倍の筋肉密度を誇る恋柱',
    description: '優しく元気いっぱいで、しなやかな強靭筋肉をもつ恋柱！キング形態にしんかすると新体操のように日輪刀が乱舞する「恋情満開・恋柱蜜璃」となり、極薄のリボン刀を光速でうねらせて無数の恋の軌跡で敵を包み込むぞ！',
    stageNames: ['蜜璃', '甘露寺蜜璃', '恋情満開・恋柱蜜璃'],
    realColors: { primary: '#ec4899', secondary: '#84cc16', accent: '#fdf2f8' },
  }),
  createCustomKaiju({
    id: 'nature-kmt-sanemi',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: '不死川実弥',
    roar: 'テメェは許さねぇ！風の呼吸・漆ノ型・勁風・天狗風だァッ！！',
    specialMove: '風の呼吸・漆ノ型・勁風・天狗風',
    stars: 5,
    titleBadge: '苛烈なる暴風のごとき気迫をもつ風柱',
    description: '傷だらけの肉体で鬼を殲滅し続ける武骨で熱き風柱！キング形態にしんかすると緑青の激突旋風をまとう「疾風迅雷・風柱実弥」となり、天狗風の巨大な暴風竜巻を巻き起こして敵陣を粉微塵に吹き飛ばすぞ！',
    stageNames: ['実弥', '不死川実弥', '疾風迅雷・風柱実弥'],
    realColors: { primary: '#16a34a', secondary: '#1e293b', accent: '#f8fafc' },
  }),

  // =========================================================================
  // ⚡ ポケモン・超電撃＆神話オールスターズ（エレキブル・ブーバーン・ソウブレイズ・パルキア・スイクン・メタグロス・バンギラス・ギラティナ）
  // =========================================================================
  createCustomKaiju({
    id: 'thunder-pkmn-electivire',
    element: 'thunder',
    type: 'beast',
    category: 'kaiju',
    name: 'エレキブル',
    roar: 'エレキッ！ビビビビッ！２万ボルトの雷撃パンチだ！',
    specialMove: 'ギガインパクト・まんボルトサンダーパンチ',
    stars: 5,
    titleBadge: '２本のコード尻尾をもつ らいでんポケモン',
    description: '２本のコード状の尻尾を相手に押し当てて２万ボルト以上の高圧電流を流し込む豪腕ポケモン！キング形態にしんかすると全身が青白いプラズマに包まれる「超雷神・エレキブル」となり、大地を砕くギガインパクトと神雷パンチで敵を吹き飛ばすぞ！',
    stageNames: ['エレキッド', 'エレブー', '超雷神・エレキブル'],
    realColors: { primary: '#facc15', secondary: '#1e293b', accent: '#ef4444' },
  }),
  createCustomKaiju({
    id: 'fire-pkmn-magmortar',
    element: 'fire',
    type: 'robot',
    category: 'kaiju',
    name: 'ブーバーン',
    roar: 'ボゴォォッ！両腕の大砲から 摂氏2000度の火球発射だ！',
    specialMove: 'だいもんじ・ハイパーマグマキャノン',
    stars: 5,
    titleBadge: '両腕の大砲から灼熱の火球を撃つ 爆炎怪獣',
    description: 'エレキブルと並び立つ、両腕が巨大な大砲になった爆炎ポケモン！キング形態にしんかすると火山の噴火エネルギーを宿した「爆炎重砲・ブーバーン」となり、太陽のように眩しい超高熱マグマキャノンでどんな装甲もドロドロに溶かすぞ！',
    stageNames: ['ブビィ', 'ブーバー', '爆炎重砲・ブーバーン'],
    realColors: { primary: '#dc2626', secondary: '#facc15', accent: '#f472b6' },
  }),
  createCustomKaiju({
    id: 'fire-pkmn-ceruledge',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: 'ソウブレイズ',
    roar: 'シャキィィン！蒼紫の炎よ、むねんのつるぎとなれ！',
    specialMove: 'むねんのつるぎ・ファントムフレイムスラッシュ',
    stars: 5,
    titleBadge: '怨念の炎が宿る大剣をふるう 火の剣士',
    description: '古い鎧に蒼紫の霊炎が宿り、両腕が炎の大剣と化したクールな火の騎士！キング形態にしんかすると二刀の大剣が巨大化した「蒼炎二刀流・極ソウブレイズ」となり、影から音もなく近づいて十字の紫炎斬撃で一刀両断するぞ！',
    stageNames: ['カルボウ', 'ソウブレイズ', '蒼炎二刀流・極ソウブレイズ'],
    realColors: { primary: '#312e81', secondary: '#a855f7', accent: '#ec4899' },
  }),
  createCustomKaiju({
    id: 'water-pkmn-palkia',
    element: 'water',
    type: 'dragon',
    category: 'kaiju',
    name: 'パルキア',
    roar: 'グギャアァァッ！空間を司る神竜、あくうせつだん！！',
    specialMove: 'あくうせつだん・スペースタイダルバースト',
    stars: 5,
    titleBadge: '空間を司るパールの伝説神竜',
    description: 'ディアルガと対をなし、宇宙の空間と次元を自在に操るシンオウ神話の伝説神竜！キング形態にしんかすると両肩の真珠が神々しく輝く「オリジンフォルム・パルキア」となり、空間そのものを空間ごと切り裂く亜空切断で敵を圧倒するぞ！',
    stageNames: ['パルキア', '空間神竜パルキア', 'オリジンフォルム・パルキア'],
    realColors: { primary: '#f8fafc', secondary: '#db2777', accent: '#c084fc' },
  }),
  createCustomKaiju({
    id: 'water-pkmn-suicune',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: 'スイクン',
    roar: 'キュオォォーン！北風のオーロラで すべてを清めよう！',
    specialMove: 'オーロラビーム・ぜったいれいどハイドロ',
    stars: 5,
    titleBadge: 'オーロラのリボンをなびかせ水上を駆ける 北風の化身',
    description: '汚れた水を瞬時に清める力をもち、北風の生まれ変わりと伝えられる伝説の聖獣！キング形態にしんかすると頭上の結晶角が七色に煌めく「オーロラ神獣・スイクン」となり、水の上を駆け抜けながら神秘の絶対零度オーロラを放つぞ！',
    stageNames: ['ちびスイクン', '北風の化身スイクン', 'オーロラ神獣・スイクン'],
    realColors: { primary: '#38bdf8', secondary: '#a855f7', accent: '#ffffff' },
  }),
  createCustomKaiju({
    id: 'thunder-pkmn-metagross',
    element: 'thunder',
    type: 'robot',
    category: 'kaiju',
    name: 'メタグロス',
    roar: 'ガシィィン！スーパーコンピュータを超える演算完了！コメットパンチ！',
    specialMove: 'コメットパンチ・サイコメテオスマッシュ',
    stars: 5,
    titleBadge: '顔の黄金クロスが輝く 鋼鉄の超電脳要塞',
    description: '４つの脳がネットワークで結ばれ、スーパーコンピュータ以上の頭脳と鋼鉄の体をもつ巨獣！キング形態にしんかすると黄金のXクロスと巨大な爪が輝く「メガメタグロス」となり、空中浮遊から音速のコメットパンチを叩き込むぞ！',
    stageNames: ['ダンバル', 'メタング', 'メガメタグロス'],
    realColors: { primary: '#2563eb', secondary: '#94a3b8', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'nature-pkmn-tyranitar',
    element: 'nature',
    type: 'dino',
    category: 'kaiju',
    name: 'バンギラス',
    roar: 'ズシィィーン！ガオォォッ！山をも砕く大激震だ！！',
    specialMove: 'ストーンエッジ・大激震ギガインパクト',
    stars: 5,
    titleBadge: 'どんな攻撃も跳ね返す 緑甲殻のよろい恐竜',
    description: 'どんな攻撃もびくともしない鉄壁の緑の鎧をまとい、片腕を振るうだけで山を崩す大怪獣！キング形態にしんかすると胸の赤いコアと長い背びれが覚醒した「メガバンギラス」となり、大地を割るストーンエッジの嵐で敵を粉砕するぞ！',
    stageNames: ['ヨーギラス', 'サナギラス', 'メガバンギラス'],
    realColors: { primary: '#16a34a', secondary: '#1e3a8a', accent: '#78350f' },
  }),
  createCustomKaiju({
    id: 'nature-pkmn-giratina',
    element: 'nature',
    type: 'dragon',
    category: 'kaiju',
    name: 'ギラティナ',
    roar: 'ギギャアアァァッ！！破れた世界の力を思い知れ！シャドーダイブ！',
    specialMove: 'シャドーダイブ・アナザーディメンションロア',
    stars: 5,
    titleBadge: '破れた世界に君臨する 反骨の冥王竜',
    description: 'ディアルガ・パルキアとともに語られる、世界の裏側「破れた世界」に棲む伝説の冥王竜！キング形態にしんかすると黄金の冠と６本の黒き翼が解き放たれる「オリジンフォルム・ギラティナ」となり、闇の次元から神出鬼没のシャドーダイブを繰り出すぞ！',
    stageNames: ['ギラティナ', '冥王竜ギラティナ', 'オリジンフォルム・ギラティナ'],
    realColors: { primary: '#0f172a', secondary: '#dc2626', accent: '#eab308' },
  }),

  // =========================================================================
  // 🐾 パウ・パトロール・レスキューチーム（チェイス・マーシャル・ラブル・スカイ）
  // =========================================================================
  createCustomKaiju({
    id: 'water-paw-chase',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: 'チェイス',
    roar: 'チェイスにおまかせ！どんなトラブルも パウっとかいけつだ！',
    specialMove: 'スーパーネットランチャー・マッハチェイス',
    stars: 5,
    titleBadge: '青いキャップがトレードマーク！頼れるポリス子犬',
    description: '正義感が強くて頼りになる、ポリスカーに乗る勇敢なシェパードの子犬！キング形態にしんかすると青い流星のようなスピードが覚醒した「マイティ・スーパースピードチェイス」となり、どんなトラブルもパウっと解決するぞ！',
    stageNames: ['ちびチェイス', 'ポリスチェイス', 'マイティ・スーパースピードチェイス'],
    realColors: { primary: '#2563eb', secondary: '#b45309', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'fire-paw-marshall',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: 'マーシャル',
    roar: 'ぼく、おっちょこちょいだけど もえてきたー！パウフェクト！',
    specialMove: 'ハイドロファイヤー放水・スーパーレスキュー',
    stars: 5,
    titleBadge: 'もえてきたー！陽気なファイヤーレスキュー子犬',
    description: 'ちょっぴりおっちょこちょいだけど、火事やケガのレスキューなら誰にも負けないダルメシアンの子犬！キング形態にしんかすると熱い肉球パワーが全開の「マイティ・ヒートマーシャル」となり、最強の放水＆炎パワーでみんなを守るぞ！',
    stageNames: ['ちびマーシャル', 'ファイヤーマーシャル', 'マイティ・ヒートマーシャル'],
    realColors: { primary: '#dc2626', secondary: '#f8fafc', accent: '#0f172a' },
  }),
  createCustomKaiju({
    id: 'thunder-paw-rubble',
    element: 'thunder',
    type: 'beast',
    category: 'kaiju',
    name: 'ラブル',
    roar: 'ブルルン！まかせてラブル！パワーぜんかいだワン！',
    specialMove: 'パワーショベル・メガトンダンプスマッシュ',
    stars: 5,
    titleBadge: 'パワーショベルでお仕事！怪力ブルドッグ子犬',
    description: '工事とスイーツと寝ることが大好きな、力持ちのブルドッグの子犬！キング形態にしんかすると岩をも砕く黄金の怪力が目覚めた「マイティ・スーパーパワーラブル」となり、巨大なショベルアームでどんな障害物も一撃で取り除くぞ！',
    stageNames: ['ちびラブル', 'ブルドーザーラブル', 'マイティ・スーパーパワーラブル'],
    realColors: { primary: '#eab308', secondary: '#92400e', accent: '#f8fafc' },
  }),
  createCustomKaiju({
    id: 'nature-paw-skye',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: 'スカイ',
    roar: 'ひとっとびで かいけつよ！レッツ・テイク・トゥ・ザ・スカイ！',
    specialMove: 'ソニックスピン・フライングハリケーン',
    stars: 5,
    titleBadge: 'ピンクの翼で大空を舞う！おしゃれなパイロット子犬',
    description: 'ヘリコプターに乗って空から仲間を助ける、元気いっぱいで優しいコッカースパニエルの子犬！キング形態にしんかすると竜巻を巻き起こす翼を得た「マイティ・エアストームスカイ」となり、自由自在に大空を駆け巡るぞ！',
    stageNames: ['ちびスカイ', 'フライングスカイ', 'マイティ・エアストームスカイ'],
    realColors: { primary: '#ec4899', secondary: '#fde68a', accent: '#f8fafc' },
  }),

  // =========================================================================
  // 🏴‍☠️ ONE PIECE（ワンピース）・麦わらの一味10人＋エース＆シャンクス（全12体）
  // =========================================================================
  createCustomKaiju({
    id: 'fire-op-luffy',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: 'モンキー・D・ルフィ',
    roar: '海賊王に オレはなる！！ ゴムゴムの…赤い火拳銃（レッドホーク）！！',
    specialMove: 'ゴムゴムの白い銃乱打（バジュラングガン）',
    stars: 5,
    titleBadge: '麦わらの一味船長！太陽の神ニカの力を宿す海賊',
    description: '大切な麦わら帽子をかぶり、ゴムのように伸びる体で突き進む麦わらの一味の船長！キング形態にしんかすると真っ白な髪と雲の羽衣をまとう最高地点「太陽の神ニカ・ギア5」になり、自由自在な巨大パンチで敵を吹き飛ばすぞ！',
    stageNames: ['ちびルフィ', '麦わらのルフィ', '太陽の神ニカ・ギア5ルフィ'],
    realColors: { primary: '#dc2626', secondary: '#facc15', accent: '#ffffff' },
  }),
  createCustomKaiju({
    id: 'nature-op-zoro',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: 'ロロノア・ゾロ',
    roar: '背中の傷は 剣士の恥だ！ 三刀流奥義…一大・三千・大千世界！！',
    specialMove: '閻王三刀龍・一百三情飛龍侍極',
    stars: 5,
    titleBadge: '世界一の大剣豪を目指す 三刀流の剣士',
    description: '口にくわえた刀と両手の2本、合計3本の名刀を操る麦わらの一味の戦闘員！キング形態にしんかすると紫黒の覇気と緑の鬼気をまとう「地獄の王・阿修羅ゾロ」となり、空をも斬り裂く超巨大な龍巻斬撃を放つぞ！',
    stageNames: ['ちびゾロ', '三刀流ゾロ', '地獄の王・阿修羅ゾロ'],
    realColors: { primary: '#16a34a', secondary: '#0f172a', accent: '#a855f7' },
  }),
  createCustomKaiju({
    id: 'thunder-op-nami',
    element: 'thunder',
    type: 'beast',
    category: 'kaiju',
    name: 'ナミ',
    roar: 'みんな、雷に気をつけてね！ サンダーブリーズ＝テンポ！！',
    specialMove: '魔法の天候棒・ゼウスブリーズサンダー',
    stars: 5,
    titleBadge: '天気と雷雲ゼウスを操る 天才航海士',
    description: 'どんな嵐の海も読み切る麦わらの一味の天才航海士！相棒の雷雲「ゼウス」が宿る魔法の天候棒（ソーサリー・クリマ・タクト）から巨大な雷雲を呼び出し、敵の頭上に100万ボルトの落雷を落とすぞ！',
    stageNames: ['ちびナミ', '泥棒猫ナミ', '雷帝ゼウス・天候王ナミ'],
    realColors: { primary: '#f97316', secondary: '#38bdf8', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'nature-op-usopp',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: 'ウソップ',
    roar: 'オレには8000人の部下がいるんだぞ！ 必殺・緑星・衝撃狼草！！',
    specialMove: '必殺黒カブト・ポップグリーン衝撃狼草',
    stars: 5,
    titleBadge: '狙った獲物は外さない 勇敢なる海の狙撃手',
    description: '大きなパチンコ「黒カブト」を操り、一味をピンチから救う天才狙撃手！キング形態にしんかすると伝説の「ゴッドウソップ」となり、瞬時に巨大な狼の形に成長する不思議な植物弾「衝撃狼草（インパクトウルフ）」を撃ち込むぞ！',
    stageNames: ['ちびウソップ', 'そげキング・ウソップ', '海の戦士・ゴッドウソップ'],
    realColors: { primary: '#15803d', secondary: '#ca8a04', accent: '#84cc16' },
  }),
  createCustomKaiju({
    id: 'fire-op-sanji',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: 'サンジ',
    roar: '腹が減ったら いつでも食いに来い！ 魔神風脚・牛肉バースト！！',
    specialMove: '魔神風脚（イフリートジャンブ）・地獄の思い出',
    stars: 5,
    titleBadge: '足技と絶品料理で一味を支える 黒足のコック',
    description: '大切な料理人の手を汚さぬよう、華麗な蹴り技だけで戦う黒足の騎士！キング形態にしんかすると青白く超高温に燃え上がる「魔神風脚（イフリートジャンブ）」が発動し、音速の連続蹴りで敵を星にするぞ！',
    stageNames: ['ちびサンジ', '黒足のサンジ', '魔神風脚（イフリートジャンブ）サンジ'],
    realColors: { primary: '#0f172a', secondary: '#facc15', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'nature-op-chopper',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: 'チョッパー',
    roar: 'うれしくねーぞ コノヤロー！ ランブルボール・刻蹄桜吹雪！！',
    specialMove: '怪物強化（モンスターポイント）・刻蹄ロゼオミチェリ',
    stars: 5,
    titleBadge: 'ピンクの帽子が可愛い 万能薬を目指すお医者さん',
    description: '青い鼻とピンクの帽子がチャームポイントの、ヒトヒトの実を食べたトナカイの船医！キング形態にしんかするとランブルボールで巨大化する「怪物強化（モンスターポイント）」となり、山をも砕く豪腕と桜舞うパンチを繰り出すぞ！',
    stageNames: ['ちびチョッパー', 'わたあめ大好きチョッパー', '怪物強化・キングチョッパー'],
    realColors: { primary: '#ec4899', secondary: '#b45309', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'water-op-robin',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: 'ニコ・ロビン',
    roar: '咲かせてあげる…ハナハナの実の力！ 千本桜（ミル・フルール）！！',
    specialMove: '万紫千紅・巨大樹・グラン・ジャグジー',
    stars: 5,
    titleBadge: 'あらゆる場所に花と腕を咲かせる 歴史学者',
    description: '世界中の歴史を追い求める、冷静で優しい麦わらの一味の考古学者！キング形態にしんかすると無数の巨大な腕と翼を咲かせる「悪魔咲き（デモニオ・フルール）」を発動し、美しい花吹雪とともに巨大な関節技で敵を封じ込めるぞ！',
    stageNames: ['ちびロビン', '悪魔の子ロビン', '悪魔咲き・デモニオフルールロビン'],
    realColors: { primary: '#7c3aed', secondary: '#0f172a', accent: '#f472b6' },
  }),
  createCustomKaiju({
    id: 'thunder-op-franky',
    element: 'thunder',
    type: 'robot',
    category: 'kaiju',
    name: 'フランキー',
    roar: 'ん〜ッ！スーパー！！ 今週のオレは 一味違うぜ！ ラディカルビーム！！',
    specialMove: '将軍砲（ジェネラルキャノン）＆フランキーラディカルビーム',
    stars: 5,
    titleBadge: 'コーラパワーで動く！船大工のスーパーサイボーグ',
    description: 'サニー号を作り上げた天才船大工にして、体中に兵器を仕込んだサイボーグ！キング形態にしんかすると合体巨大ロボ「フランキー将軍」となり、目もくらむ黄金レーザー「フランキーラディカルビーム」で全てを撃ち抜くぞ！',
    stageNames: ['ちびフランキー', '鉄人フランキー', '鉄の海賊・フランキー将軍'],
    realColors: { primary: '#06b6d4', secondary: '#dc2626', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'water-op-brook',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: 'ブルック',
    roar: 'ヨホホホホ！ソウルキングの音楽で 魂が震えますよ！ 鼻唄三丁・矢筈斬り！！',
    specialMove: '魂の喪剣・吹雪斬り＆新世界ライブ',
    stars: 5,
    titleBadge: 'アフロとシャークギターが輝く 陽気なガイコツ音楽家',
    description: 'ヨミヨミの実の力で蘇った、礼儀正しくてユーモアたっぷりのガイコツ音楽家！キング形態にしんかすると魂の「黄泉の冷気」を剣にまとわせた「ソウル・ソリッド」となり、目にも止まらぬ神速の抜刀術で敵を一瞬で凍りつかせるぞ！',
    stageNames: ['ちびブルック', 'ソウルキング・ブルック', '黄泉の冷気・ソウル・ソリッドブルック'],
    realColors: { primary: '#f8fafc', secondary: '#0f172a', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'water-op-jinbe',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: 'ジンベエ',
    roar: '恐れなど どこにある！！ 魚人空手奥義… 鬼瓦正拳（おにがわらせいけん）！！',
    specialMove: '魚人空手奥義・武頼貫（ぶらいかん）＆海流一本背負い',
    stars: 5,
    titleBadge: '海流すら操る仁義の漢！一味の頼れる操舵手',
    description: 'ジンベエザメの魚人であり、巨大な船を自在に操る麦わらの一味の操舵手！大気や海水中の水分を衝撃波に変える魚人空手の達人で、どんな大魔王の攻撃も受け止める最強の守護神だ！',
    stageNames: ['ちびジンベエ', '海侠のジンベエ', '魚人空手極致・親分ジンベエ'],
    realColors: { primary: '#0284c7', secondary: '#ea580c', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'fire-op-ace',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: 'エース',
    roar: '愛してくれて…ありがとう！！ メラメラの実・火拳（ひけん）ーーッ！！',
    specialMove: '大炎戒・炎帝（だいえんかい・えんてい）',
    stars: 5,
    titleBadge: 'メラメラの実の能力者！ルフィの頼れる兄「火拳」',
    description: '赤いビーズの首飾りとテンガロンハットがトレードマークの、ルフィの義理の兄！キング形態にしんかすると空を覆うほどの巨大な太陽火球を生み出す「大炎戒・炎帝」となり、あらゆる闇を焼き払う燃える拳を叩き込むぞ！',
    stageNames: ['ちびエース', '火拳のエース', '大炎戒・炎帝エース'],
    realColors: { primary: '#f97316', secondary: '#0f172a', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'thunder-op-shanks',
    element: 'thunder',
    type: 'beast',
    category: 'kaiju',
    name: 'シャンクス',
    roar: 'この戦争を終わらせに来た！！ 覇王色の覇気… 神避（かむさり）！！',
    specialMove: '神避（かむさり）・覇王色の黒雷',
    stars: 5,
    titleBadge: 'ルフィに麦わら帽子を託した 伝説の四皇',
    description: 'かつてルフィの命を救い、大切な麦わら帽子を預けた赤髪海賊団の大頭！キング形態にしんかすると空を裂き黒い稲妻が走り抜ける圧倒的な「覇王色の覇気」を剣「グリフォン」に纏わせ、一撃必殺の「神避」を解き放つぞ！',
    stageNames: ['見習いシャンクス', '赤髪のシャンクス', '四皇・覇王色極致シャンクス'],
    realColors: { primary: '#dc2626', secondary: '#0f172a', accent: '#facc15' },
  }),

  // =========================================================================
  // 🐉 ドラゴンボール・Z＆超オールスターズ16体（悟飯・トランクス・フリーザ・セル・ブウ・ベジット・ゴジータ・ゴテンクス・クリリン・亀仙人・18号・17号・ビルス・ジレン・ゴクウブラック・神龍）
  // =========================================================================
  createCustomKaiju({
    id: 'thunder-db-gohan',
    element: 'thunder',
    type: 'beast',
    category: 'kaiju',
    name: '孫悟飯',
    roar: 'もう許さないぞ…お前たち！！ 親子かめはめ波 ＆ 魔貫光殺砲ーーッ！！',
    specialMove: 'ビースト魔貫光殺砲・親子かめはめ波',
    stars: 5,
    titleBadge: '怒りで覚醒する！最強の潜在能力を秘めたサイヤ戦士',
    description: '孫悟空の息子にして、怒ると宇宙最強クラスのパワーが目覚める優しい戦士！キング形態にしんかすると銀色の逆立ち髪と赤い瞳が輝く「孫悟飯ビースト」となり、究極の魔貫光殺砲でどんな強敵も貫くぞ！',
    stageNames: ['ちび悟飯', '超サイヤ人2孫悟飯', '孫悟飯ビースト'],
    realColors: { primary: '#7c3aed', secondary: '#e2e8f0', accent: '#ef4444' },
  }),
  createCustomKaiju({
    id: 'water-db-trunks',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: 'トランクス',
    roar: 'オレが未来を守る！！ バーニングアタック・ホープソード！！',
    specialMove: 'シャイニングソードアタック・元気の剣',
    stars: 5,
    titleBadge: '背中の大剣で未来を切り拓く 誇り高き希望の剣士',
    description: '未来の世界からタイムマシンでやってきたベジータの息子！キング形態にしんかするとみんなの希望の光をまとった「超サイヤ人怒り・トランクス」となり、黄金に輝く巨大エネルギー剣で悪を一刀両断するぞ！',
    stageNames: ['ちびトランクス', '未来のトランクス', '希望の剣・超トランクス'],
    realColors: { primary: '#2563eb', secondary: '#c084fc', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'water-db-frieza',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: 'フリーザ',
    roar: '私の戦闘力は530000です… お見せしましょう、ゴールデンフリーザを！',
    specialMove: 'スーパーノヴァ・ゴールデンデスビーム',
    stars: 5,
    titleBadge: '宇宙を震え上がらせる 黄金と漆黒の宇宙の帝王',
    description: '圧倒的な力と冷酷な頭脳をもつ宇宙の帝王！キング形態にしんかするとまばゆい黄金に輝く「ゴールデンフリーザ」や最強の「ブラックフリーザ」へと進化し、指先ひとつで星を砕くエネルギー弾を放つぞ！',
    stageNames: ['フリーザ(第一形態)', 'フリーザ(最終形態)', 'ゴールデン＆ブラックフリーザ'],
    realColors: { primary: '#f8fafc', secondary: '#7c3aed', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'nature-db-cell',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: 'セル',
    roar: 'ぶるああぁぁ！！ 完璧なる完全体、太陽系破壊かめはめ波だ！！',
    specialMove: '太陽系破壊パーフェクトかめはめ波',
    stars: 5,
    titleBadge: '悟空やベジータの細胞から生まれた 究極の完全体',
    description: '全戦士のすぐれた細胞を集めて作られた緑色のバイオ怪人！キング形態にしんかすると稲妻オーラがほとばしる「パーフェクトセル」となり、太陽系すら吹き飛ばす超巨大かめはめ波を撃ち放つぞ！',
    stageNames: ['セル(第一形態)', 'セル(完全体)', 'パーフェクトセル'],
    realColors: { primary: '#16a34a', secondary: '#0f172a', accent: '#7c3aed' },
  }),
  createCustomKaiju({
    id: 'fire-db-buu',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: '魔人ブウ',
    roar: 'おまえなんか お菓子にしちゃうぞ〜！！ バイバイ、みんな！！',
    specialMove: 'お菓子になっちゃえ光線・バニシングボール',
    stars: 5,
    titleBadge: 'なんでもお菓子に変えちゃう！無邪気で最強のピンク魔人',
    description: 'チョコやプリンが大好きなピンク色の不思議な魔人！キング形態にしんかすると宇宙一危険でパワフルな「純粋・魔人ブウ」となり、どんなダメージを受けても一瞬で元通りになってバニシングボールを叩き込むぞ！',
    stageNames: ['魔人ブウ(善)', '魔人ブウ(悪)', '純粋・魔人ブウ'],
    realColors: { primary: '#f472b6', secondary: '#0f172a', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'thunder-db-vegetto',
    element: 'thunder',
    type: 'beast',
    category: 'kaiju',
    name: 'ベジット',
    roar: 'よっしゃー！！ 悟空とベジータが合体して ベジットってとこかな！！',
    specialMove: 'ファイナルかめはめ波・スピリッツソード',
    stars: 5,
    titleBadge: 'ポタラで誕生！宇宙一無敵の合体超戦士',
    description: '孫悟空とベジータが神の耳飾り「ポタラ」で合体した最強の超戦士！キング形態にしんかすると神の青いオーラをまとう「超サイヤ人ブルー・ベジット」となり、かめはめ波とファイナルフラッシュの究極合体技を放つぞ！',
    stageNames: ['ベジット', '超ベジット', 'ベジットブルー'],
    realColors: { primary: '#1d4ed8', secondary: '#f97316', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'water-db-gogeta',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: 'ゴジータ',
    roar: 'フュージョン…ハッ！！ オレは悟空でもベジータでもない、ゴジータだ！',
    specialMove: 'スターダストブレイカー・メテオエクスプロージョン',
    stars: 5,
    titleBadge: 'フュージョンで生まれる！七色の輝きを放つ究極戦士',
    description: '悟空とベジータが息を合わせた「フュージョン」のポーズで誕生する伝説の戦士！キング形態にしんかすると「超サイヤ人ブルー・ゴジータ」となり、あらゆる悪をキラキラの光で浄化するスターダストブレイカーを繰り出すぞ！',
    stageNames: ['ゴジータ', '超ゴジータ', 'ゴジータブルー'],
    realColors: { primary: '#0f172a', secondary: '#facc15', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'thunder-db-gotenks',
    element: 'thunder',
    type: 'beast',
    category: 'kaiju',
    name: 'ゴテンクス',
    roar: 'ジャジャーン！正義の死神、ゴテンクス様のお通りだぜーっ！！',
    specialMove: 'スーパーゴーストカミカゼアタック',
    stars: 5,
    titleBadge: 'オバケと遊ぶ！悟空とベジータの息子のちびっこ合体戦士',
    description: '孫悟天とトランクスがフュージョンして誕生した元気いっぱいのちびっこ合体戦士！キング形態にしんかすると長い金髪が輝く「超サイヤ人3ゴテンクス」となり、そっくりな爆発オバケを大量に出して敵を大混乱させるぞ！',
    stageNames: ['ゴテンクス', '超ゴテンクス', '超サイヤ人3ゴテンクス'],
    realColors: { primary: '#facc15', secondary: '#0f172a', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'fire-db-krillin',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: 'クリリン',
    roar: '悟空、オレも負けないぜ！！ 太陽拳…からの必殺・気円斬！！',
    specialMove: '太陽拳（たいようけん）＆ 気円斬（きえんざん）',
    stars: 4,
    titleBadge: '悟空の一番の親友！地球人最強の亀仙流戦士',
    description: 'おでこの6つの点とオレンジの道着がトレードマークの、悟空の大親友！どんな強敵にも勇気を出して立ち向かい、まぶしい光で目をくらませる「太陽拳」と、何でも真っ二つに斬り裂く「気円斬」を使いこなすぞ！',
    stageNames: ['ちびクリリン', '亀仙流クリリン', '無我の境地・クリリン'],
    realColors: { primary: '#f97316', secondary: '#1d4ed8', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'water-db-roshi',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: '亀仙人（武天老師）',
    roar: 'よく動け、よく学び、よく遊べ！ 元祖・MAXパワーかめはめ波ーーッ！！',
    specialMove: '元祖MAXパワーかめはめ波・魔封波',
    stars: 5,
    titleBadge: 'かめはめ波を生み出した 伝説の武道家・武天老師',
    description: '小さな島カメハウスに住む、悟空やクリリンを育てた伝説の武道家！普段はサングラスにアロハシャツの優しいおじいちゃんだけど、本気を出すとムキムキの「MAXパワー形態」になり、山も吹き飛ばす元祖かめはめ波を放つぞ！',
    stageNames: ['武天老師', '亀仙人', 'MAXパワー亀仙人'],
    realColors: { primary: '#dc2626', secondary: '#16a34a', accent: '#f8fafc' },
  }),
  createCustomKaiju({
    id: 'thunder-db-android18',
    element: 'thunder',
    type: 'robot',
    category: 'kaiju',
    name: '人造人間18号',
    roar: 'あたしの相手をしたいのかい？ 無限エネルギー・アクセルダンス！！',
    specialMove: 'インフィニティバレット・アクセルダンス',
    stars: 5,
    titleBadge: '絶対に疲れない無限パワー！クールで優しい金髪サイボーグ',
    description: 'クリリンの奥さんであり、どんなに戦ってもスタミナが減らない無限エネルギー炉をもつ女性サイボーグ！キング形態にしんかすると美しい金色オーラをまとった「第7宇宙代表・18号」となり、光の連続気功波を浴びせるぞ！',
    stageNames: ['人造人間18号', '無限パワー18号', '第7宇宙代表・18号'],
    realColors: { primary: '#2563eb', secondary: '#facc15', accent: '#ffffff' },
  }),
  createCustomKaiju({
    id: 'nature-db-android17',
    element: 'nature',
    type: 'robot',
    category: 'kaiju',
    name: '人造人間17号',
    roar: '自然の動物たちはオレが守る！ アンドロイドバリヤー ＆ 超電撃！！',
    specialMove: 'エンドレスワルツ・フルパワーバリヤー',
    stars: 5,
    titleBadge: '動物と森を守る！鉄壁バリヤーをもつ自然保護官',
    description: '普段は島で動物たちを守る優しいレンジャーをしている、18号の双子の弟！キング形態にしんかすると「力の大会MVP・17号」となり、あらゆる必殺技を跳ね返す無敵の緑色エネルギーバリヤーを展開するぞ！',
    stageNames: ['人造人間17号', '自然保護官17号', '力の大会MVP・17号'],
    realColors: { primary: '#16a34a', secondary: '#f97316', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'fire-db-beerus',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: 'ビルス',
    roar: 'おいしい食べ物がないなら… 破壊（ハカイ）だ！！',
    specialMove: '破壊神の怒り・スーパー破壊玉（ハカイ）',
    stars: 5,
    titleBadge: '美味しいご飯が大好きな 第7宇宙の破壊神',
    description: '第7宇宙で一番偉くて強い、大きな耳の猫のような姿をした破壊神！おやつのプリンや美味しいご飯が大好きで、怒ると指先から太陽のような巨大な「破壊玉」を生み出し、すべてを消し去る恐ろしい力をもつぞ！',
    stageNames: ['ねむりビルス', '破壊神ビルス', '全開破壊・ビルス様'],
    realColors: { primary: '#7c3aed', secondary: '#06b6d4', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'fire-db-jiren',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: 'ジレン',
    roar: '強さこそすべてだ…！！ 灼熱のパワーインパクト・オーバーヒート！！',
    specialMove: 'パワーインパクト・ヒートマグネトロン',
    stars: 5,
    titleBadge: '目力だけで敵を吹き飛ばす 第11宇宙最強の戦士',
    description: '破壊神にも匹敵するといわれる、第11宇宙「プライド・トルーパーズ」の最強戦士！キング形態にしんかすると真っ赤な超炎オーラが燃え上がる「限界突破・フルパワージレン」となり、圧倒的な拳圧で大地を揺るがすぞ！',
    stageNames: ['ジレン', '灰色のジレン', '限界突破・フルパワージレン'],
    realColors: { primary: '#dc2626', secondary: '#0f172a', accent: '#94a3b8' },
  }),
  createCustomKaiju({
    id: 'nature-db-black',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: 'ゴクウブラック',
    roar: 'この美しい輝きを見よ… 超サイヤ人ロゼ・神裂斬（しんれつざん）！！',
    specialMove: '神裂斬（しんれつざん）・ブラックかめはめ波',
    stars: 5,
    titleBadge: 'バラ色のオーラが美しい！超サイヤ人ロゼの謎の戦士',
    description: '悟空とそっくりな姿と黒の道着、耳のポタラをもつ謎の強敵！キング形態にしんかすると薔薇（バラ）のように美しいピンクの髪とオーラが輝く「超サイヤ人ロゼ」となり、手から生み出した光の剣で優雅に敵を切り裂くぞ！',
    stageNames: ['ゴクウブラック', '超サイヤ人ロゼ', '神の鎌・ロゼ極ゴクウブラック'],
    realColors: { primary: '#ec4899', secondary: '#0f172a', accent: '#c084fc' },
  }),
  createCustomKaiju({
    id: 'nature-db-shenron',
    element: 'nature',
    type: 'dragon',
    category: 'kaiju',
    name: '神龍（シェンロン）',
    roar: 'さあ 願いを言え… どんな願いもひとつだけ 叶えてやろう…！！',
    specialMove: '七星龍の奇跡・エメラルドドラゴンロア',
    stars: 5,
    titleBadge: '7つのドラゴンボールを集めると現れる 伝説の龍',
    description: '7つのドラゴンボールをすべて集めた者の前に、空を真っ暗にして現れる巨大な緑の龍！どんな願いでもひとつだけ叶えてくれる神秘の力をもち、キング形態「究極神龍」になると黄金の7つの星が全身で神々しく輝くぞ！',
    stageNames: ['ちび神龍', '神龍（シェンロン）', '究極神龍・7星オーラ'],
    realColors: { primary: '#16a34a', secondary: '#facc15', accent: '#ef4444' },
  }),

  // =========================================================================
  // ⚡ ポケモン・スーパーオールスターズ32体（火8・水8・雷8・草8）
  // =========================================================================

  // --- 🔥 ほのお（8体） ---
  createCustomKaiju({
    id: 'fire-pkmn-blaziken',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: 'バシャーモ',
    roar: 'シャァーッ！！ 燃える脚技・ブレイズキックだ！！',
    specialMove: 'ブレイズキック・オーバーヒート',
    stars: 5,
    titleBadge: '30階建てビルを飛び越える 炎の格闘鳥',
    description: '手首から炎を噴き出して戦う熱い格闘家！キング形態にしんかすると燃え盛る炎のリボンをまとった「メガバシャーモ」となり、どんな相手も灼熱の回し蹴りで吹き飛ばすぞ！',
    stageNames: ['アチャモ', 'ワカシャモ', 'メガバシャーモ'],
    realColors: { primary: '#dc2626', secondary: '#fde047', accent: '#f97316' },
  }),
  createCustomKaiju({
    id: 'fire-pkmn-infernape',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: 'ゴウカザル',
    roar: 'ウッキーーッ！！ 頭のもえる炎よ、インファイトだ！！',
    specialMove: 'フレアドライブ・マッハパンチ',
    stars: 5,
    titleBadge: '頭の炎は決して消えない 炎の格闘猿王',
    description: '手足すべてを使った素早い格闘術を極めた、孫悟空のようなかっこいい炎ザル！頭の炎が大きく燃え上がるほどパワーが爆発するぞ！',
    stageNames: ['ヒコザル', 'モウカザル', '炎神ゴウカザル'],
    realColors: { primary: '#ea580c', secondary: '#facc15', accent: '#f8fafc' },
  }),
  createCustomKaiju({
    id: 'fire-pkmn-arcanine',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: 'ウインディ',
    roar: 'ワォォォーーン！！ 1日で1万キロ走る 伝説の炎犬！',
    specialMove: 'しんそく・かえんぐるま',
    stars: 5,
    titleBadge: '草原を風のように駆ける でんせつポケモン',
    description: 'もふもふのクリーム色のタテガミとトラ模様をもつ気高い大型犬！キング形態にしんかすると「ヒスイウインディ」の岩炎オーラも宿し、音速の「しんそく」で駆け抜けるぞ！',
    stageNames: ['ガーディ', 'ウインディ', '伝説神獣ウインディ'],
    realColors: { primary: '#f97316', secondary: '#fef3c7', accent: '#0f172a' },
  }),
  createCustomKaiju({
    id: 'fire-pkmn-armarouge',
    element: 'fire',
    type: 'robot',
    category: 'kaiju',
    name: 'グレンアルマ',
    roar: 'ドゴォォン！！ 両肩の大砲から アーマーキャノン発射！！',
    specialMove: 'アーマーキャノン・サイコショック',
    stars: 5,
    titleBadge: '赤い黄金の鎧をまとう 炎の砲台騎士',
    description: 'ソウブレイズと対になる、熱い騎士の鎧をまとったひのせんし！両肩の巨大な鎧を前に合わせて合体キャノン砲を作り、超高熱の炎弾を撃ち放つぞ！',
    stageNames: ['カルボウ', 'グレンアルマ', '黄金砲台・極グレンアルマ'],
    realColors: { primary: '#dc2626', secondary: '#facc15', accent: '#1e1b4b' },
  }),
  createCustomKaiju({
    id: 'fire-pkmn-reshiram',
    element: 'fire',
    type: 'dragon',
    category: 'kaiju',
    name: 'レシラム',
    roar: 'ゴォォォーーン！！ 真実の純白炎、クロスフレイム！！',
    specialMove: 'あおいほのお・クロスフレイム',
    stars: 5,
    titleBadge: '世界を焼き尽くす力をもつ 純白の真実竜',
    description: '真っ白な翼と、タービンエンジンのような尻尾をもつ伝説の白陽ポケモン！真実を求める勇者の味方になり、美しくもすさまじい青い炎で敵を浄化するぞ！',
    stageNames: ['ちびレシラム', '白陽竜レシラム', 'オーバードライブ・レシラム'],
    realColors: { primary: '#f8fafc', secondary: '#f97316', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'fire-pkmn-solgaleo',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: 'ソルガレオ',
    roar: 'ガォォォーッ！！ 太陽の使者、メテオドライブ！！',
    specialMove: 'メテオドライブ・サンシャインスマッシャー',
    stars: 5,
    titleBadge: '額に宇宙が輝く 太陽を喰らいし獅子',
    description: '太古の昔から太陽の使者として崇められてきた伝説のライオン！キング形態にしんかすると全身が太陽のように白く輝く「ライジングフェイズ」となり、流星のごとく突撃するぞ！',
    stageNames: ['コスモッグ', 'ソルガレオ', 'ライジング・ソルガレオ'],
    realColors: { primary: '#f8fafc', secondary: '#f59e0b', accent: '#0284c7' },
  }),
  createCustomKaiju({
    id: 'fire-pkmn-incineroar',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: 'ガオガエン',
    roar: 'ガオォーッ！！ 炎のチャンピオンベルト、DDラリアットだ！！',
    specialMove: 'ハイパーダーククラッシャー・DDラリアット',
    stars: 5,
    titleBadge: '熱い応援で燃え上がる 炎のヒールレスラー',
    description: '腰に燃える炎のチャンピオンベルトを巻いた、強くてカッコいいトラのプロレスラー！見た目とは裏腹に、子どもたちや小さなポケモンにはとっても優しいヒーローだ！',
    stageNames: ['ニャビー', 'ニャヒート', '王者ガオガエン'],
    realColors: { primary: '#dc2626', secondary: '#0f172a', accent: '#f97316' },
  }),
  createCustomKaiju({
    id: 'fire-pkmn-volcarona',
    element: 'fire',
    type: 'dragon',
    category: 'kaiju',
    name: 'ウルガモス',
    roar: 'ヒラララッ！！ 6枚の炎の羽で 太陽の舞だ！！',
    specialMove: 'ほのおのまい・むしのさざめき',
    stars: 5,
    titleBadge: '火の粉をまき散らす 太陽の化身虫神',
    description: '6枚の美しい赤い羽から燃える鱗粉をまき散らし、太陽が隠れたときには代わりに空を明るく照らしたという伝説の太陽ポケモン！',
    stageNames: ['メラルバ', 'ウルガモス', '太陽神ウルガモス'],
    realColors: { primary: '#ea580c', secondary: '#f8fafc', accent: '#38bdf8' },
  }),

  // --- 💧 みず（8体） ---
  createCustomKaiju({
    id: 'water-pkmn-primarina',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: 'アシレーヌ',
    roar: 'アシーッ♪ わだつみのシンフォニアで みんなをみりょうするわ！',
    specialMove: 'わだつみのシンフォニア',
    stars: 5,
    titleBadge: '美しい歌声で水のバルーンを操る うたひめポケモン',
    description: 'アローラ地方で大人気の美しいうたひめポケモン！真珠のティアラと長い水色の髪をなびかせながら、幻想的な歌声で巨大な水のバルーンを操って大爆発させるぞ！',
    stageNames: ['アシマリ', 'オシャマリ', 'わだつみのシンフォニア・アシレーヌ'],
    realColors: { primary: '#38bdf8', secondary: '#f8fafc', accent: '#f472b6' },
  }),
  createCustomKaiju({
    id: 'water-pkmn-lapras',
    element: 'water',
    type: 'dino',
    category: 'kaiju',
    name: 'ラプラス',
    roar: 'キュォォォーン♪ ぼくの背中に のってね！ れいとうビーム！',
    specialMove: 'うたかたのアリア・キョダイセンリツ',
    stars: 5,
    titleBadge: '人を背中に乗せて海をわたる 優しい首長竜',
    description: 'やさしい心と美しい歌声をもつ、海の乗り物ポケモン！キング形態にしんかすると甲羅のまわりに虹色の五線譜が浮かぶ「キョダイマックス・ラプラス」となり、氷のオーロラで味方を守るぞ！',
    stageNames: ['ちびラプラス', 'ラプラス', 'キョダイマックス・ラプラス'],
    realColors: { primary: '#0284c7', secondary: '#94a3b8', accent: '#fef3c7' },
  }),
  createCustomKaiju({
    id: 'water-pkmn-vaporeon',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: 'シャワーズ',
    roar: 'シャワァ〜ッ！ 水にとけて カクレちゃうよ！',
    specialMove: 'アクアテール・だくりゅう',
    stars: 5,
    titleBadge: '水にとけて姿を消す イルカ尻尾のイーブイ進化系',
    description: 'イーブイがみずのいしでしんかした、きれいな水色と白いフリルが自慢のポケモン！体中の細胞が水に似ているため、海に入ると透明になって見えなくなるぞ！',
    stageNames: ['イーブイ', 'シャワーズ', '蒼海神シャワーズ'],
    realColors: { primary: '#38bdf8', secondary: '#f8fafc', accent: '#1d4ed8' },
  }),
  createCustomKaiju({
    id: 'water-pkmn-feraligatr',
    element: 'water',
    type: 'dino',
    category: 'kaiju',
    name: 'オーダイル',
    roar: 'ガォォォッ！！ 大アゴの かみくだく＆アクアテール！！',
    specialMove: 'たきのぼり・かみくだく',
    stars: 5,
    titleBadge: '大きなアゴと力強い腕をもつ おおあご恐竜',
    description: '立派な赤いトサカと白いキバがかっこいい巨大なワニ恐竜！水の中だけでなく地上でもすごいスピードで動き回り、巨大なアゴでガブッと噛みつくぞ！',
    stageNames: ['ワニノコ', 'アリゲイツ', '暴君オーダイル'],
    realColors: { primary: '#0284c7', secondary: '#dc2626', accent: '#fef08a' },
  }),
  createCustomKaiju({
    id: 'water-pkmn-swampert',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: 'ラグラージ',
    roar: 'ラグゥゥッ！！ 大型船もひっぱる 剛腕マッドショット！！',
    specialMove: 'だくりゅう・アームハンマー',
    stars: 5,
    titleBadge: '岩をも砕くムキムキ剛腕！ぬまうおポケモン',
    description: '大きなヒレとたくましい腕をもつ頼れる水の巨獣！キング形態にしんかすると肩と腕が超巨大化した「メガラグラージ」となり、1トン以上の岩も軽々と持ち上げて投げ飛ばすぞ！',
    stageNames: ['ミズゴロウ', 'ヌマクロー', 'メガラグラージ'],
    realColors: { primary: '#2563eb', secondary: '#f97316', accent: '#0f172a' },
  }),
  createCustomKaiju({
    id: 'water-pkmn-milotic',
    element: 'water',
    type: 'dragon',
    category: 'kaiju',
    name: 'ミロカロス',
    roar: 'キュルル〜ン♪ 美しい虹のうろこで 波をしずめるよ！',
    specialMove: 'ハイドロポンプ・れいとうビーム',
    stars: 5,
    titleBadge: '世界で最も美しいといわれる いつくしみ海竜',
    description: 'ヒンバスから愛の進化をとげた、虹色に輝くウロコが美しい海の竜！争いをきらう優しい心をもっており、美しい姿を見た人の怒りや悲しみをスッと癒やすぞ！',
    stageNames: ['ヒンバス', 'ミロカロス', '虹の海竜ミロカロス'],
    realColors: { primary: '#fef3c7', secondary: '#ec4899', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'water-pkmn-articuno',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: 'フリーザー',
    roar: 'キュィィーン！！ 氷の翼で ぜったいれいど・ふぶき！！',
    specialMove: 'ぜったいれいど・フリーズドライ',
    stars: 5,
    titleBadge: '雪山で遭難した人を助ける 伝説の氷鳥',
    description: '透き通るような氷の結晶の翼と、長く美しいリボン尻尾をもつ伝説の鳥ポケモン！羽ばたくと空気が凍りついて美しいダイヤモンドダストが舞い降りるぞ！',
    stageNames: ['ちびフリーザー', '氷鳥フリーザー', 'ガラルの氷神フリーザー'],
    realColors: { primary: '#38bdf8', secondary: '#1d4ed8', accent: '#ffffff' },
  }),
  createCustomKaiju({
    id: 'water-pkmn-baxcalibur',
    element: 'water',
    type: 'dino',
    category: 'kaiju',
    name: 'セグレイブ',
    roar: 'ギャオォォーン！！ 背中の巨大な氷剣で きょけんとつげき！！',
    specialMove: 'きょけんとつげき・つららばり',
    stars: 5,
    titleBadge: '背中に巨大な氷の大剣をせおった 氷竜ゴジラ',
    description: '背中に巨大な氷の剣が生えた、大怪獣のような姿の最強クラス氷竜！口から極寒の冷気を噴き出しながら背中から突っ込む「きょけんとつげき」はすべてを凍り砕くぞ！',
    stageNames: ['セビエ', 'セゴール', '極氷竜セグレイブ'],
    realColors: { primary: '#334155', secondary: '#38bdf8', accent: '#facc15' },
  }),

  // --- ⚡ かみなり（8体） ---
  createCustomKaiju({
    id: 'thunder-pkmn-pikachu-real',
    element: 'thunder',
    type: 'beast',
    category: 'kaiju',
    name: 'ピカチュウ',
    roar: 'ピッピカチューーッ！！ 10まんボルト＆ボルテッカー！！',
    specialMove: '1000まんボルト・キョダイバンライ',
    stars: 5,
    titleBadge: '赤いほっぺが大人気！世界のスーパースターでんきネズミ',
    description: 'ギザギザのイナズマしっぽと真っ赤な電気ほっぺがトレードマーク！キング形態にしんかすると黄金の電気をまとった「キョダイマックス・ピカチュウ」となり、特大の1000万ボルトを落とすぞ！',
    stageNames: ['ピチュー', 'ピカチュウ', 'キョダイマックス・ピカチュウ'],
    realColors: { primary: '#facc15', secondary: '#ef4444', accent: '#78350f' },
  }),
  createCustomKaiju({
    id: 'thunder-pkmn-zekrom',
    element: 'thunder',
    type: 'dragon',
    category: 'kaiju',
    name: 'ゼクロム',
    roar: 'ズガァァァン！！ 黒き理想のイナズマ、クロスサンダー！！',
    specialMove: 'らいげき・クロスサンダー',
    stars: 5,
    titleBadge: '理想の世界を創るため飛び回る 黒陰の雷竜',
    description: '漆黒の鎧のような体と、尻尾に青白く光る巨大ジェネレーターをもつ伝説のドラゴン！レシラムと対になる存在で、空から稲妻の雨を降らせて悪を打ち砕くぞ！',
    stageNames: ['ちびゼクロム', '黒陰竜ゼクロム', 'オーバードライブ・ゼクロム'],
    realColors: { primary: '#0f172a', secondary: '#38bdf8', accent: '#94a3b8' },
  }),
  createCustomKaiju({
    id: 'thunder-pkmn-jolteon',
    element: 'thunder',
    type: 'beast',
    category: 'kaiju',
    name: 'サンダース',
    roar: 'バチバチィッ！！ 針の毛を逆立てて 10まんボルト！！',
    specialMove: 'かみなり・ミサイルばり',
    stars: 5,
    titleBadge: 'イナズマのようにトゲトゲな 雷のイーブイ進化系',
    description: 'イーブイがかみなりのいしでしんかした、トゲトゲの黄色い毛がクールなポケモン！怒ったりびっくりしたりすると全身の針がイナズマのようにピーンと立って、針ミサイルを撃ち出すぞ！',
    stageNames: ['イーブイ', 'サンダース', '疾風雷神サンダース'],
    realColors: { primary: '#facc15', secondary: '#f8fafc', accent: '#0f172a' },
  }),
  createCustomKaiju({
    id: 'thunder-pkmn-zapdos',
    element: 'thunder',
    type: 'beast',
    category: 'kaiju',
    name: 'サンダー',
    roar: 'ギャァァァッ！！ 雷雲の中から 電磁砲だ！！',
    specialMove: 'かみなり・でんじほう',
    stars: 5,
    titleBadge: '雷雲に棲みイナズマを操る 伝説の雷鳥',
    description: 'イナズマのようにギザギザした黄金の翼をもつ伝説の鳥ポケモン！空高く飛びながら羽をバサバサと打ち鳴らすと、真夏の稲妻がバリバリと降り注ぐぞ！',
    stageNames: ['ちびサンダー', '雷鳥サンダー', 'ガラルの闘神サンダー'],
    realColors: { primary: '#facc15', secondary: '#0f172a', accent: '#f97316' },
  }),
  createCustomKaiju({
    id: 'thunder-pkmn-zeraora',
    element: 'thunder',
    type: 'beast',
    category: 'kaiju',
    name: 'ゼラオラ',
    roar: 'ガァァッ！！ プラズマフィストで 光速アタック！！',
    specialMove: 'プラズマフィスト・インファイト',
    stars: 5,
    titleBadge: '雷と同じ速さで駆け抜ける 幻のじんらい猫',
    description: '手足の肉球から高圧電流を放ち、稲妻と同じスピードで空中を駆け抜けるカッコいい幻のポケモン！その動きは速すぎて、誰も姿をとらえられないぞ！',
    stageNames: ['ちびゼラオラ', 'ゼラオラ', '白銀閃光ゼラオラ'],
    realColors: { primary: '#facc15', secondary: '#0f172a', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'thunder-pkmn-tapukoko',
    element: 'thunder',
    type: 'robot',
    category: 'kaiju',
    name: 'カプ・コケコ',
    roar: 'コケコォッ！！ 殻を閉じて 自然の怒りサンダー！！',
    specialMove: 'ガーディアン・デ・アローラ',
    stars: 5,
    titleBadge: 'メレメレ島を守る 黄金の守り神',
    description: 'アローラ地方の島を守る、両腕に鳥のような黄金の殻をつけた好奇心旺盛な守り神！殻をカチッと合わせると巨大な黄金の守り神の頭に変身するぞ！',
    stageNames: ['ちびコケコ', 'カプ・コケコ', '守り神・黄金カプ・コケコ'],
    realColors: { primary: '#facc15', secondary: '#f97316', accent: '#0f172a' },
  }),
  createCustomKaiju({
    id: 'thunder-pkmn-toxtricity',
    element: 'thunder',
    type: 'beast',
    category: 'kaiju',
    name: 'ストリンダー',
    roar: 'ギュィィィン！！ 胸の弦をかき鳴らせ！オーバードライブ！！',
    specialMove: 'オーバードライブ・ばくおんぱ',
    stars: 5,
    titleBadge: '胸をエレキギターのように弾く ロックな電撃トカゲ',
    description: '胸のトゲをエレキギターの弦のようにジャカジャカかき鳴らして、1万5千ボルトの雷の音楽を響かせるパンクなポケモン！キョダイマックスすると超巨大ギターが出現するぞ！',
    stageNames: ['エレズン', 'ストリンダー', 'キョダイマックス・ストリンダー'],
    realColors: { primary: '#a855f7', secondary: '#facc15', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'thunder-pkmn-eternatus',
    element: 'thunder',
    type: 'dragon',
    category: 'kaiju',
    name: 'ムゲンダイナ',
    roar: 'ギギャアアァァッ！！ ダイマックス砲、ムゲンダイビーム！！',
    specialMove: 'ダイマックスほう・ムゲンダイビーム',
    stars: 5,
    titleBadge: '2万年前の隕石から現れた 巨大骨格ドラゴン',
    description: '胸のコアが赤紫に怪しく光る、宇宙からやってきた超巨大な骨格ドラゴン！キング形態にしんかすると手のような姿で空を覆う「ムゲンダイマックス」となり、究極ビームを放つぞ！',
    stageNames: ['ムゲンダイナ', '骨格竜ムゲンダイナ', 'ムゲンダイマックス・ムゲンダイナ'],
    realColors: { primary: '#4c1d95', secondary: '#ef4444', accent: '#38bdf8' },
  }),

  // --- 🌿 しぜん（8体） ---
  createCustomKaiju({
    id: 'nature-pkmn-sceptile',
    element: 'nature',
    type: 'dino',
    category: 'kaiju',
    name: 'ジュカイン',
    roar: 'ジュカァァッ！！ 両腕のリーフブレード ＆ しっぽミサイル！！',
    specialMove: 'リーフブレード・ハードプラント',
    stars: 5,
    titleBadge: 'ジャングル最強の素早さを誇る みつりん恐竜',
    description: '両腕に切れ味バツグンの鋭い葉っぱの刃「リーフブレード」をもつ素早い恐竜！キング形態にしんかすると「メガジュカイン」となり、クリスマスツリーのような尻尾をミサイルみたいに発射するぞ！',
    stageNames: ['キモリ', 'ジュプトル', 'メガジュカイン'],
    realColors: { primary: '#16a34a', secondary: '#ef4444', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'nature-pkmn-decidueye',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: 'ジュナイパー',
    roar: 'シュバッ！！ かげぬい矢羽根で 一発必中だ！！',
    specialMove: 'かげぬい・シャドーアローズストライク',
    stars: 5,
    titleBadge: 'フードをかぶった 森のクールな弓使いフクロウ',
    description: '緑のフードをかぶり、翼に隠した矢羽根の弓矢を一瞬で射抜く森のアーチャー！どんな遠くの的も絶対に外さない、クールでカッコいいスナイパーだ！',
    stageNames: ['モクロー', 'フクスロー', '伝説の弓使いジュナイパー'],
    realColors: { primary: '#15803d', secondary: '#f8fafc', accent: '#f97316' },
  }),
  createCustomKaiju({
    id: 'nature-pkmn-ogerpon',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: 'オーガポン',
    roar: 'ポニョッ！ みどりのおめんの ツタこんぼう、くらえーっ！',
    specialMove: 'ツタこんぼう・碧のテラスタル',
    stars: 5,
    titleBadge: 'キタカミの里に伝わる 不思議なおめんの守り神',
    description: 'キタカミの里で愛されるおめんポケモン！緑のマントと可愛らしい鬼のおめんをつけて、ツタをまとったこんぼうを力いっぱい振り回し、森の平和を守るぞ！',
    stageNames: ['オーガポン（みどりのめん）', 'オーガポン（かまどのめん）', 'テラスタル・碧の王者オーガポン'],
    realColors: { primary: '#22c55e', secondary: '#f97316', accent: '#fde047' },
  }),
  createCustomKaiju({
    id: 'nature-pkmn-dragonite',
    element: 'nature',
    type: 'dragon',
    category: 'kaiju',
    name: 'カイリュー',
    roar: 'キュロォォン♪ 地球を16時間で1周する 優しいドラゴンだぞ！',
    specialMove: 'りゅうせいぐん・はかいこうせん',
    stars: 5,
    titleBadge: '海で困った人を助ける 心優しい大空の竜王',
    description: 'ちょっぴり丸っこくて愛嬌があるけれど、音速の2倍で空を飛べる最強クラスの優しいドラゴン！嵐の海で迷った船を見つけると安全な港まで案内してくれるぞ！',
    stageNames: ['ミニリュウ', 'ハクリュー', '音速の守護竜カイリュー'],
    realColors: { primary: '#f97316', secondary: '#fef08a', accent: '#16a34a' },
  }),
  createCustomKaiju({
    id: 'nature-pkmn-snorlax',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: 'カビゴン',
    roar: 'グォォォ…zzz 400キロ食べたら お昼寝タイム… のしかかり！',
    specialMove: 'ギガインパクト・キョダイサイセイ',
    stars: 5,
    titleBadge: '食べて寝るのがお仕事！お腹がトランポリンの巨大ポケモン',
    description: '1日に400キロものご飯を食べてあとはぐっすり寝ている、おおきくて可愛い食いしん坊！キング形態にしんかするとお腹の上に森や木が生えた「キョダイマックス・カビゴン」になるぞ！',
    stageNames: ['ゴンベ', 'カビゴン', 'キョダイマックス・カビゴン'],
    realColors: { primary: '#0f766e', secondary: '#fef3c7', accent: '#16a34a' },
  }),
  createCustomKaiju({
    id: 'nature-pkmn-gardevoir',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: 'サーナイト',
    roar: '大切な トレーナーは わたしが全力で まもります…！',
    specialMove: 'ムーンフォース・サイコキネシス',
    stars: 5,
    titleBadge: '未来を見通す力で仲間を守る 純白のドレス戦士',
    description: '白いドレスのような姿が美しく、未来の危険を感じ取って大切なパートナーを守る優しいエスパー戦士！キング形態にしんかすると純白の大ドレスが広がる「メガサーナイト」になるぞ！',
    stageNames: ['ラルトス', 'キルリア', 'メガサーナイト'],
    realColors: { primary: '#f8fafc', secondary: '#22c55e', accent: '#f43f5e' },
  }),
  createCustomKaiju({
    id: 'nature-pkmn-zamazenta',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: 'ザマゼンタ',
    roar: 'ウォォォッ！！ どんな攻撃も跳ね返す 盾の王・きょじゅうだん！！',
    specialMove: 'きょじゅうだん・ボディプレス',
    stars: 5,
    titleBadge: '黄金と真紅の盾をまとう 不屈のたてのおう',
    description: 'ザシアンと対になる、どんな強い大魔王の攻撃も跳ね返す「盾の王」の伝説ポケモン！黄金のたてがみ盾を前に構えて突進する「きょじゅうだん」は無敵の強さだ！',
    stageNames: ['ザマゼンタ', '歴戦の勇者ザマゼンタ', 'たてのおう・聖神ザマゼンタ'],
    realColors: { primary: '#dc2626', secondary: '#facc15', accent: '#1d4ed8' },
  }),
  createCustomKaiju({
    id: 'nature-pkmn-zygarde',
    element: 'nature',
    type: 'robot',
    category: 'kaiju',
    name: 'ジガルデ',
    roar: 'ゴゴゴ… 地球の 秩序を 乱す者は ゆるさん！コアパニッシャー！！',
    specialMove: 'コアパニッシャー・グランドフォース',
    stars: 5,
    titleBadge: '地球の自然を守る 100%パーフェクト巨神',
    description: '普段は小さな細胞や犬や大蛇の姿をしているけれど、地球のピンチには100%合体して巨大な「パーフェクトフォルム」になる秩序の守護神！胸のコアから「Z」型の究極ビームを放つぞ！',
    stageNames: ['ジガルデ(10%)', 'ジガルデ(50%)', 'パーフェクトジガルデ(100%)'],
    realColors: { primary: '#16a34a', secondary: '#0f172a', accent: '#38bdf8' },
  }),

  // ========================================================================
  // 🦖 大怪獣40体パック (No.219〜No.258 / 全4属性×10体 / 重複ゼロ)
  // ========================================================================

  // 🔥 ほのお系 10体
  createCustomKaiju({
    id: 'fire-kaiju-rodan',
    element: 'fire',
    type: 'dragon',
    category: 'kaiju',
    name: 'ラドン',
    roar: 'キィェェェッ！！ 音速の翼で 大空を焼きつくすぞ！',
    specialMove: 'ウラニウム熱線・超音速ショックウェーブ',
    stars: 5,
    titleBadge: 'マッハで飛ぶ 空の大怪獣',
    description: '火山のマグマから目覚めた巨大な翼竜怪獣！羽ばたくだけでビルを吹き飛ばす超音速の衝撃波を起こし、進化すると燃え上がる「ファイヤーラドン」になるぞ！',
    stageNames: ['ベビーラドン', 'ラドン', 'ファイヤーラドン'],
    realColors: { primary: '#dc2626', secondary: '#7f1d1d', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'fire-kaiju-destroyah',
    element: 'fire',
    type: 'dragon',
    category: 'kaiju',
    name: 'デストロイア',
    roar: 'ギャァァァァッ！！ すべてを溶かす 究極の破壊神だ！',
    specialMove: 'オキシジェン・デストロイヤーレイ',
    stars: 5,
    titleBadge: '真紅のツノと翼をもつ 最恐の悪魔怪獣',
    description: '無数の小さな生命体が合体して生まれた超巨大な完全体怪獣！額の黄金のツノから放つビームはあらゆる装甲を一瞬で切り裂くぞ！',
    stageNames: ['デストロイア集合体', 'デストロイア飛翔体', '完全体デストロイア'],
    realColors: { primary: '#991b1b', secondary: '#450a0a', accent: '#fde047' },
  }),
  createCustomKaiju({
    id: 'fire-kaiju-gigan',
    element: 'fire',
    type: 'robot',
    category: 'kaiju',
    name: 'ガイガン',
    roar: 'ギュィィーン！！ 胸のノコギリと赤い刃、みせてやる！',
    specialMove: 'クラスターライトビーム・ブラッディチェーンソー',
    stars: 5,
    titleBadge: '両手のカマと腹ノコギリをもつ 宇宙サイボーグ',
    description: '遠くの星からやってきたサイボーグ怪獣！赤いバイザーの目からレーザーを放ち、おなかの回転ノコギリと両腕の巨大ブレードで突撃するぞ！',
    stageNames: ['ガイガン', '強化型ガイガン', '紅蓮刃・ガイガンレックス'],
    realColors: { primary: '#065f46', secondary: '#facc15', accent: '#ef4444' },
  }),
  createCustomKaiju({
    id: 'fire-kaiju-redking',
    element: 'fire',
    type: 'dino',
    category: 'kaiju',
    name: 'レッドキング',
    roar: 'グォォォォッ！！ 岩投げだったら だれにも負けないぞ！',
    specialMove: 'どくろ島メテオロック投げ',
    stars: 4,
    titleBadge: '怪力じまんの どくろ怪獣',
    description: '火山島で大暴れするパワー最強クラスのどくろ怪獣！ジャバラ状の頑丈な首と丸太のような腕で、山ほどの巨大な岩を軽々と投げ飛ばすぞ！',
    stageNames: ['ミニレッドキング', 'レッドキング', 'EXマグマレッドキング'],
    realColors: { primary: '#eab308', secondary: '#a16207', accent: '#fef08a' },
  }),
  createCustomKaiju({
    id: 'fire-kaiju-gomora',
    element: 'fire',
    type: 'dino',
    category: 'kaiju',
    name: 'ゴモラ',
    roar: 'ギャオォォォッ！！ 三日月のツノに 超振動パワー充填！',
    specialMove: '超振動波',
    stars: 5,
    titleBadge: '三日月ツノが光る 古代怪獣',
    description: '太古の時代から生き続けている大人気の古代怪獣！鼻先のツノを敵に突き刺して放つ「超振動波」と、力強い尻尾の攻撃が得意技だ！',
    stageNames: ['ゴモラ', 'EXゴモラ', '極・超振動ゴモラキング'],
    realColors: { primary: '#b45309', secondary: '#fde68a', accent: '#78350f' },
  }),
  createCustomKaiju({
    id: 'fire-kaiju-bemstar',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: 'ベムスター',
    roar: 'グェェェッ！ なんでも腹の五角形で すいこんじゃうぞ！',
    specialMove: '五角形ブラックホール吸収＆熱線返し',
    stars: 4,
    titleBadge: 'おなかの口でエネルギーを食べる 宇宙大怪獣',
    description: '太陽のガスや敵の必殺光線さえもおなかの五角形の口ですいこんでしまう食いしん坊な宇宙大怪獣！ためこんだエネルギーを倍にして返すぞ！',
    stageNames: ['ベムスター', '改造ベムスター', '超吸収・銀河ベムスター'],
    realColors: { primary: '#334155', secondary: '#facc15', accent: '#ef4444' },
  }),
  createCustomKaiju({
    id: 'fire-kaiju-pandon',
    element: 'fire',
    type: 'dragon',
    category: 'kaiju',
    name: 'パンドン',
    roar: 'グギャァッ！ 左右の口から ダブル火炎放射だ！',
    specialMove: 'ツインインフェルノブレス',
    stars: 4,
    titleBadge: '2つの頭をもつ 双頭怪獣',
    description: '右と左、2つの頭が息を合わせて超高温の火炎をはきだす恐ろしい双頭怪獣！2つの目が同時に敵の動きを見張っているからスキがないぞ！',
    stageNames: ['パンドン', '改造パンドン', 'キングパンドン'],
    realColors: { primary: '#dc2626', secondary: '#f97316', accent: '#fef08a' },
  }),
  createCustomKaiju({
    id: 'fire-kaiju-tyrant',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: 'タイラント',
    roar: 'ゴォォォッ！！ 7体の怪獣パワー、ぜんぶ合体だ！！',
    specialMove: 'セブン・モンスターズ・カオスレイ',
    stars: 5,
    titleBadge: '7体の怪獣が合体した 暴君怪獣',
    description: 'いろんな星の最強怪獣たちの腕・足・翼・腹・頭がひとつに合体して生まれた伝説の暴君怪獣！どんな攻撃も跳ね返して突き進むぞ！',
    stageNames: ['タイラント', '暴君タイラント', '真・合体帝王タイラント'],
    realColors: { primary: '#0f766e', secondary: '#7e22ce', accent: '#ef4444' },
  }),
  createCustomKaiju({
    id: 'fire-kaiju-ifrit',
    element: 'fire',
    type: 'beast',
    category: 'kaiju',
    name: 'マグマイフリート',
    roar: 'ヴォォォォン！ 溶岩の鎧が 太陽のように燃えるぜ！',
    specialMove: 'ボルケーノ・コロナエクスプロージョン',
    stars: 5,
    titleBadge: '黒曜石と溶岩をまとう 炎の魔神',
    description: 'マグマの海の奥底で鍛え上げられた炎の魔神怪獣！胸に輝く溶岩のコアが赤く燃え上がると、あたり一面を火柱で包み込むぞ！',
    stageNames: ['プチイフリート', 'マグマイフリート', '炎帝コロナ・イフリート'],
    realColors: { primary: '#ea580c', secondary: '#292524', accent: '#fde047' },
  }),
  createCustomKaiju({
    id: 'fire-kaiju-megalon',
    element: 'fire',
    type: 'robot',
    category: 'kaiju',
    name: 'メガロン',
    roar: 'キィィィン！ 両手ドリルで 地球のウラまで掘りぬくぞ！',
    specialMove: 'ツノレーザー＆メガドリル突撃',
    stars: 4,
    titleBadge: 'ドリル腕と星ツノをもつ 地底の守護怪獣',
    description: '地底王国の守り神としてよみがえった巨大な昆虫型怪獣！両腕の超高速ドリルで地面にもぐり、頭の星型ツノから電撃熱線を撃ち放つぞ！',
    stageNames: ['メガロン', 'ハイパーメガロン', '地底王・メガロンZ'],
    realColors: { primary: '#1e293b', secondary: '#f59e0b', accent: '#ef4444' },
  }),

  // 💧 みず系 10体
  createCustomKaiju({
    id: 'water-kaiju-ebirah',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: 'エビラ',
    roar: 'カチカチッ！ 巨大なハサミに つかまったらおわりだぞ！',
    specialMove: 'ジャイアントシザークラッシュ',
    stars: 4,
    titleBadge: '南海の島を守る 巨大エビ怪獣',
    description: '南の島の海にすむ超巨大なエビの怪獣！左右で大きさのちがう頑丈なハサミは、飛んでくる巨大な岩さえも真っ二つに砕いてしまうぞ！',
    stageNames: ['エビラ', '赤甲エビラ', '海王シザーエビラ'],
    realColors: { primary: '#dc2626', secondary: '#ea580c', accent: '#fef08a' },
  }),
  createCustomKaiju({
    id: 'water-kaiju-titanosaurus',
    element: 'water',
    type: 'dino',
    category: 'kaiju',
    name: 'チタノザウルス',
    roar: 'ウォォォォン！ しっぽの扇で 大台風をまきおこせ！',
    specialMove: 'タイフーン・テールハリケーン',
    stars: 4,
    titleBadge: '深海からあらわれた 巨大尾びれ恐龍',
    description: '本来はおとなしい深海の巨大恐龍！大きな扇のような尾びれをひと振りするだけで、街を吹き飛ばすほどの超巨大な嵐をつくりだすぞ！',
    stageNames: ['チタノザウルス', '激流チタノザウルス', '深海帝チタノザウルス'],
    realColors: { primary: '#b91c1c', secondary: '#0284c7', accent: '#fef08a' },
  }),
  createCustomKaiju({
    id: 'water-kaiju-viras',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: 'バイラス',
    roar: 'シュルルル！ ヤリみたいな頭で 突撃するぞ！',
    specialMove: 'コズミック・スピアアタック',
    stars: 4,
    titleBadge: '槍のような頭をもつ 宇宙イカ怪獣',
    description: '宇宙の侵略者たちが合体して生まれた巨大なイカ型怪獣！鋭く尖った頭を回転させながら海と空をとびまわり、6本の触手で獲物を捕らえるぞ！',
    stageNames: ['バイラス', '強化バイラス', '銀河槍バイラス'],
    realColors: { primary: '#0891b2', secondary: '#164e63', accent: '#fde047' },
  }),
  createCustomKaiju({
    id: 'water-kaiju-zigra',
    element: 'water',
    type: 'dino',
    category: 'kaiju',
    name: 'ジグラ',
    roar: 'ギィィィッ！ 鋭いヒレは カミソリの切れ味だ！',
    specialMove: 'ジグラ光線・アクアブレード',
    stars: 4,
    titleBadge: '深海ザメから進化した 宇宙サメ怪獣',
    description: '遠い海の星からやってきたサメ型の宇宙怪獣！背中の巨大な刃物のようなヒレでどんな岩も切り裂き、赤い目から敵を止める光線を放つぞ！',
    stageNames: ['ジグラ', '深海ジグラ', '覇刃ジグラ'],
    realColors: { primary: '#1e3a8a', secondary: '#cbd5e1', accent: '#ef4444' },
  }),
  createCustomKaiju({
    id: 'water-kaiju-takkong',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: 'タッコング',
    roar: 'プシューッ！ まるい体で 大津波にダイブするぜ！',
    specialMove: 'オイルメテオ・バウンドプレス',
    stars: 4,
    titleBadge: 'まんまるボディの オイル怪獣',
    description: 'ボールのようにまんまるな体がかわいい海の大怪獣！石油をたくさん飲んでパワーアップし、巨大な体を弾ませて敵に体当たりするぞ！',
    stageNames: ['プチタッコング', 'タッコング', '超巨球タッコング'],
    realColors: { primary: '#ea580c', secondary: '#fde047', accent: '#9a3412' },
  }),
  createCustomKaiju({
    id: 'water-kaiju-kraken',
    element: 'water',
    type: 'beast',
    category: 'kaiju',
    name: 'クラーケン',
    roar: 'ゴボボボッ！ 深海10000メートルの大渦に 引きずりこむ！',
    specialMove: 'アビス・メイルストローム',
    stars: 5,
    titleBadge: '船をも飲みこむ 深海の大ダコ怪獣',
    description: '昔から船乗りたちに恐れられてきた伝説の超巨大海洋怪獣！長い触手を使い分けて嵐の海に大きな渦潮をつくりだすぞ！',
    stageNames: ['ベビーイカクラーケン', 'クラーケン', '深淵王メガ・クラーケン'],
    realColors: { primary: '#1d4ed8', secondary: '#6d28d9', accent: '#67e8f9' },
  }),
  createCustomKaiju({
    id: 'water-kaiju-leviathan',
    element: 'water',
    type: 'dragon',
    category: 'kaiju',
    name: 'リヴァイアサン',
    roar: 'ヴォォォォッ！！ すべての海を統べる 蒼き龍神だ！',
    specialMove: 'タイダルウェイブ・エンドレスストリーム',
    stars: 5,
    titleBadge: '大海原をうねらせる 伝説の海竜神',
    description: '世界中の海の底を自由に泳ぎ回る伝説の海竜！黄金のツノを輝かせて咆哮すると、空を覆うほどの巨大な水の龍巻が生まれるぞ！',
    stageNames: ['シーサーペント', 'リヴァイアサン', '蒼海神ギガ・リヴァイアサン'],
    realColors: { primary: '#0284c7', secondary: '#38bdf8', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'water-kaiju-megalodon',
    element: 'water',
    type: 'dino',
    category: 'kaiju',
    name: 'メガロドン',
    roar: 'ガブァァァッ！！ どんな鋼鉄も 一撃でかみ砕くぞ！',
    specialMove: 'アビスバイト・ジェットフィン',
    stars: 5,
    titleBadge: '太古の海の覇者 超巨大ザメ怪獣',
    description: '何千万年も前の海を支配していた世界最大のサメが怪獣化して復活！巨大なアゴと鋭いヒレで波を切り裂きながら突進するぞ！',
    stageNames: ['メガロシャーク', 'メガロドン', '太古帝キング・メガロドン'],
    realColors: { primary: '#334155', secondary: '#f8fafc', accent: '#0ea5e9' },
  }),
  createCustomKaiju({
    id: 'water-kaiju-nessie',
    element: 'water',
    type: 'dino',
    category: 'kaiju',
    name: 'ネッシー',
    roar: 'ピョォォーン♪ 霧の湖のひみつ、教えてあげようか？',
    specialMove: 'ミストレイク・アクアウェーブ',
    stars: 4,
    titleBadge: '霧の湖にすむ 伝説の首長竜',
    description: '深い霧につつまれた湖に現れるやさしい首長竜の怪獣！長い首でまわりを見わたし、美しい波紋を広げて仲間を守るぞ！',
    stageNames: ['ミニネッシー', 'ネッシー', '幻湖神エンシェント・ネッシー'],
    realColors: { primary: '#0d9488', secondary: '#5eead4', accent: '#0284c7' },
  }),
  createCustomKaiju({
    id: 'water-kaiju-glaciermech',
    element: 'water',
    type: 'robot',
    category: 'kaiju',
    name: 'グレイシアメカ',
    roar: 'ガシャン！ 絶対零度の冷凍ビーム、発射スタンバイ！',
    specialMove: 'アブソリュート・ゼロキャノン',
    stars: 5,
    titleBadge: '氷河を守る 超冷却メカニカル怪獣',
    description: '極寒の氷河のエネルギーで動く巨大ロボット怪獣！肩のクリスタルから放つ冷凍ビームは、燃えさかる炎さえ一瞬で凍らせてしまうぞ！',
    stageNames: ['フロストボット', 'グレイシアメカ', '極寒要塞グレイシアMk-II'],
    realColors: { primary: '#cbd5e1', secondary: '#38bdf8', accent: '#0369a1' },
  }),

  // ⚡ かみなり系 10体
  createCustomKaiju({
    id: 'thunder-kaiju-kingjoe',
    element: 'thunder',
    type: 'robot',
    category: 'kaiju',
    name: 'キングジョー',
    roar: 'ピピピ… 4機の宇宙船が 合体完了したぞ！',
    specialMove: 'ペダニウムランチャー・分離突撃',
    stars: 5,
    titleBadge: '4機に分離合体する 最強の宇宙ロボット',
    description: '黄金のボディをもつ伝説の宇宙ロボット！敵の攻撃に合わせて4機の円盤にバラバラに分離し、すかさず背後から合体して超強烈なパンチを叩きこむぞ！',
    stageNames: ['キングジョー', 'キングジョーブラック', 'キングジョー・ストレイジカスタム'],
    realColors: { primary: '#eab308', secondary: '#334155', accent: '#38bdf8' },
  }),
  createCustomKaiju({
    id: 'thunder-kaiju-acekiller',
    element: 'thunder',
    type: 'robot',
    category: 'kaiju',
    name: 'エースキラー',
    roar: 'キィィン… 究極の黄金パワー、受けとめてみろ！',
    specialMove: 'ウルトラブレス・スペースQ',
    stars: 5,
    titleBadge: '黄金のヨロイに輝く 超人ロボット',
    description: '伝説の戦士たちの必殺技データを集めて作られた黄金の異次元超人！あらゆる技を自分のエネルギーに変えて、虹色の光線を放つぞ！',
    stageNames: ['エースキラー', 'ビクトリーキラー', '究極超人エースキラーEX'],
    realColors: { primary: '#f59e0b', secondary: '#dc2626', accent: '#f8fafc' },
  }),
  createCustomKaiju({
    id: 'thunder-kaiju-neronga',
    element: 'thunder',
    type: 'dino',
    category: 'kaiju',
    name: 'ネロンガ',
    roar: 'バリバリッ！ 発電所の電気は ぜんぶボクのごちそうだ！',
    specialMove: 'ステルス・エレキホーンサンダー',
    stars: 4,
    titleBadge: '電気を食べて透明になる 透明怪獣',
    description: 'ふだんは透明になっていて見えない不思議な怪獣！発電所や送電線の電気をモリモリ食べると姿があらわれ、大きな3本のツノから電撃を発射するぞ！',
    stageNames: ['ネロンガ', '超帯電ネロンガ', '雷角王ネロンガ'],
    realColors: { primary: '#65a30d', secondary: '#fde047', accent: '#365314' },
  }),
  createCustomKaiju({
    id: 'thunder-kaiju-bemular',
    element: 'thunder',
    type: 'dragon',
    category: 'kaiju',
    name: 'ベムラー',
    roar: 'ギャオォォン！ 青い光の球から 宇宙怪獣登場だ！',
    specialMove: 'ペイル熱線・ブルーコメットタックル',
    stars: 4,
    titleBadge: '記念すべき第一号の 宇宙怪獣',
    description: '青い光の球に姿を変えて宇宙を旅する凶暴な宇宙怪獣！湖の中から突然あらわれて、口から強力な青い熱線を放つぞ！',
    stageNames: ['ベムラー', 'ベムラー(強化)', '蒼星竜ベムラー'],
    realColors: { primary: '#0284c7', secondary: '#1e3a8a', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'thunder-kaiju-metron',
    element: 'thunder',
    type: 'robot',
    category: 'kaiju',
    name: 'メトロン星人',
    roar: 'フフフ… 夕焼けの中で ちゃぶ台を囲んで話そうか',
    specialMove: 'サイケデリック電波ビーム',
    stars: 4,
    titleBadge: '不思議な電波をあやつる 幻覚宇宙人',
    description: '赤と青の派手なボディがトレードマークの知能派宇宙人！人間をおこらせる不思議な電波や、光る目から放つビームで相手を惑わせるぞ！',
    stageNames: ['メトロン星人', 'メトロン星人Jr.', '電波覇王メトロン'],
    realColors: { primary: '#dc2626', secondary: '#2563eb', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'thunder-kaiju-hipporit',
    element: 'thunder',
    type: 'beast',
    category: 'kaiju',
    name: 'ヒッポリト星人',
    roar: 'ハッハッハ！ ブロンズの像にして 飾ってやろう！',
    specialMove: 'ヒッポリト・ブロンズカプセル',
    stars: 5,
    titleBadge: '宇宙のトラップ使い 地獄星人',
    description: '長いラッパ型の鼻先から強力な風と光線を出す頭脳派の宇宙人！特殊なカプセルで敵を閉じこめてしまうトリッキーな戦法が得意だぞ！',
    stageNames: ['ヒッポリト星人', 'スーパーヒッポリト星人', '幻術帝ヒッポリト'],
    realColors: { primary: '#ea580c', secondary: '#78350f', accent: '#fde047' },
  }),
  createCustomKaiju({
    id: 'thunder-kaiju-guts',
    element: 'thunder',
    type: 'beast',
    category: 'kaiju',
    name: 'ガッツ星人',
    roar: 'ククク… どんなに戦っても ぼくの頭脳には勝てないよ！',
    specialMove: '分身ライトニング・ミラートラップ',
    stars: 4,
    titleBadge: '分身して相手をかく乱する 分身宇宙人',
    description: 'とても賢く、分身して敵を囲み込む作戦が得意な宇宙人！稲妻のようなスピードで何度も姿を切り替えて、スキを見つけて攻撃するぞ！',
    stageNames: ['ガッツ星人', '分身ガッツ星人', '無限分身ガッツロード'],
    realColors: { primary: '#ef4444', secondary: '#1e293b', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'thunder-kaiju-astranova',
    element: 'thunder',
    type: 'dragon',
    category: 'kaiju',
    name: 'ノヴァアストラ',
    roar: 'シャァァァン！ 銀河の流星を まといながら飛ぶぞ！',
    specialMove: 'スターダスト・スーパーノヴァ',
    stars: 5,
    titleBadge: '星くずの電撃をまとう 銀河竜怪獣',
    description: '遠い星座の光を吸いこんで生まれた美しい星竜怪獣！胸に光る黄金のスターコアから、宇宙を照らすほどの超新星ビームを放つぞ！',
    stageNames: ['スタードレイク', 'ノヴァアストラ', '創星龍ギャラクシー・アストラ'],
    realColors: { primary: '#4338ca', secondary: '#22d3ee', accent: '#fde047' },
  }),
  createCustomKaiju({
    id: 'thunder-kaiju-thunderbird',
    element: 'thunder',
    type: 'dragon',
    category: 'kaiju',
    name: 'サンダーバード',
    roar: 'ピィィィィッ！！ 羽ばたけば 嵐と稲妻が 鳴りひびく！',
    specialMove: 'テンペスト・ギガボルトウイング',
    stars: 5,
    titleBadge: '嵐とカミナリをよぶ 伝説の雷鳥怪獣',
    description: '高い山の雲の上にすむ黄金の翼をもった伝説の怪鳥！翼を広げると空が真っ暗になって雷雨が起き、目から稲妻の光線を放つぞ！',
    stageNames: ['スパークバード', 'サンダーバード', '神嵐鳥サンダーバードEX'],
    realColors: { primary: '#facc15', secondary: '#1d4ed8', accent: '#f8fafc' },
  }),
  createCustomKaiju({
    id: 'thunder-kaiju-gigaohm',
    element: 'thunder',
    type: 'robot',
    category: 'kaiju',
    name: 'ギガオーム',
    roar: 'ビビビビッ！！ 100億ボルト、フルチャージ完了！',
    specialMove: 'テスラコイル・メガディスチャージ',
    stars: 5,
    titleBadge: '巨大コイルを背負った 超高圧ロボ怪獣',
    description: '両肩に2本の巨大な発電コイルをそなえた雷専用ロボット怪獣！ためこんだ100億ボルトの電気を、胸の稲妻コアから一気に放出するぞ！',
    stageNames: ['ボルトメカ', 'ギガオーム', '超電要塞テラオーム'],
    realColors: { primary: '#334155', secondary: '#facc15', accent: '#38bdf8' },
  }),

  // 🌿 しぜん系 10体
  createCustomKaiju({
    id: 'nature-kaiju-biollante',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: 'ビオランテ',
    roar: 'ゴォォォォッ！！ 大地の生命力、みせてあげる！',
    specialMove: 'ローズテンタクル・アシッドミスト',
    stars: 5,
    titleBadge: '湖に咲く超巨大な バラとワニの怪獣',
    description: 'バラの花の美しさと、ワニの力強さをあわせもつ超巨大な植物怪獣！無数のツルを鞭のように操って、光る花粉とともに突き進むぞ！',
    stageNames: ['ビオランテ(花獣)', 'ビオランテ(植獣)', '真・華帝ビオランテ'],
    realColors: { primary: '#15803d', secondary: '#ec4899', accent: '#f97316' },
  }),
  createCustomKaiju({
    id: 'nature-kaiju-anguirus',
    element: 'nature',
    type: 'dino',
    category: 'kaiju',
    name: 'アンギラス',
    roar: 'ギャォォォッ！！ トゲトゲ甲羅で 体当たりだーっ！',
    specialMove: 'アンギラスボール・暴竜ローリング',
    stars: 4,
    titleBadge: 'トゲだらけの甲羅をもつ 暴竜怪獣',
    description: '背中に鋭いトゲがびっしり生えた頑丈な四足怪獣！体を丸めて巨大なトゲボールになり、高速回転しながらどんな壁も打ち砕くぞ！',
    stageNames: ['ベビーアンギラス', 'アンギラス', '剛甲帝アンギラス'],
    realColors: { primary: '#92400e', secondary: '#fef3c7', accent: '#d97706' },
  }),
  createCustomKaiju({
    id: 'nature-kaiju-baragon',
    element: 'nature',
    type: 'dino',
    category: 'kaiju',
    name: 'バラゴン',
    roar: 'グォォォン！ 大きな耳で 地面の音をききわけるぞ！',
    specialMove: '地底突進・熱線ホーンブレス',
    stars: 4,
    titleBadge: '大きな耳と光るツノの 地底怪獣',
    description: 'とても大きな耳と鼻先の光るツノが特徴のかわいくて強い地底怪獣！地面の中をものすごい速さで掘りすすみ、敵の足元から飛び出すぞ！',
    stageNames: ['バラゴン', '護国聖獣バラゴン', '地神王バラゴン'],
    realColors: { primary: '#b45309', secondary: '#fde68a', accent: '#fef08a' },
  }),
  createCustomKaiju({
    id: 'nature-kaiju-kingkong',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: 'キングコング',
    roar: 'ウホォォォッ！！ どくろ島の王様、見参だー！！',
    specialMove: 'サンダー・ドラミングナックル',
    stars: 5,
    titleBadge: 'どくろ島に君臨する 伝説の巨大ゴリラ王',
    description: '胸をドンドンと叩いて咆哮する超巨大なゴリラの王様！圧倒的なジャンプ力と腕力で、どんな強大な敵も豪快に投げ飛ばすぞ！',
    stageNames: ['ヤングコング', 'キングコング', '雷拳王メガ・コング'],
    realColors: { primary: '#451a03', secondary: '#78350f', accent: '#d6d3d1' },
  }),
  createCustomKaiju({
    id: 'nature-kaiju-pigmon',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: 'ピグモン',
    roar: 'キィッ！ キィッ！ みんなのこと、応援してるよ！',
    specialMove: 'ゆうじょうのキラキラエール',
    stars: 3,
    titleBadge: '人間と大のなかよしな 友好珍獣',
    description: '森や岩山にすんでいるとってもやさしくて勇気ある小さな怪獣！ピンチになるとみんなを助けに来てくれる、頼もしい友だちだぞ！',
    stageNames: ['ピグモン', '勇者ピグモン', '希望の星ピグモン'],
    realColors: { primary: '#ef4444', secondary: '#991b1b', accent: '#fef08a' },
  }),
  createCustomKaiju({
    id: 'nature-kaiju-kanegon',
    element: 'nature',
    type: 'beast',
    category: 'kaiju',
    name: 'カネゴン',
    roar: 'ジャラジャラッ！ おいしいコインが たまらないなぁ！',
    specialMove: 'ゴールドコイン・ラッキーシャワー',
    stars: 4,
    titleBadge: 'コインが大すきな コイン怪獣',
    description: 'お小遣いとお金がだーいすきなガマグチ頭のユニークな怪獣！おなかのレジスターにコインがたまると、すごい幸運のパワーが出るぞ！',
    stageNames: ['プチカネゴン', 'カネゴン', '黄金大富豪カネゴン'],
    realColors: { primary: '#eab308', secondary: '#a16207', accent: '#fef08a' },
  }),
  createCustomKaiju({
    id: 'nature-kaiju-booska',
    element: 'nature',
    type: 'dino',
    category: 'kaiju',
    name: 'ブースカ',
    roar: 'バラサ、バラサ！ ラーメン30杯たべたら 元気100倍だー！',
    specialMove: 'ラーメンパワー・ハッピースマイル',
    stars: 4,
    titleBadge: 'ラーメン大すきで いつもニコニコの快獣',
    description: '「怪獣」じゃなくて「快獣」！ラーメンが世界一大すきで、頭の上のトサカからいろんな不思議なパワーを出す人気者だぞ！',
    stageNames: ['ブースカ', 'ラーメン大好きブースカ', 'スーパーハッピーブースカ'],
    realColors: { primary: '#f97316', secondary: '#fef3c7', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'nature-kaiju-gyaos',
    element: 'nature',
    type: 'dragon',
    category: 'kaiju',
    name: 'ギャオス',
    roar: 'ギィャァァッ！！ 夜の空で 超音波メスを放つぞ！',
    specialMove: 'ソニックカッター・超音波メス',
    stars: 4,
    titleBadge: '超音波メスで切りさく 夜行性の翼竜怪獣',
    description: 'コウモリのような大きな翼で夜空を音もなく飛び回る翼竜怪獣！口から放つ「超音波メス」は、鉄の橋さえ真っ二つに切り裂く威力だ！',
    stageNames: ['ギャオス', 'スーパーギャオス', '夜空覇王ハイパーギャオス'],
    realColors: { primary: '#991b1b', secondary: '#1f2937', accent: '#fde047' },
  }),
  createCustomKaiju({
    id: 'nature-kaiju-battra',
    element: 'nature',
    type: 'dragon',
    category: 'kaiju',
    name: 'バトラ',
    roar: 'ギィィィッ！！ 地球の自然は この俺が守りぬく！',
    specialMove: 'プリズムビーム・ダークウイングストーム',
    stars: 5,
    titleBadge: '地球の自然を守る 黒い守護蛾怪獣',
    description: '黒と真紅の美しい翼をもつ戦闘の守護神！目とツノから激しいプリズムビームを放って、自然をこわすものを容赦なく討ち払うぞ！',
    stageNames: ['バトラ幼虫', 'バトラ成虫', '黒翼聖神バトラ'],
    realColors: { primary: '#0f172a', secondary: '#dc2626', accent: '#facc15' },
  }),
  createCustomKaiju({
    id: 'nature-kaiju-yggdrasil',
    element: 'nature',
    type: 'robot',
    category: 'kaiju',
    name: 'ユグドラトレント',
    roar: 'ゴゴゴゴ… 1000年の森の怒り、受けとめよ！',
    specialMove: 'ワールドツリー・グレートルート',
    stars: 5,
    titleBadge: '古代の大樹が目覚めた 森の巨神兵',
    description: '何千年も前から森の真ん中に立っていた世界樹が、大地を守るために動き出した超巨大な巨神兵！頭上の森から命のエネルギーが降り注ぐぞ！',
    stageNames: ['ウッドゴーレム', 'ユグドラトレント', '世界樹神ユグドラシル'],
    realColors: { primary: '#78350f', secondary: '#16a34a', accent: '#fde047' },
  }),
];

export const KAIJU_LIST: KaijuData[] = RAW_KAIJU_LIST.map((k, index) => ({
  ...k,
  dexNumber: index + 1,
}));

export const MAX_KAIJU_LEVEL = 10;

/**
 * レベルに応じた進化段階（1:キッズ期, 2:せいちょう期, 3:究極キング期）を返す
 * ★ プランA（Lv.10 MAX）：Lv.1〜4 キッズ期、Lv.5〜9 せいちょう期、Lv.10 究極キング
 */
export function getEvolutionStage(level: number): EvolutionStage {
  if (level <= 4) return 1;
  if (level <= 9) return 2;
  return 3;
}

/**
 * 怪獣の4つの習得技リストを返す（未指定の場合は属性×タイプから自動生成）
 * ★ レベル10までの成長に合わせて技を順次習得（Lv.1, Lv.3, Lv.7, Lv.10）
 */
export function getKaijuSkills(kaiju: KaijuData): KaijuSkill[] {
  if (kaiju.skills && kaiju.skills.length > 0) {
    return kaiju.skills;
  }

  const basicByType: Record<KaijuTypeId, { name: string; desc: string }> = {
    dino: { name: 'メガかみつき', desc: 'おおきな アゴで ガブッと かみつく 基本わざ！' },
    dragon: { name: 'ドラゴンクロー', desc: 'するどい ツメで シュバッと きりさく 基本わざ！' },
    robot: { name: 'ロケットナックル', desc: '鋼鉄の パンチを うちこむ 基本わざ！' },
    beast: { name: 'スピードひっかき', desc: '目にも とまらぬ 速さで ひっかく 基本わざ！' },
    kabuto: { name: 'ツノつきあげ', desc: 'じまんの ツノで したから ガツンと つきあげる 基本わざ！' },
    kuwagata: { name: 'おおアゴはさみ', desc: 'つよい おおアゴで ガッチリ はさみこむ 基本わざ！' },
    hunter: { name: 'ハンターストライク', desc: 'するどい カマや ハリで すばやく こうげきする 基本わざ！' },
    flier: { name: 'ハイスピード飛行', desc: '空から すごいスピードで たいあたりする 基本わざ！' },
  };

  const elemSkillByElement: Record<ElementId, { name: string; desc: string }> = {
    fire: { name: 'メラメラ火炎弾', desc: 'あつい ほのおの タマを 連続で はっしゃする！' },
    water: { name: 'ザブーン水流砲', desc: 'うずまく みずの レーザーで 相手を 吹きとばす！' },
    thunder: { name: 'ビリビリ電撃波', desc: 'しびれる カミナリを まわりに 放電する！' },
    nature: { name: 'リーフカッター', desc: '光る はっぱの カッターを 竜巻にして とばす！' },
  };

  const ultimateByElement: Record<ElementId, { name: string; desc: string }> = {
    fire: {
      name: 'ギガ・プロミネンス・ノヴァ',
      desc: 'たいようの ような 超巨大ファイヤーボールで すべてを やきつくす 究極奥義！',
    },
    water: {
      name: 'アルティメット・タイダルストーム',
      desc: '大津波の うずしおで すべてを のみこむ 水の究極奥義！',
    },
    thunder: {
      name: '神雷・ファイナルサンダー',
      desc: '空から 1億ボルトの 黄金イナズマを おとす 雷の究極奥義！',
    },
    nature: {
      name: 'ガイア・エメラルド・バースト',
      desc: '地球すべての 自然エネルギーを 爆発させる 森の究極奥義！',
    },
  };

  const tBasic = basicByType[kaiju.type];
  const eMid = elemSkillByElement[kaiju.element];
  const eUlt = ultimateByElement[kaiju.element];

  return [
    {
      id: `${kaiju.id}-skill-1`,
      name: tBasic.name,
      unlockLevel: 1,
      mpCost: 0,
      power: 28,
      description: tBasic.desc,
    },
    {
      id: `${kaiju.id}-skill-2`,
      name: eMid.name,
      unlockLevel: 3,
      mpCost: 10,
      power: 50,
      description: eMid.desc,
    },
    {
      id: `${kaiju.id}-skill-3`,
      name: kaiju.specialMove,
      unlockLevel: 7,
      mpCost: 20,
      power: 80,
      description: `${kaiju.name} だけの ちょうきょうりょくな 必殺技だ！`,
    },
    {
      id: `${kaiju.id}-skill-4`,
      name: eUlt.name,
      unlockLevel: 10,
      mpCost: 35,
      power: 130,
      description: eUlt.desc,
      isUltimate: true,
    },
  ];
}

/**
 * 覚醒ランク（★1黄金 / ★2ダイヤ / ★3虹色ゴッド）に応じた色違いカラーパレットを返す
 */
export function getAwakeningOverrideColors(
  kaiju: KaijuData,
  awakeningStar: AwakeningStar
): { primary: string; secondary: string; accent: string } | undefined {
  if (awakeningStar === 0) {
    return kaiju.realColors;
  }
  if (awakeningStar === 1) {
    // ★1 黄金（ゴールデン）カラー
    return {
      primary: '#facc15',
      secondary: '#b45309',
      accent: '#fef08a',
    };
  }
  if (awakeningStar === 2) {
    // ★2 ダイヤ・プラチナカラー
    return {
      primary: '#38bdf8',
      secondary: '#6366f1',
      accent: '#f0abfc',
    };
  }
  // ★3 虹色ゴッドカラー
  return {
    primary: '#f43f5e',
    secondary: '#eab308',
    accent: '#22d3ee',
  };
}


/**
 * 伝説の装備（全12種）
 */
export const EQUIPMENT_LIST: EquipmentItem[] = [
  {
    id: 'eq-roto-sword',
    name: 'ロトのつるぎ',
    emoji: '🗡️',
    icon: '🗡️',
    rarity: 'SSR',
    titleBadge: 'でんせつの聖剣',
    description: '伝説の勇者が つかった 光り輝く聖剣！すべての 闇を 切り裂く 最強の剣だ！',
    hpBonus: 25,
    mpBonus: 10,
    atkBonus: 35,
    defBonus: 10,
    spdBonus: 10,
    attackBonus: 35,
    defenseBonus: 10,
    speedBonus: 10,
  },
  {
    id: 'eq-roto-shield',
    name: 'ゆうしゃのたて',
    emoji: '🛡️',
    icon: '🛡️',
    rarity: 'SSR',
    titleBadge: '不滅の黄金盾',
    description: 'どんな 激しい ほのおや 吹雪も はじき返す 勇者の 証の盾！',
    hpBonus: 50,
    mpBonus: 10,
    atkBonus: 10,
    defBonus: 35,
    spdBonus: 5,
    attackBonus: 10,
    defenseBonus: 35,
    speedBonus: 5,
  },
  {
    id: 'eq-nyoibo',
    name: 'にょいぼう',
    emoji: '🦯',
    icon: '🦯',
    rarity: 'SR',
    titleBadge: 'のびる不思議な棒',
    description: '「のびろ如意棒！」のかけ声で 月まで 届くほど 長く のびる 赤い棒！',
    hpBonus: 20,
    mpBonus: 10,
    atkBonus: 26,
    defBonus: 12,
    spdBonus: 20,
    attackBonus: 26,
    defenseBonus: 12,
    speedBonus: 20,
  },
  {
    id: 'eq-kintoun',
    name: 'きんとうん',
    emoji: '☁️',
    icon: '☁️',
    rarity: 'SR',
    titleBadge: 'マッハで飛ぶ黄金雲',
    description: 'お支度を がんばる 心の 清らかな よい子だけが 乗れる 黄金の雲！',
    hpBonus: 20,
    mpBonus: 20,
    atkBonus: 12,
    defBonus: 10,
    spdBonus: 38,
    attackBonus: 12,
    defenseBonus: 10,
    speedBonus: 38,
  },
  {
    id: 'eq-scouter',
    name: '赤いスカウター',
    emoji: '👓',
    icon: '👓',
    rarity: 'SR',
    titleBadge: '戦闘力計測メカ',
    description: 'ピピッ！相手の 戦闘力と 弱点を 瞬時に みぬいて 攻撃力を 引き上げるぞ！',
    hpBonus: 15,
    mpBonus: 30,
    atkBonus: 25,
    defBonus: 8,
    spdBonus: 18,
    attackBonus: 25,
    defenseBonus: 8,
    speedBonus: 18,
  },
  {
    id: 'eq-senzu',
    name: 'カリン様の仙豆',
    emoji: '🫘',
    icon: '🫘',
    rarity: 'SSR',
    titleBadge: '奇跡の超回復マメ',
    description: '1粒 かじれば お腹いっぱい！たいりょくと マジックが 爆発的に あふれるぞ！',
    hpBonus: 95,
    mpBonus: 35,
    atkBonus: 15,
    defBonus: 20,
    spdBonus: 10,
    attackBonus: 15,
    defenseBonus: 20,
    speedBonus: 10,
  },
  {
    id: 'eq-golden-jelly',
    name: '黄金の昆虫ゼリー',
    emoji: '🍯',
    icon: '🍯',
    rarity: 'SR',
    titleBadge: '千年樹液の特濃ゼリー',
    description: 'カブトムシや クワガタ、怪獣たちも 大よろこびする 100倍 パワーの 黄金ゼリー！',
    hpBonus: 65,
    mpBonus: 20,
    atkBonus: 20,
    defBonus: 15,
    spdBonus: 12,
    attackBonus: 20,
    defenseBonus: 15,
    speedBonus: 12,
  },
  {
    id: 'eq-mega-ring',
    name: 'メガシンカリング',
    emoji: '💍',
    icon: '💍',
    rarity: 'SSR',
    titleBadge: '虹色に輝く絆の指輪',
    description: 'じょうくんと あいぼうの 強い 絆に 反応して 未知の パワーを 解放するリング！',
    hpBonus: 40,
    mpBonus: 25,
    atkBonus: 30,
    defBonus: 20,
    spdBonus: 20,
    attackBonus: 30,
    defenseBonus: 20,
    speedBonus: 20,
  },
  {
    id: 'eq-arale-cap',
    name: 'んちゃキャップ',
    emoji: '🧢',
    icon: '🧢',
    rarity: 'R',
    titleBadge: 'ペンギン村の羽つき帽',
    description: '白い 天使の 羽がついた 元気いっぱいの 帽子！キーンと 超高速で 走れるぞ！',
    hpBonus: 35,
    mpBonus: 15,
    atkBonus: 15,
    defBonus: 10,
    spdBonus: 28,
    attackBonus: 15,
    defenseBonus: 10,
    speedBonus: 28,
  },
  {
    id: 'eq-star-bracelet',
    name: 'ほしふるうでわ',
    emoji: '💫',
    icon: '💫',
    rarity: 'R',
    titleBadge: '流星スピードの秘宝',
    description: 'つけるだけで 流れ星の ように すばやく 動ける ドラクエの 秘宝の腕輪！',
    hpBonus: 15,
    mpBonus: 15,
    atkBonus: 14,
    defBonus: 10,
    spdBonus: 34,
    attackBonus: 14,
    defenseBonus: 10,
    speedBonus: 34,
  },
  {
    id: 'eq-hayabusa-sword',
    name: 'はやぶさのけん',
    emoji: '⚔️',
    icon: '⚔️',
    rarity: 'SR',
    titleBadge: '電光石火の二連撃剣',
    description: 'ハヤブサの ような 目にも とまらぬ スピードで 2回 連続 斬りつける 名剣！',
    hpBonus: 20,
    mpBonus: 15,
    atkBonus: 28,
    defBonus: 10,
    spdBonus: 26,
    attackBonus: 28,
    defenseBonus: 10,
    speedBonus: 26,
  },
  {
    id: 'eq-king-crown',
    name: 'かいじゅう王の冠',
    emoji: '👑',
    icon: '👑',
    rarity: 'SSR',
    titleBadge: '覇者のダイヤモンド王冠',
    description: '天下一トーナメントを 制した チャンピオンに ふさわしい 究極の 黄金クラウン！',
    hpBonus: 60,
    mpBonus: 30,
    atkBonus: 32,
    defBonus: 25,
    spdBonus: 22,
    attackBonus: 32,
    defenseBonus: 25,
    speedBonus: 22,
  },
  // 🎰 カジノ限定・超レア UR そうび（たからばこからは絶対に出ない！）
  {
    id: 'eq-casino-hagure-sword',
    name: 'はぐれメタルのつるぎ',
    emoji: '🗡️',
    icon: '🗡️',
    rarity: 'UR',
    titleBadge: '🎰カジノ限定・白銀の光剣',
    description: 'カジノの 景品交換所でしか 手に入らない 幻の剣！はぐれメタルのように 目にも止まらぬ 速さと 切れ味を 誇るぞ！',
    hpBonus: 40,
    mpBonus: 15,
    atkBonus: 55,
    defBonus: 20,
    spdBonus: 45,
    attackBonus: 55,
    defenseBonus: 20,
    speedBonus: 45,
    casinoOnly: true,
    casinoCost: 15000,
  },
  {
    id: 'eq-casino-metalking-armor',
    name: 'メタルキングのよろい',
    emoji: '🛡️',
    icon: '🛡️',
    rarity: 'UR',
    titleBadge: '🎰カジノ限定・無敵の銀甲冑',
    description: '伝説のカジノ景品！あらゆる ほのおや 吹雪、大魔王の 一撃すら はねかえす 最強クラスの 輝きを はなつ よろい！',
    hpBonus: 120,
    mpBonus: 30,
    atkBonus: 20,
    defBonus: 65,
    spdBonus: 25,
    attackBonus: 20,
    defenseBonus: 65,
    speedBonus: 25,
    casinoOnly: true,
    casinoCost: 30000,
  },
  {
    id: 'eq-casino-galaxy-sword',
    name: 'ぎんがのつるぎ【極】',
    emoji: '🌌',
    icon: '🌌',
    rarity: 'UR',
    titleBadge: '🎰カジノ限定・星砕きの神剣',
    description: '宇宙の 星々の パワーを 宿した カジノ超VIP限定の 伝説神剣！一振りで 銀河の 流れ星のように まばゆい 衝撃波を 放つ！',
    hpBonus: 100,
    mpBonus: 35,
    atkBonus: 85,
    defBonus: 35,
    spdBonus: 55,
    attackBonus: 85,
    defenseBonus: 35,
    speedBonus: 55,
    casinoOnly: true,
    casinoCost: 77777,
  },
  {
    id: 'eq-casino-god-ring',
    name: '神龍のカジノ王リング',
    emoji: '💎',
    icon: '💎',
    rarity: 'UR',
    titleBadge: '🎰カジノ究極秘宝・全能の指輪',
    description: 'カジノを 極めた ほんとうの チャンピオンだけが 手にできる 最高峰の 秘宝！すべての 能力を 極限まで 引き上げるぞ！',
    hpBonus: 160,
    mpBonus: 60,
    atkBonus: 95,
    defBonus: 65,
    spdBonus: 65,
    attackBonus: 95,
    defenseBonus: 65,
    speedBonus: 65,
    casinoOnly: true,
    casinoCost: 150000,
  },
];

export function getEquipmentById(id?: string): EquipmentItem | undefined {
  if (!id) return undefined;
  return EQUIPMENT_LIST.find((item) => item.id === id);
}

export const MAX_EQUIPMENT_LEVEL = 10;

/**
 * 装備の鍛錬レベル（1〜10）に応じたステータスボーナスを返す（Lv+1ごとに+20%、Lv.10で2.8倍）
 */
export function getScaledEquipmentStats(item: EquipmentItem, level: number = 1) {
  const clampedLevel = Math.min(MAX_EQUIPMENT_LEVEL, Math.max(1, Math.floor(level || 1)));
  const multiplier = 1 + (clampedLevel - 1) * 0.2;
  const baseAtk = item.atkBonus ?? item.attackBonus ?? 0;
  const baseDef = item.defBonus ?? item.defenseBonus ?? 0;
  const baseSpd = item.spdBonus ?? item.speedBonus ?? 0;
  return {
    level: clampedLevel,
    isMax: clampedLevel >= MAX_EQUIPMENT_LEVEL,
    hpBonus: Math.round(item.hpBonus * multiplier),
    mpBonus: Math.round(item.mpBonus * multiplier),
    atkBonus: Math.round(baseAtk * multiplier),
    defBonus: Math.round(baseDef * multiplier),
    spdBonus: Math.round(baseSpd * multiplier),
  };
}

/**
 * たからばこを開けたときに、まだ持っていない通常装備を最優先で抽選し、
 * コンプ後は Lv.10 未満の通常装備を優先して強化対象として抽選する（カジノ限定装備は除外）
 */
export function rollTreasureChestEquipment(
  unlockedIds: string[] = [],
  equipmentLevels: Record<string, number> = {}
): {
  item: EquipmentItem;
  isNew: boolean;
} {
  const chestPool = EQUIPMENT_LIST.filter((item) => !item.casinoOnly);
  const locked = chestPool.filter((item) => !unlockedIds.includes(item.id));
  if (locked.length > 0) {
    const picked = locked[Math.floor(Math.random() * locked.length)];
    return { item: picked, isNew: true };
  }
  const upgradeable = chestPool.filter(
    (item) => (equipmentLevels[item.id] ?? 1) < MAX_EQUIPMENT_LEVEL
  );
  const pool = upgradeable.length > 0 ? upgradeable : chestPool;
  const picked = pool[Math.floor(Math.random() * pool.length)];
  return { item: picked, isNew: false };
}

/**
 * 怪獣の現在のレベル・進化段階・色違い覚醒ランク・ドラクエ風ステータス・習得技を計算する
 */
export function getKaijuStats(
  kaiju: KaijuData,
  progress?: KaijuProgress,
  equipmentLevels?: Record<string, number>
): KaijuComputedStats {
  const level = Math.min(MAX_KAIJU_LEVEL, Math.max(1, progress?.level ?? 1));
  const exp = Math.max(0, progress?.exp ?? 0);
  const awakeningStar = Math.min(
    MAX_AWAKENING_STAR,
    Math.max(0, progress?.awakeningStar ?? 0)
  ) as AwakeningStar;
  const nextLevelExp = 100;
  const stage = getEvolutionStage(level);
  const isMaxLevel = level >= MAX_KAIJU_LEVEL;

  let displayName = kaiju.name;
  let stageTitle =
    stage === 1
      ? '★ キッズ形態'
      : stage === 2
      ? '★★ せいちょう形態'
      : isMaxLevel
      ? '★★★ 究極キング形態【MAX】'
      : '★★★ キング形態';

  if (kaiju.category === 'insect') {
    if (stage === 1) {
      displayName = kaiju.stageNames?.[0] ?? `ちび${kaiju.name}`;
      stageTitle = '🌱 小型個体';
    } else if (stage === 2) {
      displayName = kaiju.stageNames?.[1] ?? kaiju.name;
      stageTitle = '🪲 成虫';
    } else {
      displayName = kaiju.stageNames?.[2] ?? `ギネス級${kaiju.name}`;
      stageTitle = isMaxLevel ? '👑 ギネス最大個体【MAX】' : '👑 ギネス級個体';
    }
  } else {
    if (stage === 1) {
      displayName = kaiju.stageNames?.[0] ?? `プチ${kaiju.name}`;
    } else if (stage === 2) {
      displayName = kaiju.stageNames?.[1] ?? kaiju.name;
    } else {
      displayName = kaiju.stageNames?.[2] ?? `キング${kaiju.name}`;
    }
  }

  // 色違い覚醒タイトルの設定
  const awakeningTitle =
    awakeningStar === 1
      ? '✨★1 黄金の色違い'
      : awakeningStar === 2
      ? '💎★2 ダイヤ色違い'
      : awakeningStar === 3
      ? '🌈★3 虹色ゴッド【極】'
      : '';

  if (awakeningStar === 1) {
    displayName = `【黄金】${displayName}`;
  } else if (awakeningStar === 2) {
    displayName = `【ダイヤ】${displayName}`;
  } else if (awakeningStar === 3) {
    displayName = `【虹神】${displayName}`;
  }

  // 装備アイテムのボーナス加算（鍛錬レベル反映）
  const equippedItem = getEquipmentById(progress?.equippedItemId);
  const equippedItemLevel = equippedItem
    ? Math.min(MAX_EQUIPMENT_LEVEL, Math.max(1, equipmentLevels?.[equippedItem.id] ?? 1))
    : undefined;
  const scaledEquip = equippedItem
    ? getScaledEquipmentStats(equippedItem, equippedItemLevel ?? 1)
    : undefined;
  const equipHp = scaledEquip?.hpBonus ?? 0;
  const equipMp = scaledEquip?.mpBonus ?? 0;
  const equipAtk = scaledEquip?.atkBonus ?? 0;
  const equipDef = scaledEquip?.defBonus ?? 0;
  const equipSpd = scaledEquip?.spdBonus ?? 0;

  // ステータス計算（色違い覚醒ランク＋装備ボーナス加算！）
  const maxHp =
    140 + kaiju.stars * 12 + (level - 1) * 22 + (stage - 1) * 35 + awakeningStar * 45 + equipHp;
  const maxMp =
    35 + kaiju.stars * 5 + (level - 1) * 6 + (stage - 1) * 12 + awakeningStar * 15 + equipMp;
  const attack =
    34 + kaiju.stars * 5 + (level - 1) * 9 + (stage - 1) * 14 + awakeningStar * 18 + equipAtk;
  const defense =
    18 + kaiju.stars * 3 + (level - 1) * 4 + (stage - 1) * 8 + awakeningStar * 10 + equipDef;
  const speed =
    22 +
    (kaiju.type === 'beast' || kaiju.type === 'dragon' ? 10 : 4) +
    (level - 1) * 5 +
    awakeningStar * 8 +
    equipSpd;

  // 覚醒ランクに応じて究極奥義（スキル4）の威力を強化
  const baseSkills = getKaijuSkills(kaiju);
  const allSkills = baseSkills.map((sk) => {
    if (sk.isUltimate && awakeningStar > 0) {
      const prefix = awakeningStar === 3 ? '🌈真・' : awakeningStar === 2 ? '💎超・' : '✨黄金・';
      return {
        ...sk,
        name: `${prefix}${sk.name}`,
        power: sk.power + awakeningStar * 25,
      };
    }
    return sk;
  });
  const unlockedSkills = allSkills.filter((s) => s.unlockLevel <= level);

  return {
    level,
    exp,
    nextLevelExp,
    stage,
    awakeningStar,
    awakeningTitle,
    displayName,
    stageTitle,
    maxHp,
    maxMp,
    attack,
    defense,
    speed,
    unlockedSkills,
    allSkills,
    equippedItem,
    equippedItemLevel,
  };
}

export function findKaiju(element: ElementId, type: KaijuTypeId): KaijuData {
  return (
    KAIJU_LIST.find((k) => k.element === element && k.type === type) ||
    KAIJU_LIST[0]
  );
}

/**
 * 召喚時に同じ属性×タイプの怪獣から、未解放のものを優先して返す（すべて解放済みならランダム抽選）
 * ※ 大魔王（-dq-）はレイド対戦ボス討伐でのみ仲間になるため、タマゴ・ガチャからは完全に除外されます
 */
export function findKaijuForSummon(
  element: ElementId,
  type: KaijuTypeId,
  unlockedIds: string[],
  category: CreatureCategory = 'kaiju'
): KaijuData {
  // 大魔王（-dq-）はタマゴ・ガチャ候補から除外
  const candidates = KAIJU_LIST.filter(
    (k) =>
      (k.category ?? 'kaiju') === category &&
      !k.id.includes('-dq-') &&
      k.element === element &&
      k.type === type
  );
  if (candidates.length === 0) {
    const fallback = KAIJU_LIST.filter(
      (k) => (k.category ?? 'kaiju') === category && !k.id.includes('-dq-')
    );
    return fallback[0] ?? KAIJU_LIST[0];
  }

  const normalLocked = candidates.filter((k) => !unlockedIds.includes(k.id));
  if (normalLocked.length > 0) {
    return normalLocked[0];
  }

  const randomIndex = Math.floor(Math.random() * candidates.length);
  return candidates[randomIndex];
}

export function getElementMeta(element: ElementId): ElementOption {
  return ELEMENT_OPTIONS.find((e) => e.id === element) || ELEMENT_OPTIONS[0];
}

export function getTypeMeta(type: KaijuTypeId): KaijuTypeOption {
  const all = [...KAIJU_TYPE_OPTIONS, ...INSECT_TYPE_OPTIONS];
  return all.find((t) => t.id === type) || KAIJU_TYPE_OPTIONS[0];
}

/**
 * 属性相性判定関数
 * 相性ループ：fire（🔥ほのお）＞ nature（🌿しぜん）＞ thunder（⚡かみなり）＞ water（💧みず）＞ fire（🔥ほのお）
 */
export function getElementAdvantage(
  attackerEl: ElementId,
  defenderEl: ElementId
): { multiplier: number; label: string } {
  const winMap: Record<ElementId, ElementId> = {
    fire: 'nature',
    nature: 'thunder',
    thunder: 'water',
    water: 'fire',
  };

  if (winMap[attackerEl] === defenderEl) {
    return { multiplier: 1.3, label: '⚡ こうかは ばつぐんだ！！' };
  }
  if (winMap[defenderEl] === attackerEl) {
    return { multiplier: 0.8, label: '🛡️ いまひとつの ようだ…' };
  }
  return { multiplier: 1.0, label: '' };
}



export interface HeroRankInfo {
  title: string;
  badge: string;
  nextHint: string;
}

/**
 * 勇者称号判定ヘルパー（色違い覚醒ボーナスも加算！）
 */
export function getHeroRank(
  unlockedCount: number,
  totalLevelSum: number,
  totalAwakeningSum: number = 0,
  unlockedEquipmentCount: number = 0
): HeroRankInfo {
  const score =
    unlockedCount * 2 + totalLevelSum + totalAwakeningSum * 5 + unlockedEquipmentCount * 4;
  if (score < 10) {
    return {
      badge: '🌱',
      title: 'みならいキッズ',
      nextHint: 'クエストをクリアして なかまを ふやそう！',
    };
  }
  if (score < 25) {
    return {
      badge: '🪲',
      title: 'むしとり＆かいじゅう名人',
      nextHint: 'ずかんを もっと あつめよう！',
    };
  }
  if (score < 50) {
    return {
      badge: '⚔️',
      title: 'ベテランバトラー',
      nextHint: 'レベルをあげて キングに しんかさせよう！',
    };
  }
  if (score < 85) {
    return {
      badge: '🛡️',
      title: 'ドラクエゆうしゃ',
      nextHint: '大魔王ボスを たおそう！',
    };
  }
  return {
    badge: '👑',
    title: 'でんせつの大勇者',
    nextHint: 'すべての なかまと わざを きわめた 最強の勇者！',
  };
}

export interface RaidBossData {
  id: string;
  name: string;
  titleBadge: string;
  element: ElementId;
  type: KaijuTypeId;
  kaijuId?: string;
  level: number;
  maxHp: number;
  attack: number;
  defense: number;
  roar: string;
  specialMove: string;
  description: string;
  rewardOrbs: number;
  rewardExp: number;
  isSecretBoss?: boolean;
  isSupremeBoss?: boolean;
}

/**
 * 親子タッグで挑む「ドラクエ風・伝説の4大魔王ボス」（倒すとまれに起き上がって仲間になる！）
 */
export const RAID_BOSS_LIST: RaidBossData[] = [
  {
    id: 'boss-ryuo',
    name: 'りゅうおう',
    titleBadge: '😈 世界の半分を統べる 悪の化身',
    element: 'fire',
    type: 'dragon',
    kaijuId: 'fire-dq-ryuo',
    level: 3,
    maxHp: 650,
    attack: 48,
    defense: 22,
    roar: 'フォッフォッフォ！世界の半分を やろう！',
    specialMove: 'しゃくねつの 業火・ベギラゴン',
    description: '紫の魔道士から 巨大ドラゴンへ 変身する 伝説の大魔王！倒すと まれに 仲間になるぞ！',
    rewardOrbs: 3,
    rewardExp: 80,
  },
  {
    id: 'boss-hargon',
    name: 'ハーゴン＆シドー',
    titleBadge: '😈 邪神官が呼び出しし 破壊神シドー',
    element: 'water',
    type: 'dino',
    kaijuId: 'water-dq-hargon',
    level: 5,
    maxHp: 850,
    attack: 62,
    defense: 28,
    roar: 'グオォォォッ！すべてを 破壊する！！',
    specialMove: '絶対零度・邪神イオナズン',
    description: '大神官ハーゴンと 6本腕の破壊神シドー！倒すと まれに 起き上がって 仲間になるぞ！',
    rewardOrbs: 4,
    rewardExp: 100,
  },
  {
    id: 'boss-mildrath',
    name: 'ミルドラース',
    titleBadge: '😈 冥界の底に君臨せし 魔界の王',
    element: 'fire',
    type: 'beast',
    kaijuId: 'fire-dq-mildrath',
    level: 6,
    maxHp: 950,
    attack: 68,
    defense: 30,
    roar: 'フハハハ… 愚かな人間どもよ、魔界の炎に焼かれるがよい！',
    specialMove: '煉獄の業火・真イオナズン',
    description: '白髪の老人魔導士から 黄金の角をもつ巨獣へと変貌する大魔王！倒すと まれに 仲間になるぞ！',
    rewardOrbs: 4,
    rewardExp: 110,
  },
  {
    id: 'boss-pisaro',
    name: 'デスピサロ',
    titleBadge: '😈 進化の秘法で 覚醒せし 魔族の王',
    element: 'nature',
    type: 'beast',
    kaijuId: 'nature-dq-pisaro',
    level: 7,
    maxHp: 1100,
    attack: 76,
    defense: 35,
    roar: 'グガァァァッ！進化の秘法よ！！',
    specialMove: 'いてつく波動・暗黒マダンテ',
    description: '進化の秘法で 4本腕の 究極形態へ 変貌した 魔族の王！倒すと まれに 仲間になるぞ！',
    rewardOrbs: 5,
    rewardExp: 120,
  },
  {
    id: 'boss-zoma',
    name: '大魔王ゾーマ',
    titleBadge: '👑 凍てつく波動を放つ 漆黒の絶対大魔王',
    element: 'water',
    type: 'robot',
    kaijuId: 'water-dq-zoma',
    level: 8,
    maxHp: 1250,
    attack: 84,
    defense: 38,
    roar: '我が名はゾーマ… 全てを滅ぼす者なり！',
    specialMove: 'いてつく波動・真マヒャデドス',
    description: '漆黒のローブと青い肌をもつ 伝説の絶対大魔王！倒すと まれに 起き上がって 仲間になるぞ！',
    rewardOrbs: 5,
    rewardExp: 135,
    isSecretBoss: true,
  },
  {
    id: 'boss-dreamb',
    name: 'ダークドレアム',
    titleBadge: '👑 二刀流の魔剣をもつ 破壊と殺りくの神',
    element: 'thunder',
    type: 'robot',
    kaijuId: 'thunder-dq-dreamb',
    level: 9,
    maxHp: 1350,
    attack: 90,
    defense: 42,
    roar: 'ワタシハ 破壊ト 殺リクノ 神ナリ！！',
    specialMove: 'ギガスロー・グランドクロス',
    description: '巨大な二刀流の魔神剣で すべてを なぎ払う 裏ボス大魔王！倒すと まれに 仲間になるぞ！',
    rewardOrbs: 6,
    rewardExp: 150,
  },
  {
    id: 'boss-estark',
    name: '地獄の帝王エスターク',
    titleBadge: '👑 太古の眠りより目覚めし 地獄の帝王',
    element: 'thunder',
    type: 'dino',
    kaijuId: 'thunder-dq-estark',
    level: 10,
    maxHp: 1550,
    attack: 98,
    defense: 46,
    roar: 'グハハハッ！何者だ 我が眠りを妨げる者は！',
    specialMove: 'ジゴスパーク・しゃくねつの地獄剣',
    description: '太古の眠りより覚醒した 伝説の地獄の帝王！倒すと まれに 起き上がって 仲間になるぞ！',
    rewardOrbs: 6,
    rewardExp: 170,
    isSecretBoss: true,
  },
  {
    id: 'boss-rhapthorne',
    name: '暗黒神ラプソーン',
    titleBadge: '👑 暗黒の結界を破りし 巨神・暗黒神',
    element: 'nature',
    type: 'dragon',
    kaijuId: 'nature-dq-rhapthorne',
    level: 11,
    maxHp: 1750,
    attack: 106,
    defense: 50,
    roar: 'グオォォォン… 暗黒の世が 訪れたのだ！',
    specialMove: '暗黒彗星・神罰マダンテ',
    description: '全宇宙を闇に沈めようとする 巨神・暗黒神！倒すと まれに 起き上がって 仲間になるぞ！',
    rewardOrbs: 7,
    rewardExp: 200,
  },
  {
    id: 'boss-rayquaza',
    name: '天空神レックウドラゴ',
    titleBadge: '👑 オゾン層を統べる 伝説の天空神',
    element: 'thunder',
    type: 'dragon',
    kaijuId: 'thunder-pkmn-rayquaza',
    level: 12,
    maxHp: 1950,
    attack: 115,
    defense: 54,
    roar: 'キュロロロロッ！天をも裂く 我が雷刃をくらえ！',
    specialMove: '天変地異・ガリョウテンセイ・ドラゴニック',
    description: '宇宙と大気圏の狭間に君臨する 伝説の緑竜神！倒すと まれに 起き上がって 仲間になるぞ！',
    rewardOrbs: 8,
    rewardExp: 220,
    isSecretBoss: true,
  },
  {
    id: 'boss-omega-hercules',
    name: '黄金皇帝ヘラクレス・オメガ',
    titleBadge: '👑 全甲虫の頂点 黄金の絶対皇帝',
    element: 'nature',
    type: 'kabuto',
    kaijuId: 'nature-omega-hercules',
    level: 13,
    maxHp: 2200,
    attack: 125,
    defense: 60,
    roar: 'ガシィィィン！！我が黄金の角に 恐れおののけ！',
    specialMove: '皇帝黄金覇道・オメガギガホーン',
    description: 'まばゆい黄金の甲殻と 巨大な角をもつ 昆虫の帝王！倒すと まれに 起き上がって 仲間になるぞ！',
    rewardOrbs: 10,
    rewardExp: 250,
    isSecretBoss: true,
  },
  {
    id: 'boss-vearn',
    name: '真・大魔王バーン',
    titleBadge: '👑 全魔界の絶対神・天地魔闘の構え',
    element: 'fire',
    type: 'robot',
    kaijuId: 'fire-dq-vearn',
    level: 20,
    maxHp: 3600,
    attack: 112,
    defense: 58,
    roar: '知らなかったのか…？ 大魔王からは 逃げられない…！！',
    specialMove: '天地魔闘の構え・カイザーフェニックス',
    description: '全魔界を統べる最強の大魔王！約20ターンに及ぶ激闘！こまめに回復呪文（ホイミ）を唱えなければ絶対に勝てないぞ！倒すとまれに起き上がって仲間になる！',
    rewardOrbs: 15,
    rewardExp: 500,
    isSecretBoss: true,
    isSupremeBoss: true,
  },
];

export interface QuizQuestion {
  id: string;
  questionText: string;
  speechQuestion: string;
  correctKaiju: KaijuData;
  choices: KaijuData[];
  explanation: string;
}

/**
 * 知育3択クイズ生成関数（大魔王は除外して子供向けにわかりやすくする）
 */
export function generateQuizQuestion(excludeIds: string[] = []): QuizQuestion {
  const nonDqList = KAIJU_LIST.filter((k) => !k.id.includes('-dq-'));
  const pool = nonDqList.filter((k) => !excludeIds.includes(k.id));
  const candidatePool = pool.length >= 3 ? pool : nonDqList;

  const correctIndex = Math.floor(Math.random() * candidatePool.length);
  const correctKaiju = candidatePool[correctIndex];

  // ダミー選択肢を2体選ぶ（できるだけ同じカテゴリから選ぶ、大魔王は除外）
  const others = nonDqList.filter((k) => k.id !== correctKaiju.id);
  const sameCategoryOthers = others.filter(
    (k) => (k.category ?? 'kaiju') === (correctKaiju.category ?? 'kaiju')
  );
  const dummyPool = sameCategoryOthers.length >= 2 ? sameCategoryOthers : others;

  const shuffledDummies = [...dummyPool].sort(() => Math.random() - 0.5).slice(0, 2);
  const choices = [correctKaiju, ...shuffledDummies].sort(() => Math.random() - 0.5);

  let questionText = '';
  let speechQuestion = '';
  let explanation = '';

  if (correctKaiju.insectInfo) {
    const info = correctKaiju.insectInfo;
    const pattern = Math.floor(Math.random() * 3);
    if (pattern === 0) {
      questionText = `🎓 ヒミツクイズ！\n「${info.trivia}」\nこの こんちゅうは どれかな？`;
      speechQuestion = `デデドン！もんだい！ ${info.trivia} この こんちゅうは どれかな？`;
    } else if (pattern === 1) {
      questionText = `🎓 いきものクイズ！\nすんでいる場所は「${info.habitat}」、おおきさは「${info.realSize}」！\n『${correctKaiju.titleBadge}』とよばれる こんちゅうは どれかな？`;
      speechQuestion = `デデドン！もんだい！ すんでいるばしょは ${info.habitat}、おおきさは ${info.realSize}！ ${correctKaiju.titleBadge} とよばれる こんちゅうは どれかな？`;
    } else {
      questionText = `🎓 ひっさつわざクイズ！\n『${correctKaiju.specialMove}』をつかう、「${correctKaiju.titleBadge}」は どれかな？`;
      speechQuestion = `デデドン！もんだい！ ${correctKaiju.specialMove} をつかう、${correctKaiju.titleBadge} は どれかな？`;
    }
    explanation = `せいかいは『${correctKaiju.name}』！ ${info.trivia}`;
  } else {
    const pattern = Math.floor(Math.random() * 2);
    if (pattern === 0) {
      questionText = `🦖 かいじゅうクイズ！\n「${correctKaiju.description}」\nこの かいじゅうは どれかな？`;
      speechQuestion = `デデドン！もんだい！ ${correctKaiju.description} この かいじゅうは どれかな？`;
    } else {
      questionText = `⚡ ひっさつわざクイズ！\n『${correctKaiju.titleBadge}』とよばれ、ひっさつわざ『${correctKaiju.specialMove}』を つかうのは どれかな？`;
      speechQuestion = `デデドン！もんだい！ ${correctKaiju.titleBadge} とよばれ、ひっさつわざ ${correctKaiju.specialMove} を つかうのは どれかな？`;
    }
    explanation = `せいかいは『${correctKaiju.name}』！ ひっさつわざは ${correctKaiju.specialMove} だよ！`;
  }

  return {
    id: `${correctKaiju.id}-${Date.now()}`,
    questionText,
    speechQuestion,
    correctKaiju,
    choices,
    explanation,
  };
}
