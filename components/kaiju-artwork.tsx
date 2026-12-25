'use client';

import React from 'react';
import { ElementId, KaijuTypeId, CreatureCategory, InsectVisualStyle, getElementMeta } from '@/lib/kaiju-data';
import { renderDragonBallExtendedSvg } from './kaiju-artwork-db';
import { renderPokemon32ExtendedSvg } from './kaiju-artwork-pkmn32';
import { renderKaiju40ExtendedSvg } from './kaiju-artwork-kaiju40';
import { renderSoccer32ExtendedSvg } from './kaiju-artwork-soccer32';

interface EggProps {
  element: ElementId;
  type: KaijuTypeId;
  category?: CreatureCategory;
  isShaking?: boolean;
}

export function MonsterEggSvg({ element, type, category = 'kaiju', isShaking = false }: EggProps) {
  const elMeta = getElementMeta(element);

  // 🪲 昆虫モードのときは「🌳 甘い黄金の樹液が光るクヌギのご神木」を描画
  if (category === 'insect') {
    return (
      <div className={`relative flex items-center justify-center select-none ${isShaking ? 'animate-egg-shake' : ''}`}>
        {/* 背面の森のオーラ発光 */}
        <div
          className="absolute w-48 h-48 rounded-full opacity-75 pointer-events-none"
          style={{
            background: `radial-gradient(circle, rgba(253,224,71,0.55) 0%, ${elMeta.accentHex}55 38%, ${elMeta.primaryHex}22 62%, transparent 72%)`,
          }}
        />

        <svg
          viewBox="0 0 220 240"
          className="w-44 h-48 relative z-10"
          aria-label="クヌギのご神木"
        >
          <defs>
            <linearGradient id="treeTrunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#451a03" />
              <stop offset="50%" stopColor="#78350f" />
              <stop offset="100%" stopColor="#291102" />
            </linearGradient>
            <radialGradient id="goldenSapGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="30%" stopColor="#fef08a" />
              <stop offset="70%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </radialGradient>
            <radialGradient id="leavesGrad" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#86efac" />
              <stop offset="50%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#14532d" />
            </radialGradient>
          </defs>

          {/* 大地・コケ台座 */}
          <ellipse cx="110" cy="216" rx="72" ry="14" fill="rgba(15,23,42,0.8)" stroke="#22c55e" strokeWidth="2.5" />
          <ellipse cx="110" cy="216" rx="52" ry="8" fill="#15803d" opacity="0.6" />

          {/* クヌギの太い幹 */}
          <path
            d="M86 215 C82 170, 75 140, 68 115 C95 125, 125 125, 152 115 C145 140, 138 170, 134 215 Z"
            fill="url(#treeTrunkGrad)"
            stroke="#1c1917"
            strokeWidth="3.5"
          />
          {/* 樹皮のゴツゴツ溝模様 */}
          <path d="M96 212 Q94 165, 88 128" fill="none" stroke="#291102" strokeWidth="3" />
          <path d="M110 210 Q112 160, 108 125" fill="none" stroke="#291102" strokeWidth="2.5" />
          <path d="M124 212 Q126 168, 132 128" fill="none" stroke="#291102" strokeWidth="3" />

          {/* クヌギの豊かな緑の葉（樹冠） */}
          <g fill="url(#leavesGrad)" stroke="#052e16" strokeWidth="3.5">
            <circle cx="68" cy="88" r="38" />
            <circle cx="152" cy="88" r="38" />
            <circle cx="110" cy="58" r="46" />
            <circle cx="82" cy="52" r="34" />
            <circle cx="138" cy="52" r="34" />
          </g>

          {/* 幹からとろ〜り溢れ出る黄金の樹液（SAP DROPLET） */}
          <g>
            <circle cx="112" cy="165" r="20" fill="#fde047" opacity="0.35" />
            <path
              d="M112 140 C104 150, 98 162, 98 172 C98 184, 104 192, 112 192 C120 192, 126 184, 126 172 C126 162, 120 150, 112 140 Z"
              fill="url(#goldenSapGrad)"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            <ellipse cx="107" cy="166" rx="3.5" ry="8" transform="rotate(-15 107 166)" fill="#ffffff" opacity="0.9" />
            <circle cx="118" cy="180" r="2.5" fill="#ffffff" opacity="0.8" />
          </g>

          {/* 揺れているときの葉っぱ＆樹液しぶき飛び散りエフェクト */}
          {isShaking && (
            <g>
              <circle cx="48" cy="120" r="5" fill="#facc15" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx="172" cy="130" r="4.5" fill="#facc15" stroke="#ffffff" strokeWidth="1.5" />
              <path d="M52 65 C40 55, 35 70, 52 75 Z" fill="#4ade80" />
              <path d="M168 65 C180 55, 185 70, 168 75 Z" fill="#4ade80" />
              <polygon points="110,18 116,28 104,28" fill="#facc15" />
            </g>
          )}
        </svg>

        {/* 昆虫タイプバッジ */}
        <div className="absolute -bottom-1 right-2 z-20 w-14 h-14 rounded-2xl bg-slate-900/95 border-2 border-emerald-400 shadow-xl flex items-center justify-center text-3xl">
          {type === 'kabuto' && '🪲'}
          {type === 'kuwagata' && '✂️'}
          {type === 'hunter' && '🐝'}
          {type === 'flier' && '🦋'}
          {type !== 'kabuto' && type !== 'kuwagata' && type !== 'hunter' && type !== 'flier' && '🪲'}
        </div>
      </div>
    );
  }

  // 🦖 怪獣モードのタマゴ表示
  return (
    <div className={`relative flex items-center justify-center select-none ${isShaking ? 'animate-egg-shake' : ''}`}>
      {/* 背面の属性オーラ発光 */}
      <div
        className="absolute w-44 h-44 rounded-full opacity-75 pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${elMeta.accentHex}66 0%, ${elMeta.primaryHex}33 52%, transparent 72%)`,
        }}
      />

      <svg
        viewBox="0 0 220 240"
        className="w-44 h-48 relative z-10"
        aria-label="かいじゅうのタマゴ"
      >
        <defs>
          <radialGradient id={`eggGrad-${element}`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor={elMeta.accentHex} />
            <stop offset="45%" stopColor={elMeta.secondaryHex} />
            <stop offset="100%" stopColor={elMeta.primaryHex} />
          </radialGradient>
          <linearGradient id="eggShine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* 台座リング */}
        <ellipse cx="110" cy="215" rx="68" ry="14" fill="rgba(15,23,42,0.7)" stroke={elMeta.accentHex} strokeWidth="3" />
        <ellipse cx="110" cy="215" rx="48" ry="8" fill={elMeta.primaryHex} opacity="0.45" />

        {/* タマゴ本体 */}
        <path
          d="M110 20 C62 20, 36 96, 36 148 C36 192, 68 214, 110 214 C152 214, 184 192, 184 148 C184 96, 158 20, 110 20 Z"
          fill={`url(#eggGrad-${element})`}
          stroke="#ffffff"
          strokeWidth="5"
        />

        {/* 属性模様 */}
        {element === 'fire' && (
          <g fill={elMeta.accentHex} opacity="0.88">
            <path d="M75 165 C65 135, 85 115, 80 90 C98 112, 102 135, 92 165 Z" />
            <path d="M135 170 C125 140, 145 110, 138 82 C158 108, 160 140, 148 170 Z" />
            <circle cx="110" cy="70" r="10" />
          </g>
        )}
        {element === 'water' && (
          <g fill="none" stroke={elMeta.accentHex} strokeWidth="6" strokeLinecap="round" opacity="0.88">
            <path d="M55 120 Q82 105, 110 120 T165 120" />
            <path d="M48 155 Q80 140, 110 155 T172 155" />
            <circle cx="85" cy="75" r="8" fill={elMeta.accentHex} />
            <circle cx="135" cy="85" r="6" fill={elMeta.accentHex} />
          </g>
        )}
        {element === 'thunder' && (
          <g fill="#ffffff" opacity="0.92">
            <polygon points="115,42 82,105 112,105 92,175 145,100 114,100" />
          </g>
        )}
        {element === 'nature' && (
          <g fill={elMeta.accentHex} opacity="0.9">
            <path d="M110 55 C135 55, 145 85, 110 105 C75 85, 85 55, 110 55 Z" />
            <path d="M72 125 C95 120, 102 148, 75 162 C52 148, 55 125, 72 125 Z" />
            <path d="M148 125 C165 125, 168 148, 145 162 C118 148, 125 120, 148 125 Z" />
          </g>
        )}

        {/* 光沢ハイライト */}
        <ellipse
          cx="82"
          cy="78"
          rx="18"
          ry="34"
          transform="rotate(-22 82 78)"
          fill="url(#eggShine)"
        />

        {/* 揺れているときのヒビ割れ演出 */}
        {isShaking && (
          <path
            d="M80 95 L105 112 L94 134 L126 145 L115 170"
            fill="none"
            stroke="#ffffff"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>

      {/* 選択中のタイプアイコンバッジ */}
      <div className="absolute -bottom-1 right-2 z-20 w-14 h-14 rounded-2xl bg-slate-900/95 border-2 border-white shadow-xl flex items-center justify-center text-3xl">
        {type === 'dino' && '🦖'}
        {type === 'dragon' && '🐉'}
        {type === 'robot' && '🤖'}
        {type === 'beast' && '🦁'}
      </div>
    </div>
  );
}

export interface KaijuArtProps {
  element: ElementId;
  type: KaijuTypeId;
  kaijuId?: string;
  category?: CreatureCategory;
  insectStyle?: InsectVisualStyle;
  realColors?: { primary: string; secondary: string; accent: string };
  silhouette?: boolean;
  isAttacking?: boolean;
  isFloating?: boolean;
  evolutionStage?: 1 | 2 | 3;
  isDamaged?: boolean;
  flipHorizontal?: boolean;
  className?: string;
}

interface SvgPartProps {
  primary: string;
  secondary: string;
  accent: string;
  eyeColor: string;
  outline: string;
  silhouette: boolean;
}

/* ==========================================================================
   🦖 きょうりゅう (DINOS) - 個別SVGデザイン
   ========================================================================== */

/** No.1 マグマティラノ (火口とメラメラ炎、ティラノの巨大アゴ) */
function MagmaTyrannoSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 尻尾と炎の尾先 */}
      <path d="M75 185 Q22 175, 20 120 Q38 142, 78 152 Z" fill={primary} />
      {!silhouette && (
        <path d="M22 122 Q5 95, 25 75 Q15 105, 38 118 Z" fill="#ef4444" stroke="none" />
      )}

      {/* 背中の活火山と噴火トゲ */}
      <path d="M82 76 L48 55 L72 95 L42 98 L68 132 L44 140 L76 160 Z" fill={accent} />
      {!silhouette && (
        <g stroke="none">
          <circle cx="48" cy="52" r="7" fill="#facc15" />
          <circle cx="38" cy="40" r="5" fill="#f97316" />
          <circle cx="58" cy="38" r="4" fill="#ef4444" />
        </g>
      )}

      {/* どっしりした胴体 */}
      <ellipse cx="116" cy="162" rx="52" ry="48" fill={primary} />
      {/* お腹のマグマ亀裂 */}
      <ellipse cx="128" cy="166" rx="32" ry="34" fill={accent} stroke="none" opacity="0.9" />
      {!silhouette && (
        <path d="M115 150 L126 165 L120 178 L134 190" fill="none" stroke="#fef08a" strokeWidth="3" />
      )}

      {/* 太い脚と鋭い爪 */}
      <rect x="76" y="192" width="28" height="34" rx="10" fill={secondary} />
      <rect x="130" y="192" width="28" height="34" rx="10" fill={secondary} />
      <polygon points="72,226 82,216 88,226" fill={accent} />
      <polygon points="86,226 96,216 102,226" fill={accent} />
      <polygon points="126,226 136,216 142,226" fill={accent} />
      <polygon points="140,226 150,216 156,226" fill={accent} />

      {/* 巨大なティラノヘッドと強靭なアゴ */}
      <path
        d="M84 115 C80 58, 128 44, 180 54 C218 60, 226 90, 214 108 L158 112 L208 128 C198 150, 154 154, 114 138 Z"
        fill={secondary}
      />

      {/* ギラギラしたキバ */}
      {!silhouette && (
        <g fill="#ffffff" stroke="#0f172a" strokeWidth="2">
          <polygon points="166,109 173,122 180,109" />
          <polygon points="183,109 190,123 197,109" />
          <polygon points="199,108 205,120 211,108" />
        </g>
      )}

      {/* 頭上のマグマホーン */}
      <polygon points="120,54 96,20 142,48" fill={accent} />

      {/* 小さな前足 */}
      <path d="M140 142 L176 148 L168 164 L134 156 Z" fill={secondary} />

      {/* 鋭い目 */}
      {!silhouette && (
        <g>
          <polygon points="136,70 170,76 146,90" fill={eyeColor} stroke="#0f172a" strokeWidth="3" />
          <circle cx="154" cy="78" r="4.5" fill="#0f172a" stroke="none" />
        </g>
      )}
    </g>
  );
}

/** No.5 アクアスピノ (巨大な半円帆ヒレ、ワニのような細長い口、魚捕りキバ) */
function AquaSpinoSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 尾ビレ（パドル形状） */}
      <path d="M72 178 Q20 185, 12 140 Q32 125, 75 152 Z" fill={primary} />
      <path d="M14 138 C8 115, 30 110, 42 128 Z" fill={accent} />

      {/* スピノサウルス最大の特徴：背中の巨大な帆ヒレ (Sail) */}
      <path
        d="M55 155 C38 65, 115 32, 152 90 L140 148 Z"
        fill={accent}
      />
      {/* 帆の骨組みライン＆水しぶきグラデ */}
      {!silhouette && (
        <g stroke={secondary} strokeWidth="3" opacity="0.85">
          <line x1="68" y1="150" x2="65" y2="95" />
          <line x1="88" y1="145" x2="90" y2="58" />
          <line x1="108" y1="145" x2="114" y2="48" />
          <line x1="126" y1="145" x2="135" y2="65" />
          <circle cx="100" cy="78" r="6" fill="#ffffff" stroke="none" opacity="0.6" />
        </g>
      )}

      {/* 流線型の胴体 */}
      <ellipse cx="118" cy="164" rx="50" ry="42" fill={primary} />
      <ellipse cx="128" cy="168" rx="30" ry="28" fill={secondary} stroke="none" />

      {/* 足と水かき爪 */}
      <rect x="76" y="190" width="26" height="34" rx="8" fill={secondary} />
      <rect x="128" y="190" width="26" height="34" rx="8" fill={secondary} />
      <polygon points="70,225 82,216 88,225" fill={accent} />
      <polygon points="86,225 96,216 102,225" fill={accent} />
      <polygon points="124,225 136,216 142,225" fill={accent} />
      <polygon points="138,225 148,216 154,225" fill={accent} />

      {/* スピノ特有の細長いワニ状ヘッド */}
      <path
        d="M88 120 C85 75, 125 65, 155 70 L236 84 C244 95, 238 108, 222 110 L156 112 L215 120 C205 138, 155 142, 118 135 Z"
        fill={secondary}
      />

      {/* 多数の細い魚捕りキバ */}
      {!silhouette && (
        <g fill="#ffffff" stroke="#0f172a" strokeWidth="1.5">
          <polygon points="160,111 165,120 170,111" />
          <polygon points="174,111 179,121 184,111" />
          <polygon points="188,111 193,121 198,111" />
          <polygon points="202,110 207,120 212,110" />
          <polygon points="216,110 220,118 224,110" />
        </g>
      )}

      {/* 頭上の水流クレスト */}
      <path d="M125 66 Q145 38, 168 55 Q145 60, 138 68 Z" fill={accent} />

      {/* 鋭い目 */}
      {!silhouette && (
        <g>
          <ellipse cx="148" cy="84" rx="14" ry="10" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="152" cy="84" r="4.5" fill="#0f172a" stroke="none" />
        </g>
      )}
    </g>
  );
}

/** No.9 サンダーレックス (帯電ティラノ、頭部と背中の稲妻スパイク、雷矢印の尻尾) */
function ThunderRexSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 尻尾と先端のイナズマ矢印 */}
      <path d="M78 180 Q32 172, 35 130 Z" fill={primary} />
      {/* 尾先の雷矢印 */}
      <polygon points="36,132 12,115 28,145 8,155 42,150" fill={accent} />

      {/* 背中に並ぶギザギザの避雷スパイク */}
      <polygon points="75,68 38,55 64,88" fill={accent} />
      <polygon points="62,94 28,90 56,118" fill={accent} />
      <polygon points="56,122 22,128 54,148" fill={accent} />

      {/* 強靭な胴体 */}
      <ellipse cx="118" cy="162" rx="52" ry="46" fill={primary} />
      {/* 胸部の電撃マーク */}
      <polygon points="122,142 108,166 126,166 114,192 144,160 128,160" fill={accent} stroke="none" />

      {/* 脚と爪 */}
      <rect x="76" y="190" width="28" height="34" rx="8" fill={secondary} />
      <rect x="130" y="190" width="28" height="34" rx="8" fill={secondary} />
      <polygon points="70,225 80,214 86,225" fill={accent} />
      <polygon points="84,225 94,214 100,225" fill={accent} />
      <polygon points="125,225 135,214 141,225" fill={accent} />
      <polygon points="139,225 149,214 155,225" fill={accent} />

      {/* 鋭利なティラノヘッド */}
      <path
        d="M86 112 C82 58, 126 46, 175 54 C212 60, 224 88, 214 106 L160 110 L208 126 C196 146, 150 150, 114 136 Z"
        fill={secondary}
      />

      {/* 稲妻型の後方ホーン */}
      <polygon points="115,54 75,18 108,38 98,12 142,48" fill={accent} />

      {/* キバ */}
      {!silhouette && (
        <g fill="#ffffff" stroke="#0f172a" strokeWidth="2">
          <polygon points="166,108 174,122 181,108" />
          <polygon points="184,108 192,122 199,108" />
          <polygon points="201,107 207,118 213,107" />
        </g>
      )}

      {/* 鋭い稲妻アイ */}
      {!silhouette && (
        <g>
          <polygon points="135,70 172,74 148,88" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="152" cy="77" r="4" fill="#0f172a" stroke="none" />
        </g>
      )}
    </g>
  );
}

/** No.13 ガイアトリケラ (3本の巨大ツノ、フリル襟飾り盾、重装甲四足ボディ) */
function GaiaTriceraSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 短く頑丈な尻尾 */}
      <path d="M68 175 Q25 180, 22 152 Q44 146, 68 156 Z" fill={primary} />

      {/* 重装甲四足胴体 */}
      <ellipse cx="125" cy="166" rx="58" ry="44" fill={primary} />
      <ellipse cx="120" cy="168" rx="36" ry="26" fill={secondary} stroke="none" opacity="0.8" />

      {/* 4本のどっしりした柱脚 */}
      <rect x="58" y="184" width="24" height="38" rx="8" fill={secondary} />
      <rect x="94" y="188" width="24" height="34" rx="8" fill={secondary} />
      <rect x="142" y="188" width="24" height="34" rx="8" fill={secondary} />
      <rect x="176" y="184" width="24" height="38" rx="8" fill={secondary} />
      {/* ヒヅメ */}
      <circle cx="70" cy="222" r="7" fill={accent} />
      <circle cx="106" cy="222" r="7" fill={accent} />
      <circle cx="154" cy="222" r="7" fill={accent} />
      <circle cx="188" cy="222" r="7" fill={accent} />

      {/* トリケラトプス最大の特徴：巨大なフリル（襟飾りシールド） */}
      <path
        d="M98 140 C80 62, 192 62, 178 140 Z"
        fill={accent}
      />
      {/* フリル周囲の波状トゲ飾り＆エメラルド宝石 */}
      {!silhouette && (
        <g fill={secondary}>
          <circle cx="104" cy="98" r="6" fill="#fef08a" stroke={outline} strokeWidth="2" />
          <circle cx="122" cy="74" r="7" fill="#fef08a" stroke={outline} strokeWidth="2" />
          <circle cx="148" cy="70" r="8" fill="#fef08a" stroke={outline} strokeWidth="2" />
          <circle cx="172" cy="85" r="6" fill="#fef08a" stroke={outline} strokeWidth="2" />
        </g>
      )}

      {/* 頭部とクチバシ */}
      <path
        d="M112 118 C112 90, 160 88, 185 105 L222 134 C212 152, 178 158, 142 152 Z"
        fill={secondary}
      />
      {/* クチバシ先 */}
      <polygon points="214,130 234,142 216,146" fill={accent} />

      {/* ★ 3本の巨大なツノ (TRICERATOPS HORNS) ★ */}
      {/* 額の長大な2本角 */}
      <polygon points="145,95 168,18 156,98" fill="#ffffff" />
      <polygon points="168,102 208,24 178,108" fill="#ffffff" />
      {/* 鼻先の頑丈な角 */}
      <polygon points="204,118 238,90 216,128" fill="#ffffff" />

      {/* つぶらで力強い目 */}
      {!silhouette && (
        <g>
          <circle cx="165" cy="118" r="10" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="168" cy="118" r="4.5" fill="#0f172a" stroke="none" />
        </g>
      )}
    </g>
  );
}

/** No.20 エンシェントガイアレックス (古代鎧竜、背中の巨大水晶板、棘鉄球ハンマー尾) */
function AncientGaiaRexSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 尻尾と巨大なトゲ付き鉄球（ハンマーテイル） */}
      <path d="M72 178 Q28 180, 22 145 Z" fill={primary} />
      <circle cx="20" cy="142" r="16" fill={secondary} />
      <polygon points="20,122 25,130 15,130" fill={accent} />
      <polygon points="4,142 12,147 12,137" fill={accent} />
      <polygon points="20,162 15,154 25,154" fill={accent} />
      <polygon points="36,142 28,137 28,147" fill={accent} />

      {/* 背中に並ぶ巨大な古代クリスタルプレート */}
      <polygon points="68,90 45,45 80,72" fill={accent} />
      <polygon points="98,75 80,24 116,60" fill={accent} />
      <polygon points="128,78 120,30 148,68" fill={accent} />

      {/* 重装甲ボディ */}
      <ellipse cx="120" cy="162" rx="55" ry="46" fill={primary} />
      <rect x="74" y="188" width="28" height="36" rx="8" fill={secondary} />
      <rect x="132" y="188" width="28" height="36" rx="8" fill={secondary} />

      {/* 古代鎧竜ヘッド */}
      <path
        d="M84 115 C80 58, 128 46, 178 56 C216 62, 226 92, 214 110 L160 114 L210 130 C198 150, 154 154, 114 138 Z"
        fill={secondary}
      />
      {/* 兜のトゲ角 */}
      <polygon points="116,56 88,22 136,48" fill={accent} />
      <polygon points="168,58 198,28 184,65" fill={accent} />

      {!silhouette && (
        <g>
          <polygon points="138,74 168,78 145,92" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="154" cy="80" r="4.5" fill="#0f172a" stroke="none" />
        </g>
      )}
    </g>
  );
}

/* ==========================================================================
   🐉 ドラゴン (DRAGONS) - 個別SVGデザイン
   ========================================================================== */

/** No.2 バーニングドラゴ (巨大な炎のコウモリ翼、2本の湾曲角、炎の尾) */
function BurningDragoSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 左右の巨大な炎の翼 */}
      <path d="M96 125 L16 48 L28 112 L16 148 L56 145 L46 175 L102 155 Z" fill={secondary} />
      <path d="M164 125 L244 48 L232 112 L244 148 L204 145 L214 175 L158 155 Z" fill={secondary} />
      {/* 翼の炎膜 */}
      <path d="M88 130 L32 72 L46 135 Z" fill={accent} stroke="none" opacity="0.85" />
      <path d="M172 130 L228 72 L214 135 Z" fill={accent} stroke="none" opacity="0.85" />

      {/* 炎のスペード尾 */}
      <path d="M130 190 Q185 228, 226 192 L238 175 L214 178 Q178 202, 145 178 Z" fill={primary} />
      <polygon points="238,175 255,160 248,185" fill={accent} />

      {/* ドラゴンボディ */}
      <ellipse cx="130" cy="155" rx="44" ry="52" fill={primary} />
      <ellipse cx="130" cy="160" rx="26" ry="38" fill={accent} stroke="none" opacity="0.9" />
      {!silhouette && (
        <g stroke={primary} strokeWidth="3">
          <line x1="108" y1="142" x2="152" y2="142" />
          <line x1="106" y1="160" x2="154" y2="160" />
          <line x1="110" y1="178" x2="150" y2="178" />
        </g>
      )}

      {/* 2本の大きな曲がり角 */}
      <path d="M106 64 L68 16 L92 74 Z" fill={accent} />
      <path d="M154 64 L192 16 L168 74 Z" fill={accent} />

      {/* ドラゴンフェイス */}
      <path d="M94 82 C94 54, 166 54, 166 82 L176 108 C154 124, 106 124, 84 108 Z" fill={primary} />

      {!silhouette && (
        <g>
          <polygon points="100,82 124,90 105,98" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
          <polygon points="160,82 136,90 155,98" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
        </g>
      )}

      {/* 爪 */}
      <circle cx="96" cy="204" r="16" fill={secondary} />
      <circle cx="164" cy="204" r="16" fill={secondary} />
    </g>
  );
}

/** No.6 ポセイドンドラゴ (優雅なヒレ翼、龍の立派なヒゲ、額の真珠オーブ、水尾) */
function PoseidonDragoSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 扇状に広がる波型ヒレ翼 */}
      <path d="M96 130 C45 110, 15 50, 28 35 C52 75, 75 105, 100 148 Z" fill={accent} />
      <path d="M164 130 C215 110, 245 50, 232 35 C208 75, 185 105, 160 148 Z" fill={accent} />

      {/* クジラ/人魚のような優雅な尾ビレ */}
      <path d="M130 190 Q180 230, 218 190 Z" fill={primary} />
      <path d="M216 188 C238 170, 252 185, 238 210 C215 205, 210 198, 216 188 Z" fill={accent} />

      {/* ボディ */}
      <ellipse cx="130" cy="155" rx="44" ry="50" fill={primary} />
      <ellipse cx="130" cy="160" rx="26" ry="36" fill={secondary} stroke="none" />

      {/* 背ビレ */}
      <path d="M130 70 L130 120" stroke={accent} strokeWidth="6" />

      {/* ドラゴンヘッド */}
      <path d="M96 82 C96 52, 164 52, 164 82 L172 108 C152 122, 108 122, 88 108 Z" fill={primary} />

      {/* 額の真珠オーブ */}
      {!silhouette && (
        <circle cx="130" cy="62" r="8" fill="#ffffff" stroke={accent} strokeWidth="3" />
      )}

      {/* 左右に優雅に波打つ龍のヒゲ */}
      <path d="M96 102 Q55 95, 32 120" fill="none" stroke={accent} strokeWidth="5" strokeLinecap="round" />
      <path d="M164 102 Q205 95, 228 120" fill="none" stroke={accent} strokeWidth="5" strokeLinecap="round" />

      {!silhouette && (
        <g>
          <polygon points="102,82 124,90 106,98" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
          <polygon points="158,82 136,90 154,98" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
        </g>
      )}

      <circle cx="96" cy="204" r="16" fill={secondary} />
      <circle cx="164" cy="204" r="16" fill={secondary} />
    </g>
  );
}

/** No.10 イナズマドラゴ (超音速ワイバーン、ギザギザ稲妻翼、V字避雷アンテナ) */
function InazumaDragoSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 鋭利なジグザグ稲妻ウイング */}
      <polygon points="95,130 10,65 42,98 18,138 58,138 34,175 102,152" fill={accent} />
      <polygon points="165,130 250,65 218,98 242,138 202,138 226,175 158,152" fill={accent} />

      {/* 尾と2股の稲妻フォーク */}
      <path d="M130 190 Q180 225, 220 185 Z" fill={primary} />
      <polygon points="218,184 250,172 235,188 252,204 224,196" fill={accent} />

      <ellipse cx="130" cy="155" rx="42" ry="50" fill={primary} />
      <polygon points="120,135 130,165 140,135 130,185" fill={accent} stroke="none" />

      {/* V字型避雷針アンテナ角 */}
      <polygon points="112,65 72,12 100,58" fill={accent} />
      <polygon points="148,65 188,12 160,58" fill={accent} />

      {/* シャープなクチバシ顔 */}
      <path d="M96 82 C96 56, 164 56, 164 82 L178 106 L130 125 L82 106 Z" fill={primary} />

      {!silhouette && (
        <g>
          <polygon points="102,80 126,88 106,96" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
          <polygon points="158,80 134,88 154,96" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
        </g>
      )}

      <circle cx="96" cy="204" r="16" fill={secondary} />
      <circle cx="164" cy="204" r="16" fill={secondary} />
    </g>
  );
}

/** No.14 エメラルドドラゴ (木の葉の聖竜翼、枝分かれ鹿角、花の尾) */
function EmeraldDragoSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 重なり合う木の葉型の翼 (Leaf Wings) */}
      <g fill={accent}>
        <path d="M98 128 C55 105, 20 48, 45 32 C75 62, 85 98, 102 142 Z" />
        <path d="M85 142 C45 130, 22 85, 38 78 C65 98, 75 125, 90 152 Z" />
        <path d="M162 128 C205 105, 240 48, 215 32 C185 62, 175 98, 158 142 Z" />
        <path d="M175 142 C215 130, 238 85, 222 78 C195 98, 185 125, 170 152 Z" />
      </g>

      {/* 尻尾と若葉のファン */}
      <path d="M130 190 Q180 225, 215 188 Z" fill={primary} />
      <path d="M214 186 C238 165, 248 185, 235 208 Z" fill={accent} />

      <ellipse cx="130" cy="155" rx="44" ry="50" fill={primary} />
      <ellipse cx="130" cy="160" rx="26" ry="36" fill={secondary} stroke="none" />

      {/* 大鹿・神木のような枝分かれ角 (Antlers) */}
      <path d="M108 65 L78 22 L92 38 L72 12 L102 52 Z" fill={accent} />
      <path d="M152 65 L182 22 L168 38 L188 12 L158 52 Z" fill={accent} />

      <path d="M96 82 C96 54, 164 54, 164 82 L174 108 C152 122, 108 122, 86 108 Z" fill={primary} />

      {!silhouette && (
        <g>
          <circle cx="130" cy="98" r="5" fill="#fef08a" stroke={outline} strokeWidth="1.5" />
          <polygon points="102,82 124,90 106,98" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
          <polygon points="158,82 136,90 154,98" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
        </g>
      )}

      <circle cx="96" cy="204" r="16" fill={secondary} />
      <circle cx="164" cy="204" r="16" fill={secondary} />
    </g>
  );
}

/** No.17 メテオレックスドラゴ (宇宙隕石コア、星雲ネビュラ翼、彗星尾) */
function MeteorRexDragoSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 星雲の翼 */}
      <path d="M96 125 L10 40 L28 112 L12 148 L56 145 L42 178 L102 155 Z" fill={secondary} />
      <path d="M164 125 L250 40 L232 112 L248 148 L204 145 L218 178 L158 155 Z" fill={secondary} />
      {!silhouette && (
        <g fill="#fef08a" stroke="none">
          <circle cx="48" cy="85" r="4" />
          <circle cx="68" cy="115" r="3" />
          <circle cx="212" cy="85" r="4" />
          <circle cx="192" cy="115" r="3" />
        </g>
      )}

      {/* 彗星の尾 */}
      <path d="M130 190 Q190 230, 230 185 Z" fill={primary} />
      <polygon points="228,182 258,165 242,198" fill={accent} />

      <ellipse cx="130" cy="155" rx="46" ry="52" fill={primary} />
      {/* 隕石クレーターコア */}
      <circle cx="130" cy="156" r="18" fill="#facc15" stroke={outline} strokeWidth="3" />
      <circle cx="130" cy="156" r="10" fill="#ef4444" stroke="none" />

      {/* 暗黒物質クリスタル角 */}
      <polygon points="106,64 62,8 96,70" fill={accent} />
      <polygon points="154,64 198,8 164,70" fill={accent} />

      <path d="M92 82 C92 50, 168 50, 168 82 L178 108 C154 124, 106 124, 82 108 Z" fill={primary} />

      {!silhouette && (
        <g>
          <polygon points="98,82 124,90 104,98" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
          <polygon points="162,82 136,90 156,98" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
        </g>
      )}

      <circle cx="96" cy="204" r="16" fill={secondary} />
      <circle cx="164" cy="204" r="16" fill={secondary} />
    </g>
  );
}

/* ==========================================================================
   🤖 ロボット (ROBOTS) - 個別SVGデザイン
   ========================================================================== */

/** No.3 ブレイズカイザー (両肩の煙突マフラー火炎放射、胸の回転タービン、ロケットパンチ) */
function BlazeKaiserSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 背面ウイング */}
      <polygon points="85,105 20,62 36,135 85,145" fill={secondary} />
      <polygon points="175,105 240,62 224,135 175,145" fill={secondary} />

      {/* 両肩の煙突マフラー (Exhaust Smokestacks) */}
      <rect x="34" y="60" width="16" height="38" rx="4" fill={secondary} />
      <rect x="210" y="60" width="16" height="38" rx="4" fill={secondary} />
      {/* マフラーから吹き出す炎 */}
      {!silhouette && (
        <g fill="#ef4444" stroke="none">
          <polygon points="42,60 34,35 44,48 50,28 54,60" fill="#facc15" />
          <polygon points="218,60 210,35 220,48 226,28 230,60" fill="#facc15" />
        </g>
      )}

      {/* 両肩ブロック */}
      <rect x="42" y="90" width="42" height="42" rx="6" fill={primary} />
      <rect x="176" y="90" width="42" height="42" rx="6" fill={primary} />

      {/* 脚 */}
      <rect x="82" y="176" width="34" height="50" rx="6" fill={secondary} />
      <rect x="144" y="176" width="34" height="50" rx="6" fill={secondary} />
      <polygon points="74,226 122,226 114,208 82,208" fill={primary} />
      <polygon points="138,226 186,226 178,208 146,208" fill={primary} />

      {/* 胴体装甲 */}
      <polygon points="72,92 188,92 172,182 88,182" fill={primary} />

      {/* 胸の回転ファイヤータービン */}
      <circle cx="130" cy="136" r="24" fill={secondary} stroke={outline} strokeWidth="3" />
      <circle cx="130" cy="136" r="14" fill={accent} stroke="none" />
      {!silhouette && (
        <path d="M130 124 L134 136 L146 136 L136 142 L140 152 L130 144 L120 152 L124 142 L114 136 L126 136 Z" fill="#ffffff" stroke="none" />
      )}

      {/* ロボットヘッド＆炎クラウン */}
      <rect x="92" y="44" width="76" height="50" rx="10" fill={secondary} />
      <polygon points="130,48 80,14 100,52" fill={accent} />
      <polygon points="130,48 180,14 160,52" fill={accent} />
      <polygon points="130,22 120,48 140,48" fill={accent} />

      {/* バイザーアイ */}
      {!silhouette && (
        <polygon points="100,64 130,74 160,64 154,82 130,86 106,82" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
      )}

      {/* ロケットパンチ拳 */}
      <rect x="24" y="136" width="38" height="38" rx="10" fill={accent} />
      <rect x="198" y="136" width="38" height="38" rx="10" fill={accent} />
    </g>
  );
}

/** No.7 ハイドロメカオー (潜水ドームバイザー、両肩のツインウォーターバズーカ、潜水スクリュー) */
function HydroMechaOhSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 背面の潜水推進スクリュー */}
      <circle cx="48" cy="115" r="20" fill={secondary} />
      <circle cx="212" cy="115" r="20" fill={secondary} />
      {!silhouette && (
        <g stroke={accent} strokeWidth="4">
          <line x1="48" y1="98" x2="48" y2="132" />
          <line x1="32" y1="115" x2="64" y2="115" />
          <line x1="212" y1="98" x2="212" y2="132" />
          <line x1="196" y1="115" x2="228" y2="115" />
        </g>
      )}

      {/* ★ 両肩の巨大ツイン・ウォーターバズーカ砲 ★ */}
      <rect x="20" y="75" width="46" height="26" rx="6" fill={accent} />
      <circle cx="18" cy="88" r="10" fill={secondary} stroke={outline} strokeWidth="3" />
      <rect x="194" y="75" width="46" height="26" rx="6" fill={accent} />
      <circle cx="242" cy="88" r="10" fill={secondary} stroke={outline} strokeWidth="3" />

      {/* 脚部 */}
      <rect x="82" y="176" width="34" height="50" rx="6" fill={secondary} />
      <rect x="144" y="176" width="34" height="50" rx="6" fill={secondary} />
      <polygon points="74,226 122,226 114,208 82,208" fill={primary} />
      <polygon points="138,226 186,226 178,208 146,208" fill={primary} />

      {/* 潜水艦ハル胴体 */}
      <polygon points="72,92 188,92 172,182 88,182" fill={primary} />
      <circle cx="130" cy="140" r="18" fill={secondary} stroke={outline} strokeWidth="3" />
      <circle cx="130" cy="140" r="10" fill="#38bdf8" stroke="none" />

      {/* ★ 潜水服風の丸型ドームヘッド ★ */}
      <circle cx="130" cy="68" r="32" fill={secondary} />
      {/* 発光潜水グラスバイザー */}
      {!silhouette && (
        <g>
          <ellipse cx="130" cy="70" rx="22" ry="16" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
          <ellipse cx="124" cy="66" rx="8" ry="4" fill="#ffffff" opacity="0.75" />
        </g>
      )}

      <rect x="24" y="136" width="38" height="38" rx="10" fill={secondary} />
      <rect x="198" y="136" width="38" height="38" rx="10" fill={secondary} />
    </g>
  );
}

/** No.11 ボルトタイタン (両肩のテスラコイルタワー、高圧ボルトメーター胸、避雷針アンテナ) */
function BoltTitanSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* ★ 両肩のテスラコイルタワー (Tesla Coils) ★ */}
      <g fill={secondary}>
        <rect x="32" y="55" width="26" height="42" rx="4" />
        <ellipse cx="45" cy="54" rx="18" ry="6" fill={accent} />
        <ellipse cx="45" cy="68" rx="16" ry="5" fill={accent} />
        <circle cx="45" cy="40" r="10" fill="#ffffff" stroke={outline} strokeWidth="3" />

        <rect x="202" y="55" width="26" height="42" rx="4" />
        <ellipse cx="215" cy="54" rx="18" ry="6" fill={accent} />
        <ellipse cx="215" cy="68" rx="16" ry="5" fill={accent} />
        <circle cx="215" cy="40" r="10" fill="#ffffff" stroke={outline} strokeWidth="3" />
      </g>

      {/* 脚 */}
      <rect x="82" y="176" width="34" height="50" rx="6" fill={secondary} />
      <rect x="144" y="176" width="34" height="50" rx="6" fill={secondary} />
      <polygon points="74,226 122,226 114,208 82,208" fill={primary} />
      <polygon points="138,226 186,226 178,208 146,208" fill={primary} />

      {/* 胴体装甲 */}
      <polygon points="72,92 188,92 172,182 88,182" fill={primary} />

      {/* 胸の高電圧ボルトメーター */}
      <rect x="100" y="120" width="60" height="34" rx="6" fill="#0f172a" stroke={outline} strokeWidth="3" />
      {!silhouette && (
        <polygon points="128,126 118,138 132,138 124,150 142,135 130,135" fill="#facc15" stroke="none" />
      )}

      {/* ヘッド＆避雷針クラウン */}
      <rect x="94" y="44" width="72" height="50" rx="10" fill={secondary} />
      <polygon points="130,12 122,46 138,46" fill={accent} />

      {!silhouette && (
        <polygon points="102,64 130,72 158,64 152,80 130,84 108,80" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
      )}

      <rect x="24" y="136" width="38" height="38" rx="10" fill={accent} />
      <rect x="198" y="136" width="38" height="38" rx="10" fill={accent} />
    </g>
  );
}

/** No.15 フォレストガーディアン (右腕が超巨大スパイラルドリル！古代遺跡ゴーレム装甲) */
function ForestGuardianSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 脚部 */}
      <rect x="80" y="176" width="36" height="50" rx="6" fill={secondary} />
      <rect x="144" y="176" width="36" height="50" rx="6" fill={secondary} />
      <polygon points="72,226 122,226 114,208 80,208" fill={primary} />
      <polygon points="138,226 188,226 180,208 146,208" fill={primary} />

      {/* 古代石造りボディ */}
      <polygon points="70,92 190,92 174,182 86,182" fill={primary} />
      {/* ツタ模様 */}
      {!silhouette && (
        <path d="M95 105 Q120 120, 105 145 Q125 160, 115 178" fill="none" stroke="#22c55e" strokeWidth="4" />
      )}

      {/* 左腕：岩石パンチ */}
      <rect x="198" y="125" width="42" height="48" rx="8" fill={secondary} />

      {/* ★ 右腕：超巨大スパイラルドリル (GIANT SPIRAL DRILL) ★ */}
      <g>
        {/* ドリル基部マウント */}
        <circle cx="58" cy="148" r="24" fill={secondary} />
        {/* 円錐ドリル本体 */}
        <polygon points="58,124 58,172 -12,148" fill={accent} />
        {/* ドリルの回転スクリュー溝 */}
        {!silhouette && (
          <g stroke="#ffffff" strokeWidth="3" opacity="0.9">
            <line x1="42" y1="130" x2="30" y2="166" />
            <line x1="24" y1="136" x2="12" y2="160" />
            <line x1="6" y1="142" x2="0" y2="154" />
          </g>
        )}
      </g>

      {/* 古代ゴーレムヘッド＆単眼ルーン */}
      <rect x="94" y="44" width="72" height="50" rx="8" fill={secondary} />
      <rect x="106" y="38" width="48" height="10" rx="4" fill={accent} />
      {/* 額のゴーレムアイ（単眼） */}
      {!silhouette && (
        <g>
          <circle cx="130" cy="70" r="14" fill="#0f172a" stroke={outline} strokeWidth="2.5" />
          <circle cx="130" cy="70" r="8" fill={eyeColor} stroke="none" />
        </g>
      )}
    </g>
  );
}

/** No.18 アビスポセイドンロボ (右腕に黄金の三叉槍トライデント、深海戦艦装甲) */
function AbyssPoseidonRoboSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      <rect x="82" y="176" width="34" height="50" rx="6" fill={secondary} />
      <rect x="144" y="176" width="34" height="50" rx="6" fill={secondary} />
      <polygon points="74,226 122,226 114,208 82,208" fill={primary} />
      <polygon points="138,226 186,226 178,208 146,208" fill={primary} />

      <polygon points="72,92 188,92 172,182 88,182" fill={primary} />

      {/* ★ 右腕の三叉槍 (GOLDEN TRIDENT) ★ */}
      <g>
        <line x1="42" y1="210" x2="42" y2="40" stroke="#facc15" strokeWidth="6" />
        {/* 三叉の穂先 */}
        <polygon points="42,20 34,45 50,45" fill="#facc15" />
        <polygon points="22,35 16,55 30,52" fill="#facc15" />
        <polygon points="62,35 68,55 54,52" fill="#facc15" />
        <line x1="20" y1="52" x2="64" y2="52" stroke="#facc15" strokeWidth="5" />
      </g>

      <rect x="94" y="44" width="72" height="50" rx="10" fill={secondary} />
      <polygon points="130,22 118,46 142,46" fill={accent} />

      {!silhouette && (
        <polygon points="102,66 130,76 158,66 150,82 130,86 110,82" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
      )}

      <rect x="198" y="136" width="38" height="38" rx="10" fill={accent} />
    </g>
  );
}

/* ==========================================================================
   🦁 ビースト (BEASTS) - 個別SVGデザイン
   ========================================================================== */

/** No.4 フレイムレオ (太陽のように燃え盛る巨大なたてがみ、百獣の王ライオン) */
function FlameLeoSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* ★ 燃え盛る巨大なたてがみ (Blazing Lion Mane) ★ */}
      <polygon
        points="130,14 152,38 188,24 182,58 220,66 195,96 226,128 190,142 192,176 156,172 130,195 104,172 68,176 70,142 34,128 65,96 40,66 78,58 72,24 108,38"
        fill={accent}
      />

      {/* 強靭な胴体 */}
      <ellipse cx="130" cy="168" rx="56" ry="46" fill={primary} />
      <polygon points="96,140 130,185 164,140 144,132 130,152 116,132" fill={secondary} />

      {/* ライオンの顔 */}
      <circle cx="130" cy="98" r="46" fill={secondary} />
      {/* 丸い耳 */}
      <circle cx="88" cy="62" r="14" fill={primary} />
      <circle cx="172" cy="62" r="14" fill={primary} />

      {/* 額の王冠マーク */}
      <polygon points="115,60 130,42 145,60 130,74" fill={accent} />

      {!silhouette && (
        <g>
          <polygon points="98,84 124,94 102,104" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
          <polygon points="162,84 136,94 158,104" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
          <polygon points="120,104 140,104 130,116" fill="#0f172a" stroke="none" />
          <polygon points="106,118 114,138 122,118" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <polygon points="138,118 146,138 154,118" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
        </g>
      )}

      {/* 巨大な前足 */}
      <circle cx="72" cy="196" r="24" fill={secondary} />
      <circle cx="188" cy="196" r="24" fill={secondary} />
      <polygon points="54,210 62,230 70,212" fill={accent} />
      <polygon points="68,212 76,232 84,212" fill={accent} />
      <polygon points="176,212 184,232 192,212" fill={accent} />
      <polygon points="190,212 198,230 206,210" fill={accent} />
    </g>
  );
}

/** No.8 スプラッシュウルフ (ピンと尖った三角耳、シャープなマズル、氷柱の首輪、三日月尾) */
function SplashWolfSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* ★ 大きくふさふさの三日月オオカミ尾 (Bushy Wolf Tail) ★ */}
      <path
        d="M75 185 C22 215, 6 142, 42 105 C32 138, 58 172, 85 178 Z"
        fill={accent}
      />

      {/* スラリとしたオオカミの胴体 */}
      <ellipse cx="130" cy="168" rx="52" ry="44" fill={primary} />
      <path d="M100 135 L130 180 L160 135 Z" fill={secondary} />

      {/* 首周りの氷柱襟巻き (Icicle Ruff Collar) */}
      <polygon points="80,125 55,145 92,142 80,165 110,152 130,175 150,152 180,165 168,142 205,145 180,125" fill={accent} />

      {/* ★ ピンと尖った三角オオカミ耳 (WOLF EARS) ★ */}
      <polygon points="88,64 56,16 108,48" fill={primary} />
      <polygon points="72,50 64,28 92,44" fill={accent} stroke="none" />
      <polygon points="172,64 204,16 152,48" fill={primary} />
      <polygon points="188,50 196,28 168,44" fill={accent} stroke="none" />

      {/* オオカミヘッド＆細長いマズル */}
      <circle cx="130" cy="94" r="42" fill={secondary} />
      {/* 尖った鼻先マズル */}
      <polygon points="112,100 148,100 130,132" fill={primary} />
      <circle cx="130" cy="128" r="5" fill="#0f172a" stroke="none" />

      {!silhouette && (
        <g>
          {/* シャープなオオカミアイ */}
          <polygon points="98,82 124,90 104,98" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
          <polygon points="162,82 136,90 156,98" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
        </g>
      )}

      {/* 前足 */}
      <rect x="74" y="184" width="26" height="38" rx="8" fill={secondary} />
      <rect x="160" y="184" width="26" height="38" rx="8" fill={secondary} />
      <polygon points="70,222 78,212 84,222" fill={accent} />
      <polygon points="84,222 92,212 98,222" fill={accent} />
      <polygon points="156,222 164,212 170,222" fill={accent} />
      <polygon points="170,222 178,212 184,222" fill={accent} />
    </g>
  );
}

/** No.12 ライジンタイガー (黒と黄色のトラ縞模様、2本の長いサーベルキバ、丸耳) */
function RaijinTigerSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      <path d="M78 180 Q30 190, 22 145 Q42 140, 72 160 Z" fill={primary} />
      <ellipse cx="130" cy="168" rx="55" ry="45" fill={primary} />

      {/* ★ 体の黒いトラ縞模様 (TIGER STRIPES) ★ */}
      {!silhouette && (
        <g fill="#0f172a" stroke="none">
          <polygon points="82,148 105,152 86,160" />
          <polygon points="85,168 108,170 90,178" />
          <polygon points="178,148 155,152 174,160" />
          <polygon points="175,168 152,170 170,178" />
        </g>
      )}

      {/* トラヘッド */}
      <circle cx="130" cy="95" r="46" fill={primary} />
      {/* トラの丸耳 */}
      <circle cx="84" cy="58" r="16" fill={secondary} />
      <circle cx="84" cy="58" r="8" fill="#0f172a" stroke="none" />
      <circle cx="176" cy="58" r="16" fill={secondary} />
      <circle cx="176" cy="58" r="8" fill="#0f172a" stroke="none" />

      {/* 額のトラ柄王マーク */}
      {!silhouette && (
        <g stroke="#0f172a" strokeWidth="3" fill="none">
          <line x1="116" y1="58" x2="144" y2="58" />
          <line x1="120" y1="68" x2="140" y2="68" />
          <line x1="130" y1="52" x2="130" y2="76" />
        </g>
      )}

      {/* 頬のヒゲ袋と鼻 */}
      <ellipse cx="118" cy="110" rx="14" ry="10" fill={secondary} />
      <ellipse cx="142" cy="110" rx="14" ry="10" fill={secondary} />
      <polygon points="122,102 138,102 130,112" fill="#0f172a" stroke="none" />

      {/* ★ 2本の長大なサーベルキバ (SABER FANGS) ★ */}
      <polygon points="106,112 114,146 122,112" fill="#ffffff" />
      <polygon points="138,112 146,146 154,112" fill="#ffffff" />

      {!silhouette && (
        <g>
          <polygon points="96,82 122,92 100,102" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
          <polygon points="164,82 138,92 160,102" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
        </g>
      )}

      {/* 前足 */}
      <circle cx="72" cy="196" r="24" fill={secondary} />
      <circle cx="188" cy="196" r="24" fill={secondary} />
      <polygon points="54,210 62,230 70,212" fill={accent} />
      <polygon points="68,212 76,232 84,212" fill={accent} />
      <polygon points="176,212 184,232 192,212" fill={accent} />
      <polygon points="190,212 198,230 206,210" fill={accent} />
    </g>
  );
}

/** No.16 ジャングルコング (圧倒的な肩幅・胸を叩くドラミング剛腕ポーズ、ゴリラ王) */
function JungleKongSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* どっしりしたゴリラの下半身 */}
      <ellipse cx="130" cy="180" rx="58" ry="40" fill={secondary} />
      <rect x="76" y="196" width="30" height="28" rx="8" fill={primary} />
      <rect x="154" y="196" width="30" height="28" rx="8" fill={primary} />

      {/* ★ 巨大な胸筋と肩 (Chest for Drumming) ★ */}
      <ellipse cx="130" cy="148" rx="66" ry="46" fill={primary} />
      {/* 盛り上がった大胸筋 */}
      <ellipse cx="110" cy="142" rx="20" ry="24" fill={secondary} />
      <ellipse cx="150" cy="142" rx="20" ry="24" fill={secondary} />

      {/* ★ ドラミングポーズの両剛腕＆巨大な拳 (DRUMMING ARMS) ★ */}
      {/* 左腕（画面向かって右） */}
      <path d="M190 120 C215 130, 218 165, 185 165 L175 150 Z" fill={primary} />
      <circle cx="172" cy="148" r="18" fill={secondary} />
      {/* 右腕（画面向かって左） */}
      <path d="M70 120 C45 130, 42 165, 75 165 L85 150 Z" fill={primary} />
      <circle cx="88" cy="148" r="18" fill={secondary} />

      {/* リストバンド */}
      <rect x="68" y="142" width="12" height="18" rx="4" fill={accent} />
      <rect x="180" y="142" width="12" height="18" rx="4" fill={accent} />

      {/* ★ ゴリラヘッド（盛り上がった頭頂骨トサカ） ★ */}
      {/* 頭頂部の盛り上がり */}
      <path d="M102 70 C102 38, 158 38, 158 70 Z" fill={primary} />
      {/* ゴリラフェイス */}
      <rect x="96" y="62" width="68" height="52" rx="14" fill={secondary} />
      {/* 広い鼻先口元 */}
      <ellipse cx="130" cy="98" rx="26" ry="15" fill={primary} />
      <circle cx="124" cy="95" r="3.5" fill="#0f172a" stroke="none" />
      <circle cx="136" cy="95" r="3.5" fill="#0f172a" stroke="none" />

      {!silhouette && (
        <g>
          {/* 太い眉骨と目 */}
          <rect x="104" y="68" width="52" height="8" rx="3" fill="#0f172a" stroke="none" />
          <circle cx="116" cy="80" r="5" fill={eyeColor} stroke="#0f172a" strokeWidth="2" />
          <circle cx="144" cy="80" r="5" fill={eyeColor} stroke="#0f172a" strokeWidth="2" />
        </g>
      )}
    </g>
  );
}

/** No.19 ゴッドサンダーフェンリル (背中に浮かぶ雷神光背リング、3本の神聖雷尾) */
function GodThunderFenrirSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* ★ 神聖な雷神光背リング (Raijin Thunder Halo) ★ */}
      <circle cx="130" cy="120" r="82" fill="none" stroke={accent} strokeWidth="5" strokeDasharray="18 12" />
      {!silhouette && (
        <g fill="#fef08a" stroke={outline} strokeWidth="2">
          <circle cx="130" cy="38" r="9" />
          <circle cx="208" cy="85" r="9" />
          <circle cx="208" cy="165" r="9" />
          <circle cx="52" cy="85" r="9" />
          <circle cx="52" cy="165" r="9" />
        </g>
      )}

      {/* 3本の神聖な雷光尾 */}
      <path d="M75 180 C20 195, 10 135, 45 105 Z" fill={accent} />
      <path d="M70 190 C30 225, 20 170, 48 145 Z" fill={secondary} />
      <path d="M80 195 C45 240, 35 195, 60 170 Z" fill={accent} />

      <ellipse cx="130" cy="168" rx="54" ry="44" fill={primary} />

      {/* 神狼ヘッド */}
      <polygon points="90,64 58,14 110,46" fill={primary} />
      <polygon points="170,64 202,14 150,46" fill={primary} />
      <circle cx="130" cy="94" r="42" fill={secondary} />
      <polygon points="112,100 148,100 130,132" fill={primary} />

      {/* 額の第三の目 */}
      {!silhouette && (
        <polygon points="130,58 136,68 130,78 124,68" fill="#fef08a" stroke={outline} strokeWidth="1.5" />
      )}

      {!silhouette && (
        <g>
          <polygon points="98,82 124,90 104,98" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
          <polygon points="162,82 136,90 156,98" fill={eyeColor} stroke="#0f172a" strokeWidth="2.5" />
        </g>
      )}

      <rect x="74" y="184" width="26" height="38" rx="8" fill={secondary} />
      <rect x="160" y="184" width="26" height="38" rx="8" fill={secondary} />
    </g>
  );
}

/* ==========================================================================
   💥 鳥山明風コラボ怪獣 (TORIYAMA-STYLE MONSTERS)
   ========================================================================== */

/** No.21 スーパーティラノ (超サイヤ人風の逆立つ金髪炎ヘア、気功波ポーズ、武道着の青帯) */
function SuperTyrannoSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 尻尾 */}
      <path d="M75 185 Q22 175, 20 120 Q38 142, 78 152 Z" fill={primary} />
      {/* 尾先の金髪トゲ */}
      <polygon points="20,122 5,105 24,95 18,75 38,115" fill="#facc15" />

      {/* 強靭な二足ティラノ胴体 */}
      <ellipse cx="116" cy="162" rx="52" ry="46" fill={primary} />
      <ellipse cx="126" cy="164" rx="30" ry="32" fill={secondary} stroke="none" />

      {/* ★ 武道着の青い帯 (MARTIAL ARTS OBI SASH) ★ */}
      {!silhouette && (
        <g>
          <rect x="74" y="160" width="84" height="12" rx="4" fill="#1d4ed8" stroke={outline} strokeWidth="2.5" />
          <path d="M78 166 Q65 185, 60 210 L70 212 Q75 190, 84 172 Z" fill="#1d4ed8" stroke={outline} strokeWidth="2" />
          <path d="M84 168 Q75 192, 74 218 L82 220 Q84 195, 90 172 Z" fill="#2563eb" stroke={outline} strokeWidth="2" />
        </g>
      )}

      {/* 足と青いリストバンド風アンクル */}
      <rect x="76" y="192" width="28" height="34" rx="8" fill={secondary} />
      <rect x="130" y="192" width="28" height="34" rx="8" fill={secondary} />
      {!silhouette && (
        <g fill="#1d4ed8" stroke="none">
          <rect x="76" y="192" width="28" height="8" rx="2" />
          <rect x="130" y="192" width="28" height="8" rx="2" />
        </g>
      )}
      <polygon points="72,226 82,216 88,226" fill={accent} />
      <polygon points="86,226 96,216 102,226" fill={accent} />
      <polygon points="126,226 136,216 142,226" fill={accent} />
      <polygon points="140,226 150,216 156,226" fill={accent} />

      {/* ★ 超サイヤ人風の黄金に逆立つ大迫力ヘア (SUPER SAIYAN SPIKY HAIR) ★ */}
      <polygon
        points="95,70 65,25 90,40 75,5 112,30 115,-5 138,25 152,0 160,32 188,10 178,45 208,35 185,68"
        fill="#facc15"
      />
      {!silhouette && (
        <polygon
          points="102,65 82,30 98,42 88,18 116,35 120,8 136,30 148,12 152,36 172,22 165,48 185,42 172,66"
          fill="#fef08a"
          stroke="none"
        />
      )}

      {/* ティラノヘッド */}
      <path
        d="M86 115 C82 65, 126 50, 175 58 C212 65, 222 92, 212 110 L160 114 L205 130 C194 148, 150 152, 114 138 Z"
        fill={primary}
      />

      {/* 鋭いキバ */}
      {!silhouette && (
        <g fill="#ffffff" stroke="#0f172a" strokeWidth="2">
          <polygon points="166,110 173,122 180,110" />
          <polygon points="183,110 190,123 197,110" />
          <polygon points="199,109 205,121 211,109" />
        </g>
      )}

      {/* ★ ドラゴンボール風の鋭い目元 (DBZ EYE) ★ */}
      {!silhouette && (
        <g>
          {/* 太い眉ライン */}
          <polygon points="132,66 172,74 165,80 134,74" fill="#0f172a" stroke="none" />
          {/* 目と瞳 */}
          <polygon points="138,75 166,80 145,92" fill="#22d3ee" stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="154" cy="82" r="3.5" fill="#0f172a" stroke="none" />
        </g>
      )}

      {/* ★ かめはめ波ポーズの両手 ＆ 輝く気功波エネルギー弾 ★ */}
      <path d="M125 140 L160 142 L168 158 L130 155 Z" fill={secondary} />
      {!silhouette && (
        <g>
          <circle cx="182" cy="148" r="22" fill="#38bdf8" opacity="0.45" stroke="none" />
          <circle cx="182" cy="148" r="15" fill="#06b6d4" stroke="#ffffff" strokeWidth="3" />
          <circle cx="182" cy="148" r="8" fill="#ffffff" stroke="none" />
          <polygon points="182,120 186,130 178,130" fill="#fef08a" stroke="none" />
          <polygon points="182,176 186,166 178,166" fill="#fef08a" stroke="none" />
          <polygon points="208,148 198,152 198,144" fill="#fef08a" stroke="none" />
        </g>
      )}
    </g>
  );
}

/** No.22 カプセルポッポ (Dr.スランプ アラレちゃん風の天使の羽つきキャップ、丸型レトロメカ、んちゃ砲) */
function CapsulePoppoSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 背面のゼンマイネジまたは排気管 */}
      <rect x="52" y="130" width="16" height="24" rx="4" fill={secondary} />
      <circle cx="44" cy="142" r="10" fill={accent} stroke={outline} strokeWidth="3" />

      {/* 丸っこい足＆赤いスニーカー風シューズ */}
      <rect x="85" y="188" width="28" height="26" rx="8" fill={secondary} />
      <rect x="145" y="188" width="28" height="26" rx="8" fill={secondary} />
      <ellipse cx="98" cy="218" rx="20" ry="10" fill="#ef4444" />
      <ellipse cx="160" cy="218" rx="20" ry="10" fill="#ef4444" />
      {!silhouette && (
        <g fill="#ffffff" stroke="none">
          <ellipse cx="98" cy="218" rx="14" ry="4" opacity="0.6" />
          <ellipse cx="160" cy="218" rx="14" ry="4" opacity="0.6" />
        </g>
      )}

      {/* ★ まるっこいカプセル型の胴体 (Chubby Capsule Body) ★ */}
      <ellipse cx="130" cy="154" rx="55" ry="44" fill={primary} />
      <circle cx="130" cy="154" r="24" fill="#0f172a" stroke={outline} strokeWidth="3" />
      <circle cx="130" cy="154" r="18" fill="#38bdf8" stroke="none" />
      {!silhouette && (
        <g stroke="none" fill="#ffffff">
          <ellipse cx="124" cy="148" rx="6" ry="4" opacity="0.8" />
          <circle cx="138" cy="162" r="3" opacity="0.7" />
          <circle cx="125" cy="164" r="2" opacity="0.7" />
        </g>
      )}

      {/* ★ 左腕：白いアニメ手袋で元気に「んちゃ！」バイバイ ★ */}
      <path d="M175 145 Q198 135, 205 115" stroke={primary} strokeWidth="12" strokeLinecap="round" />
      <circle cx="206" cy="112" r="16" fill="#ffffff" stroke={outline} strokeWidth="3" />
      <circle cx="216" cy="108" r="6" fill="#ffffff" stroke={outline} strokeWidth="2.5" />

      {/* ★ 右腕：ラッパ型の「んちゃ砲」ウォーターバズーカ ★ */}
      <rect x="42" y="142" width="38" height="22" rx="6" fill={secondary} />
      <polygon points="42,136 18,124 18,172 42,160" fill={accent} />
      {!silhouette && (
        <g stroke="#38bdf8" strokeWidth="3" fill="none" opacity="0.85">
          <ellipse cx="14" cy="148" rx="4" ry="16" />
          <ellipse cx="6" cy="148" rx="4" ry="22" />
        </g>
      )}

      {/* ★ 丸型ヘッド (Round Head) ★ */}
      <circle cx="130" cy="80" r="38" fill={primary} />

      {/* ★ アラレちゃん風の天使の羽つきキャップ (ARALE WING CAP) ★ */}
      <path d="M94 65 C94 30, 166 30, 166 65 Z" fill="#ec4899" />
      <path d="M88 65 C88 56, 172 56, 172 65 L178 72 C178 75, 82 75, 82 72 Z" fill="#f43f5e" />
      {!silhouette && (
        <circle cx="130" cy="46" r="6" fill="#facc15" stroke={outline} strokeWidth="1.5" />
      )}
      <g fill="#ffffff">
        <path d="M96 52 C65 42, 60 22, 85 25 C75 32, 82 42, 94 48 Z" />
        <path d="M164 52 C195 42, 200 22, 175 25 C185 32, 178 42, 166 48 Z" />
      </g>

      {/* ★ アラレちゃん風のクリクリ大きな丸目 ＆ 笑顔 ★ */}
      {!silhouette && (
        <g>
          <circle cx="114" cy="82" r="10" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="115" cy="82" r="5" fill="#0f172a" stroke="none" />
          <circle cx="117" cy="80" r="2" fill="#ffffff" stroke="none" />

          <circle cx="146" cy="82" r="10" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="145" cy="82" r="5" fill="#0f172a" stroke="none" />
          <circle cx="147" cy="80" r="2" fill="#ffffff" stroke="none" />

          <ellipse cx="104" cy="94" rx="6" ry="4" fill="#fb7185" stroke="none" opacity="0.7" />
          <ellipse cx="156" cy="94" rx="6" ry="4" fill="#fb7185" stroke="none" opacity="0.7" />

          <path d="M120 95 Q130 110, 140 95 Z" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
        </g>
      )}
    </g>
  );
}

/** No.23 スカウタードラゴ (神龍シェンロン風東洋龍、赤いスカウター、筋斗雲風の雷雲、ドラゴンボール) */
function ScouterDragoSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 筋斗雲・雷雲のふわふわ台座 */}
      <g fill="#fef08a" opacity="0.95">
        <circle cx="70" cy="205" r="22" />
        <circle cx="105" cy="215" r="26" />
        <circle cx="145" cy="215" r="26" />
        <circle cx="185" cy="205" r="22" />
        <circle cx="130" cy="195" r="24" />
      </g>

      {/* 東洋龍の波打つ胴体 */}
      <path
        d="M60 170 Q130 140, 150 185 Q170 215, 205 175"
        fill="none"
        stroke={primary}
        strokeWidth="32"
        strokeLinecap="round"
      />
      {!silhouette && (
        <path
          d="M60 170 Q130 140, 150 185 Q170 215, 205 175"
          fill="none"
          stroke={accent}
          strokeWidth="16"
          strokeLinecap="round"
        />
      )}

      {/* 2本の神龍の鹿角 */}
      <path d="M105 60 L75 15 L95 35 L75 8 L105 48 Z" fill="#facc15" />
      <path d="M155 60 L185 15 L165 35 L185 8 L155 48 Z" fill="#facc15" />

      {/* ドラゴンヘッド */}
      <path
        d="M92 78 C92 48, 168 48, 168 78 L180 106 C158 126, 102 126, 80 106 Z"
        fill={primary}
      />
      <polygon points="130,28 118,52 142,52" fill={accent} />

      {/* 神龍のヒゲ */}
      <path d="M92 105 Q45 95, 20 125" fill="none" stroke="#facc15" strokeWidth="5" strokeLinecap="round" />
      <path d="M168 105 Q215 95, 240 125" fill="none" stroke="#facc15" strokeWidth="5" strokeLinecap="round" />

      {/* 右目 */}
      {!silhouette && (
        <g>
          <polygon points="98,82 122,88 102,96" fill="#ef4444" stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="112" cy="88" r="3" fill="#0f172a" stroke="none" />
        </g>
      )}

      {/* ★ 鳥山明名物：左目の赤いスカウター (SAIYAN SCOUTER) ★ */}
      {!silhouette && (
        <g>
          <rect x="172" y="70" width="16" height="24" rx="4" fill="#0f172a" stroke="#ffffff" strokeWidth="2" />
          <circle cx="180" cy="82" r="4" fill="#facc15" stroke="none" />
          <line x1="180" y1="70" x2="195" y2="48" stroke="#0f172a" strokeWidth="3" />
          <polygon
            points="140,75 174,74 170,102 138,98"
            fill="#ef4444"
            opacity="0.88"
            stroke="#ffffff"
            strokeWidth="2.5"
          />
          <circle cx="152" cy="86" r="4" fill="#ffffff" opacity="0.8" stroke="none" />
          <line x1="144" y1="86" x2="160" y2="86" stroke="#ffffff" strokeWidth="1.5" opacity="0.8" />
        </g>
      )}

      {/* ドラゴンボール */}
      <circle cx="130" cy="165" r="18" fill="#f97316" stroke="#ffffff" strokeWidth="3" />
      {!silhouette && (
        <g fill="#ef4444" stroke="none">
          <polygon points="130,158 132,163 137,163 133,166 135,171 130,168 125,171 127,166 123,163 128,163" />
          <ellipse cx="124" cy="160" rx="4" ry="2" fill="#ffffff" opacity="0.75" />
        </g>
      )}
    </g>
  );
}

/** No.24 ガッチャビースト (Dr.スランプ ガッちゃん風の天使の輪、妖精の羽、うんちステッキ、なんでも食べるキバ) */
function GatchaBeastSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 天使の黄金の輪っか */}
      <ellipse cx="130" cy="38" rx="28" ry="8" fill="none" stroke="#facc15" strokeWidth="4.5" />

      {/* 背中の小さな妖精ウイング */}
      <path d="M96 125 C65 105, 52 125, 74 146 Z" fill="#c084fc" />
      <path d="M164 125 C195 105, 208 125, 186 146 Z" fill="#c084fc" />

      {/* まるまるボディ */}
      <ellipse cx="130" cy="165" rx="55" ry="46" fill={primary} />
      <ellipse cx="130" cy="168" rx="34" ry="32" fill={accent} stroke="none" opacity="0.9" />

      {/* まるい足 */}
      <ellipse cx="90" cy="208" rx="16" ry="12" fill={secondary} />
      <ellipse cx="170" cy="208" rx="16" ry="12" fill={secondary} />

      {/* ★ 右手：アラレちゃん名物「ピンクのうんちステッキ」 ★ */}
      <line x1="58" y1="185" x2="38" y2="120" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M38 120 C24 120, 22 100, 38 100 C28 92, 48 85, 42 78 C38 88, 54 94, 52 105 C58 115, 48 120, 38 120 Z"
        fill="#f43f5e"
      />
      <circle cx="38" cy="148" r="10" fill={secondary} />

      {/* 左手 */}
      <circle cx="182" cy="158" r="10" fill={secondary} />

      {/* 大きくて丸い顔 */}
      <circle cx="130" cy="95" r="44" fill={primary} />
      <polygon points="130,52 118,28 130,42 142,28" fill={accent} />

      {!silhouette && (
        <g>
          <ellipse cx="112" cy="88" rx="12" ry="14" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
          <ellipse cx="114" cy="88" rx="7" ry="9" fill="#0f172a" stroke="none" />
          <circle cx="116" cy="84" r="3" fill="#ffffff" stroke="none" />

          <ellipse cx="148" cy="88" rx="12" ry="14" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
          <ellipse cx="146" cy="88" rx="7" ry="9" fill="#0f172a" stroke="none" />
          <circle cx="148" cy="84" r="3" fill="#ffffff" stroke="none" />

          <circle cx="98" cy="104" r="7" fill="#fb7185" stroke="none" opacity="0.75" />
          <circle cx="162" cy="104" r="7" fill="#fb7185" stroke="none" opacity="0.75" />

          <path d="M116 108 Q130 126, 144 108 Z" fill="#0f172a" stroke="none" />
          <polygon points="120,108 125,116 130,108" fill="#ffffff" stroke="none" />
          <polygon points="130,108 135,116 140,108" fill="#ffffff" stroke="none" />
        </g>
      )}
    </g>
  );
}

/** No.25 キン斗ゴクウ (黄金の筋斗雲、赤い如意棒、緊箍児の輪、炎の逆立ちヘアの孫悟空風モンキー獣) */
function KintoGokuBeastSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* くるんと伸びるサルのシッポ */}
      <path
        d="M170 165 C215 160, 232 115, 205 100 C188 92, 185 115, 202 118"
        fill="none"
        stroke="#b45309"
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* ★ 背中で斜めに構える伸縮自在の「赤い如意棒（にょいぼう）」 ★ */}
      <g transform="rotate(-28 130 135)">
        <rect x="20" y="128" width="220" height="14" rx="6" fill="#dc2626" />
        <rect x="20" y="128" width="24" height="14" rx="4" fill="#facc15" />
        <rect x="216" y="128" width="24" height="14" rx="4" fill="#facc15" />
      </g>

      {/* オレンジの道着ボディ＆青い帯 */}
      <path d="M92 125 L168 125 L178 182 L82 182 Z" fill="#f97316" />
      <polygon points="112,125 130,152 148,125" fill="#1d4ed8" />
      <rect x="86" y="162" width="88" height="12" rx="5" fill="#1d4ed8" />

      {/* 両腕・リストバンド */}
      <ellipse cx="75" cy="142" rx="18" ry="12" fill={secondary} />
      <rect x="62" y="135" width="10" height="14" rx="3" fill="#1d4ed8" />
      <ellipse cx="185" cy="142" rx="18" ry="12" fill={secondary} />
      <rect x="188" y="135" width="10" height="14" rx="3" fill="#1d4ed8" />

      {/* ツンツン逆立つ悟空＆炎ヘア */}
      <polygon
        points="130,12 108,45 72,22 92,62 52,55 82,84 178,84 208,55 168,62 188,22 152,45"
        fill={primary}
      />
      <polygon points="130,22 115,52 90,38 104,68 156,68 170,38 145,52" fill="#facc15" stroke="none" />

      {/* サルの耳＆丸い顔 */}
      <circle cx="84" cy="92" r="14" fill={secondary} />
      <circle cx="176" cy="92" r="14" fill={secondary} />
      <circle cx="130" cy="92" r="36" fill="#fed7aa" />

      {/* 黄金の緊箍児（きんこじ）ヘッドバンド */}
      <path d="M94 74 Q130 82, 166 74" fill="none" stroke="#facc15" strokeWidth="7" strokeLinecap="round" />
      <circle cx="130" cy="74" r="6" fill="#ef4444" />

      {/* 元気いっぱいの目と笑顔 */}
      {!silhouette && (
        <g>
          <ellipse cx="114" cy="92" rx="8" ry="10" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="115" cy="92" r="5" fill="#0f172a" stroke="none" />
          <circle cx="117" cy="89" r="2" fill="#ffffff" stroke="none" />

          <ellipse cx="146" cy="92" rx="8" ry="10" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="145" cy="92" r="5" fill="#0f172a" stroke="none" />
          <circle cx="147" cy="89" r="2" fill="#ffffff" stroke="none" />

          <path d="M116 108 Q130 120, 144 108 Z" fill="#ef4444" stroke="#0f172a" strokeWidth="2.5" />
        </g>
      )}

      {/* ★ 足元のモクモク黄金「筋斗雲（きんとうん）」 ★ */}
      <path
        d="M25 205 C10 195, 20 175, 42 182 C55 168, 82 178, 92 182 C108 166, 152 166, 168 182 C185 168, 218 175, 212 196 C230 205, 210 225, 185 218 C160 228, 100 228, 72 218 C48 225, 20 218, 25 205 Z"
        fill="#facc15"
      />
      {!silhouette && (
        <ellipse cx="130" cy="198" rx="62" ry="12" fill="#fef08a" stroke="none" opacity="0.7" />
      )}
    </g>
  );
}

/** No.26 ブリザードプレシオ (長い首の首長竜プレシオサウルス × 氷河クリスタル背ビレ × 4枚のヒレ) */
function BlizzardPlesioSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 背中の巨大氷河クリスタル群 */}
      <polygon points="110,145 125,95 142,145" fill="#e0f2fe" />
      <polygon points="135,142 158,82 175,145" fill="#bae6fd" />
      <polygon points="165,148 188,105 198,155" fill="#7dd3fc" />

      {/* しなやかな長いシッポ */}
      <path d="M180 175 Q225 170, 242 135 Q232 195, 178 195 Z" fill={secondary} />

      {/* どっしりした首長竜の胴体 */}
      <ellipse cx="145" cy="175" rx="56" ry="36" fill={primary} />
      <ellipse cx="142" cy="184" rx="42" ry="20" fill={accent} stroke="none" opacity="0.85" />

      {/* 4枚の大きな遊泳ヒレ（フリッパー） */}
      <path d="M105 188 C75 205, 62 228, 92 225 C112 220, 122 202, 120 190 Z" fill={secondary} />
      <path d="M168 188 C185 212, 208 228, 218 215 C215 198, 192 188, 180 185 Z" fill={secondary} />

      {/* ★ プレシオサウルス特有の長く美しいS字の首 ★ */}
      <path
        d="M105 168 C78 150, 72 95, 92 55 L112 62 C98 98, 102 140, 126 158 Z"
        fill={primary}
      />

      {/* 首長竜の頭＆氷のクラウン角 */}
      <polygon points="95,48 112,18 118,46 134,24 128,54" fill="#e0f2fe" />
      <path d="M62 56 C62 36, 122 36, 124 58 C124 72, 65 74, 52 64 Z" fill={primary} />

      {/* 口元の氷結ブリザードエネルギー球 */}
      {!silhouette && (
        <g>
          <circle cx="42" cy="62" r="12" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="3" />
          <ellipse cx="86" cy="52" rx="8" ry="6" fill={eyeColor} stroke="#0f172a" strokeWidth="2" />
          <circle cx="84" cy="52" r="3" fill="#0f172a" stroke="none" />
        </g>
      )}
    </g>
  );
}

/** No.27 ライジンショーグンロボ (黄金の三日月兜、背中の雷神連太鼓、二刀流イナズマ刀の将軍メカ) */
function RaijinShogunRoboSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* ★ 背中の「雷神・連太鼓（かみなりリング）」 ★ */}
      <circle cx="130" cy="115" r="78" fill="none" stroke="#facc15" strokeWidth="5" />
      {[
        [52, 115],
        [72, 58],
        [130, 36],
        [188, 58],
        [208, 115],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="13" fill="#fef08a" stroke="#b45309" strokeWidth="3" />
          {!silhouette && (
            <circle cx={cx} cy={cy} r="5" fill="#0f172a" stroke="none" />
          )}
        </g>
      ))}

      {/* ★ 両手に構える二刀流「イナズマレーザー日本刀」 ★ */}
      <polygon points="48,145 12,42 26,38 62,140" fill="#38bdf8" />
      <rect x="42" y="138" width="24" height="8" rx="2" fill="#facc15" />
      <polygon points="212,145 248,42 234,38 198,140" fill="#38bdf8" />
      <rect x="194" y="138" width="24" height="8" rx="2" fill="#facc15" />

      {/* 戦国大鎧アーマー脚・胴体 */}
      <rect x="86" y="182" width="32" height="38" rx="6" fill={secondary} />
      <rect x="142" y="182" width="32" height="38" rx="6" fill={secondary} />
      <polygon points="78,118 182,118 170,188 90,188" fill={primary} />

      {/* 胸の雷神コア＆大袖（肩アーマー） */}
      <polygon points="52,112 88,108 82,148 46,144" fill={secondary} />
      <polygon points="208,112 172,108 178,148 214,144" fill={secondary} />
      <circle cx="130" cy="150" r="18" fill="#38bdf8" />
      <polygon points="134,136 120,152 132,152 124,166 142,148 130,148" fill="#fef08a" stroke="none" />

      {/* 将軍ロボ頭部＆武者兜（カブト） */}
      <path d="M84 95 C84 58, 176 58, 176 95 L186 112 L74 112 Z" fill="#1e293b" />
      <rect x="96" y="75" width="68" height="34" rx="6" fill={primary} />

      {/* ★ 兜の巨大黄金三日月前立て ★ */}
      <path
        d="M130 68 C95 68, 72 32, 86 14 C88 36, 108 52, 130 52 C152 52, 172 36, 174 14 C188 32, 165 68, 130 68 Z"
        fill="#facc15"
      />

      {/* ツインアイ（ガンダム・戦国メカ風） */}
      {!silhouette && (
        <g>
          <polygon points="102,86 124,90 104,96" fill="#4ade80" stroke="none" />
          <polygon points="158,86 136,90 156,96" fill="#4ade80" stroke="none" />
          <rect x="114" y="98" width="32" height="8" rx="2" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
        </g>
      )}
    </g>
  );
}

/** No.28 クリスタルシェンロン (うねる東洋龍ボディ、エメラルド宝玉7つ、若葉とクリスタルの鹿角) */
function CrystalShenronSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* ★ 周囲に浮かぶ7つの森のクリスタル宝玉 ★ */}
      {[
        [42, 75],
        [68, 32],
        [130, 18],
        [192, 32],
        [218, 75],
        [48, 145],
        [212, 145],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="10" fill="#34d399" stroke="#fef08a" strokeWidth="2.5" />
          {!silhouette && (
            <polygon
              points={`${cx},${cy - 5} ${cx + 4},${cy} ${cx},${cy + 5} ${cx - 4},${cy}`}
              fill="#fef08a"
              stroke="none"
            />
          )}
        </g>
      ))}

      {/* とぐろを巻く東洋神龍の長い身体 */}
      <path
        d="M65 205 C30 175, 55 125, 130 135 C205 145, 225 195, 175 215 C135 228, 85 220, 65 205 Z"
        fill={primary}
      />
      <path
        d="M82 195 C62 175, 82 148, 130 152 C178 158, 192 188, 160 202 Z"
        fill={accent}
      />

      {/* 背中のクリスタル背ビレ列 */}
      <polygon points="85,128 96,105 108,130 124,104 138,130 154,106 168,132" fill="#a7f3d0" />

      {/* クリスタルの鹿角（2本） */}
      <path d="M104 62 L78 24 L96 42 L88 18 L112 54 Z" fill="#6ee7b7" />
      <path d="M156 62 L182 24 L164 42 L172 18 L148 54 Z" fill="#6ee7b7" />

      {/* 神龍の顔＆長い龍のヒゲ */}
      <path d="M90 82 C90 50, 170 50, 170 82 L182 112 C158 132, 102 132, 78 112 Z" fill={primary} />
      <path d="M88 106 Q42 98, 22 128" fill="none" stroke="#fde047" strokeWidth="5" strokeLinecap="round" />
      <path d="M172 106 Q218 98, 238 128" fill="none" stroke="#fde047" strokeWidth="5" strokeLinecap="round" />

      {/* 額の虹色クリスタル＆神秘的な瞳 */}
      <polygon points="130,52 140,68 130,82 120,68" fill="#facc15" />
      {!silhouette && (
        <g>
          <polygon points="96,86 120,92 100,100" fill={eyeColor} stroke="#0f172a" strokeWidth="2" />
          <polygon points="164,86 140,92 160,100" fill={eyeColor} stroke="#0f172a" strokeWidth="2" />
        </g>
      )}
    </g>
  );
}

/* ==========================================================================
   ⚡ ポケモン風モンスター 8体 (POKEMON-STYLE MONSTERS No.29〜36)
   ========================================================================== */

/** No.29 サラマンドラ (しっぽの先で炎が燃えさかる小さな竜戦士・リザードン/ヒトカゲ風) */
function SalamandraSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 燃えさかる炎のしっぽ */}
      <path d="M78 178 Q28 185, 22 135 Q45 145, 82 156 Z" fill="#ea580c" />
      {/* 尾先の三層ファイヤー（赤・橙・黄・白） */}
      {!silhouette ? (
        <g stroke="none">
          <path d="M24 136 C6 112, 4 72, 22 52 C38 80, 52 98, 24 136 Z" fill="#ef4444" />
          <path d="M24 125 C12 104, 10 78, 24 64 C34 85, 44 100, 24 125 Z" fill="#f97316" />
          <path d="M23 112 C16 96, 15 82, 23 72 C30 87, 36 98, 23 112 Z" fill="#fde047" />
          <circle cx="23" cy="88" r="3.5" fill="#ffffff" />
        </g>
      ) : (
        <path d="M24 136 C6 112, 4 72, 22 52 C38 80, 52 98, 24 136 Z" fill={secondary} />
      )}

      {/* 背中のドラゴンウイング（外側オレンジ・内膜エメラルドブルー） */}
      <polygon points="92,135 48,72 74,88 56,58 98,98" fill="#0284c7" />
      <polygon points="152,125 204,65 178,85 198,52 148,96" fill="#0284c7" />
      <path d="M48 72 L74 88 L56 58 L98 98" fill="none" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" />
      <path d="M204 65 L178 85 L198 52 L148 96" fill="none" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" />

      {/* まあるいオレンジの胴体 */}
      <ellipse cx="125" cy="165" rx="50" ry="44" fill="#f97316" />
      {/* やさしいクリーム色のお腹 */}
      <ellipse cx="132" cy="168" rx="30" ry="32" fill="#fef08a" stroke="none" />
      {!silhouette && (
        <g stroke="#f59e0b" strokeWidth="2.5" fill="none" opacity="0.7">
          <path d="M112 158 Q132 166, 150 158" />
          <path d="M114 172 Q132 180, 150 172" />
        </g>
      )}

      {/* 二足歩行の足と白い爪 */}
      <rect x="80" y="195" width="26" height="30" rx="8" fill="#ea580c" />
      <rect x="136" y="195" width="26" height="30" rx="8" fill="#ea580c" />
      <polygon points="76,225 84,216 90,225" fill="#ffffff" />
      <polygon points="88,225 96,216 102,225" fill="#ffffff" />
      <polygon points="132,225 140,216 146,225" fill="#ffffff" />
      <polygon points="144,225 152,216 158,225" fill="#ffffff" />

      {/* 元気なドラゴンの腕と小さな爪 */}
      <path d="M100 148 L80 162 L88 172 L106 160 Z" fill="#ea580c" />
      <path d="M148 148 L170 160 L164 172 L142 160 Z" fill="#ea580c" />

      {/* ドラゴンヘッド＆後ろへ伸びる2本のツノ */}
      <path d="M102 78 Q78 42, 62 32 Q84 55, 108 72 Z" fill="#c2410c" />
      <path d="M140 75 Q168 38, 186 28 Q164 54, 144 70 Z" fill="#c2410c" />
      <ellipse cx="125" cy="95" rx="38" ry="34" fill="#f97316" />
      <ellipse cx="132" cy="106" rx="28" ry="18" fill="#f97316" />

      {/* 表情豊かなアニメ風ドラゴンEYE＆小さなキバ */}
      {!silhouette && (
        <g>
          {/* 青く輝く瞳 */}
          <ellipse cx="112" cy="88" rx="8" ry="11" fill="#0284c7" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="112" cy="88" rx="4" ry="7" fill="#082f49" stroke="none" />
          <circle cx="110" cy="84" r="3" fill="#ffffff" stroke="none" />

          <ellipse cx="140" cy="88" rx="8" ry="11" fill="#0284c7" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="140" cy="88" rx="4" ry="7" fill="#082f49" stroke="none" />
          <circle cx="138" cy="84" r="3" fill="#ffffff" stroke="none" />

          {/* 笑顔の口と白いちびキバ */}
          <path d="M120 110 Q132 120, 144 110" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="124,110 128,116 132,110" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
        </g>
      )}
    </g>
  );
}

/** No.30 ヒノキツネ (ふさふさ炎の九尾の尻尾、大きなキツネ耳、モフモフ胸毛・ロコン/フォッコ風) */
function HinoKitsuneSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* ★ ふわもこに立ちのぼる炎の尻尾（3段カール） ★ */}
      <path
        d="M92 170 C38 185, 12 135, 26 95 C40 62, 78 78, 60 112 C82 96, 102 112, 92 145 Z"
        fill="#f97316"
      />
      <path
        d="M78 160 C42 165, 24 125, 38 95 C48 75, 72 88, 58 115 Z"
        fill="#fde047"
        stroke="none"
      />

      {/* お行儀よく座るキツネの身体 */}
      <ellipse cx="130" cy="170" rx="44" ry="38" fill="#f97316" />

      {/* ★ 胸元のモフモフ白い毛並み (FLUFFY WHITE CHEST RUFF) ★ */}
      <path
        d="M102 132 C95 158, 130 168, 130 168 C130 168, 165 158, 158 132 C146 142, 130 138, 130 138 C130 138, 114 142, 102 132 Z"
        fill="#fffbeb"
      />

      {/* 前足の白いソックス */}
      <rect x="105" y="182" width="18" height="26" rx="8" fill="#fffbeb" />
      <rect x="137" y="182" width="18" height="26" rx="8" fill="#fffbeb" />

      {/* まあるい子ギツネの頭部 */}
      <circle cx="130" cy="98" r="38" fill="#f97316" />

      {/* ★ 大きな三角キツネ耳＆中の炎の毛束 ★ */}
      <polygon points="96,82 62,18 118,62" fill="#ea580c" />
      <polygon points="96,78 74,32 110,65" fill="#fef08a" />
      <polygon points="164,82 198,18 142,62" fill="#ea580c" />
      <polygon points="164,78 186,32 150,65" fill="#fef08a" />

      {/* 頭の上の炎カール毛（3つのまあるい毛束） */}
      <circle cx="118" cy="64" r="10" fill="#ea580c" />
      <circle cx="130" cy="56" r="12" fill="#fde047" />
      <circle cx="142" cy="64" r="10" fill="#ea580c" />

      {/* キラキラした大きなアニメ子ギツネEYE＆ピンクのほっぺ */}
      {!silhouette && (
        <g>
          {/* くりくり大きな瞳 */}
          <ellipse cx="112" cy="96" rx="9" ry="12" fill="#451a03" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="112" cy="96" rx="5" ry="8" fill="#d97706" stroke="none" />
          <circle cx="110" cy="92" r="3.5" fill="#ffffff" stroke="none" />
          <circle cx="114" cy="102" r="1.5" fill="#ffffff" stroke="none" />

          <ellipse cx="148" cy="96" rx="9" ry="12" fill="#451a03" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="148" cy="96" rx="5" ry="8" fill="#d97706" stroke="none" />
          <circle cx="146" cy="92" r="3.5" fill="#ffffff" stroke="none" />
          <circle cx="150" cy="102" r="1.5" fill="#ffffff" stroke="none" />

          {/* ほんのりピンクのほっぺ */}
          <ellipse cx="98" cy="108" rx="6" ry="4" fill="#fb7185" stroke="none" opacity="0.8" />
          <ellipse cx="162" cy="108" rx="6" ry="4" fill="#fb7185" stroke="none" opacity="0.8" />

          {/* ちっちゃな黒鼻＆にっこりお口 */}
          <polygon points="130,105 127,108 133,108" fill="#0f172a" stroke="none" />
          <path d="M124 112 Q130 117, 136 112" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

/** No.31 アクアカメドン (2門の水流キャノン砲、頑丈な甲羅、うずまき尾・カメックス/ゼニガメ風) */
function AquaKamedonSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* ★ 両肩から突き出る2門のハイドロキャノン砲身 ★ */}
      <rect x="65" y="65" width="22" height="42" rx="4" transform="rotate(-25 76 86)" fill="#94a3b8" />
      <rect x="173" y="65" width="22" height="42" rx="4" transform="rotate(25 184 86)" fill="#94a3b8" />
      {/* キャノン先端のリング */}
      <ellipse cx="68" cy="62" rx="10" ry="5" transform="rotate(-25 68 62)" fill="#cbd5e1" />
      <ellipse cx="192" cy="62" rx="10" ry="5" transform="rotate(25 192 62)" fill="#cbd5e1" />
      {!silhouette && (
        <g stroke="none">
          <circle cx="58" cy="50" r="9" fill="#38bdf8" opacity="0.8" />
          <circle cx="48" cy="38" r="5" fill="#bae6fd" opacity="0.75" />
          <circle cx="202" cy="50" r="9" fill="#38bdf8" opacity="0.8" />
          <circle cx="212" cy="38" r="5" fill="#bae6fd" opacity="0.75" />
        </g>
      )}

      {/* くるんと巻いた水色のシッポ */}
      <path d="M180 180 Q215 190, 222 165 Q215 145, 192 165" fill="#38bdf8" />

      {/* ★ どっしりとした亀甲羅（フチはクリーム色、甲羅はダークブラウン） ★ */}
      <ellipse cx="130" cy="162" rx="60" ry="50" fill="#fef3c7" />
      <ellipse cx="130" cy="162" rx="52" ry="42" fill="#78350f" />
      {/* 甲羅の六角形模様 */}
      {!silhouette && (
        <g fill="none" stroke="#b45309" strokeWidth="3">
          <polygon points="130,132 146,142 146,160 130,170 114,160 114,142" />
          <line x1="130" y1="132" x2="130" y2="120" />
          <line x1="146" y1="142" x2="168" y2="136" />
          <line x1="146" y1="160" x2="168" y2="172" />
          <line x1="130" y1="170" x2="130" y2="198" />
          <line x1="114" y1="160" x2="92" y2="172" />
          <line x1="114" y1="142" x2="92" y2="136" />
        </g>
      )}

      {/* 頑丈な水色の足＆3つの白いツメ */}
      <rect x="76" y="194" width="28" height="28" rx="8" fill="#38bdf8" />
      <rect x="156" y="194" width="28" height="28" rx="8" fill="#38bdf8" />
      <polygon points="72,222 78,214 84,222" fill="#ffffff" />
      <polygon points="84,222 90,214 96,222" fill="#ffffff" />
      <polygon points="152,222 158,214 164,222" fill="#ffffff" />
      <polygon points="164,222 170,214 176,222" fill="#ffffff" />

      {/* まあるい水色のカメ頭部 */}
      <circle cx="130" cy="98" r="38" fill="#38bdf8" />

      {/* 元気な大きな瞳＆頼もしいお口 */}
      {!silhouette && (
        <g>
          <ellipse cx="114" cy="94" rx="8" ry="11" fill="#1e1b4b" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="114" cy="94" rx="4" ry="7" fill="#6366f1" stroke="none" />
          <circle cx="112" cy="90" r="3" fill="#ffffff" stroke="none" />

          <ellipse cx="146" cy="94" rx="8" ry="11" fill="#1e1b4b" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="146" cy="94" rx="4" ry="7" fill="#6366f1" stroke="none" />
          <circle cx="144" cy="90" r="3" fill="#ffffff" stroke="none" />

          {/* にっかり笑った口と小さなキバ */}
          <path d="M120 114 Q130 124, 140 114" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="122,114 125,119 128,114" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
          <polygon points="132,114 135,119 138,114" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
        </g>
      )}
    </g>
  );
}

/** No.32 アクアカイリュー (額のクリスタル角、真珠の首飾り、ヒレ耳、イルカ尾・ラプラス/ハクリュー風) */
function AquaKairyuSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* ★ 優雅なマーメイド／イルカ型の尾ビレ ★ */}
      <path
        d="M165 175 C215 185, 235 145, 215 120 C238 105, 248 145, 228 185 C208 215, 165 195, 165 175 Z"
        fill="#38bdf8"
      />
      {!silhouette && (
        <path d="M195 170 Q215 150, 222 135" fill="none" stroke="#e0f2fe" strokeWidth="2.5" />
      )}

      {/* しなやかな水竜の胴体 */}
      <ellipse cx="130" cy="168" rx="52" ry="38" fill="#0284c7" />
      {/* まっしろなお腹 */}
      <ellipse cx="130" cy="174" rx="36" ry="24" fill="#f0f9ff" stroke="none" />

      {/* 両側のヒレ翼 */}
      <path d="M84 165 C52 160, 48 180, 78 185 Z" fill="#38bdf8" />
      <path d="M176 165 C208 160, 212 180, 182 185 Z" fill="#38bdf8" />

      {/* 優雅に伸びる長い首 */}
      <path d="M114 155 Q118 105, 126 78 L146 80 Q144 110, 146 155 Z" fill="#0284c7" />

      {/* ★ 首元の3つの神秘的なブルークリスタル真珠 ★ */}
      {!silhouette && (
        <g stroke="#ffffff" strokeWidth="2">
          <circle cx="118" cy="142" r="7" fill="#67e8f9" />
          <circle cx="130" cy="146" r="9" fill="#06b6d4" />
          <circle cx="142" cy="142" r="7" fill="#67e8f9" />
        </g>
      )}

      {/* 水竜の頭部 */}
      <ellipse cx="130" cy="74" rx="30" ry="26" fill="#0284c7" />

      {/* ★ 額の神秘的なクリスタル角 ★ */}
      <polygon points="126,52 130,16 134,52" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2.5" />
      <circle cx="130" cy="18" r="4.5" fill="#ffffff" stroke="none" />

      {/* ★ 両耳の水滴ヒレ (WEB-FIN EARS) ★ */}
      <path d="M102 70 Q75 54, 80 82 Q94 80, 102 76 Z" fill="#38bdf8" />
      <path d="M158 70 Q185 54, 180 82 Q166 80, 158 76 Z" fill="#38bdf8" />

      {/* 澄んだ美しい海の瞳 */}
      {!silhouette && (
        <g>
          <ellipse cx="116" cy="74" rx="7" ry="10" fill="#082f49" stroke="#0f172a" strokeWidth="1.5" />
          <ellipse cx="116" cy="74" rx="4" ry="6" fill="#38bdf8" stroke="none" />
          <circle cx="115" cy="70" r="2.5" fill="#ffffff" stroke="none" />

          <ellipse cx="144" cy="74" rx="7" ry="10" fill="#082f49" stroke="#0f172a" strokeWidth="1.5" />
          <ellipse cx="144" cy="74" rx="4" ry="6" fill="#38bdf8" stroke="none" />
          <circle cx="143" cy="70" r="2.5" fill="#ffffff" stroke="none" />

          <path d="M125 86 Q130 90, 135 86" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

/** No.33 ボルトチュウ (イナズマ尻尾、赤いほっぺ電気袋、黒先三角耳、黄色い丸ボディ・ピカチュウ風) */
function BoltChuSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* ★ 大人気のギザギザ・イナズマ尻尾 (ZIGZAG LIGHTNING TAIL) ★ */}
      <polygon
        points="165,160 196,145 186,130 222,110 206,95 246,65 220,85 236,100 200,120 210,135 174,155"
        fill="#facc15"
      />
      {/* 尻尾の根元の茶色バンド */}
      <rect x="160" y="152" width="16" height="16" rx="3" fill="#78350f" stroke="none" />

      {/* まあるく太った黄色い胴体 */}
      <ellipse cx="130" cy="168" rx="52" ry="44" fill="#facc15" />

      {/* 背中の2本の茶色いシマ模様 */}
      {!silhouette && (
        <g stroke="#78350f" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M96 150 Q130 160, 164 150" />
          <path d="M98 168 Q130 178, 162 168" />
        </g>
      )}

      {/* ちょこんとそろえた前足 */}
      <circle cx="112" cy="164" r="10" fill="#facc15" />
      <circle cx="148" cy="164" r="10" fill="#facc15" />

      {/* まるまる下半身・後ろ足 */}
      <ellipse cx="92" cy="204" rx="18" ry="10" fill="#facc15" />
      <ellipse cx="168" cy="204" rx="18" ry="10" fill="#facc15" />

      {/* まあるく可愛い頭部 */}
      <ellipse cx="130" cy="98" rx="44" ry="40" fill="#facc15" />

      {/* ★ 長い立ち耳＆黒い耳先 ★ */}
      <polygon points="102,74 62,16 92,60" fill="#facc15" />
      <polygon points="76,36 62,16 70,28" fill="#0f172a" />
      <polygon points="158,74 198,16 168,60" fill="#facc15" />
      <polygon points="184,36 198,16 190,28" fill="#0f172a" />

      {/* ★ 赤い丸いほっぺの電気袋 ＆ バチバチ電撃スパーク ★ */}
      <circle cx="94" cy="112" r="13" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
      <circle cx="166" cy="112" r="13" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
      {!silhouette && (
        <g fill="#fde047" stroke="none">
          <polygon points="76,110 84,105 82,112 88,112 80,122 82,115" />
          <polygon points="184,110 176,105 178,112 172,112 180,122 178,115" />
        </g>
      )}

      {/* くりくり黒目＆にっこり笑顔 */}
      {!silhouette && (
        <g>
          <circle cx="112" cy="95" r="9" fill="#0f172a" stroke="none" />
          <circle cx="114" cy="93" r="3.5" fill="#ffffff" stroke="none" />

          <circle cx="148" cy="95" r="9" fill="#0f172a" stroke="none" />
          <circle cx="146" cy="93" r="3.5" fill="#ffffff" stroke="none" />

          {/* ちょこんとした鼻とピンクの舌 */}
          <circle cx="130" cy="104" r="2" fill="#0f172a" stroke="none" />
          <path d="M124 110 Q130 124, 136 110 Z" fill="#f43f5e" stroke="#0f172a" strokeWidth="2" />
        </g>
      )}
    </g>
  );
}

/** No.34 プラズマギア (単眼レンズ、赤青の蹄鉄磁石、上部スクリュー放電アンテナ・コイル/ロトム風) */
function PlasmaGearSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* ★ 左右の赤青マグネット（蹄鉄型磁石） ★ */}
      {/* 左磁石：上が赤、下が青 */}
      <g>
        <path d="M52 105 Q30 105, 30 130 Q30 155, 52 155" fill="none" stroke="#64748b" strokeWidth="16" strokeLinecap="round" />
        <rect x="42" y="97" width="18" height="16" rx="3" fill="#ef4444" />
        <rect x="42" y="147" width="18" height="16" rx="3" fill="#3b82f6" />
      </g>
      {/* 右磁石：上が青、下が赤 */}
      <g>
        <path d="M208 105 Q230 105, 230 130 Q230 155, 208 155" fill="none" stroke="#64748b" strokeWidth="16" strokeLinecap="round" />
        <rect x="200" y="97" width="18" height="16" rx="3" fill="#3b82f6" />
        <rect x="200" y="147" width="18" height="16" rx="3" fill="#ef4444" />
      </g>

      {/* 磁石と本体をつなぐバチバチ電撃アーク */}
      {!silhouette && (
        <g stroke="#fde047" strokeWidth="3.5" fill="none" strokeLinecap="round">
          <path d="M62 125 L78 120 L74 135 L88 130" />
          <path d="M198 125 L182 120 L186 135 L172 130" />
        </g>
      )}

      {/* 頭上の巨大ネジ／放電アンテナ */}
      <rect x="122" y="65" width="16" height="22" rx="4" fill="#94a3b8" />
      <circle cx="130" cy="56" r="12" fill="#facc15" stroke="#ffffff" strokeWidth="2.5" />

      {/* スチール製まんまる球体ボディ */}
      <circle cx="130" cy="130" r="46" fill="#64748b" />
      <ellipse cx="118" cy="112" rx="20" ry="12" fill="#94a3b8" opacity="0.6" stroke="none" />

      {/* ★ 中央の巨大単眼レンズ (BIG CYCLOPS OPTIC EYE) ★ */}
      <circle cx="130" cy="130" r="26" fill="#ffffff" stroke="#0f172a" strokeWidth="3.5" />
      <circle cx="130" cy="130" r="16" fill="#06b6d4" stroke="none" />
      <circle cx="130" cy="130" r="9" fill="#0f172a" stroke="none" />
      {!silhouette && (
        <circle cx="134" cy="126" r="3.5" fill="#ffffff" stroke="none" />
      )}

      {/* 下部の2本の小さなネジピン */}
      <rect x="105" y="170" width="10" height="14" rx="2" fill="#94a3b8" />
      <rect x="145" y="170" width="10" height="14" rx="2" fill="#94a3b8" />
    </g>
  );
}

/** No.35 ハナブラキオ (背中に大輪のピンクの花、つるのムチ、首の葉っぱ首輪・フシギバナ/メガニウム風) */
function HanaBrachioSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* ★ 背中に咲く大輪のトロピカルフラワー（大葉4枚＋ピンクの花びら5枚＋黄色い雄しべ） ★ */}
      {/* 放射状に広がる深緑の大葉 */}
      <path d="M130 145 C78 122, 58 152, 78 175 Z" fill="#15803d" />
      <path d="M130 145 C182 122, 202 152, 182 175 Z" fill="#15803d" />
      <path d="M130 145 C108 95, 152 95, 130 145 Z" fill="#16a34a" />

      {/* ピンクの花びら5枚 */}
      <circle cx="106" cy="134" r="17" fill="#f43f5e" />
      <circle cx="154" cy="134" r="17" fill="#f43f5e" />
      <circle cx="116" cy="156" r="17" fill="#f43f5e" />
      <circle cx="144" cy="156" r="17" fill="#f43f5e" />
      <circle cx="130" cy="120" r="17" fill="#f43f5e" />
      {/* 花の中心の黄色いドーム */}
      <circle cx="130" cy="140" r="15" fill="#fde047" stroke="#ffffff" strokeWidth="2.5" />

      {/* 花から伸びる元気な緑の「つるのムチ (VINE WHIP)」 */}
      {!silhouette && (
        <g stroke="#22c55e" strokeWidth="5" fill="none" strokeLinecap="round">
          <path d="M82 145 C48 132, 42 102, 58 92" />
          <path d="M178 145 C212 132, 218 102, 202 92" />
        </g>
      )}

      {/* ミントグリーンの首長竜ボディ */}
      <ellipse cx="130" cy="180" rx="52" ry="34" fill="#4ade80" />

      {/* どっしりした柱のような足＆白いツメ */}
      <rect x="85" y="194" width="24" height="26" rx="8" fill="#4ade80" />
      <rect x="151" y="194" width="24" height="26" rx="8" fill="#4ade80" />
      <polygon points="82,220 86,214 90,220" fill="#ffffff" />
      <polygon points="90,220 94,214 98,220" fill="#ffffff" />
      <polygon points="148,220 152,214 156,220" fill="#ffffff" />
      <polygon points="156,220 160,214 164,220" fill="#ffffff" />

      {/* 首の根本の若葉ネックレス（首輪） */}
      <circle cx="112" cy="150" r="7" fill="#bbf7d0" />
      <circle cx="122" cy="154" r="8" fill="#86efac" />
      <circle cx="132" cy="150" r="7" fill="#bbf7d0" />

      {/* ゆるやかに伸びる長い首 */}
      <path d="M106 170 Q100 115, 114 85 L136 88 Q126 125, 130 170 Z" fill="#4ade80" />

      {/* やさしい顔立ちの恐竜ヘッド */}
      <ellipse cx="132" cy="85" rx="26" ry="22" fill="#4ade80" />
      {/* 頭の上のちっちゃな芽吹きツノ */}
      <path d="M128 65 Q125 50, 130 44 Q135 50, 132 65 Z" fill="#22c55e" />

      {/* やさしい大きな緑色の瞳＆にっこり笑顔 */}
      {!silhouette && (
        <g>
          <ellipse cx="122" cy="82" rx="6" ry="9" fill="#14532d" stroke="#0f172a" strokeWidth="1.5" />
          <ellipse cx="122" cy="82" rx="3" ry="5" fill="#86efac" stroke="none" />
          <circle cx="121" cy="79" r="2" fill="#ffffff" stroke="none" />

          <ellipse cx="144" cy="82" rx="6" ry="9" fill="#14532d" stroke="#0f172a" strokeWidth="1.5" />
          <ellipse cx="144" cy="82" rx="3" ry="5" fill="#86efac" stroke="none" />
          <circle cx="143" cy="79" r="2" fill="#ffffff" stroke="none" />

          <path d="M130 94 Q136 99, 142 94" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

/** No.36 フォレストゴーレム (古代遺跡の緑苔ロボ、エメラルドシード胸コア、リーフブレード腕・ゴルーグ風) */
function ForestGolemSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 古代の角ばった石ブロック胴体 */}
      <rect x="85" y="115" width="90" height="70" rx="12" fill="#15803d" />
      {/* 苔むしたパッチ */}
      {!silhouette && (
        <g fill="#86efac" stroke="none" opacity="0.6">
          <rect x="92" y="122" width="18" height="12" rx="3" />
          <rect x="148" y="155" width="20" height="14" rx="4" />
        </g>
      )}

      {/* ★ 胸の古代エメラルドシード・コア（緑に輝く生命結晶） ★ */}
      <circle cx="130" cy="150" r="18" fill="#10b981" stroke="#ffffff" strokeWidth="3.5" />
      <polygon points="130,136 142,150 130,164 118,150" fill="#a7f3d0" stroke="none" />

      {/* がっしりした肩装甲ブロック＆双葉の芽 */}
      <rect x="52" y="105" width="34" height="34" rx="8" fill="#166534" />
      <path d="M64 105 C55 90, 75 90, 68 105 Z" fill="#4ade80" />
      <rect x="174" y="105" width="34" height="34" rx="8" fill="#166534" />
      <path d="M196 105 C205 90, 185 90, 192 105 Z" fill="#4ade80" />

      {/* 両腕の強力なリーフブレード（緑のエネルギー刃） */}
      <polygon points="56,145 32,175 42,205 66,165" fill="#34d399" />
      <polygon points="204,145 228,175 218,205 194,165" fill="#34d399" />

      {/* どっしりとした古代石柱の脚 */}
      <rect x="90" y="185" width="32" height="38" rx="6" fill="#14532d" />
      <rect x="138" y="185" width="32" height="38" rx="6" fill="#14532d" />

      {/* ゴーレム頭部 */}
      <rect x="96" y="65" width="68" height="42" rx="10" fill="#166534" />
      <polygon points="130,42 120,65 140,65" fill="#34d399" />

      {/* ★ 光るエメラルド・バイザーアイ（一筋のルーン光） ★ */}
      <rect x="104" y="80" width="52" height="12" rx="4" fill="#064e3b" stroke="#0f172a" strokeWidth="2" />
      <rect x="108" y="83" width="44" height="6" rx="2" fill="#34d399" stroke="none" />
      {!silhouette && (
        <circle cx="130" cy="86" r="3.5" fill="#ffffff" stroke="none" />
      )}
    </g>
  );
}

/* ==========================================================================
   ⭐ じょうくん大興奮！大人気ポケモン・スーパースター 8体 (No.37〜44)
   ========================================================================== */

/** No.37 リザードン (灼熱のメガ進化かえん竜・ヒトカゲ ➔ リザードン ➔ メガリザードン) */
function CharizardSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const bodyColor = silhouette ? primary : '#ea580c';
  const darkHornColor = silhouette ? secondary : '#c2410c';
  const wingInner = silhouette ? secondary : '#06b6d4';
  const wingEdge = silhouette ? secondary : '#ea580c';
  const bellyColor = silhouette ? secondary : '#fef08a';

  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* 太くたくましい炎のしっぽ */}
      <path d="M78 180 Q24 185, 20 130 Q44 142, 82 156 Z" fill={bodyColor} />
      {/* 尾先の青＆橙のメガ進化炎 */}
      {!silhouette ? (
        <g stroke="none">
          <path d="M22 132 C2 108, 0 68, 22 45 C38 75, 50 95, 22 132 Z" fill="#ef4444" />
          <path d="M22 120 C10 100, 8 75, 22 60 C32 80, 42 98, 22 120 Z" fill="#38bdf8" />
          <path d="M22 108 C14 92, 14 78, 22 68 C28 82, 34 94, 22 108 Z" fill="#ffffff" />
        </g>
      ) : (
        <path d="M22 132 C2 108, 0 68, 22 45 C38 75, 50 95, 22 132 Z" fill={secondary} />
      )}

      {/* ★ 大空を駆けるメガリザードン風の巨大なドラゴン翼 ★ */}
      <polygon points="90,135 42,65 72,85 52,50 98,95" fill={wingInner} />
      <polygon points="155,122 212,55 182,80 206,45 152,94" fill={wingInner} />
      <path d="M42 65 L72 85 L52 50 L98 95" fill="none" stroke={wingEdge} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M212 55 L182 80 L206 45 L152 94" fill="none" stroke={wingEdge} strokeWidth="4.5" strokeLinecap="round" />

      {/* たくましい二足歩行胴体 */}
      <ellipse cx="126" cy="164" rx="52" ry="46" fill={bodyColor} />
      {/* 黄色いお腹 */}
      <ellipse cx="132" cy="166" rx="30" ry="32" fill={bellyColor} stroke="none" />
      {!silhouette && (
        <g stroke="#f59e0b" strokeWidth="2" fill="none" opacity="0.6">
          <path d="M114 156 Q132 164, 150 156" />
          <path d="M116 170 Q132 178, 148 170" />
        </g>
      )}

      {/* 強靭な脚＆鋭い3本の白いツメ */}
      <rect x="78" y="194" width="28" height="32" rx="8" fill={bodyColor} />
      <rect x="138" y="194" width="28" height="32" rx="8" fill={bodyColor} />
      <polygon points="74,226 82,216 88,226" fill={silhouette ? secondary : '#ffffff'} />
      <polygon points="86,226 94,216 100,226" fill={silhouette ? secondary : '#ffffff'} />
      <polygon points="134,226 142,216 148,226" fill={silhouette ? secondary : '#ffffff'} />
      <polygon points="146,226 154,216 160,226" fill={silhouette ? secondary : '#ffffff'} />

      {/* 力強い両腕 */}
      <path d="M98 145 L76 158 L84 170 L104 158 Z" fill={bodyColor} />
      <path d="M150 145 L174 158 L168 170 L144 158 Z" fill={bodyColor} />

      {/* ★ リザードン特有の後ろへ湾曲して伸びる2本の長いツノ ★ */}
      <path d="M102 75 Q72 35, 54 24 Q78 50, 106 70 Z" fill={darkHornColor} />
      <path d="M142 72 Q174 32, 194 20 Q168 50, 146 68 Z" fill={darkHornColor} />
      <ellipse cx="125" cy="94" rx="38" ry="34" fill={bodyColor} />
      <ellipse cx="132" cy="105" rx="28" ry="18" fill={bodyColor} />

      {/* 誇り高きドラゴンの瞳＆キバ */}
      {!silhouette && (
        <g>
          {/* 青く鋭い眼光 */}
          <polygon points="106,82 120,86 110,95" fill="#06b6d4" stroke="#0f172a" strokeWidth="2" />
          <circle cx="112" cy="86" r="2.5" fill="#ffffff" stroke="none" />
          <polygon points="144,82 130,86 140,95" fill="#06b6d4" stroke="#0f172a" strokeWidth="2" />
          <circle cx="138" cy="86" r="2.5" fill="#ffffff" stroke="none" />

          {/* 牙の並ぶ口元 */}
          <path d="M118 108 Q132 118, 146 108" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="122,108 126,116 130,108" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
          <polygon points="134,108 138,116 142,108" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
        </g>
      )}
    </g>
  );
}

/** No.38 ヒバニー (元気いっぱい炎ウサギ・ヒバニー ➔ ラビフット ➔ エースバーン) */
function ScorbunnySvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const furColor = silhouette ? primary : '#ffffff';
  const orangeAccent = silhouette ? secondary : '#f97316';
  const yellowAccent = silhouette ? secondary : '#fde047';

  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* ちょこんと丸い白ウサギのしっぽ */}
      <circle cx="82" cy="178" r="14" fill={furColor} />

      {/* スラッと元気な白ウサギの体 */}
      <ellipse cx="130" cy="170" rx="42" ry="38" fill={furColor} />

      {/* 首元のオレンジの襟カラー */}
      <path d="M110 132 L130 148 L150 132 L142 124 L130 132 L118 124 Z" fill={orangeAccent} />

      {/* ★ キック力抜群の後ろ足＆オレンジの炎パッドソール ★ */}
      <rect x="96" y="184" width="22" height="32" rx="9" fill={furColor} />
      <rect x="142" y="184" width="22" height="32" rx="9" fill={furColor} />
      <ellipse cx="107" cy="214" rx="14" ry="7" fill={orangeAccent} />
      <ellipse cx="153" cy="214" rx="14" ry="7" fill={orangeAccent} />
      {!silhouette && (
        <g fill={yellowAccent} stroke="none">
          <circle cx="107" cy="214" r="3.5" />
          <circle cx="153" cy="214" r="3.5" />
        </g>
      )}

      {/* まあるい元気なウサギ頭部 */}
      <circle cx="130" cy="98" r="38" fill={furColor} />

      {/* ★ 長い白ウサギ耳＆オレンジの耳先＆黄色い毛束 ★ */}
      <polygon points="98,82 72,12 114,64" fill={furColor} />
      <polygon points="85,38 72,12 96,28" fill={orangeAccent} />
      <polygon points="90,52 82,28 102,44" fill={yellowAccent} />

      <polygon points="162,82 188,12 146,64" fill={furColor} />
      <polygon points="175,38 188,12 164,28" fill={orangeAccent} />
      <polygon points="170,52 178,28 158,44" fill={yellowAccent} />

      {/* ★ 鼻の上のトレードマーク「黄色いバンドエイドパッチ」 ★ */}
      <rect
        x="116"
        y="98"
        width="28"
        height="12"
        rx="4"
        transform="rotate(-5 130 104)"
        fill={yellowAccent}
        stroke={outline}
        strokeWidth="2.5"
      />

      {/* くりくり大きな瞳＆元気いっぱいの前歯スマイル */}
      {!silhouette && (
        <g>
          {/* 赤みがかった大きな瞳 */}
          <ellipse cx="112" cy="92" rx="9" ry="12" fill="#78350f" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="112" cy="92" rx="5" ry="8" fill="#ea580c" stroke="none" />
          <circle cx="110" cy="88" r="3.5" fill="#ffffff" stroke="none" />

          <ellipse cx="148" cy="92" rx="9" ry="12" fill="#78350f" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="148" cy="92" rx="5" ry="8" fill="#ea580c" stroke="none" />
          <circle cx="146" cy="88" r="3.5" fill="#ffffff" stroke="none" />

          {/* 前歯がチャームポイントの口 */}
          <path d="M122 114 Q130 124, 138 114 Z" fill="#f43f5e" stroke="#0f172a" strokeWidth="2" />
          <rect x="127" y="114" width="6" height="5" rx="1" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
        </g>
      )}
    </g>
  );
}

/** No.39 ゲッコウガ (神出鬼没の水流ニンジャ・ケロマツ ➔ ゲコガシラ ➔ サトシゲッコウガ) */
function GreninjaSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const blueNinja = silhouette ? primary : '#1d4ed8';
  const yellowChest = silhouette ? secondary : '#fef08a';
  const pinkScarf = silhouette ? secondary : '#f43f5e';
  const shurikenColor = silhouette ? secondary : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* ★ 背中に背負う巨大な「水手裏剣 (GIANT WATER SHURIKEN)」 ★ */}
      <polygon
        points="130,42 146,88 192,104 146,120 130,166 114,120 68,104 114,88"
        fill={shurikenColor}
      />
      {!silhouette && (
        <circle cx="130" cy="104" r="10" fill="#ffffff" stroke={shurikenColor} strokeWidth="3" />
      )}

      {/* スラリとしなやかなニンジャ脚部 */}
      <ellipse cx="98" cy="190" rx="18" ry="24" fill={blueNinja} />
      <ellipse cx="162" cy="190" rx="18" ry="24" fill={blueNinja} />
      {/* 白い関節水玉ウェビング */}
      <circle cx="86" cy="182" r="7" fill={silhouette ? secondary : '#ffffff'} />
      <circle cx="174" cy="182" r="7" fill={silhouette ? secondary : '#ffffff'} />

      {/* 逆三角形の青い胴体＆黄色い胸当て */}
      <polygon points="108,135 152,135 142,176 118,176" fill={blueNinja} />
      <polygon points="116,135 144,135 138,162 122,162" fill={yellowChest} stroke="none" />

      {/* ★ 首に巻き付けたピンクの舌マフラー (TONGUE SCARF) ★ */}
      <ellipse cx="130" cy="128" rx="36" ry="16" fill={pinkScarf} />
      <path d="M156 130 Q188 145, 195 180 Q178 175, 150 142 Z" fill={pinkScarf} />

      {/* ★ ニンジャ頭部＆左右に張り出す大きな頭ビレ ★ */}
      <polygon points="102,112 58,82 110,88" fill={blueNinja} />
      <polygon points="158,112 202,82 150,88" fill={blueNinja} />
      <polygon points="110,88 130,62 150,88 142,118 118,118" fill={blueNinja} />

      {/* 鋭いニンジャEYE */}
      {!silhouette && (
        <g>
          <polygon points="110,92 124,94 114,102" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
          <polygon points="150,92 136,94 146,102" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
          <circle cx="116" cy="95" r="2" fill="#ffffff" stroke="none" />
          <circle cx="144" cy="95" r="2" fill="#ffffff" stroke="none" />
        </g>
      )}
    </g>
  );
}

/** No.40 ポッチャマ (プライド高き水のペンギン・ポッチャマ ➔ ポッタイシ ➔ エンペルト) */
function PiplupSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const lightBlue = silhouette ? primary : '#38bdf8';
  const navyBlue = silhouette ? secondary : '#0369a1';
  const yellowBeak = silhouette ? secondary : '#facc15';

  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* まあるい水色のペンギン胴体 */}
      <ellipse cx="130" cy="168" rx="48" ry="42" fill={lightBlue} />

      {/* 背中の濃い青いマント／羽 */}
      <path d="M85 140 Q62 165, 75 195 Q88 175, 95 150 Z" fill={navyBlue} />
      <path d="M175 140 Q198 165, 185 195 Q172 175, 165 150 Z" fill={navyBlue} />

      {/* 黄色いペンギンの足 */}
      <ellipse cx="110" cy="208" rx="14" ry="8" fill={yellowBeak} />
      <ellipse cx="150" cy="208" rx="14" ry="8" fill={yellowBeak} />

      {/* ★ 胸の2つの白いボタンスポット (TWO WHITE CHEST BUTTONS) ★ */}
      {!silhouette ? (
        <g fill="#ffffff" stroke={navyBlue} strokeWidth="2.5">
          <circle cx="118" cy="165" r="7" />
          <circle cx="142" cy="165" r="7" />
        </g>
      ) : (
        <g fill={secondary}>
          <circle cx="118" cy="165" r="7" />
          <circle cx="142" cy="165" r="7" />
        </g>
      )}

      {/* まあるく大きな頭部 */}
      <circle cx="130" cy="98" r="40" fill={lightBlue} />

      {/* 頭の上の濃い青いクラウンキャップ模様 */}
      <path d="M92 92 C92 62, 168 62, 168 92 C152 82, 130 92, 130 92 C130 92, 108 82, 92 92 Z" fill={navyBlue} />

      {/* ★ 黄色い小さなくちばし (YELLOW BEAK) ★ */}
      <polygon points="122,102 138,102 130,118" fill={yellowBeak} />

      {/* つぶらで誇り高き大きな瞳 */}
      {!silhouette && (
        <g>
          <ellipse cx="110" cy="92" rx="8" ry="12" fill="#082f49" stroke="#0f172a" strokeWidth="2" />
          <circle cx="108" cy="88" r="3.5" fill="#ffffff" stroke="none" />

          <ellipse cx="150" cy="92" rx="8" ry="12" fill="#082f49" stroke="#0f172a" strokeWidth="2" />
          <circle cx="148" cy="88" r="3.5" fill="#ffffff" stroke="none" />

          {/* 自信満々なピンクのほっぺ */}
          <ellipse cx="96" cy="104" rx="6" ry="4" fill="#fb7185" stroke="none" opacity="0.75" />
          <ellipse cx="164" cy="104" rx="6" ry="4" fill="#fb7185" stroke="none" opacity="0.75" />
        </g>
      )}
    </g>
  );
}

/** No.41 ルカリオ (あおき波導のオーラ戦士・リオル ➔ ルカリオ ➔ メガルカリオ) */
function LucarioSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const blueColor = silhouette ? primary : '#0284c7';
  const blackColor = silhouette ? secondary : '#0f172a';
  const creamColor = silhouette ? secondary : '#fef08a';
  const spikeColor = silhouette ? secondary : '#e2e8f0';

  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* しなやかな青いしっぽ */}
      <path d="M80 185 Q40 195, 32 155 Q55 162, 85 174 Z" fill={blueColor} />

      {/* ★ 4本の後ろ頭部のオーラセンサーリボン (AURA APPENDAGES) ★ */}
      <path d="M96 85 C65 95, 52 135, 62 165 C68 140, 80 110, 102 95 Z" fill={blackColor} />
      <path d="M92 90 C55 110, 48 150, 52 180 C60 152, 75 125, 96 100 Z" fill={blackColor} />
      <path d="M164 85 C195 95, 208 135, 198 165 C192 140, 180 110, 158 95 Z" fill={blackColor} />
      <path d="M168 90 C205 110, 212 150, 208 180 C200 152, 185 125, 164 100 Z" fill={blackColor} />

      {/* 青いもも＆黒い脚部 */}
      <ellipse cx="100" cy="188" rx="20" ry="16" fill={blueColor} />
      <ellipse cx="160" cy="188" rx="20" ry="16" fill={blueColor} />
      <rect x="94" y="194" width="16" height="28" rx="6" fill={blackColor} />
      <rect x="150" y="194" width="16" height="28" rx="6" fill={blackColor} />

      {/* 黒い腰バンド */}
      <ellipse cx="130" cy="172" rx="42" ry="14" fill={blackColor} />

      {/* ★ クリーム色のモフモフ胸部 ＆ 胸元の輝くシルバースパイク ★ */}
      <ellipse cx="130" cy="148" rx="34" ry="24" fill={creamColor} />
      <polygon points="130,132 124,148 136,148" fill={spikeColor} />

      {/* 前脚の黒い腕＆手の甲の白いスパイク */}
      <path d="M96 142 L72 165 L84 172 L105 152 Z" fill={blackColor} />
      <polygon points="70,162 62,158 68,170" fill={spikeColor} />
      <path d="M164 142 L188 165 L176 172 L155 152 Z" fill={blackColor} />
      <polygon points="190,162 198,158 192,170" fill={spikeColor} />

      {/* ★ 両手の間に浮かぶ青く輝く「波導弾 (AURA SPHERE)」 ★ */}
      {!silhouette && (
        <g>
          <circle cx="130" cy="175" r="18" fill="#38bdf8" opacity="0.4" stroke="none" />
          <circle cx="130" cy="175" r="12" fill="#0284c7" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="130" cy="175" r="6" fill="#ffffff" stroke="none" />
          {/* バチバチオーラスパーク */}
          <path d="M120 168 L126 175 L122 182" fill="none" stroke="#fde047" strokeWidth="2" />
          <path d="M140 168 L134 175 L138 182" fill="none" stroke="#fde047" strokeWidth="2" />
        </g>
      )}

      {/* ★ ルカリオの精悍なジャッカル頭部＆黒マスク ★ */}
      <polygon points="104,75 80,18 118,55" fill={blueColor} />
      <polygon points="156,75 180,18 142,55" fill={blueColor} />
      <circle cx="130" cy="85" r="32" fill={blueColor} />
      {/* 目のまわりの黒いアイマスク模様 */}
      <polygon points="102,75 158,75 168,95 130,105 92,95" fill={blackColor} />

      {/* 誇り高きルビーレッドの瞳 */}
      {!silhouette && (
        <g>
          <polygon points="108,82 122,86 112,94" fill="#ef4444" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="114" cy="86" r="2" fill="#ffffff" stroke="none" />
          <polygon points="152,82 138,86 148,94" fill="#ef4444" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="146" cy="86" r="2" fill="#ffffff" stroke="none" />
        </g>
      )}
    </g>
  );
}

/** No.42 ミライドン (未来から来た伝説の雷竜・ちびミライドン ➔ ミライドン ➔ アルティメットミライドン) */
function MiraidonSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const violetBody = silhouette ? primary : '#4f46e5';
  const darkIndigo = silhouette ? secondary : '#312e81';
  const electricCyan = silhouette ? secondary : '#38bdf8';
  const lightningYellow = silhouette ? secondary : '#fde047';
  const silverArmor = silhouette ? secondary : '#e2e8f0';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ 背後のジェットスラスター尾＆青白く光るプラズマ噴射 ★ */}
      <path
        d="M135 178 Q185 195, 215 160 Q225 145, 218 135 Q195 155, 145 168 Z"
        fill={violetBody}
      />
      {/* 尾先のサイバージェットノズル */}
      <rect x="210" y="132" width="16" height="24" rx="4" transform="rotate(-30 218 144)" fill={darkIndigo} />
      {!silhouette ? (
        <g stroke="none">
          {/* 青と黄色のプラズマジェット炎 */}
          <polygon points="228,138 255,120 236,152 248,158" fill={electricCyan} opacity="0.85" />
          <polygon points="226,142 245,130 232,150" fill={lightningYellow} />
          {/* 稲妻スパーク */}
          <polygon points="215,115 224,122 220,128 230,126 222,136" fill={lightningYellow} />
        </g>
      ) : (
        <polygon points="228,138 250,124 236,152" fill={secondary} />
      )}

      {/* 背中のエアロダイナミック・サイバーウィング（青く光るエネルギー翼） */}
      <polygon points="108,125 55,75 88,95 62,55 115,100" fill={violetBody} />
      <polygon points="152,118 205,68 172,90 198,48 145,95" fill={violetBody} />
      {!silhouette && (
        <g stroke={electricCyan} strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M58 76 L86 95 L64 57" />
          <path d="M202 70 L174 90 L195 50" />
        </g>
      )}

      {/* スラリと伸びる未来サイバードラゴンの胴体 */}
      <ellipse cx="130" cy="165" rx="46" ry="40" fill={violetBody} />
      {/* メタリックシルバーの腹部装甲 */}
      <path
        d="M115 140 Q130 148, 145 140 L140 188 Q130 194, 120 188 Z"
        fill={darkIndigo}
      />

      {/* ★ 胸の象徴「ハドロンエンジン・ジェットタービン (HADRON ENGINE TURBINE)」 ★ */}
      <circle cx="130" cy="154" r="22" fill={darkIndigo} stroke={silhouette ? secondary : electricCyan} strokeWidth="3.5" />
      <circle cx="130" cy="154" r="16" fill="#1e1b4b" stroke="none" />
      {/* タービンの回転ブレード */}
      {!silhouette ? (
        <g fill={electricCyan}>
          <polygon points="130,140 134,152 130,154 126,152" />
          <polygon points="144,154 132,158 130,154 132,150" />
          <polygon points="130,168 126,156 130,154 134,156" />
          <polygon points="116,154 128,150 130,154 128,158" />
          {/* コアの超高輝度プラズマ発電球 */}
          <circle cx="130" cy="154" r="8" fill={lightningYellow} stroke="#ffffff" strokeWidth="2" />
          <circle cx="130" cy="154" r="4" fill="#ffffff" stroke="none" />
        </g>
      ) : (
        <circle cx="130" cy="154" r="9" fill={secondary} />
      )}

      {/* 強靭でしなやかなサイバードラゴン脚部＆シルバーの鉤爪 */}
      <rect x="85" y="185" width="22" height="34" rx="8" fill={violetBody} />
      <rect x="153" y="185" width="22" height="34" rx="8" fill={violetBody} />
      <polygon points="82,222 88,212 94,222" fill={silverArmor} />
      <polygon points="94,222 100,212 106,222" fill={silverArmor} />
      <polygon points="150,222 156,212 162,222" fill={silverArmor} />
      <polygon points="162,222 168,212 174,222" fill={silverArmor} />

      {/* 首のネオンブルー発光ライン */}
      <path d="M118 135 Q115 100, 122 75 L138 75 Q145 100, 142 135 Z" fill={violetBody} />
      {!silhouette && (
        <g stroke={electricCyan} strokeWidth="2.5" fill="none" opacity="0.9">
          <line x1="122" y1="92" x2="138" y2="92" />
          <line x1="120" y1="108" x2="140" y2="108" />
          <line x1="118" y1="124" x2="142" y2="124" />
        </g>
      )}

      {/* ★ 精悍なサイバードラゴンヘッド (CYBER DRAGON HEAD) ★ */}
      <polygon points="112,85 148,85 140,60 120,60" fill={violetBody} />
      <ellipse cx="130" cy="78" rx="26" ry="20" fill={violetBody} />
      {/* 前方に突き出す鋭いサイバーノズル口元 */}
      <polygon points="120,78 140,78 134,92 126,92" fill={darkIndigo} />

      {/* ★ ミライドン最大のトレードマーク「後方へ伸びる巨大な稲妻型アンテナ角」 ★ */}
      {/* 左角：ジグザグのイナズマホーン */}
      <polygon points="118,65 72,28 88,48 58,16 102,48" fill={electricCyan} />
      <polygon points="112,62 82,36 94,48 76,26 102,48" fill={lightningYellow} />
      {/* 右角：ジグザグのイナズマホーン */}
      <polygon points="142,65 188,28 172,48 202,16 158,48" fill={electricCyan} />
      <polygon points="148,62 178,36 166,48 184,26 158,48" fill={lightningYellow} />

      {/* ★ デジタルネオンバイザーの瞳 (CYBER DIGITAL VISOR EYES) ★ */}
      {!silhouette ? (
        <g>
          {/* 青く光るデジタルアイ */}
          <polygon points="112,74 124,76 116,84" fill={electricCyan} stroke="#0f172a" strokeWidth="1.5" />
          <rect x="114" y="76" width="6" height="4" fill="#ffffff" rx="1" stroke="none" />
          <polygon points="148,74 136,76 144,84" fill={electricCyan} stroke="#0f172a" strokeWidth="1.5" />
          <rect x="140" y="76" width="6" height="4" fill="#ffffff" rx="1" stroke="none" />
          {/* 額のネオンシンボル */}
          <circle cx="130" cy="68" r="3.5" fill={lightningYellow} stroke="#ffffff" strokeWidth="1.5" />
        </g>
      ) : (
        <g fill={secondary}>
          <polygon points="112,74 124,76 116,84" />
          <polygon points="148,74 136,76 144,84" />
        </g>
      )}

      {/* 前脚のサイバークロー */}
      <path d="M102 142 L84 158 L92 166 L108 152 Z" fill={violetBody} />
      <polygon points="80,160 74,156 78,168" fill={silverArmor} />
      <path d="M158 142 L176 158 L168 166 L152 152 Z" fill={violetBody} />
      <polygon points="180,160 186,156 182,168" fill={silverArmor} />
    </g>
  );
}

/** No.43 イーブイ (可能性無限のもふもふ進化獣・イーブイ ➔ ニンフィア ➔ レインボーイーブイキング) */
function EeveeSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const coatColor = silhouette ? primary : '#92400e';
  const ruffColor = silhouette ? secondary : '#fef3c7';
  const darkBrown = silhouette ? secondary : '#78350f';

  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* ★ 大きくふさふさした茶色＆クリーム先のしっぽ ★ */}
      <path
        d="M85 165 C35 175, 15 125, 30 85 C45 55, 85 75, 65 110 C85 98, 105 112, 95 142 Z"
        fill={coatColor}
      />
      <path
        d="M45 78 C65 65, 82 85, 65 110 C78 100, 92 110, 85 130 C65 135, 45 105, 45 78 Z"
        fill={ruffColor}
        stroke="none"
      />

      {/* お行儀よく座るかわいい身体 */}
      <ellipse cx="130" cy="172" rx="42" ry="36" fill={coatColor} />

      {/* ★ イーブイ名物「首回りのモフモフ大きなクリーム襟巻き」 (GIANT CREAM RUFF) ★ */}
      <path
        d="M94 135 C80 165, 110 178, 130 178 C150 178, 180 165, 166 135 C178 145, 158 155, 150 148 C144 158, 130 156, 130 156 C130 156, 116 158, 110 148 C102 155, 82 145, 94 135 Z"
        fill={ruffColor}
      />

      {/* まあるい前足 */}
      <rect x="108" y="186" width="16" height="24" rx="8" fill={coatColor} />
      <rect x="136" y="186" width="16" height="24" rx="8" fill={coatColor} />

      {/* 愛くるしいまんまる頭部 */}
      <circle cx="130" cy="98" r="38" fill={coatColor} />

      {/* ★ 長く大きなキツネ/ウサギ耳 ★ */}
      <polygon points="98,82 58,16 115,62" fill={coatColor} />
      <polygon points="98,78 70,30 108,64" fill={darkBrown} />
      <polygon points="162,82 202,16 145,62" fill={coatColor} />
      <polygon points="162,78 190,30 152,64" fill={darkBrown} />

      {/* 頭の上のちっちゃな3本毛束 */}
      <polygon points="130,55 125,44 135,44" fill={coatColor} />
      <polygon points="122,58 116,48 126,50" fill={coatColor} />
      <polygon points="138,58 144,48 134,50" fill={coatColor} />

      {/* ★ 進化の可能性を象徴するキラキラ虹の星 ★ */}
      {!silhouette && (
        <polygon
          points="180,48 184,56 193,58 186,64 188,73 180,68 172,73 174,64 167,58 176,56"
          fill="#fde047"
          stroke="#f59e0b"
          strokeWidth="1.5"
        />
      )}

      {/* 吸い込まれそうに大きくて可愛い茶色の瞳 */}
      {!silhouette && (
        <g>
          <ellipse cx="112" cy="96" rx="9" ry="13" fill="#451a03" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="112" cy="96" rx="5" ry="8" fill="#92400e" stroke="none" />
          <circle cx="110" cy="91" r="3.5" fill="#ffffff" stroke="none" />
          <circle cx="114" cy="102" r="1.5" fill="#ffffff" stroke="none" />

          <ellipse cx="148" cy="96" rx="9" ry="13" fill="#451a03" stroke="#0f172a" strokeWidth="2" />
          <ellipse cx="148" cy="96" rx="5" ry="8" fill="#92400e" stroke="none" />
          <circle cx="146" cy="91" r="3.5" fill="#ffffff" stroke="none" />
          <circle cx="150" cy="102" r="1.5" fill="#ffffff" stroke="none" />

          {/* ちっちゃな黒鼻とにっこりキャットマウス */}
          <polygon points="130,105 127,108 133,108" fill="#0f172a" stroke="none" />
          <path d="M124 112 Q130 117, 136 112" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

/** No.44 フシギダネ (背中にタネをもつ不思議恐竜・フシギダネ ➔ フシギソウ ➔ メガフシギバナ) */
function BulbasaurSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const bodyColor = silhouette ? primary : '#2dd4bf';
  const bulbColor = silhouette ? secondary : '#15803d';
  const spotColor = silhouette ? secondary : '#0f766e';
  const petalTip = silhouette ? secondary : '#f43f5e';

  return (
    <g stroke={outline} strokeWidth="4" strokeLinejoin="round">
      {/* ★ 背中に背負った大きな植物のタネ球根 (PLANT BULB) ★ */}
      <path
        d="M130 90 C85 85, 78 140, 95 165 C115 178, 145 178, 165 165 C182 140, 175 85, 130 90 Z"
        fill={bulbColor}
      />
      {/* 球根の先のピンクのつぼみ花弁 */}
      <polygon points="130,80 124,96 136,96" fill={petalTip} />
      <polygon points="120,86 116,102 128,100" fill={petalTip} />
      <polygon points="140,86 144,102 132,100" fill={petalTip} />

      {/* どっしりした四つ足恐竜ボディ */}
      <ellipse cx="130" cy="174" rx="52" ry="36" fill={bodyColor} />

      {/* からだの緑の斑点模様 */}
      {!silhouette && (
        <g fill={spotColor} stroke="none">
          <polygon points="98,155 106,150 110,160 102,165" />
          <polygon points="148,155 158,150 162,160 152,166" />
          <polygon points="125,178 135,174 138,182 128,185" />
        </g>
      )}

      {/* 4本の足と白いツメ */}
      <rect x="85" y="194" width="22" height="25" rx="7" fill={bodyColor} />
      <rect x="153" y="194" width="22" height="25" rx="7" fill={bodyColor} />
      <polygon points="82,218 86,212 90,218" fill="#ffffff" />
      <polygon points="90,218 94,212 98,218" fill="#ffffff" />
      <polygon points="150,218 154,212 158,218" fill="#ffffff" />
      <polygon points="158,218 162,212 166,218" fill="#ffffff" />

      {/* まあるい頭部＆とがった耳 */}
      <polygon points="102,74 85,50 115,65" fill={bodyColor} />
      <polygon points="158,74 175,50 145,65" fill={bodyColor} />
      <ellipse cx="130" cy="98" rx="38" ry="32" fill={bodyColor} />

      {/* 赤い大きな瞳とにっこり笑顔＆2本の小さな牙 */}
      {!silhouette && (
        <g>
          <polygon points="110,88 122,86 116,98" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
          <circle cx="114" cy="90" r="2.5" fill="#ffffff" stroke="none" />

          <polygon points="150,88 138,86 144,98" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
          <circle cx="146" cy="90" r="2.5" fill="#ffffff" stroke="none" />

          {/* にっかり笑った口とちっちゃな牙 */}
          <path d="M116 112 Q130 124, 144 112" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="118,112 121,118 124,112" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
          <polygon points="136,112 139,118 142,112" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
        </g>
      )}
    </g>
  );
}

/* ==========================================================================
   ⭐ じょうくん大興奮！大人気ポケモン・スーパースター追加 4体 (No.45〜48)
   ========================================================================== */

/** No.45 コライドン (古代の熱血炎竜・巨大胸タイヤ・鮮やかな羽毛トサカ・強靭な四肢) */
function KoraidonSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const redBody = silhouette ? primary : '#dc2626';
  const darkRed = silhouette ? secondary : '#991b1b';
  const chestTire = silhouette ? secondary : '#1f2937';
  const orangeTread = silhouette ? secondary : '#f97316';
  const whiteFeather = silhouette ? secondary : '#f8fafc';
  const cyanCrest = silhouette ? secondary : '#06b6d4';
  const pinkCrest = silhouette ? secondary : '#ec4899';
  const yellowSpike = silhouette ? secondary : '#facc15';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 豪快なしっぽ＆白羽毛プルーム */}
      <path d="M80 180 Q35 195, 20 155 Q40 145, 85 160 Z" fill={redBody} />
      <path d="M22 155 Q5 135, 12 110 Q28 130, 32 150 Z" fill={whiteFeather} />
      <path d="M16 135 Q2 115, 15 95 Q25 115, 28 135 Z" fill={pinkCrest} />

      {/* 強靭な後ろ足 */}
      <path d="M60 165 Q45 190, 50 215 L72 215 Q68 185, 82 170 Z" fill={darkRed} />
      <polygon points="46,215 42,225 50,223" fill="#ffffff" />
      <polygon points="54,215 54,226 60,223" fill="#ffffff" />
      <polygon points="64,215 68,225 72,221" fill="#ffffff" />

      <path d="M178 165 Q195 190, 190 215 L168 215 Q172 185, 158 170 Z" fill={darkRed} />
      <polygon points="188,215 192,225 184,223" fill="#ffffff" />
      <polygon points="180,215 180,226 174,223" fill="#ffffff" />
      <polygon points="170,215 166,225 162,221" fill="#ffffff" />

      {/* 胴体 */}
      <ellipse cx="130" cy="155" rx="38" ry="42" fill={redBody} />

      {/* コライドンの象徴：胸の巨大タイヤ喉袋 */}
      <circle cx="130" cy="156" r="30" fill={chestTire} />
      <circle cx="130" cy="156" r="24" fill={darkRed} />
      {/* タイヤのトレッドパターン（突起） */}
      <rect x="126" y="126" width="8" height="6" rx="2" fill={orangeTread} />
      <rect x="126" y="180" width="8" height="6" rx="2" fill={orangeTread} />
      <rect x="100" y="152" width="6" height="8" rx="2" fill={orangeTread} />
      <rect x="154" y="152" width="6" height="8" rx="2" fill={orangeTread} />
      <rect x="108" y="134" width="7" height="7" rx="2" transform="rotate(45 111 137)" fill={orangeTread} />
      <rect x="145" y="134" width="7" height="7" rx="2" transform="rotate(-45 148 137)" fill={orangeTread} />
      <rect x="108" y="171" width="7" height="7" rx="2" transform="rotate(-45 111 174)" fill={orangeTread} />
      <rect x="145" y="171" width="7" height="7" rx="2" transform="rotate(45 148 174)" fill={orangeTread} />
      {/* ホイール中央ハブ */}
      <circle cx="130" cy="156" r="14" fill={orangeTread} />
      <circle cx="130" cy="156" r="7" fill={chestTire} />

      {/* 肩の白い羽毛装飾 */}
      <path d="M85 125 C70 120, 68 140, 80 148 C88 144, 92 132, 85 125 Z" fill={whiteFeather} />
      <path d="M175 125 C190 120, 192 140, 180 148 C172 144, 168 132, 175 125 Z" fill={whiteFeather} />

      {/* 前腕（力強い腕と白爪） */}
      <path d="M92 138 L65 155 L75 170 L100 152 Z" fill={redBody} />
      <polygon points="62,152 50,150 56,160" fill="#ffffff" />
      <polygon points="66,162 55,165 64,172" fill="#ffffff" />

      <path d="M168 138 L195 155 L185 170 L160 152 Z" fill={redBody} />
      <polygon points="198,152 210,150 204,160" fill="#ffffff" />
      <polygon points="194,162 205,165 196,172" fill="#ffffff" />

      {/* ★ コライドンの頭部と巨大な羽毛トサカ ★ */}
      {/* 後頭部へ広がる鮮やかなトサカ羽毛 */}
      <path d="M105 75 Q45 40, 25 20 Q55 35, 95 62 Z" fill={cyanCrest} />
      <path d="M110 70 Q60 25, 45 5 Q72 25, 102 55 Z" fill={pinkCrest} />
      <path d="M115 65 Q80 15, 75 0 Q95 20, 112 50 Z" fill={yellowSpike} />

      <path d="M155 75 Q215 40, 235 20 Q205 35, 165 62 Z" fill={cyanCrest} />
      <path d="M150 70 Q200 25, 215 5 Q188 25, 158 55 Z" fill={pinkCrest} />
      <path d="M145 65 Q180 15, 185 0 Q165 20, 148 50 Z" fill={yellowSpike} />

      {/* 竜の頭部輪郭 */}
      <path d="M102 85 Q130 60, 158 85 Q165 110, 130 118 Q95 110, 102 85 Z" fill={redBody} />
      <path d="M112 88 L130 75 L148 88 L130 96 Z" fill={darkRed} />

      {/* 眉間の触覚アンテナ */}
      <line x1="120" y1="72" x2="110" y2="48" stroke={yellowSpike} strokeWidth="4" strokeLinecap="round" />
      <line x1="140" y1="72" x2="150" y2="48" stroke={yellowSpike} strokeWidth="4" strokeLinecap="round" />
      <circle cx="110" cy="48" r="4" fill={pinkCrest} />
      <circle cx="150" cy="48" r="4" fill={pinkCrest} />

      {/* 精悍な古代竜の眼 */}
      <polygon points="112,85 125,82 122,94 110,92" fill="#facc15" stroke="#000000" strokeWidth="1.5" />
      <circle cx="118" cy="88" r="3.5" fill="#dc2626" />
      <circle cx="118" cy="88" r="1.8" fill="#000000" />
      <circle cx="120" cy="86" r="1" fill="#ffffff" />

      <polygon points="148,85 135,82 138,94 150,92" fill="#facc15" stroke="#000000" strokeWidth="1.5" />
      <circle cx="142" cy="88" r="3.5" fill="#dc2626" />
      <circle cx="142" cy="88" r="1.8" fill="#000000" />
      <circle cx="144" cy="86" r="1" fill="#ffffff" />

      {/* 鼻先の牙＆精悍な口元 */}
      <polygon points="120,114 124,122 126,114" fill="#ffffff" />
      <polygon points="140,114 136,122 134,114" fill="#ffffff" />
    </g>
  );
}

/** No.46 ギャラドス (怒りの海竜・巨大な咆哮口・3叉の冠王冠・蛇行する長大な蛇胴・長いヒゲ) */
function GyaradosSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const blueBody = silhouette ? primary : '#0284c7';
  const darkBlue = silhouette ? secondary : '#0369a1';
  const bellyYellow = silhouette ? secondary : '#fef08a';
  const mouthRed = silhouette ? secondary : '#991b1b';
  const finWhite = silhouette ? secondary : '#f8fafc';
  const crestColor = silhouette ? secondary : '#0c4a6e';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ 大波を切り裂く蛇行胴体 ★ */}
      {/* 尾ヒレ (3裂の大きな白ヒレ) */}
      <polygon points="35,215 10,230 25,205 8,185 32,198 38,180 48,205" fill={finWhite} />

      {/* 蛇行する胴体セグメント */}
      <path d="M40 205 Q65 220, 95 195 Q105 175, 85 160 Q60 170, 40 205 Z" fill={blueBody} />
      <path d="M85 165 Q120 145, 135 175 Q150 205, 180 185 Q190 160, 165 140 Q130 135, 85 165 Z" fill={blueBody} />
      <path d="M155 145 Q175 110, 155 85 Q130 75, 120 100 Q130 125, 155 145 Z" fill={blueBody} />

      {/* クリーム色の腹部蛇腹プレート */}
      <path d="M52 208 Q70 216, 88 198" fill="none" stroke={bellyYellow} strokeWidth="7" strokeLinecap="round" />
      <path d="M98 175 Q125 165, 142 188" fill="none" stroke={bellyYellow} strokeWidth="8" strokeLinecap="round" />
      <path d="M150 190 Q170 185, 175 170" fill="none" stroke={bellyYellow} strokeWidth="7" strokeLinecap="round" />

      {/* 背中の白いトゲトゲ背ビレ */}
      <polygon points="50,185 58,160 68,180" fill={finWhite} />
      <polygon points="80,150 90,125 102,148" fill={finWhite} />
      <polygon points="120,128 135,105 144,130" fill={finWhite} />
      <polygon points="152,110 175,95 168,122" fill={finWhite} />

      {/* ★ ギャラドスの巨大な咆哮頭部 ★ */}
      <path d="M105 80 Q140 45, 175 75 Q195 110, 165 130 Q120 135, 105 80 Z" fill={blueBody} />

      {/* 3本角のダークブルー冠王冠 (Trident Crest) */}
      <polygon points="125,58 108,18 130,38 145,10 160,38 182,18 165,58" fill={crestColor} />
      <polygon points="135,55 145,22 155,55" fill={darkBlue} />

      {/* 威嚇する大口 (真っ赤な口内と鋭い歯) */}
      <ellipse cx="140" cy="105" rx="26" ry="18" fill={mouthRed} />
      <path d="M115 105 Q140 125, 165 105" fill="none" stroke={blueBody} strokeWidth="6" strokeLinecap="round" />
      {/* 鋭い牙（上下） */}
      <polygon points="122,96 126,104 130,96" fill="#ffffff" />
      <polygon points="134,94 138,103 142,94" fill="#ffffff" />
      <polygon points="146,94 150,103 154,94" fill="#ffffff" />
      <polygon points="126,112 130,105 134,112" fill="#ffffff" />
      <polygon points="138,114 142,106 146,114" fill="#ffffff" />
      <polygon points="150,112 154,105 158,112" fill="#ffffff" />

      {/* 左右の長大な白いヒゲ */}
      <path d="M115 100 Q80 115, 65 145 Q80 135, 110 110" fill={finWhite} />
      <path d="M165 100 Q200 115, 215 145 Q200 135, 170 110" fill={finWhite} />

      {/* 怒りの三角白眼＆黒瞳 */}
      <polygon points="120,74 136,70 134,84 118,82" fill="#ffffff" stroke="#000000" strokeWidth="2" />
      <polygon points="126,75 132,73 131,81 125,80" fill="#000000" />
      <circle cx="127" cy="76" r="1.5" fill="#ffffff" />

      <polygon points="160,74 144,70 146,84 162,82" fill="#ffffff" stroke="#000000" strokeWidth="2" />
      <polygon points="154,75 148,73 149,81 155,80" fill="#000000" />
      <circle cx="153" cy="76" r="1.5" fill="#ffffff" />

      {/* 激しい水しぶき */}
      {!silhouette && (
        <g fill="#38bdf8" opacity="0.8">
          <circle cx="35" cy="175" r="4" />
          <circle cx="48" cy="155" r="3" />
          <circle cx="195" cy="180" r="4.5" />
          <circle cx="215" cy="165" r="3.5" />
        </g>
      )}
    </g>
  );
}

/** No.47 レックウザ (天空のオゾン緑竜・幾何学リング文様・黒赤フィン角・雷光オーラ) */
function RayquazaSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const greenBody = silhouette ? primary : '#16a34a';
  const darkGreen = silhouette ? secondary : '#14532d';
  const ringYellow = silhouette ? secondary : '#facc15';
  const finRed = silhouette ? secondary : '#ef4444';
  const finBlack = silhouette ? secondary : '#0f172a';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ 大空を翔ける緑の竜胴ループ ★ */}
      {/* 尾部のフィン */}
      <polygon points="45,215 15,225 32,200 12,185 40,195" fill={darkGreen} />
      <polygon points="18,220 28,205 20,195" fill={finRed} />

      {/* 胴体のうねりループ */}
      <path d="M42 200 Q80 230, 130 205 Q175 180, 195 135 Q180 115, 160 135 Q140 160, 105 175 Q60 185, 42 200 Z" fill={greenBody} />
      <path d="M175 125 Q165 95, 140 85 Q115 95, 125 125 Q140 145, 175 125 Z" fill={greenBody} />

      {/* 胴体の象徴的な黄色い円環リング文様 (Rune Rings) */}
      <circle cx="65" cy="195" r="11" fill="none" stroke={ringYellow} strokeWidth="4.5" />
      <circle cx="105" cy="192" r="12" fill="none" stroke={ringYellow} strokeWidth="4.5" />
      <circle cx="150" cy="175" r="12" fill="none" stroke={ringYellow} strokeWidth="4.5" />
      <circle cx="180" cy="142" r="11" fill="none" stroke={ringYellow} strokeWidth="4.5" />
      <circle cx="145" cy="115" r="10" fill="none" stroke={ringYellow} strokeWidth="4" />

      {/* 胴体側面の空気力学フィン (舵角) */}
      <polygon points="90,170 70,145 98,155" fill={finBlack} />
      <polygon points="78,152 70,145 88,152" fill={finRed} />
      <polygon points="160,160 185,150 168,175" fill={finBlack} />
      <polygon points="175,153 185,150 170,168" fill={finRed} />

      {/* 前脚（鋭い2本の小腕） */}
      <path d="M125 128 L100 138 L105 146 L130 135 Z" fill={greenBody} />
      <polygon points="98,138 90,142 98,145" fill="#ffffff" />
      <polygon points="102,146 95,150 104,152" fill="#ffffff" />

      <path d="M152 128 L175 138 L170 146 L148 135 Z" fill={greenBody} />
      <polygon points="176,138 184,142 176,145" fill="#ffffff" />
      <polygon points="172,146 179,150 170,152" fill="#ffffff" />

      {/* ★ レックウザの幾何学的ヘッド＆2対のロングホーン ★ */}
      {/* 後頭部の大型上部ホーン（黒と赤のアクセント） */}
      <polygon points="112,65 72,15 95,45 118,52" fill={finBlack} />
      <polygon points="75,20 88,38 78,32" fill={finRed} />

      <polygon points="148,65 188,15 165,45 142,52" fill={finBlack} />
      <polygon points="185,20 172,38 182,32" fill={finRed} />

      {/* 頬の下部ホーン */}
      <polygon points="105,78 68,68 95,85" fill={finBlack} />
      <polygon points="72,70 88,80 78,76" fill={finRed} />

      <polygon points="155,78 192,68 165,85" fill={finBlack} />
      <polygon points="188,70 172,80 182,76" fill={finRed} />

      {/* 竜頭メイン */}
      <polygon points="130,48 105,68 108,95 130,105 152,95 155,68" fill={greenBody} />
      <polygon points="130,58 116,72 118,90 130,96 142,90 144,72" fill={darkGreen} />

      {/* 黄色い眼＆黒の縁取り */}
      <circle cx="118" cy="76" r="6" fill="#facc15" stroke="#000000" strokeWidth="2" />
      <circle cx="118" cy="76" r="3" fill="#000000" />
      <circle cx="120" cy="74" r="1.2" fill="#ffffff" />

      <circle cx="142" cy="76" r="6" fill="#facc15" stroke="#000000" strokeWidth="2" />
      <circle cx="142" cy="76" r="3" fill="#000000" />
      <circle cx="144" cy="74" r="1.2" fill="#ffffff" />

      {/* 鋭い牙 */}
      <polygon points="120,95 124,103 127,95" fill="#ffffff" />
      <polygon points="140,95 136,103 133,95" fill="#ffffff" />

      {/* メガレックウザ風の黄金の光のリボンオーラ */}
      {!silhouette && (
        <g stroke="#fde047" strokeWidth="3" fill="none" opacity="0.85">
          <path d="M85 55 Q50 90, 30 140 Q45 120, 65 110" />
          <path d="M175 55 Q210 90, 230 140 Q215 120, 195 110" />
        </g>
      )}
    </g>
  );
}

/** No.48 ニャオハ (甘えんぼう草ねこ・大きな瞳・葉っぱの首輪・愛らしいピンクの鼻と肉球) */
function SprigatitoSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const mintFur = silhouette ? primary : '#86efac';
  const darkMint = silhouette ? secondary : '#4ade80';
  const leafGreen = silhouette ? secondary : '#16a34a';
  const innerEar = silhouette ? secondary : '#fbcfe8';
  const eyePink = silhouette ? secondary : '#ec4899';
  const nosePink = silhouette ? secondary : '#f43f5e';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ふわふわのしっぽ（立ち上がった葉っぱ状の尾） */}
      <path d="M165 175 Q215 170, 218 125 Q195 135, 172 165 Z" fill={mintFur} />
      <path d="M205 138 Q218 125, 210 115 Q198 128, 205 138 Z" fill={leafGreen} />

      {/* まあるい後ろ足 */}
      <ellipse cx="90" cy="185" rx="18" ry="16" fill={darkMint} />
      <ellipse cx="170" cy="185" rx="18" ry="16" fill={darkMint} />

      {/* 小さな前足 */}
      <path d="M108 170 L104 212 Q115 218, 122 212 L120 170 Z" fill={mintFur} />
      <path d="M138 170 L136 212 Q145 218, 154 212 L150 170 Z" fill={mintFur} />
      {/* 肉球ステッチ */}
      <circle cx="113" cy="210" r="2" fill={nosePink} stroke="none" />
      <circle cx="145" cy="210" r="2" fill={nosePink} stroke="none" />

      {/* まるっこい胴体 */}
      <ellipse cx="130" cy="165" rx="34" ry="30" fill={mintFur} />

      {/* ★ ニャオハの葉っぱの首輪 (Leaf Ruff Collar) ★ */}
      <path
        d="M130 135 L105 152 L116 134 L85 132 L112 120 L130 128 L148 120 L175 132 L144 134 L155 152 Z"
        fill={leafGreen}
      />

      {/* ★ 愛らしいニャオハの大きな顔 ★ */}
      {/* 大きな三角の猫耳 */}
      <polygon points="85,85 62,32 105,58" fill={mintFur} />
      <polygon points="82,78 68,42 98,60" fill={innerEar} />

      <polygon points="175,85 198,32 155,58" fill={mintFur} />
      <polygon points="178,78 192,42 162,60" fill={innerEar} />

      {/* ほっぺのふっくらした輪郭 */}
      <path d="M85 85 Q70 108, 92 128 Q130 138, 168 128 Q190 108, 175 85 Q130 68, 85 85 Z" fill={mintFur} />

      {/* 額から目の周りを飾る葉っぱ模様 (Leaf Mask Marking) */}
      <path
        d="M130 82 Q120 95, 102 96 Q115 115, 130 112 Q145 115, 158 96 Q140 95, 130 82 Z"
        fill={leafGreen}
      />
      <polygon points="130,72 124,84 136,84" fill={leafGreen} />

      {/* ★ じょうくんを魅了する大きなキラキラピンクの瞳 ★ */}
      {/* 左目 */}
      <ellipse cx="108" cy="102" rx="13" ry="16" fill={eyePink} stroke="#000000" strokeWidth="2.5" />
      <ellipse cx="108" cy="104" rx="9" ry="12" fill="#9d174d" stroke="none" />
      <circle cx="105" cy="97" r="5" fill="#ffffff" stroke="none" />
      <circle cx="112" cy="108" r="2.5" fill="#ffffff" stroke="none" />

      {/* 右目 */}
      <ellipse cx="152" cy="102" rx="13" ry="16" fill={eyePink} stroke="#000000" strokeWidth="2.5" />
      <ellipse cx="152" cy="104" rx="9" ry="12" fill="#9d174d" stroke="none" />
      <circle cx="149" cy="97" r="5" fill="#ffffff" stroke="none" />
      <circle cx="156" cy="108" r="2.5" fill="#ffffff" stroke="none" />

      {/* ピンクの小さな鼻＆ωの口元 */}
      <polygon points="130,114 126,110 134,110" fill={nosePink} stroke="none" />
      <path d="M124 116 Q127 121, 130 117 Q133 121, 136 116" fill="none" stroke="#14532d" strokeWidth="2" strokeLinecap="round" />

      {/* ほっぺの愛らしいピンクチーク */}
      {!silhouette && (
        <g fill="#f472b6" opacity="0.6" stroke="none">
          <ellipse cx="90" cy="115" rx="6" ry="4" />
          <ellipse cx="170" cy="115" rx="6" ry="4" />
        </g>
      )}
    </g>
  );
}

/* ==========================================================================
   🦸 アベンジャーズ・伝説のスーパーヒーロー怪獣 4体 (No.49〜52)
   ========================================================================== */

/** No.49 アイアンマン (真紅＆ゴールドのハイテクパワードスーツ・輝くアークリアクター・リパルサーキャノン) */
function IronManSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const redArmor = silhouette ? primary : '#dc2626';
  const darkRed = silhouette ? secondary : '#991b1b';
  const goldPlate = silhouette ? secondary : '#facc15';
  const darkGold = silhouette ? secondary : '#ca8a04';
  const arcCyan = silhouette ? secondary : '#38bdf8';
  const arcWhite = silhouette ? secondary : '#ffffff';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 頑強な脚部アーマー */}
      <path d="M92 175 L85 220 L108 220 L115 175 Z" fill={redArmor} />
      <rect x="88" y="195" width="22" height="10" rx="3" fill={goldPlate} />
      <path d="M82 220 L110 220 L112 228 L80 228 Z" fill={darkRed} />

      <path d="M168 175 L175 220 L152 220 L145 175 Z" fill={redArmor} />
      <rect x="150" y="195" width="22" height="10" rx="3" fill={goldPlate} />
      <path d="M148 220 L178 220 L180 228 L146 228 Z" fill={darkRed} />

      {/* 腰部＆腹筋プレート */}
      <path d="M102 155 L96 180 L164 180 L158 155 Z" fill={goldPlate} />
      <line x1="130" y1="155" x2="130" y2="180" stroke={darkGold} strokeWidth="3" />

      {/* 胴体胸部アーマー */}
      <path d="M88 105 L172 105 L160 160 L100 160 Z" fill={redArmor} />

      {/* ★ 胸中央のアークリアクター (Arc Reactor) ★ */}
      <circle cx="130" cy="132" r="17" fill="#0f172a" />
      <circle cx="130" cy="132" r="14" fill="#0284c7" />
      <circle cx="130" cy="132" r="9" fill={arcCyan} />
      <circle cx="130" cy="132" r="5" fill={arcWhite} />
      {!silhouette && (
        <g stroke={arcCyan} strokeWidth="2" opacity="0.9">
          <line x1="130" y1="112" x2="130" y2="116" />
          <line x1="130" y1="148" x2="130" y2="152" />
          <line x1="110" y1="132" x2="114" y2="132" />
          <line x1="146" y1="132" x2="150" y2="132" />
        </g>
      )}

      {/* 左肩＆左腕（握り拳） */}
      <ellipse cx="78" cy="115" rx="14" ry="12" fill={goldPlate} />
      <path d="M74 125 L65 160 L82 165 L88 128 Z" fill={redArmor} />
      <circle cx="72" cy="170" r="10" fill={goldPlate} />

      {/* 右肩＆右腕（手のひらリパルサーキャノン発射ポーズ！） */}
      <ellipse cx="182" cy="115" rx="14" ry="12" fill={goldPlate} />
      <path d="M185 125 L205 140 L195 155 L178 135 Z" fill={redArmor} />
      {/* 前方に向けた掌パーム */}
      <circle cx="212" cy="148" r="16" fill={goldPlate} />
      <circle cx="212" cy="148" r="9" fill={arcCyan} />
      <circle cx="212" cy="148" r="4.5" fill={arcWhite} />
      {!silhouette && (
        <g stroke={arcCyan} strokeWidth="2.5" fill="none">
          <circle cx="212" cy="148" r="22" strokeDasharray="6 6" />
          <polygon points="230,135 245,148 230,161" fill={arcCyan} stroke="none" />
        </g>
      )}

      {/* ★ アイアンマンの象徴的マスク (Helmet) ★ */}
      <path d="M102 52 Q130 38, 158 52 Q168 85, 155 105 Q130 115, 105 105 Q92 85, 102 52 Z" fill={redArmor} />
      {/* ゴールドフェイスプレート */}
      <path
        d="M112 55 L148 55 L154 82 L144 102 L116 102 L106 82 Z"
        fill={goldPlate}
      />
      {/* 鋭い額のシャープライン */}
      <polygon points="120,55 130,68 140,55" fill={redArmor} />

      {/* 青白く光るアイコニックなスリットアイ */}
      <polygon points="114,75 126,76 124,80 113,79" fill={arcWhite} stroke="#0284c7" strokeWidth="1.5" />
      <polygon points="146,75 134,76 136,80 147,79" fill={arcWhite} stroke="#0284c7" strokeWidth="1.5" />

      {/* 口元スリット */}
      <line x1="122" y1="94" x2="138" y2="94" stroke={darkGold} strokeWidth="3" />
    </g>
  );
}

/** No.50 キャプテン・アメリカ (伝説の星条旗スーツ・星のヴィブラニウムシールド・白翼ヘルメット・不屈のリーダー) */
function CaptainAmericaSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const suitBlue = silhouette ? primary : '#1d4ed8';
  const darkBlue = silhouette ? secondary : '#1e3a8a';
  const shieldRed = silhouette ? secondary : '#dc2626';
  const whiteStar = silhouette ? secondary : '#ffffff';
  const leatherBrown = silhouette ? secondary : '#78350f';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 頑強な脚部 */}
      <path d="M95 175 L90 220 L112 220 L115 175 Z" fill={suitBlue} />
      <path d="M86 215 L114 215 L112 226 L84 226 Z" fill={shieldRed} />

      <path d="M165 175 L170 220 L148 220 L145 175 Z" fill={suitBlue} />
      <path d="M144 215 L172 215 L170 226 L142 226 Z" fill={shieldRed} />

      {/* ブラウンのユーティリティベルト */}
      <rect x="94" y="162" width="72" height="12" rx="2" fill={leatherBrown} />
      <rect x="124" y="160" width="12" height="16" rx="2" fill="#e2e8f0" />

      {/* 腹部の赤白ストライプ */}
      <rect x="98" y="138" width="64" height="24" fill="#ffffff" />
      <rect x="106" y="138" width="10" height="24" fill={shieldRed} />
      <rect x="125" y="138" width="10" height="24" fill={shieldRed} />
      <rect x="144" y="138" width="10" height="24" fill={shieldRed} />

      {/* 胸部タクティカルスーツ＆ホワイトスター */}
      <path d="M88 98 L172 98 L162 140 L98 140 Z" fill={suitBlue} />
      <polygon
        points="130,105 133,115 143,115 135,121 138,130 130,124 122,130 125,121 117,115 127,115"
        fill={whiteStar}
      />

      {/* 右腕（勇ましい握り拳） */}
      <ellipse cx="178" cy="108" rx="13" ry="12" fill={suitBlue} />
      <path d="M178 116 L195 150 L180 156 L168 125 Z" fill={suitBlue} />
      <circle cx="195" cy="158" r="11" fill={shieldRed} />

      {/* ★ キャプテンの代名詞：ヴィブラニウム円形シールド (Vibranium Shield) ★ */}
      <g transform="translate(68, 140)">
        {/* 外枠赤リング */}
        <circle cx="0" cy="0" r="38" fill={shieldRed} />
        {/* 白リング */}
        <circle cx="0" cy="0" r="30" fill="#ffffff" />
        {/* 内枠赤リング */}
        <circle cx="0" cy="0" r="22" fill={shieldRed} />
        {/* 中央青ディスク */}
        <circle cx="0" cy="0" r="14" fill={suitBlue} />
        {/* 星条旗の中央ホワイトスター */}
        <polygon
          points="0,-12 3.5,-3 12,-3 5,2 8,11 0,6 -8,11 -5,2 -12,-3 -3.5,-3"
          fill={whiteStar}
        />
        {/* 金属の光沢ハイライト */}
        {!silhouette && (
          <path d="M-28 -20 A 34 34 0 0 1 20 -28" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
        )}
      </g>

      {/* ★ キャプテンのヘルメット＆凛々しいマスク ★ */}
      <path d="M104 50 Q130 38, 156 50 Q165 78, 152 98 Q130 108, 108 98 Q95 78, 104 50 Z" fill={suitBlue} />
      {/* チンストラップ＆露出した顎 */}
      <path d="M112 88 Q130 106, 148 88 Z" fill="#fed7aa" stroke={leatherBrown} strokeWidth="2.5" />

      {/* 額のホワイト「A」マーク */}
      <polygon points="130,48 122,66 128,66 130,60 132,66 138,66" fill={whiteStar} />
      <polygon points="127,58 130,52 133,58" fill={suitBlue} />

      {/* 側頭部の小さな白翼ウィング */}
      <polygon points="102,62 88,54 98,70" fill={whiteStar} />
      <polygon points="158,62 172,54 162,70" fill={whiteStar} />

      {/* 強い意志を宿した英雄の瞳 */}
      <circle cx="118" cy="74" r="4.5" fill="#ffffff" stroke="#000000" strokeWidth="1.5" />
      <circle cx="119" cy="74" r="2.5" fill={darkBlue} />
      <circle cx="120" cy="73" r="1" fill="#ffffff" />

      <circle cx="142" cy="74" r="4.5" fill="#ffffff" stroke="#000000" strokeWidth="1.5" />
      <circle cx="141" cy="74" r="2.5" fill={darkBlue} />
      <circle cx="140" cy="73" r="1" fill="#ffffff" />
    </g>
  );
}

/** No.51 ソー (アスガルド雷神・真紅のマント・6枚の銀ディスク・ムジョルニアの轟雷・翼の兜) */
function ThorSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const capeRed = silhouette ? primary : '#dc2626';
  const darkCape = silhouette ? secondary : '#991b1b';
  const cuirassBlack = silhouette ? secondary : '#1e293b';
  const silverDisc = silhouette ? secondary : '#e2e8f0';
  const goldHair = silhouette ? secondary : '#facc15';
  const lightningBlue = silhouette ? secondary : '#38bdf8';
  const hammerSteel = silhouette ? secondary : '#64748b';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* なびく真紅の大マント */}
      <path d="M78 95 Q25 125, 20 220 Q55 210, 80 190 Z" fill={capeRed} />
      <path d="M182 95 Q235 125, 240 220 Q205 210, 180 190 Z" fill={capeRed} />

      {/* 脚部アーマー */}
      <path d="M98 175 L92 222 L114 222 L116 175 Z" fill={cuirassBlack} />
      <path d="M162 175 L168 222 L146 222 L144 175 Z" fill={cuirassBlack} />
      <rect x="90" y="215" width="26" height="12" rx="3" fill="#475569" />
      <rect x="144" y="215" width="26" height="12" rx="3" fill="#475569" />

      {/* 胴体ブラックキュイラス */}
      <path d="M92 105 L168 105 L158 175 L102 175 Z" fill={cuirassBlack} />

      {/* ★ ソーの象徴：胴体の6枚のシルバーサークルディスク ★ */}
      <circle cx="114" cy="120" r="11" fill={silverDisc} />
      <circle cx="146" cy="120" r="11" fill={silverDisc} />
      <circle cx="114" cy="142" r="11" fill={silverDisc} />
      <circle cx="146" cy="142" r="11" fill={silverDisc} />
      <circle cx="118" cy="162" r="9" fill={silverDisc} />
      <circle cx="142" cy="162" r="9" fill={silverDisc} />

      {/* 左腕（拳） */}
      <ellipse cx="78" cy="112" rx="13" ry="12" fill={silverDisc} />
      <path d="M76 120 L62 155 L78 160 L86 128 Z" fill={cuirassBlack} />
      <circle cx="66" cy="165" r="10" fill="#475569" />

      {/* 右腕＆掲げられた雷神の槌ムジョルニア (Mjolnir) */}
      <ellipse cx="182" cy="112" rx="13" ry="12" fill={silverDisc} />
      <path d="M182 118 L202 85 L215 92 L192 128 Z" fill={cuirassBlack} />
      {/* ハンマーの柄 */}
      <rect x="206" y="55" width="8" height="35" rx="2" fill="#78350f" transform="rotate(-15 210 72)" />
      {/* 鋼鉄の四角いハンマーヘッド */}
      <rect x="180" y="32" width="46" height="28" rx="4" fill={hammerSteel} stroke="#ffffff" strokeWidth="2.5" />
      <circle cx="203" cy="46" r="6" fill="#475569" />
      {/* ハンマーから迸る電撃スパーク */}
      {!silhouette && (
        <g stroke={lightningBlue} strokeWidth="3" fill="none">
          <path d="M203 32 L215 12 L225 25 L245 8" />
          <path d="M180 40 L165 25 L172 15 L158 5" />
          <path d="M226 46 L242 42 L236 58 L252 55" />
        </g>
      )}

      {/* 肩の赤いマント留め */}
      <circle cx="92" cy="102" r="7" fill={silverDisc} />
      <circle cx="168" cy="102" r="7" fill={silverDisc} />

      {/* ★ ソーの波打つ金髪＆翼のシルバー兜 ★ */}
      {/* なびく金髪 */}
      <path d="M96 65 Q70 85, 75 125 Q92 120, 98 95 Z" fill={goldHair} />
      <path d="M164 65 Q190 85, 185 125 Q168 120, 162 95 Z" fill={goldHair} />

      {/* シルバーヘルメット */}
      <path d="M106 50 Q130 38, 154 50 Q162 75, 150 92 Q130 100, 110 92 Q98 75, 106 50 Z" fill={silverDisc} />
      {/* 兜の左右の大翼フェザーウィング */}
      <polygon points="104,58 72,25 92,50 82,62 102,68" fill="#ffffff" stroke={silverDisc} strokeWidth="2" />
      <polygon points="156,58 188,25 168,50 178,62 158,68" fill="#ffffff" stroke={silverDisc} strokeWidth="2" />

      {/* 凛々しい金髭 */}
      <path d="M116 82 Q130 96, 144 82 Q138 98, 130 100 Q122 98, 116 82 Z" fill={goldHair} />

      {/* 蒼く輝く雷神の瞳 */}
      <circle cx="120" cy="72" r="4.5" fill={lightningBlue} stroke="#000000" strokeWidth="1.5" />
      <circle cx="120" cy="72" r="2" fill="#ffffff" />

      <circle cx="140" cy="72" r="4.5" fill={lightningBlue} stroke="#000000" strokeWidth="1.5" />
      <circle cx="140" cy="72" r="2" fill="#ffffff" />
    </g>
  );
}

/** No.52 スパイダーマン (親愛なる隣人・鮮やかな赤青スーツ・細密ウェブパターン・特大ホワイトアイ・糸噴射) */
function SpiderManSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const suitRed = silhouette ? primary : '#ef4444';
  const suitBlue = silhouette ? secondary : '#2563eb';
  const darkBlue = silhouette ? secondary : '#1d4ed8';
  const webBlack = silhouette ? secondary : '#0f172a';
  const spiderGold = silhouette ? secondary : '#facc15';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 背中のアイアン・スパイダー金色アーム（4本のアクロバティック脚） */}
      {!silhouette && (
        <g stroke={spiderGold} strokeWidth="5" fill="none" strokeLinecap="round">
          <path d="M110 115 Q60 65, 45 100 Q35 125, 20 120" />
          <path d="M110 125 Q55 130, 38 165 Q25 190, 15 185" />
          <path d="M150 115 Q200 65, 215 100 Q225 125, 240 120" />
          <path d="M150 125 Q205 130, 222 165 Q235 190, 245 185" />
        </g>
      )}

      {/* アクロバティックに屈んだ下半身（ブルーのタイツ） */}
      <path d="M85 160 Q60 185, 68 218 L92 218 Q88 190, 105 168 Z" fill={suitBlue} />
      <path d="M66 212 L94 212 L92 226 L64 226 Z" fill={suitRed} />

      <path d="M175 160 Q200 185, 192 218 L168 218 Q172 190, 155 168 Z" fill={suitBlue} />
      <path d="M166 212 L194 212 L196 226 L168 226 Z" fill={suitRed} />

      {/* 胴体（中央レッド、両脇ブルー） */}
      <path d="M92 108 L168 108 L158 165 L102 165 Z" fill={suitRed} />
      <path d="M92 108 L112 112 L106 165 L102 165 Z" fill={suitBlue} />
      <path d="M168 108 L148 112 L154 165 L158 165 Z" fill={suitBlue} />

      {/* 胴体のウェブパターンモールド */}
      <line x1="130" y1="108" x2="130" y2="165" stroke={webBlack} strokeWidth="1.8" />
      <line x1="112" y1="120" x2="148" y2="120" stroke={webBlack} strokeWidth="1.8" />
      <line x1="110" y1="138" x2="150" y2="138" stroke={webBlack} strokeWidth="1.8" />
      <line x1="108" y1="154" x2="152" y2="154" stroke={webBlack} strokeWidth="1.8" />

      {/* 胸の中央のブラックスパイダーエンブレム */}
      <ellipse cx="130" cy="132" rx="4" ry="6" fill={webBlack} />
      <g stroke={webBlack} strokeWidth="2" fill="none">
        <path d="M130 128 Q120 120, 118 114" />
        <path d="M130 130 Q118 130, 116 125" />
        <path d="M130 134 Q118 136, 117 145" />
        <path d="M130 136 Q120 144, 119 152" />
        <path d="M130 128 Q140 120, 142 114" />
        <path d="M130 130 Q142 130, 144 125" />
        <path d="M130 134 Q142 136, 143 145" />
        <path d="M130 136 Q140 144, 141 152" />
      </g>

      {/* 右腕（地面に手を突くポーズ） */}
      <path d="M92 114 L65 142 L78 152 L100 125 Z" fill={suitBlue} />
      <circle cx="62" cy="150" r="12" fill={suitRed} />

      {/* 左腕（ウェブシューターを正面に発射するポーズ！🤟） */}
      <path d="M168 114 L195 130 L188 144 L162 125 Z" fill={suitBlue} />
      <circle cx="204" cy="136" r="13" fill={suitRed} />

      {/* 手首から放たれるスパイダーウェブ（白いクモの糸とエフェクト） */}
      {!silhouette && (
        <g stroke="#ffffff" strokeWidth="2.5" fill="none">
          <path d="M214 134 Q235 125, 252 115" />
          <path d="M214 136 Q238 136, 256 135" />
          <path d="M214 138 Q235 148, 252 155" />
          <ellipse cx="245" cy="135" rx="8" ry="14" stroke="#38bdf8" strokeWidth="2" />
          <line x1="245" y1="121" x2="245" y2="149" stroke="#38bdf8" strokeWidth="1.5" />
          <line x1="237" y1="135" x2="253" y2="135" stroke="#38bdf8" strokeWidth="1.5" />
        </g>
      )}

      {/* ★ スパイダーマンの象徴：マスク＆特大ホワイトアイ ★ */}
      <ellipse cx="130" cy="72" rx="34" ry="38" fill={suitRed} />

      {/* マスク上の放射状ウェブライン */}
      <g stroke={webBlack} strokeWidth="1.8" fill="none">
        <line x1="130" y1="72" x2="130" y2="34" />
        <line x1="130" y1="72" x2="158" y2="45" />
        <line x1="130" y1="72" x2="164" y2="72" />
        <line x1="130" y1="72" x2="158" y2="98" />
        <line x1="130" y1="72" x2="130" y2="110" />
        <line x1="130" y1="72" x2="102" y2="98" />
        <line x1="130" y1="72" x2="96" y2="72" />
        <line x1="130" y1="72" x2="102" y2="45" />
        <ellipse cx="130" cy="72" rx="16" ry="18" />
        <ellipse cx="130" cy="72" rx="28" ry="32" />
      </g>

      {/* 特大ホワイトアイレンズ（太い黒枠フレーム＆鋭い目つき） */}
      {/* 左目 */}
      <path
        d="M100 60 Q124 58, 126 80 Q112 85, 96 74 Z"
        fill="#ffffff"
        stroke="#000000"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* 右目 */}
      <path
        d="M160 60 Q136 58, 134 80 Q148 85, 164 74 Z"
        fill="#ffffff"
        stroke="#000000"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </g>
  );
}


/* ==========================================================================
   🦖 王道・伝説の特撮怪獣 (No.53〜60: ゴジラ・キングギドラ・メカゴジラ・モスラ・ガメラ・ゼットン・バルタン星人・エレキング)
   ========================================================================== */

/** No.53 ゴジラ (怪獣王・黒鉄の重厚巨躯・ギザギザ多段背びれ・バーニング熱線) */
function GodzillaSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const bodyDark = silhouette ? primary : '#1e293b';
  const bodyMid = silhouette ? primary : '#334155';
  const bodyLight = silhouette ? secondary : '#475569';
  const bellyShade = silhouette ? secondary : '#0f172a';
  const spineCyan = silhouette ? secondary : '#38bdf8';
  const spineCore = silhouette ? primary : '#e0f2fe';
  const beamCore = silhouette ? secondary : '#0284c7';
  const eyeYellow = silhouette ? primary : '#facc15';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 遠景の太い尾とうねり */}
      <path d="M145 175 Q215 190, 245 145 Q250 120, 235 110 Q215 125, 175 145 Q150 160, 130 170 Z" fill={bodyDark} />
      {/* 尻尾の背びれ棘列（青白く発光） */}
      {!silhouette && (
        <g fill={spineCyan} stroke={outline} strokeWidth="2">
          <polygon points="175,142 186,124 194,142" />
          <polygon points="198,132 210,114 216,134" />
          <polygon points="218,122 228,104 232,125" />
          <polygon points="234,114 244,98 246,116" />
        </g>
      )}

      {/* 巨大な太もも＆足（奥足） */}
      <ellipse cx="155" cy="178" rx="28" ry="32" fill={bellyShade} />
      <path d="M142 190 L138 226 L172 226 L170 195 Z" fill={bellyShade} />
      <polygon points="135,226 142,216 150,226" fill="#f8fafc" />
      <polygon points="152,226 160,216 168,226" fill="#f8fafc" />

      {/* 重厚な背中とギザギザの巨大背びれ3列 */}
      <g fill={spineCyan} stroke={outline} strokeWidth="3">
        {/* 奥の背びれ列 */}
        <polygon points="120,118 135,76 142,112" opacity="0.8" />
        <polygon points="138,110 156,66 160,105" opacity="0.8" />
        {/* メイン中央の超巨大背びれ（もみじ型・白熱コア） */}
        <polygon points="105,128 128,70 120,105 138,82 134,116" fill={spineCyan} />
        <polygon points="122,122 148,58 140,96 160,72 150,115" fill={spineCyan} />
        <polygon points="138,130 168,78 158,112 176,95 162,128" fill={spineCyan} />
        <polygon points="152,142 184,106 172,132 188,122 170,148" fill={spineCyan} />
      </g>
      {/* 背びれの発光ハイライト */}
      {!silhouette && (
        <g fill={spineCore} stroke="none">
          <polygon points="125,78 122,100 132,88" />
          <polygon points="144,68 138,92 152,80" />
          <polygon points="162,88 156,108 168,100" />
        </g>
      )}

      {/* たくましい胴体・胸部（黒鉄のゴツゴツした表皮） */}
      <path d="M80 120 Q65 155, 75 195 Q110 210, 145 195 Q155 145, 120 115 Z" fill={bodyDark} />
      {/* 腹部のゴツゴツ蛇腹プレート */}
      <path d="M82 138 Q100 148, 124 135 Q128 175, 105 192 Q85 185, 82 138 Z" fill={bodyMid} />
      {!silhouette && (
        <g stroke={outline} strokeWidth="2" fill="none" opacity="0.6">
          <path d="M86 150 Q104 158, 120 148" />
          <path d="M86 165 Q104 172, 118 162" />
          <path d="M88 178 Q102 184, 114 176" />
        </g>
      )}

      {/* 手前の巨大な太もも＆足 */}
      <ellipse cx="120" cy="180" rx="30" ry="26" fill={bodyDark} />
      <path d="M102 185 L95 228 L138 228 L135 190 Z" fill={bodyMid} />
      {/* 3本の大爪 */}
      <polygon points="90,228 98,214 106,228" fill="#f8fafc" />
      <polygon points="108,228 116,214 124,228" fill="#f8fafc" />
      <polygon points="126,228 134,214 142,228" fill="#f8fafc" />

      {/* 奥の腕 */}
      <path d="M68 126 Q55 110, 48 116 Q45 125, 60 136 Z" fill={bellyShade} />

      {/* 獰猛な頭部＆首 */}
      <path d="M110 115 Q115 78, 85 70 Q52 74, 48 98 Q58 120, 92 120 Z" fill={bodyDark} />
      {/* 眉間の突起と隆起 */}
      <path d="M82 72 Q65 74, 52 88 Q68 88, 82 82 Z" fill={bodyLight} />

      {/* 開いた口＆牙＆口腔内の熱線グロー */}
      <path d="M48 95 Q68 102, 85 96 L85 106 Q62 110, 48 102 Z" fill="#7f1d1d" />
      <polygon points="52,95 56,101 60,95" fill="#f8fafc" />
      <polygon points="64,95 68,101 72,95" fill="#f8fafc" />
      <polygon points="76,95 80,101 84,95" fill="#f8fafc" />
      <polygon points="54,103 58,98 62,103" fill="#f8fafc" />
      <polygon points="66,104 70,98 74,104" fill="#f8fafc" />

      {/* 手前の力強い腕＆鋭い鉤爪 */}
      <path d="M92 135 Q65 140, 52 130 Q56 122, 74 122 Q86 122, 92 132 Z" fill={bodyMid} />
      <polygon points="48,128 40,124 48,120" fill="#f8fafc" />
      <polygon points="50,134 42,132 48,126" fill="#f8fafc" />
      <polygon points="53,138 46,138 51,133" fill="#f8fafc" />

      {/* 鋭い黄色の眼光 */}
      <polygon points="72,82 82,80 80,88 70,86" fill={eyeYellow} />
      <circle cx="76" cy="84" r="1.8" fill="#0f172a" stroke="none" />
      <circle cx="75" cy="83" r="0.6" fill="#ffffff" stroke="none" />

      {/* 口先から噴き出すスパイラル放射熱線 */}
      {!silhouette && (
        <g stroke="none">
          {/* 口元のエネルギー凝縮球 */}
          <circle cx="44" cy="98" r="9" fill={spineCyan} opacity="0.85" />
          <circle cx="44" cy="98" r="4.5" fill={spineCore} />
          {/* 前方に放たれる熱線ビーム */}
          <path d="M44 98 L6 92 L10 104 Z" fill={spineCyan} opacity="0.75" />
          <path d="M44 98 L10 95 L14 101 Z" fill={spineCore} />
          {/* エネルギーリング */}
          <ellipse cx="26" cy="97" rx="4" ry="9" fill="none" stroke={spineCore} strokeWidth="2" opacity="0.9" />
          {/* スパーク粒子 */}
          <circle cx="18" cy="85" r="2" fill={spineCyan} />
          <circle cx="28" cy="110" r="1.5" fill={spineCyan} />
          <circle cx="8" cy="100" r="2" fill={spineCore} />
        </g>
      )}
    </g>
  );
}

/** No.54 キングギドラ (黄金の三つ首宇宙竜・超巨大バットウィング・引力光線) */
function KingGhidorahSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const goldBody = silhouette ? primary : '#eab308';
  const goldDark = silhouette ? secondary : '#a16207';
  const goldLight = silhouette ? primary : '#fef08a';
  const wingBase = silhouette ? secondary : '#ca8a04';
  const eyeRed = silhouette ? primary : '#dc2626';
  const sparkYellow = silhouette ? secondary : '#fde047';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ 巨大な黄金のバットウィング（大空を覆い尽くす2枚の大翼） ★ */}
      {/* 左翼の骨格と皮膜 */}
      <path d="M100 135 L12 55 L38 85 L18 105 L48 128 L28 152 L95 158 Z" fill={wingBase} />
      <path d="M100 135 L12 55 Q55 72, 38 85 Q75 102, 18 105 Q70 128, 48 128 Q78 145, 95 158 Z" fill={goldBody} />
      {/* 左翼の爪と骨格リブ */}
      <polygon points="12,55 4,48 14,46" fill={goldLight} />
      <path d="M100 135 L12 55" stroke={goldDark} strokeWidth="4" fill="none" />
      <path d="M70 100 L38 85" stroke={goldDark} strokeWidth="3" fill="none" />
      <path d="M78 122 L18 105" stroke={goldDark} strokeWidth="3" fill="none" />
      <path d="M85 142 L48 128" stroke={goldDark} strokeWidth="3" fill="none" />

      {/* 右翼の骨格と皮膜 */}
      <path d="M160 135 L248 55 L222 85 L242 105 L212 128 L232 152 L165 158 Z" fill={wingBase} />
      <path d="M160 135 L248 55 Q205 72, 222 85 Q185 102, 242 105 Q190 128, 212 128 Q182 145, 165 158 Z" fill={goldBody} />
      {/* 右翼の爪と骨格リブ */}
      <polygon points="248,55 256,48 246,46" fill={goldLight} />
      <path d="M160 135 L248 55" stroke={goldDark} strokeWidth="4" fill="none" />
      <path d="M190 100 L222 85" stroke={goldDark} strokeWidth="3" fill="none" />
      <path d="M182 122 L242 105" stroke={goldDark} strokeWidth="3" fill="none" />
      <path d="M175 142 L212 128" stroke={goldDark} strokeWidth="3" fill="none" />

      {/* 2本の長いムチ状の尾 */}
      <path d="M115 190 Q85 235, 38 226 Q46 210, 105 182 Z" fill={goldDark} />
      <polygon points="38,226 22,234 32,216" fill={goldLight} />
      <path d="M145 190 Q175 235, 222 226 Q214 210, 155 182 Z" fill={goldDark} />
      <polygon points="222,226 238,234 228,216" fill={goldLight} />

      {/* 胴体とたくましい2本鳥足 */}
      <ellipse cx="130" cy="165" rx="30" ry="34" fill={goldBody} />
      {/* 腹部のウロコ文様 */}
      {!silhouette && (
        <g stroke={goldDark} strokeWidth="2" fill="none">
          <path d="M115 152 Q130 160, 145 152" />
          <path d="M112 165 Q130 174, 148 165" />
          <path d="M116 178 Q130 186, 144 178" />
        </g>
      )}

      {/* 左脚＆右脚（恐竜鳥爪） */}
      <path d="M112 188 L104 228 L126 228 L124 195 Z" fill={goldDark} />
      <polygon points="98,228 104,218 112,228" fill="#f8fafc" />
      <polygon points="114,228 120,218 126,228" fill="#f8fafc" />
      <path d="M148 188 L156 228 L134 228 L136 195 Z" fill={goldDark} />
      <polygon points="134,228 140,218 146,228" fill="#f8fafc" />
      <polygon points="148,228 154,218 162,228" fill="#f8fafc" />

      {/* ★ 三ツ首のドラゴン（左首・右首・中央主頭） ★ */}
      {/* 1. 左の首と頭（威嚇咆哮） */}
      <path d="M116 142 Q78 115, 62 70 Q76 62, 88 95 Q98 120, 122 135 Z" fill={goldBody} />
      <path d="M60 70 Q48 52, 38 56 Q38 72, 60 76 Z" fill={goldDark} />
      {/* 左頭部の大角2本 */}
      <polygon points="46,54 30,36 44,46" fill={goldLight} />
      <polygon points="54,58 42,42 54,50" fill={goldLight} />
      {/* 左口と牙 */}
      <path d="M38 58 L48 64 L48 68 L38 62 Z" fill="#7f1d1d" />
      <circle cx="48" cy="58" r="2.5" fill={eyeRed} stroke="none" />

      {/* 2. 右の首と頭（威嚇咆哮） */}
      <path d="M144 142 Q182 115, 198 70 Q184 62, 172 95 Q162 120, 138 135 Z" fill={goldBody} />
      <path d="M200 70 Q212 52, 222 56 Q222 72, 200 76 Z" fill={goldDark} />
      {/* 右頭部の大角2本 */}
      <polygon points="214,54 230,36 216,46" fill={goldLight} />
      <polygon points="206,58 218,42 206,50" fill={goldLight} />
      {/* 右口と牙 */}
      <path d="M222 58 L212 64 L212 68 L222 62 Z" fill="#7f1d1d" />
      <circle cx="212" cy="58" r="2.5" fill={eyeRed} stroke="none" />

      {/* 3. 中央のメイン首と堂々たる大頭 */}
      <path d="M122 138 Q118 78, 124 38 Q136 38, 138 78 Q136 120, 138 138 Z" fill={goldBody} />
      <path d="M118 45 Q130 22, 142 45 Q140 58, 120 58 Z" fill={goldDark} />
      {/* 中央頭部の王冠大角2本 */}
      <polygon points="120,32 106,12 122,24" fill={goldLight} />
      <polygon points="140,32 154,12 138,24" fill={goldLight} />
      <polygon points="130,28 130,10 134,26" fill={goldLight} />
      {/* 中央の目と牙口 */}
      <circle cx="125" cy="42" r="3" fill={eyeRed} stroke="none" />
      <circle cx="135" cy="42" r="3" fill={eyeRed} stroke="none" />
      <polygon points="124,52 130,56 136,52" fill="#f8fafc" />

      {/* 引力光線（稲妻スパークオーラ） */}
      {!silhouette && (
        <g stroke={sparkYellow} strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M38 60 L20 70 L28 85 L12 95" />
          <path d="M222 60 L240 70 L232 85 L248 95" />
          <path d="M130 58 L130 75 L120 90 L132 105" />
        </g>
      )}
    </g>
  );
}

/** No.55 メカゴジラ (対怪獣兵器・超硬チタン機龍・ショルダーキャノン・アブソリュートゼロ) */
function MechaGodzillaSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const silverBase = silhouette ? primary : '#94a3b8';
  const silverDark = silhouette ? secondary : '#475569';
  const silverLight = silhouette ? primary : '#e2e8f0';
  const cannonRed = silhouette ? secondary : '#ef4444';
  const cryoCyan = silhouette ? secondary : '#38bdf8';
  const eyeYellow = silhouette ? primary : '#facc15';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* メカニカルテイル（関節ブロック＆ブースターノズル） */}
      <path d="M142 175 L210 195 L245 170 L200 155 L150 165 Z" fill={silverDark} />
      {!silhouette && (
        <g fill={cryoCyan} stroke="none">
          <polygon points="180,162 192,148 198,162" />
          <polygon points="210,165 222,152 228,168" />
        </g>
      )}

      {/* 背部の鋭利な超硬チタンブレード背びれ */}
      <g fill={silverLight} stroke={outline} strokeWidth="2.5">
        <polygon points="122,120 148,68 135,115" />
        <polygon points="135,112 165,58 148,106" />
        <polygon points="146,125 180,78 162,122" />
        <polygon points="156,138 190,102 172,136" />
      </g>

      {/* 2基の巨大ショルダーレールガン／ミサイルポッド（肩部兵装ユニット） */}
      <rect x="58" y="95" width="28" height="20" rx="4" fill={silverDark} />
      <polygon points="58,98 42,92 42,118 58,112" fill={silverBase} />
      <circle cx="48" cy="100" r="3.5" fill={cannonRed} stroke="none" />
      <circle cx="48" cy="110" r="3.5" fill={cannonRed} stroke="none" />

      {/* 重装甲チタンレッグ（関節シリンダー＆ジェット底面） */}
      <path d="M142 175 L155 226 L125 226 L124 185 Z" fill={silverDark} />
      <path d="M115 170 L102 226 L142 226 L138 182 Z" fill={silverBase} />
      {/* 鋭いチタン爪 */}
      <polygon points="98,226 105,214 112,226" fill={silverLight} />
      <polygon points="116,226 123,214 130,226" fill={silverLight} />
      <polygon points="134,226 141,214 148,226" fill={silverLight} />

      {/* 重装甲胴体＆アブソリュート・ゼロ（胸部六角冷凍キャノン） */}
      <path d="M85 120 L78 185 L145 185 L140 118 Z" fill={silverBase} />
      {/* 胸部ハッチ装甲プレート */}
      <polygon points="92,130 128,130 134,168 86,168" fill={silverDark} />
      {/* 六角形アブソリュート・ゼロ射出口 */}
      <polygon points="110,136 124,144 124,160 110,168 96,160 96,144" fill="#0f172a" />
      <polygon points="110,140 120,146 120,158 110,164 100,158 100,146" fill={cryoCyan} />
      {!silhouette && (
        <circle cx="110" cy="152" r="4" fill="#ffffff" stroke="none" />
      )}

      {/* 右腕マニピュレーター＆レールスピア（プラズマブレード） */}
      <path d="M88 135 L56 148 L46 138 L76 126 Z" fill={silverDark} />
      {/* レールブレード刃先 */}
      <polygon points="46,138 28,140 42,130" fill={silverLight} />
      <polygon points="48,144 32,148 44,138" fill={silverLight} />
      {!silhouette && (
        <line x1="28" y1="140" x2="48" y2="132" stroke={cryoCyan} strokeWidth="2.5" />
      )}

      {/* 機龍の鋭角ヘッド（チタンアンテナ＆バイザー） */}
      <path d="M112 112 L116 75 L92 70 L64 88 L64 106 L95 116 Z" fill={silverBase} />
      {/* アンテナ角 */}
      <polygon points="98,72 108,46 112,72" fill={silverLight} />
      <polygon points="86,72 78,52 90,70" fill={silverLight} />

      {/* 黄色に光る鋭いアイバイザー＆赤い照準マーク */}
      <polygon points="68,88 88,82 92,92 72,96" fill={eyeYellow} />
      <circle cx="78" cy="88" r="2" fill="#ef4444" stroke="none" />
      {/* 頬の青い涙ライン */}
      <path d="M78 94 L80 106" stroke={cryoCyan} strokeWidth="3" fill="none" />

      {/* メカニカルな牙＆アゴ */}
      <path d="M64 102 L80 105 L80 110 L64 108 Z" fill={silverDark} />
      <polygon points="66,102 70,106 74,102" fill={silverLight} />
    </g>
  );
}

/** No.56 モスラ (地球の守護神・絢爛豪華な巨大紋様翼・純白もふもふ巨躯) */
function MothraSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const wingOrange = silhouette ? primary : '#f97316';
  const wingYellow = silhouette ? secondary : '#facc15';
  const wingBlack = silhouette ? secondary : '#0f172a';
  const wingRed = silhouette ? secondary : '#ef4444';
  const furWhite = silhouette ? primary : '#f8fafc';
  const furShadow = silhouette ? secondary : '#e2e8f0';
  const eyeCyan = silhouette ? primary : '#06b6d4';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ 絢爛豪華な巨大翅（上翅＆下翅） ★ */}
      {/* 1. 左上翅 */}
      <path d="M112 118 Q40 28, 8 45 Q-2 95, 42 132 Q82 142, 112 135 Z" fill={wingOrange} />
      {/* 2. 左下翅 */}
      <path d="M110 135 Q35 142, 22 178 Q52 214, 92 190 Q110 162, 110 135 Z" fill={wingYellow} />
      {/* 左翅のアイコニック紋様（赤・黄・黒の巨大な目玉模様） */}
      {!silhouette && (
        <g stroke="none">
          <ellipse cx="44" cy="82" rx="20" ry="16" fill={wingBlack} />
          <ellipse cx="44" cy="82" rx="14" ry="10" fill={wingYellow} />
          <circle cx="44" cy="82" r="6" fill={wingRed} />
          <circle cx="46" cy="80" r="2" fill="#ffffff" />
          <path d="M16 60 Q38 64, 62 55 Q46 76, 16 60 Z" fill={wingBlack} />
          <path d="M38 165 Q55 178, 75 168 Q58 155, 38 165 Z" fill={wingBlack} />
        </g>
      )}

      {/* 3. 右上翅 */}
      <path d="M138 118 Q210 28, 242 45 Q252 95, 208 132 Q168 142, 138 135 Z" fill={wingOrange} />
      {/* 4. 右下翅 */}
      <path d="M140 135 Q215 142, 228 178 Q198 214, 158 190 Q140 162, 140 135 Z" fill={wingYellow} />
      {/* 右翅のアイコニック紋様 */}
      {!silhouette && (
        <g stroke="none">
          <ellipse cx="206" cy="82" rx="20" ry="16" fill={wingBlack} />
          <ellipse cx="206" cy="82" rx="14" ry="10" fill={wingYellow} />
          <circle cx="206" cy="82" rx="6" ry="6" fill={wingRed} />
          <circle cx="204" cy="80" r="2" fill="#ffffff" />
          <path d="M234 60 Q212 64, 188 55 Q204 76, 234 60 Z" fill={wingBlack} />
          <path d="M212 165 Q195 178, 175 168 Q192 155, 212 165 Z" fill={wingBlack} />
        </g>
      )}

      {/* 翅の縁取り黒帯 */}
      <path d="M8 45 Q-2 95, 42 132" stroke={wingBlack} strokeWidth="5" fill="none" />
      <path d="M242 45 Q252 95, 208 132" stroke={wingBlack} strokeWidth="5" fill="none" />

      {/* もふもふ白銀の腹部（金茶の環状ストライプ） */}
      <ellipse cx="125" cy="165" rx="18" ry="28" fill="#fef08a" />
      <path d="M112 150 Q125 156, 138 150" stroke="#a16207" strokeWidth="3" fill="none" />
      <path d="M110 165 Q125 172, 140 165" stroke="#a16207" strokeWidth="3" fill="none" />
      <path d="M114 180 Q125 186, 136 180" stroke="#a16207" strokeWidth="3" fill="none" />

      {/* 胸部＆頭部のもふもふ純白シルク毛並み */}
      <ellipse cx="125" cy="125" rx="22" ry="18" fill={furWhite} />
      <circle cx="125" cy="100" r="18" fill={furWhite} />
      <circle cx="125" cy="100" r="15" fill={furShadow} opacity="0.4" />

      {/* 宝石のように輝く大きなエメラルド／シアン複眼 */}
      <ellipse cx="114" cy="98" rx="8" ry="10" fill={eyeCyan} />
      <ellipse cx="136" cy="98" rx="8" ry="10" fill={eyeCyan} />
      {/* 複眼のキラキラハイライト */}
      <circle cx="112" cy="94" r="2.8" fill="#ffffff" stroke="none" />
      <circle cx="116" cy="101" r="1.5" fill="#ffffff" stroke="none" />
      <circle cx="134" cy="94" r="2.8" fill="#ffffff" stroke="none" />
      <circle cx="138" cy="101" r="1.5" fill="#ffffff" stroke="none" />

      {/* 優美に広がる羽毛状の2本大触角 */}
      <path d="M118 84 Q98 52, 78 48" stroke={wingBlack} strokeWidth="3.5" fill="none" />
      <polygon points="78,48 70,38 84,44" fill={wingYellow} />
      <polygon points="86,52 80,44 92,48" fill={wingYellow} />
      <polygon points="96,58 92,50 102,54" fill={wingYellow} />

      <path d="M132 84 Q152 52, 172 48" stroke={wingBlack} strokeWidth="3.5" fill="none" />
      <polygon points="172,48 180,38 166,44" fill={wingYellow} />
      <polygon points="164,52 170,44 158,48" fill={wingYellow} />
      <polygon points="154,58 158,50 148,54" fill={wingYellow} />

      {/* 舞い散る黄金の鱗粉スパークル */}
      {!silhouette && (
        <g fill={wingYellow} stroke="none">
          <circle cx="58" cy="40" r="3" />
          <circle cx="192" cy="40" r="3" />
          <circle cx="30" cy="120" r="2.5" />
          <circle cx="220" cy="120" r="2.5" />
          <circle cx="125" cy="205" r="2.5" />
        </g>
      )}
    </g>
  );
}

/** No.57 ガメラ (回転ジェット守護神・強固な緑甲羅・天突き牙・プラズマ噴射) */
function GameraSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const shellDark = silhouette ? secondary : '#064e3b';
  const shellPlate = silhouette ? primary : '#047857';
  const skinGreen = silhouette ? primary : '#059669';
  const jetOrange = silhouette ? secondary : '#ea580c';
  const jetBlue = silhouette ? secondary : '#38bdf8';
  const fangWhite = silhouette ? primary : '#f8fafc';
  const eyeAmber = silhouette ? primary : '#f59e0b';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 甲羅の穴から猛烈に噴き出す回転ジェット火柱 */}
      {!silhouette && (
        <g stroke="none">
          <polygon points="55,182 8,205 32,176 2,190 38,168" fill={jetOrange} />
          <polygon points="48,180 20,195 38,174" fill={jetBlue} />
          <polygon points="195,182 242,205 218,176 248,190 212,168" fill={jetOrange} />
          <polygon points="202,180 230,195 212,174" fill={jetBlue} />
        </g>
      )}

      {/* 重厚な2本脚＆頑丈な大爪 */}
      <path d="M98 178 L85 228 L122 228 L120 188 Z" fill={skinGreen} />
      <polygon points="80,228 88,216 96,228" fill={fangWhite} />
      <polygon points="98,228 106,216 114,228" fill={fangWhite} />
      <polygon points="116,228 122,216 128,228" fill={fangWhite} />

      <path d="M152 178 L165 228 L128 228 L130 188 Z" fill={skinGreen} />
      <polygon points="132,228 138,216 144,228" fill={fangWhite} />
      <polygon points="146,228 154,216 162,228" fill={fangWhite} />
      <polygon points="164,228 172,216 180,228" fill={fangWhite} />

      {/* 巨大な亀の甲羅（重厚な六角パターン・ギザギザの外縁） */}
      <ellipse cx="125" cy="152" rx="60" ry="50" fill={shellDark} />
      {/* 甲羅の中央六角プレート群 */}
      <polygon points="125,118 150,132 150,165 125,180 100,165 100,132" fill={shellPlate} />
      <polygon points="125,118 125,102 150,132" fill={skinGreen} opacity="0.6" stroke="none" />
      <polygon points="100,132 72,145 100,165" fill={skinGreen} opacity="0.6" stroke="none" />
      <polygon points="150,132 178,145 150,165" fill={skinGreen} opacity="0.6" stroke="none" />
      <polygon points="100,165 78,180 125,180" fill={skinGreen} opacity="0.4" stroke="none" />
      <polygon points="150,165 172,180 125,180" fill={skinGreen} opacity="0.4" stroke="none" />

      {/* たくましい前足腕＆鋭いエルボーブレード */}
      <path d="M78 142 Q46 148, 40 130 Q56 120, 76 128 Z" fill={skinGreen} />
      <polygon points="38,130 28,126 36,120" fill={fangWhite} />
      <polygon points="44,142 32,142 40,134" fill={fangWhite} />
      {/* 肘のトゲ */}
      <polygon points="76,142 66,152 74,152" fill={fangWhite} />

      <path d="M172 142 Q204 148, 210 130 Q194 120, 174 128 Z" fill={skinGreen} />
      <polygon points="212,130 222,126 214,120" fill={fangWhite} />
      <polygon points="206,142 218,142 210,134" fill={fangWhite} />
      <polygon points="174,142 184,152 176,152" fill={fangWhite} />

      {/* ガメラの頭部（古代竜亀ヘッド） */}
      <path d="M100 115 Q95 68, 125 68 Q155 68, 150 115 Z" fill={skinGreen} />
      {/* 頭頂部の尖ったクレスト */}
      <polygon points="120,68 125,48 130,68" fill={shellDark} />

      {/* 頑丈な口元と象徴的な下アゴから天を突く2本の大牙 */}
      <path d="M102 96 Q125 106, 148 96 Q144 115, 125 116 Q106 115, 102 96 Z" fill="#022c22" />
      {/* ★ ガメラのトレードマーク：下顎から上へと突き出る大牙 ★ */}
      <polygon points="106,104 100,76 114,96" fill={fangWhite} />
      <polygon points="144,104 150,76 136,96" fill={fangWhite} />
      {/* 上アゴの小牙 */}
      <polygon points="118,96 122,102 126,96" fill={fangWhite} />

      {/* 燃えるような意志の琥珀の瞳 */}
      <circle cx="112" cy="82" r="5" fill={eyeAmber} />
      <circle cx="113" cy="82" r="2.2" fill="#0f172a" stroke="none" />
      <circle cx="111" cy="80" r="1" fill="#ffffff" stroke="none" />
      <circle cx="138" cy="82" r="5" fill={eyeAmber} />
      <circle cx="137" cy="82" r="2.2" fill="#0f172a" stroke="none" />
      <circle cx="139" cy="80" r="1" fill="#ffffff" stroke="none" />
    </g>
  );
}

/** No.58 ゼットン (無敵の宇宙恐竜・漆黒昆虫巨躯・2本V字角・胸部発光器官) */
function ZettonSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const blackBody = silhouette ? primary : '#090d16';
  const blackMid = silhouette ? secondary : '#1e293b';
  const hornWhite = silhouette ? primary : '#f1f5f9';
  const glowOrange = silhouette ? secondary : '#f97316';
  const glowYellow = silhouette ? secondary : '#fde047';
  const fireBall = silhouette ? secondary : '#ef4444';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 昆虫のような背甲羽根 */}
      <path d="M125 120 Q55 140, 42 205 Q90 195, 125 178 Z" fill={blackMid} />
      <path d="M125 120 Q195 140, 208 205 Q160 195, 125 178 Z" fill={blackMid} />
      {/* 羽根の白いフチ取り */}
      <path d="M42 205 Q90 195, 125 178" stroke={hornWhite} strokeWidth="3" fill="none" />
      <path d="M208 205 Q160 195, 125 178" stroke={hornWhite} strokeWidth="3" fill="none" />

      {/* 漆黒の下半身＆白い蛇腹リングレッグ */}
      <path d="M102 170 L95 228 L118 228 L116 188 Z" fill={blackBody} />
      <path d="M148 170 L155 228 L132 228 L134 188 Z" fill={blackBody} />
      {/* 脚の蛇腹リング */}
      {!silhouette && (
        <g stroke={hornWhite} strokeWidth="2.5" fill="none">
          <line x1="98" y1="198" x2="116" y2="198" />
          <line x1="96" y1="210" x2="117" y2="210" />
          <line x1="133" y1="198" x2="152" y2="198" />
          <line x1="132" y1="210" x2="154" y2="210" />
        </g>
      )}

      {/* 漆黒のスマート胴体 */}
      <path d="M92 120 L84 178 L166 178 L158 120 Z" fill={blackBody} />

      {/* 胸部の象徴的な2つの楕円オレンジ発光器官（ポポポポポ…と点滅） */}
      {!silhouette ? (
        <g stroke="none">
          <ellipse cx="108" cy="145" rx="10" ry="18" fill={glowOrange} />
          <ellipse cx="108" cy="145" rx="6" ry="12" fill={glowYellow} />
          <ellipse cx="108" cy="145" rx="2" ry="6" fill="#ffffff" />
          <ellipse cx="142" cy="145" rx="10" ry="18" fill={glowOrange} />
          <ellipse cx="142" cy="145" rx="6" ry="12" fill={glowYellow} />
          <ellipse cx="142" cy="145" rx="2" ry="6" fill="#ffffff" />
        </g>
      ) : (
        <g fill={secondary}>
          <ellipse cx="108" cy="145" rx="10" ry="18" />
          <ellipse cx="142" cy="145" rx="10" ry="18" />
        </g>
      )}

      {/* 両腕（蛇腹の腕と先端の白い突起） */}
      <path d="M86 130 L52 148 L44 140 L78 122 Z" fill={blackBody} />
      <polygon points="42,140 30,136 40,128" fill={hornWhite} />
      <path d="M164 130 L198 148 L206 140 L172 122 Z" fill={blackBody} />
      <polygon points="208,140 220,136 210,128" fill={hornWhite} />
      {/* 腕の蛇腹リング */}
      {!silhouette && (
        <g stroke={hornWhite} strokeWidth="2" fill="none">
          <line x1="68" y1="126" x2="62" y2="138" />
          <line x1="182" y1="126" x2="188" y2="138" />
        </g>
      )}

      {/* ゼットンの頭部（目・口のない不気味で完璧な宇宙造形） */}
      <ellipse cx="125" cy="95" rx="20" ry="26" fill={blackBody} />
      {/* 顔面中央の縦長スリット発光部 */}
      {!silhouette ? (
        <g stroke="none">
          <polygon points="122,76 128,76 126,114 124,114" fill={glowYellow} />
          <polygon points="123,82 127,82 126,108 124,108" fill="#ffffff" />
        </g>
      ) : (
        <polygon points="122,76 128,76 126,114 124,114" fill={secondary} />
      )}

      {/* 頭部から左右V字に優雅かつ威圧的に広がる白い大フラット角 */}
      <path d="M110 82 Q70 60, 44 38 Q66 34, 108 66 Z" fill={hornWhite} />
      <path d="M140 82 Q180 60, 206 38 Q184 34, 142 66 Z" fill={hornWhite} />

      {/* 1兆度の超高熱火球（両手から発生するエネルギーリング） */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="125" cy="148" r="8" fill={fireBall} opacity="0.85" />
          <circle cx="125" cy="148" r="4" fill={glowYellow} />
          <ellipse cx="125" cy="148" rx="14" ry="4" fill="none" stroke={glowYellow} strokeWidth="2" />
        </g>
      )}
    </g>
  );
}

/** No.59 バルタン星人 (宇宙忍者・特大銀色ハサミ・セミ頭・巨大黄色複眼) */
function BaltanSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const blueBody = silhouette ? primary : '#0284c7';
  const suitDark = silhouette ? secondary : '#0f172a';
  const scissorSilver = silhouette ? primary : '#e2e8f0';
  const scissorShadow = silhouette ? secondary : '#64748b';
  const eyeYellow = silhouette ? primary : '#facc15';
  const cloneAura = silhouette ? secondary : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 忍者の分身残像オーラ（左右にうっすらと浮かぶシルエット） */}
      {!silhouette && (
        <g opacity="0.3" fill="none" stroke={cloneAura} strokeWidth="2">
          <path d="M60 135 L20 100 Q15 65, 45 90" />
          <path d="M190 135 L230 100 Q235 65, 205 90" />
        </g>
      )}

      {/* 忍者の細身の脚部 */}
      <path d="M112 175 L104 228 L122 228 L120 188 Z" fill={suitDark} />
      <path d="M138 175 L146 228 L128 228 L130 188 Z" fill={suitDark} />

      {/* スマートな忍者スーツ胴体 */}
      <path d="M105 128 L96 182 L154 182 L145 128 Z" fill={blueBody} />
      {/* 腹部の蛇腹モールド */}
      {!silhouette && (
        <g stroke="#38bdf8" strokeWidth="2.5" fill="none">
          <line x1="104" y1="145" x2="146" y2="145" />
          <line x1="100" y1="158" x2="150" y2="158" />
          <line x1="98" y1="170" x2="152" y2="170" />
        </g>
      )}

      {/* ★ 左の特大ハサミ（V字開閉・銀の刃物光沢） ★ */}
      <path d="M102 135 L62 145 L48 128" stroke={blueBody} strokeWidth="10" strokeLinecap="round" fill="none" />
      {/* ハサミ上刃・下刃 */}
      <path d="M48 128 Q10 100, 6 68 Q36 90, 52 118 Z" fill={scissorSilver} />
      <path d="M48 128 Q10 156, 6 188 Q36 166, 52 138 Z" fill={scissorShadow} />
      {!silhouette && (
        <line x1="10" y1="78" x2="48" y2="124" stroke="#ffffff" strokeWidth="2" />
      )}

      {/* ★ 右の特大ハサミ（V字開閉・銀の刃物光沢） ★ */}
      <path d="M148 135 L188 145 L202 128" stroke={blueBody} strokeWidth="10" strokeLinecap="round" fill="none" />
      {/* ハサミ上刃・下刃 */}
      <path d="M202 128 Q240 100, 244 68 Q214 90, 198 118 Z" fill={scissorSilver} />
      <path d="M202 128 Q240 156, 244 188 Q214 166, 198 138 Z" fill={scissorShadow} />
      {!silhouette && (
        <line x1="240" y1="78" x2="202" y2="124" stroke="#ffffff" strokeWidth="2" />
      )}

      {/* セミのようなV字型の頭部 */}
      <path d="M108 128 L92 70 Q125 52, 158 70 L142 128 Z" fill={suitDark} />
      {/* 頭頂部のV字王冠突起 */}
      <polygon points="108,70 94,36 116,60" fill={blueBody} />
      <polygon points="142,70 156,36 134,60" fill={blueBody} />
      <polygon points="125,60 125,40 130,60" fill={scissorSilver} />

      {/* 大きく突き出た楕円形の黄色複眼（光彩グリッドモールド） */}
      <ellipse cx="102" cy="82" rx="12" ry="16" fill={eyeYellow} />
      <ellipse cx="148" cy="82" rx="12" ry="16" fill={eyeYellow} />
      {/* 複眼のキラキラハイライト */}
      <circle cx="100" cy="78" r="3.5" fill="#ffffff" stroke="none" />
      <circle cx="146" cy="78" r="3.5" fill="#ffffff" stroke="none" />
      {/* 口先の細い突起ノズル */}
      <polygon points="122,100 128,100 125,124" fill={scissorSilver} />
    </g>
  );
}

/** No.60 エレキング (湖の宇宙放電竜・三日月回転アンテナ・白黒牛柄・放電テール) */
function ElekingSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const creamBody = silhouette ? primary : '#fef9c3';
  const creamShadow = silhouette ? secondary : '#fef08a';
  const blackSpots = silhouette ? secondary : '#0f172a';
  const sparkCyan = silhouette ? secondary : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 長くうねる太い放電尾（前に向かって大きくカーブ） */}
      <path d="M135 180 Q205 210, 240 155 Q225 130, 180 158 Q148 168, 128 175 Z" fill={creamBody} />
      {/* 尻尾の斑点＆電撃スパーク */}
      {!silhouette && (
        <g stroke="none">
          <ellipse cx="195" cy="162" rx="12" ry="7" fill={blackSpots} />
          <ellipse cx="225" cy="150" rx="9" ry="6" fill={blackSpots} />
          {/* 尾先の電撃スパーク */}
          <polygon points="240,150 252,132 242,144 254,142 238,158" fill={sparkCyan} />
          <circle cx="248" cy="138" r="2" fill="#ffffff" />
        </g>
      )}

      {/* 丸っこく愛嬌のある下半身と2本脚 */}
      <ellipse cx="125" cy="170" rx="36" ry="30" fill={creamShadow} />
      <path d="M105 188 L98 228 L120 228 L118 196 Z" fill={creamBody} />
      <path d="M145 188 L152 228 L130 228 L132 196 Z" fill={creamBody} />
      <polygon points="96,228 102,216 110,228" fill={blackSpots} />
      <polygon points="140,228 146,216 154,228" fill={blackSpots} />

      {/* 胴体の黒い独特の幾何学牛柄模様（パズル状の黒斑点） */}
      {!silhouette && (
        <g stroke="none" fill={blackSpots}>
          <path d="M102 150 Q110 138, 122 152 Q112 165, 102 150 Z" />
          <path d="M130 162 Q145 152, 148 168 Q135 176, 130 162 Z" />
          <path d="M112 174 Q124 168, 132 180 Q122 186, 112 174 Z" />
        </g>
      )}

      {/* 小さく前に構えた可愛い両腕 */}
      <path d="M96 142 Q76 148, 68 136 Q80 126, 96 134 Z" fill={creamBody} />
      <path d="M154 142 Q174 148, 182 136 Q170 126, 154 134 Z" fill={creamBody} />

      {/* 特徴的なエレキングの頭部（目や鼻がなく、丸いおちょぼ口） */}
      <ellipse cx="125" cy="105" rx="24" ry="28" fill={creamBody} />
      {/* 頭部の黒いモールド斑点 */}
      {!silhouette && (
        <path d="M112 94 Q120 86, 128 95 Q118 104, 112 94 Z" fill={blackSpots} stroke="none" />
      )}
      {/* 丸いおちょぼ口（赤熱コア＆黒リップ） */}
      <ellipse cx="125" cy="116" rx="7" ry="8" fill={blackSpots} />
      <circle cx="125" cy="116" r="3.5" fill="#dc2626" stroke="none" />

      {/* ★ 頭部左右の回転する三日月型アンテナ（耳） ★ */}
      {/* 左の三日月アンテナ */}
      <path d="M104 94 Q80 62, 92 40 Q98 58, 110 80 Z" fill={blackSpots} />
      {/* 右の三日月アンテナ */}
      <path d="M146 94 Q170 62, 158 40 Q152 58, 140 80 Z" fill={blackSpots} />

      {/* アンテナの先端スパーク放電 */}
      {!silhouette && (
        <g stroke={sparkCyan} strokeWidth="2.5" fill="none">
          <path d="M92 40 L82 32 L94 28" />
          <path d="M158 40 L168 32 L156 28" />
          <circle cx="92" cy="40" r="3" fill={sparkCyan} stroke="none" />
          <circle cx="158" cy="40" r="3" fill={sparkCyan} stroke="none" />
        </g>
      )}
    </g>
  );
}

/* ==========================================================================
   ⚡ 大人気ポケモン・スーパースター第3弾 (No.61〜68: ミュウツー・ゲンガー・カイオーガ・グラードン・ルギア・ホウオウ・ガブリアス・アルセウス)
   ========================================================================== */

/** No.61 ミュウツー (最強のサイコ戦士・白銀と紫・首後ろのサイコパイプ・念動球) */
function MewtwoSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const whiteBody = silhouette ? primary : '#f3e8ff';
  const whiteLight = silhouette ? primary : '#ffffff';
  const purpleTail = silhouette ? secondary : '#7e22ce';
  const purpleDark = silhouette ? secondary : '#581c87';
  const psychoCyan = silhouette ? secondary : '#38bdf8';
  const eyePurple = silhouette ? primary : '#a855f7';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ 太く優美な紫色の巨大テール（後ろから前へダイナミックにうねる） ★ */}
      <path d="M135 168 Q195 210, 215 155 Q225 110, 185 125 Q172 148, 130 152 Z" fill={purpleTail} />
      <path d="M185 125 Q172 148, 130 152 Q155 185, 195 165 Z" fill={purpleDark} opacity="0.6" stroke="none" />

      {/* 引き締まった下半身＆逆関節レッグ */}
      <ellipse cx="120" cy="170" rx="24" ry="20" fill={purpleTail} />
      <path d="M108 168 L100 228 L118 228 L120 188 Z" fill={whiteBody} />
      <path d="M138 168 L146 228 L128 228 L130 188 Z" fill={whiteBody} />
      {/* 2本の丸い足指 */}
      <circle cx="106" cy="226" r="4" fill={whiteLight} />
      <circle cx="114" cy="226" r="4" fill={whiteLight} />
      <circle cx="134" cy="226" r="4" fill={whiteLight} />
      <circle cx="142" cy="226" r="4" fill={whiteLight} />

      {/* スマートで強靭な胸部＆胴体（白銀と胸部プレート） */}
      <path d="M106 120 L98 168 L138 168 L132 120 Z" fill={whiteBody} />
      {/* 首の後ろから背中へとつながるサイコパイプ */}
      <path d="M115 88 Q85 96, 108 128" stroke={purpleTail} strokeWidth="7" fill="none" />

      {/* 左手（掌にサイコブレイク念動球を展開） */}
      <path d="M102 126 L76 138 L60 126" stroke={whiteBody} strokeWidth="7" strokeLinecap="round" fill="none" />
      {/* 3本指の吸盤 */}
      <circle cx="56" cy="124" r="3.5" fill={whiteBody} />
      <circle cx="62" cy="120" r="3.5" fill={whiteBody} />
      {/* 渦巻く巨大サイコボール */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="50" cy="120" r="14" fill={psychoCyan} opacity="0.85" />
          <circle cx="50" cy="120" r="8" fill="#c084fc" opacity="0.9" />
          <circle cx="50" cy="120" r="4" fill="#ffffff" />
          <ellipse cx="50" cy="120" rx="18" ry="5" fill="none" stroke="#ffffff" strokeWidth="1.5" />
        </g>
      )}

      {/* 右手 */}
      <path d="M132 126 L158 138 L170 126" stroke={whiteBody} strokeWidth="7" strokeLinecap="round" fill="none" />
      <circle cx="174" cy="124" r="3.5" fill={whiteBody} />

      {/* ミュウツーの頭部＆短い角状の突起 */}
      <path d="M112 110 L110 84 L124 70 L138 84 L136 110 Z" fill={whiteBody} />
      {/* 左右の小さな角 */}
      <polygon points="108,80 98,66 114,74" fill={whiteBody} />
      <polygon points="140,80 150,66 134,74" fill={whiteBody} />

      {/* 冷徹で力強い眼光（紫の瞳＆キャッチライト） */}
      <polygon points="112,88 122,84 120,92 110,91" fill={eyePurple} />
      <circle cx="116" cy="87" r="1.5" fill="#ffffff" stroke="none" />
      <polygon points="136,88 126,84 128,92 138,91" fill={eyePurple} />
      <circle cx="132" cy="87" r="1.5" fill="#ffffff" stroke="none" />
    </g>
  );
}

/** No.62 ゲンガー (いたずらシャドー・真紅の釣り目・大口の白い歯・ゴーストトゲ) */
function GengarSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const gengarPurple = silhouette ? primary : '#6b21a8';
  const shadowDark = silhouette ? secondary : '#3b0764';
  const eyeRed = silhouette ? primary : '#ef4444';
  const teethWhite = silhouette ? primary : '#f8fafc';
  const auraPurple = silhouette ? secondary : '#a855f7';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 立ち上るゴーストオーラ煙 */}
      {!silhouette && (
        <g fill="none" stroke={auraPurple} strokeWidth="2.5" opacity="0.4">
          <path d="M60 210 Q45 180, 55 150" />
          <path d="M190 210 Q205 180, 195 150" />
        </g>
      )}

      {/* 背中のゴーストトゲ棘列 */}
      <polygon points="90,92 68,78 92,104" fill={shadowDark} />
      <polygon points="160,92 182,78 158,104" fill={shadowDark} />
      <polygon points="125,72 125,50 134,72" fill={shadowDark} />

      {/* 丸っこくずんぐりした愛嬌あるシャドー巨体 */}
      <ellipse cx="125" cy="150" rx="58" ry="52" fill={gengarPurple} />

      {/* 短い手足 */}
      <ellipse cx="70" cy="158" rx="16" ry="14" fill={gengarPurple} />
      <polygon points="56,156 50,154 54,162" fill={shadowDark} />
      <ellipse cx="180" cy="158" rx="16" ry="14" fill={gengarPurple} />
      <polygon points="194,156 200,154 196,162" fill={shadowDark} />
      <ellipse cx="98" cy="198" rx="18" ry="14" fill={shadowDark} />
      <ellipse cx="152" cy="198" rx="18" ry="14" fill={shadowDark} />

      {/* 頭部の2本の尖った悪魔耳 */}
      <polygon points="86,108 70,64 105,92" fill={gengarPurple} />
      <polygon points="164,108 180,64 145,92" fill={gengarPurple} />

      {/* 真っ赤ないたずら釣り目（邪悪で可愛いハイライト） */}
      <polygon points="94,124 114,118 108,134 90,132" fill={eyeRed} />
      <circle cx="104" cy="126" r="2.2" fill="#0f172a" stroke="none" />
      <circle cx="102" cy="124" r="1" fill="#ffffff" stroke="none" />

      <polygon points="156,124 136,118 142,134 160,132" fill={eyeRed} />
      <circle cx="146" cy="126" r="2.2" fill="#0f172a" stroke="none" />
      <circle cx="148" cy="124" r="1" fill="#ffffff" stroke="none" />

      {/* ★ ニヤリと顔いっぱいに裂けた大口＆隙間なく並ぶ白い歯 ★ */}
      <path d="M85 146 Q125 186, 165 146 Q125 160, 85 146 Z" fill={shadowDark} />
      {/* 隙間なく並ぶ白いブロック歯 */}
      {!silhouette && (
        <g fill={teethWhite} stroke={outline} strokeWidth="1.5">
          <polygon points="88,148 95,156 102,149" />
          <polygon points="102,149 109,158 116,151" />
          <polygon points="116,151 123,160 130,152" />
          <polygon points="130,152 137,160 144,151" />
          <polygon points="144,151 151,158 158,149" />
          <polygon points="158,149 164,155 166,147" />
        </g>
      )}
    </g>
  );
}

/** No.63 カイオーガ (大海原の王者・深海シャチ竜・紅い古代ルーン・大ヒレ) */
function KyogreSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const blueOcean = silhouette ? primary : '#1d4ed8';
  const blueDark = silhouette ? secondary : '#1e3a8a';
  const runeRed = silhouette ? secondary : '#ef4444';
  const whiteBelly = silhouette ? primary : '#f8fafc';
  const eyeYellow = silhouette ? primary : '#facc15';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 渦巻く水流エフェクト */}
      {!silhouette && (
        <g fill="none" stroke="#38bdf8" strokeWidth="2.5" opacity="0.5">
          <path d="M20 200 Q70 230, 130 215 Q190 200, 240 220" />
        </g>
      )}

      {/* 二股に分かれた巨大なシャチ尾ビレ */}
      <path d="M125 182 L98 230 L118 214 L125 224 L132 214 L152 230 Z" fill={blueDark} />

      {/* ★ 左右に雄大に広がる巨大なシャチ大ヒレ ★ */}
      {/* 左ヒレ＆4本爪 */}
      <path d="M85 135 Q18 112, 6 135 Q14 162, 60 164 L82 155 Z" fill={blueOcean} />
      <polygon points="6,135 0,132 4,140" fill={whiteBelly} />
      <polygon points="10,148 4,146 8,154" fill={whiteBelly} />
      <polygon points="18,158 12,156 16,163" fill={whiteBelly} />
      <polygon points="28,164 22,163 26,168" fill={whiteBelly} />

      {/* 右ヒレ＆4本爪 */}
      <path d="M165 135 Q232 112, 244 135 Q236 162, 190 164 L168 155 Z" fill={blueOcean} />
      <polygon points="244,135 250,132 246,140" fill={whiteBelly} />
      <polygon points="240,148 246,146 242,154" fill={whiteBelly} />
      <polygon points="232,158 238,156 234,163" fill={whiteBelly} />
      <polygon points="222,164 228,163 224,168" fill={whiteBelly} />

      {/* ヒレに刻まれた紅い古代アルファルーン（神秘的な発光線） */}
      {!silhouette && (
        <g stroke={runeRed} strokeWidth="4" fill="none" strokeLinecap="round">
          <path d="M32 135 L65 146 M42 128 L54 154" />
          <path d="M218 135 L185 146 M208 128 L196 154" />
        </g>
      )}

      {/* 重厚で優美な深海シャチボディ */}
      <ellipse cx="125" cy="142" rx="46" ry="52" fill={blueOcean} />
      {/* 純白の腹部プレート */}
      <path d="M104 122 Q125 138, 146 122 Q142 174, 125 188 Q108 174, 104 122 Z" fill={whiteBelly} />

      {/* 額の白いオーバルマーク＆黄金の眼球 */}
      <ellipse cx="104" cy="106" rx="5" ry="4" fill={whiteBelly} stroke="none" />
      <ellipse cx="146" cy="106" rx="5" ry="4" fill={whiteBelly} stroke="none" />
      <circle cx="98" cy="116" r="3.5" fill={eyeYellow} />
      <circle cx="98" cy="116" r="1.5" fill="#0f172a" stroke="none" />
      <circle cx="152" cy="116" r="3.5" fill={eyeYellow} />
      <circle cx="152" cy="116" r="1.5" fill="#0f172a" stroke="none" />

      {/* アゴの紅いルーンライン */}
      {!silhouette && (
        <path d="M112 128 Q125 134, 138 128" stroke={runeRed} strokeWidth="3" fill="none" strokeLinecap="round" />
      )}
    </g>
  );
}

/** No.64 グラードン (大陸の覇者・深紅の溶岩装甲・黒い溝ライン・大顎＆ブレード棘) */
function GroudonSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const magmaRed = silhouette ? primary : '#dc2626';
  const magmaDark = silhouette ? secondary : '#991b1b';
  const armorBlack = silhouette ? secondary : '#0f172a';
  const bladeWhite = silhouette ? primary : '#f8fafc';
  const eyeYellow = silhouette ? primary : '#fbbf24';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 地割れマグマの破片 */}
      {!silhouette && (
        <g stroke="none" fill="#ea580c" opacity="0.6">
          <polygon points="30,225 45,215 50,228" />
          <polygon points="210,225 225,215 220,228" />
        </g>
      )}

      {/* 太いブレード状の巨大尾 */}
      <path d="M140 180 L212 202 L238 185 L186 160 Z" fill={magmaDark} />
      <polygon points="202,198 218,184 234,192" fill={bladeWhite} />
      <polygon points="180,178 192,166 204,178" fill={bladeWhite} />

      {/* 重装甲の2本脚＆白いツメ */}
      <path d="M98 175 L86 226 L120 226 L118 185 Z" fill={magmaRed} />
      <polygon points="82,226 88,214 96,226" fill={bladeWhite} />
      <polygon points="98,226 104,214 112,226" fill={bladeWhite} />
      <polygon points="114,226 120,214 126,226" fill={bladeWhite} />

      <path d="M152 175 L164 226 L130 226 L132 185 Z" fill={magmaRed} />
      <polygon points="134,226 140,214 148,226" fill={bladeWhite} />
      <polygon points="150,226 156,214 164,226" fill={bladeWhite} />
      <polygon points="166,226 172,214 180,226" fill={bladeWhite} />

      {/* 大陸装甲の重厚な胴体 */}
      <path d="M88 122 L78 185 L152 185 L144 118 Z" fill={magmaRed} />
      {/* 体側に並ぶ白いブレードトゲ */}
      <polygon points="78,132 60,136 78,144" fill={bladeWhite} />
      <polygon points="76,148 58,152 76,160" fill={bladeWhite} />
      <polygon points="76,164 60,168 76,176" fill={bladeWhite} />

      {/* ★ 溶岩溝ライン（黒い古代溝＆内部のオメガルーン） ★ */}
      {!silhouette && (
        <g stroke={armorBlack} strokeWidth="4" fill="none" strokeLinecap="round">
          <path d="M96 135 L132 135 L126 168 L100 168" />
          <path d="M114 135 L114 168" />
        </g>
      )}

      {/* 剛腕＆白い鉤爪 */}
      <path d="M88 135 L56 148 L46 138 L76 124 Z" fill={magmaRed} />
      <polygon points="46,138 34,136 42,126" fill={bladeWhite} />
      <polygon points="48,144 36,146 44,136" fill={bladeWhite} />

      {/* グラードンの頭部（マグマヘルメット重装甲） */}
      <path d="M118 118 L114 74 L86 74 L60 95 L64 110 L96 118 Z" fill={magmaRed} />
      {/* 頭部横の白い耳ブレード */}
      <polygon points="96,76 118,58 108,84" fill={bladeWhite} />
      <polygon points="84,76 70,62 80,84" fill={bladeWhite} />

      {/* 鋭い牙並び口 */}
      <path d="M64 104 L88 108 L88 114 L64 110 Z" fill={armorBlack} />
      <polygon points="66,104 70,110 74,104" fill={bladeWhite} />
      <polygon points="76,104 80,110 84,104" fill={bladeWhite} />

      {/* 黄金の睨み目 */}
      <circle cx="82" cy="88" r="5" fill={eyeYellow} />
      <circle cx="82" cy="88" r="2.2" fill="#0f172a" stroke="none" />
      <circle cx="80" cy="86" r="1" fill="#ffffff" stroke="none" />
    </g>
  );
}

/** No.65 ルギア (海の守護神・銀白色の鳥竜・手の形の大翼・紺碧アイマスク) */
function LugiaSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const whiteBody = silhouette ? primary : '#f1f5f9';
  const darkNavy = silhouette ? secondary : '#1e3a8a';
  const bellyBlue = silhouette ? secondary : '#bae6fd';
  const aeroCyan = silhouette ? secondary : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* エアロブラストの渦巻く気流リング */}
      {!silhouette && (
        <g fill="none" stroke={aeroCyan} strokeWidth="2.5" opacity="0.6">
          <ellipse cx="125" cy="140" rx="90" ry="24" transform="rotate(-15 125 140)" />
        </g>
      )}

      {/* 菱形尾びれ */}
      <path d="M125 182 L112 230 L125 218 L138 230 Z" fill={darkNavy} />

      {/* ★ 左の手のひら翼（指が5本に分かれた大翼） ★ */}
      <path d="M102 135 Q40 82, 8 98 Q14 114, 28 114 Q24 128, 40 128 Q36 142, 54 142 Q50 155, 68 152 L98 152 Z" fill={whiteBody} />

      {/* ★ 右の手のひら翼（指が5本に分かれた大翼） ★ */}
      <path d="M148 135 Q210 82, 242 98 Q236 114, 222 114 Q226 128, 210 128 Q214 142, 196 142 Q200 155, 182 152 L152 152 Z" fill={whiteBody} />

      {/* 背中の紺色のひし形突起（大2列） */}
      <polygon points="112,112 95,90 115,104" fill={darkNavy} />
      <polygon points="138,112 155,90 135,104" fill={darkNavy} />

      {/* 優美な流線型ボディ＆淡い水色腹部 */}
      <ellipse cx="125" cy="148" rx="32" ry="42" fill={whiteBody} />
      <ellipse cx="125" cy="156" rx="18" ry="26" fill={bellyBlue} opacity="0.7" />

      {/* スマートで長い首と頭部 */}
      <path d="M116 125 L114 78 L125 60 L136 78 L134 125 Z" fill={whiteBody} />

      {/* 目を覆う鋭い紺碧アイマスク */}
      <polygon points="114,74 96,66 116,82" fill={darkNavy} />
      <circle cx="108" cy="74" r="2.2" fill="#ffffff" stroke="none" />
      <polygon points="136,74 154,66 134,82" fill={darkNavy} />
      <circle cx="142" cy="74" r="2.2" fill="#ffffff" stroke="none" />
    </g>
  );
}

/** No.66 ホウオウ (七色の不死鳥・深紅と緑の翼・黄金の冠＆三ツ又尾羽) */
function HoOhSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const redWing = silhouette ? primary : '#ef4444';
  const greenTip = silhouette ? secondary : '#15803d';
  const goldBody = silhouette ? secondary : '#facc15';
  const beakBlack = silhouette ? secondary : '#0f172a';
  const rainbowAura = silhouette ? secondary : '#ec4899';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 虹の聖なる光輪オーラ */}
      {!silhouette && (
        <g fill="none" strokeWidth="2.5" opacity="0.5">
          <ellipse cx="125" cy="130" rx="95" ry="50" stroke={rainbowAura} />
          <ellipse cx="125" cy="130" rx="85" ry="42" stroke={goldBody} />
        </g>
      )}

      {/* 黄金の三ツ又尾羽（流麗に垂れ下がる） */}
      <path d="M118 178 L78 234 L106 212 L125 238 L144 212 L172 234 L132 178 Z" fill={goldBody} />

      {/* ★ 絢爛豪華な左翼（赤基調・翼端グリーン） ★ */}
      <path d="M102 128 Q38 45, 6 68 Q12 120, 62 146 L98 146 Z" fill={redWing} />
      <polygon points="6,68 0,84 16,92 6,105 26,110 16,122 36,126" fill={greenTip} />

      {/* ★ 絢爛豪華な右翼（赤基調・翼端グリーン） ★ */}
      <path d="M148 128 Q212 45, 244 68 Q238 120, 188 146 L152 146 Z" fill={redWing} />
      <polygon points="244,68 250,84 234,92 244,105 224,110 234,122 214,126" fill={greenTip} />

      {/* 聖なる不死鳥の胴体 */}
      <ellipse cx="125" cy="144" rx="26" ry="34" fill={redWing} />
      <ellipse cx="125" cy="150" rx="16" ry="22" fill="#fef08a" />

      {/* 首と白い顔面 */}
      <path d="M116 120 L116 82 L134 82 L134 120 Z" fill={greenTip} />
      <circle cx="125" cy="78" r="16" fill="#f8fafc" />

      {/* 頭頂の黄金の王冠トサカ（3本の王冠羽根） */}
      <polygon points="116,65 102,40 120,58" fill={goldBody} />
      <polygon points="125,65 125,34 130,58" fill={goldBody} />
      <polygon points="134,65 148,40 130,58" fill={goldBody} />

      {/* 黒い嘴と赤いアイライン */}
      <polygon points="120,80 130,80 125,95" fill={beakBlack} />
      <circle cx="116" cy="74" r="3" fill="#ef4444" />
      <circle cx="116" cy="74" r="1" fill="#ffffff" stroke="none" />
      <circle cx="134" cy="74" r="3" fill="#ef4444" />
      <circle cx="134" cy="74" r="1" fill="#ffffff" stroke="none" />
    </g>
  );
}

/** No.67 ガブリアス (音速マッハ竜・ジェットエンジン角・額の黄星・両腕ブレード) */
function GarchompSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const navy = silhouette ? primary : '#1e3a8a';
  const bellyRed = silhouette ? secondary : '#b91c1c';
  const starGold = silhouette ? secondary : '#facc15';
  const finSilver = silhouette ? primary : '#cbd5e1';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* サメのような背びれ（切れ込み付き）＆尾 */}
      <polygon points="125,115 162,72 144,118" fill={finSilver} />
      <polygon points="152,88 158,82 148,92" fill={navy} />
      <path d="M130 175 L188 206 L224 190 L172 168 Z" fill={navy} />

      {/* 力強い脚部 */}
      <path d="M104 170 L96 222 L118 222 L116 186 Z" fill={navy} />
      <polygon points="92,222 98,212 104,222" fill={finSilver} />
      <path d="M144 170 L152 222 L130 222 L134 186 Z" fill={navy} />
      <polygon points="144,222 150,212 156,222" fill={finSilver} />

      {/* マッハボディ＆赤い胸部プレート */}
      <path d="M98 125 L92 182 L158 182 L150 125 Z" fill={navy} />
      <path d="M104 130 Q125 142, 146 130 Q142 178, 125 182 Q108 178, 104 130 Z" fill={bellyRed} />

      {/* ★ 両腕の鋭利な大型カマブレード（音速斬り） ★ */}
      <path d="M98 130 L60 144 L40 126 L76 120 Z" fill={navy} />
      <polygon points="40,126 14,132 48,148" fill={finSilver} />
      <path d="M150 130 L188 144 L208 126 L174 120 Z" fill={navy} />
      <polygon points="208,126 234,132 200,148" fill={finSilver} />

      {/* サメ頭部とジェットエンジンノズル状の左右突起 */}
      <path d="M112 115 L110 80 L125 65 L140 80 L138 115 Z" fill={navy} />
      {/* 左右のジェット突起 */}
      <rect x="80" y="76" width="30" height="14" rx="4" fill={navy} />
      <ellipse cx="80" cy="83" rx="5" ry="7" fill="#3b82f6" />
      <rect x="140" y="76" width="30" height="14" rx="4" fill={navy} />
      <ellipse cx="170" cy="83" rx="5" ry="7" fill="#3b82f6" />

      {/* 額の黄色い星マーク */}
      {!silhouette && (
        <polygon points="125,72 127,77 132,78 128,82 130,87 125,84 120,87 122,82 118,78 123,77" fill={starGold} stroke="none" />
      )}

      {/* 鋭い牙並びと黄色の猛禽アイ */}
      <circle cx="116" cy="92" r="3.5" fill="#facc15" />
      <circle cx="116" cy="92" r="1.8" fill="#0f172a" stroke="none" />
      <circle cx="134" cy="92" r="3.5" fill="#facc15" />
      <circle cx="134" cy="92" r="1.8" fill="#0f172a" stroke="none" />
    </g>
  );
}

/** No.68 アルセウス (全知全能の創世神・白銀神馬・黄金の千手車輪リング・十字宝玉) */
function ArceusSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const whiteGod = silhouette ? primary : '#f8fafc';
  const goldWheel = silhouette ? secondary : '#facc15';
  const jewelGreen = silhouette ? secondary : '#10b981';
  const jewelRed = silhouette ? secondary : '#ef4444';
  const darkFace = silhouette ? secondary : '#1e293b';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 聖なるさばきのつぶて光輪オーラ */}
      {!silhouette && (
        <g stroke="none" fill={goldWheel} opacity="0.4">
          <circle cx="50" cy="60" r="4" />
          <circle cx="200" cy="60" r="4" />
          <circle cx="40" cy="180" r="3" />
          <circle cx="210" cy="180" r="3" />
        </g>
      )}

      {/* ★ 胴体を取り囲む巨大な黄金の千手車輪リング（十字宝玉） ★ */}
      <ellipse cx="125" cy="142" rx="52" ry="52" fill="none" stroke={goldWheel} strokeWidth="11" />
      {/* 車輪の4本の十字スポーク突起 */}
      <polygon points="125,82 118,94 132,94" fill={goldWheel} />
      <polygon points="125,202 118,190 132,190" fill={goldWheel} />
      <polygon points="65,142 77,135 77,149" fill={goldWheel} />
      <polygon points="185,142 173,135 173,149" fill={goldWheel} />
      {/* 車輪の宝玉（エメラルド＆ルビー） */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="88" cy="105" r="6" fill={jewelGreen} />
          <circle cx="162" cy="105" r="6" fill={jewelGreen} />
          <circle cx="88" cy="179" r="6" fill={jewelRed} />
          <circle cx="162" cy="179" r="6" fill={jewelRed} />
          <circle cx="88" cy="105" r="2" fill="#ffffff" />
          <circle cx="162" cy="105" r="2" fill="#ffffff" />
        </g>
      )}

      {/* 4本の優美な神脚（金蹄） */}
      <path d="M104 155 L90 226 L106 226 L114 165 Z" fill={whiteGod} />
      <path d="M144 155 L158 226 L142 226 L134 165 Z" fill={whiteGod} />
      <polygon points="88,226 96,216 104,226" fill={goldWheel} />
      <polygon points="144,226 152,216 160,226" fill={goldWheel} />

      {/* 白く神聖な四足歩行の神獣ボディ */}
      <ellipse cx="125" cy="146" rx="36" ry="26" fill={whiteGod} />
      <path d="M114 136 Q125 144, 136 136 Q134 162, 125 164 Q116 162, 114 136 Z" fill={darkFace} />

      {/* 優雅に伸びる首と後頭部の神鬣 */}
      <path d="M120 132 L116 75 L134 75 L130 132 Z" fill={whiteGod} />
      {/* 後頭部から後ろへ優美に流れる長い鬣 */}
      <path d="M118 64 Q72 52, 54 68 Q88 84, 118 78 Z" fill={whiteGod} />
      <path d="M130 64 Q176 52, 194 68 Q160 84, 130 78 Z" fill={whiteGod} />

      {/* アルセウスのダークフェイス面 */}
      <polygon points="125,54 114,75 136,75" fill={darkFace} />
      {/* 神秘の赤い瞳＆緑の虹彩 */}
      <circle cx="118" cy="68" r="3" fill="#ef4444" />
      <circle cx="118" cy="68" r="1.2" fill={jewelGreen} stroke="none" />
      <circle cx="132" cy="68" r="3" fill="#ef4444" />
      <circle cx="132" cy="68" r="1.2" fill={jewelGreen} stroke="none" />
      {/* 額の黄金の十字額飾り */}
      <polygon points="125,48 122,58 128,58" fill={goldWheel} />
    </g>
  );
}

/* ==========================================================================
   😈 ドラクエ風・伝説の4大魔王 (No.45〜48: りゅうおう・ハーゴン＆シドー・ダークドレアム・デスピサロ)
   ========================================================================== */

/** No.45 りゅうおう (紫の巨大悪魔竜、コウモリの大翼、黄金の2本角＆首輪、灼熱の業火) */
function RyuoSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const purpleScale = silhouette ? primary : '#7e22ce';
  const darkPurple = silhouette ? secondary : '#4c1d95';
  const wingMembrane = silhouette ? secondary : '#c026d3';
  const goldTrim = silhouette ? secondary : '#facc15';
  const bellyCream = silhouette ? secondary : '#fde047';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ 背中に広がる巨大な悪魔コウモリ翼 ★ */}
      <polygon points="108,132 16,45 48,96 20,126 62,135 45,165 104,155" fill={wingMembrane} />
      <polygon points="152,132 244,45 212,96 240,126 198,135 215,165 156,155" fill={wingMembrane} />
      <path d="M108 132 L16 45 L48 96 L20 126" fill="none" stroke={darkPurple} strokeWidth="5" strokeLinecap="round" />
      <path d="M152 132 L244 45 L212 96 L240 126" fill="none" stroke={darkPurple} strokeWidth="5" strokeLinecap="round" />

      {/* 太く長大な紫ドラゴンの尻尾＆トゲ */}
      <path d="M90 185 Q28 205, 18 158 Q45 168, 95 168 Z" fill={purpleScale} />
      <polygon points="22,158 10,145 28,148" fill={goldTrim} />

      {/* 威風堂々たる竜王の巨体＆黄金の蛇腹お腹 */}
      <ellipse cx="130" cy="168" rx="48" ry="44" fill={purpleScale} />
      <ellipse cx="130" cy="172" rx="28" ry="32" fill={bellyCream} stroke="none" />
      {!silhouette && (
        <g stroke="#b45309" strokeWidth="2.5" fill="none">
          <line x1="106" y1="156" x2="154" y2="156" />
          <line x1="104" y1="170" x2="156" y2="170" />
          <line x1="108" y1="184" x2="152" y2="184" />
        </g>
      )}

      {/* 強靭な後ろ足と鋭い黄金のツメ */}
      <rect x="82" y="194" width="26" height="30" rx="8" fill={darkPurple} />
      <rect x="152" y="194" width="26" height="30" rx="8" fill={darkPurple} />
      <polygon points="78,224 86,214 92,224" fill={goldTrim} />
      <polygon points="92,224 100,214 106,224" fill={goldTrim} />
      <polygon points="148,224 156,214 162,224" fill={goldTrim} />
      <polygon points="162,224 170,214 176,224" fill={goldTrim} />

      {/* 首元の黄金のトゲ付き魔王カラー（首輪） */}
      <ellipse cx="130" cy="126" rx="34" ry="12" fill={goldTrim} />
      <polygon points="98,126 84,118 96,118" fill="#ffffff" />
      <polygon points="162,126 176,118 164,118" fill="#ffffff" />

      {/* たくましい両腕 */}
      <path d="M94 140 L64 158 L74 172 L102 154 Z" fill={purpleScale} />
      <path d="M166 140 L196 158 L186 172 L158 154 Z" fill={purpleScale} />

      {/* ★ 天を衝く2本の巨大な黄金の竜王角 ★ */}
      <path d="M108 72 Q70 30, 52 14 Q84 36, 116 62 Z" fill={goldTrim} />
      <path d="M152 72 Q190 30, 208 14 Q176 36, 144 62 Z" fill={goldTrim} />

      {/* 竜王の威厳あるドラゴンヘッド */}
      <ellipse cx="130" cy="86" rx="36" ry="30" fill={purpleScale} />
      <ellipse cx="130" cy="100" rx="28" ry="16" fill={darkPurple} />

      {/* 口から溢れ出す灼熱の煉獄火炎（ベギラゴン） */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="130" cy="112" r="10" fill="#ef4444" opacity="0.85" />
          <circle cx="130" cy="112" r="6" fill="#fde047" />
        </g>
      )}

      {/* 紅蓮に輝く魔王の眼光＆鋭い牙 */}
      {!silhouette && (
        <g>
          <polygon points="104,76 122,82 110,90" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
          <circle cx="114" cy="82" r="2.5" fill="#fef08a" stroke="none" />
          <polygon points="156,76 138,82 150,90" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
          <circle cx="146" cy="82" r="2.5" fill="#fef08a" stroke="none" />
          <polygon points="114,102 118,114 122,102" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
          <polygon points="138,102 142,114 146,102" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
        </g>
      )}
    </g>
  );
}

/** No.46 ハーゴン＆シドー (6本腕の蒼き破壊神シドー、ドクロ冠、大蛇の尾、邪神官の魔杖) */
function HargonSidohSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const cyanBody = silhouette ? primary : '#0284c7';
  const deepBlue = silhouette ? secondary : '#1e3a8a';
  const hornGold = silhouette ? secondary : '#fde047';
  const robePurple = silhouette ? secondary : '#7e22ce';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 背中の邪神ウイング */}
      <polygon points="105,120 28,68 48,118 24,142 98,145" fill={deepBlue} />
      <polygon points="155,120 232,68 212,118 236,142 162,145" fill={deepBlue} />

      {/* とぐろを巻く長い大蛇の尻尾 */}
      <path d="M95 190 Q28 210, 22 168 Q40 148, 62 172 Q82 182, 102 178 Z" fill={cyanBody} />

      {/* ★ 破壊神シドー象徴の「6本の剛腕（左右3対）」 ★ */}
      <path d="M96 122 L46 102 L54 118 L92 134 Z" fill={cyanBody} />
      <path d="M92 144 L42 142 L48 158 L92 156 Z" fill={cyanBody} />
      <path d="M96 164 L56 176 L64 190 L100 176 Z" fill={cyanBody} />

      <path d="M164 122 L214 102 L206 118 L168 134 Z" fill={cyanBody} />
      <path d="M168 144 L218 142 L212 158 L168 156 Z" fill={cyanBody} />
      <path d="M164 164 L204 176 L196 190 L160 176 Z" fill={cyanBody} />

      {/* 右手に握る大神官ハーゴンの邪神の杖 */}
      <line x1="214" y1="62" x2="202" y2="195" stroke={hornGold} strokeWidth="5" strokeLinecap="round" />
      <circle cx="214" cy="58" r="11" fill={robePurple} stroke={hornGold} strokeWidth="3" />

      {/* 筋骨隆々の蒼き邪神の胴体 */}
      <ellipse cx="130" cy="164" rx="46" ry="42" fill={cyanBody} />
      <ellipse cx="130" cy="168" rx="28" ry="28" fill={deepBlue} stroke="none" />

      {/* 強靭な両脚 */}
      <rect x="86" y="194" width="26" height="28" rx="8" fill={cyanBody} />
      <rect x="148" y="194" width="26" height="28" rx="8" fill={cyanBody} />

      {/* ★ 湾曲する2本の巨大な悪魔角 ＆ 頭上のドクロ紋章 ★ */}
      <path d="M104 72 Q58 28, 44 58 Q68 58, 108 82 Z" fill={hornGold} />
      <path d="M156 72 Q202 28, 216 58 Q192 58, 152 82 Z" fill={hornGold} />

      {/* 破壊神の猛々しい頭部 */}
      <ellipse cx="130" cy="86" rx="36" ry="30" fill={cyanBody} />
      <circle cx="130" cy="62" r="9" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />

      {/* 邪悪に光る黄金の瞳と大口の牙 */}
      {!silhouette && (
        <g>
          <polygon points="106,78 122,84 110,92" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
          <polygon points="154,78 138,84 150,92" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
          <rect x="112" y="98" width="36" height="12" rx="4" fill="#991b1b" stroke="#0f172a" strokeWidth="2" />
          <polygon points="116,98 120,106 124,98" fill="#ffffff" stroke="none" />
          <polygon points="136,98 140,106 144,98" fill="#ffffff" stroke="none" />
        </g>
      )}
    </g>
  );
}

/** No.47 ダークドレアム (二刀流の巨大魔神剣、4本角の魔神兜、真紅のマント、筋骨隆々の破壊神) */
function DarkDreambSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const armorPurple = silhouette ? primary : '#4338ca';
  const capeRed = silhouette ? secondary : '#dc2626';
  const goldArmor = silhouette ? secondary : '#facc15';
  const bladeSilver = silhouette ? secondary : '#e2e8f0';
  const bladeGlow = silhouette ? secondary : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ 背後に大きくひるがえる真紅の魔王マント ★ */}
      <path
        d="M84 102 C38 125, 26 185, 42 220 C85 208, 175 208, 218 220 C234 185, 222 125, 176 102 Z"
        fill={capeRed}
      />

      {/* ★ 左右に構えた超巨大な「二刀流の魔神剣 (DUAL DEMON GOD SWORDS)」 ★ */}
      {/* 左の大剣 */}
      <g>
        <polygon points="36,152 10,24 34,14 54,144" fill={bladeSilver} />
        {!silhouette && (
          <line x1="24" y1="22" x2="44" y2="144" stroke={bladeGlow} strokeWidth="3" />
        )}
        <rect x="26" y="144" width="36" height="10" rx="3" transform="rotate(-12 44 149)" fill={goldArmor} />
        <rect x="38" y="154" width="12" height="24" rx="3" transform="rotate(-12 44 166)" fill="#78350f" />
      </g>
      {/* 右の大剣 */}
      <g>
        <polygon points="224,152 250,24 226,14 206,144" fill={bladeSilver} />
        {!silhouette && (
          <line x1="236" y1="22" x2="216" y2="144" stroke={bladeGlow} strokeWidth="3" />
        )}
        <rect x="198" y="144" width="36" height="10" rx="3" transform="rotate(12 216 149)" fill={goldArmor} />
        <rect x="210" y="154" width="12" height="24" rx="3" transform="rotate(12 216 166)" fill="#78350f" />
      </g>

      {/* 鋼の重厚な両脚ブーツ */}
      <rect x="92" y="186" width="28" height="36" rx="6" fill={armorPurple} />
      <rect x="140" y="186" width="28" height="36" rx="6" fill={armorPurple} />
      <rect x="90" y="198" width="32" height="10" rx="3" fill={goldArmor} />
      <rect x="138" y="198" width="32" height="10" rx="3" fill={goldArmor} />

      {/* 鍛え抜かれた魔神の紫ボディ＆黄金のベルト・胸当て */}
      <polygon points="86,108 174,108 160,188 100,188" fill={armorPurple} />
      {/* 胸のクロス黄金アーマー */}
      <polygon points="92,110 168,110 138,152 122,152" fill={goldArmor} />
      <circle cx="130" cy="132" r="10" fill={capeRed} stroke="#ffffff" strokeWidth="2" />
      <rect x="96" y="174" width="68" height="14" rx="4" fill={goldArmor} />

      {/* 黄金のトゲ付き巨大肩アーマー（ショルダーパッド） */}
      <ellipse cx="80" cy="116" rx="24" ry="16" fill={goldArmor} />
      <polygon points="62,108 48,92 72,102" fill="#ffffff" />
      <ellipse cx="180" cy="116" rx="24" ry="16" fill={goldArmor} />
      <polygon points="198,108 212,92 188,102" fill="#ffffff" />

      {/* 剣を握る剛腕 */}
      <path d="M72 126 L44 152 L56 164 L86 140 Z" fill={armorPurple} />
      <path d="M188 126 L216 152 L204 164 L174 140 Z" fill={armorPurple} />

      {/* ★ ダークドレアム象徴の「4本角の黄金バイキング魔神兜」 ★ */}
      <path d="M102 68 Q62 32, 54 12 Q82 32, 110 58 Z" fill={goldArmor} />
      <path d="M98 80 Q58 64, 48 48 Q76 58, 104 74 Z" fill="#ffffff" />
      <path d="M158 68 Q198 32, 206 12 Q178 32, 150 58 Z" fill={goldArmor} />
      <path d="M162 80 Q202 64, 212 48 Q184 58, 156 74 Z" fill="#ffffff" />

      {/* 兜本体＆フェイスマスク */}
      <ellipse cx="130" cy="76" rx="32" ry="28" fill={armorPurple} />
      <polygon points="102,68 158,68 150,52 110,52" fill={goldArmor} />
      {/* 顎の白い髭・装甲 */}
      <polygon points="112,92 148,92 138,112 122,112" fill={bladeSilver} />

      {/* 兜の奥で眼光鋭く光る赤い双眸 */}
      {!silhouette && (
        <g>
          <polygon points="108,76 124,80 112,86" fill="#ef4444" stroke="#fef08a" strokeWidth="1.5" />
          <polygon points="152,76 136,80 148,86" fill="#ef4444" stroke="#fef08a" strokeWidth="1.5" />
        </g>
      )}
    </g>
  );
}

/** No.48 デスピサロ (エメラルドグリーンの4本腕の巨獣、トゲ甲殻、腹部の第二の魔眼フェイス) */
function DespisaroSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const tealBody = silhouette ? primary : '#0d9488';
  const darkTeal = silhouette ? secondary : '#115e59';
  const hornYellow = silhouette ? secondary : '#fde047';
  const bellyRed = silhouette ? secondary : '#e11d48';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ デスピサロ特有の「4本の巨大な剛腕」＆鋭い白爪 ★ */}
      {/* 上段の巨大腕 */}
      <path d="M88 112 L28 78 L18 98 L44 118 L86 132 Z" fill={tealBody} />
      <polygon points="18,98 8,92 14,106" fill="#ffffff" />
      <polygon points="24,106 14,104 20,114" fill="#ffffff" />

      <path d="M172 112 L232 78 L242 98 L216 118 L174 132 Z" fill={tealBody} />
      <polygon points="242,98 252,92 246,106" fill="#ffffff" />
      <polygon points="236,106 246,104 240,114" fill="#ffffff" />

      {/* 下段の剛腕 */}
      <path d="M88 148 L36 154 L42 172 L92 166 Z" fill={darkTeal} />
      <polygon points="36,154 24,152 32,164" fill="#ffffff" />
      <path d="M172 148 L224 154 L218 172 L168 166 Z" fill={darkTeal} />
      <polygon points="224,154 236,152 228,164" fill="#ffffff" />

      {/* 両肩の巨大なトゲ付き甲殻アーマー */}
      <ellipse cx="82" cy="108" rx="26" ry="18" fill={darkTeal} />
      <polygon points="68,94 56,72 80,90" fill={hornYellow} />
      <ellipse cx="178" cy="108" rx="26" ry="18" fill={darkTeal} />
      <polygon points="192,94 204,72 180,90" fill={hornYellow} />

      {/* 圧倒的な巨躯の胴体 */}
      <ellipse cx="130" cy="158" rx="50" ry="46" fill={tealBody} />

      {/* ★ 胸部・腹部に浮かび上がる不気味な「第二の魔眼フェイス」 ★ */}
      <ellipse cx="130" cy="162" rx="34" ry="26" fill={darkTeal} />
      {!silhouette && (
        <g>
          <polygon points="108,150 122,156 112,162" fill="#facc15" stroke="#0f172a" strokeWidth="1.5" />
          <polygon points="152,150 138,156 148,162" fill="#facc15" stroke="#0f172a" strokeWidth="1.5" />
          <path d="M110 172 Q130 182, 150 172" fill="none" stroke={bellyRed} strokeWidth="4" strokeLinecap="round" />
          <polygon points="116,172 120,180 124,172" fill="#ffffff" stroke="none" />
          <polygon points="136,172 140,180 144,172" fill="#ffffff" stroke="none" />
        </g>
      )}

      {/* 強靭な脚と巨爪 */}
      <rect x="82" y="192" width="28" height="30" rx="8" fill={tealBody} />
      <rect x="150" y="192" width="28" height="30" rx="8" fill={tealBody} />
      <polygon points="78,222 86,212 92,222" fill="#ffffff" />
      <polygon points="92,222 100,212 106,222" fill="#ffffff" />
      <polygon points="146,222 154,212 160,222" fill="#ffffff" />
      <polygon points="160,222 168,212 174,222" fill="#ffffff" />

      {/* ★ 頭上の長大な2本の大角＆トゲ冠 ★ */}
      <path d="M106 68 Q68 24, 52 16 Q82 40, 114 62 Z" fill={hornYellow} />
      <path d="M154 68 Q192 24, 208 16 Q178 40, 146 62 Z" fill={hornYellow} />
      <polygon points="130,38 122,60 138,60" fill={hornYellow} />

      {/* 魔族の王の頭部 */}
      <ellipse cx="130" cy="80" rx="30" ry="24" fill={tealBody} />

      {/* 紅く燃える魔眼 */}
      {!silhouette && (
        <g>
          <polygon points="110,74 124,78 114,84" fill="#ef4444" stroke="#0f172a" strokeWidth="1.5" />
          <polygon points="150,74 136,78 146,84" fill="#ef4444" stroke="#0f172a" strokeWidth="1.5" />
        </g>
      )}
    </g>
  );
}

/** No.57 ミルドラース (魔界の王・巨大な湾曲黄金角・白髭長髪・屈強な爪腕・煉獄の炎) */
function MildrathSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const bodyRed = silhouette ? primary : '#991b1b';
  const darkRed = silhouette ? secondary : '#7f1d1d';
  const hornGold = silhouette ? secondary : '#facc15';
  const maneWhite = silhouette ? secondary : '#f8fafc';
  const bellyCream = silhouette ? secondary : '#fef08a';
  const gemRuby = silhouette ? secondary : '#ef4444';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 威嚇する背後の太いトゲ尻尾 */}
      <path d="M85 180 Q30 205, 18 160 Q42 145, 88 160 Z" fill={bodyRed} />
      <polygon points="20,165 8,150 25,152" fill={hornGold} />
      <polygon points="40,180 30,165 46,168" fill={hornGold} />

      {/* 屈強な下半身＆爪足 */}
      <path d="M68 175 L55 220 L80 220 L90 175 Z" fill={darkRed} />
      <polygon points="52,220 46,226 56,225" fill="#ffffff" />
      <polygon points="62,220 62,227 68,225" fill="#ffffff" />
      <polygon points="74,220 78,226 82,223" fill="#ffffff" />

      <path d="M172 175 L185 220 L160 220 L150 175 Z" fill={darkRed} />
      <polygon points="188,220 194,226 184,225" fill="#ffffff" />
      <polygon points="178,220 178,227 172,225" fill="#ffffff" />
      <polygon points="166,220 162,226 158,223" fill="#ffffff" />

      {/* 胴体とクリーム色の蛇腹腹部 */}
      <ellipse cx="130" cy="155" rx="38" ry="42" fill={bodyRed} />
      <path d="M108 140 Q130 130, 152 140 Q158 175, 130 188 Q102 175, 108 140 Z" fill={bellyCream} />
      <line x1="110" y1="152" x2="150" y2="152" stroke={darkRed} strokeWidth="2.5" />
      <line x1="114" y1="165" x2="146" y2="165" stroke={darkRed} strokeWidth="2.5" />
      <line x1="120" y1="176" x2="140" y2="176" stroke={darkRed} strokeWidth="2.5" />

      {/* 左右の剛腕＆黄金の鋭い鉤爪 */}
      {/* 左腕 */}
      <path d="M95 130 L45 145 L38 165 L80 160 Z" fill={bodyRed} />
      <polygon points="36,155 20,152 30,165" fill={hornGold} />
      <polygon points="40,166 28,168 36,176" fill={hornGold} />
      <polygon points="48,172 40,180 50,182" fill={hornGold} />

      {/* 右腕 */}
      <path d="M165 130 L215 145 L222 165 L180 160 Z" fill={bodyRed} />
      <polygon points="224,155 240,152 230,165" fill={hornGold} />
      <polygon points="220,166 232,168 224,176" fill={hornGold} />
      <polygon points="212,172 220,180 210,182" fill={hornGold} />

      {/* ★ 白髪の長いたてがみ・髭 (Elder Mane) ★ */}
      <path d="M88 95 Q65 115, 72 155 Q95 135, 96 110 Z" fill={maneWhite} />
      <path d="M172 95 Q195 115, 188 155 Q165 135, 164 110 Z" fill={maneWhite} />
      <path d="M102 118 Q130 142, 158 118 Q145 135, 130 138 Q115 135, 102 118 Z" fill={maneWhite} />

      {/* ★ 巨大な黄金の湾曲角 (Curved Golden Horns) ★ */}
      <path d="M105 65 Q40 25, 20 50 Q30 75, 95 72 Z" fill={hornGold} />
      <path d="M155 65 Q220 25, 240 50 Q230 75, 165 72 Z" fill={hornGold} />

      {/* 魔界王の頭部輪郭 */}
      <ellipse cx="130" cy="85" rx="32" ry="30" fill={bodyRed} />

      {/* 額の黄金サークレット＆真紅の魔石 */}
      <polygon points="110,65 130,55 150,65 130,72" fill={hornGold} />
      <circle cx="130" cy="64" r="5" fill={gemRuby} stroke="#000000" strokeWidth="1.5" />

      {/* 邪悪な黄金の眼光 */}
      <polygon points="112,80 124,78 120,88 110,86" fill="#fde047" stroke="#000000" strokeWidth="1.8" />
      <circle cx="117" cy="83" r="2.5" fill="#ef4444" />
      <circle cx="117" cy="83" r="1" fill="#000000" />

      <polygon points="148,80 136,78 140,88 150,86" fill="#fde047" stroke="#000000" strokeWidth="1.8" />
      <circle cx="143" cy="83" r="2.5" fill="#ef4444" />
      <circle cx="143" cy="83" r="1" fill="#000000" />

      {/* 咆哮する大アゴと鋭い牙 */}
      <ellipse cx="130" cy="104" rx="16" ry="10" fill="#450a0a" />
      <polygon points="120,98 123,105 126,98" fill="#ffffff" />
      <polygon points="134,98 137,105 140,98" fill="#ffffff" />
      <polygon points="125,110 128,103 131,110" fill="#ffffff" />

      {/* 吹き出す煉獄炎の火の粉 */}
      {!silhouette && (
        <g fill="#f97316" stroke="none">
          <circle cx="50" cy="130" r="3" />
          <circle cx="210" cy="130" r="3.5" />
          <polygon points="128,115 132,108 134,116 130,120" fill="#ef4444" />
        </g>
      )}
    </g>
  );
}

/** No.58 大魔王ゾーマ (漆黒のローブ・青い肌・邪悪な角冠・いてつくはどう・絶対零度の氷結魔王) */
function ZomaSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const blueSkin = silhouette ? primary : '#0284c7';
  const darkBlue = silhouette ? secondary : '#0369a1';
  const robeBlack = silhouette ? secondary : '#0f172a';
  const robeViolet = silhouette ? secondary : '#7c3aed';
  const goldTrim = silhouette ? secondary : '#facc15';
  const iceCyan = silhouette ? secondary : '#38bdf8';
  const eyeRed = silhouette ? secondary : '#ef4444';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ 闇の衣：漆黒と紫の巨大な裾広がりローブ ★ */}
      <path
        d="M80 115 C45 140, 28 200, 36 226 C85 218, 175 218, 224 226 C232 200, 215 140, 180 115 Z"
        fill={robeBlack}
      />
      {/* ローブ裾の妖しい紫の裏地 */}
      <path
        d="M50 224 Q130 205, 210 224 Q175 215, 130 216 Q85 215, 50 224 Z"
        fill={robeViolet}
      />

      {/* ローブ中央の装飾垂れ帯 */}
      <path d="M112 145 L116 220 L144 220 L148 145 Z" fill={robeViolet} />
      <line x1="130" y1="145" x2="130" y2="220" stroke={goldTrim} strokeWidth="2.5" />

      {/* 胸の黄金の幾何学襟プレート (Golden Collar) */}
      <polygon points="130,110 95,138 108,155 130,145 152,155 165,138" fill={goldTrim} />
      <circle cx="130" cy="132" r="5" fill="#ef4444" stroke="#000000" strokeWidth="1.5" />
      <circle cx="112" cy="142" r="3.5" fill="#10b981" stroke="#000000" strokeWidth="1.2" />
      <circle cx="148" cy="142" r="3.5" fill="#10b981" stroke="#000000" strokeWidth="1.2" />

      {/* ★ 左右の青い剛腕＆いてつくはどうの手 ★ */}
      {/* 左腕（魔力放出） */}
      <path d="M92 125 L45 120 L35 138 L78 148 Z" fill={blueSkin} />
      <circle cx="36" cy="138" r="10" fill={blueSkin} />
      {/* いてつくはどうの氷結結晶（左） */}
      {!silhouette && (
        <g fill={iceCyan} stroke="#ffffff" strokeWidth="1.5">
          <polygon points="26,128 34,115 32,130" />
          <polygon points="18,138 28,142 22,148" />
          <polygon points="30,148 38,158 40,146" />
          <circle cx="28" cy="138" r="6" fill="#ffffff" opacity="0.8" />
        </g>
      )}

      {/* 右腕（絶対零度の魔力集約） */}
      <path d="M168 125 L215 120 L225 138 L182 148 Z" fill={blueSkin} />
      <circle cx="224" cy="138" r="10" fill={blueSkin} />
      {/* いてつくはどうの氷結結晶（右） */}
      {!silhouette && (
        <g fill={iceCyan} stroke="#ffffff" strokeWidth="1.5">
          <polygon points="234,128 226,115 228,130" />
          <polygon points="242,138 232,142 238,148" />
          <polygon points="230,148 222,158 220,146" />
          <circle cx="232" cy="138" r="6" fill="#ffffff" opacity="0.8" />
        </g>
      )}

      {/* ★ ゾーマの象徴：後頭部にそびえる巨大な2本の上反り骨角 ★ */}
      <path d="M108 65 Q70 15, 62 2 Q88 28, 116 52 Z" fill="#e2e8f0" stroke={robeBlack} strokeWidth="3" />
      <path d="M152 65 Q190 15, 198 2 Q172 28, 144 52 Z" fill="#e2e8f0" stroke={robeBlack} strokeWidth="3" />

      {/* 頭部フード＆青い魔神顔 */}
      <path d="M100 62 Q130 45, 160 62 Q172 95, 155 116 Q130 126, 105 116 Q88 95, 100 62 Z" fill={robeBlack} />
      {/* 青い素顔 */}
      <path d="M112 68 Q130 58, 148 68 Q154 95, 130 108 Q106 95, 112 68 Z" fill={blueSkin} />

      {/* 額の黄金の冠飾り */}
      <polygon points="120,62 130,52 140,62 130,66" fill={goldTrim} />

      {/* 邪悪な真紅の眼光＆冷笑 */}
      <polygon points="116,78 126,76 122,85 114,83" fill={eyeRed} stroke="#000000" strokeWidth="1.5" />
      <circle cx="120" cy="80" r="1.5" fill="#facc15" />

      <polygon points="144,78 134,76 138,85 146,83" fill={eyeRed} stroke="#000000" strokeWidth="1.5" />
      <circle cx="140" cy="80" r="1.5" fill="#facc15" />

      {/* 冷徹な口元 */}
      <path d="M122 96 Q130 102, 138 96" fill="none" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" />

      {/* 闇の衣オーラ（周囲に漂う氷と暗黒の粒子） */}
      {!silhouette && (
        <g fill="#a855f7" opacity="0.75" stroke="none">
          <circle cx="48" cy="180" r="4" />
          <circle cx="65" cy="160" r="2.5" />
          <circle cx="212" cy="180" r="4" />
          <circle cx="195" cy="160" r="2.5" />
        </g>
      )}
    </g>
  );
}

/** No.59 地獄の帝王エスターク (青緑甲殻・巨大な二叉黄金角・二刀流の地獄剣・ジゴスパークの轟雷) */
function EstarkSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const carapaceTeal = silhouette ? primary : '#0d9488';
  const darkTeal = silhouette ? secondary : '#115e59';
  const hornGold = silhouette ? secondary : '#facc15';
  const chestOrange = silhouette ? secondary : '#ea580c';
  const bladeSteel = silhouette ? secondary : '#e2e8f0';
  const sparkYellow = silhouette ? secondary : '#fde047';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 威圧的なドラゴンテイル */}
      <path d="M85 185 Q35 210, 20 165 Q45 155, 90 170 Z" fill={darkTeal} />
      <polygon points="25,168 12,155 28,158" fill={hornGold} />
      <polygon points="48,185 36,172 52,175" fill={hornGold} />

      {/* ★ 二刀流の地獄大剣 (DUAL HELL SWORDS) ★ */}
      {/* 左の大剣（天に向けて斜めに構える） */}
      <g>
        <polygon points="40,155 12,28 32,18 56,145" fill={bladeSteel} />
        <polygon points="12,28 2,16 18,12 32,18" fill={sparkYellow} />
        <line x1="28" y1="35" x2="48" y2="148" stroke={darkTeal} strokeWidth="2.5" />
        {/* 柄と鍔 */}
        <rect x="46" y="146" width="18" height="8" rx="2" fill={hornGold} transform="rotate(30 55 150)" />
        <rect x="52" y="152" width="6" height="24" rx="2" fill="#78350f" transform="rotate(30 55 164)" />
      </g>

      {/* 右の大剣（クロスして構える） */}
      <g>
        <polygon points="220,155 248,28 228,18 204,145" fill={bladeSteel} />
        <polygon points="248,28 258,16 242,12 228,18" fill={sparkYellow} />
        <line x1="232" y1="35" x2="212" y2="148" stroke={darkTeal} strokeWidth="2.5" />
        {/* 柄と鍔 */}
        <rect x="196" y="146" width="18" height="8" rx="2" fill={hornGold} transform="rotate(-30 205 150)" />
        <rect x="202" y="152" width="6" height="24" rx="2" fill="#78350f" transform="rotate(-30 205 164)" />
      </g>

      {/* 重装甲の脚部 */}
      <path d="M72 175 L62 220 L86 220 L96 175 Z" fill={darkTeal} />
      <polygon points="58,220 52,228 62,226" fill={hornGold} />
      <polygon points="68,220 68,229 74,226" fill={hornGold} />
      <polygon points="80,220 84,228 88,224" fill={hornGold} />

      <path d="M168 175 L178 220 L154 220 L144 175 Z" fill={darkTeal} />
      <polygon points="182,220 188,228 178,226" fill={hornGold} />
      <polygon points="172,220 172,229 166,226" fill={hornGold} />
      <polygon points="160,220 156,228 152,224" fill={hornGold} />

      {/* 胴体＆燃え盛るオレンジ胸甲 */}
      <ellipse cx="130" cy="155" rx="36" ry="40" fill={carapaceTeal} />
      <path d="M110 135 L150 135 L144 180 L116 180 Z" fill={chestOrange} />
      <line x1="130" y1="135" x2="130" y2="180" stroke="#7c2d12" strokeWidth="2.5" />
      <line x1="112" y1="150" x2="148" y2="150" stroke="#7c2d12" strokeWidth="2.5" />
      <line x1="114" y1="165" x2="146" y2="165" stroke="#7c2d12" strokeWidth="2.5" />

      {/* 剛腕＆手甲（剣を握る手） */}
      <ellipse cx="80" cy="140" rx="14" ry="12" fill={carapaceTeal} />
      <circle cx="62" cy="162" r="11" fill={darkTeal} />

      <ellipse cx="180" cy="140" rx="14" ry="12" fill={carapaceTeal} />
      <circle cx="198" cy="162" r="11" fill={darkTeal} />

      {/* ★ エスタークの象徴：左右に大湾曲する巨大黄金角 ★ */}
      <path d="M102 68 Q30 35, 12 65 Q25 85, 92 78 Z" fill={hornGold} />
      <path d="M158 68 Q230 35, 248 65 Q235 85, 168 78 Z" fill={hornGold} />

      {/* 頭部甲冑マスク */}
      <polygon points="130,52 105,75 110,105 130,115 150,105 155,75" fill={carapaceTeal} />
      <polygon points="130,62 116,78 118,98 130,105 142,98 144,78" fill={darkTeal} />

      {/* 額の魔神サークレット */}
      <polygon points="122,62 130,55 138,62 130,66" fill={chestOrange} />

      {/* 眠りから覚醒した黄金の魔神眼 */}
      <polygon points="115,82 125,80 122,90 113,88" fill={sparkYellow} stroke="#000000" strokeWidth="1.5" />
      <circle cx="119" cy="85" r="2.5" fill="#ef4444" />
      <circle cx="119" cy="85" r="1" fill="#000000" />

      <polygon points="145,82 135,80 138,90 147,88" fill={sparkYellow} stroke="#000000" strokeWidth="1.5" />
      <circle cx="141" cy="85" r="2.5" fill="#ef4444" />
      <circle cx="141" cy="85" r="1" fill="#000000" />

      {/* ★ ジゴスパークの激しい電撃雷光エフェクト ★ */}
      {!silhouette && (
        <g stroke={sparkYellow} strokeWidth="3" fill="none">
          <path d="M22 25 L45 45 L35 60 L60 70" />
          <path d="M238 25 L215 45 L225 60 L200 70" />
          <path d="M110 35 L130 18 L150 35" />
        </g>
      )}
    </g>
  );
}

/** No.60 暗黒神ラプソーン (球体の巨神・暗黒の翼・黄金の暗黒魔杖・マダンテ彗星・絶対の暗黒神) */
function RhapthorneSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const titanPurple = silhouette ? primary : '#581c87';
  const darkPurple = silhouette ? secondary : '#3b0764';
  const wingViolet = silhouette ? secondary : '#7c3aed';
  const bellyLavender = silhouette ? secondary : '#c084fc';
  const scepterGold = silhouette ? secondary : '#facc15';
  const orbCrimson = silhouette ? secondary : '#f43f5e';
  const eyeYellow = silhouette ? secondary : '#fde047';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ 背後に広がる巨大な悪魔コウモリ翼 ★ */}
      <polygon points="95,120 10,48 38,98 12,130 52,138 35,168 90,150" fill={wingViolet} />
      <polygon points="165,120 250,48 222,98 248,130 208,138 225,168 170,150" fill={wingViolet} />
      <path d="M95 120 L10 48 L38 98 L12 130" fill="none" stroke={darkPurple} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M165 120 L250 48 L222 98 L248 130" fill="none" stroke={darkPurple} strokeWidth="4.5" strokeLinecap="round" />

      {/* 浮遊する小さな足 */}
      <ellipse cx="108" cy="208" rx="14" ry="12" fill={darkPurple} />
      <polygon points="100,215 94,222 104,220" fill={scepterGold} />
      <polygon points="112,215 116,222 120,218" fill={scepterGold} />

      <ellipse cx="152" cy="208" rx="14" ry="12" fill={darkPurple} />
      <polygon points="144,215 140,222 148,220" fill={scepterGold} />
      <polygon points="156,215 160,222 164,218" fill={scepterGold} />

      {/* ラプソーンの特徴：巨大な球体の暗黒巨体 (Spherical Titan Body) */}
      <circle cx="130" cy="155" r="48" fill={titanPurple} />
      {/* ラベンダーの腹部蛇腹 */}
      <ellipse cx="130" cy="162" rx="30" ry="34" fill={bellyLavender} />
      <line x1="110" y1="145" x2="150" y2="145" stroke={darkPurple} strokeWidth="3" />
      <line x1="106" y1="162" x2="154" y2="162" stroke={darkPurple} strokeWidth="3" />
      <line x1="112" y1="178" x2="148" y2="178" stroke={darkPurple} strokeWidth="3" />
      <line x1="120" y1="192" x2="140" y2="192" stroke={darkPurple} strokeWidth="3" />

      {/* 左腕（拳） */}
      <ellipse cx="78" cy="148" rx="13" ry="11" fill={titanPurple} />
      <circle cx="65" cy="160" r="10" fill={darkPurple} />

      {/* 右腕＆掲げられた黄金の暗黒魔杖 (Dark Scepter) */}
      <ellipse cx="182" cy="148" rx="13" ry="11" fill={titanPurple} />
      <circle cx="195" cy="160" r="10" fill={darkPurple} />
      {/* 杖の柄 */}
      <rect x="202" y="70" width="8" height="110" rx="3" fill={scepterGold} transform="rotate(15 206 125)" />
      {/* 杖頭の髑髏冠と脈動するクリムゾン魔石オーブ */}
      <polygon points="220,60 210,35 235,42 245,20 252,45 270,38 250,65" fill={scepterGold} />
      <circle cx="235" cy="52" r="12" fill={orbCrimson} stroke="#ffffff" strokeWidth="2" />
      <circle cx="235" cy="52" r="6" fill="#fef08a" />

      {/* ★ ラプソーンの丸っこく凶悪な頭部＆2本角 ★ */}
      <path d="M100 68 Q55 40, 42 60 Q55 78, 95 75 Z" fill={scepterGold} />
      <path d="M160 68 Q205 40, 218 60 Q205 78, 165 75 Z" fill={scepterGold} />

      <ellipse cx="130" cy="85" rx="36" ry="30" fill={titanPurple} />

      {/* 額の暗黒王冠 */}
      <polygon points="115,62 130,48 145,62 130,68" fill={scepterGold} />

      {/* 邪悪な吊り上がった黄色い眼＆黒瞳 */}
      <polygon points="110,80 124,76 120,88 108,86" fill={eyeYellow} stroke="#000000" strokeWidth="1.8" />
      <polygon points="114,80 120,78 118,84 112,83" fill="#000000" />

      <polygon points="150,80 136,76 140,88 152,86" fill={eyeYellow} stroke="#000000" strokeWidth="1.8" />
      <polygon points="146,80 140,78 142,84 148,83" fill="#000000" />

      {/* 凶悪にニヤリと笑う口元とギザギザ歯 */}
      <path d="M112 96 Q130 114, 148 96 Z" fill="#2e1065" stroke="#000000" strokeWidth="2" />
      <polygon points="116,97 120,104 124,97" fill="#ffffff" />
      <polygon points="128,98 132,105 136,98" fill="#ffffff" />
      <polygon points="140,97 144,104 148,97" fill="#ffffff" />

      {/* 周囲を公転する暗黒彗星・マダンテ粒子 */}
      {!silhouette && (
        <g fill={orbCrimson} stroke={scepterGold} strokeWidth="1.5">
          <circle cx="45" cy="190" r="5" />
          <circle cx="215" cy="195" r="5" />
          <polygon points="30,85 36,75 42,85 36,95" />
          <polygon points="228,85 234,75 240,85 234,95" />
        </g>
      )}
    </g>
  );
}

/** No.69 真・大魔王バーン (全魔界の絶対神・天地魔闘の構え・カイザーフェニックス・鬼眼の宝冠) */
function ShinVearnSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const armorDark = silhouette ? primary : '#1e1b4b'; // 濃紺・漆黒
  const royalPurple = silhouette ? primary : '#4c1d95'; // 深紫ローブ
  const mantleCrimson = silhouette ? secondary : '#991b1b'; // 深紅マント
  const goldCrown = silhouette ? secondary : '#facc15'; // 黄金の宝冠
  const goldLight = silhouette ? primary : '#fef08a'; // 黄金ハイライト
  const hairSilver = silhouette ? primary : '#f1f5f9'; // 白銀の長髪
  const flamePhoenix = silhouette ? secondary : '#ef4444'; // カイザーフェニックス紅蓮
  const flameGold = silhouette ? secondary : '#fbbf24'; // フェニックス黄金光
  const eyeRuby = silhouette ? primary : '#dc2626'; // 鬼眼・真紅の瞳
  const auraCyan = silhouette ? secondary : '#38bdf8'; // カラミティエンド刃光

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ 漆黒と紅蓮の巨大カイザーフェニックス炎翼（背景オーラ） ★ */}
      {!silhouette && (
        <g stroke="none" opacity="0.9">
          {/* 左の炎翼 */}
          <path d="M110 120 Q40 40, 10 50 Q18 95, 45 125 Q75 135, 105 130 Z" fill={flamePhoenix} />
          <path d="M100 120 Q45 60, 25 70 Q30 100, 55 120 Z" fill={flameGold} />
          {/* 右の炎翼 */}
          <path d="M150 120 Q220 40, 250 50 Q242 95, 215 125 Q185 135, 155 130 Z" fill={flamePhoenix} />
          <path d="M160 120 Q215 60, 235 70 Q230 100, 205 120 Z" fill={flameGold} />
          {/* フェニックスの尾羽フレア */}
          <polygon points="120,180 90,230 115,205 130,238 145,205 170,230 140,180" fill={flameGold} opacity="0.75" />
        </g>
      )}

      {/* 魔界神の深紅と紫のマント（両脇に広がる） */}
      <path d="M85 110 L45 220 L95 210 L88 150 Z" fill={mantleCrimson} />
      <path d="M175 110 L215 220 L165 210 L172 150 Z" fill={mantleCrimson} />

      {/* 白銀の神聖な長髪（背後から左右に流れる） */}
      <path d="M95 70 Q60 90, 52 140 Q75 130, 92 105 Z" fill={hairSilver} />
      <path d="M165 70 Q200 90, 208 140 Q185 130, 168 105 Z" fill={hairSilver} />

      {/* 強靭な下半身＆漆黒と黄金のブーツ */}
      <path d="M105 170 L96 226 L120 226 L122 185 Z" fill={armorDark} />
      <path d="M155 170 L164 226 L140 226 L138 185 Z" fill={armorDark} />
      <polygon points="94,226 102,216 110,226" fill={goldCrown} />
      <polygon points="150,226 158,216 166,226" fill={goldCrown} />

      {/* 漆黒と深紫の魔神ローブ＆黄金のベルト */}
      <path d="M92 118 L86 182 L174 182 L168 118 Z" fill={royalPurple} />
      <ellipse cx="130" cy="182" rx="42" ry="10" fill={goldCrown} />
      <circle cx="130" cy="182" r="5" fill={eyeRuby} />

      {/* 胸部の魔甲冑＆神魔の暗黒コア */}
      <path d="M96 115 L130 152 L164 115 L148 102 L112 102 Z" fill={armorDark} />
      <polygon points="112,102 130,128 148,102" fill={goldCrown} />
      <circle cx="130" cy="118" r="6" fill={eyeRuby} />
      <circle cx="130" cy="118" r="3" fill={goldLight} stroke="none" />

      {/* 巨大な黄金の肩当て（左右） */}
      <polygon points="88,110 58,95 82,130" fill={goldCrown} />
      <polygon points="62,98 84,122 76,104" fill={goldLight} stroke="none" />
      <polygon points="172,110 202,95 178,130" fill={goldCrown} />
      <polygon points="198,98 176,122 184,104" fill={goldLight} stroke="none" />

      {/* ★ 天地魔闘の構え：右手（天：カイザーフェニックスを掲げる） ★ */}
      <path d="M168 118 L195 90 L188 78 L158 105 Z" fill={armorDark} />
      <circle cx="196" cy="85" r="7" fill={goldCrown} />
      {/* 右手上のカイザーフェニックス火球 */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="204" cy="72" r="14" fill={flamePhoenix} opacity="0.9" />
          <circle cx="204" cy="72" r="8" fill={flameGold} />
          <circle cx="204" cy="72" r="4" fill="#ffffff" />
          <polygon points="204,50 212,65 218,54 212,72 225,66 215,80" fill={flameGold} />
        </g>
      )}

      {/* ★ 天地魔闘の構え：左手（地：カラミティエンドの神撃手刀） ★ */}
      <path d="M92 118 L55 125 L45 116 L80 105 Z" fill={armorDark} />
      <polygon points="45,116 22,118 42,126" fill={goldCrown} />
      {/* カラミティエンドの神気光刃 */}
      {!silhouette && (
        <g stroke={auraCyan} strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M42 108 L14 118 L38 134" />
          <line x1="8" y1="118" x2="35" y2="118" stroke="#ffffff" strokeWidth="2" />
        </g>
      )}

      {/* 真・大魔王の顔・首 */}
      <path d="M118 108 L116 80 L130 68 L144 80 L142 108 Z" fill="#fbcfe8" />

      {/* 黄金の鬼眼宝冠（頭頂部の角冠＆額の第三の目・鬼眼） */}
      <path d="M110 74 L100 38 L118 58 L130 46 L142 58 L160 38 L150 74 Z" fill={goldCrown} />
      <polygon points="120,54 130,42 140,54" fill={goldLight} stroke="none" />
      {/* 額の真紅の第三の目（鬼眼） */}
      <ellipse cx="130" cy="62" rx="4.5" ry="7" fill={eyeRuby} />
      <circle cx="130" cy="62" r="2" fill="#ffffff" stroke="none" />

      {/* 鋭く傲岸不遜な美しき真紅の双眸 */}
      <polygon points="120,78 127,76 125,83 118,82" fill={eyeRuby} />
      <circle cx="123" cy="79" r="1" fill="#ffffff" stroke="none" />
      <polygon points="140,78 133,76 135,83 142,82" fill={eyeRuby} />
      <circle cx="137" cy="79" r="1" fill="#ffffff" stroke="none" />

      {/* 不敵な笑みを浮かべる口元 */}
      <path d="M125 90 Q130 94, 135 90" stroke="#881337" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  );
}


/* ==========================================================================
   🐉 ドラゴンボール・伝説の超戦士 (No.70〜73: 孫悟空・ベジータ・ピッコロ・ブロリー)
   ========================================================================== */

/** No.70 孫悟空 (地球育ちの超サイヤ人・山吹色道着・悟マーク・かめはめ波) */
function GokuSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const dogiOrange = silhouette ? primary : '#f97316';
  const innerBlue = silhouette ? secondary : '#1d4ed8';
  const hairGold = silhouette ? primary : '#facc15';
  const hairHighlight = silhouette ? primary : '#fef08a';
  const skinTone = silhouette ? primary : '#fcd34d';
  const kamehamehaCyan = silhouette ? secondary : '#38bdf8';
  const kiAura = silhouette ? secondary : '#fde047';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 立ち上る超サイヤ人の黄金気功オーラ */}
      {!silhouette && (
        <g stroke="none" opacity="0.85">
          <polygon points="130,25 90,75 110,65 75,120 100,110 60,180 100,165 70,225 190,225 160,165 200,180 160,110 185,120 150,65 170,75" fill={kiAura} opacity="0.4" />
          <polygon points="130,40 100,80 115,75 88,125 108,118 80,170 180,170 152,118 172,125 145,75 160,80" fill={hairHighlight} opacity="0.5" />
        </g>
      )}

      {/* がっしりした下半身（オレンジの道着ズボン＆青の帯・ブーツ） */}
      <path d="M102 165 L88 224 L122 224 L120 185 Z" fill={dogiOrange} />
      <path d="M158 165 L172 224 L138 224 L140 185 Z" fill={dogiOrange} />
      {/* ブーツ（青＆赤いライン紐） */}
      <path d="M86 215 L124 215 L122 226 L84 226 Z" fill={innerBlue} />
      <path d="M136 215 L174 215 L176 226 L138 226 Z" fill={innerBlue} />
      {!silhouette && (
        <g stroke="#ef4444" strokeWidth="2" fill="none">
          <line x1="104" y1="215" x2="104" y2="226" />
          <line x1="156" y1="215" x2="156" y2="226" />
        </g>
      )}

      {/* 胴体：オレンジの道着＆青のインナー＆青い帯ベルト */}
      <path d="M96 112 L84 175 L176 175 L164 112 Z" fill={dogiOrange} />
      {/* 胸元の青いアンダーシャツVネック */}
      <polygon points="110,112 130,145 150,112" fill={innerBlue} />
      {/* 胸の「悟」白円マーク */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="112" cy="142" r="10" fill="#ffffff" />
          <circle cx="112" cy="142" r="10" fill="none" stroke="#000000" strokeWidth="1.5" />
          {/* 悟のシンボル略線 */}
          <path d="M107 138 L117 138 M112 138 L112 146 M107 142 L117 142 M108 146 L116 146" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}
      {/* 青い結び帯 */}
      <rect x="94" y="165" width="72" height="12" rx="3" fill={innerBlue} />
      <path d="M102 177 L96 202 L106 200 L110 177 Z" fill={innerBlue} />

      {/* 鍛え抜かれた両腕＆青いリストバンド */}
      {/* 左腕（かめはめ波を構えて引き寄せる） */}
      <path d="M96 120 L66 140 L72 154 L102 135 Z" fill={skinTone} />
      <rect x="62" y="138" width="16" height="12" rx="2" fill={innerBlue} />
      {/* 右腕（腰の横で両手を重ねる） */}
      <path d="M164 120 L195 140 L188 154 L158 135 Z" fill={skinTone} />
      <rect x="182" y="138" width="16" height="12" rx="2" fill={innerBlue} />

      {/* ★ 両手から放たれる輝くかめはめ波エネルギー球 ★ */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="130" cy="158" r="22" fill={kamehamehaCyan} opacity="0.85" />
          <circle cx="130" cy="158" r="12" fill="#ffffff" />
          {/* 前方に放たれる光線フレア */}
          <ellipse cx="130" cy="158" rx="28" ry="8" fill="#e0f2fe" opacity="0.7" />
          <polygon points="130,158 80,185 180,185" fill={kamehamehaCyan} opacity="0.3" />
        </g>
      )}

      {/* 首と顔 */}
      <path d="M118 108 L116 88 L130 76 L144 88 L142 108 Z" fill={skinTone} />

      {/* ★ 孫悟空の象徴：特徴的な超サイヤ人のトゲトゲ金髪 ★ */}
      {/* 幾重にも重なる鋭い毛束 */}
      <path
        d="M92 82 L65 55 L90 62 L75 32 L105 48 L108 18 L130 38 L152 18 L155 48 L185 32 L170 62 L195 55 L168 82 Z"
        fill={hairGold}
      />
      {/* 内側の立体ハイライト毛束 */}
      {!silhouette && (
        <path
          d="M102 70 L85 45 L105 52 L116 30 L130 48 L144 30 L155 52 L175 45 L158 70 Z"
          fill={hairHighlight}
          stroke="none"
        />
      )}
      {/* 額にかかる鋭い前髪 */}
      <polygon points="105,75 116,92 120,78" fill={hairGold} />
      <polygon points="122,78 128,96 134,78" fill={hairGold} />
      <polygon points="136,78 142,92 152,75" fill={hairGold} />

      {/* 勇ましく凛々しい目元と眉 */}
      <polygon points="112,82 124,80 122,86 110,85" fill={hairGold} />
      <polygon points="148,82 136,80 138,86 150,85" fill={hairGold} />
      {/* 強い意志の瞳（エメラルドグリーン／ブルー） */}
      <circle cx="118" cy="88" r="3" fill="#06b6d4" />
      <circle cx="118" cy="88" r="1.5" fill="#0f172a" stroke="none" />
      <circle cx="142" cy="88" r="3" fill="#06b6d4" />
      <circle cx="142" cy="88" r="1.5" fill="#0f172a" stroke="none" />

      {/* ニッと笑う不敵な口元 */}
      <path d="M124 98 Q130 102, 136 98" stroke="#881337" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </g>
  );
}

/** No.71 ベジータ (誇り高きサイヤ人の王子・戦闘服・超サイヤ人・ファイナルフラッシュ) */
function VegetaSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const suitBlue = silhouette ? primary : '#1e3a8a';
  const armorWhite = silhouette ? secondary : '#f8fafc';
  const armorGold = silhouette ? secondary : '#eab308';
  const hairGold = silhouette ? primary : '#eab308';
  const hairLight = silhouette ? primary : '#fef08a';
  const skinTone = silhouette ? primary : '#fcd34d';
  const blastYellow = silhouette ? secondary : '#fde047';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 立ち上る激しい黄金のイナズマ闘気オーラ */}
      {!silhouette && (
        <g stroke={blastYellow} strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M60 140 L75 115 L68 95 L80 75" />
          <path d="M200 140 L185 115 L192 95 L180 75" />
          <path d="M100 35 L115 15 L125 28" />
        </g>
      )}

      {/* 筋肉質な下半身（濃紺タイツ＆白のサイヤ人ブーツ） */}
      <path d="M102 165 L90 224 L122 224 L120 185 Z" fill={suitBlue} />
      <path d="M158 165 L170 224 L138 224 L140 185 Z" fill={suitBlue} />
      {/* サイヤ人ブーツ（白ブーツ＆つま先ゴールド） */}
      <path d="M88 208 L124 208 L122 226 L86 226 Z" fill={armorWhite} />
      <polygon points="86,226 98,216 110,226" fill={armorGold} />
      <path d="M136 208 L172 208 L174 226 L138 226 Z" fill={armorWhite} />
      <polygon points="150,226 162,216 174,226" fill={armorGold} />

      {/* 胴体：濃紺スーツ＆サイヤ人胸部アーマー（白＆ゴールドストラップ） */}
      <path d="M96 112 L88 175 L172 175 L164 112 Z" fill={suitBlue} />
      {/* ホワイト胸当て装甲 */}
      <path d="M98 116 L92 165 L168 165 L162 116 Z" fill={armorWhite} />
      {/* ゴールドの肩ストラップ＆腹部リブ */}
      <rect x="104" y="116" width="14" height="28" fill={armorGold} />
      <rect x="142" y="116" width="14" height="28" fill={armorGold} />
      <line x1="102" y1="148" x2="158" y2="148" stroke={armorGold} strokeWidth="3" />
      <line x1="104" y1="156" x2="156" y2="156" stroke={armorGold} strokeWidth="3" />

      {/* 両腕＆白い戦闘用グローブ（ファイナルフラッシュを前方に構える） */}
      <path d="M94 122 L62 142 L55 132 L88 114 Z" fill={suitBlue} />
      <path d="M55 132 L40 128 L36 142 L58 145 Z" fill={armorWhite} />

      <path d="M166 122 L198 142 L205 132 L172 114 Z" fill={suitBlue} />
      <path d="M205 132 L220 128 L224 142 L202 145 Z" fill={armorWhite} />

      {/* ★ 両手掌から放たれる激烈なファイナルフラッシュ閃光 ★ */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="36" cy="136" r="16" fill={blastYellow} opacity="0.85" />
          <circle cx="36" cy="136" r="8" fill="#ffffff" />
          <circle cx="224" cy="136" r="16" fill={blastYellow} opacity="0.85" />
          <circle cx="224" cy="136" r="8" fill="#ffffff" />
        </g>
      )}

      {/* 首と顔 */}
      <path d="M118 108 L116 88 L130 76 L144 88 L142 108 Z" fill={skinTone} />

      {/* ★ ベジータの象徴：炎のように天を衝く尖った逆立ち金髪 ★ */}
      {/* 炎型シルエット */}
      <path
        d="M98 78 L80 42 L95 46 L88 18 L110 32 L118 8 L130 22 L142 8 L150 32 L172 18 L165 46 L180 42 L162 78 Z"
        fill={hairGold}
      />
      {!silhouette && (
        <path
          d="M106 65 L94 38 L108 42 L118 20 L130 32 L142 20 L152 42 L166 38 L154 65 Z"
          fill={hairLight}
          stroke="none"
        />
      )}
      {/* 特徴的なM字の富士額（M字生え際） */}
      <path d="M105 76 Q118 78, 130 86 Q142 78, 155 76 Z" fill={skinTone} stroke="none" />

      {/* 誇り高き王子の鋭い睨み目＆釣り眉 */}
      <polygon points="112,82 125,78 123,85 110,85" fill={hairGold} />
      <polygon points="148,82 135,78 137,85 150,85" fill={hairGold} />
      {/* 鋭い三白眼 */}
      <polygon points="114,84 124,82 121,90 113,89" fill="#ffffff" />
      <circle cx="118" cy="86" r="2.2" fill="#06b6d4" stroke="none" />
      <polygon points="146,84 136,82 139,90 147,89" fill="#ffffff" />
      <circle cx="142" cy="86" r="2.2" fill="#06b6d4" stroke="none" />

      {/* 不敵なニヤリ笑い */}
      <path d="M122 98 L136 96" stroke="#881337" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </g>
  );
}

/** No.72 ピッコロ (ナメック星の超戦士・緑の魔族・白マント＆ターバン・魔貫光殺砲) */
function PiccoloSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const skinGreen = silhouette ? primary : '#22c55e';
  const musclePink = silhouette ? secondary : '#f472b6';
  const dogiPurple = silhouette ? secondary : '#6b21a8';
  const darkPurple = silhouette ? secondary : '#4c1d95';
  const capeWhite = silhouette ? primary : '#f8fafc';
  const sashBlue = silhouette ? secondary : '#38bdf8';
  const beamGold = silhouette ? secondary : '#facc15';
  const beamViolet = silhouette ? secondary : '#c084fc';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 優雅に広がる純白のマント（背後） */}
      <path d="M85 95 L50 225 L105 215 L95 150 Z" fill={capeWhite} />
      <path d="M175 95 L210 225 L155 215 L165 150 Z" fill={capeWhite} />

      {/* 紫の道着ズボン＆茶色いとんがり靴 */}
      <path d="M102 165 L88 220 L122 220 L120 185 Z" fill={dogiPurple} />
      <path d="M158 165 L172 220 L138 220 L140 185 Z" fill={dogiPurple} />
      {/* ナメック靴（先がくるんと尖った茶色い靴） */}
      <path d="M84 216 L122 216 L120 226 L80 226 Q82 220, 84 216 Z" fill="#92400e" />
      <path d="M138 216 L176 216 Q178 220, 180 226 L140 226 Z" fill="#92400e" />

      {/* 紫の道着＆空色の帯 */}
      <path d="M96 112 L88 175 L172 175 L164 112 Z" fill={dogiPurple} />
      {/* 胴体の胸元 */}
      <polygon points="112,112 130,140 148,112" fill={darkPurple} />
      {/* 水色の太い帯 */}
      <rect x="92" y="162" width="76" height="14" rx="3" fill={sashBlue} />

      {/* 巨大な白いマント肩当て（高襟・ホワイトショルダーストール） */}
      <path d="M80 102 Q130 115, 180 102 L192 118 Q130 135, 68 118 Z" fill={capeWhite} />

      {/* ナメック星人の緑の腕＆ピンクの筋肉パッチ */}
      {/* 左腕（胸の前で構える） */}
      <path d="M86 118 L60 142 L68 152 L98 132 Z" fill={skinGreen} />
      <ellipse cx="74" cy="136" rx="8" ry="5" fill={musclePink} stroke={outline} strokeWidth="1.5" />
      {/* 右腕（額に二本指を当てて魔貫光殺砲をチャージ！） */}
      <path d="M166 118 L188 128 L152 88 L142 96 Z" fill={skinGreen} />
      <ellipse cx="172" cy="122" rx="8" ry="5" fill={musclePink} stroke={outline} strokeWidth="1.5" />
      {/* 額に当てた二本指 */}
      <polygon points="144,92 134,80 140,78 148,88" fill={skinGreen} />

      {/* ★ 額の指先から放たれる螺旋の魔貫光殺砲！ ★ */}
      {!silhouette && (
        <g strokeLinecap="round">
          {/* 直線コアビーム */}
          <line x1="136" y1="78" x2="250" y2="40" stroke={beamGold} strokeWidth="5" />
          <line x1="136" y1="78" x2="250" y2="40" stroke="#ffffff" strokeWidth="2" />
          {/* まわりを螺旋状に回転する紫のドリル光線 */}
          <path
            d="M145 76 Q165 60, 180 72 Q195 85, 210 65 Q225 50, 245 58"
            fill="none"
            stroke={beamViolet}
            strokeWidth="4"
          />
          {/* 指先のスパーク光球 */}
          <circle cx="136" cy="78" r="8" fill={beamGold} stroke="none" />
          <circle cx="136" cy="78" r="4" fill="#ffffff" stroke="none" />
        </g>
      )}

      {/* ピッコロの緑の頭部 */}
      <ellipse cx="130" cy="85" rx="22" ry="26" fill={skinGreen} />

      {/* ナメック星人の特徴：2本の触角（頭頂部から前方にカーブ） */}
      <path d="M120 68 Q108 45, 95 48" stroke={outline} strokeWidth="3" fill="none" />
      <circle cx="95" cy="48" r="3" fill={beamGold} />
      <path d="M140 68 Q152 45, 165 48" stroke={outline} strokeWidth="3" fill="none" />
      <circle cx="165" cy="48" r="3" fill={beamGold} />

      {/* 長く尖ったエルフ耳（左右） */}
      <polygon points="108,82 82,72 108,92" fill={skinGreen} />
      <polygon points="88,75 104,82 96,86" fill={musclePink} stroke="none" />
      <polygon points="152,82 178,72 152,92" fill={skinGreen} />
      <polygon points="172,75 156,82 164,86" fill={musclePink} stroke="none" />

      {/* 鋭く引き締まった眼光＆黒いアイライン */}
      <polygon points="115,82 126,80 124,88 113,87" fill="#ffffff" />
      <circle cx="120" cy="84" r="2" fill="#000000" stroke="none" />
      <polygon points="145,82 134,80 136,88 147,87" fill="#ffffff" />
      <circle cx="140" cy="84" r="2" fill="#000000" stroke="none" />

      {/* 冷静沈着な口元 */}
      <line x1="124" y1="96" x2="136" y2="96" stroke="#064e3b" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

/** No.73 ブロリー (暴走の伝説超サイヤ人・筋骨隆々巨躯・ライムグリーン乱れ髪・ギガンティックミーティア) */
function BrolySvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const muscleTan = silhouette ? primary : '#fcd34d';
  const furGreen = silhouette ? secondary : '#15803d';
  const sashRed = silhouette ? secondary : '#dc2626';
  const pantsBlack = silhouette ? secondary : '#0f172a';
  const hairGreen = silhouette ? primary : '#84cc16';
  const hairLight = silhouette ? primary : '#bef264';
  const blastEmerald = silhouette ? secondary : '#10b981';
  const blastCore = silhouette ? primary : '#d1fae5';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 噴き出す圧倒的なライムグリーンの破壊的超オーラ */}
      {!silhouette && (
        <g stroke="none" opacity="0.8">
          <polygon points="130,10 70,60 95,50 50,110 80,100 35,170 80,160 40,230 220,230 180,160 225,170 180,100 210,110 165,50 190,60" fill={hairGreen} opacity="0.4" />
          <polygon points="130,25 80,70 100,65 65,120 90,115 55,180 205,180 170,115 195,120 160,65 180,70" fill={hairLight} opacity="0.5" />
        </g>
      )}

      {/* 巨大でたくましい大腿部＆黒パンツ */}
      <path d="M100 160 L80 225 L124 225 L122 185 Z" fill={pantsBlack} />
      <path d="M160 160 L180 225 L136 225 L138 185 Z" fill={pantsBlack} />
      {/* 白と緑の大型ブーツ */}
      <path d="M78 215 L124 215 L122 226 L76 226 Z" fill="#f8fafc" />
      <polygon points="76,226 90,218 104,226" fill={furGreen} />
      <path d="M136 215 L182 215 L184 226 L138 226 Z" fill="#f8fafc" />
      <polygon points="156,226 170,218 184,226" fill={furGreen} />

      {/* ★ バァの耳の緑毛皮（腰巻き）＆鮮やかな赤の帯ベルト ★ */}
      <path d="M88 152 Q65 185, 78 212 L125 205 Q105 175, 95 152 Z" fill={furGreen} />
      <path d="M172 152 Q195 185, 182 212 L135 205 Q155 175, 165 152 Z" fill={furGreen} />
      {/* 赤い結び帯ベルト */}
      <rect x="88" y="150" width="84" height="14" rx="3" fill={sashRed} />
      <path d="M105 162 L98 190 L112 188 L115 162 Z" fill={sashRed} />

      {/* 超ド級の筋骨隆々な大胸筋＆腹筋（鍛え抜かれた褐色の肉体） */}
      <path d="M84 105 L82 155 L178 155 L176 105 Z" fill={muscleTan} />
      {/* 割れた大胸筋モールド */}
      <path d="M84 105 Q105 138, 130 138 Q155 138, 176 105" fill="none" stroke={outline} strokeWidth="3" />
      <line x1="130" y1="108" x2="130" y2="152" stroke={outline} strokeWidth="2.5" />
      {/* 腹筋6パックライン */}
      <line x1="112" y1="145" x2="148" y2="145" stroke={outline} strokeWidth="2" />
      {/* 胸の象徴的な古傷（十字スカー） */}
      {!silhouette && (
        <g stroke="#b91c1c" strokeWidth="2.5" fill="none" strokeLinecap="round">
          <line x1="102" y1="115" x2="118" y2="128" />
          <line x1="145" y1="120" x2="155" y2="132" />
        </g>
      )}

      {/* 超巨大な剛腕（両手を大きく広げてギガンティックミーティアを溜める） */}
      <path d="M84 110 L45 132 L36 120 L78 98 Z" fill={muscleTan} />
      <path d="M176 110 L215 132 L224 120 L182 98 Z" fill={muscleTan} />
      {/* リストバンド */}
      <rect x="36" y="118" width="14" height="16" rx="2" fill="#047857" />
      <rect x="210" y="118" width="14" height="16" rx="2" fill="#047857" />

      {/* ★ 両手掌から生み出される巨大なエメラルドギガンティックミーティア ★ */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="28" cy="122" r="20" fill={blastEmerald} opacity="0.85" />
          <circle cx="28" cy="122" r="10" fill={blastCore} />
          <circle cx="232" cy="122" r="20" fill={blastEmerald} opacity="0.85" />
          <circle cx="232" cy="122" r="10" fill={blastCore} />
        </g>
      )}

      {/* 太く力強い首と顎 */}
      <path d="M112 105 L112 84 L130 70 L148 84 L148 105 Z" fill={muscleTan} />

      {/* ★ ブロリーの象徴：荒れ狂う巨大なライムグリーン毛束（フルパワー超サイヤ人） ★ */}
      <path
        d="M85 80 L45 42 L78 52 L60 18 L100 35 L112 2 L130 18 L148 2 L160 35 L200 18 L182 52 L215 42 L175 80 Z"
        fill={hairGreen}
      />
      {!silhouette && (
        <path
          d="M95 68 L65 38 L90 44 L108 22 L130 32 L152 22 L170 44 L195 38 L165 68 Z"
          fill={hairLight}
          stroke="none"
        />
      )}
      {/* 額にかかる荒々しい前髪 */}
      <polygon points="102,72 115,92 120,76" fill={hairGreen} />
      <polygon points="122,76 130,95 138,76" fill={hairGreen} />
      <polygon points="140,76 145,92 158,72" fill={hairGreen} />

      {/* 暴走状態の白光した凶暴な瞳（白眼・グリーンリング） */}
      <polygon points="110,82 123,78 122,87 108,86" fill={hairGreen} />
      <polygon points="150,82 137,78 138,87 152,86" fill={hairGreen} />
      <circle cx="116" cy="86" r="3.5" fill="#ffffff" />
      <circle cx="144" cy="86" r="3.5" fill="#ffffff" />

      {/* 雄叫びをあげる大口と剥き出しの白い牙 */}
      <path d="M116 94 Q130 108, 144 94 Q130 102, 116 94 Z" fill="#7f1d1d" />
      <polygon points="118,94 124,98 130,94" fill="#ffffff" />
      <polygon points="130,94 136,98 142,94" fill="#ffffff" />
    </g>
  );
}


/* ==========================================================================
   🍄 スーパーマリオ・キノコ王国の英雄 (マリオ・ルイージ・クッパ・ヨッシー)
   ========================================================================== */

/** No.82 マリオ (赤帽子M・ヒゲ・青オーバーオール・ジャンプパンチ＆ファイアボール) */
function MarioSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const capRed = silhouette ? primary : '#dc2626';
  const capDark = silhouette ? primary : '#991b1b';
  const overallBlue = silhouette ? secondary : '#2563eb';
  const overallDark = silhouette ? secondary : '#1d4ed8';
  const skinTone = silhouette ? primary : '#fed7aa';
  const hairBrown = silhouette ? secondary : '#78350f';
  const buttonYellow = silhouette ? accent : '#facc15';
  const gloveWhite = silhouette ? primary : '#ffffff';
  const shoeBrown = silhouette ? secondary : '#713f12';
  const fireOrange = silhouette ? primary : '#f97316';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 輝くファイアボール＆スーパースターの煌めきエフェクト */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="205" cy="85" r="18" fill={fireOrange} opacity="0.85" />
          <circle cx="205" cy="85" r="10" fill="#facc15" />
          <circle cx="205" cy="85" r="5" fill="#ffffff" />
          <polygon points="205,58 209,78 225,85 209,92 205,112 201,92 185,85 201,78" fill="#fde047" opacity="0.7" />
          <polygon points="50,90 53,100 64,103 53,107 50,118 47,107 36,103 47,100" fill="#fde047" opacity="0.8" />
        </g>
      )}

      {/* 両足・茶色いワークブーツ */}
      <ellipse cx="104" cy="225" rx="18" ry="12" fill={shoeBrown} />
      <ellipse cx="156" cy="225" rx="18" ry="12" fill={shoeBrown} />

      {/* 青いデニムオーバーオールのズボン脚 */}
      <path d="M92 170 L90 220 L120 220 L122 180 Z" fill={overallBlue} />
      <path d="M168 170 L170 220 L140 220 L138 180 Z" fill={overallBlue} />
      <rect x="94" y="155" width="72" height="30" rx="6" fill={overallBlue} />

      {/* 赤いシャツ胴体 */}
      <path d="M90 120 L80 165 L180 165 L170 120 Z" fill={capRed} />

      {/* オーバーオールのサスペンダー肩紐＆黄色いボタン */}
      <rect x="100" y="122" width="16" height="42" rx="3" fill={overallDark} />
      <rect x="144" y="122" width="16" height="42" rx="3" fill={overallDark} />
      <circle cx="108" cy="158" r="5" fill={buttonYellow} />
      <circle cx="152" cy="158" r="5" fill={buttonYellow} />

      {/* 左手：腰でグッと構える白い手袋 */}
      <path d="M85 125 L65 145 L72 165 L95 145 Z" fill={capRed} />
      <circle cx="68" cy="165" r="12" fill={gloveWhite} />

      {/* 右手：天高く突き上げるジャンプパンチ！ */}
      <path d="M168 125 L190 95 L202 105 L178 135 Z" fill={capRed} />
      <circle cx="196" cy="90" r="14" fill={gloveWhite} />

      {/* 頭部・茶色い髪・耳 */}
      <circle cx="92" cy="95" r="10" fill={hairBrown} />
      <circle cx="168" cy="95" r="10" fill={hairBrown} />
      <circle cx="96" cy="96" r="8" fill={skinTone} />
      <circle cx="164" cy="96" r="8" fill={skinTone} />
      <ellipse cx="130" cy="96" rx="34" ry="30" fill={skinTone} />

      {/* おなじみ立派なヒゲ（6つのウェーブ山） */}
      <path
        d="M102 108 Q106 102, 114 104 Q122 98, 130 102 Q138 98, 146 104 Q154 102, 158 108 Q162 116, 152 118 Q140 120, 130 117 Q120 120, 108 118 Q98 116, 102 108 Z"
        fill={hairBrown}
      />

      {/* まん丸な大きなお鼻 */}
      <ellipse cx="130" cy="94" rx="14" ry="11" fill={skinTone} />

      {/* パッチリした青い目 */}
      {!silhouette && (
        <g stroke="none">
          <ellipse cx="118" cy="84" rx="5" ry="8" fill="#ffffff" />
          <ellipse cx="142" cy="84" rx="5" ry="8" fill="#ffffff" />
          <ellipse cx="120" cy="84" rx="3.5" ry="6" fill="#2563eb" />
          <ellipse cx="140" cy="84" rx="3.5" ry="6" fill="#2563eb" />
          <circle cx="119" cy="82" r="1.5" fill="#ffffff" />
          <circle cx="139" cy="82" r="1.5" fill="#ffffff" />
        </g>
      )}

      {/* トレードマークの赤いキャスケット帽子＆ツバ */}
      <path d="M96 74 Q130 40, 164 74 Q168 85, 130 84 Q92 85, 96 74 Z" fill={capRed} />
      {/* 帽子のツバ（バイザー） */}
      <path d="M100 78 Q130 70, 160 78 Q162 86, 130 85 Q98 86, 100 78 Z" fill={capDark} />

      {/* 白いエンブレム円 ＆ 赤い「M」のマーク */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="130" cy="62" r="11" fill="#ffffff" />
          <path
            d="M123 68 L123 57 L127 63 L130 63 L133 57 L133 68 L131 68 L131 60 L128 65 L125 60 L125 68 Z"
            fill="#dc2626"
          />
        </g>
      )}
    </g>
  );
}

/** No.83 ルイージ (緑帽子L・スマートヒゲ・オバキューム＆緑電撃) */
function LuigiSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const capGreen = silhouette ? primary : '#16a34a';
  const capDark = silhouette ? primary : '#15803d';
  const overallBlue = silhouette ? secondary : '#1e3a8a';
  const overallDark = silhouette ? secondary : '#172554';
  const skinTone = silhouette ? primary : '#fed7aa';
  const hairBrown = silhouette ? secondary : '#78350f';
  const buttonYellow = silhouette ? accent : '#facc15';
  const gloveWhite = silhouette ? primary : '#ffffff';
  const shoeBrown = silhouette ? secondary : '#713f12';
  const poltergustRed = silhouette ? primary : '#dc2626';
  const sparkCyan = silhouette ? accent : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 背中のオバキューム（吸い込み掃除機）タンク＆ノズル */}
      <rect x="62" y="115" width="26" height="48" rx="8" fill={poltergustRed} />
      <circle cx="75" cy="130" r="7" fill="#64748b" />
      <path d="M75 160 Q60 185, 80 205" fill="none" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />

      {/* 手先から放たれるエレキサンダー電撃スパーク */}
      {!silhouette && (
        <g stroke={sparkCyan} strokeWidth="2.5" fill="none" strokeLinecap="round">
          <path d="M195 145 L215 135 L205 125 L225 115" />
          <path d="M185 170 L205 180 L200 195 L220 200" />
          <circle cx="218" cy="120" r="3" fill="#ffffff" stroke="none" />
          <circle cx="215" cy="195" r="3" fill="#ffffff" stroke="none" />
        </g>
      )}

      {/* 両足・長めの茶色い靴 */}
      <ellipse cx="106" cy="228" rx="16" ry="11" fill={shoeBrown} />
      <ellipse cx="154" cy="228" rx="16" ry="11" fill={shoeBrown} />

      {/* 紺色オーバーオールの少しスリムな長ズボン */}
      <path d="M96 168 L94 224 L120 224 L122 178 Z" fill={overallBlue} />
      <path d="M164 168 L166 224 L140 224 L138 178 Z" fill={overallBlue} />
      <rect x="98" y="152" width="64" height="32" rx="5" fill={overallBlue} />

      {/* 緑のシャツ胴体 */}
      <path d="M94 116 L86 162 L174 162 L166 116 Z" fill={capGreen} />

      {/* サスペンダー肩紐＆黄色いボタン */}
      <rect x="104" y="118" width="14" height="42" rx="3" fill={overallDark} />
      <rect x="142" y="118" width="14" height="42" rx="3" fill={overallDark} />
      <circle cx="111" cy="154" r="4.5" fill={buttonYellow} />
      <circle cx="149" cy="154" r="4.5" fill={buttonYellow} />

      {/* 左手：オバキュームのパイプをしっかり構える */}
      <path d="M88 122 L72 145 L80 158 L98 138 Z" fill={capGreen} />
      <circle cx="76" cy="156" r="11" fill={gloveWhite} />

      {/* 右手：電気を放つポーズ */}
      <path d="M166 122 L185 142 L180 156 L160 136 Z" fill={capGreen} />
      <circle cx="186" cy="152" r="11" fill={gloveWhite} />

      {/* 頭部（マリオよりやや面長でスマート） */}
      <circle cx="95" cy="88" r="9" fill={hairBrown} />
      <circle cx="165" cy="88" r="9" fill={hairBrown} />
      <ellipse cx="130" cy="88" rx="30" ry="28" fill={skinTone} />

      {/* ルイージの特徴的なヒゲ（なめらかな2つの流線型） */}
      <path
        d="M106 102 Q118 96, 130 100 Q142 96, 154 102 Q158 112, 148 113 Q130 111, 112 113 Q102 112, 106 102 Z"
        fill={hairBrown}
      />

      {/* スラリとした楕円の鼻 */}
      <ellipse cx="130" cy="88" rx="12" ry="12" fill={skinTone} />

      {/* つぶらで少し優しげな青い目 */}
      {!silhouette && (
        <g stroke="none">
          <ellipse cx="120" cy="78" rx="4.5" ry="7.5" fill="#ffffff" />
          <ellipse cx="140" cy="78" rx="4.5" ry="7.5" fill="#ffffff" />
          <ellipse cx="121" cy="78" rx="3" ry="5.5" fill="#2563eb" />
          <ellipse cx="139" cy="78" rx="3" ry="5.5" fill="#2563eb" />
          <circle cx="120" cy="76" r="1.5" fill="#ffffff" />
          <circle cx="138" cy="76" r="1.5" fill="#ffffff" />
        </g>
      )}

      {/* やや縦長の緑のキャスケット帽子＆ツバ */}
      <path d="M98 68 Q130 30, 162 68 Q166 78, 130 76 Q94 78, 98 68 Z" fill={capGreen} />
      <path d="M102 72 Q130 64, 158 72 Q160 80, 130 78 Q100 80, 102 72 Z" fill={capDark} />

      {/* 白いエンブレム円 ＆ 緑の「L」マーク */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="130" cy="54" r="10" fill="#ffffff" />
          <path
            d="M126 48 L129 48 L129 58 L135 58 L135 61 L126 61 Z"
            fill="#16a34a"
          />
        </g>
      )}
    </g>
  );
}

/** No.84 大魔王クッパ (巨大トゲ甲羅・角・赤い毛髪・火炎ブレス) */
function BowserSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const shellGreen = silhouette ? secondary : '#15803d';
  const bodyYellow = silhouette ? primary : '#eab308';
  const rimOrange = silhouette ? accent : '#ea580c';
  const hairRed = silhouette ? primary : '#dc2626';
  const hornWhite = silhouette ? accent : '#f8fafc';
  const cuffBlack = silhouette ? secondary : '#0f172a';
  const spikeMetal = silhouette ? accent : '#cbd5e1';
  const flameFire = silhouette ? primary : '#f97316';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 咆哮する大火炎ブレス */}
      {!silhouette && (
        <g stroke="none">
          <path d="M145 110 Q210 95, 235 60 Q215 110, 245 130 Q190 135, 145 115 Z" fill={flameFire} opacity="0.8" />
          <path d="M148 112 Q190 100, 215 75 Q195 105, 220 120 Q180 125, 148 114 Z" fill="#facc15" />
          <circle cx="225" cy="90" r="12" fill="#ffffff" opacity="0.6" />
        </g>
      )}

      {/* 巨大な緑のトゲ甲羅（背中） */}
      <ellipse cx="90" cy="155" rx="58" ry="62" fill={shellGreen} />
      <ellipse cx="90" cy="155" rx="58" ry="62" fill="none" stroke={rimOrange} strokeWidth="8" />

      {/* 甲羅の鋭いトゲ（円錐形＋リング台座） */}
      <polygon points="50,120 30,105 60,110" fill={hornWhite} />
      <polygon points="75,100 70,75 88,95" fill={hornWhite} />
      <polygon points="40,165 15,165 42,180" fill={hornWhite} />
      <polygon points="65,200 48,225 78,212" fill={hornWhite} />

      {/* がっしりした黄色い巨体・太い両足・鋭いツメ */}
      <ellipse cx="105" cy="225" rx="22" ry="14" fill={bodyYellow} />
      <ellipse cx="165" cy="225" rx="24" ry="14" fill={bodyYellow} />
      {/* 足の白いツメ */}
      <polygon points="90,225 82,235 96,233" fill={hornWhite} />
      <polygon points="102,228 102,238 112,233" fill={hornWhite} />
      <polygon points="152,228 150,238 160,234" fill={hornWhite} />
      <polygon points="168,225 174,236 178,227" fill={hornWhite} />

      {/* 腹部の蛇腹プレート（クリームイエロー） */}
      <path d="M105 130 Q145 125, 165 160 Q150 215, 115 215 Z" fill="#fef08a" />
      <line x1="112" y1="155" x2="152" y2="155" stroke="#ca8a04" strokeWidth="2.5" />
      <line x1="110" y1="180" x2="148" y2="180" stroke="#ca8a04" strokeWidth="2.5" />

      {/* 剛腕・黒いトゲ付きリストバンド */}
      <path d="M150 145 L190 160 L180 185 L145 170 Z" fill={bodyYellow} />
      <rect x="172" y="152" width="14" height="26" rx="3" transform="rotate(20 172 152)" fill={cuffBlack} />
      <polygon points="186,160 196,160 188,166" fill={spikeMetal} />
      {/* 手のツメ */}
      <circle cx="192" cy="180" r="14" fill={bodyYellow} />
      <polygon points="198,172 212,172 202,180" fill={hornWhite} />
      <polygon points="196,184 210,190 198,194" fill={hornWhite} />

      {/* 凶悪で威厳ある頭部・大きな顎 */}
      <ellipse cx="135" cy="98" rx="28" ry="24" fill={bodyYellow} />

      {/* 突き出した巨大な口吻・牙 */}
      <path d="M125 90 Q158 85, 172 105 Q150 128, 120 120 Z" fill="#fef08a" />
      {/* 上下の鋭い牙 */}
      <polygon points="132,96 138,108 144,98" fill={hornWhite} />
      <polygon points="152,98 158,110 164,102" fill={hornWhite} />
      <polygon points="140,118 146,108 152,118" fill={hornWhite} />

      {/* 燃えるような赤い眉と赤い瞳 */}
      <polygon points="112,82 138,76 132,88 114,88" fill={hairRed} />
      <circle cx="126" cy="85" r="4.5" fill="#dc2626" />
      <circle cx="127" cy="84" r="1.5" fill="#ffffff" />

      {/* 頭上の巨大な2本の白角 */}
      <path d="M110 75 Q95 45, 78 48 Q96 68, 106 82 Z" fill={hornWhite} />
      <path d="M138 70 Q145 42, 162 45 Q148 65, 142 78 Z" fill={hornWhite} />

      {/* 逆立つ赤いモヒカンヘア */}
      <path
        d="M115 72 Q110 32, 122 25 Q125 45, 134 40 Q135 25, 146 32 Q140 50, 142 72 Z"
        fill={hairRed}
      />
    </g>
  );
}

/** No.85 ヨッシー (緑の恐竜・丸い鼻・白お腹・タマゴ・赤鞍) */
function YoshiSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const yoshiGreen = silhouette ? primary : '#22c55e';
  const bellyWhite = silhouette ? secondary : '#ffffff';
  const bootOrange = silhouette ? accent : '#f97316';
  const saddleRed = silhouette ? primary : '#dc2626';
  const crestRed = silhouette ? primary : '#ef4444';
  const eggWhite = silhouette ? primary : '#ffffff';
  const eggGreen = silhouette ? secondary : '#16a34a';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 寄り添うヨッシーの緑水玉タマゴ */}
      {!silhouette && (
        <g stroke={outline} strokeWidth="3">
          <ellipse cx="60" cy="185" rx="20" ry="25" fill={eggWhite} />
          {/* タマゴの緑水玉 */}
          <circle cx="52" cy="175" r="6" fill={eggGreen} stroke="none" />
          <circle cx="68" cy="188" r="7" fill={eggGreen} stroke="none" />
          <circle cx="56" cy="200" r="5" fill={eggGreen} stroke="none" />
        </g>
      )}

      {/* 太い尻尾 */}
      <path d="M100 185 Q75 195, 68 180 Q85 160, 108 165 Z" fill={yoshiGreen} />

      {/* 背中の赤い鞍（サドル） */}
      <ellipse cx="106" cy="155" rx="12" ry="8" fill={saddleRed} />

      {/* 大きなオレンジのブーツ両足 */}
      <ellipse cx="112" cy="225" rx="20" ry="14" fill={bootOrange} />
      <ellipse cx="160" cy="225" rx="20" ry="14" fill={bootOrange} />
      {/* ブーツの黄色い靴底 */}
      <path d="M96 232 Q112 238, 128 232" stroke="#eab308" strokeWidth="3" fill="none" />
      <path d="M144 232 Q160 238, 176 232" stroke="#eab308" strokeWidth="3" fill="none" />

      {/* 緑のぽってりした胴体＆白いお腹 */}
      <ellipse cx="130" cy="175" rx="28" ry="32" fill={yoshiGreen} />
      <path d="M128 152 Q158 160, 156 195 Q140 208, 126 205 Q145 180, 128 152 Z" fill={bellyWhite} />

      {/* 小さくてかわいい緑の手 */}
      <ellipse cx="152" cy="162" rx="10" ry="8" fill={yoshiGreen} />
      <ellipse cx="120" cy="165" rx="9" ry="7" fill={yoshiGreen} />

      {/* 後頭部の赤いトゲ突起 */}
      <polygon points="106,95 90,92 102,105" fill={crestRed} />
      <polygon points="104,110 88,112 102,122" fill={crestRed} />
      <polygon points="106,128 92,135 108,140" fill={crestRed} />

      {/* ヨッシーのチャームポイント：超巨大な丸い緑の鼻・顔 */}
      <circle cx="160" cy="100" r="26" fill={yoshiGreen} />
      {/* 鼻の穴 */}
      <circle cx="168" cy="85" r="2.5" fill="#15803d" stroke="none" />

      {/* 白いふっくらほっぺ */}
      <ellipse cx="145" cy="116" rx="18" ry="14" fill={bellyWhite} />

      {/* 縦に並んだ大きなパッチリ目 */}
      <ellipse cx="125" cy="74" rx="12" ry="18" fill="#ffffff" />
      <ellipse cx="142" cy="74" rx="12" ry="18" fill="#ffffff" />

      {/* 澄んだ青い黒目瞳 */}
      {!silhouette && (
        <g stroke="none">
          <ellipse cx="127" cy="75" rx="6" ry="10" fill="#0284c7" />
          <ellipse cx="141" cy="75" rx="6" ry="10" fill="#0284c7" />
          <ellipse cx="127" cy="75" rx="4" ry="7" fill="#0f172a" />
          <ellipse cx="141" cy="75" rx="4" ry="7" fill="#0f172a" />
          <circle cx="125" cy="70" r="2.5" fill="#ffffff" />
          <circle cx="139" cy="70" r="2.5" fill="#ffffff" />
        </g>
      )}
    </g>
  );
}


/* ==========================================================================
   ⛏️ マインクラフト・無限世界の冒険者＆魔獣 (スティーブ・クリーパー・エンダーマン・エンダードラゴン)
   ========================================================================== */

/** No.86 スティーブ (マイクラ四角ヘッド・ダイヤ剣・水色シャツ・青ズボン) */
function SteveSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const shirtCyan = silhouette ? primary : '#06b6d4';
  const pantsBlue = silhouette ? secondary : '#2563eb';
  const skinTone = silhouette ? primary : '#fed7aa';
  const hairBrown = silhouette ? secondary : '#78350f';
  const shoeGrey = silhouette ? secondary : '#475569';
  const diamondCyan = silhouette ? accent : '#22d3ee';
  const diamondDark = silhouette ? accent : '#0891b2';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 構え持つ輝くダイヤモンドの剣（ピクセルブロック調） */}
      <g transform="translate(160, 60) rotate(25)">
        {/* 刀身 */}
        <polygon points="12,0 24,12 12,80 0,68" fill={diamondCyan} />
        <polygon points="12,0 18,6 9,74 0,68" fill="#a5f3fc" />
        {/* 鍔（クロスガード） */}
        <rect x="-10" y="72" width="44" height="10" rx="1" fill={diamondDark} />
        {/* 柄＆柄頭 */}
        <rect x="7" y="82" width="10" height="22" rx="1" fill="#78350f" />
        <rect x="5" y="104" width="14" height="8" rx="1" fill={diamondDark} />
      </g>

      {/* エンチャントの紫光キューブ粒子 */}
      {!silhouette && (
        <g stroke="none" fill="#c084fc" opacity="0.8">
          <rect x="50" y="90" width="8" height="8" />
          <rect x="195" y="160" width="10" height="10" />
          <rect x="40" y="170" width="7" height="7" />
          <rect x="180" y="45" width="8" height="8" fill="#e879f9" />
        </g>
      )}

      {/* ブロック調の足・グレーの靴 */}
      <rect x="96" y="212" width="28" height="16" fill={shoeGrey} />
      <rect x="136" y="212" width="28" height="16" fill={shoeGrey} />

      {/* 青い直方体ズボン脚 */}
      <rect x="96" y="160" width="28" height="54" fill={pantsBlue} />
      <rect x="136" y="160" width="28" height="54" fill={pantsBlue} />

      {/* 水色（シアン）のブロックシャツ胴体 */}
      <rect x="92" y="108" width="76" height="54" fill={shirtCyan} />
      {/* 胸元のVネック切り込み */}
      <polygon points="120,108 130,120 140,108" fill={skinTone} stroke="none" />

      {/* 左腕（直方体ブロック） */}
      <rect x="66" y="108" width="26" height="30" fill={shirtCyan} />
      <rect x="66" y="138" width="26" height="36" fill={skinTone} />

      {/* 右腕（剣を握る直方体ブロック） */}
      <rect x="168" y="108" width="26" height="30" fill={shirtCyan} />
      <rect x="168" y="138" width="26" height="36" fill={skinTone} />

      {/* 完全正方形のブロックヘッド（70x70） */}
      <rect x="95" y="38" width="70" height="70" fill={skinTone} />

      {/* 茶色いブロック髪の毛 */}
      <rect x="95" y="38" width="70" height="22" fill={hairBrown} />
      <rect x="95" y="60" width="12" height="20" fill={hairBrown} />
      <rect x="153" y="60" width="12" height="20" fill={hairBrown} />

      {/* ピクセル目＆青い瞳＆ヒゲ口 */}
      {!silhouette && (
        <g stroke="none">
          {/* 白目 */}
          <rect x="110" y="68" width="10" height="8" fill="#ffffff" />
          <rect x="140" y="68" width="10" height="8" fill="#ffffff" />
          {/* 濃紺/紫の瞳 */}
          <rect x="114" y="68" width="6" height="8" fill="#1e3a8a" />
          <rect x="140" y="68" width="6" height="8" fill="#1e3a8a" />
          {/* 鼻 */}
          <rect x="126" y="74" width="8" height="6" fill="#e0a96d" />
          {/* おなじみ笑顔のヒゲ/口 */}
          <rect x="122" y="84" width="16" height="6" fill="#5c2d11" />
        </g>
      )}
    </g>
  );
}

/** No.87 クリーパー (緑モザイク・悲壮なピクセル顔・4脚・青雷の帯電スパーク) */
function CreeperSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const greenBase = silhouette ? primary : '#22c55e';
  const greenDark = silhouette ? secondary : '#15803d';
  const greenLight = silhouette ? primary : '#4ade80';
  const faceBlack = silhouette ? secondary : '#0f172a';
  const sparkBlue = silhouette ? accent : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 帯電クリーパー（Charged Creeper）の強力な青雷オーラ */}
      {!silhouette && (
        <g stroke={sparkBlue} strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M40 80 L60 100 L50 120 L75 140" />
          <path d="M210 70 L195 95 L215 115 L190 145" />
          <path d="M45 180 L65 195 L55 215" />
          <path d="M205 180 L185 200 L210 220" />
          {/* シューーーッ！の導火線スパーク煙 */}
          <circle cx="130" cy="22" r="5" fill="#facc15" stroke="none" />
          <path d="M130 35 Q125 28, 130 22" stroke="#eab308" strokeWidth="2.5" />
        </g>
      )}

      {/* 4つのブロック脚（前脚2・後脚2） */}
      <rect x="88" y="195" width="22" height="32" fill={greenDark} />
      <rect x="110" y="200" width="20" height="27" fill={greenBase} />
      <rect x="130" y="200" width="20" height="27" fill={greenBase} />
      <rect x="150" y="195" width="22" height="32" fill={greenDark} />
      {/* 足元の黒いツメ模様 */}
      <rect x="88" y="220" width="22" height="7" fill={faceBlack} stroke="none" />
      <rect x="150" y="220" width="22" height="7" fill={faceBlack} stroke="none" />

      {/* 直方体の胴体（緑のピクセルモザイク） */}
      <rect x="98" y="115" width="64" height="84" fill={greenBase} />
      {!silhouette && (
        <g stroke="none">
          <rect x="102" y="120" width="14" height="16" fill={greenDark} />
          <rect x="134" y="125" width="16" height="14" fill={greenLight} />
          <rect x="115" y="145" width="18" height="18" fill={greenDark} />
          <rect x="142" y="158" width="16" height="18" fill="#166534" />
          <rect x="100" y="172" width="18" height="16" fill={greenLight} />
        </g>
      )}

      {/* 完全正方形の頭部ブロック（72x72） */}
      <rect x="94" y="42" width="72" height="72" fill={greenBase} />

      {/* 頭部のモザイクピクセル */}
      {!silhouette && (
        <g stroke="none">
          <rect x="96" y="44" width="14" height="14" fill={greenDark} />
          <rect x="148" y="44" width="16" height="14" fill={greenLight} />
          <rect x="114" y="46" width="14" height="12" fill="#166534" />
          <rect x="96" y="96" width="16" height="16" fill={greenLight} />
          <rect x="148" y="96" width="16" height="16" fill={greenDark} />
        </g>
      )}

      {/* ★ クリーパーの象徴：哀愁と恐怖の黒ピクセルフェイス ★ */}
      {/* 両目 */}
      <rect x="106" y="60" width="14" height="14" fill={faceBlack} />
      <rect x="140" y="60" width="14" height="14" fill={faceBlack} />
      {/* 鼻と口の一体型特徴的ブロックパターン */}
      <rect x="122" y="74" width="16" height="22" fill={faceBlack} />
      <rect x="114" y="82" width="8" height="24" fill={faceBlack} />
      <rect x="138" y="82" width="8" height="24" fill={faceBlack} />
      <rect x="122" y="96" width="16" height="10" fill={greenBase} />
    </g>
  );
}

/** No.88 エンダーマン (極細漆黒シルエット・紫発光目・草ブロック所持・テレポート立方体) */
function EndermanSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const bodyBlack = silhouette ? primary : '#090d16';
  const eyeMagenta = silhouette ? accent : '#f472b6';
  const eyePurple = silhouette ? accent : '#c084fc';
  const grassGreen = silhouette ? primary : '#15803d';
  const dirtBrown = silhouette ? secondary : '#78350f';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 異次元テレポートの紫立方体パーティクル */}
      {!silhouette && (
        <g stroke="none" fill={eyePurple} opacity="0.85">
          <rect x="35" y="60" width="9" height="9" />
          <rect x="55" y="110" width="11" height="11" fill={eyeMagenta} />
          <rect x="40" y="180" width="8" height="8" />
          <rect x="210" y="85" width="10" height="10" fill={eyeMagenta} />
          <rect x="195" y="145" width="8" height="8" />
          <rect x="215" y="200" width="11" height="11" />
        </g>
      )}

      {/* 超長身の極細両足 */}
      <rect x="114" y="145" width="11" height="90" fill={bodyBlack} />
      <rect x="135" y="145" width="11" height="90" fill={bodyBlack} />

      {/* 細身の胴体ブロック */}
      <rect x="112" y="85" width="36" height="62" fill={bodyBlack} />

      {/* 長く垂れ下がる極細両腕 */}
      <rect x="96" y="88" width="12" height="95" fill={bodyBlack} />
      <rect x="152" y="88" width="12" height="95" fill={bodyBlack} />

      {/* ★ エンダーマンが両手で抱える草ブロック（Grass Block） ★ */}
      <g stroke={outline} strokeWidth="3">
        {/* 土ブロックベース */}
        <rect x="105" y="135" width="50" height="42" fill={dirtBrown} />
        {/* 草の上面緑レイヤー */}
        <rect x="105" y="135" width="50" height="12" fill={grassGreen} />
        {/* 垂れ下がる草のピクセルギザギザ */}
        <polygon points="105,147 112,154 118,147 125,156 132,147 140,155 148,147 155,152 155,147" fill={grassGreen} stroke="none" />
      </g>

      {/* 角ばった漆黒の頭部ブロック */}
      <rect x="104" y="32" width="52" height="52" fill={bodyBlack} />

      {/* ★ エンダーマンの象徴：横長に妖しく光るマゼンタ紫の瞳 ★ */}
      {!silhouette && (
        <g stroke="none">
          {/* 左目 */}
          <rect x="110" y="54" width="14" height="6" fill={eyePurple} />
          <rect x="114" y="55" width="6" height="4" fill="#ffffff" />
          {/* 右目 */}
          <rect x="136" y="54" width="14" height="6" fill={eyePurple} />
          <rect x="140" y="55" width="6" height="4" fill="#ffffff" />
        </g>
      )}
    </g>
  );
}

/** No.89 エンダードラゴン (ジ・エンドの黒曜石巨竜・紫の翼膜・ピンクの瞳・ブレス) */
function EnderDragonSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const dragonBlack = silhouette ? primary : '#090d16';
  const wingPurple = silhouette ? secondary : '#7c3aed';
  const eyePink = silhouette ? accent : '#ec4899';
  const breathMagenta = silhouette ? primary : '#d946ef';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 紫の酸性ドラゴンブレス渦巻き */}
      {!silhouette && (
        <g stroke="none" opacity="0.75">
          <ellipse cx="205" cy="75" rx="30" ry="18" fill={breathMagenta} />
          <ellipse cx="205" cy="75" rx="16" ry="9" fill="#f472b6" />
          <circle cx="225" cy="65" r="7" fill="#ffffff" />
          <circle cx="215" cy="92" r="5" fill="#f472b6" />
        </g>
      )}

      {/* 長いブロック尻尾と尾翼 */}
      <path d="M70 190 L40 215 L32 205 L62 180 Z" fill={dragonBlack} />
      <polygon points="32,205 18,225 35,225" fill="#475569" />

      {/* 左の巨大なドラゴン翼（外骨格＋紫の翼膜） */}
      <polygon points="105,140 30,70 15,115 50,150 95,165" fill={wingPurple} opacity="0.9" />
      <polyline points="105,140 30,70 15,115" stroke={dragonBlack} strokeWidth="6" fill="none" />
      <line x1="30" y1="70" x2="50" y2="150" stroke={dragonBlack} strokeWidth="4" />

      {/* 右の巨大なドラゴン翼 */}
      <polygon points="155,140 230,70 245,115 210,150 165,165" fill={wingPurple} opacity="0.9" />
      <polyline points="155,140 230,70 245,115" stroke={dragonBlack} strokeWidth="6" fill="none" />
      <line x1="230" y1="70" x2="210" y2="150" stroke={dragonBlack} strokeWidth="4" />

      {/* 2本のブロック脚と鋭い爪 */}
      <rect x="94" y="195" width="18" height="28" fill={dragonBlack} />
      <rect x="148" y="195" width="18" height="28" fill={dragonBlack} />
      <polygon points="88,223 98,228 92,233" fill="#cbd5e1" />
      <polygon points="160,223 170,228 164,233" fill="#cbd5e1" />

      {/* 漆黒の直方体ブロック胴体 */}
      <rect x="90" y="130" width="80" height="70" rx="4" fill={dragonBlack} />
      {/* 背中のグレーのブロック背びれ */}
      <rect x="124" y="125" width="12" height="12" fill="#64748b" />
      <rect x="124" y="148" width="12" height="12" fill="#64748b" />
      <rect x="124" y="172" width="12" height="12" fill="#64748b" />

      {/* 前方に突き出す首ブロック */}
      <polygon points="110,132 120,88 140,88 150,132" fill={dragonBlack} />

      {/* ブロック調のドラゴンヘッド */}
      <rect x="108" y="52" width="44" height="40" fill={dragonBlack} />
      {/* 突き出した吻部 */}
      <rect x="145" y="62" width="28" height="25" fill={dragonBlack} />

      {/* 頭部のグレーの角突起 */}
      <polygon points="114,52 104,36 122,48" fill="#64748b" />
      <polygon points="138,52 148,36 130,48" fill="#64748b" />

      {/* ★ 妖しく輝くピンクのピクセルアイ ★ */}
      {!silhouette && (
        <g stroke="none">
          <rect x="142" y="62" width="10" height="6" fill={eyePink} />
          <rect x="144" y="63" width="5" height="4" fill="#ffffff" />
        </g>
      )}
    </g>
  );
}


/* ==========================================================================
   ⚔️ 鬼滅の刃・鬼殺隊と柱たち (炭治郎・禰豆子・善逸・伊之助・煉獄・義勇・しのぶ・天元)
   ========================================================================== */

/** No.90 竈門炭治郎 (市松模様羽織・日輪刀・水と炎の龍・花札耳飾り) */
function TanjiroSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const haoriGreen = silhouette ? primary : '#15803d';
  const haoriBlack = silhouette ? secondary : '#0f172a';
  const skinTone = silhouette ? primary : '#fed7aa';
  const hairBurgundy = silhouette ? secondary : '#581c87';
  const waterCyan = silhouette ? accent : '#38bdf8';
  const fireOrange = silhouette ? primary : '#f97316';
  const bladeBlack = silhouette ? secondary : '#1e293b';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 水と炎の二重螺旋エフェクト（水の呼吸＆ヒノカミ神楽） */}
      {!silhouette && (
        <g stroke="none">
          <path d="M40 180 Q80 230, 160 215 Q220 200, 235 140 Q215 170, 150 185 Q90 195, 40 180 Z" fill={waterCyan} opacity="0.75" />
          <path d="M220 70 Q180 35, 120 45 Q70 55, 45 105 Q70 75, 130 70 Q180 65, 220 70 Z" fill={fireOrange} opacity="0.8" />
          <circle cx="215" cy="65" r="8" fill="#facc15" />
          <circle cx="48" cy="115" r="6" fill="#fde047" />
          <circle cx="230" cy="145" r="7" fill="#ffffff" />
        </g>
      )}

      {/* 脚・脚絆・草履 */}
      <rect x="100" y="215" width="24" height="15" fill="#f8fafc" />
      <rect x="136" y="215" width="24" height="15" fill="#f8fafc" />
      <ellipse cx="112" cy="230" rx="15" ry="6" fill="#ca8a04" />
      <ellipse cx="148" cy="230" rx="15" ry="6" fill="#ca8a04" />

      {/* 漆黒の隊服ズボン（たっつけ袴） */}
      <path d="M96 168 L92 216 L122 216 L124 178 Z" fill="#1e293b" />
      <path d="M164 168 L168 216 L138 216 L136 178 Z" fill="#1e293b" />

      {/* 隊服の上着＆白いベルト */}
      <rect x="98" y="122" width="64" height="50" rx="4" fill="#1e293b" />
      <rect x="98" y="160" width="64" height="8" fill="#ffffff" stroke="none" />

      {/* ★ 炭治郎の象徴：緑と黒の市松模様の羽織 ★ */}
      {/* 左袖 */}
      <rect x="66" y="120" width="34" height="48" rx="4" fill={haoriGreen} />
      <rect x="66" y="120" width="17" height="24" fill={haoriBlack} />
      <rect x="83" y="144" width="17" height="24" fill={haoriBlack} />
      {/* 右袖 */}
      <rect x="160" y="120" width="34" height="48" rx="4" fill={haoriGreen} />
      <rect x="160" y="120" width="17" height="24" fill={haoriBlack} />
      <rect x="177" y="144" width="17" height="24" fill={haoriBlack} />
      {/* 羽織の胴体 */}
      <rect x="94" y="122" width="72" height="46" rx="3" fill={haoriGreen} />
      <rect x="94" y="122" width="18" height="23" fill={haoriBlack} />
      <rect x="130" y="122" width="18" height="23" fill={haoriBlack} />
      <rect x="112" y="145" width="18" height="23" fill={haoriBlack} />
      <rect x="148" y="145" width="18" height="23" fill={haoriBlack} />

      {/* 右手：構えた黒い日輪刀（鍔は車輪模様） */}
      <path d="M178 140 L210 95 L222 105 L188 150 Z" fill={skinTone} />
      {/* 日輪刀の刀身 */}
      <polygon points="215,90 235,40 240,44 222,96" fill={bladeBlack} />
      <line x1="215" y1="90" x2="235" y2="40" stroke="#94a3b8" strokeWidth="2" />
      {/* 赤い車輪鍔 */}
      <circle cx="218" cy="94" r="8" fill="#dc2626" />

      {/* 左手 */}
      <circle cx="78" cy="165" r="9" fill={skinTone} />

      {/* 頭部・顔 */}
      <ellipse cx="130" cy="88" rx="28" ry="26" fill={skinTone} />

      {/* 花札の耳飾り */}
      <rect x="98" y="94" width="7" height="16" fill="#ffffff" />
      <circle cx="101" cy="99" r="2.5" fill="#dc2626" stroke="none" />
      <rect x="155" y="94" width="7" height="16" fill="#ffffff" />
      <circle cx="158" cy="99" r="2.5" fill="#dc2626" stroke="none" />

      {/* 額の赤い痣（火傷痕） */}
      <path d="M116 72 Q120 70, 122 75 Q118 78, 116 72 Z" fill="#b91c1c" stroke="none" />

      {/* 赤黒い逆立ち髪 */}
      <path
        d="M102 85 L95 65 L110 68 L108 50 L122 58 L126 42 L138 52 L148 44 L146 60 L158 54 L154 72 L164 74 L156 86 Z"
        fill={hairBurgundy}
      />

      {/* まっすぐで優しい赤い瞳 */}
      {!silhouette && (
        <g stroke="none">
          <ellipse cx="120" cy="88" rx="4.5" ry="6" fill="#ffffff" />
          <ellipse cx="140" cy="88" rx="4.5" ry="6" fill="#ffffff" />
          <ellipse cx="120" cy="88" rx="3" ry="4.5" fill="#991b1b" />
          <ellipse cx="140" cy="88" rx="3" ry="4.5" fill="#991b1b" />
          <circle cx="119" cy="86" r="1.5" fill="#ffffff" />
          <circle cx="139" cy="86" r="1.5" fill="#ffffff" />
        </g>
      )}
    </g>
  );
}

/** No.91 竈門禰豆子 (竹筒・麻の葉ピンク着物・覚醒角・ピンク爆血炎) */
function NezukoSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const kimonoPink = silhouette ? primary : '#f472b6';
  const haoriBlack = silhouette ? secondary : '#0f172a';
  const skinTone = silhouette ? primary : '#fed7aa';
  const hairBlack = silhouette ? secondary : '#0f172a';
  const hairOrange = silhouette ? primary : '#f97316';
  const bambooGreen = silhouette ? accent : '#16a34a';
  const flamePink = silhouette ? primary : '#ec4899';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 渦巻く血鬼術・爆血のピンク炎 */}
      {!silhouette && (
        <g stroke="none" opacity="0.85">
          <path d="M45 190 Q20 150, 50 120 Q65 145, 55 175 Z" fill={flamePink} />
          <path d="M215 190 Q240 150, 210 120 Q195 145, 205 175 Z" fill={flamePink} />
          <circle cx="35" cy="140" r="8" fill="#fbcfe8" />
          <circle cx="225" cy="140" r="8" fill="#fbcfe8" />
        </g>
      )}

      {/* 長い黒髪（毛先が鮮やかなオレンジグラデーション） */}
      <path d="M95 90 Q65 140, 75 220 Q95 210, 100 170 Z" fill={hairBlack} />
      <path d="M165 90 Q195 140, 185 220 Q165 210, 160 170 Z" fill={hairBlack} />
      {/* 毛先のオレンジ */}
      <polygon points="75,200 68,225 85,225 80,205" fill={hairOrange} stroke="none" />
      <polygon points="185,200 192,225 175,225 180,205" fill={hairOrange} stroke="none" />

      {/* ピンクの麻の葉着物 */}
      <path d="M102 125 L92 225 L168 225 L158 125 Z" fill={kimonoPink} />
      {/* 赤白の市松帯 */}
      <rect x="100" y="152" width="60" height="18" fill="#dc2626" />
      <rect x="105" y="155" width="10" height="12" fill="#ffffff" stroke="none" />
      <rect x="125" y="155" width="10" height="12" fill="#ffffff" stroke="none" />
      <rect x="145" y="155" width="10" height="12" fill="#ffffff" stroke="none" />

      {/* 黒い羽織（外側コート） */}
      <path d="M85 125 L75 195 L98 190 L96 125 Z" fill={haoriBlack} />
      <path d="M175 125 L185 195 L162 190 L164 125 Z" fill={haoriBlack} />

      {/* 小さくて可愛い両手 */}
      <circle cx="95" cy="180" r="8" fill={skinTone} />
      <circle cx="165" cy="180" r="8" fill={skinTone} />

      {/* 頭部・顔 */}
      <ellipse cx="130" cy="85" rx="26" ry="24" fill={skinTone} />

      {/* 前髪とサイドの髪飾り（ピンクのリボン） */}
      <circle cx="108" cy="65" r="7" fill={flamePink} />
      <path d="M104 68 Q130 55, 156 68 Q160 80, 150 72 Q130 65, 110 72 Z" fill={hairBlack} />

      {/* 覚醒時の額の白い角 */}
      <polygon points="144,68 152,48 148,68" fill="#ffffff" stroke={outline} strokeWidth="2.5" />

      {/* ★ トレードマーク：口元の緑の竹筒 ★ */}
      <rect x="114" y="92" width="32" height="10" rx="3" fill={bambooGreen} />
      <line x1="102" y1="97" x2="158" y2="97" stroke="#dc2626" strokeWidth="2" fill="none" />

      {/* 美しく澄んだピンクの丸い瞳 */}
      {!silhouette && (
        <g stroke="none">
          <ellipse cx="120" cy="82" rx="5" ry="6.5" fill="#ffffff" />
          <ellipse cx="140" cy="82" rx="5" ry="6.5" fill="#ffffff" />
          <ellipse cx="120" cy="82" rx="3.5" ry="5" fill="#ec4899" />
          <ellipse cx="140" cy="82" rx="3.5" ry="5" fill="#ec4899" />
          <circle cx="119" cy="80" r="1.5" fill="#ffffff" />
          <circle cx="139" cy="80" r="1.5" fill="#ffffff" />
        </g>
      )}
    </g>
  );
}

/** No.92 我妻善逸 (黄色三角鱗羽織・金髪・居合抜刀・黄金の稲妻神速) */
function ZenitsuSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const haoriYellow = silhouette ? primary : '#facc15';
  const haoriOrange = silhouette ? primary : '#f97316';
  const skinTone = silhouette ? primary : '#fed7aa';
  const hairGold = silhouette ? primary : '#fde047';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 霹靂一閃の鋭い黄金稲妻スパーク */}
      {!silhouette && (
        <g stroke="#fef08a" strokeWidth="3.5" fill="none" strokeLinecap="round">
          <path d="M30 110 L70 130 L55 155 L90 170" />
          <path d="M230 100 L190 125 L210 145 L175 165" />
          <path d="M70 215 L100 195 L120 225 L160 205 L190 225" />
          <circle cx="45" cy="95" r="4" fill="#ffffff" stroke="none" />
          <circle cx="215" cy="85" r="4" fill="#ffffff" stroke="none" />
        </g>
      )}

      {/* 脚絆・白足袋 */}
      <rect x="98" y="215" width="22" height="15" fill={haoriYellow} />
      <rect x="140" y="215" width="22" height="15" fill={haoriYellow} />
      <ellipse cx="109" cy="230" rx="14" ry="6" fill="#ffffff" />
      <ellipse cx="151" cy="230" rx="14" ry="6" fill="#ffffff" />

      {/* 黒い隊服ズボン */}
      <path d="M96 168 L92 216 L122 216 L124 178 Z" fill="#1e293b" />
      <path d="M164 168 L168 216 L138 216 L136 178 Z" fill="#1e293b" />

      {/* ★ 善逸の象徴：黄〜オレンジグラデーション＆白三角の鱗羽織 ★ */}
      <rect x="65" y="120" width="32" height="46" rx="4" fill={haoriYellow} />
      <rect x="163" y="120" width="32" height="46" rx="4" fill={haoriYellow} />
      <rect x="94" y="122" width="72" height="48" rx="4" fill={haoriYellow} />
      {/* 裾のオレンジ */}
      <path d="M94 154 L94 170 L166 170 L166 154 Z" fill={haoriOrange} />
      {/* 白い三角幾何学模様 */}
      {!silhouette && (
        <g fill="#ffffff" stroke="none">
          <polygon points="106,134 112,142 100,142" />
          <polygon points="126,132 132,140 120,140" />
          <polygon points="146,134 152,142 140,142" />
          <polygon points="116,148 122,156 110,156" />
          <polygon points="136,148 142,156 130,156" />
        </g>
      )}

      {/* 腰に差した白鞘の日輪刀・抜刀の構え */}
      <rect x="75" y="152" width="60" height="7" rx="2" transform="rotate(18 75 152)" fill="#ffffff" />
      <circle cx="132" cy="170" r="6" fill="#facc15" />
      {/* 刀を握り締める右手 */}
      <circle cx="135" cy="170" r="8" fill={skinTone} />
      {/* 鞘を抑える左手 */}
      <circle cx="85" cy="155" r="8" fill={skinTone} />

      {/* 頭部・顔（神速の集中状態） */}
      <ellipse cx="130" cy="85" rx="26" ry="24" fill={skinTone} />

      {/* おかっぱ風のパッツン金髪（毛先オレンジ） */}
      <path
        d="M102 75 L98 95 L106 95 L106 100 L114 92 L122 98 L130 90 L138 98 L146 92 L154 100 L154 95 L162 95 L158 75 Z"
        fill={hairGold}
      />
      <polygon points="104,95 106,102 114,94" fill={haoriOrange} stroke="none" />
      <polygon points="146,94 154,102 156,95" fill={haoriOrange} stroke="none" />

      {/* 居合抜刀の凛々しく閉じた細い目 */}
      {!silhouette && (
        <g stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" fill="none">
          <path d="M114 84 Q122 81, 126 84" />
          <path d="M134 84 Q138 81, 146 84" />
          <line x1="120" y1="88" x2="140" y2="88" stroke="#facc15" strokeWidth="1.5" />
        </g>
      )}
    </g>
  );
}

/** No.93 嘴平伊之助 (猪頭マスク・筋肉美・二刀流ギザギザ刀・風刃) */
function InosukeSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const boarGrey = silhouette ? primary : '#94a3b8';
  const boarDark = silhouette ? secondary : '#475569';
  const skinTone = silhouette ? primary : '#fed7aa';
  const peltBrown = silhouette ? secondary : '#78350f';
  const pantsBlue = silhouette ? secondary : '#1e3a8a';
  const eyeBlue = silhouette ? accent : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 荒れ狂う獣の呼吸・突進風斬エフェクト */}
      {!silhouette && (
        <g stroke={eyeBlue} strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M30 65 Q60 50, 85 70" />
          <path d="M230 65 Q200 50, 175 70" />
          <path d="M35 190 Q65 210, 95 195" />
          <path d="M225 190 Q195 210, 165 195" />
        </g>
      )}

      {/* 藍色の袴ズボン＆毛皮の脛当て */}
      <path d="M96 175 L92 225 L122 225 L124 185 Z" fill={pantsBlue} />
      <path d="M164 175 L168 225 L138 225 L136 185 Z" fill={pantsBlue} />
      <rect x="94" y="210" width="26" height="15" fill={peltBrown} />
      <rect x="140" y="210" width="26" height="15" fill={peltBrown} />

      {/* 腰に巻いたもこもこの鹿の毛皮 */}
      <ellipse cx="130" cy="172" rx="42" ry="14" fill={peltBrown} />

      {/* 鍛え抜かれた筋骨隆々の素肌上半身 */}
      <rect x="98" y="118" width="64" height="48" rx="6" fill={skinTone} />
      {!silhouette && (
        <g stroke="#ea580c" strokeWidth="2" fill="none">
          <path d="M110 135 Q130 142, 150 135" />
          <line x1="130" y1="135" x2="130" y2="162" />
          <line x1="118" y1="148" x2="142" y2="148" />
        </g>
      )}

      {/* ★ 伊之助の象徴：両手のギザギザ刃こぼれ二刀流！ ★ */}
      {/* 左手＆刀 */}
      <path d="M95 125 L65 105 L52 118 L85 142 Z" fill={skinTone} />
      <circle cx="58" cy="110" r="8" fill={skinTone} />
      <path
        d="M58 110 L30 50 L38 52 L34 60 L42 62 L38 72 L46 74 L42 84 L50 86 L58 110 Z"
        fill="#cbd5e1"
      />

      {/* 右手＆刀 */}
      <path d="M165 125 L195 105 L208 118 L175 142 Z" fill={skinTone} />
      <circle cx="202" cy="110" r="8" fill={skinTone} />
      <path
        d="M202 110 L230 50 L222 52 L226 60 L218 62 L222 72 L214 74 L218 84 L210 86 L202 110 Z"
        fill="#cbd5e1"
      />

      {/* ★ 猪の頭マスク（リアルで愛嬌のある猪頭） ★ */}
      <ellipse cx="130" cy="80" rx="34" ry="28" fill={boarGrey} />

      {/* 猪の尖った耳 */}
      <polygon points="102,60 92,38 112,48" fill={boarDark} />
      <polygon points="158,60 168,38 148,48" fill={boarDark} />

      {/* 突き出たピンクの鼻と大きな鼻の穴 */}
      <ellipse cx="130" cy="88" rx="14" ry="10" fill="#f472b6" />
      <circle cx="125" cy="88" r="3" fill="#831843" stroke="none" />
      <circle cx="135" cy="88" r="3" fill="#831843" stroke="none" />

      {/* 大きなつぶらな青い瞳 */}
      {!silhouette && (
        <g stroke="none">
          <ellipse cx="114" cy="74" rx="8" ry="7" fill="#ffffff" />
          <ellipse cx="146" cy="74" rx="8" ry="7" fill="#ffffff" />
          <ellipse cx="114" cy="74" rx="5" ry="5.5" fill={eyeBlue} />
          <ellipse cx="146" cy="74" rx="5" ry="5.5" fill={eyeBlue} />
          <circle cx="112" cy="72" r="2" fill="#ffffff" />
          <circle cx="144" cy="72" r="2" fill="#ffffff" />
        </g>
      )}
    </g>
  );
}

/** No.94 煉獄杏寿郎 (炎羽織・燃える長髪・日輪刀・大迫力煉獄の業火) */
function RengokuSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const flameRed = silhouette ? primary : '#dc2626';
  const flameOrange = silhouette ? primary : '#f97316';
  const flameYellow = silhouette ? accent : '#fde047';
  const skinTone = silhouette ? primary : '#fed7aa';
  const uniformBrown = silhouette ? secondary : '#451a03';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 咆哮する奥義「玖ノ型・煉獄」の巨大な猛火オーラ */}
      {!silhouette && (
        <g stroke="none" opacity="0.85">
          <path d="M35 150 Q10 80, 50 40 Q85 70, 75 120 Z" fill={flameOrange} />
          <path d="M225 150 Q250 80, 210 40 Q175 70, 185 120 Z" fill={flameOrange} />
          <path d="M40 210 Q130 250, 220 210 Q170 230, 130 220 Q90 230, 40 210 Z" fill={flameRed} />
          <circle cx="45" cy="55" r="10" fill={flameYellow} />
          <circle cx="215" cy="55" r="10" fill={flameYellow} />
        </g>
      )}

      {/* 白い脚絆＆赤い火炎の紐 */}
      <rect x="98" y="215" width="22" height="15" fill="#ffffff" />
      <rect x="140" y="215" width="22" height="15" fill="#ffffff" />
      <ellipse cx="109" cy="230" rx="14" ry="6" fill="#ca8a04" />
      <ellipse cx="151" cy="230" rx="14" ry="6" fill="#ca8a04" />

      {/* 茶色い鬼殺隊服ズボン */}
      <path d="M96 168 L92 216 L122 216 L124 178 Z" fill={uniformBrown} />
      <path d="M164 168 L168 216 L138 216 L136 178 Z" fill={uniformBrown} />

      {/* 茶色い隊服上着＆白いベルト */}
      <rect x="98" y="122" width="64" height="48" rx="4" fill={uniformBrown} />
      <rect x="98" y="158" width="64" height="8" fill="#ffffff" stroke="none" />

      {/* ★ 煉獄さんの象徴：裾が炎の形になったマント羽織 ★ */}
      <path
        d="M80 118 L68 185 L80 178 L90 190 L100 178 L110 190 L120 178 L130 190 L140 178 L150 190 L160 178 L170 190 L180 178 L192 185 L180 118 Z"
        fill="#ffffff"
      />
      {!silhouette && (
        <g stroke="none">
          <polygon points="75,178 85,188 95,178 105,188 115,178 125,188 135,178 145,188 155,178 165,188 175,178 185,188 185,190 75,190" fill={flameRed} />
          <polygon points="80,180 90,188 100,180 110,188 120,180 130,188 140,180 150,188 160,180 170,188 180,180 180,186 80,186" fill={flameYellow} />
        </g>
      )}

      {/* 構えた深紅の日輪刀（炎の鍔） */}
      <polygon points="168,140 215,85 224,93 176,148" fill="#dc2626" />
      <line x1="168" y1="140" x2="215" y2="85" stroke="#fef08a" strokeWidth="2.5" />
      <polygon points="170,135 178,138 180,146 172,148 164,142" fill={flameOrange} />
      <circle cx="168" cy="144" r="9" fill={skinTone} />

      {/* 左手 */}
      <circle cx="92" cy="155" r="9" fill={skinTone} />

      {/* 頭部・顔 */}
      <ellipse cx="130" cy="85" rx="26" ry="24" fill={skinTone} />

      {/* ★ 燃え立つ金赤のボリューム満点ヘア ★ */}
      <path
        d="M92 88 L75 50 L98 55 L90 30 L115 42 L130 18 L145 42 L170 30 L162 55 L185 50 L168 88 Z"
        fill={flameYellow}
      />
      <polygon points="75,50 85,60 95,50" fill={flameRed} stroke="none" />
      <polygon points="90,30 102,42 110,32" fill={flameRed} stroke="none" />
      <polygon points="150,32 158,42 170,30" fill={flameRed} stroke="none" />
      <polygon points="165,50 175,60 185,50" fill={flameRed} stroke="none" />

      {/* 熱く見開かれた鋭い眉と瞳 */}
      {!silhouette && (
        <g stroke="none">
          <polygon points="110,72 126,68 124,73 112,76" fill="#0f172a" />
          <polygon points="150,72 134,68 136,73 148,76" fill="#0f172a" />
          <circle cx="118" cy="82" r="6" fill="#dc2626" />
          <circle cx="142" cy="82" r="6" fill="#dc2626" />
          <circle cx="118" cy="82" r="4" fill={flameYellow} />
          <circle cx="142" cy="82" r="4" fill={flameYellow} />
          <circle cx="117" cy="80" r="1.5" fill="#ffffff" />
          <circle cx="141" cy="80" r="1.5" fill="#ffffff" />
        </g>
      )}
    </g>
  );
}

/** No.95 冨岡義勇 (半々羽織・水柱日輪刀・静寂の凪の水紋サークル) */
function GiyuSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const haoriRed = silhouette ? secondary : '#991b1b';
  const haoriGreen = silhouette ? primary : '#15803d';
  const haoriYellow = silhouette ? accent : '#eab308';
  const skinTone = silhouette ? primary : '#fed7aa';
  const uniformDark = silhouette ? secondary : '#0f172a';
  const waterBlue = silhouette ? primary : '#0284c7';
  const calmCyan = silhouette ? accent : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 拾壱ノ型「凪」の完全静寂・水面サークル */}
      {!silhouette && (
        <g fill="none" opacity="0.8">
          <ellipse cx="130" cy="225" rx="90" ry="24" stroke={calmCyan} strokeWidth="2.5" />
          <ellipse cx="130" cy="225" rx="65" ry="16" stroke="#ffffff" strokeWidth="2" />
          <ellipse cx="130" cy="225" rx="35" ry="8" stroke={waterBlue} strokeWidth="2" />
          <circle cx="130" cy="225" r="3" fill="#ffffff" stroke="none" />
        </g>
      )}

      {/* 脚絆・白足袋 */}
      <rect x="98" y="210" width="22" height="15" fill="#ffffff" />
      <rect x="140" y="210" width="22" height="15" fill="#ffffff" />
      <ellipse cx="109" cy="225" rx="14" ry="6" fill="#ca8a04" />
      <ellipse cx="151" cy="225" rx="14" ry="6" fill="#ca8a04" />

      {/* 漆黒の隊服ズボン */}
      <path d="M96 168 L92 212 L122 212 L124 178 Z" fill={uniformDark} />
      <path d="M164 168 L168 212 L138 212 L136 178 Z" fill={uniformDark} />

      {/* ★ 義勇さんの象徴：左右で柄が違う「半々羽織」 ★ */}
      <rect x="66" y="120" width="32" height="48" rx="3" fill={haoriGreen} />
      <polygon points="66,120 82,120 66,136" fill={haoriYellow} />
      <polygon points="82,136 98,136 82,152" fill={haoriYellow} />
      <rect x="98" y="122" width="32" height="46" rx="2" fill={haoriGreen} />
      <polygon points="98,122 114,122 98,138" fill={haoriYellow} />
      <polygon points="114,138 130,138 114,154" fill={haoriYellow} />

      <rect x="130" y="122" width="34" height="46" rx="2" fill={haoriRed} />
      <rect x="162" y="120" width="32" height="48" rx="3" fill={haoriRed} />

      {/* 深青色の日輪刀を静かに水平に構える */}
      <line x1="65" y1="145" x2="205" y2="145" stroke={waterBlue} strokeWidth="4.5" strokeLinecap="round" />
      <line x1="65" y1="144" x2="205" y2="144" stroke="#ffffff" strokeWidth="1.5" />
      <rect x="110" y="141" width="10" height="8" rx="1" fill="#991b1b" stroke="none" />
      <circle cx="106" cy="145" r="7.5" fill={skinTone} />
      <circle cx="120" cy="145" r="7.5" fill={skinTone} />

      {/* 頭部・顔 */}
      <ellipse cx="130" cy="85" rx="26" ry="24" fill={skinTone} />

      {/* 黒髪ボサボサのローポニーテール */}
      <path
        d="M104 80 L96 65 L112 62 L110 45 L126 52 L132 38 L142 50 L152 42 L150 62 L164 68 L156 82 Z"
        fill="#0f172a"
      />
      <path d="M152 75 Q175 90, 168 110" stroke="#0f172a" strokeWidth="8" strokeLinecap="round" fill="none" />

      {/* 冷静沈着で理知的な青い瞳 */}
      {!silhouette && (
        <g stroke="none">
          <ellipse cx="118" cy="84" rx="4.5" ry="6" fill="#ffffff" />
          <ellipse cx="142" cy="84" rx="4.5" ry="6" fill="#ffffff" />
          <ellipse cx="118" cy="84" rx="3" ry="4.5" fill="#1e3a8a" />
          <ellipse cx="142" cy="84" rx="3" ry="4.5" fill="#1e3a8a" />
          <circle cx="117" cy="82" r="1.5" fill="#ffffff" />
          <circle cx="141" cy="82" r="1.5" fill="#ffffff" />
        </g>
      )}
    </g>
  );
}

/** No.96 胡蝶しのぶ (蝶の羽織・紫蝶ヘアピン・細剣・舞い散る藤の花蝶) */
function ShinobuSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const haoriWhite = silhouette ? primary : '#ffffff';
  const haoriTurquoise = silhouette ? accent : '#14b8a6';
  const haoriPurple = silhouette ? primary : '#a855f7';
  const skinTone = silhouette ? primary : '#fed7aa';
  const hairPurple = silhouette ? secondary : '#581c87';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 舞い散る藤の花と発光する蝶たち */}
      {!silhouette && (
        <g stroke="none" fill={haoriPurple} opacity="0.85">
          <path d="M40 70 Q30 50, 45 45 Q50 60, 40 70 Z" />
          <path d="M40 70 Q30 90, 45 95 Q50 80, 40 70 Z" />
          <path d="M220 70 Q210 50, 225 45 Q230 60, 220 70 Z" fill={haoriTurquoise} />
          <path d="M220 70 Q210 90, 225 95 Q230 80, 220 70 Z" fill={haoriTurquoise} />
          <circle cx="42" cy="70" r="3" fill="#ffffff" />
          <circle cx="222" cy="70" r="3" fill="#ffffff" />
        </g>
      )}

      {/* 蝶の羽模様の脚絆 */}
      <rect x="98" y="212" width="22" height="15" fill={haoriTurquoise} />
      <rect x="140" y="212" width="22" height="15" fill={haoriTurquoise} />
      <ellipse cx="109" cy="226" rx="14" ry="6" fill="#ffffff" />
      <ellipse cx="151" cy="226" rx="14" ry="6" fill="#ffffff" />

      {/* 漆黒の隊服ズボン */}
      <path d="M96 168 L92 214 L122 214 L124 178 Z" fill="#1e1b4b" />
      <path d="M164 168 L168 214 L138 214 L136 178 Z" fill="#1e1b4b" />

      {/* 隊服上着＆白いベルト */}
      <rect x="98" y="122" width="64" height="48" rx="4" fill="#1e1b4b" />
      <rect x="98" y="158" width="64" height="8" fill="#ffffff" stroke="none" />

      {/* ★ しのぶさんの象徴：蝶の羽を広げたようなグラデーション羽織 ★ */}
      <path
        d="M60 120 Q55 170, 75 185 Q90 165, 96 150 L98 122 Z"
        fill={haoriWhite}
      />
      <path
        d="M200 120 Q205 170, 185 185 Q170 165, 164 150 L162 122 Z"
        fill={haoriWhite}
      />
      <polygon points="62,165 75,185 85,175 75,160" fill={haoriTurquoise} stroke="none" />
      <polygon points="72,175 75,185 85,175" fill={haoriPurple} stroke="none" />
      <polygon points="198,165 185,185 175,175 185,160" fill={haoriTurquoise} stroke="none" />
      <polygon points="188,175 185,185 175,175" fill={haoriPurple} stroke="none" />

      {/* 特殊な針状の日輪刀（毒を注入する細剣） */}
      <line x1="168" y1="140" x2="225" y2="105" stroke="#cbd5e1" strokeWidth="2.5" />
      <polygon points="220,108 228,103 223,112" fill="#cbd5e1" />
      <circle cx="170" cy="138" r="6" fill={haoriTurquoise} />
      <circle cx="166" cy="142" r="7" fill={skinTone} />
      <circle cx="94" cy="155" r="7" fill={skinTone} />

      {/* 頭部・顔（微笑み） */}
      <ellipse cx="130" cy="85" rx="25" ry="23" fill={skinTone} />

      {/* 後頭部の大きな紫の蝶ヘアピン */}
      <polygon points="145,55 165,40 155,60 168,70 148,65" fill={haoriPurple} />
      <polygon points="148,58 160,45 152,62" fill={haoriTurquoise} stroke="none" />

      {/* 黒髪（毛先が艶やかな紫グラデーションの夜会巻き） */}
      <path
        d="M106 75 Q130 60, 154 75 Q158 90, 148 85 Q130 75, 112 85 Z"
        fill="#0f172a"
      />
      <polygon points="106,82 110,95 116,84" fill={hairPurple} stroke="none" />
      <polygon points="144,84 150,95 154,82" fill={hairPurple} stroke="none" />

      {/* 吸い込まれそうな紫の瞳（ハイライトのない神秘的な瞳） */}
      {!silhouette && (
        <g stroke="none">
          <ellipse cx="120" cy="84" rx="4.5" ry="6" fill="#ffffff" />
          <ellipse cx="140" cy="84" rx="4.5" ry="6" fill="#ffffff" />
          <ellipse cx="120" cy="84" rx="3.5" ry="5" fill={hairPurple} />
          <ellipse cx="140" cy="84" rx="3.5" ry="5" fill={hairPurple} />
          <ellipse cx="120" cy="86" rx="2.5" ry="2" fill={haoriTurquoise} />
          <ellipse cx="140" cy="86" rx="2.5" ry="2" fill={haoriTurquoise} />
        </g>
      )}
    </g>
  );
}

/** No.97 宇髄天元 (宝石額当て・銀髪・ド派手二刀流鎖剣・音の爆発) */
function TengenSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const skinTone = silhouette ? primary : '#fed7aa';
  const silverHair = silhouette ? primary : '#f1f5f9';
  const maroonBand = silhouette ? secondary : '#831843';
  const gemBlue = silhouette ? accent : '#38bdf8';
  const bladeGold = silhouette ? primary : '#eab308';
  const sparkRed = silhouette ? accent : '#ef4444';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 音の呼吸・ド派手な花火爆発エフェクト */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="35" cy="55" r="9" fill="#facc15" />
          <circle cx="225" cy="55" r="9" fill={sparkRed} />
          <polygon points="35,35 38,50 50,55 38,60 35,75 32,60 20,55 32,50" fill="#fde047" />
          <polygon points="225,35 228,50 240,55 228,60 225,75 222,60 210,55 222,50" fill="#fde047" />
        </g>
      )}

      {/* 脚・黄金のリング付き脛当て */}
      <rect x="96" y="210" width="24" height="15" fill="#ca8a04" />
      <rect x="140" y="210" width="24" height="15" fill="#ca8a04" />
      <ellipse cx="108" cy="226" rx="15" ry="6" fill="#713f12" />
      <ellipse cx="152" cy="226" rx="15" ry="6" fill="#713f12" />

      {/* 黒い隊服ズボン */}
      <path d="M96 168 L92 212 L122 212 L124 178 Z" fill="#1e293b" />
      <path d="M164 168 L168 212 L138 212 L136 178 Z" fill="#1e293b" />

      {/* ノースリーブの漆黒隊服（がっしりした胸板） */}
      <rect x="100" y="118" width="60" height="52" rx="4" fill="#1e293b" />
      <rect x="100" y="158" width="60" height="8" fill="#ffffff" stroke="none" />

      {/* 露出した太い筋肉質の腕＆金の二の腕リング */}
      <rect x="76" y="120" width="24" height="42" rx="5" fill={skinTone} />
      <rect x="160" y="120" width="24" height="42" rx="5" fill={skinTone} />
      <rect x="74" y="130" width="26" height="6" fill="#eab308" stroke="none" />
      <rect x="160" y="130" width="26" height="6" fill="#eab308" stroke="none" />

      {/* ★ 天元の象徴：鎖で繋がれた巨大な二刀流・幅広の日輪刀 ★ */}
      <path d="M78 155 L40 100 L56 90 L88 150 Z" fill="#1e293b" />
      <path d="M40 100 L48 95 L56 90" stroke={bladeGold} strokeWidth="3" />
      <circle cx="58" cy="115" r="5" fill="#ffffff" />

      <path d="M182 155 L220 100 L204 90 L172 150 Z" fill="#1e293b" />
      <path d="M220 100 L212 95 L204 90" stroke={bladeGold} strokeWidth="3" />
      <circle cx="202" cy="115" r="5" fill="#ffffff" />

      {/* 刀の柄尻を繋ぐ太い鎖 */}
      <path d="M85 158 Q130 195, 175 158" fill="none" stroke="#64748b" strokeWidth="4" strokeDasharray="6 4" />

      {/* 頭部・顔 */}
      <ellipse cx="130" cy="85" rx="27" ry="25" fill={skinTone} />

      {/* ★ ド派手な宝石の額当て＆垂れ下がる宝石飾り ★ */}
      <rect x="106" y="62" width="48" height="12" rx="2" fill={maroonBand} />
      <circle cx="114" cy="68" r="3.5" fill={gemBlue} />
      <circle cx="130" cy="68" r="4.5" fill="#ffffff" />
      <circle cx="146" cy="68" r="3.5" fill={gemBlue} />

      {/* ツンツンした銀髪 */}
      <path
        d="M104 64 L88 45 L106 50 L112 32 L128 44 L145 30 L148 48 L168 45 L154 64 Z"
        fill={silverHair}
      />

      {/* 左目の周りの赤いメイク（太陽のような刺青） */}
      <circle cx="140" cy="84" r="9" fill={sparkRed} stroke="none" opacity="0.85" />

      {/* 不敵で自信に満ちた瞳 */}
      {!silhouette && (
        <g stroke="none">
          <ellipse cx="120" cy="84" rx="4.5" ry="6" fill="#ffffff" />
          <ellipse cx="140" cy="84" rx="4.5" ry="6" fill="#ffffff" />
          <circle cx="120" cy="84" r="3.5" fill="#dc2626" />
          <circle cx="140" cy="84" r="3.5" fill="#dc2626" />
          <circle cx="119" cy="82" r="1.5" fill="#ffffff" />
          <circle cx="139" cy="82" r="1.5" fill="#ffffff" />
        </g>
      )}
    </g>
  );
}


/* ==========================================================================
   ⚡ ポケモン・伝説と究極の激闘 (エースバーン・カメックス・ディアルガ・ザシアン)
   ========================================================================== */

/** No.98 エースバーン (炎のウサギストライカー・火炎ボール・キックポーズ) */
function CinderaceSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const furWhite = silhouette ? primary : '#f8fafc';
  const earRed = silhouette ? secondary : '#dc2626';
  const bandYellow = silhouette ? accent : '#facc15';
  const pantsBlack = silhouette ? secondary : '#1e293b';
  const flameOrange = silhouette ? primary : '#f97316';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 足元で燃え盛る巨大な火炎サッカーボール！ */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="85" cy="210" r="24" fill={flameOrange} />
          <circle cx="85" cy="210" r="15" fill="#facc15" />
          <circle cx="85" cy="210" r="8" fill="#ffffff" />
          <path d="M95 195 Q140 180, 155 130 Q120 165, 80 190 Z" fill={flameOrange} opacity="0.8" />
        </g>
      )}

      {/* 白い長い足＆黒いスポーツパンツ */}
      <path d="M108 155 L90 205 L112 210 L125 165 Z" fill={pantsBlack} />
      <path d="M142 155 L165 200 L185 190 L155 155 Z" fill={pantsBlack} />
      <ellipse cx="102" cy="210" rx="14" ry="8" fill={furWhite} />
      <ellipse cx="175" cy="195" rx="14" ry="8" fill={furWhite} />

      {/* スタイリッシュな白い胴体 */}
      <ellipse cx="130" cy="140" rx="22" ry="28" fill={furWhite} />
      <polygon points="120,118 130,132 140,118" fill={earRed} />

      {/* アスリートらしい腕のポーズ */}
      <path d="M110 128 L85 140 L92 152 L116 138 Z" fill={furWhite} />
      <path d="M150 128 L175 135 L170 148 L145 138 Z" fill={furWhite} />

      {/* 白いウサギの顔 */}
      <ellipse cx="130" cy="85" rx="24" ry="22" fill={furWhite} />

      {/* 額の黄色い王冠ヘッドバンド */}
      <polygon points="115,70 130,55 145,70" fill={bandYellow} />

      {/* ★ エースバーンの象徴：長く立ち上がった炎の耳 ★ */}
      <path d="M116 68 Q100 20, 105 12 Q125 25, 122 68 Z" fill={furWhite} />
      <path d="M104 25 Q100 12, 105 12 Q115 15, 114 28 Z" fill={earRed} stroke="none" />
      <path d="M144 68 Q160 20, 155 12 Q135 25, 138 68 Z" fill={furWhite} />
      <path d="M156 25 Q160 12, 155 12 Q145 15, 146 28 Z" fill={earRed} stroke="none" />

      {/* 勝ち気でシャープな赤い瞳 */}
      {!silhouette && (
        <g stroke="none">
          <polygon points="118,80 126,82 122,88 116,84" fill={earRed} />
          <polygon points="142,80 134,82 138,88 144,84" fill={earRed} />
          <circle cx="121" cy="83" r="1.5" fill="#ffffff" />
          <circle cx="139" cy="83" r="1.5" fill="#ffffff" />
        </g>
      )}
    </g>
  );
}

/** No.99 カメックス (二門大砲・巨大甲羅戦車・強力ハイドロポンプ水流) */
function BlastoiseSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const bodyBlue = silhouette ? primary : '#2563eb';
  const shellBrown = silhouette ? secondary : '#78350f';
  const shellRim = silhouette ? accent : '#fef08a';
  const cannonMetal = silhouette ? accent : '#94a3b8';
  const waterCyan = silhouette ? primary : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 2門の大砲から噴射される高圧ハイドロポンプ激流 */}
      {!silhouette && (
        <g stroke="none" opacity="0.8">
          <path d="M55 75 Q15 45, 5 15 Q45 25, 65 65 Z" fill={waterCyan} />
          <path d="M205 75 Q245 45, 255 15 Q215 25, 195 65 Z" fill={waterCyan} />
          <circle cx="15" cy="25" r="10" fill="#ffffff" />
          <circle cx="245" cy="25" r="10" fill="#ffffff" />
        </g>
      )}

      {/* ★ カメックスの象徴：甲羅から突き出た2門のロケット大砲 ★ */}
      <polygon points="68,90 52,65 68,55 84,80" fill={cannonMetal} />
      <ellipse cx="60" cy="60" rx="10" ry="6" fill="#475569" />

      <polygon points="192,90 208,65 192,55 176,80" fill={cannonMetal} />
      <ellipse cx="200" cy="60" rx="10" ry="6" fill="#475569" />

      {/* 巨大な茶色の甲羅＆クリーム色の縁取り */}
      <ellipse cx="130" cy="155" rx="65" ry="62" fill={shellBrown} />
      <ellipse cx="130" cy="155" rx="65" ry="62" fill="none" stroke={shellRim} strokeWidth="8" />

      {/* がっしりした太い青い両足・鋭いツメ */}
      <ellipse cx="90" cy="225" rx="24" ry="14" fill={bodyBlue} />
      <ellipse cx="170" cy="225" rx="24" ry="14" fill={bodyBlue} />
      <polygon points="76,225 70,234 82,232" fill="#ffffff" />
      <polygon points="88,226 86,236 96,232" fill="#ffffff" />
      <polygon points="164,226 162,236 172,232" fill="#ffffff" />
      <polygon points="176,225 182,234 188,226" fill="#ffffff" />

      {/* 腹部の黄色い甲羅プレート */}
      <ellipse cx="130" cy="165" rx="38" ry="42" fill={shellRim} />
      <line x1="105" y1="150" x2="155" y2="150" stroke="#ca8a04" strokeWidth="2.5" />
      <line x1="102" y1="175" x2="158" y2="175" stroke="#ca8a04" strokeWidth="2.5" />

      {/* 逞しい太い両腕 */}
      <ellipse cx="80" cy="160" rx="16" ry="24" transform="rotate(25 80 160)" fill={bodyBlue} />
      <ellipse cx="180" cy="160" rx="16" ry="24" transform="rotate(-25 180 160)" fill={bodyBlue} />

      {/* 堂々たるカメの頭部・小さな三角耳 */}
      <ellipse cx="130" cy="95" rx="30" ry="26" fill={bodyBlue} />
      <polygon points="102,82 92,68 108,74" fill={bodyBlue} />
      <polygon points="158,82 168,68 152,74" fill={bodyBlue} />

      {/* 口元と牙 */}
      <path d="M115 105 Q130 115, 145 105" stroke="#1e3a8a" strokeWidth="3" fill="none" />
      <polygon points="118,105 122,112 126,106" fill="#ffffff" />
      <polygon points="134,106 138,112 142,105" fill="#ffffff" />

      {/* 鋭く睨む茶色い瞳 */}
      {!silhouette && (
        <g stroke="none">
          <ellipse cx="118" cy="88" rx="6" ry="7" fill="#ffffff" />
          <ellipse cx="142" cy="88" rx="6" ry="7" fill="#ffffff" />
          <circle cx="118" cy="88" r="3.5" fill="#78350f" />
          <circle cx="142" cy="88" r="3.5" fill="#78350f" />
          <circle cx="116" cy="86" r="1.5" fill="#ffffff" />
          <circle cx="140" cy="86" r="1.5" fill="#ffffff" />
        </g>
      )}
    </g>
  );
}

/** No.100 ディアルガ (時間を操るダイヤモンド神竜・胸部ダイヤ・時空リング) */
function DialgaSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const metalBlue = silhouette ? primary : '#1e3a8a';
  const steelSilver = silhouette ? secondary : '#94a3b8';
  const diamondCyan = silhouette ? accent : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 時間の歪み・コズミックサークル（時の咆哮） */}
      {!silhouette && (
        <g fill="none" opacity="0.8">
          <circle cx="130" cy="130" r="110" stroke={diamondCyan} strokeWidth="2.5" strokeDasharray="16 10" />
          <circle cx="130" cy="130" r="90" stroke="#93c5fd" strokeWidth="2" strokeDasharray="8 6" />
          <polygon points="130,10 135,25 150,30 135,35 130,50 125,35 110,30 125,25" fill={diamondCyan} stroke="none" />
        </g>
      )}

      {/* 4本の頑丈な神竜の脚・鋼鉄の爪 */}
      <rect x="75" y="175" width="22" height="55" fill={metalBlue} />
      <rect x="110" y="180" width="20" height="50" fill={metalBlue} />
      <rect x="135" y="180" width="20" height="50" fill={metalBlue} />
      <rect x="165" y="175" width="22" height="55" fill={metalBlue} />
      <polygon points="68,225 78,235 88,228" fill={steelSilver} />
      <polygon points="160,228 170,235 180,225" fill={steelSilver} />

      {/* 背中の巨大な鋼鉄の扇状フィン */}
      <polygon points="130,110 70,55 90,45 130,70 170,45 190,55" fill={steelSilver} />

      {/* メタリックブルーの巨体胴体 */}
      <ellipse cx="130" cy="155" rx="52" ry="38" fill={metalBlue} />
      {!silhouette && (
        <g stroke={diamondCyan} strokeWidth="3" fill="none">
          <path d="M90 150 Q130 165, 170 150" />
          <path d="M100 165 Q130 180, 160 165" />
        </g>
      )}

      {/* ★ ディアルガの象徴：胸の大型ダイヤモンド宝石 ★ */}
      <polygon points="130,115 150,135 130,165 110,135" fill={steelSilver} />
      <polygon points="130,122 144,135 130,158 116,135" fill={diamondCyan} />
      <polygon points="130,128 138,135 130,148 122,135" fill="#ffffff" stroke="none" />

      {/* 前方に伸びる長い首と頭部 */}
      <path d="M118 135 L120 70 L140 70 L142 135 Z" fill={metalBlue} />

      {/* 王冠のように鋭く突き出たシルバーの頭部角 */}
      <polygon points="105,65 85,35 112,50" fill={steelSilver} />
      <polygon points="155,65 175,35 148,50" fill={steelSilver} />
      <polygon points="130,55 130,25 135,55" fill={steelSilver} />

      {/* 神竜の頭部・頑丈な顎 */}
      <ellipse cx="130" cy="65" rx="22" ry="16" fill={metalBlue} />

      {/* 赤く神々しく光る瞳 */}
      {!silhouette && (
        <g stroke="none">
          <polygon points="116,62 124,60 120,68 114,66" fill="#ef4444" />
          <polygon points="144,62 136,60 140,68 146,66" fill="#ef4444" />
          <circle cx="119" cy="63" r="1.5" fill="#ffffff" />
          <circle cx="141" cy="63" r="1.5" fill="#ffffff" />
        </g>
      )}
    </g>
  );
}

/** No.101 ザシアン (剣の王・口にくわえた黄金聖剣・マゼンタの三つ編み・聖なる斬撃) */
function ZacianSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const wolfCyan = silhouette ? primary : '#0284c7';
  const maneMagenta = silhouette ? secondary : '#f43f5e';
  const swordGold = silhouette ? accent : '#facc15';
  const swordBlade = silhouette ? accent : '#fde047';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 聖剣きょじゅうざんの黄金一閃スラッシュ */}
      {!silhouette && (
        <g stroke="none">
          <path d="M15 130 Q130 50, 245 130 Q170 90, 15 130 Z" fill={swordBlade} opacity="0.8" />
          <circle cx="230" cy="120" r="10" fill="#ffffff" />
          <circle cx="35" cy="120" r="8" fill="#facc15" />
        </g>
      )}

      {/* 4本の俊敏なシアンの脚 */}
      <rect x="80" y="175" width="16" height="52" rx="4" fill={wolfCyan} />
      <rect x="105" y="180" width="16" height="47" rx="4" fill={wolfCyan} />
      <rect x="140" y="180" width="16" height="47" rx="4" fill={wolfCyan} />
      <rect x="165" y="175" width="16" height="52" rx="4" fill={wolfCyan} />

      {/* 背中の黄金の翼状アーマー（剣の王形態） */}
      <polygon points="100,120 60,65 85,85 105,95" fill={swordGold} />
      <polygon points="160,120 200,65 175,85 155,95" fill={swordGold} />

      {/* 引き締まったオオカミの胴体 */}
      <ellipse cx="130" cy="150" rx="46" ry="32" fill={wolfCyan} />

      {/* ★ マゼンタ色の三つ編みタテガミ ★ */}
      <path d="M105 110 Q85 140, 92 180 Q105 160, 110 130 Z" fill={maneMagenta} />
      <path d="M155 110 Q175 140, 168 180 Q155 160, 150 130 Z" fill={maneMagenta} />

      {/* オオカミの精悍な頭部・耳 */}
      <ellipse cx="130" cy="95" rx="26" ry="22" fill={wolfCyan} />
      <polygon points="108,80 95,45 118,65" fill={wolfCyan} />
      <polygon points="152,80 165,45 142,65" fill={wolfCyan} />
      <polygon points="98,52 106,68 102,68" fill={maneMagenta} stroke="none" />
      <polygon points="162,52 154,68 158,68" fill={maneMagenta} stroke="none" />

      {/* ★ ザシアンの象徴：口にくわえた黄金の朽ちた剣（聖剣） ★ */}
      <polygon points="50,112 210,112 225,116 210,120 50,120" fill={swordGold} />
      <line x1="50" y1="116" x2="215" y2="116" stroke="#ffffff" strokeWidth="2" />
      <rect x="75" y="106" width="12" height="20" rx="2" fill={maneMagenta} />
      <circle cx="70" cy="116" r="6" fill={swordGold} />

      {/* 剣をしっかりとくわえる口元 */}
      <ellipse cx="130" cy="116" rx="14" ry="9" fill={wolfCyan} />

      {/* 誇り高く輝く黄金の瞳 */}
      {!silhouette && (
        <g stroke="none">
          <polygon points="116,90 124,88 122,96 114,94" fill={swordGold} />
          <polygon points="144,90 136,88 138,96 146,94" fill={swordGold} />
          <circle cx="119" cy="91" r="1.5" fill="#ffffff" />
          <circle cx="141" cy="91" r="1.5" fill="#ffffff" />
        </g>
      )}
    </g>
  );
}



/** No.139 継国縁壱 (始まりの呼吸の剣士・真紅の赫刀・日輪コロナ・花札耳飾り・炎の痣) */
function YoriichiSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const haoriRed = silhouette ? primary : '#b91c1c';
  const uniformBlack = silhouette ? secondary : '#0f172a';
  const skinTone = silhouette ? primary : '#fed7aa';
  const hairBlack = silhouette ? secondary : '#18181b';
  const sunGold = silhouette ? accent : '#f59e0b';
  const bladeCrimson = silhouette ? primary : '#dc2626';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 背後に広がる神々しい太陽の日輪コロナ光輪（日の呼吸） */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="130" cy="115" r="92" fill={sunGold} opacity="0.22" />
          <circle cx="130" cy="115" r="76" fill="#ef4444" opacity="0.18" />
          {/* 太陽の炎の光条 */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 130 + Math.cos(rad) * 78;
            const y1 = 115 + Math.sin(rad) * 78;
            const x2 = 130 + Math.cos(rad) * 98;
            const y2 = 115 + Math.sin(rad) * 98;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fde047" strokeWidth="3" opacity="0.8" />;
          })}
          <circle cx="215" cy="65" r="7" fill="#fde047" />
          <circle cx="45" cy="95" r="6" fill="#f97316" />
        </g>
      )}

      {/* 脚・白脚絆・草履 */}
      <rect x="100" y="215" width="24" height="15" fill="#f8fafc" />
      <rect x="136" y="215" width="24" height="15" fill="#f8fafc" />
      <ellipse cx="112" cy="230" rx="14" ry="5.5" fill="#ca8a04" />
      <ellipse cx="148" cy="230" rx="14" ry="5.5" fill="#ca8a04" />

      {/* 隊服の黒い袴 */}
      <path d="M96 168 L92 216 L122 216 L124 178 Z" fill={uniformBlack} />
      <path d="M164 168 L168 216 L138 216 L136 178 Z" fill={uniformBlack} />

      {/* 隊服の上着＆白い帯 */}
      <rect x="98" y="122" width="64" height="50" rx="4" fill={uniformBlack} />
      <rect x="98" y="160" width="64" height="8" fill="#ffffff" stroke="none" />

      {/* 緋色（赤）の羽織 */}
      <path d="M64 122 L98 122 L94 175 L58 165 Z" fill={haoriRed} />
      <path d="M196 122 L162 122 L166 175 L202 165 Z" fill={haoriRed} />
      <rect x="94" y="122" width="72" height="48" rx="3" fill={haoriRed} />
      <line x1="130" y1="122" x2="130" y2="160" stroke="#fef08a" strokeWidth="2.5" />

      {/* 右手：真紅に輝く日輪刀（赫刀・炎の切先） */}
      <path d="M172 135 L215 85 L226 95 L182 145 Z" fill={skinTone} />
      <polygon points="220,80 248,22 254,26 226,86" fill={bladeCrimson} />
      <line x1="220" y1="80" x2="248" y2="22" stroke="#fde047" strokeWidth="2.5" />
      {/* 円形の鍔 */}
      <circle cx="223" cy="83" r="8" fill="#facc15" />

      {/* 左手 */}
      <circle cx="76" cy="162" r="8.5" fill={skinTone} />

      {/* 長い黒髪ポニーテール（背後〜右肩口） */}
      <path d="M110 90 C85 105, 80 145, 88 175 C94 150, 96 120, 114 98 Z" fill={hairBlack} />

      {/* 頭部・顔 */}
      <ellipse cx="130" cy="88" rx="27" ry="26" fill={skinTone} />

      {/* 元祖・花札の耳飾り */}
      <rect x="99" y="93" width="6.5" height="16" fill="#ffffff" />
      <circle cx="102" cy="98" r="2.5" fill="#b91c1c" stroke="none" />
      <rect x="154" y="93" width="6.5" height="16" fill="#ffffff" />
      <circle cx="157" cy="98" r="2.5" fill="#b91c1c" stroke="none" />

      {/* 額と首筋の鮮烈な炎の痣 */}
      <path d="M115 70 Q119 66, 122 72 Q117 76, 115 70 Z" fill="#b91c1c" stroke="none" />
      <path d="M114 74 Q117 76, 116 80 Q112 78, 114 74 Z" fill="#b91c1c" stroke="none" />

      {/* 長い黒髪（前髪と横髪） */}
      <path
        d="M102 85 L98 68 L110 70 L108 52 L122 58 L126 44 L138 52 L148 46 L148 62 L158 56 L156 74 L164 78 L158 88 Z"
        fill={hairBlack}
      />
      {/* 結い上げた髪束の結び目 */}
      <ellipse cx="114" cy="55" rx="5" ry="4" fill="#dc2626" />

      {/* 静かで気高い目・眉 */}
      <ellipse cx="118" cy="88" rx="4" ry="4.5" fill="#451a03" />
      <circle cx="119" cy="87" r="1.5" fill="#ffffff" />
      <ellipse cx="142" cy="88" rx="4" ry="4.5" fill="#451a03" />
      <circle cx="143" cy="87" r="1.5" fill="#ffffff" />
      <line x1="113" y1="81" x2="124" y2="82" stroke="#18181b" strokeWidth="2.5" />
      <line x1="147" y1="81" x2="136" y2="82" stroke="#18181b" strokeWidth="2.5" />
      {/* 穏やかな口元 */}
      <line x1="126" y1="102" x2="134" y2="102" stroke="#78350f" strokeWidth="2" />
    </g>
  );
}

/** No.140 鬼舞辻無惨 (鬼の始祖・黒スーツ・真紅の縦スリット眼・背中の骨刃触手・黒血枳棘) */
function MuzanSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const suitBlack = silhouette ? secondary : '#090d16';
  const shirtWhite = silhouette ? accent : '#f8fafc';
  const tieRed = silhouette ? primary : '#b91c1c';
  const skinPale = silhouette ? primary : '#f1f5f9';
  const hairCurly = silhouette ? secondary : '#0f172a';
  const tendrilRed = silhouette ? primary : '#881337';
  const shockCyan = silhouette ? accent : '#f43f5e';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 背中からうねり狂う8本の血肉骨刃触手（生体触手） */}
      {!silhouette && (
        <g stroke="#090d16" strokeWidth="3.5" fill="none">
          <path d="M100 130 Q50 90, 28 45 Q35 75, 45 110" stroke={tendrilRed} strokeWidth="6" />
          <path d="M160 130 Q210 90, 232 45 Q225 75, 215 110" stroke={tendrilRed} strokeWidth="6" />
          <path d="M90 145 Q40 140, 18 165 Q45 160, 80 162" stroke={tendrilRed} strokeWidth="5.5" />
          <path d="M170 145 Q220 140, 242 165 Q215 160, 180 162" stroke={tendrilRed} strokeWidth="5.5" />
          {/* 触手の先端の鋭利な骨刃 */}
          <polygon points="28,45 22,35 34,40" fill="#f8fafc" stroke="#090d16" strokeWidth="2" />
          <polygon points="232,45 238,35 226,40" fill="#f8fafc" stroke="#090d16" strokeWidth="2" />
          <polygon points="18,165 8,172 18,178" fill="#f8fafc" stroke="#090d16" strokeWidth="2" />
          <polygon points="242,165 252,172 242,178" fill="#f8fafc" stroke="#090d16" strokeWidth="2" />
          {/* 足元の黒血衝撃波エフェクト */}
          <circle cx="130" cy="225" r="75" stroke={shockCyan} strokeWidth="2.5" opacity="0.6" strokeDasharray="8 6" />
        </g>
      )}

      {/* 脚・スラックス・革靴 */}
      <rect x="102" y="200" width="22" height="28" fill={suitBlack} />
      <rect x="136" y="200" width="22" height="28" fill={suitBlack} />
      <ellipse cx="113" cy="228" rx="14" ry="6" fill="#020617" />
      <ellipse cx="147" cy="228" rx="14" ry="6" fill="#020617" />

      {/* 黒スーツのジャケット＆白ベスト＆赤ネクタイ */}
      <rect x="96" y="125" width="68" height="78" rx="5" fill={suitBlack} />
      <polygon points="120,125 140,125 130,158" fill={shirtWhite} />
      <polygon points="128,135 132,135 131,154" fill={tieRed} />
      {/* スーツの襟 */}
      <path d="M102 125 L120 160 L114 165 L98 135 Z" fill="#1e293b" />
      <path d="M158 125 L140 160 L146 165 L162 135 Z" fill="#1e293b" />

      {/* 両腕・鋭い爪を持つ蒼白な手 */}
      <path d="M96 130 L72 170 L84 175 L104 140 Z" fill={suitBlack} />
      <circle cx="76" cy="176" r="8.5" fill={skinPale} />
      <path d="M164 130 L188 170 L176 175 L156 140 Z" fill={suitBlack} />
      <circle cx="184" cy="176" r="8.5" fill={skinPale} />

      {/* 頭部・蒼白の端整な顔 */}
      <ellipse cx="130" cy="85" rx="27" ry="25" fill={skinPale} />

      {/* カールした黒髪（モダンなウェーブ） */}
      <path
        d="M104 82 C100 62, 110 50, 126 46 C140 44, 154 52, 156 68 C158 80, 150 82, 146 86 C152 72, 144 58, 132 58 C120 58, 110 68, 112 85 Z"
        fill={hairCurly}
      />
      <circle cx="106" cy="74" r="6" fill={hairCurly} />
      <circle cx="152" cy="74" r="6" fill={hairCurly} />

      {/* 真紅の切れ長・縦スリットの眼（猫のような鬼の瞳孔） */}
      <ellipse cx="118" cy="85" rx="5.5" ry="3.5" fill="#dc2626" />
      <ellipse cx="118" cy="85" rx="1.5" ry="3.5" fill="#450a0a" />
      <circle cx="120" cy="84" r="1.2" fill="#ffffff" />
      <ellipse cx="142" cy="85" rx="5.5" ry="3.5" fill="#dc2626" />
      <ellipse cx="142" cy="85" rx="1.5" ry="3.5" fill="#450a0a" />
      <circle cx="144" cy="84" r="1.2" fill="#ffffff" />
      <line x1="112" y1="78" x2="124" y2="82" stroke="#090d16" strokeWidth="2.5" />
      <line x1="148" y1="78" x2="136" y2="82" stroke="#090d16" strokeWidth="2.5" />
      {/* 冷酷な口元 */}
      <line x1="124" y1="99" x2="136" y2="99" stroke="#991b1b" strokeWidth="2" />
    </g>
  );
}

/** No.141 猗窩座 (上弦の参・術式展開羅針盤・ピンク短髪・藍色刺青・破壊殺) */
function AkazaSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const skinTone = silhouette ? primary : '#f8fafc';
  const tattooNavy = silhouette ? secondary : '#0284c7';
  const hairPink = silhouette ? primary : '#f43f5e';
  const vestWhite = silhouette ? accent : '#f1f5f9';
  const pantsNavy = silhouette ? secondary : '#1e3a8a';
  const compassCyan = silhouette ? accent : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 足元に広がる【術式展開・羅針】の十二方向の雪の結晶陣 */}
      {!silhouette && (
        <g stroke={compassCyan} strokeWidth="2.5" fill="none">
          <circle cx="130" cy="210" r="82" strokeDasharray="6 4" opacity="0.8" />
          <circle cx="130" cy="210" r="54" opacity="0.6" />
          {/* 十二角形の羅針線 */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const x = 130 + Math.cos(rad) * 82;
            const y = 210 + Math.sin(rad) * 45;
            return (
              <g key={i}>
                <line x1="130" y1="210" x2={x} y2={y} opacity="0.5" />
                <circle cx={x} cy={y} r="3" fill={compassCyan} stroke="none" />
              </g>
            );
          })}
        </g>
      )}

      {/* 素足・足首の数珠 */}
      <rect x="100" y="205" width="22" height="20" fill={skinTone} />
      <rect x="138" y="205" width="22" height="20" fill={skinTone} />
      <ellipse cx="111" cy="225" rx="14" ry="5.5" fill={skinTone} />
      <ellipse cx="149" cy="225" rx="14" ry="5.5" fill={skinTone} />
      {/* 足首の青い数珠 */}
      <ellipse cx="111" cy="205" rx="12" ry="4" fill="#0284c7" />
      <ellipse cx="149" cy="205" rx="12" ry="4" fill="#0284c7" />

      {/* ゆったりとした紺色のズボン＆赤紫の帯 */}
      <path d="M96 160 L92 206 L124 206 L126 172 Z" fill={pantsNavy} />
      <path d="M164 160 L168 206 L136 206 L134 172 Z" fill={pantsNavy} />
      <rect x="96" y="156" width="68" height="10" fill="#be185d" />

      {/* 鍛え抜かれた白い上半身（筋肉質な素肌） */}
      <rect x="102" y="115" width="56" height="44" rx="4" fill={skinTone} />

      {/* 白い袖なしベスト（襟元を開けた羽織） */}
      <path d="M96 115 L108 158 L94 156 Z" fill={vestWhite} />
      <path d="M164 115 L152 158 L166 156 Z" fill={vestWhite} />

      {/* 胴体の幾何学的な藍色刺青ライン */}
      <line x1="130" y1="115" x2="130" y2="156" stroke={tattooNavy} strokeWidth="3" />
      <line x1="112" y1="135" x2="148" y2="135" stroke={tattooNavy} strokeWidth="2.5" />
      <line x1="116" y1="148" x2="144" y2="148" stroke={tattooNavy} strokeWidth="2.5" />

      {/* 構えた両腕（空手・格闘のポーズ） */}
      {/* 左拳 */}
      <path d="M100 120 L66 138 L72 152 L104 135 Z" fill={skinTone} />
      <circle cx="62" cy="142" r="11" fill={skinTone} />
      <line x1="82" y1="128" x2="88" y2="145" stroke={tattooNavy} strokeWidth="3" />
      {/* 右拳（前方に突き出した破壊殺の構え） */}
      <path d="M160 120 L195 135 L190 150 L156 135 Z" fill={skinTone} />
      <circle cx="202" cy="140" r="12" fill={skinTone} />
      <line x1="175" y1="126" x2="182" y2="144" stroke={tattooNavy} strokeWidth="3" />
      {/* 右拳から放たれる青白い衝撃波エフェクト */}
      {!silhouette && (
        <g stroke="none" fill={compassCyan} opacity="0.75">
          <circle cx="218" cy="140" r="8" />
          <polygon points="214,126 230,136 218,144" />
          <polygon points="214,154 230,144 218,136" />
        </g>
      )}

      {/* 頭部・顔面 */}
      <ellipse cx="130" cy="85" rx="27" ry="25" fill={skinTone} />

      {/* 顔面の藍色刺青（額の中央から鼻、両頬を走る太いライン） */}
      <line x1="130" y1="62" x2="130" y2="95" stroke={tattooNavy} strokeWidth="3.5" />
      <line x1="110" y1="84" x2="124" y2="85" stroke={tattooNavy} strokeWidth="3" />
      <line x1="150" y1="84" x2="136" y2="85" stroke={tattooNavy} strokeWidth="3" />

      {/* ピンク色のツンツン短髪 */}
      <path
        d="M102 78 L94 62 L106 65 L104 48 L118 56 L124 38 L134 48 L144 38 L148 55 L160 48 L156 66 L166 65 L158 82 Z"
        fill={hairPink}
      />

      {/* 金色の瞳（上弦の文字） */}
      <ellipse cx="118" cy="84" rx="4.5" ry="5" fill="#facc15" />
      <circle cx="118" cy="84" r="2" fill="#0284c7" />
      <ellipse cx="142" cy="84" rx="4.5" ry="5" fill="#facc15" />
      <circle cx="142" cy="84" r="2" fill="#0284c7" />
      <line x1="112" y1="76" x2="124" y2="80" stroke="#f43f5e" strokeWidth="2.5" />
      <line x1="148" y1="76" x2="136" y2="80" stroke="#f43f5e" strokeWidth="2.5" />
      {/* 好戦的な不敵な笑み */}
      <path d="M123 98 Q130 104, 137 98" fill="none" stroke="#be185d" strokeWidth="2.5" />
    </g>
  );
}

/** No.142 黒死牟 (上弦の壱・六つ目・月の呼吸・無数の三日月刃・異形の肉刀) */
function KokushiboSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const kimonoPurple = silhouette ? primary : '#6b21a8';
  const patternBlack = silhouette ? secondary : '#1e1b4b';
  const hairBlack = silhouette ? secondary : '#090d16';
  const skinTone = silhouette ? primary : '#fed7aa';
  const moonYellow = silhouette ? accent : '#fde047';
  const bladeFlesh = silhouette ? primary : '#991b1b';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 刀から舞い散る無数の黄色い三日月刃（月の呼吸） */}
      {!silhouette && (
        <g stroke="none" fill={moonYellow}>
          <path d="M225 55 Q245 45, 235 65 Q230 50, 225 55 Z" />
          <path d="M210 100 Q235 85, 220 110 Q218 95, 210 100 Z" />
          <path d="M185 35 Q205 20, 195 45 Q190 30, 185 35 Z" />
          <path d="M45 130 Q65 115, 55 140 Q50 125, 45 130 Z" />
          <path d="M35 80 Q55 70, 45 92 Q42 78, 35 80 Z" />
        </g>
      )}

      {/* 脚・白脚絆・草履 */}
      <rect x="100" y="215" width="24" height="15" fill="#f8fafc" />
      <rect x="136" y="215" width="24" height="15" fill="#f8fafc" />
      <ellipse cx="112" cy="230" rx="14" ry="5.5" fill="#1e1b4b" />
      <ellipse cx="148" cy="230" rx="14" ry="5.5" fill="#1e1b4b" />

      {/* 紫黒の袴 */}
      <path d="M96 168 L92 216 L122 216 L124 178 Z" fill={patternBlack} />
      <path d="M164 168 L168 216 L138 216 L136 178 Z" fill={patternBlack} />

      {/* 紫と黒の格子模様の着物 */}
      <rect x="94" y="122" width="72" height="50" rx="4" fill={kimonoPurple} />
      <rect x="94" y="122" width="18" height="25" fill={patternBlack} />
      <rect x="130" y="122" width="18" height="25" fill={patternBlack} />
      <rect x="112" y="147" width="18" height="25" fill={patternBlack} />
      <rect x="148" y="147" width="18" height="25" fill={patternBlack} />
      <rect x="94" y="160" width="72" height="8" fill="#ffffff" stroke="none" />

      {/* 右手：構えた異形の肉刀「虚哭神去」（刀身に目玉が並ぶ） */}
      <path d="M172 135 L215 85 L226 95 L182 145 Z" fill={skinTone} />
      <polygon points="220,80 248,15 254,19 226,86" fill={bladeFlesh} />
      {/* 刀身に並ぶ無数の目玉 */}
      <circle cx="230" cy="65" r="3" fill="#facc15" stroke="none" />
      <circle cx="230" cy="65" r="1.2" fill="#dc2626" stroke="none" />
      <circle cx="238" cy="45" r="3" fill="#facc15" stroke="none" />
      <circle cx="238" cy="45" r="1.2" fill="#dc2626" stroke="none" />
      <circle cx="244" cy="28" r="2.5" fill="#facc15" stroke="none" />
      <circle cx="224" cy="83" r="7.5" fill="#4c0519" />

      {/* 左手 */}
      <circle cx="76" cy="162" r="8.5" fill={skinTone} />

      {/* 背後に流れる長い黒髪ポニーテール */}
      <path d="M110 88 C75 105, 70 148, 76 182 C84 152, 90 120, 114 96 Z" fill={hairBlack} />

      {/* 頭部・顔面 */}
      <ellipse cx="130" cy="88" rx="28" ry="26" fill={skinTone} />

      {/* 額と顎の赤い炎の痣 */}
      <path d="M116 68 Q120 64, 122 70 Q117 74, 116 68 Z" fill="#b91c1c" stroke="none" />
      <path d="M142 104 Q146 100, 148 106 Q143 110, 142 104 Z" fill="#b91c1c" stroke="none" />

      {/* 逆立つ黒髪 */}
      <path
        d="M102 85 L96 66 L108 68 L106 50 L120 56 L124 40 L136 50 L146 42 L146 58 L158 52 L154 70 L164 74 L158 88 Z"
        fill={hairBlack}
      />

      {/* ★ 黒死牟の象徴：六つの赤い眼（上・中・下の三対） ★ */}
      {/* 上の眼 */}
      <ellipse cx="120" cy="78" rx="4" ry="3" fill="#dc2626" />
      <circle cx="120" cy="78" r="1.2" fill="#fef08a" />
      <ellipse cx="140" cy="78" rx="4" ry="3" fill="#dc2626" />
      <circle cx="140" cy="78" r="1.2" fill="#fef08a" />
      {/* 中央の主眼（壱の刻印） */}
      <ellipse cx="118" cy="88" rx="5" ry="3.5" fill="#dc2626" />
      <circle cx="118" cy="88" r="1.5" fill="#fef08a" />
      <ellipse cx="142" cy="88" rx="5" ry="3.5" fill="#dc2626" />
      <circle cx="142" cy="88" r="1.5" fill="#fef08a" />
      {/* 下の眼 */}
      <ellipse cx="120" cy="98" rx="4" ry="3" fill="#dc2626" />
      <circle cx="120" cy="98" r="1.2" fill="#fef08a" />
      <ellipse cx="140" cy="98" rx="4" ry="3" fill="#dc2626" />
      <circle cx="140" cy="98" r="1.2" fill="#fef08a" />
    </g>
  );
}

/** No.143 童磨 (上弦の弐・金の鉄扇・頭頂の血だまり・虹色の瞳・氷の蓮華) */
function DomaSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const hairBlonde = silhouette ? accent : '#fef08a';
  const bloodCrimson = silhouette ? primary : '#881337';
  const robeRed = silhouette ? primary : '#991b1b';
  const pantsBlack = silhouette ? secondary : '#090d16';
  const fanGold = silhouette ? accent : '#fbbf24';
  const iceCyan = silhouette ? accent : '#67e8f9';
  const skinTone = silhouette ? primary : '#fed7aa';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 背後に咲き誇る氷の蓮華と冷気の霧（血鬼術・蓮葉氷） */}
      {!silhouette && (
        <g stroke="none" fill={iceCyan} opacity="0.75">
          {/* 氷の蓮弁 */}
          <path d="M40 100 Q65 60, 80 95 Q60 110, 40 100 Z" />
          <path d="M220 100 Q195 60, 180 95 Q200 110, 220 100 Z" />
          <path d="M50 160 Q75 130, 90 155 Q70 170, 50 160 Z" />
          <path d="M210 160 Q185 130, 170 155 Q190 170, 210 160 Z" />
          <circle cx="55" cy="80" r="5" fill="#e0f2fe" />
          <circle cx="205" cy="80" r="5" fill="#e0f2fe" />
        </g>
      )}

      {/* 脚・黒スラックス・革靴 */}
      <rect x="102" y="205" width="22" height="22" fill={pantsBlack} />
      <rect x="136" y="205" width="22" height="22" fill={pantsBlack} />
      <ellipse cx="113" cy="227" rx="14" ry="5.5" fill="#1c1917" />
      <ellipse cx="147" cy="227" rx="14" ry="5.5" fill="#1c1917" />

      {/* 赤と黒の教祖風の衣装（タートルネック風） */}
      <rect x="96" y="125" width="68" height="80" rx="4" fill={robeRed} />
      <rect x="110" y="125" width="40" height="80" fill={pantsBlack} />

      {/* 両手に持った豪華な金の鉄扇 */}
      {/* 左扇 */}
      <path d="M96 130 L65 155 L75 168 L102 140 Z" fill={skinTone} />
      <path d="M45 140 Q65 110, 85 135 L68 170 Z" fill={fanGold} stroke="#b45309" strokeWidth="2.5" />
      {/* 右扇 */}
      <path d="M164 130 L195 155 L185 168 L158 140 Z" fill={skinTone} />
      <path d="M215 140 Q195 110, 175 135 L192 170 Z" fill={fanGold} stroke="#b45309" strokeWidth="2.5" />

      {/* 頭部・顔面 */}
      <ellipse cx="130" cy="85" rx="27" ry="25" fill={skinTone} />

      {/* プラチナブロンドの流れる髪 */}
      <path
        d="M104 85 L98 68 L108 70 L108 52 L120 58 L126 42 L138 50 L146 44 L150 60 L158 56 L156 72 L162 76 L158 86 Z"
        fill={hairBlonde}
      />
      {/* 頭頂部に滴るワインレッドの血だまり斑紋 */}
      <path d="M116 46 Q130 38, 144 46 Q138 60, 128 58 Q120 62, 116 46 Z" fill={bloodCrimson} stroke="none" />
      <circle cx="124" cy="62" r="2.5" fill={bloodCrimson} stroke="none" />

      {/* 虹色の瞳（七色にきらめく無邪気な瞳） */}
      <ellipse cx="118" cy="85" rx="5" ry="4.5" fill="#38bdf8" />
      <circle cx="118" cy="85" r="3" fill="#f43f5e" />
      <circle cx="118" cy="85" r="1.5" fill="#facc15" />
      <circle cx="120" cy="83" r="1.2" fill="#ffffff" />
      <ellipse cx="142" cy="85" rx="5" ry="4.5" fill="#38bdf8" />
      <circle cx="142" cy="85" r="3" fill="#f43f5e" />
      <circle cx="142" cy="85" r="1.5" fill="#facc15" />
      <circle cx="144" cy="83" r="1.2" fill="#ffffff" />
      {/* 飄々とした笑顔の口元 */}
      <path d="M123 99 Q130 106, 137 99" fill="none" stroke="#991b1b" strokeWidth="2.5" />
    </g>
  );
}

/** No.144 時透無一郎 (霞柱・青緑グラデ長髪・白銀日輪刀・霞の呼吸朧) */
function MuichiroSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const hairBlack = silhouette ? secondary : '#090d16';
  const hairTeal = silhouette ? accent : '#2dd4bf';
  const uniformDark = silhouette ? secondary : '#134e4a';
  const skinTone = silhouette ? primary : '#fed7aa';
  const bladeSilver = silhouette ? accent : '#f8fafc';
  const mistWhite = silhouette ? accent : '#e0f2fe';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 周囲にたなびく白銀の霞・霧エフェクト（朧） */}
      {!silhouette && (
        <g stroke="none" fill={mistWhite} opacity="0.65">
          <path d="M35 150 Q70 120, 110 145 Q80 170, 35 150 Z" />
          <path d="M225 150 Q190 120, 150 145 Q180 170, 225 150 Z" />
          <path d="M50 70 Q90 50, 120 75 Q80 90, 50 70 Z" />
          <circle cx="45" cy="110" r="7" />
          <circle cx="215" cy="110" r="7" />
        </g>
      )}

      {/* 脚・幅広の隊服袴 */}
      <path d="M96 168 L90 220 L122 220 L124 178 Z" fill={uniformDark} />
      <path d="M164 168 L170 220 L138 220 L136 178 Z" fill={uniformDark} />
      <ellipse cx="106" cy="225" rx="12" ry="5" fill="#f8fafc" />
      <ellipse cx="154" cy="225" rx="12" ry="5" fill="#f8fafc" />

      {/* ゆったりとした幅広袖の隊服上着 */}
      <rect x="96" y="122" width="68" height="52" rx="4" fill={uniformDark} />
      <rect x="96" y="162" width="68" height="7" fill="#ffffff" stroke="none" />
      {/* だぼだぼの大きな袖 */}
      <path d="M62 122 L98 122 L92 180 L52 170 Z" fill={uniformDark} />
      <path d="M198 122 L162 122 L168 180 L208 170 Z" fill={uniformDark} />

      {/* 水平にスッと構えた白銀の日輪刀（長刀） */}
      <path d="M172 135 L215 95 L224 105 L182 145 Z" fill={skinTone} />
      <polygon points="218,92 255,50 258,54 222,96" fill={bladeSilver} />
      <circle cx="220" cy="94" r="7" fill="#14b8a6" />

      {/* 左手 */}
      <circle cx="76" cy="165" r="8" fill={skinTone} />

      {/* 長い黒髪（背後〜腰まで伸びる毛先ミントグリーン） */}
      <path d="M104 88 C75 110, 68 160, 72 205 C80 180, 88 140, 110 98 Z" fill={hairBlack} />
      <path d="M72 180 C70 195, 72 205, 78 210 C82 200, 84 185, 82 175 Z" fill={hairTeal} />
      <path d="M156 88 C185 110, 192 160, 188 205 C180 180, 172 140, 150 98 Z" fill={hairBlack} />
      <path d="M188 180 C190 195, 188 205, 182 210 C178 200, 176 185, 178 175 Z" fill={hairTeal} />

      {/* 頭部・顔面 */}
      <ellipse cx="130" cy="88" rx="26" ry="25" fill={skinTone} />

      {/* さらさら前髪（毛先がミントグリーン） */}
      <path
        d="M104 86 L100 65 L112 68 L114 52 L126 56 L130 44 L138 52 L146 48 L148 64 L158 60 L156 86 Z"
        fill={hairBlack}
      />
      <polygon points="100,68 102,82 108,76" fill={hairTeal} />
      <polygon points="152,68 150,82 144,76" fill={hairTeal} />

      {/* 澄んだミントグリーンの大きな瞳 */}
      <ellipse cx="118" cy="88" rx="4.5" ry="5.5" fill={hairTeal} />
      <circle cx="118" cy="88" r="2.2" fill="#042f2e" />
      <circle cx="119" cy="86" r="1.5" fill="#ffffff" />
      <ellipse cx="142" cy="88" rx="4.5" ry="5.5" fill={hairTeal} />
      <circle cx="142" cy="88" r="2.2" fill="#042f2e" />
      <circle cx="143" cy="86" r="1.5" fill="#ffffff" />
      {/* 穏やかな口元 */}
      <line x1="126" y1="102" x2="134" y2="102" stroke="#78350f" strokeWidth="2" />
    </g>
  );
}

/** No.145 甘露寺蜜璃 (恋柱・ピンク黄緑三つ編み・リボン日輪刀・ハート＆桜) */
function MitsuriSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const hairPink = silhouette ? primary : '#f472b6';
  const hairGreen = silhouette ? accent : '#84cc16';
  const uniformDark = silhouette ? secondary : '#1e293b';
  const haoriWhite = silhouette ? accent : '#fdf2f8';
  const skinTone = silhouette ? primary : '#fed7aa';
  const bladePink = silhouette ? primary : '#f43f5e';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 周囲に舞うピンクのハートと桜の花びら（恋の呼吸） */}
      {!silhouette && (
        <g stroke="none" fill="#f472b6" opacity="0.8">
          <circle cx="45" cy="75" r="6" fill="#fbcfe8" />
          <circle cx="52" cy="75" r="6" fill="#fbcfe8" />
          <polygon points="40,77 57,77 48.5,88" fill="#fbcfe8" />
          <circle cx="215" cy="75" r="6" fill="#fbcfe8" />
          <circle cx="222" cy="75" r="6" fill="#fbcfe8" />
          <polygon points="210,77 227,77 218.5,88" fill="#fbcfe8" />
          <circle cx="35" cy="135" r="5" fill="#f472b6" />
          <circle cx="225" cy="135" r="5" fill="#f472b6" />
        </g>
      )}

      {/* 脚・縞模様のニーハイソックス・草履 */}
      <rect x="102" y="195" width="22" height="30" fill="#84cc16" />
      <rect x="136" y="195" width="22" height="30" fill="#84cc16" />
      <ellipse cx="113" cy="226" rx="14" ry="5.5" fill="#f43f5e" />
      <ellipse cx="147" cy="226" rx="14" ry="5.5" fill="#f43f5e" />

      {/* プリーツミニスカート */}
      <path d="M96 165 L88 198 L172 198 L164 165 Z" fill={uniformDark} />

      {/* 胸元が開いた隊服上着＆純白の羽織 */}
      <rect x="98" y="122" width="64" height="48" rx="4" fill={uniformDark} />
      <polygon points="122,122 138,122 130,146" fill={skinTone} stroke="none" />
      <path d="M66 122 L98 122 L94 175 L58 165 Z" fill={haoriWhite} />
      <path d="M194 122 L162 122 L166 175 L202 165 Z" fill={haoriWhite} />

      {/* 手に持ったぐにゃぐにゃしなるリボン状日輪刀 */}
      <path d="M168 135 L200 115 L208 126 L178 145 Z" fill={skinTone} />
      <path
        d="M208 115 Q235 85, 215 65 Q195 45, 235 30 Q255 55, 230 75 Q210 95, 222 120"
        fill="none"
        stroke={bladePink}
        strokeWidth="4.5"
      />
      <circle cx="206" cy="118" r="7" fill="#fbbf24" />

      {/* 左手 */}
      <circle cx="76" cy="162" r="8" fill={skinTone} />

      {/* ピンクと黄緑の太い三つ編みおさげ髪（左右2本） */}
      {/* 左おさげ */}
      <path d="M102 90 C80 110, 72 155, 78 195" stroke={hairPink} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M76 175 C76 188, 78 195, 80 200" stroke={hairGreen} strokeWidth="14" strokeLinecap="round" fill="none" />
      {/* 右おさげ */}
      <path d="M158 90 C180 110, 188 155, 182 195" stroke={hairPink} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M184 175 C184 188, 182 195, 180 200" stroke={hairGreen} strokeWidth="14" strokeLinecap="round" fill="none" />

      {/* 頭部・顔面 */}
      <ellipse cx="130" cy="86" rx="27" ry="25" fill={skinTone} />

      {/* 前髪（桜餅ピンク・毛先黄緑） */}
      <path
        d="M104 84 L98 68 L110 70 L112 52 L124 58 L130 44 L138 52 L146 48 L148 64 L158 60 L156 84 Z"
        fill={hairPink}
      />
      <circle cx="106" cy="72" r="4.5" fill={hairGreen} />
      <circle cx="154" cy="72" r="4.5" fill={hairGreen} />

      {/* ぱっちり大きな黄緑色の瞳＆目の下の泣きぼくろ */}
      <ellipse cx="118" cy="85" rx="5" ry="5.5" fill={hairGreen} />
      <circle cx="119" cy="84" r="2" fill="#14532d" />
      <circle cx="120" cy="83" r="1.5" fill="#ffffff" />
      <circle cx="114" cy="94" r="1.5" fill="#451a03" stroke="none" />
      <ellipse cx="142" cy="85" rx="5" ry="5.5" fill={hairGreen} />
      <circle cx="141" cy="84" r="2" fill="#14532d" />
      <circle cx="143" cy="83" r="1.5" fill="#ffffff" />
      <circle cx="146" cy="94" r="1.5" fill="#451a03" stroke="none" />

      {/* ほんのりピンクのチーク＆可愛い笑顔 */}
      <ellipse cx="112" cy="91" rx="4" ry="2.5" fill="#f472b6" opacity="0.6" stroke="none" />
      <ellipse cx="148" cy="91" rx="4" ry="2.5" fill="#f472b6" opacity="0.6" stroke="none" />
      <path d="M125 98 Q130 104, 135 98" fill="none" stroke="#be185d" strokeWidth="2.5" />
    </g>
  );
}

/** No.146 不死川実弥 (風柱・白髪ツンツン頭・顔面十字傷・風の呼吸カマイタチ旋風) */
function SanemiSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  const hairWhite = silhouette ? accent : '#f1f5f9';
  const uniformDark = silhouette ? secondary : '#1e293b';
  const haoriWhite = silhouette ? accent : '#ffffff';
  const skinTone = silhouette ? primary : '#fed7aa';
  const windGreen = silhouette ? accent : '#4ade80';
  const bladeGreen = silhouette ? primary : '#15803d';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 周囲を切り裂く鋭い風の刃・カマイタチ旋風（風の呼吸） */}
      {!silhouette && (
        <g stroke={windGreen} strokeWidth="3" fill="none">
          <path d="M30 140 Q60 100, 100 125" />
          <path d="M230 140 Q200 100, 160 125" />
          <path d="M45 80 Q90 60, 110 85" strokeWidth="3.5" />
          <path d="M215 80 Q170 60, 150 85" strokeWidth="3.5" />
          <circle cx="35" cy="110" r="4" fill={windGreen} stroke="none" />
          <circle cx="225" cy="110" r="4" fill={windGreen} stroke="none" />
        </g>
      )}

      {/* 脚・白脚絆・草履 */}
      <rect x="100" y="215" width="24" height="15" fill="#f8fafc" />
      <rect x="136" y="215" width="24" height="15" fill="#f8fafc" />
      <ellipse cx="112" cy="230" rx="14" ry="5.5" fill="#14532d" />
      <ellipse cx="148" cy="230" rx="14" ry="5.5" fill="#14532d" />

      {/* 隊服の袴 */}
      <path d="M96 168 L92 216 L122 216 L124 178 Z" fill={uniformDark} />
      <path d="M164 168 L168 216 L138 216 L136 178 Z" fill={uniformDark} />

      {/* 胸元を大きく開いた隊服＆白い半纏（背中に『殺』） */}
      <rect x="98" y="122" width="64" height="50" rx="4" fill={uniformDark} />
      <polygon points="116,122 144,122 130,165" fill={skinTone} stroke="none" />
      {/* 胸元の無数の傷跡 */}
      <line x1="120" y1="135" x2="136" y2="148" stroke="#b91c1c" strokeWidth="2.5" />
      <line x1="124" y1="152" x2="138" y2="140" stroke="#b91c1c" strokeWidth="2" />

      {/* 白い半纏羽織 */}
      <path d="M64 122 L98 122 L94 175 L58 165 Z" fill={haoriWhite} />
      <path d="M196 122 L162 122 L166 175 L202 165 Z" fill={haoriWhite} />

      {/* 右手：ギザギザ刃文の緑の日輪刀 */}
      <path d="M172 135 L215 85 L226 95 L182 145 Z" fill={skinTone} />
      <polygon points="220,80 250,25 256,29 226,86" fill={bladeGreen} />
      <line x1="220" y1="80" x2="250" y2="25" stroke="#86efac" strokeWidth="2.5" />
      <circle cx="223" cy="83" r="7.5" fill="#166534" />

      {/* 左手 */}
      <circle cx="76" cy="162" r="8.5" fill={skinTone} />

      {/* 頭部・顔面 */}
      <ellipse cx="130" cy="88" rx="27" ry="26" fill={skinTone} />

      {/* 顔面の十字傷跡（右頬・鼻・額） */}
      <line x1="112" y1="80" x2="128" y2="94" stroke="#b91c1c" strokeWidth="2.5" />
      <line x1="116" y1="94" x2="126" y2="80" stroke="#b91c1c" strokeWidth="2.5" />
      <line x1="134" y1="74" x2="146" y2="78" stroke="#b91c1c" strokeWidth="2" />

      {/* ツンツン激しく逆立った白髪 */}
      <path
        d="M100 82 L90 64 L104 68 L100 48 L116 56 L120 36 L132 48 L142 36 L144 54 L158 46 L154 66 L168 64 L158 84 Z"
        fill={hairWhite}
      />

      {/* 血走った鋭い三白眼 */}
      <ellipse cx="118" cy="86" rx="4.5" ry="4" fill="#ffffff" />
      <circle cx="118" cy="86" r="2" fill="#450a0a" />
      <ellipse cx="142" cy="86" rx="4.5" ry="4" fill="#ffffff" />
      <circle cx="142" cy="86" r="2" fill="#450a0a" />
      <line x1="112" y1="78" x2="124" y2="82" stroke="#1c1917" strokeWidth="2.8" />
      <line x1="148" y1="78" x2="136" y2="82" stroke="#1c1917" strokeWidth="2.8" />
      {/* 牙を剥くようなワイルドな口元 */}
      <path d="M123 100 L130 97 L137 101" fill="none" stroke="#78350f" strokeWidth="2.5" />
    </g>
  );
}


/* ==========================================================================
   ⚡ ポケモン・超電撃＆神話オールスターズ (エレキブル・ブーバーン・ソウブレイズ・パルキア・スイクン・メタグロス・バンギラス・ギラティナ)
   ========================================================================== */

/** No.147 エレキブル (黄黒の縞模様・2本の赤い先端のコード尻尾・頭の2本アンテナ・雷撃パンチ) */
function ElectivireSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const furYellow = silhouette ? primary : '#facc15';
  const stripeBlack = silhouette ? secondary : '#1e293b';
  const plugRed = silhouette ? accent : '#ef4444';
  const sparkBlue = silhouette ? accent : '#38bdf8';
  const sparkWhite = silhouette ? primary : '#ffffff';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 2本のしなる黒いコード尻尾 ＆ 赤い円筒プラグ先端 */}
      <path d="M95 190 C35 185, 20 120, 48 68" fill="none" stroke={stripeBlack} strokeWidth="10" strokeLinecap="round" />
      <path d="M165 190 C225 185, 240 120, 212 68" fill="none" stroke={stripeBlack} strokeWidth="10" strokeLinecap="round" />
      <rect x="38" y="54" width="18" height="22" rx="4" transform="rotate(-20 47 65)" fill={plugRed} />
      <rect x="204" y="54" width="18" height="22" rx="4" transform="rotate(20 213 65)" fill={plugRed} />

      {/* コード尻尾と拳からほとばしる2万ボルトの青白い電撃スパーク */}
      {!silhouette && (
        <g stroke={sparkBlue} strokeWidth="3" fill="none" strokeLinecap="round">
          <polyline points="45,50 30,32 52,26 40,10" />
          <polyline points="215,50 230,32 208,26 220,10" />
          <polyline points="35,140 18,125 32,112 15,98" />
          <polyline points="225,140 242,125 228,112 245,98" />
          <circle cx="47" cy="48" r="5" fill={sparkWhite} stroke="none" />
          <circle cx="213" cy="48" r="5" fill={sparkWhite} stroke="none" />
        </g>
      )}

      {/* どっしりした太い両脚＆3本爪 */}
      <path d="M82 180 L74 226 L114 226 L116 188 Z" fill={furYellow} />
      <path d="M178 180 L186 226 L146 226 L144 188 Z" fill={furYellow} />
      <polygon points="74,226 68,236 82,232" fill={sparkWhite} />
      <polygon points="90,226 88,236 98,232" fill={sparkWhite} />
      <polygon points="186,226 192,236 178,232" fill={sparkWhite} />
      <polygon points="170,226 172,236 162,232" fill={sparkWhite} />

      {/* 豪快なマッシブ胴体（黄色い剛毛＋黒い稲妻ストライプ） */}
      <ellipse cx="130" cy="152" rx="54" ry="46" fill={furYellow} />
      {/* 胸と腹の黒い稲妻模様 */}
      <polygon points="92,130 130,142 168,130 156,146 130,156 104,146" fill={stripeBlack} />
      <polygon points="98,162 130,174 162,162 150,178 130,186 110,178" fill={stripeBlack} />
      {/* 中心のコンセント穴モチーフ */}
      <rect x="120" y="136" width="6" height="14" rx="2" fill={furYellow} stroke="none" />
      <rect x="134" y="136" width="6" height="14" rx="2" fill={furYellow} stroke="none" />

      {/* 極太の剛腕（サンダーパンチ構え） */}
      <path d="M82 125 L42 142 L48 172 L88 158 Z" fill={furYellow} />
      <path d="M178 125 L218 142 L212 172 L172 158 Z" fill={furYellow} />
      {/* 腕の黒縞 */}
      <polygon points="62,134 72,130 68,162 58,165" fill={stripeBlack} />
      <polygon points="198,134 188,130 192,162 202,165" fill={stripeBlack} />
      {/* 巨大な拳 */}
      <circle cx="44" cy="156" r="18" fill={furYellow} />
      <circle cx="216" cy="156" r="18" fill={furYellow} />
      {!silhouette && (
        <g stroke="none">
          <circle cx="44" cy="156" r="12" fill={sparkBlue} opacity="0.65" />
          <circle cx="216" cy="156" r="12" fill={sparkBlue} opacity="0.65" />
        </g>
      )}

      {/* 頭部 */}
      <ellipse cx="130" cy="96" rx="34" ry="28" fill={furYellow} />
      {/* 額の黒模様 */}
      <polygon points="116,72 130,90 144,72" fill={stripeBlack} />

      {/* 頭頂部の2本の丸先端アンテナ角 */}
      <line x1="114" y1="74" x2="96" y2="42" stroke={stripeBlack} strokeWidth="7" strokeLinecap="round" />
      <circle cx="94" cy="40" r="8" fill={furYellow} />
      <line x1="146" y1="74" x2="164" y2="42" stroke={stripeBlack} strokeWidth="7" strokeLinecap="round" />
      <circle cx="166" cy="40" r="8" fill={furYellow} />

      {/* 鋭い赤い眼光とワイルドな牙口 */}
      <polygon points="106,90 124,95 122,102 104,98" fill={plugRed} />
      <polygon points="154,90 136,95 138,102 156,98" fill={plugRed} />
      {!silhouette && (
        <g fill={sparkWhite} stroke="none">
          <circle cx="116" cy="95" r="2.2" />
          <circle cx="144" cy="95" r="2.2" />
        </g>
      )}
      <path d="M114 110 Q130 116, 146 110" fill="none" stroke={stripeBlack} strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="118,110 122,116 125,111" fill={sparkWhite} />
      <polygon points="142,110 138,116 135,111" fill={sparkWhite} />
    </g>
  );
}

/** No.148 ブーバーン (赤と黄の炎模様ボディ・両腕の巨大マグマ大砲・肩のトゲ・爆炎) */
function MagmortarSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const bodyRed = silhouette ? primary : '#dc2626';
  const flameYellow = silhouette ? secondary : '#facc15';
  const flameOrange = silhouette ? primary : '#f97316';
  const stripePink = silhouette ? accent : '#f472b6';
  const cannonDark = silhouette ? secondary : '#1e293b';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 背後の燃え盛る火炎尻尾＆熱気オーラ */}
      <path d="M165 185 Q215 175, 228 135 Q205 155, 195 140 Q185 168, 160 175 Z" fill={flameOrange} />
      <path d="M170 182 Q202 174, 212 148 Q195 162, 172 175 Z" fill={flameYellow} stroke="none" />

      {/* たくましい脚と爪 */}
      <ellipse cx="102" cy="216" rx="20" ry="15" fill={flameYellow} />
      <ellipse cx="158" cy="216" rx="20" ry="15" fill={flameYellow} />
      <polygon points="88,224 84,234 96,230" fill="#ffffff" />
      <polygon points="104,226 104,236 112,230" fill="#ffffff" />
      <polygon points="172,224 176,234 164,230" fill="#ffffff" />
      <polygon points="156,226 156,236 148,230" fill="#ffffff" />

      {/* 卵型の重厚な赤ボディ ＆ ピンクと黄色の炎模様 */}
      <ellipse cx="130" cy="158" rx="56" ry="50" fill={bodyRed} />
      <path d="M90 140 Q112 162, 130 142 Q148 162, 170 140 Q158 188, 130 192 Q102 188, 90 140 Z" fill={flameYellow} />
      <path d="M98 125 Q130 140, 162 125 Q150 148, 130 135 Q110 148, 98 125 Z" fill={stripePink} />

      {/* 両肩の赤いトゲアーマー */}
      <polygon points="82,115 54,95 72,132" fill={bodyRed} />
      <polygon points="178,115 206,95 188,132" fill={bodyRed} />

      {/* ★ ブーバーンの象徴：両腕の超巨大マグマキャノン（大砲） ★ */}
      {/* 左腕キャノン */}
      <path d="M84 128 L34 138 L38 176 L88 164 Z" fill={bodyRed} />
      <ellipse cx="36" cy="157" rx="14" ry="20" fill={cannonDark} />
      <ellipse cx="36" cy="157" rx="8" ry="13" fill={flameOrange} stroke="none" />
      {/* 右腕キャノン */}
      <path d="M176 128 L226 138 L222 176 L172 164 Z" fill={bodyRed} />
      <ellipse cx="224" cy="157" rx="14" ry="20" fill={cannonDark} />
      <ellipse cx="224" cy="157" rx="8" ry="13" fill={flameOrange} stroke="none" />

      {/* 砲口から噴き出す摂氏2000度のマグマ火球エフェクト */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="24" cy="157" r="14" fill={flameOrange} opacity="0.85" />
          <circle cx="24" cy="157" r="7" fill="#ffffff" />
          <circle cx="236" cy="157" r="14" fill={flameOrange} opacity="0.85" />
          <circle cx="236" cy="157" r="7" fill="#ffffff" />
        </g>
      )}

      {/* 首元の黒いカラーリング */}
      <rect x="104" y="102" width="52" height="12" rx="5" fill={cannonDark} />

      {/* 頭部・アヒル口のような黄色いくちばしリップ */}
      <circle cx="130" cy="84" r="26" fill={bodyRed} />
      {/* 頭頂部から燃え上がるトサカ炎 */}
      <path d="M110 66 L102 36 L122 50 L130 22 L138 50 L158 36 L150 66 Z" fill={flameYellow} />
      <path d="M118 62 L116 42 L130 32 L144 42 L142 62 Z" fill={flameOrange} stroke="none" />

      {/* 鋭い目と太い黄色いくちばし口 */}
      <polygon points="108,76 124,80 122,88 106,84" fill="#ffffff" />
      <circle cx="117" cy="82" r="2.5" fill={bodyRed} stroke="none" />
      <polygon points="152,76 136,80 138,88 154,84" fill="#ffffff" />
      <circle cx="143" cy="82" r="2.5" fill={bodyRed} stroke="none" />
      <ellipse cx="130" cy="96" rx="18" ry="9" fill={flameYellow} />
      <line x1="115" y1="96" x2="145" y2="96" stroke={cannonDark} strokeWidth="2.5" />
    </g>
  );
}

/** No.149 ソウブレイズ (紫紺の騎士鎧・頭上の蒼紫ゴースト炎・両腕の巨大な炎の大剣) */
function CeruledgeSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const armorDark = silhouette ? primary : '#1e1b4b';
  const armorIndigo = silhouette ? primary : '#312e81';
  const flamePurple = silhouette ? secondary : '#a855f7';
  const flameMagenta = silhouette ? accent : '#ec4899';
  const flameCyan = silhouette ? accent : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 背後に舞い上がる幽玄な蒼紫のゴーストフレイム */}
      {!silhouette && (
        <g stroke="none" opacity="0.8">
          <path d="M75 110 Q40 70, 55 30 Q75 65, 95 95 Z" fill={flamePurple} />
          <path d="M185 110 Q220 70, 205 30 Q185 65, 165 95 Z" fill={flamePurple} />
        </g>
      )}

      {/* スタイリッシュな騎士の脚部（膝当てと紫炎の脚甲） */}
      <path d="M108 162 L94 226 L118 226 L124 170 Z" fill={armorDark} />
      <path d="M152 162 L166 226 L142 226 L136 170 Z" fill={armorDark} />
      <polygon points="96,188 118,182 114,205 92,202" fill={flamePurple} />
      <polygon points="164,188 142,182 146,205 168,202" fill={flamePurple} />

      {/* 引き締まった騎士の胴体アーマー＆腰当て */}
      <polygon points="94,160 112,115 148,115 166,160 130,174" fill={armorIndigo} />
      <polygon points="116,120 130,158 144,120" fill={flameMagenta} />

      {/* 鋭い肩アーマー（ポールドロン） */}
      <polygon points="108,115 72,96 82,130 108,128" fill={armorDark} />
      <polygon points="152,115 188,96 178,130 152,128" fill={armorDark} />

      {/* ★ ソウブレイズの象徴：両腕から伸びる巨大な紫炎の大剣（むねんのつるぎ） ★ */}
      {/* 左腕の大剣（左下から左上へ斬り上げる） */}
      <path d="M84 125 L54 148 L64 160 L92 135 Z" fill={armorDark} />
      <polygon points="56,154 12,62 34,82 72,146" fill={flamePurple} />
      {!silhouette && (
        <polygon points="52,146 20,76 34,90 62,142" fill={flameCyan} stroke="none" />
      )}
      {/* 右腕の大剣（右下から右上へ構える） */}
      <path d="M176 125 L206 148 L196 160 L168 135 Z" fill={armorDark} />
      <polygon points="204,154 248,62 226,82 188,146" fill={flamePurple} />
      {!silhouette && (
        <polygon points="208,146 240,76 226,90 198,142" fill={flameCyan} stroke="none" />
      )}

      {/* 兜の頭頂部から天高く燃え上がる霊炎のトサカ */}
      <path
        d="M112 68 Q104 32, 120 14 Q126 36, 132 10 Q146 28, 152 18 Q154 45, 148 68 Z"
        fill={flamePurple}
      />
      {!silhouette && (
        <path d="M120 64 Q122 36, 132 22 Q140 40, 140 64 Z" fill={flameCyan} stroke="none" />
      )}

      {/* 騎士のヘルメット頭部＆鋭いバイザー */}
      <ellipse cx="130" cy="84" rx="24" ry="22" fill={armorDark} />
      <polygon points="104,76 130,90 156,76 150,64 130,74 110,64" fill={armorIndigo} />
      {/* 鋭く光るピンク〜シアンアイ */}
      <polygon points="112,84 126,88 124,95 110,90" fill={flameMagenta} />
      <polygon points="148,84 134,88 136,95 150,90" fill={flameMagenta} />
      {!silhouette && (
        <g fill="#ffffff" stroke="none">
          <circle cx="118" cy="89" r="2" />
          <circle cx="142" cy="89" r="2" />
        </g>
      )}
    </g>
  );
}

/** No.150 パルキア (白銀の空間神竜・両肩の巨大ピンク真珠・背中の翼・亜空切断エフェクト) */
function PalkiaSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const pearlWhite = silhouette ? primary : '#f8fafc';
  const stripeMagenta = silhouette ? secondary : '#db2777';
  const armorLavender = silhouette ? accent : '#e2e8f0';
  const gemPink = silhouette ? secondary : '#f472b6';
  const slashCyan = silhouette ? accent : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 背中の巨大な翼状フィン（左右） */}
      <polygon points="95,115 24,68 38,125 88,150" fill={armorLavender} />
      <line x1="88" y1="125" x2="35" y2="88" stroke={stripeMagenta} strokeWidth="3.5" />
      <polygon points="165,115 236,68 222,125 172,150" fill={armorLavender} />
      <line x1="172" y1="125" x2="225" y2="88" stroke={stripeMagenta} strokeWidth="3.5" />

      {/* 太い尻尾 */}
      <path d="M95 185 L52 212 L68 222 L110 198 Z" fill={pearlWhite} />

      {/* 重厚な神竜の両脚 */}
      <path d="M88 172 L76 226 L116 226 L118 182 Z" fill={pearlWhite} />
      <path d="M172 172 L184 226 L144 226 L142 182 Z" fill={pearlWhite} />
      <line x1="96" y1="180" x2="90" y2="218" stroke={stripeMagenta} strokeWidth="3.5" />
      <line x1="164" y1="180" x2="170" y2="218" stroke={stripeMagenta} strokeWidth="3.5" />

      {/* 胴体アーマー＆紫ピンクの空間ライン */}
      <polygon points="96,115 88,180 130,196 172,180 164,115" fill={pearlWhite} />
      <path d="M108 122 L118 182 M152 122 L142 182" stroke={stripeMagenta} strokeWidth="4" />

      {/* ★ パルキアの象徴：両肩の巨大な円盤アーマーと輝く真珠（パール） ★ */}
      <circle cx="80" cy="128" r="24" fill={pearlWhite} />
      <circle cx="80" cy="128" r="13" fill={gemPink} />
      <circle cx="180" cy="128" r="24" fill={pearlWhite} />
      <circle cx="180" cy="128" r="13" fill={gemPink} />
      {!silhouette && (
        <g fill="#ffffff" stroke="none">
          <circle cx="76" cy="123" r="4" />
          <circle cx="176" cy="123" r="4" />
        </g>
      )}

      {/* 両腕と「あくうせつだん（亜空切断）」の空間スラッシュ刃 */}
      <path d="M62 142 L34 166 L46 180 L76 156 Z" fill={pearlWhite} />
      <path d="M198 142 L226 166 L214 180 L184 156 Z" fill={pearlWhite} />
      {!silhouette && (
        <g stroke="none">
          <path d="M24 140 Q48 175, 18 205 Q58 180, 24 140 Z" fill={gemPink} />
          <path d="M236 140 Q212 175, 242 205 Q202 180, 236 140 Z" fill={slashCyan} />
        </g>
      )}

      {/* 長く伸びる首と威厳ある神竜ヘッド・クラウン */}
      <path d="M114 118 L116 74 L144 74 L146 118 Z" fill={pearlWhite} />
      <polygon points="108,74 130,34 152,74 142,88 118,88" fill={pearlWhite} />
      <polygon points="122,42 130,22 138,42" fill={stripeMagenta} />
      {/* 鋭い赤い瞳 */}
      <polygon points="116,68 126,72 124,78 114,74" fill={stripeMagenta} />
      <polygon points="144,68 134,72 136,78 146,74" fill={stripeMagenta} />
    </g>
  );
}

/** No.151 スイクン (水色の四足聖獣・頭上の巨大クリスタル角・紫のたてがみ・2本の白いオーロラリボン) */
function SuicuneSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const bodyBlue = silhouette ? primary : '#38bdf8';
  const manePurple = silhouette ? secondary : '#a855f7';
  const crystalCyan = silhouette ? accent : '#67e8f9';
  const ribbonWhite = silhouette ? accent : '#ffffff';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ 風になびく2本の白いオーロラリボンテール ★ */}
      <path
        d="M90 165 C25 140, 12 75, 52 45 C28 82, 46 132, 95 155 Z"
        fill={ribbonWhite}
      />
      <path
        d="M170 165 C235 140, 248 75, 208 45 C232 82, 214 132, 165 155 Z"
        fill={ribbonWhite}
      />

      {/* 首の後ろから大きく広がる豊かな紫のたてがみ（オーロラメイン） */}
      <path
        d="M84 125 Q58 82, 88 52 Q130 35, 172 52 Q202 82, 176 125 Z"
        fill={manePurple}
      />

      {/* しなやかな四足ボディと脚 */}
      <path d="M92 175 L82 228 L102 228 L108 182 Z" fill={bodyBlue} />
      <path d="M168 175 L178 228 L158 228 L152 182 Z" fill={bodyBlue} />
      <ellipse cx="130" cy="168" rx="44" ry="30" fill={bodyBlue} />
      {/* 白い胸元とお腹 */}
      <ellipse cx="130" cy="172" rx="26" ry="22" fill={ribbonWhite} />
      {/* 前脚 */}
      <path d="M108 182 L102 230 L120 230 L124 185 Z" fill={bodyBlue} />
      <path d="M152 182 L158 230 L140 230 L136 185 Z" fill={bodyBlue} />

      {/* 体表の白いダイヤ斑紋 */}
      {!silhouette && (
        <g fill={ribbonWhite} stroke="none">
          <polygon points="96,154 102,162 96,170 90,162" />
          <polygon points="164,154 170,162 164,170 158,162" />
        </g>
      )}

      {/* 気品ある頭部 */}
      <polygon points="108,118 114,82 146,82 152,118 130,128" fill={bodyBlue} />
      <polygon points="118,112 130,126 142,112" fill={ribbonWhite} stroke="none" />

      {/* ★ スイクンの象徴：頭上にそびえる美しい六角クリスタル角 ★ */}
      <polygon
        points="116,84 96,42 130,14 164,42 144,84 130,68"
        fill={crystalCyan}
      />
      <polygon points="122,72 112,45 130,26 148,45 138,72" fill={bodyBlue} />

      {/* 凛々しい赤い瞳 */}
      <polygon points="114,98 124,102 122,108 112,104" fill="#ef4444" />
      <polygon points="146,98 136,102 138,108 148,104" fill="#ef4444" />
    </g>
  );
}

/** No.152 メタグロス (青鉄の円盤ボディ・4本の極太鋼鉄脚・顔面の巨大な黄金/白銀Xクロス・赤いメカアイ) */
function MetagrossSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const steelBlue = silhouette ? primary : '#2563eb';
  const steelDark = silhouette ? primary : '#1e3a8a';
  const crossSilver = silhouette ? secondary : '#e2e8f0';
  const crossGold = silhouette ? accent : '#facc15';
  const eyeRed = silhouette ? accent : '#ef4444';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* サイコキネシス＆コメットパンチの黄金スパーク */}
      {!silhouette && (
        <g stroke={crossGold} strokeWidth="2.5" fill="none">
          <circle cx="130" cy="145" r="105" strokeDasharray="8 12" opacity="0.55" />
          <polygon points="40,70 46,82 58,85 46,90 40,102 34,90 22,85 34,82" fill={crossGold} stroke="none" />
          <polygon points="220,70 226,82 238,85 226,90 220,102 214,90 202,85 214,82" fill={crossGold} stroke="none" />
        </g>
      )}

      {/* 後方の2本の鋼鉄脚 */}
      <path d="M68 135 L32 188 L62 196 L88 150 Z" fill={steelDark} />
      <path d="M192 135 L228 188 L198 196 L172 150 Z" fill={steelDark} />

      {/* 重厚なUFO円盤型の鋼鉄メインボディ */}
      <ellipse cx="130" cy="142" rx="72" ry="48" fill={steelBlue} />
      <path d="M62 142 Q130 178, 198 142 Q185 182, 130 186 Q75 182, 62 142 Z" fill={steelDark} />

      {/* 前方の2本の極太鋼鉄脚＆3本の白い鋼鉄爪 */}
      <polygon points="78,150 44,218 86,222 102,168" fill={steelBlue} />
      <polygon points="182,150 216,218 174,222 158,168" fill={steelBlue} />
      {/* 左前脚の3本爪 */}
      <polygon points="44,218 36,232 54,224" fill={crossSilver} />
      <polygon points="62,220 60,235 72,224" fill={crossSilver} />
      <polygon points="78,221 80,234 88,222" fill={crossSilver} />
      {/* 右前脚の3本爪 */}
      <polygon points="216,218 224,232 206,224" fill={crossSilver} />
      <polygon points="198,220 200,235 188,224" fill={crossSilver} />
      <polygon points="182,221 180,234 172,222" fill={crossSilver} />

      {/* 鋭く光る赤いメカアイ（Xクロスの隙間から覗く） */}
      <ellipse cx="96" cy="140" rx="12" ry="9" fill={eyeRed} />
      <ellipse cx="164" cy="140" rx="12" ry="9" fill={eyeRed} />
      {!silhouette && (
        <g fill="#ffffff" stroke="none">
          <circle cx="94" cy="138" r="3" />
          <circle cx="162" cy="138" r="3" />
        </g>
      )}

      {/* ★ メタグロスの象徴：顔面中央を貫く巨大な銀＆黄金の「X（十字クロス）」装甲 ★ */}
      <polygon
        points="74,98 90,88 130,126 170,88 186,98 144,140 186,182 170,192 130,154 90,192 74,182 116,140"
        fill={crossSilver}
      />
      {!silhouette && (
        <polygon
          points="84,96 92,92 130,130 168,92 176,96 138,140 176,184 168,188 130,150 92,188 84,184 122,140"
          fill={crossGold}
          stroke="none"
          opacity="0.7"
        />
      )}
    </g>
  );
}

/** No.153 バンギラス (緑の重装甲恐竜・背中の鋭いトゲ・お腹の青い菱形甲殻・ストーンエッジの岩塊) */
function TyranitarSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const armorGreen = silhouette ? primary : '#16a34a';
  const darkGreen = silhouette ? primary : '#15803d';
  const bellyBlue = silhouette ? secondary : '#2563eb';
  const rockBrown = silhouette ? accent : '#78350f';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 周囲に隆起・浮遊するストーンエッジの岩塊 */}
      {!silhouette && (
        <g fill={rockBrown}>
          <polygon points="28,175 44,142 58,180" />
          <polygon points="232,175 216,142 202,180" />
          <polygon points="42,95 56,76 64,98" />
          <polygon points="218,95 204,76 196,98" />
        </g>
      )}

      {/* 極太のトゲ付き尻尾 */}
      <path d="M155 182 L222 204 L212 224 L148 205 Z" fill={armorGreen} />
      <polygon points="185,192 198,178 204,198" fill={darkGreen} />

      {/* 頭頂部〜背中にかけて並ぶ鋭い緑の三角背びれトゲ */}
      <polygon points="130,42 148,18 148,54" fill={darkGreen} />
      <polygon points="146,62 174,48 158,82" fill={darkGreen} />
      <polygon points="158,92 190,82 168,116" fill={darkGreen} />
      <polygon points="164,126 196,120 172,150" fill={darkGreen} />

      {/* 重戦車のような太い両脚と白い爪 */}
      <path d="M84 176 L72 226 L114 226 L118 184 Z" fill={armorGreen} />
      <path d="M172 176 L184 226 L142 226 L138 184 Z" fill={armorGreen} />
      <polygon points="72,226 66,235 80,232" fill="#ffffff" />
      <polygon points="90,226 88,236 98,232" fill="#ffffff" />
      <polygon points="184,226 190,235 176,232" fill="#ffffff" />
      <polygon points="166,226 168,236 158,232" fill="#ffffff" />

      {/* 分厚い緑のよろい胴体 */}
      <path d="M88 100 L76 184 L130 202 L180 184 L166 100 Z" fill={armorGreen} />

      {/* ★ バンギラスの象徴：お腹の中央の青い菱形アーマー＆黒い装甲孔 ★ */}
      <polygon points="130,122 160,156 130,190 100,156" fill={bellyBlue} />
      <polygon points="104,116 116,116 112,126 100,126" fill="#0f172a" />
      <polygon points="156,116 144,116 148,126 160,126" fill="#0f172a" />
      <polygon points="94,162 104,166 100,176 90,172" fill="#0f172a" />
      <polygon points="166,162 156,166 160,176 170,172" fill="#0f172a" />

      {/* たくましい両腕と3本爪 */}
      <path d="M86 116 L52 142 L62 162 L92 140 Z" fill={armorGreen} />
      <path d="M168 116 L202 142 L192 162 L162 140 Z" fill={armorGreen} />
      <polygon points="52,142 40,148 50,156" fill="#ffffff" />
      <polygon points="202,142 214,148 204,156" fill="#ffffff" />

      {/* 獰猛な恐竜ヘッド＆鋭い眼光と牙 */}
      <path d="M98 104 L96,60 L130,44 L160,60 L158,104 Z" fill={armorGreen} />
      <polygon points="104,72 124,78 122,86 102,80" fill="#ffffff" />
      <circle cx="115" cy="79" r="3" fill="#dc2626" stroke="none" />
      <polygon points="152,72 132,78 134,86 154,80" fill="#ffffff" />
      <circle cx="141" cy="79" r="3" fill="#dc2626" stroke="none" />
      {/* 咆哮する大きな口と牙 */}
      <polygon points="106,92 150,92 144,106 112,106" fill="#7f1d1d" />
      <polygon points="110,92 115,100 120,92" fill="#ffffff" />
      <polygon points="136,92 141,100 146,92" fill="#ffffff" />
    </g>
  );
}

/** No.154 ギラティナ (漆黒の6本翼と赤い爪・黄金の王冠と肋骨リング・破れた世界の冥王竜) */
function GiratinaSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const shadowBlack = silhouette ? primary : '#0f172a';
  const bodyGrey = silhouette ? primary : '#334155';
  const crimsonRed = silhouette ? secondary : '#dc2626';
  const crownGold = silhouette ? accent : '#eab308';
  const auraViolet = silhouette ? secondary : '#9333ea';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 破れた世界の紫黒シャドーダイブオーラ */}
      {!silhouette && (
        <circle cx="130" cy="135" r="92" fill={auraViolet} opacity="0.25" stroke="none" />
      )}

      {/* ★ ギラティナの象徴：背中から広がる漆黒の6本リボン翼 ＆ 先端の赤い爪スパイク ★ */}
      <g fill={shadowBlack}>
        {/* 左3本翼 */}
        <path d="M98 112 C52 72, 22 45, 16 62 C28 85, 62 105, 95 124 Z" />
        <path d="M95 130 C42 112, 12 102, 10 122 C28 135, 62 140, 95 142 Z" />
        <path d="M98 148 C48 152, 20 165, 22 182 C42 182, 70 168, 100 158 Z" />
        {/* 右3本翼 */}
        <path d="M162 112 C208 72, 238 45, 244 62 C232 85, 198 105, 165 124 Z" />
        <path d="M165 130 C218 112, 248 102, 250 122 C232 135, 198 140, 165 142 Z" />
        <path d="M162 148 C212 152, 240 165, 238 182 C218 182, 190 168, 160 158 Z" />
      </g>
      {/* 翼先端の真紅のスパイク爪（6箇所） */}
      <g fill={crimsonRed}>
        <polygon points="16,62 6,48 26,52" />
        <polygon points="10,122 2,112 18,110" />
        <polygon points="22,182 10,180 24,168" />
        <polygon points="244,62 254,48 234,52" />
        <polygon points="250,122 258,112 242,110" />
        <polygon points="238,182 250,180 236,168" />
      </g>

      {/* 重厚な脚部と黄金の爪リング */}
      <path d="M84 176 L72 228 L108 228 L112 182 Z" fill={bodyGrey} />
      <path d="M176 176 L188 228 L152 228 L148 182 Z" fill={bodyGrey} />
      <polygon points="74,218 106,218 102,228 70,228" fill={crownGold} />
      <polygon points="186,218 154,218 158,228 190,228" fill={crownGold} />

      {/* 冥王竜の胴体と首の赤黒ストライプ */}
      <path d="M96 92 L88 185 L130 202 L172 185 L164 92 Z" fill={bodyGrey} />
      <polygon points="114,92 146,92 152,190 108,190" fill={shadowBlack} />
      {/* 胸と首の赤い横縞 */}
      <rect x="110" y="106" width="40" height="10" rx="2" fill={crimsonRed} />
      <rect x="108" y="130" width="44" height="10" rx="2" fill={crimsonRed} />
      <rect x="106" y="154" width="48" height="10" rx="2" fill={crimsonRed} />

      {/* 首から胸を囲む3対の黄金のハーフリング（肋骨アーマー） */}
      <path d="M92 104 Q74 112, 92 120" fill="none" stroke={crownGold} strokeWidth="6" strokeLinecap="round" />
      <path d="M168 104 Q186 112, 168 120" fill="none" stroke={crownGold} strokeWidth="6" strokeLinecap="round" />
      <path d="M90 128 Q70 136, 90 144" fill="none" stroke={crownGold} strokeWidth="6" strokeLinecap="round" />
      <path d="M170 128 Q190 136, 170 144" fill="none" stroke={crownGold} strokeWidth="6" strokeLinecap="round" />
      <path d="M88 152 Q68 160, 88 168" fill="none" stroke={crownGold} strokeWidth="6" strokeLinecap="round" />
      <path d="M172 152 Q192 160, 172 168" fill="none" stroke={crownGold} strokeWidth="6" strokeLinecap="round" />

      {/* 黄金の王冠クラウンを戴く頭部 */}
      <ellipse cx="130" cy="72" rx="24" ry="22" fill={shadowBlack} />
      {/* 黄金のU字クラウンと角 */}
      <polygon
        points="92,76 82,42 108,54 130,28 152,54 178,42 168,76 150,86 130,78 110,86"
        fill={crownGold}
      />
      {/* 眼光 */}
      <polygon points="114,68 126,72 124,78 112,74" fill={crimsonRed} />
      <polygon points="146,68 134,72 136,78 148,74" fill={crimsonRed} />
      {!silhouette && (
        <g fill="#fef08a" stroke="none">
          <circle cx="120" cy="73" r="2" />
          <circle cx="140" cy="73" r="2" />
        </g>
      )}
    </g>
  );
}


/* ==========================================================================
   🐾 パウ・パトロール・レスキューチーム (チェイス・マーシャル・ラブル・スカイ)
   ========================================================================== */

/** No.155 チェイス (ジャーマンシェパード・青いポリスキャップ＆星バッジ・青いベスト・メガホン＆ポリスネット) */
function ChaseSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const policeBlue = silhouette ? primary : '#2563eb';
  const darkBlue = silhouette ? primary : '#1e40af';
  const furBrown = silhouette ? secondary : '#b45309';
  const furTan = silhouette ? accent : '#fde68a';
  const furDark = silhouette ? secondary : '#451a03';
  const badgeGold = silhouette ? accent : '#facc15';
  const netCyan = silhouette ? accent : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 背後のパウパックから展開するスーパーポリス・メガホン＆スピード風ライン */}
      <rect x="64" y="132" width="32" height="36" rx="8" fill={darkBlue} />
      <rect x="164" y="132" width="32" height="36" rx="8" fill={darkBlue} />
      {/* 左側の青いメガホン */}
      <polygon points="68,144 30,126 30,166 68,154" fill={policeBlue} />
      {!silhouette && (
        <g stroke={netCyan} strokeWidth="2.8" fill="none" strokeLinecap="round">
          <path d="M22 134 Q14 146, 22 158" />
          <path d="M14 126 Q4 146, 14 166" />
          {/* 右側のスーパーネット発射スパーク */}
          <polygon points="196,136 226,120 226,162 196,154" fill="rgba(56,189,248,0.25)" />
          <line x1="202" y1="138" x2="224" y2="148" />
          <line x1="202" y1="150" x2="224" y2="128" />
        </g>
      )}

      {/* しっぽ（ふさふさ茶色） */}
      <path d="M160 185 Q198 182, 206 154 Q188 158, 174 172 Z" fill={furDark} />

      {/* 4本の元気な子犬脚 */}
      <ellipse cx="96" cy="222" rx="14" ry="10" fill={furTan} />
      <ellipse cx="164" cy="222" rx="14" ry="10" fill={furTan} />
      <rect x="86" y="175" width="22" height="44" rx="10" fill={furTan} />
      <rect x="152" y="175" width="22" height="44" rx="10" fill={furTan} />
      <rect x="108" y="178" width="18" height="46" rx="9" fill={furTan} />
      <rect x="134" y="178" width="18" height="46" rx="9" fill={furTan} />
      <ellipse cx="117" cy="225" rx="12" ry="9" fill={furTan} />
      <ellipse cx="143" cy="225" rx="12" ry="9" fill={furTan} />

      {/* 青いポリスベストの胴体 */}
      <path d="M90 132 L86 186 Q130 198, 174 186 L170 132 Z" fill={policeBlue} />
      <rect x="92" y="164" width="76" height="10" rx="4" fill={darkBlue} />
      {/* 胸の金色のパウタグ（星バッジ） */}
      <circle cx="130" cy="144" r="12" fill={badgeGold} />
      {!silhouette && (
        <polygon points="130,136 132,141 138,141 133,145 135,150 130,147 125,150 127,145 122,141 128,141" fill={policeBlue} stroke="none" />
      )}

      {/* シェパードの特徴：ピンと立った大きな三角耳 */}
      <polygon points="94,76 74,26 112,56" fill={furDark} />
      <polygon points="93,70 81,38 106,58" fill={furBrown} stroke="none" />
      <polygon points="166,76 186,26 148,56" fill={furDark} />
      <polygon points="167,70 179,38 154,58" fill={furBrown} stroke="none" />

      {/* 頭部（茶色ベース＋明るいベージュの頬＆マズル） */}
      <ellipse cx="130" cy="94" rx="38" ry="34" fill={furBrown} />
      {/* 眉の明るいタン模様 */}
      {!silhouette && (
        <g fill={furTan} stroke="none">
          <ellipse cx="114" cy="78" rx="8" ry="5" />
          <ellipse cx="146" cy="78" rx="8" ry="5" />
        </g>
      )}
      {/* 頬〜口元のクリームタン毛色 */}
      <path d="M94 98 Q106 88, 130 92 Q154 88, 166 98 Q162 126, 130 128 Q98 126, 94 98 Z" fill={furTan} />

      {/* 青いポリスキャップ（帽子＋ツバ＋星バッジ） */}
      <path d="M92 70 Q130 34, 168 70 Z" fill={policeBlue} />
      <path d="M88 68 Q130 58, 172 68 Q168 78, 130 74 Q92 78, 88 68 Z" fill={darkBlue} />
      <circle cx="130" cy="54" r="9" fill={badgeGold} />

      {/* パッチリした優しい瞳＆つやつやの黒鼻＆笑顔 */}
      <circle cx="114" cy="88" r="8" fill="#ffffff" />
      <circle cx="146" cy="88" r="8" fill="#ffffff" />
      {!silhouette && (
        <g stroke="none">
          <circle cx="115" cy="88" r="5" fill="#78350f" />
          <circle cx="145" cy="88" r="5" fill="#78350f" />
          <circle cx="113" cy="86" r="2" fill="#ffffff" />
          <circle cx="143" cy="86" r="2" fill="#ffffff" />
        </g>
      )}
      <ellipse cx="130" cy="100" rx="8" ry="5.5" fill="#0f172a" />
      <path d="M120 110 Q130 118, 140 110" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** No.156 マーシャル (ダルメシアン・黒いブチ模様・赤い消防ヘルメット＆放水キャノンパウパック) */
function MarshallSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const fireRed = silhouette ? primary : '#dc2626';
  const darkRed = silhouette ? primary : '#991b1b';
  const bodyWhite = silhouette ? secondary : '#f8fafc';
  const spotBlack = silhouette ? accent : '#0f172a';
  const badgeGold = silhouette ? accent : '#facc15';
  const waterCyan = silhouette ? accent : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 背中のパウパックから展開する２門の放水キャノン＆みずしぶき！ */}
      <rect x="64" y="132" width="30" height="36" rx="8" fill={darkRed} />
      <rect x="166" y="132" width="30" height="36" rx="8" fill={darkRed} />
      <rect x="44" y="138" width="24" height="14" rx="4" fill="#94a3b8" />
      <rect x="192" y="138" width="24" height="14" rx="4" fill="#94a3b8" />
      {!silhouette && (
        <g stroke="none" fill={waterCyan} opacity="0.88">
          <path d="M44 142 Q20 130, 8 145 Q22 158, 44 148 Z" />
          <circle cx="12" cy="128" r="5" />
          <circle cx="20" cy="162" r="4" />
          <path d="M216 142 Q240 130, 252 145 Q238 158, 216 148 Z" />
          <circle cx="248" cy="128" r="5" />
          <circle cx="240" cy="162" r="4" />
        </g>
      )}

      {/* 白い尻尾＆黒ブチ */}
      <path d="M162 186 Q198 182, 206 156 Q190 162, 176 174 Z" fill={bodyWhite} />

      {/* 4本のダルメシアン脚（白い脚＋黒いブチ） */}
      <ellipse cx="96" cy="222" rx="14" ry="10" fill={bodyWhite} />
      <ellipse cx="164" cy="222" rx="14" ry="10" fill={bodyWhite} />
      <rect x="86" y="175" width="22" height="44" rx="10" fill={bodyWhite} />
      <rect x="152" y="175" width="22" height="44" rx="10" fill={bodyWhite} />
      <rect x="108" y="178" width="18" height="46" rx="9" fill={bodyWhite} />
      <rect x="134" y="178" width="18" height="46" rx="9" fill={bodyWhite} />
      <ellipse cx="117" cy="225" rx="12" ry="9" fill={bodyWhite} />
      <ellipse cx="143" cy="225" rx="12" ry="9" fill={bodyWhite} />
      {!silhouette && (
        <g fill={spotBlack} stroke="none">
          <circle cx="96" cy="196" r="4.5" />
          <circle cx="164" cy="202" r="4.5" />
          <circle cx="116" cy="208" r="4" />
          <circle cx="144" cy="194" r="4" />
        </g>
      )}

      {/* 真っ赤な消防士ベスト */}
      <path d="M90 132 L86 186 Q130 198, 174 186 L170 132 Z" fill={fireRed} />
      <rect x="92" y="164" width="76" height="9" rx="4" fill={badgeGold} />
      {/* 胸の消防肉球タグ */}
      <circle cx="130" cy="144" r="12" fill={badgeGold} />
      {!silhouette && (
        <path d="M130 135 Q136 142, 134 149 Q130 152, 126 149 Q124 142, 130 135 Z" fill={fireRed} stroke="none" />
      )}

      {/* ダルメシアンの黒い垂れ耳 */}
      <ellipse cx="86" cy="96" rx="13" ry="26" transform="rotate(14 86 96)" fill={spotBlack} />
      <ellipse cx="174" cy="96" rx="13" ry="26" transform="rotate(-14 174 96)" fill={spotBlack} />
      {!silhouette && (
        <g fill={bodyWhite} stroke="none">
          <circle cx="84" cy="92" r="4" />
          <circle cx="88" cy="108" r="3" />
          <circle cx="176" cy="94" r="4" />
        </g>
      )}

      {/* 白い丸顔＆ダルメシアンの黒斑点 */}
      <ellipse cx="130" cy="96" rx="37" ry="33" fill={bodyWhite} />
      {!silhouette && (
        <g fill={spotBlack} stroke="none">
          <circle cx="102" cy="102" r="5" />
          <circle cx="156" cy="84" r="4.5" />
          <circle cx="158" cy="108" r="3.5" />
        </g>
      )}

      {/* 真っ赤な消防ヘルメット（ツバ＆後ろフラップ＆ファイヤーバッジ） */}
      <path d="M84 72 Q130 30, 176 72 L182 80 Q130 68, 78 80 Z" fill={fireRed} />
      <path d="M98 70 Q130 62, 162 70" fill="none" stroke={badgeGold} strokeWidth="3.5" />
      <circle cx="130" cy="54" r="9" fill={badgeGold} />

      {/* キラキラの青い瞳・鼻・元気な舌出し笑顔 */}
      <circle cx="114" cy="88" r="8" fill="#ffffff" />
      <circle cx="146" cy="88" r="8" fill="#ffffff" />
      {!silhouette && (
        <g stroke="none">
          <circle cx="115" cy="88" r="5" fill="#0284c7" />
          <circle cx="145" cy="88" r="5" fill="#0284c7" />
          <circle cx="113" cy="86" r="2" fill="#ffffff" />
          <circle cx="143" cy="86" r="2" fill="#ffffff" />
        </g>
      )}
      <ellipse cx="130" cy="100" rx="8" ry="5.5" fill={spotBlack} />
      <path d="M120 110 Q130 120, 140 110" fill="none" stroke={spotBlack} strokeWidth="3" strokeLinecap="round" />
      {!silhouette && (
        <ellipse cx="130" cy="117" rx="5" ry="6" fill="#f472b6" stroke={spotBlack} strokeWidth="2" />
      )}
    </g>
  );
}

/** No.157 ラブル (ブルドッグ・黄色い工事ヘルメット＆作業ベスト・パワーショベルアーム) */
function RubbleSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const workYellow = silhouette ? primary : '#eab308';
  const brightYellow = silhouette ? primary : '#facc15';
  const furBrown = silhouette ? secondary : '#92400e';
  const furWhite = silhouette ? accent : '#f8fafc';
  const shovelGrey = silhouette ? accent : '#475569';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ 背中のパウパックから伸びる巨大なパワーショベルアーム ＆ バケット爪 ★ */}
      <rect x="64" y="132" width="30" height="36" rx="8" fill={workYellow} />
      <rect x="166" y="132" width="30" height="36" rx="8" fill={workYellow} />
      <path d="M188 142 L222 104 L236 122 L200 156 Z" fill={brightYellow} />
      {/* ショベルの先端バケットとギザギザ爪 */}
      <path d="M214 96 L246 86 L252 126 L220 124 Z" fill={shovelGrey} />
      <polygon points="248,92 258,90 250,102" fill="#cbd5e1" />
      <polygon points="250,114 258,118 248,124" fill="#cbd5e1" />

      {/* むっちりしたブルドッグ体型の両脚 */}
      <ellipse cx="96" cy="222" rx="15" ry="11" fill={furBrown} />
      <ellipse cx="164" cy="222" rx="15" ry="11" fill={furBrown} />
      <rect x="84" y="172" width="24" height="46" rx="11" fill={furBrown} />
      <rect x="152" y="172" width="24" height="46" rx="11" fill={furBrown} />
      <rect x="108" y="176" width="19" height="48" rx="9" fill={furWhite} />
      <rect x="133" y="176" width="19" height="48" rx="9" fill={furWhite} />
      <ellipse cx="117" cy="225" rx="13" ry="10" fill={furWhite} />
      <ellipse cx="143" cy="225" rx="13" ry="10" fill={furWhite} />

      {/* 黄色い工事ベストの胴体 */}
      <path d="M88 130 L84 186 Q130 198, 176 186 L172 130 Z" fill={workYellow} />
      <rect x="90" y="164" width="80" height="10" rx="4" fill="#78350f" />
      <circle cx="130" cy="144" r="12" fill={brightYellow} />
      {!silhouette && (
        <rect x="126" y="137" width="8" height="14" rx="2" fill={shovelGrey} stroke="none" />
      )}

      {/* ブルドッグの丸い小さな垂れ耳 */}
      <ellipse cx="88" cy="84" rx="10" ry="16" transform="rotate(20 88 84)" fill={furBrown} />
      <ellipse cx="172" cy="84" rx="10" ry="16" transform="rotate(-20 172 84)" fill={furBrown} />

      {/* ぷっくり可愛いブルドッグ顔（茶色ベース＋大きく白い口元マズル） */}
      <ellipse cx="130" cy="96" rx="40" ry="34" fill={furBrown} />
      <ellipse cx="130" cy="110" rx="28" ry="18" fill={furWhite} />
      {/* 左目周りの可愛い白いパッチ */}
      {!silhouette && (
        <ellipse cx="114" cy="90" rx="14" ry="12" fill={furWhite} stroke="none" />
      )}

      {/* 黄色い安全工事ヘルメット */}
      <path d="M84 72 Q130 32, 176 72 L182 80 Q130 68, 78 80 Z" fill={brightYellow} />
      <rect x="122" y="42" width="16" height="24" rx="4" fill={workYellow} />

      {/* にっこりした目とブルドッグのちいさな牙 */}
      <circle cx="114" cy="90" r="8" fill="#ffffff" />
      <circle cx="146" cy="90" r="8" fill="#ffffff" />
      {!silhouette && (
        <g stroke="none">
          <circle cx="115" cy="90" r="5" fill="#92400e" />
          <circle cx="145" cy="90" r="5" fill="#92400e" />
          <circle cx="113" cy="88" r="2" fill="#ffffff" />
          <circle cx="143" cy="88" r="2" fill="#ffffff" />
        </g>
      )}
      <ellipse cx="130" cy="102" rx="9" ry="6" fill="#0f172a" />
      <path d="M118 112 Q130 120, 142 112" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
      <polygon points="120,113 123,108 126,114" fill="#ffffff" />
      <polygon points="140,113 137,108 134,114" fill="#ffffff" />
    </g>
  );
}

/** No.158 スカイ (コッカースパニエル・ピンクのフライトゴーグル＆翼ジェットウイング・ふわふわ耳) */
function SkyeSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const skyPink = silhouette ? primary : '#ec4899';
  const softPink = silhouette ? primary : '#f472b6';
  const furCream = silhouette ? secondary : '#fde68a';
  const furHoney = silhouette ? secondary : '#f59e0b';
  const goggleBlue = silhouette ? accent : '#38bdf8';
  const wingWhite = silhouette ? accent : '#ffffff';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ スカイの象徴：背中から大きく開いたピンクのジェットウイング（翼）＆風エフェクト ★ */}
      <path d="M92 140 C42 96, 14 114, 18 144 C38 158, 70 158, 95 156 Z" fill={softPink} />
      <path d="M168 140 C218 96, 246 114, 242 144 C222 158, 190 158, 165 156 Z" fill={softPink} />
      {/* 翼の白いライン模様 */}
      {!silhouette && (
        <g stroke={wingWhite} strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M36 130 Q58 132, 82 144" />
          <path d="M224 130 Q202 132, 178 144" />
          {/* 風の輪っか＆キラキラ */}
          <circle cx="38" cy="82" r="5" fill="#fbcfe8" stroke="none" />
          <circle cx="222" cy="82" r="5" fill="#fbcfe8" stroke="none" />
        </g>
      )}

      {/* クリーム色の可愛い尻尾 */}
      <path d="M158 186 Q192 182, 200 158 Q182 162, 170 174 Z" fill={furHoney} />

      {/* 4本の可愛い子犬脚 */}
      <ellipse cx="98" cy="222" rx="13" ry="9" fill={furCream} />
      <ellipse cx="162" cy="222" rx="13" ry="9" fill={furCream} />
      <rect x="88" y="176" width="20" height="44" rx="9" fill={furCream} />
      <rect x="152" y="176" width="20" height="44" rx="9" fill={furCream} />
      <rect x="109" y="178" width="17" height="46" rx="8" fill={furCream} />
      <rect x="134" y="178" width="17" height="46" rx="8" fill={furCream} />
      <ellipse cx="117" cy="225" rx="11" ry="9" fill={furCream} />
      <ellipse cx="143" cy="225" rx="11" ry="9" fill={furCream} />

      {/* ピンクのフライトベスト胴体 */}
      <path d="M94 134 L88 184 Q130 196, 172 184 L166 134 Z" fill={skyPink} />
      <rect x="94" y="164" width="72" height="9" rx="4" fill="#be185d" />
      {/* 胸のプロペラ肉球タグ */}
      <circle cx="130" cy="144" r="11" fill={wingWhite} />
      {!silhouette && (
        <ellipse cx="130" cy="144" rx="7" ry="3" fill={skyPink} stroke="none" />
      )}

      {/* ふわふわカールした長めの垂れ耳（コッカースパニエル） */}
      <path d="M92 84 Q66 96, 70 132 Q84 142, 98 124 Z" fill={furHoney} />
      <path d="M168 84 Q194 96, 190 132 Q176 142, 162 124 Z" fill={furHoney} />

      {/* ふわふわクリーム色の丸顔 */}
      <ellipse cx="130" cy="96" rx="35" ry="32" fill={furCream} />
      {/* ふわふわの額の前髪カール */}
      <path d="M116 74 Q130 62, 144 74 Q136 82, 130 78 Q124 82, 116 74 Z" fill={furCream} />

      {/* ★ ピンクのフライトキャップ ＆ 水色レンズの大きなパイロットゴーグル ★ */}
      <path d="M95 72 Q130 40, 165 72 Z" fill={softPink} />
      {/* ゴーグルのベルトと左右レンズ */}
      <rect x="94" y="54" width="72" height="12" rx="4" fill="#db2777" />
      <ellipse cx="114" cy="58" rx="13" ry="10" fill={skyPink} />
      <ellipse cx="146" cy="58" rx="13" ry="10" fill={skyPink} />
      <ellipse cx="114" cy="58" rx="8" ry="6" fill={goggleBlue} />
      <ellipse cx="146" cy="58" rx="8" ry="6" fill={goggleBlue} />
      {!silhouette && (
        <g stroke="#ffffff" strokeWidth="2" strokeLinecap="round">
          <line x1="110" y1="56" x2="115" y2="54" />
          <line x1="142" y1="56" x2="147" y2="54" />
        </g>
      )}

      {/* ピンク/マゼンタの可愛い瞳・まつ毛・鼻・笑顔 */}
      <circle cx="115" cy="90" r="8" fill="#ffffff" />
      <circle cx="145" cy="90" r="8" fill="#ffffff" />
      {!silhouette && (
        <g stroke="none">
          <circle cx="116" cy="90" r="5" fill="#db2777" />
          <circle cx="144" cy="90" r="5" fill="#db2777" />
          <circle cx="114" cy="88" r="2" fill="#ffffff" />
          <circle cx="142" cy="88" r="2" fill="#ffffff" />
        </g>
      )}
      <ellipse cx="130" cy="100" rx="7" ry="5" fill="#78350f" />
      <path d="M122 109 Q130 116, 138 109" fill="none" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}


/* ==========================================================================
   🏴‍☠️ ONE PIECE（ワンピース）・麦わらの一味10人＋エース＆シャンクス
   ========================================================================== */

/** No.159 モンキー・D・ルフィ (麦わら帽子＆赤ベスト・ゴムゴムの武装火拳銃) */
function LuffySvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const vestRed = silhouette ? primary : '#dc2626';
  const strawYellow = silhouette ? secondary : '#facc15';
  const skinTan = silhouette ? accent : '#fed7aa';
  const pantsBlue = silhouette ? secondary : '#2563eb';
  const hakiBlack = silhouette ? secondary : '#1e293b';
  const fireOrange = silhouette ? primary : '#f97316';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ゴムゴムの武装色「火拳銃（レッドホーク）」炎エフェクト＆巨大拳（後方から前へ伸びる腕） */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="212" cy="128" r="28" fill={fireOrange} opacity="0.82" />
          <circle cx="212" cy="128" r="18" fill={strawYellow} opacity="0.9" />
        </g>
      )}
      <path d="M162 126 Q188 126, 206 128" fill="none" stroke={skinTan} strokeWidth="14" strokeLinecap="round" />
      <path d="M162 126 Q188 126, 206 128" fill="none" stroke={outline} strokeWidth="3" strokeLinecap="round" opacity="0.3" />
      <circle cx="212" cy="128" r="18" fill={hakiBlack} />
      {!silhouette && (
        <path d="M204 122 Q212 114, 220 122" fill="none" stroke={vestRed} strokeWidth="3" strokeLinecap="round" />
      )}

      {/* 青い半ズボン＆両足・わらじサンダル */}
      <path d="M102 164 L96 206 L124 206 L128 172 Z" fill={pantsBlue} />
      <path d="M158 164 L164 206 L136 206 L132 172 Z" fill={pantsBlue} />
      <rect x="102" y="206" width="14" height="18" rx="4" fill={skinTan} />
      <rect x="144" y="206" width="14" height="18" rx="4" fill={skinTan} />
      <ellipse cx="109" cy="226" rx="14" ry="7" fill="#ca8a04" />
      <ellipse cx="151" cy="226" rx="14" ry="7" fill="#ca8a04" />

      {/* 赤い上着ベスト・黄色の腰帯・胸のX字の傷跡 */}
      <path d="M98 118 L92 168 L168 168 L162 118 Z" fill={vestRed} />
      <polygon points="116,118 144,118 138,162 122,162" fill={skinTan} />
      {!silhouette && (
        <g stroke="#b91c1c" strokeWidth="3" strokeLinecap="round">
          <line x1="122" y1="130" x2="138" y2="146" />
          <line x1="138" y1="130" x2="122" y2="146" />
        </g>
      )}
      <rect x="96" y="156" width="68" height="12" rx="3" fill={strawYellow} />

      {/* 左腕 */}
      <path d="M98 122 L70 150 L82 160 L106 136 Z" fill={vestRed} />
      <circle cx="72" cy="156" r="10" fill={skinTan} />

      {/* 顔とツンツン黒髪 */}
      <ellipse cx="130" cy="92" rx="28" ry="26" fill={skinTan} />
      <path d="M100 84 L92 66 L108 72 L118 54 L130 70 L142 54 L152 72 L168 66 L160 84 Z" fill="#0f172a" />

      {/* ★ ルフィの象徴：赤いリボン付きの黄色の麦わら帽子 ★ */}
      <path d="M94 64 Q130 28, 166 64 Z" fill={strawYellow} />
      <rect x="94" y="54" width="72" height="10" rx="2" fill={vestRed} />
      <ellipse cx="130" cy="64" rx="52" ry="12" fill={strawYellow} />

      {/* 大きな目・左目の下の傷・満面の笑顔 */}
      <circle cx="118" cy="88" r="5" fill="#0f172a" />
      <circle cx="142" cy="88" r="5" fill="#0f172a" />
      {!silhouette && (
        <g stroke="none" fill="#ffffff">
          <circle cx="117" cy="86" r="1.8" />
          <circle cx="141" cy="86" r="1.8" />
        </g>
      )}
      <path d="M138 96 L146 98" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M114 102 Q130 116, 146 102 Z" fill="#ffffff" />
    </g>
  );
}

/** No.160 ロロノア・ゾロ (緑マリモ髪・和装＆赤腹巻・口にくわえた和道一文字＆両手の三刀流) */
function ZoroSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const coatGreen = silhouette ? primary : '#16a34a';
  const hairGreen = silhouette ? primary : '#22c55e';
  const sashRed = silhouette ? secondary : '#dc2626';
  const skinTan = silhouette ? accent : '#fed7aa';
  const bladeSilver = silhouette ? accent : '#e2e8f0';
  const hakiPurple = silhouette ? accent : '#a855f7';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 鬼気・三刀流の龍巻オーラ */}
      {!silhouette && (
        <g stroke={hakiPurple} strokeWidth="3" fill="none" opacity="0.7">
          <path d="M40 60 Q20 110, 48 165" />
          <path d="M220 60 Q240 110, 212 165" />
        </g>
      )}

      {/* 袴・ブーツ両足 */}
      <path d="M100 164 L92 226 L124 226 L126 174 Z" fill="#0f172a" />
      <path d="M160 164 L168 226 L136 226 L134 174 Z" fill="#0f172a" />

      {/* 緑の着物コート ＆ 赤い腹巻 */}
      <path d="M96 116 L88 176 L172 176 L164 116 Z" fill={coatGreen} />
      <rect x="98" y="150" width="64" height="18" rx="3" fill={sashRed} />

      {/* 左右の構えた腕と２本の日輪名刀（三代鬼徹・閻魔） */}
      <path d="M96 120 L56 140 L64 152 L100 134 Z" fill={coatGreen} />
      <path d="M164 120 L204 140 L196 152 L160 134 Z" fill={coatGreen} />
      {/* 左手の刀 */}
      <polygon points="56,144 14,76 22,72 64,140" fill={bladeSilver} />
      <circle cx="58" cy="142" r="6" fill="#facc15" />
      {/* 右手の刀（閻魔・紫鍔） */}
      <polygon points="204,144 246,76 238,72 196,140" fill={bladeSilver} />
      <circle cx="202" cy="142" r="6" fill={hakiPurple} />

      {/* 頭部・緑のツンツン頭・左目の傷 */}
      <ellipse cx="130" cy="90" rx="27" ry="25" fill={skinTan} />
      <path d="M98 84 L96 60 L110 62 L120 44 L132 58 L144 44 L152 62 L164 60 L162 84 Z" fill={hairGreen} />

      {/* ★ ゾロの象徴：口にくわえた3本目の名刀「和道一文字」 ★ */}
      <polygon points="104,104 22,126 24,134 108,110" fill={bladeSilver} />
      <polygon points="154,104 238,84 236,76 150,98" fill={bladeSilver} stroke="none" opacity="0.25" />
      <circle cx="112" cy="105" r="5.5" fill="#facc15" />
      <rect x="118" y="101" width="22" height="7" rx="2" fill="#ffffff" />

      {/* 鋭い片目と左目の傷 */}
      <line x1="112" y1="74" x2="120" y2="96" stroke="#b91c1c" strokeWidth="2.8" />
      <line x1="110" y1="84" x2="122" y2="84" stroke="#0f172a" strokeWidth="3" />
      <polygon points="148,80 134,84 136,90 150,86" fill="#ffffff" />
      <circle cx="141" cy="85" r="2.5" fill="#0f172a" stroke="none" />
    </g>
  );
}

/** No.161 ナミ (オレンジウェーブ髪・魔法の天候棒クリマタクト・可愛い雷雲ゼウス＆落雷) */
function NamiSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const hairOrange = silhouette ? primary : '#f97316';
  const topCyan = silhouette ? secondary : '#06b6d4';
  const pantsBlue = silhouette ? secondary : '#1d4ed8';
  const skinTan = silhouette ? accent : '#fed7aa';
  const thunderGold = silhouette ? accent : '#facc15';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 背後・右上に浮かぶ相棒の雷雲「ゼウス」と黄金の雷撃！ */}
      <g>
        <ellipse cx="204" cy="54" rx="30" ry="18" fill="#1e293b" />
        <circle cx="188" cy="46" r="14" fill="#334155" />
        <circle cx="218" cy="48" r="13" fill="#334155" />
        {!silhouette && (
          <g stroke="none">
            <circle cx="196" cy="54" r="3" fill="#facc15" />
            <circle cx="212" cy="54" r="3" fill="#facc15" />
            <polygon points="198,70 184,96 200,96 190,122 222,86 206,86 216,70" fill={thunderGold} />
          </g>
        )}
      </g>

      {/* 美しいウェーブのオレンジロングヘア */}
      <path d="M96 74 Q74 115, 80 168 L106 160 Z" fill={hairOrange} />
      <path d="M164 74 Q186 115, 180 168 L154 160 Z" fill={hairOrange} />

      {/* デニムパンツ脚 */}
      <path d="M106 164 L98 226 L124 226 L126 172 Z" fill={pantsBlue} />
      <path d="M154 164 L162 226 L136 226 L134 172 Z" fill={pantsBlue} />

      {/* 胴体・水色ストライプトップス */}
      <path d="M104 118 L102 164 L158 164 L156 118 Z" fill={skinTan} />
      <path d="M104 120 L156 120 L154 142 L106 142 Z" fill={topCyan} />
      <rect x="104" y="156" width="52" height="10" rx="3" fill="#eab308" />

      {/* ★ ナミの武器：魔法の天候棒（ソーサリー・クリマ・タクト） ★ */}
      <line x1="76" y1="154" x2="28" y2="82" stroke={topCyan} strokeWidth="8" strokeLinecap="round" />
      <circle cx="28" cy="82" r="10" fill={hairOrange} />
      <circle cx="78" cy="158" r="8" fill={hairOrange} />
      {/* 左腕＆記録指針（ログポース） */}
      <path d="M104 122 L76 148 L84 158 L108 134 Z" fill={skinTan} />
      <circle cx="80" cy="152" r="6" fill={thunderGold} />
      <path d="M156 122 L176 148 L166 156 L150 134 Z" fill={skinTan} />

      {/* 頭部・ウィンクとニッコリ笑顔 */}
      <ellipse cx="130" cy="88" rx="26" ry="25" fill={skinTan} />
      <path d="M98 86 Q106 50, 130 52 Q154 50, 162 86 Q148 70, 130 74 Q112 70, 98 86 Z" fill={hairOrange} />
      <circle cx="118" cy="88" r="4.5" fill="#9a3412" />
      <circle cx="142" cy="88" r="4.5" fill="#9a3412" />
      {!silhouette && (
        <g fill="#ffffff" stroke="none">
          <circle cx="117" cy="86" r="1.5" />
          <circle cx="141" cy="86" r="1.5" />
        </g>
      )}
      <path d="M120 102 Q130 110, 140 102" fill="none" stroke="#9a3412" strokeWidth="2.8" strokeLinecap="round" />
    </g>
  );
}

/** No.162 ウソップ (長い鼻・狙撃ゴーグル付き緑帽子・巨大パチンコ黒カブト・ポップグリーン) */
function UsoppSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const hatGreen = silhouette ? primary : '#15803d';
  const coatYellow = silhouette ? secondary : '#ca8a04';
  const skinTan = silhouette ? accent : '#fed7aa';
  const leafLime = silhouette ? accent : '#84cc16';
  const goggleBlue = silhouette ? accent : '#38bdf8';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ ウソップの象徴：巨大なカブトムシ型パチンコ「黒カブト」＆ ポップグリーン植物弾！ ★ */}
      <g>
        <line x1="46" y1="210" x2="46" y2="108" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" />
        <path d="M46 112 C20 96, 16 64, 34 52" fill="none" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" />
        <path d="M46 112 C72 96, 76 64, 58 52" fill="none" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" />
        <line x1="34" y1="54" x2="58" y2="54" stroke={coatYellow} strokeWidth="3" />
        {!silhouette && (
          <g stroke="none">
            <circle cx="46" cy="54" r="11" fill={leafLime} />
            <polygon points="46,38 50,48 60,52 50,56 46,66 42,56 32,52 42,48" fill="#4ade80" />
          </g>
        )}
      </g>

      {/* オーバーオール脚 */}
      <path d="M104 166 L98 226 L124 226 L126 174 Z" fill="#78350f" />
      <path d="M156 166 L162 226 L136 226 L134 174 Z" fill="#78350f" />

      {/* 黄色マント＆茶色サスペンダー胴体 */}
      <path d="M98 118 L92 174 L168 174 L162 118 Z" fill={coatYellow} />
      <rect x="108" y="120" width="12" height="52" fill="#78350f" />
      <rect x="140" y="120" width="12" height="52" fill="#78350f" />

      {/* 両腕 */}
      <path d="M98 126 L52 146 L58 158 L104 138 Z" fill={skinTan} />
      <path d="M162 126 L186 150 L176 160 L154 138 Z" fill={skinTan} />

      {/* 黒いカールヘア＆頭部 */}
      <circle cx="100" cy="96" r="14" fill="#0f172a" />
      <circle cx="160" cy="96" r="14" fill="#0f172a" />
      <ellipse cx="130" cy="92" rx="26" ry="25" fill={skinTan} />

      {/* 緑のニット帽＆狙撃用ゴーグル */}
      <path d="M102 74 Q130 34, 158 74 Z" fill={hatGreen} />
      <circle cx="118" cy="64" r="10" fill={goggleBlue} />
      <circle cx="142" cy="64" r="10" fill={goggleBlue} />
      <rect x="104" y="60" width="52" height="8" rx="3" fill="#475569" opacity="0.4" />

      {/* 目・自信満々の笑顔・★ 長〜いピノキオ鼻！ ★ */}
      <circle cx="118" cy="88" r="4" fill="#0f172a" />
      <circle cx="142" cy="88" r="4" fill="#0f172a" />
      <path d="M130 92 L176 95 L130 102 Z" fill={skinTan} />
      <path d="M118 106 Q130 116, 142 106" fill="none" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" />
    </g>
  );
}

/** No.163 サンジ (片目隠れ金髪・グルグル眉・黒スーツ・青炎と紅炎の魔神風脚イフリートジャンブ) */
function SanjiSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const suitBlack = silhouette ? primary : '#0f172a';
  const hairGold = silhouette ? secondary : '#facc15';
  const shirtBlue = silhouette ? accent : '#38bdf8';
  const skinTan = silhouette ? accent : '#fed7aa';
  const fireOrange = silhouette ? secondary : '#f97316';
  const fireCyan = silhouette ? accent : '#22d3ee';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ サンジの象徴：高く蹴り上げた左脚に燃え上がる「魔神風脚（イフリートジャンブ）」の青＆炎エフェクト！ ★ */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="206" cy="96" r="32" fill={fireOrange} opacity="0.82" />
          <circle cx="206" cy="96" r="20" fill={fireCyan} opacity="0.88" />
          <circle cx="206" cy="96" r="10" fill="#ffffff" />
        </g>
      )}
      {/* 軸足の黒いスラックス */}
      <path d="M114 164 L106 228 L130 228 L134 170 Z" fill={suitBlack} />
      {/* 蹴り上げた足（右斜め上方向へ豪快キック！） */}
      <path d="M142 158 L196 96 L214 110 L152 174 Z" fill={suitBlack} />

      {/* スマートな黒いダブルスーツ＆水色シャツ・黒ネクタイ */}
      <path d="M102 114 L98 168 L156 168 L152 114 Z" fill={suitBlack} />
      <polygon points="118,114 136,114 127,138" fill={shirtBlue} />
      <polygon points="124,116 130,116 129,138 125,138" fill={suitBlack} stroke="none" />

      {/* ポケットに構えた腕 */}
      <path d="M102 120 L84 148 L96 158 L110 134 Z" fill={suitBlack} />
      <path d="M152 120 L168 148 L156 158 L144 134 Z" fill={suitBlack} />

      {/* 頭部・片目を隠す金髪＆グルグル眉毛 */}
      <ellipse cx="128" cy="88" rx="25" ry="24" fill={skinTan} />
      <path d="M100 84 Q102 52, 130 52 Q156 54, 156 86 L132 76 L112 96 Z" fill={hairGold} />

      {/* 見えている右目・グルグル眉・クールな笑顔 */}
      <path d="M134 78 Q142 74, 148 80" fill="none" stroke="#0f172a" strokeWidth="2.5" />
      <circle cx="144" cy="82" r="2.5" fill="#0f172a" stroke="none" />
      <circle cx="140" cy="88" r="4" fill="#0f172a" />
      <path d="M122 100 Q130 106, 138 100" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

/** No.164 チョッパー (大きなピンク帽子×マーク・水色鼻・トナカイ角・桜の花びら) */
function ChopperSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const hatPink = silhouette ? primary : '#ec4899';
  const hatSoftPink = silhouette ? primary : '#f472b6';
  const furBrown = silhouette ? secondary : '#b45309';
  const noseBlue = silhouette ? accent : '#38bdf8';
  const hatWhite = silhouette ? accent : '#ffffff';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 舞い散るピンクの桜の花びらエフェクト */}
      {!silhouette && (
        <g fill="#fbcfe8" stroke="none">
          <ellipse cx="42" cy="70" rx="8" ry="4" transform="rotate(-30 42 70)" />
          <ellipse cx="218" cy="78" rx="8" ry="4" transform="rotate(30 218 78)" />
          <ellipse cx="38" cy="175" rx="7" ry="4" transform="rotate(20 38 175)" />
          <ellipse cx="222" cy="182" rx="7" ry="4" transform="rotate(-20 222 182)" />
        </g>
      )}

      {/* 短くて可愛い手足とヒヅメ */}
      <ellipse cx="108" cy="218" rx="14" ry="11" fill="#451a03" />
      <ellipse cx="152" cy="218" rx="14" ry="11" fill="#451a03" />
      <path d="M96 168 L94 212 L120 212 L122 172 Z" fill={furBrown} />
      <path d="M164 168 L166 212 L140 212 L138 172 Z" fill={furBrown} />

      {/* ぽってりした体・黄色＆白のボーダーTシャツ */}
      <ellipse cx="130" cy="166" rx="36" ry="32" fill={furBrown} />
      <rect x="98" y="144" width="64" height="32" rx="10" fill="#facc15" />
      <rect x="98" y="156" width="64" height="10" fill={hatWhite} stroke="none" />

      {/* 可愛い小さな両手 */}
      <ellipse cx="86" cy="158" rx="13" ry="10" fill={furBrown} />
      <ellipse cx="174" cy="158" rx="13" ry="10" fill={furBrown} />

      {/* 頭とトナカイの立派な2本の角 */}
      <path d="M90 76 L72 48 L84 44 L94 64 L96 42 L106 46 L102 74 Z" fill="#78350f" />
      <path d="M170 76 L188 48 L176 44 L166 64 L164 42 L154 46 L158 74 Z" fill="#78350f" />
      <ellipse cx="130" cy="108" rx="34" ry="28" fill={furBrown} />

      {/* ★ チョッパーの象徴：大きな丸いピンクの帽子＆「×」印 ★ */}
      <ellipse cx="130" cy="70" rx="46" ry="24" fill={hatPink} />
      <ellipse cx="130" cy="84" rx="50" ry="11" fill={hatSoftPink} />
      {/* 白い×印 */}
      <g stroke={hatWhite} strokeWidth="6" strokeLinecap="round">
        <line x1="120" y1="54" x2="140" y2="74" />
        <line x1="140" y1="54" x2="120" y2="74" />
      </g>

      {/* つぶらな瞳・★ 青いお鼻！ ★・ニコニコ笑顔 */}
      <circle cx="112" cy="104" r="6.5" fill="#0f172a" />
      <circle cx="148" cy="104" r="6.5" fill="#0f172a" />
      {!silhouette && (
        <g fill="#ffffff" stroke="none">
          <circle cx="110" cy="101" r="2.2" />
          <circle cx="146" cy="101" r="2.2" />
        </g>
      )}
      <ellipse cx="130" cy="112" rx="8" ry="6" fill={noseBlue} />
      <path d="M120 122 Q130 130, 140 122" fill="none" stroke="#451a03" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** No.165 ニコ・ロビン (黒髪ロング・紫のサングラス・ハナハナの実の咲き乱れる腕＆花びら) */
function RobinSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const dressPurple = silhouette ? primary : '#7c3aed';
  const hairBlack = silhouette ? secondary : '#0f172a';
  const skinTan = silhouette ? accent : '#fed7aa';
  const petalPink = silhouette ? accent : '#f472b6';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ ロビンの象徴：周囲から華麗に咲き生えるハナハナの実の腕（ミル・フルール）＆花びら ★ */}
      <g fill={skinTan}>
        <path d="M88 148 Q52 126, 36 92 L48 86 Q64 116, 94 138 Z" />
        <path d="M172 148 Q208 126, 224 92 L212 86 Q196 116, 166 138 Z" />
        <path d="M88 168 Q48 168, 28 146 L36 136 Q56 156, 92 158 Z" />
        <path d="M172 168 Q212 168, 232 146 L224 136 Q204 156, 168 158 Z" />
      </g>
      {!silhouette && (
        <g fill={petalPink} stroke="none">
          <circle cx="38" cy="76" r="7" />
          <circle cx="222" cy="76" r="7" />
          <circle cx="24" cy="134" r="6" />
          <circle cx="236" cy="134" r="6" />
        </g>
      )}

      {/* 豊かな黒髪ロングヘア */}
      <path d="M96 68 L84 176 L176 176 L164 68 Z" fill={hairBlack} />

      {/* スラリとした脚 */}
      <path d="M108 168 L104 226 L124 226 L126 172 Z" fill={skinTan} />
      <path d="M152 168 L156 226 L136 226 L134 172 Z" fill={skinTan} />

      {/* 紫の上品なベスト＆スカート */}
      <path d="M104 118 L98 174 L162 174 L156 118 Z" fill={dressPurple} />

      {/* 胸の前で十字にクロスした腕（ハナハナ発動ポーズ） */}
      <path d="M102 124 L148 146 L142 156 L96 134 Z" fill={skinTan} />
      <path d="M158 124 L112 146 L118 156 L164 134 Z" fill={skinTan} />

      {/* 頭部・額の紫サングラス・涼しげな美しい瞳 */}
      <ellipse cx="130" cy="88" rx="25" ry="24" fill={skinTan} />
      <path d="M102 82 Q130 50, 158 82 Q144 68, 130 72 Q116 68, 102 82 Z" fill={hairBlack} />
      {/* 額に乗せたサングラス */}
      <ellipse cx="118" cy="64" rx="10" ry="7" fill={dressPurple} />
      <ellipse cx="142" cy="64" rx="10" ry="7" fill={dressPurple} />
      <circle cx="118" cy="88" r="4.5" fill="#0284c7" />
      <circle cx="142" cy="88" r="4.5" fill="#0284c7" />
      <path d="M122 102 Q130 107, 138 102" fill="none" stroke="#9a3412" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

/** No.166 フランキー (青いリーゼント・黒サングラス・赤いアロハ・巨大ロボット腕＆ラディカルビーム！) */
function FrankySvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const hairCyan = silhouette ? primary : '#06b6d4';
  const shirtRed = silhouette ? secondary : '#dc2626';
  const beamGold = silhouette ? accent : '#facc15';
  const skinTan = silhouette ? accent : '#fed7aa';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ スーパー！な巨大黄金レーザー「フランキーラディカルビーム」 ★ */}
      {!silhouette && (
        <g stroke="none">
          <polygon points="18,120 62,134 62,158 18,172" fill={beamGold} opacity="0.8" />
          <polygon points="242,120 198,134 198,158 242,172" fill={beamGold} opacity="0.8" />
          <circle cx="52" cy="146" r="14" fill="#ffffff" opacity="0.8" />
          <circle cx="208" cy="146" r="14" fill="#ffffff" opacity="0.8" />
        </g>
      )}

      {/* サイボーグ脚（青い海パン＋太いロボレッグ） */}
      <rect x="98" y="168" width="24" height="58" rx="4" fill="#0f172a" />
      <rect x="138" y="168" width="24" height="58" rx="4" fill="#0f172a" />

      {/* 赤いアロハシャツの胴体 */}
      <path d="M88 112 L84 172 L176 172 L172 112 Z" fill={shirtRed} />
      <polygon points="120,112 140,112 130,150" fill={skinTan} />
      {!silhouette && (
        <g fill={beamGold} stroke="none">
          <circle cx="102" cy="134" r="5" />
          <circle cx="158" cy="134" r="5" />
          <circle cx="106" cy="156" r="4" />
        </g>
      )}

      {/* ★ フランキーの象徴：巨大な四角いロボット前腕と肩の★マーク！ ★ */}
      <circle cx="80" cy="126" r="16" fill={shirtRed} />
      <rect x="44" y="128" width="38" height="36" rx="6" fill={hairCyan} />
      <circle cx="180" cy="126" r="16" fill={shirtRed} />
      <rect x="178" y="128" width="38" height="36" rx="6" fill={hairCyan} />
      {!silhouette && (
        <g fill={beamGold} stroke="none">
          <polygon points="63,138 66,144 72,144 67,148 69,154 63,150 57,154 59,148 54,144 60,144" />
          <polygon points="197,138 200,144 206,144 201,148 203,154 197,150 191,154 193,148 188,144 194,144" />
        </g>
      )}

      {/* クールな頭部＆巨大なターコイズブルーのリーゼント */}
      <ellipse cx="130" cy="90" rx="26" ry="23" fill={skinTan} />
      <polygon points="96,74 102,28 158,36 164,74 130,68" fill={hairCyan} />

      {/* 黒いクールなサングラス＆ニヤリと笑う頑丈なあご */}
      <polygon points="104,76 128,78 124,90 106,88" fill="#0f172a" />
      <polygon points="156,76 132,78 136,90 154,88" fill="#0f172a" />
      <path d="M114 100 Q130 110, 146 100" fill="none" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

/** No.167 ブルック (巨大アフロ＆王冠・ガイコツの顔・ピンクファー・シャークギター＆黄泉の氷斬撃) */
function BrookSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const skullWhite = silhouette ? primary : '#f8fafc';
  const afroBlack = silhouette ? secondary : '#0f172a';
  const scarfPink = silhouette ? accent : '#ec4899';
  const iceCyan = silhouette ? accent : '#38bdf8';
  const crownGold = silhouette ? accent : '#facc15';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 黄泉の冷気・水色アイスエフェクト＆音符♪ */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="40" cy="96" r="14" fill={iceCyan} opacity="0.5" />
          <circle cx="220" cy="96" r="14" fill={iceCyan} opacity="0.5" />
          <circle cx="48" cy="64" r="5" fill={crownGold} />
          <circle cx="212" cy="64" r="5" fill={crownGold} />
        </g>
      )}

      {/* 細長いスマート脚 */}
      <rect x="110" y="168" width="14" height="58" rx="4" fill={afroBlack} />
      <rect x="136" y="168" width="14" height="58" rx="4" fill={afroBlack} />

      {/* カラフルなソウルキング上着＆ピンクのフワフワファー */}
      <path d="M102 120 L98 172 L162 172 L158 120 Z" fill="#ea580c" />
      <ellipse cx="130" cy="126" rx="34" ry="12" fill={scarfPink} />

      {/* ★ ソウルキングのシャークエレキギター ＆ 仕込み杖「魂の喪剣」 ★ */}
      <polygon points="154,154 226,118 232,134 176,174" fill={iceCyan} />
      <rect x="78" y="142" width="70" height="8" rx="3" transform="rotate(-24 78 142)" fill="#7c3aed" />

      {/* ★ 巨大なまん丸アフロ＆黄金の王冠クラウン ★ */}
      <circle cx="130" cy="68" r="36" fill={afroBlack} />
      <polygon points="114,38 118,16 130,28 142,16 146,38" fill={crownGold} />

      {/* 白いガイコツの顔・ハートのサングラス・ヨホホホの歯笑い */}
      <ellipse cx="130" cy="96" rx="22" ry="24" fill={skullWhite} />
      <ellipse cx="120" cy="90" rx="8" ry="6" fill="#0284c7" />
      <ellipse cx="140" cy="90" rx="8" ry="6" fill="#0284c7" />
      <rect x="116" y="106" width="28" height="8" rx="3" fill={skullWhite} />
      <line x1="122" y1="106" x2="122" y2="114" stroke="#0f172a" strokeWidth="2" />
      <line x1="130" y1="106" x2="130" y2="114" stroke="#0f172a" strokeWidth="2" />
      <line x1="138" y1="106" x2="138" y2="114" stroke="#0f172a" strokeWidth="2" />
    </g>
  );
}

/** No.168 ジンベエ (青いジンベエザメ魚人の巨漢・２本の牙・オレンジ着物・魚人空手の大波) */
function JinbeSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const sharkBlue = silhouette ? primary : '#0284c7';
  const kimonoOrange = silhouette ? secondary : '#ea580c';
  const waveCyan = silhouette ? accent : '#38bdf8';
  const toothWhite = silhouette ? accent : '#ffffff';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ 魚人空手「鬼瓦正拳」の激流波動！ ★ */}
      {!silhouette && (
        <g stroke="none">
          <path d="M18 148 Q50 118, 76 148 Q50 178, 18 148 Z" fill={waveCyan} opacity="0.7" />
          <path d="M242 148 Q210 118, 184 148 Q210 178, 242 148 Z" fill={waveCyan} opacity="0.7" />
        </g>
      )}

      {/* どっしりした巨漢の脚と下駄 */}
      <rect x="86" y="176" width="32" height="46" rx="6" fill={sharkBlue} />
      <rect x="142" y="176" width="32" height="46" rx="6" fill={sharkBlue} />
      <rect x="82" y="220" width="38" height="10" rx="2" fill="#78350f" />
      <rect x="140" y="220" width="38" height="10" rx="2" fill="#78350f" />

      {/* オレンジの着物羽織＆黒い帯 */}
      <path d="M74 114 L68 188 L192 188 L186 114 Z" fill={kimonoOrange} />
      <polygon points="104,114 156,114 146,162 114,162" fill={sharkBlue} />
      <rect x="78" y="158" width="104" height="14" rx="4" fill="#0f172a" />

      {/* 極太の剛腕＆魚人空手正拳 */}
      <circle cx="62" cy="148" r="18" fill={sharkBlue} />
      <circle cx="198" cy="148" r="18" fill={sharkBlue} />

      {/* 大きな青いジンベエザメ頭・ちょんまげ・もみあげ・2本の白い牙 */}
      <ellipse cx="130" cy="88" rx="38" ry="30" fill={sharkBlue} />
      <path d="M118 58 Q130 34, 142 58 Z" fill="#0f172a" />
      <path d="M90 88 Q78 106, 94 114 Z" fill="#0f172a" />
      <path d="M170 88 Q182 106, 166 114 Z" fill="#0f172a" />
      {/* 鋭い眉と目 */}
      <polygon points="104,76 124,82 122,88 102,82" fill="#ffffff" />
      <circle cx="115" cy="82" r="2.5" fill="#0f172a" stroke="none" />
      <polygon points="156,76 136,82 138,88 158,82" fill="#ffffff" />
      <circle cx="145" cy="82" r="2.5" fill="#0f172a" stroke="none" />
      {/* 貫禄のある口＆下顎の2本の大きな牙！ */}
      <path d="M110 104 Q130 112, 150 104" fill="none" stroke="#0f172a" strokeWidth="3" />
      <polygon points="110,104 114,90 120,104" fill={toothWhite} />
      <polygon points="150,104 146,90 140,104" fill={toothWhite} />
    </g>
  );
}

/** No.169 エース (オレンジのテンガロンハット・赤ビーズネックレス・全身を包む「火拳」の大炎戒炎帝！) */
function AceSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const flameOrange = silhouette ? primary : '#f97316';
  const flameYellow = silhouette ? accent : '#facc15';
  const hatOrange = silhouette ? primary : '#ea580c';
  const pantsBlack = silhouette ? secondary : '#0f172a';
  const skinTan = silhouette ? accent : '#fed7aa';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ エースの象徴：背後に轟々と燃え上がる「大炎戒・炎帝」の太陽火球 ＆ 火拳の炎！ ★ */}
      {!silhouette && (
        <g stroke="none">
          <circle cx="130" cy="110" r="88" fill={flameOrange} opacity="0.28" />
          <circle cx="42" cy="128" r="26" fill={flameOrange} opacity="0.88" />
          <circle cx="42" cy="128" r="14" fill={flameYellow} />
          <circle cx="218" cy="128" r="26" fill={flameOrange} opacity="0.88" />
          <circle cx="218" cy="128" r="14" fill={flameYellow} />
        </g>
      )}

      {/* 黒い半ズボンとブーツ */}
      <path d="M102 164 L96 226 L124 226 L126 172 Z" fill={pantsBlack} />
      <path d="M158 164 L164 226 L136 226 L134 172 Z" fill={pantsBlack} />

      {/* 鍛え抜かれた上半身・赤い腰ベルト＆赤いビーズの首飾り */}
      <path d="M98 114 L96 168 L164 168 L162 114 Z" fill={skinTan} />
      <rect x="96" y="156" width="68" height="12" rx="3" fill="#dc2626" />
      {!silhouette && (
        <g fill="#dc2626" stroke="#ffffff" strokeWidth="1.5">
          <circle cx="114" cy="118" r="5" />
          <circle cx="125" cy="122" r="5" />
          <circle cx="136" cy="122" r="5" />
          <circle cx="147" cy="118" r="5" />
        </g>
      )}

      {/* メラメラの実・炎をまとった両拳 */}
      <path d="M98 122 L52 134 L58 148 L104 134 Z" fill={skinTan} />
      <path d="M162 122 L208 134 L202 148 L156 134 Z" fill={skinTan} />
      <circle cx="48" cy="134" r="13" fill={flameOrange} />
      <circle cx="212" cy="134" r="13" fill={flameOrange} />

      {/* 頭部・黒髪・★ 笑顔と泣き顔マーク付きのテンガロンハット ★ */}
      <ellipse cx="130" cy="90" rx="26" ry="25" fill={skinTan} />
      <path d="M100 84 L96 66 L164 66 L160 84 Z" fill={pantsBlack} />
      <path d="M94 64 Q130 28, 166 64 Z" fill={hatOrange} />
      <ellipse cx="130" cy="66" rx="52" ry="11" fill={hatOrange} />
      {/* 帽子の笑顔＆泣き顔マーク */}
      <circle cx="118" cy="54" r="7" fill="#38bdf8" />
      <circle cx="142" cy="54" r="7" fill="#38bdf8" />

      {/* 頼もしい兄貴の瞳と笑顔 */}
      <circle cx="118" cy="88" r="4" fill={pantsBlack} />
      <circle cx="142" cy="88" r="4" fill={pantsBlack} />
      <path d="M118 102 Q130 112, 142 102" fill="none" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" />
    </g>
  );
}

/** No.170 シャンクス (鮮やかな赤髪・左目の3本傷・漆黒マント・覇王色の黒雷をまとう剣「グリフォン」) */
function ShanksSvg({ primary, secondary, accent, outline, silhouette }: SvgPartProps) {
  const hairRed = silhouette ? primary : '#dc2626';
  const cloakBlack = silhouette ? secondary : '#0f172a';
  const skinTan = silhouette ? accent : '#fed7aa';
  const bladeSilver = silhouette ? accent : '#e2e8f0';
  const hakiRed = silhouette ? primary : '#ef4444';

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ 四皇・覇王色の黒赤イナズマ「神避（かむさり）」スパーク！ ★ */}
      {!silhouette && (
        <g stroke={hakiRed} strokeWidth="3.5" fill="none" strokeLinecap="round">
          <polyline points="26,120 48,100 32,84 58,64" />
          <polyline points="234,120 212,100 228,84 202,64" />
          <polyline points="40,180 62,162 46,144" />
        </g>
      )}

      {/* 風になびく漆黒の大マント */}
      <path d="M88 112 L48 222 L106 218 L106 164 Z" fill={cloakBlack} />
      <path d="M172 112 L212 222 L154 218 L154 164 Z" fill={cloakBlack} />

      {/* ズボン＆ブーツ */}
      <path d="M104 166 L98 226 L124 226 L126 172 Z" fill="#1e293b" />
      <path d="M156 166 L162 226 L136 226 L134 172 Z" fill="#1e293b" />

      {/* 白シャツ＆赤の腰帯・黒マント襟 */}
      <path d="M98 114 L96 170 L164 170 L162 114 Z" fill="#f8fafc" />
      <rect x="98" y="154" width="64" height="12" rx="3" fill={hairRed} />
      <path d="M94 114 L130 132 L166 114 Z" fill={cloakBlack} />

      {/* 右手に構えた愛剣「グリフォン」（赤黒の覇王色オーラ） */}
      <path d="M162 124 L196 146 L186 158 L156 136 Z" fill={skinTan} />
      <polygon points="190,148 248,54 236,48 182,142" fill={bladeSilver} />
      <circle cx="188" cy="146" r="8" fill="#facc15" />

      {/* ★ 鮮やかな赤髪 ＆ 左目の3本傷！ ★ */}
      <ellipse cx="130" cy="88" rx="27" ry="25" fill={skinTan} />
      <path d="M98 84 L96 58 L112 50 L130 46 L148 50 L164 58 L162 84 Q146 68, 130 72 Q114 68, 98 84 Z" fill={hairRed} />
      {/* 左目の3本傷 */}
      {!silhouette && (
        <g stroke="#b91c1c" strokeWidth="2" strokeLinecap="round">
          <line x1="110" y1="74" x2="116" y2="96" />
          <line x1="116" y1="74" x2="122" y2="96" />
          <line x1="122" y1="74" x2="128" y2="96" />
        </g>
      )}
      <circle cx="118" cy="86" r="4" fill="#0f172a" />
      <circle cx="142" cy="86" r="4" fill="#0f172a" />
      <path d="M120 102 Q130 110, 142 100" fill="none" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" />
    </g>
  );
}


/* ==========================================================================
   🪲 実在昆虫 16スタイル別SVGアートワーク (REAL INSECT SVGS)
   ========================================================================== */

/** 1. y-horn：日本のカブトムシ型（Y字4叉の頭角＋胸角、ツヤのある鞘翅） */
function YHornBeetleSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 6本の脚 */}
      <g stroke={secondary} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M85 130 Q50 120, 35 95 L25 105" />
        <path d="M175 130 Q210 120, 225 95 L235 105" />
        <path d="M80 155 Q45 155, 30 145 L22 155" />
        <path d="M180 155 Q215 155, 230 145 L238 155" />
        <path d="M85 180 Q55 195, 45 220 L35 225" />
        <path d="M175 180 Q205 195, 215 220 L225 225" />
      </g>
      {/* どっしりした腹部・鞘翅（Elytra） */}
      <ellipse cx="130" cy="165" rx="55" ry="48" fill={primary} />
      <line x1="130" y1="120" x2="130" y2="213" stroke={secondary} strokeWidth="3" />
      {!silhouette && (
        <path d="M100 135 Q115 175, 105 200" stroke="#ffffff" strokeWidth="3" fill="none" opacity="0.35" strokeLinecap="round" />
      )}
      {/* 前胸背板（Pronotum） */}
      <path d="M88 126 C88 95, 172 95, 172 126 Z" fill={secondary} />
      {/* 小さな胸角 */}
      <polygon points="124,106 130,82 136,106" fill={secondary} />
      {/* 頭部 */}
      <circle cx="130" cy="100" r="18" fill={primary} />
      {/* ★ 先端がY字（4叉）に分かれた立派な頭角 (Y-HORN) ★ */}
      <path d="M130 96 L130 36 L112 16 L104 22 L112 16 L110 8 L114 16 L130 32 L146 16 L148 8 L150 16 L158 22 L146 16 L130 36 Z" fill={secondary} />
      {!silhouette && (
        <g fill="#ef4444" stroke="#0f172a" strokeWidth="1.5">
          <circle cx="118" cy="98" r="3.5" />
          <circle cx="142" cy="98" r="3.5" />
        </g>
      )}
    </g>
  );
}

/** 2. long-horn：ヘラクレス・サタン型（超ロング胸角＆毛の生えた挟み角） */
function LongHornBeetleSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 脚 */}
      <g stroke={secondary} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M85 130 Q50 115, 30 85 L20 95" />
        <path d="M175 130 Q210 115, 230 85 L240 95" />
        <path d="M80 155 Q45 155, 28 145 L20 155" />
        <path d="M180 155 Q215 155, 232 145 L240 155" />
        <path d="M85 180 Q55 195, 42 225 L32 230" />
        <path d="M175 180 Q205 195, 218 225 L228 230" />
      </g>
      {/* 鞘翅（ヘラクレスの黄色・斑点、またはサタンの黒） */}
      <ellipse cx="130" cy="165" rx="55" ry="48" fill={primary} />
      <line x1="130" y1="120" x2="130" y2="213" stroke={secondary} strokeWidth="3" />
      {/* ヘラクレスの黒い斑点模様 */}
      {!silhouette && (
        <g fill="#1e293b" opacity="0.75" stroke="none">
          <circle cx="105" cy="150" r="5" />
          <circle cx="115" cy="175" r="6" />
          <circle cx="102" cy="190" r="4" />
          <circle cx="155" cy="150" r="5" />
          <circle cx="145" cy="175" r="6" />
          <circle cx="158" cy="190" r="4" />
        </g>
      )}
      {/* 前胸背板 */}
      <path d="M88 126 C88 95, 172 95, 172 126 Z" fill={secondary} />
      {/* 頭部 */}
      <circle cx="130" cy="100" r="18" fill={secondary} />
      {/* ★ 下の頭角（内側にトゲのある受け角） ★ */}
      <path d="M126 95 Q115 60, 128 35 Q130 55, 134 95 Z" fill={secondary} />
      <polygon points="126,52 136,55 128,62" fill={secondary} />
      {/* ★ 胸から前方へ長く伸びる超巨大胸角 (LONG HORN) ＆ オレンジ毛 ★ */}
      <path d="M125 110 Q122 35, 130 8 Q138 35, 135 110 Z" fill={secondary} />
      {!silhouette && (
        <path d="M124 45 Q125 75, 126 95" stroke="#f97316" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.9" />
      )}
      {!silhouette && (
        <g fill="#ef4444" stroke="#0f172a" strokeWidth="1.5">
          <circle cx="118" cy="100" r="3.5" />
          <circle cx="142" cy="100" r="3.5" />
        </g>
      )}
    </g>
  );
}

/** 3. three-horn：コーカサス・アトラス型（左右の湾曲長角＋頭角の合計3〜5本角） */
function ThreeHornBeetleSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <g stroke={secondary} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M85 130 Q45 115, 25 85 L15 95" />
        <path d="M175 130 Q215 115, 235 85 L245 95" />
        <path d="M80 155 Q45 155, 28 145 L20 155" />
        <path d="M180 155 Q215 155, 232 145 L240 155" />
        <path d="M85 180 Q55 195, 42 225 L32 230" />
        <path d="M175 180 Q205 195, 218 225 L228 230" />
      </g>
      <ellipse cx="130" cy="165" rx="56" ry="48" fill={primary} />
      <line x1="130" y1="120" x2="130" y2="213" stroke={secondary} strokeWidth="3" />
      <path d="M86 126 C86 92, 174 92, 174 126 Z" fill={secondary} />
      <circle cx="130" cy="100" r="18" fill={primary} />
      {/* ★ 左右の鋭い湾曲胸角 ★ */}
      <path d="M96 102 C70 65, 82 25, 108 18 C95 35, 102 70, 110 98 Z" fill={secondary} />
      <path d="M164 102 C190 65, 178 25, 152 18 C165 35, 158 70, 150 98 Z" fill={secondary} />
      {/* ★ 中央の長い頭角 ★ */}
      <path d="M125 96 Q122 45, 130 12 Q138 45, 135 96 Z" fill={secondary} />
      <polygon points="126,45 134,48 128,55" fill={secondary} />
      {!silhouette && (
        <g fill="#facc15" stroke="#0f172a" strokeWidth="1.5">
          <circle cx="118" cy="98" r="3.5" />
          <circle cx="142" cy="98" r="3.5" />
        </g>
      )}
    </g>
  );
}

/** 4. heavy-beetle：ゾウカブト・ゴライアス型（重戦車ボディ＆模様） */
function HeavyBeetleSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <g stroke={secondary} strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M78 135 Q40 120, 22 95 L15 105" />
        <path d="M182 135 Q220 120, 238 95 L245 105" />
        <path d="M75 160 Q38 160, 24 150 L16 160" />
        <path d="M185 160 Q222 160, 236 150 L244 160" />
        <path d="M78 185 Q48 200, 38 225 L28 230" />
        <path d="M182 185 Q212 200, 222 225 L232 230" />
      </g>
      {/* 重戦車級の極太ボディ */}
      <ellipse cx="130" cy="165" rx="64" ry="50" fill={primary} />
      <line x1="130" y1="120" x2="130" y2="215" stroke={secondary} strokeWidth="3.5" />
      {/* ゴライアスの白黒ストライプまたはゾウカブトの毛並み */}
      {!silhouette && (
        <g fill={accent} opacity="0.8" stroke="none">
          <path d="M90 135 Q110 170, 95 205 Q85 170, 90 135 Z" />
          <path d="M170 135 Q150 170, 165 205 Q175 170, 170 135 Z" />
        </g>
      )}
      <path d="M80 125 C80 88, 180 88, 180 125 Z" fill={secondary} />
      <circle cx="130" cy="98" r="22" fill={secondary} />
      {/* ゾウカブトの前方二叉シャベル角 */}
      <path d="M124 94 L120 45 L106 32 L114 26 L128 42 L132 42 L146 26 L154 32 L140 45 L136 94 Z" fill={secondary} />
      {!silhouette && (
        <g fill="#ef4444" stroke="#0f172a" strokeWidth="1.5">
          <circle cx="116" cy="98" r="4" />
          <circle cx="144" cy="98" r="4" />
        </g>
      )}
    </g>
  );
}

/** 5. o-jaw：オオクワガタ・パラワン型（極太内湾曲大アゴ＋内歯） */
function OJawStagSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <g stroke={secondary} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M85 130 Q45 115, 25 85 L15 95" />
        <path d="M175 130 Q215 115, 235 85 L245 95" />
        <path d="M80 155 Q45 155, 28 145 L20 155" />
        <path d="M180 155 Q215 155, 232 145 L240 155" />
        <path d="M85 180 Q55 195, 42 225 L32 230" />
        <path d="M175 180 Q205 195, 218 225 L228 230" />
      </g>
      <ellipse cx="130" cy="165" rx="55" ry="48" fill={primary} />
      <line x1="130" y1="120" x2="130" y2="213" stroke={secondary} strokeWidth="3" />
      <rect x="85" y="105" width="90" height="25" rx="6" fill={secondary} />
      {/* 幅広いクワガタ頭部 */}
      <rect x="92" y="80" width="76" height="30" rx="8" fill={secondary} />
      {/* 触角 */}
      <path d="M96 82 L82 72 L72 74" fill="none" stroke={secondary} strokeWidth="3" />
      <path d="M164 82 L178 72 L188 74" fill="none" stroke={secondary} strokeWidth="3" />
      {/* ★ 太く内側に丸く湾曲する大アゴ (O-JAW) ＆ 内歯 ★ */}
      <path d="M102 85 C82 55, 82 22, 118 18 C102 32, 105 58, 116 85 Z" fill={secondary} />
      <polygon points="98,42 114,48 104,56" fill={secondary} />
      <path d="M158 85 C178 55, 178 22, 142 18 C158 32, 155 58, 144 85 Z" fill={secondary} />
      <polygon points="162,42 146,48 156,56" fill={secondary} />
      {!silhouette && (
        <g fill="#facc15" stroke="#0f172a" strokeWidth="1.5">
          <circle cx="100" cy="94" r="3.5" />
          <circle cx="160" cy="94" r="3.5" />
        </g>
      )}
    </g>
  );
}

/** 6. long-jaw：ギラファ・オウゴンオニ型（超ロングギザギザ大アゴ） */
function LongJawStagSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <g stroke={secondary} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M85 130 Q45 115, 25 85 L15 95" />
        <path d="M175 130 Q215 115, 235 85 L245 95" />
        <path d="M80 155 Q45 155, 28 145 L20 155" />
        <path d="M180 155 Q215 155, 232 145 L240 155" />
        <path d="M85 180 Q55 195, 42 225 L32 230" />
        <path d="M175 180 Q205 195, 218 225 L228 230" />
      </g>
      <ellipse cx="130" cy="165" rx="52" ry="48" fill={primary} />
      <line x1="130" y1="120" x2="130" y2="213" stroke={secondary} strokeWidth="3" />
      <rect x="88" y="105" width="84" height="24" rx="6" fill={secondary} />
      <rect x="94" y="80" width="72" height="28" rx="8" fill={secondary} />
      {/* ★ 前方へ非常に長く伸びる大アゴ (LONG JAW) ＆ ギザギザ内歯 ★ */}
      <path d="M104 82 L76 10 L88 8 L114 82 Z" fill={secondary} />
      <polygon points="86,30 96,32 88,38" fill={secondary} />
      <polygon points="90,46 100,48 92,54" fill={secondary} />
      <polygon points="94,62 104,64 96,70" fill={secondary} />
      <path d="M156 82 L184 10 L172 8 L146 82 Z" fill={secondary} />
      <polygon points="174,30 164,32 172,38" fill={secondary} />
      <polygon points="170,46 160,48 168,54" fill={secondary} />
      <polygon points="166,62 156,64 164,70" fill={secondary} />
      {!silhouette && (
        <g fill="#facc15" stroke="#0f172a" strokeWidth="1.5">
          <circle cx="102" cy="94" r="3.5" />
          <circle cx="158" cy="94" r="3.5" />
        </g>
      )}
    </g>
  );
}

/** 7. curved-jaw：ノコギリ・ニジイロ型（水牛型湾曲アゴ） */
function CurvedJawStagSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <g stroke={secondary} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M85 130 Q45 115, 25 85 L15 95" />
        <path d="M175 130 Q215 115, 235 85 L245 95" />
        <path d="M80 155 Q45 155, 28 145 L20 155" />
        <path d="M180 155 Q215 155, 232 145 L240 155" />
        <path d="M85 180 Q55 195, 42 225 L32 230" />
        <path d="M175 180 Q205 195, 218 225 L228 230" />
      </g>
      {/* 虹色・赤褐色ボディ */}
      <ellipse cx="130" cy="165" rx="54" ry="48" fill={primary} />
      <line x1="130" y1="120" x2="130" y2="213" stroke={secondary} strokeWidth="3" />
      {!silhouette && (
        <ellipse cx="130" cy="165" rx="36" ry="32" fill={accent} opacity="0.3" stroke="none" />
      )}
      <rect x="88" y="105" width="84" height="24" rx="6" fill={secondary} />
      <rect x="94" y="80" width="72" height="28" rx="8" fill={secondary} />
      {/* ★ 水牛の角のように大きく湾曲する大アゴ ★ */}
      <path d="M102 85 C70 58, 80 16, 122 12 C96 22, 94 56, 114 85 Z" fill={secondary} />
      <path d="M158 85 C190 58, 180 16, 138 12 C164 22, 166 56, 146 85 Z" fill={secondary} />
      {!silhouette && (
        <g fill="#ef4444" stroke="#0f172a" strokeWidth="1.5">
          <circle cx="102" cy="94" r="3.5" />
          <circle cx="158" cy="94" r="3.5" />
        </g>
      )}
    </g>
  );
}

/** 8. crown-jaw：ミヤマクワガタ型（頭部王冠突起＋大アゴ＋微毛） */
function CrownJawStagSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <g stroke={secondary} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M85 130 Q45 115, 25 85 L15 95" />
        <path d="M175 130 Q215 115, 235 85 L245 95" />
        <path d="M80 155 Q45 155, 28 145 L20 155" />
        <path d="M180 155 Q215 155, 232 145 L240 155" />
        <path d="M85 180 Q55 195, 42 225 L32 230" />
        <path d="M175 180 Q205 195, 218 225 L228 230" />
      </g>
      <ellipse cx="130" cy="165" rx="54" ry="48" fill={primary} />
      <line x1="130" y1="120" x2="130" y2="213" stroke={secondary} strokeWidth="3" />
      <rect x="88" y="105" width="84" height="24" rx="6" fill={secondary} />
      {/* ★ ミヤマ特有の王冠突起（頭の後ろの耳状突起） ★ */}
      <polygon points="90,105 82,78 108,82 130,86 152,82 178,78 170,105" fill={secondary} />
      <rect x="96" y="78" width="68" height="26" rx="6" fill={primary} />
      {/* 大アゴ */}
      <path d="M104 80 C80 50, 90 20, 116 18 C102 30, 102 55, 114 80 Z" fill={secondary} />
      <path d="M156 80 C180 50, 170 20, 144 18 C158 30, 158 55, 146 80 Z" fill={secondary} />
      {!silhouette && (
        <g fill="#facc15" stroke="#0f172a" strokeWidth="1.5">
          <circle cx="100" cy="92" r="3.5" />
          <circle cx="160" cy="92" r="3.5" />
        </g>
      )}
    </g>
  );
}

/** 9. mantis：カマキリ型（逆三角形頭＋巨大な2本カマ） */
function MantisSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 4本の中後脚 */}
      <g stroke={secondary} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M110 145 Q70 160, 45 205" />
        <path d="M150 145 Q190 160, 215 205" />
        <path d="M115 175 Q80 200, 60 235" />
        <path d="M145 175 Q180 200, 200 235" />
      </g>
      {/* 細長い胸・腹部と翅 */}
      <ellipse cx="130" cy="180" rx="34" ry="45" fill={primary} />
      <path d="M124 100 L122 145 L138 145 L136 100 Z" fill={secondary} />
      {/* ★ 2本の巨大な捕獲カマ (RAPTORIAL FORELEGS) ★ */}
      <g fill={secondary}>
        {/* 左カマ（画面向かって左） */}
        <path d="M122 105 L85 85 L70 120 L80 135 L90 105 Z" />
        <polygon points="70,120 55,100 68,110" fill={accent} />
        {/* 右カマ（画面向かって右） */}
        <path d="M138 105 L175 85 L190 120 L180 135 L170 105 Z" />
        <polygon points="190,120 205,100 192,110" fill={accent} />
      </g>
      {/* 逆三角形の頭部 */}
      <polygon points="110,65 150,65 130,95" fill={primary} />
      {/* 長い触角 */}
      <line x1="122" y1="65" x2="105" y2="25" stroke={secondary} strokeWidth="2.5" />
      <line x1="138" y1="65" x2="155" y2="25" stroke={secondary} strokeWidth="2.5" />
      {/* 巨大な複眼 */}
      {!silhouette && (
        <g fill="#22c55e" stroke="#0f172a" strokeWidth="2">
          <circle cx="112" cy="68" r="8" />
          <circle cx="148" cy="68" r="8" />
          <circle cx="112" cy="68" r="3" fill="#0f172a" stroke="none" />
          <circle cx="148" cy="68" r="3" fill="#0f172a" stroke="none" />
        </g>
      )}
    </g>
  );
}

/** 10. hornet：スズメバチ型（縞模様腹部＋毒針＋高速翅） */
function HornetSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 透明な4枚翅 */}
      <g fill="#fef08a" opacity="0.65" stroke={outline} strokeWidth="2">
        <path d="M115 105 C70 55, 30 50, 20 70 C40 95, 80 110, 115 110 Z" />
        <path d="M145 105 C190 55, 230 50, 240 70 C220 95, 180 110, 145 110 Z" />
        <path d="M115 115 C75 105, 45 115, 40 130 C65 140, 95 135, 115 120 Z" />
        <path d="M145 115 C185 105, 215 115, 220 130 C195 140, 165 135, 145 120 Z" />
      </g>
      {/* 脚 */}
      <g stroke={secondary} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M110 120 Q80 140, 65 170" />
        <path d="M150 120 Q180 140, 195 170" />
      </g>
      {/* ★ 黄黒のしま模様腹部 ＆ 毒針 ★ */}
      <ellipse cx="130" cy="165" rx="38" ry="46" fill={primary} />
      {!silhouette && (
        <g fill="#0f172a" stroke="none">
          <ellipse cx="130" cy="142" rx="34" ry="7" />
          <ellipse cx="130" cy="162" rx="37" ry="8" />
          <ellipse cx="130" cy="182" rx="33" ry="8" />
        </g>
      )}
      {/* 鋭い毒針 */}
      <polygon points="126,208 134,208 130,230" fill="#0f172a" />
      {/* 胸部 */}
      <circle cx="130" cy="112" r="22" fill="#0f172a" />
      {/* 頭部 */}
      <circle cx="130" cy="74" r="22" fill={primary} />
      {/* 触角 */}
      <path d="M124 60 L112 40 L104 44" fill="none" stroke="#0f172a" strokeWidth="3" />
      <path d="M136 60 L148 40 L156 44" fill="none" stroke="#0f172a" strokeWidth="3" />
      {/* 三日月型の黒い複眼 */}
      {!silhouette && (
        <g fill="#0f172a">
          <path d="M116 66 C112 72, 112 80, 118 84 C115 80, 115 72, 116 66 Z" />
          <path d="M144 66 C148 72, 148 80, 142 84 C145 80, 145 72, 144 66 Z" />
        </g>
      )}
    </g>
  );
}

/** 11. aquatic：タガメ・ゲンゴロウ型（水生流線型ボディ＋捕獲脚・遊泳脚） */
function AquaticBugSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* オール状の毛深い遊泳脚 */}
      <g stroke={secondary} strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M90 170 Q55 195, 30 220" />
        <path d="M170 170 Q205 195, 230 220" />
      </g>
      {/* 流線型ボディ */}
      <ellipse cx="130" cy="155" rx="54" ry="50" fill={primary} />
      <line x1="130" y1="108" x2="130" y2="204" stroke={secondary} strokeWidth="3" />
      {/* 呼吸管（タガメ） */}
      <rect x="126" y="202" width="8" height="22" rx="3" fill={secondary} />
      {/* 前胸背板 */}
      <path d="M88 116 C88 88, 172 88, 172 116 Z" fill={secondary} />
      {/* ★ タガメの強力な捕獲前足 ★ */}
      <path d="M96 95 C65 80, 55 50, 75 40 C65 60, 80 75, 105 85 Z" fill={secondary} />
      <path d="M164 95 C195 80, 205 50, 185 40 C195 60, 180 75, 155 85 Z" fill={secondary} />
      <circle cx="130" cy="85" r="16" fill={primary} />
      {!silhouette && (
        <g fill="#38bdf8" stroke="#0f172a" strokeWidth="1.5">
          <circle cx="120" cy="84" r="4" />
          <circle cx="140" cy="84" r="4" />
        </g>
      )}
    </g>
  );
}

/** 12. ladybug-jewel：テントウムシ・タマムシ・プラチナコガネ型（丸殻・星・鏡面反射） */
function LadybugJewelSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 脚 */}
      <g stroke={secondary} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M85 130 Q55 115, 38 98" />
        <path d="M175 130 Q205 115, 222 98" />
        <path d="M80 155 Q50 155, 32 150" />
        <path d="M180 155 Q210 155, 228 150" />
        <path d="M85 180 Q58 200, 48 220" />
        <path d="M175 180 Q202 200, 212 220" />
      </g>
      {/* まあるい甲殻 */}
      <ellipse cx="130" cy="155" rx="60" ry="54" fill={primary} />
      <line x1="130" y1="104" x2="130" y2="208" stroke="#0f172a" strokeWidth="3.5" />
      {/* ナナホシテントウの7つの星、またはタマムシのストライプ */}
      {!silhouette && (
        <g fill="#0f172a" stroke="none">
          <circle cx="102" cy="135" r="8" />
          <circle cx="158" cy="135" r="8" />
          <circle cx="92" cy="165" r="9" />
          <circle cx="168" cy="165" r="9" />
          <circle cx="108" cy="190" r="7.5" />
          <circle cx="152" cy="190" r="7.5" />
          <circle cx="130" cy="116" r="6" />
        </g>
      )}
      {/* 光沢ハイライト */}
      {!silhouette && (
        <path d="M85 130 Q105 165, 88 185" stroke="#ffffff" strokeWidth="4" fill="none" opacity="0.6" strokeLinecap="round" />
      )}
      {/* 頭部 */}
      <path d="M96 106 C96 80, 164 80, 164 106 Z" fill="#0f172a" />
      {!silhouette && (
        <g fill="#ffffff" stroke="none">
          <circle cx="106" cy="98" r="4" />
          <circle cx="154" cy="98" r="4" />
        </g>
      )}
    </g>
  );
}

/** 13. dragonfly：オニヤンマ・ギンヤンマ型（水平4枚長翅＋複眼＋細長腹） */
function DragonflySvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ★ 水平に広がる4枚の透明網目翅 (DRAGONFLY WINGS) ★ */}
      <g fill="#e0f2fe" opacity="0.75" stroke={outline} strokeWidth="2">
        <path d="M120 95 C75 75, 10 75, 4 90 C15 105, 75 105, 120 100 Z" />
        <path d="M140 95 C185 75, 250 75, 256 90 C245 105, 185 105, 140 100 Z" />
        <path d="M122 104 C80 110, 20 115, 16 128 C30 138, 85 125, 122 110 Z" />
        <path d="M138 104 C180 110, 240 115, 244 128 C230 138, 175 125, 138 110 Z" />
      </g>
      {/* 細長い縞模様の腹部 */}
      <rect x="124" y="110" width="12" height="120" rx="6" fill={primary} />
      {!silhouette && (
        <g fill={secondary} stroke="none">
          <rect x="124" y="130" width="12" height="8" />
          <rect x="124" y="150" width="12" height="8" />
          <rect x="124" y="170" width="12" height="8" />
          <rect x="124" y="190" width="12" height="8" />
          <rect x="124" y="210" width="12" height="8" />
        </g>
      )}
      {/* 胸部 */}
      <ellipse cx="130" cy="100" rx="16" ry="18" fill={secondary} />
      {/* ★ 巨大なエメラルドグリーンの複眼 ★ */}
      <circle cx="120" cy="76" r="14" fill={accent} />
      <circle cx="140" cy="76" r="14" fill={accent} />
      {!silhouette && (
        <g fill="#ffffff" opacity="0.6" stroke="none">
          <circle cx="118" cy="72" r="4" />
          <circle cx="138" cy="72" r="4" />
        </g>
      )}
    </g>
  );
}

/** 14. butterfly：モルフォ・トリバネ・オオムラサキ型（華麗な大羽） */
function ButterflySvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 前翅（左右） */}
      <path d="M125 110 C95 40, 30 15, 15 45 C5 75, 45 120, 120 125 Z" fill={primary} />
      <path d="M135 110 C165 40, 230 15, 245 45 C255 75, 215 120, 140 125 Z" fill={primary} />
      {/* 後翅（左右・尾状突起） */}
      <path d="M125 125 C85 130, 45 155, 60 195 C75 220, 115 195, 125 160 Z" fill={secondary} />
      <path d="M135 125 C175 130, 215 155, 200 195 C185 220, 145 195, 135 160 Z" fill={secondary} />
      {/* 翅の紋様・輝き */}
      {!silhouette && (
        <g fill={accent} opacity="0.75" stroke="none">
          <ellipse cx="80" cy="80" rx="28" ry="16" transform="rotate(-30 80 80)" />
          <ellipse cx="180" cy="80" rx="28" ry="16" transform="rotate(30 180 80)" />
          <circle cx="85" cy="175" r="8" />
          <circle cx="175" cy="175" r="8" />
        </g>
      )}
      {/* チョウの胴体 */}
      <rect x="126" y="90" width="8" height="75" rx="4" fill="#0f172a" />
      {/* 頭部＆ストロー口・触角 */}
      <circle cx="130" cy="85" r="7" fill="#0f172a" />
      <path d="M127 80 Q112 50, 95 42" fill="none" stroke="#0f172a" strokeWidth="2.5" />
      <circle cx="94" cy="42" r="3" fill="#0f172a" />
      <path d="M133 80 Q148 50, 165 42" fill="none" stroke="#0f172a" strokeWidth="2.5" />
      <circle cx="166" cy="42" r="3" fill="#0f172a" />
    </g>
  );
}

/** 15. hopper：トノサマバッタ型（強靭なジャンプ後脚＋バッタ頭） */
function GrasshopperSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 前中脚 */}
      <g stroke={secondary} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M110 145 Q80 165, 65 195" />
        <path d="M135 145 Q165 165, 180 195" />
      </g>
      {/* 翅と胴体 */}
      <path d="M115 110 L95 195 L145 195 L135 110 Z" fill={primary} />
      {/* ★ 巨大な跳躍後脚 (POWERFUL JUMPING LEGS) ★ */}
      <g fill={primary} stroke={outline} strokeWidth="3.5">
        <path d="M105 145 Q75 90, 68 70 Q82 95, 102 155 Z" />
        <path d="M68 70 Q60 135, 45 220" fill="none" stroke={secondary} strokeWidth="4" strokeLinecap="round" />
        <path d="M145 145 Q175 90, 182 70 Q168 95, 148 155 Z" />
        <path d="M182 70 Q190 135, 205 220" fill="none" stroke={secondary} strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* 頭部 */}
      <path d="M112 115 L110 82 L150 82 L148 115 Z" fill={secondary} />
      <line x1="122" y1="82" x2="108" y2="45" stroke={secondary} strokeWidth="2.5" />
      <line x1="138" y1="82" x2="152" y2="45" stroke={secondary} strokeWidth="2.5" />
      {!silhouette && (
        <g fill="#facc15" stroke="#0f172a" strokeWidth="2">
          <ellipse cx="118" cy="92" rx="5" ry="7" />
          <ellipse cx="142" cy="92" rx="5" ry="7" />
        </g>
      )}
    </g>
  );
}

/** 16. cicada：クマゼミ型（透明翅脈羽＋幅広い頭部） */
function CicadaSvg({ primary, secondary, accent, eyeColor, outline, silhouette }: SvgPartProps) {
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <g stroke={secondary} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M90 130 Q60 135, 42 125" />
        <path d="M170 130 Q200 135, 218 125" />
        <path d="M92 150 Q65 170, 50 185" />
        <path d="M168 150 Q195 170, 210 185" />
      </g>
      {/* がっしりした腹部 */}
      <ellipse cx="130" cy="155" rx="42" ry="46" fill="#0f172a" />
      {/* ★ 屋根型に畳まれた大きな透明翅 (CICADA WINGS) ★ */}
      <g fill="#38bdf8" opacity="0.55" stroke={outline} strokeWidth="2.5">
        <path d="M125 105 C75 115, 50 160, 68 215 C85 225, 120 180, 126 135 Z" />
        <path d="M135 105 C185 115, 210 160, 192 215 C175 225, 140 180, 134 135 Z" />
      </g>
      {/* 幅広い頭部 */}
      <path d="M95 108 L90 85 L170 85 L165 108 Z" fill={primary} />
      {/* 左右に離れた大きな複眼 */}
      <circle cx="92" cy="92" r="12" fill={secondary} />
      <circle cx="168" cy="92" r="12" fill={secondary} />
      {!silhouette && (
        <g fill="#ef4444" stroke="none">
          <circle cx="124" cy="88" r="2" />
          <circle cx="130" cy="86" r="2" />
          <circle cx="136" cy="88" r="2" />
        </g>
      )}
    </g>
  );
}

/* ==========================================================================
   怪獣イラストディスパッチャーコンポーネント
   ========================================================================== */
function KaijuSpecificSvgDispatcher({
  resolvedId,
  partProps,
  insectStyle,
}: {
  resolvedId: string;
  partProps: SvgPartProps;
  insectStyle?: InsectVisualStyle;
}) {
  // 🪲 昆虫スタイルの判定（16スタイル）
  if (insectStyle) {
    switch (insectStyle) {
      case 'y-horn':
        return <YHornBeetleSvg {...partProps} />;
      case 'long-horn':
        return <LongHornBeetleSvg {...partProps} />;
      case 'three-horn':
        return <ThreeHornBeetleSvg {...partProps} />;
      case 'heavy-beetle':
        return <HeavyBeetleSvg {...partProps} />;
      case 'o-jaw':
        return <OJawStagSvg {...partProps} />;
      case 'long-jaw':
        return <LongJawStagSvg {...partProps} />;
      case 'curved-jaw':
        return <CurvedJawStagSvg {...partProps} />;
      case 'crown-jaw':
        return <CrownJawStagSvg {...partProps} />;
      case 'mantis':
        return <MantisSvg {...partProps} />;
      case 'hornet':
        return <HornetSvg {...partProps} />;
      case 'aquatic':
        return <AquaticBugSvg {...partProps} />;
      case 'ladybug-jewel':
        return <LadybugJewelSvg {...partProps} />;
      case 'dragonfly':
        return <DragonflySvg {...partProps} />;
      case 'butterfly':
        return <ButterflySvg {...partProps} />;
      case 'hopper':
        return <GrasshopperSvg {...partProps} />;
      case 'cicada':
        return <CicadaSvg {...partProps} />;
    }
  }

  // 🦖 怪獣・鳥山明コラボの判定（No.1〜No.24）
  switch (resolvedId) {
    // 🦖 きょうりゅう
    case 'fire-dino':
      return <MagmaTyrannoSvg {...partProps} />;
    case 'water-dino':
      return <AquaSpinoSvg {...partProps} />;
    case 'thunder-dino':
      return <ThunderRexSvg {...partProps} />;
    case 'nature-dino':
      return <GaiaTriceraSvg {...partProps} />;
    case 'nature-dino-2':
      return <AncientGaiaRexSvg {...partProps} />;

    // 🐉 ドラゴン
    case 'fire-dragon':
      return <BurningDragoSvg {...partProps} />;
    case 'water-dragon':
      return <PoseidonDragoSvg {...partProps} />;
    case 'thunder-dragon':
      return <InazumaDragoSvg {...partProps} />;
    case 'nature-dragon':
      return <EmeraldDragoSvg {...partProps} />;
    case 'fire-dragon-2':
      return <MeteorRexDragoSvg {...partProps} />;

    // 🤖 ロボット
    case 'fire-robot':
      return <BlazeKaiserSvg {...partProps} />;
    case 'water-robot':
      return <HydroMechaOhSvg {...partProps} />;
    case 'thunder-robot':
      return <BoltTitanSvg {...partProps} />;
    case 'nature-robot':
      return <ForestGuardianSvg {...partProps} />;
    case 'water-robot-2':
      return <AbyssPoseidonRoboSvg {...partProps} />;

    // 🦁 ビースト
    case 'fire-beast':
      return <FlameLeoSvg {...partProps} />;
    case 'water-beast':
      return <SplashWolfSvg {...partProps} />;
    case 'thunder-beast':
      return <RaijinTigerSvg {...partProps} />;
    case 'nature-beast':
      return <JungleKongSvg {...partProps} />;
    case 'thunder-beast-2':
      return <GodThunderFenrirSvg {...partProps} />;

    // 💥 鳥山明風コラボ怪獣 ＆ 新追加レジェンド怪獣
    case 'fire-db-tyranno':
      return <SuperTyrannoSvg {...partProps} />;
    case 'water-arale-robo':
      return <CapsulePoppoSvg {...partProps} />;
    case 'thunder-db-dragon':
      return <ScouterDragoSvg {...partProps} />;
    case 'nature-arale-gatchan':
      return <GatchaBeastSvg {...partProps} />;
    case 'fire-goku-beast':
      return <KintoGokuBeastSvg {...partProps} />;
    case 'water-plesio-dino':
      return <BlizzardPlesioSvg {...partProps} />;
    case 'thunder-shogun-robo':
      return <RaijinShogunRoboSvg {...partProps} />;
    case 'nature-crystal-dragon':
      return <CrystalShenronSvg {...partProps} />;

    // ⚡ ポケモン風モンスター 8体
    case 'fire-pkmn-salamander':
      return <SalamandraSvg {...partProps} />;
    case 'fire-pkmn-fox':
      return <HinoKitsuneSvg {...partProps} />;
    case 'water-pkmn-turtle':
      return <AquaKamedonSvg {...partProps} />;
    case 'water-pkmn-dragon':
      return <AquaKairyuSvg {...partProps} />;
    case 'thunder-pkmn-mouse':
      return <BoltChuSvg {...partProps} />;
    case 'thunder-pkmn-gear':
      return <PlasmaGearSvg {...partProps} />;
    case 'nature-pkmn-brachio':
      return <HanaBrachioSvg {...partProps} />;
    case 'nature-pkmn-golem':
      return <ForestGolemSvg {...partProps} />;

    // ⭐ じょうくん大興奮！大人気ポケモン・スーパースター 8体
    case 'fire-pkmn-charizard':
      return <CharizardSvg {...partProps} />;
    case 'fire-pkmn-scorbunny':
      return <ScorbunnySvg {...partProps} />;
    case 'water-pkmn-greninja':
      return <GreninjaSvg {...partProps} />;
    case 'water-pkmn-piplup':
      return <PiplupSvg {...partProps} />;
    case 'thunder-pkmn-lucario':
      return <LucarioSvg {...partProps} />;
    case 'thunder-pkmn-miraidon':
    case 'thunder-pkmn-pikachu':
      return <MiraidonSvg {...partProps} />;
    case 'nature-pkmn-eevee':
      return <EeveeSvg {...partProps} />;
    case 'nature-pkmn-bulbasaur':
      return <BulbasaurSvg {...partProps} />;

    // ⭐ 追加ポケモン・スーパースター 4体
    case 'fire-pkmn-koraidon':
      return <KoraidonSvg {...partProps} />;
    case 'water-pkmn-gyarados':
      return <GyaradosSvg {...partProps} />;
    case 'thunder-pkmn-rayquaza':
      return <RayquazaSvg {...partProps} />;
    case 'nature-pkmn-sprigatito':
      return <SprigatitoSvg {...partProps} />;

    // 🦸 アベンジャーズ・伝説のスーパーヒーロー怪獣 4体
    case 'fire-avengers-ironman':
      return <IronManSvg {...partProps} />;
    case 'water-avengers-captain':
      return <CaptainAmericaSvg {...partProps} />;
    case 'thunder-avengers-thor':
      return <ThorSvg {...partProps} />;
    case 'nature-avengers-spiderman':
      return <SpiderManSvg {...partProps} />;

    // 🦖 王道・伝説の特撮怪獣 8体
    case 'fire-tokusatsu-godzilla':
      return <GodzillaSvg {...partProps} />;
    case 'thunder-tokusatsu-ghidorah':
      return <KingGhidorahSvg {...partProps} />;
    case 'thunder-tokusatsu-mechagodzilla':
      return <MechaGodzillaSvg {...partProps} />;
    case 'nature-tokusatsu-mothra':
      return <MothraSvg {...partProps} />;
    case 'water-tokusatsu-gamera':
      return <GameraSvg {...partProps} />;
    case 'fire-tokusatsu-zetton':
      return <ZettonSvg {...partProps} />;
    case 'water-tokusatsu-baltan':
      return <BaltanSvg {...partProps} />;
    case 'nature-tokusatsu-eleking':
      return <ElekingSvg {...partProps} />;

    // ⚡ 大人気ポケモン・スーパースター第3弾 8体
    case 'thunder-pkmn-mewtwo':
      return <MewtwoSvg {...partProps} />;
    case 'nature-pkmn-gengar':
      return <GengarSvg {...partProps} />;
    case 'water-pkmn-kyogre':
      return <KyogreSvg {...partProps} />;
    case 'fire-pkmn-groudon':
      return <GroudonSvg {...partProps} />;
    case 'water-pkmn-lugia':
      return <LugiaSvg {...partProps} />;
    case 'fire-pkmn-hooh':
      return <HoOhSvg {...partProps} />;
    case 'nature-pkmn-garchomp':
      return <GarchompSvg {...partProps} />;
    case 'thunder-pkmn-arceus':
      return <ArceusSvg {...partProps} />;

    // 😈 ドラクエ風・伝説の4大魔王
    case 'fire-dq-ryuo':
      return <RyuoSvg {...partProps} />;
    case 'water-dq-hargon':
      return <HargonSidohSvg {...partProps} />;
    case 'thunder-dq-dreamb':
      return <DarkDreambSvg {...partProps} />;
    case 'nature-dq-pisaro':
      return <DespisaroSvg {...partProps} />;
    case 'fire-dq-mildrath':
      return <MildrathSvg {...partProps} />;
    case 'water-dq-zoma':
      return <ZomaSvg {...partProps} />;
    case 'thunder-dq-estark':
      return <EstarkSvg {...partProps} />;
    case 'nature-dq-rhapthorne':
      return <RhapthorneSvg {...partProps} />;
    case 'fire-dq-vearn':
      return <ShinVearnSvg {...partProps} />;

    // 🐉 ドラゴンボール・伝説の超戦士
    case 'fire-db-goku':
      return <GokuSvg {...partProps} />;
    case 'thunder-db-vegeta':
      return <VegetaSvg {...partProps} />;
    case 'nature-db-piccolo':
      return <PiccoloSvg {...partProps} />;
    case 'nature-db-broly':
      return <BrolySvg {...partProps} />;

    // 🍄 スーパーマリオ・キノコ王国の英雄
    case 'fire-mario-mario':
      return <MarioSvg {...partProps} />;
    case 'thunder-mario-luigi':
      return <LuigiSvg {...partProps} />;
    case 'fire-mario-bowser':
      return <BowserSvg {...partProps} />;
    case 'nature-mario-yoshi':
      return <YoshiSvg {...partProps} />;

    // ⛏️ マインクラフト・無限世界の冒険者＆魔獣
    case 'water-mc-steve':
      return <SteveSvg {...partProps} />;
    case 'nature-mc-creeper':
      return <CreeperSvg {...partProps} />;
    case 'thunder-mc-enderman':
      return <EndermanSvg {...partProps} />;
    case 'water-mc-enderdragon':
      return <EnderDragonSvg {...partProps} />;

    // ⚔️ 鬼滅の刃・鬼殺隊と柱たち
    case 'water-kmt-tanjiro':
      return <TanjiroSvg {...partProps} />;
    case 'fire-kmt-nezuko':
      return <NezukoSvg {...partProps} />;
    case 'thunder-kmt-zenitsu':
      return <ZenitsuSvg {...partProps} />;
    case 'nature-kmt-inosuke':
      return <InosukeSvg {...partProps} />;
    case 'fire-kmt-rengoku':
      return <RengokuSvg {...partProps} />;
    case 'water-kmt-giyu':
      return <GiyuSvg {...partProps} />;
    case 'nature-kmt-shinobu':
      return <ShinobuSvg {...partProps} />;
    case 'thunder-kmt-tengen':
      return <TengenSvg {...partProps} />;

    // ⚡ ポケモン・伝説と究極の激闘
    case 'fire-pkmn-cinderace':
      return <CinderaceSvg {...partProps} />;
    case 'water-pkmn-blastoise':
      return <BlastoiseSvg {...partProps} />;
    case 'thunder-pkmn-dialga':
      return <DialgaSvg {...partProps} />;
    case 'nature-pkmn-zacian':
      return <ZacianSvg {...partProps} />;

    // ⚔️ 鬼滅の刃・追加キャラクター（神祖・上弦の鬼・柱たち）
    case 'fire-kmt-yoriichi':
      return <YoriichiSvg {...partProps} />;
    case 'water-kmt-muzan':
      return <MuzanSvg {...partProps} />;
    case 'thunder-kmt-akaza':
      return <AkazaSvg {...partProps} />;
    case 'nature-kmt-kokushibo':
      return <KokushiboSvg {...partProps} />;
    case 'thunder-kmt-doma':
      return <DomaSvg {...partProps} />;
    case 'water-kmt-muichiro':
      return <MuichiroSvg {...partProps} />;
    case 'fire-kmt-mitsuri':
      return <MitsuriSvg {...partProps} />;
    case 'nature-kmt-sanemi':
      return <SanemiSvg {...partProps} />;

    // ⚡ ポケモン・超電撃＆神話オールスターズ
    case 'thunder-pkmn-electivire':
      return <ElectivireSvg {...partProps} />;
    case 'fire-pkmn-magmortar':
      return <MagmortarSvg {...partProps} />;
    case 'fire-pkmn-ceruledge':
      return <CeruledgeSvg {...partProps} />;
    case 'water-pkmn-palkia':
      return <PalkiaSvg {...partProps} />;
    case 'water-pkmn-suicune':
      return <SuicuneSvg {...partProps} />;
    case 'thunder-pkmn-metagross':
      return <MetagrossSvg {...partProps} />;
    case 'nature-pkmn-tyranitar':
      return <TyranitarSvg {...partProps} />;
    case 'nature-pkmn-giratina':
      return <GiratinaSvg {...partProps} />;

    // 🐾 パウ・パトロール・レスキューチーム
    case 'water-paw-chase':
      return <ChaseSvg {...partProps} />;
    case 'fire-paw-marshall':
      return <MarshallSvg {...partProps} />;
    case 'thunder-paw-rubble':
      return <RubbleSvg {...partProps} />;
    case 'nature-paw-skye':
      return <SkyeSvg {...partProps} />;

    // 🏴‍☠️ ONE PIECE（ワンピース）・麦わらの一味10人＋エース＆シャンクス
    case 'fire-op-luffy':
      return <LuffySvg {...partProps} />;
    case 'nature-op-zoro':
      return <ZoroSvg {...partProps} />;
    case 'thunder-op-nami':
      return <NamiSvg {...partProps} />;
    case 'nature-op-usopp':
      return <UsoppSvg {...partProps} />;
    case 'fire-op-sanji':
      return <SanjiSvg {...partProps} />;
    case 'nature-op-chopper':
      return <ChopperSvg {...partProps} />;
    case 'water-op-robin':
      return <RobinSvg {...partProps} />;
    case 'thunder-op-franky':
      return <FrankySvg {...partProps} />;
    case 'water-op-brook':
      return <BrookSvg {...partProps} />;
    case 'water-op-jinbe':
      return <JinbeSvg {...partProps} />;
    case 'fire-op-ace':
      return <AceSvg {...partProps} />;
    case 'thunder-op-shanks':
      return <ShanksSvg {...partProps} />;

    default: {
      const dbExtended = renderDragonBallExtendedSvg(resolvedId, partProps);
      if (dbExtended) return dbExtended;
      const pkmn32Extended = renderPokemon32ExtendedSvg(resolvedId, partProps);
      if (pkmn32Extended) return pkmn32Extended;
      const kaiju40Extended = renderKaiju40ExtendedSvg(resolvedId, partProps);
      if (kaiju40Extended) return kaiju40Extended;
      const soccer32Extended = renderSoccer32ExtendedSvg(resolvedId, partProps);
      if (soccer32Extended) return soccer32Extended;
      if (resolvedId.includes('kabuto')) return <YHornBeetleSvg {...partProps} />;
      if (resolvedId.includes('kuwagata')) return <OJawStagSvg {...partProps} />;
      if (resolvedId.includes('hunter')) return <MantisSvg {...partProps} />;
      if (resolvedId.includes('flier')) return <DragonflySvg {...partProps} />;
      if (resolvedId.includes('dino')) return <MagmaTyrannoSvg {...partProps} />;
      if (resolvedId.includes('dragon')) return <BurningDragoSvg {...partProps} />;
      if (resolvedId.includes('robot')) return <BlazeKaiserSvg {...partProps} />;
      return <FlameLeoSvg {...partProps} />;
    }
  }
}

/**
 * 属性×タイプ＋怪獣ID＋進化段階に応じた完全個別怪獣SVGイラスト
 */
export function KaijuSvgIllustration({
  element,
  type,
  kaijuId,
  category,
  insectStyle,
  realColors,
  silhouette = false,
  isAttacking = false,
  isFloating = false,
  evolutionStage = 2,
  isDamaged = false,
  flipHorizontal = false,
  className = 'w-full h-full',
}: KaijuArtProps) {
  const elMeta = getElementMeta(element);

  const primary = silhouette
    ? '#475569'
    : realColors?.primary ?? elMeta.primaryHex;
  const secondary = silhouette
    ? '#64748b'
    : realColors?.secondary ?? elMeta.secondaryHex;
  const accent = silhouette
    ? '#94a3b8'
    : realColors?.accent ?? elMeta.accentHex;
  const eyeColor = silhouette ? '#cbd5e1' : '#fef08a';
  const outline = silhouette ? '#cbd5e1' : '#ffffff';

  const resolvedId = kaijuId || `${element}-${type}`;

  const stageScaleClass =
    evolutionStage === 1
      ? 'scale-90'
      : evolutionStage === 3
      ? 'scale-105'
      : 'scale-100';

  const partProps: SvgPartProps = {
    primary,
    secondary,
    accent,
    eyeColor,
    outline,
    silhouette,
  };

  return (
    <div
      className={`relative flex items-center justify-center select-none ${
        isDamaged ? 'animate-damage-shake' : ''
      } ${className}`}
    >
      {/* 背面の属性エネルギー陣（blur-xlを使わずソフトなradial-gradientのみで描画しスマホGPU発熱を防止） */}
      {!silhouette && (
        <div
          className={`absolute inset-0 rounded-full pointer-events-none transition-transform duration-300 ${
            isAttacking
              ? 'scale-115 opacity-95'
              : evolutionStage === 3
              ? 'scale-105 opacity-85'
              : 'scale-100 opacity-55'
          }`}
          style={{
            background:
              evolutionStage === 3
                ? `radial-gradient(circle, rgba(254,240,138,0.65) 0%, ${accent}66 35%, ${primary}33 58%, transparent 72%)`
                : `radial-gradient(circle, ${accent}55 0%, ${primary}33 48%, transparent 70%)`,
          }}
        />
      )}

      <div
        className={`w-full h-full flex items-center justify-center ${flipHorizontal ? 'scale-x-[-1]' : ''}`}
      >
        <svg
          viewBox="0 0 260 260"
          className={`w-full h-full relative z-10 transition-transform duration-200 ${stageScaleClass} ${
            isAttacking ? 'scale-110 animate-float' : isFloating ? 'animate-float' : ''
          } ${silhouette ? 'opacity-85' : ''}`}
        >
          {/* Stage 2 & 3 共通の属性エフェクト背景リング */}
          {!silhouette && evolutionStage >= 2 && (
            <g opacity={evolutionStage === 3 ? '0.85' : '0.45'}>
              <circle
                cx="130"
                cy="135"
                r="96"
                fill="none"
                stroke={evolutionStage === 3 ? '#facc15' : accent}
                strokeWidth={evolutionStage === 3 ? '4' : '3'}
                strokeDasharray="12 8"
              />
              <circle
                cx="130"
                cy="135"
                r="82"
                fill="none"
                stroke={secondary}
                strokeWidth="2"
              />
            </g>
          )}

          {/* Stage 3（究極キング期）：黄金のゴッドオーラ＆多重魔法陣 */}
          {!silhouette && evolutionStage === 3 && (
            <g opacity="0.9">
              <circle
                cx="130"
                cy="135"
                r="112"
                fill="none"
                stroke="#fef08a"
                strokeWidth="3.5"
                strokeDasharray="6 10"
              />
              {/* 黄金の後光スターバースト */}
              <polygon
                points="130,10 144,45 180,22 162,58 205,52 175,82 218,95 178,112 130,135 82,112 42,95 85,82 55,52 98,58 80,22 116,45"
                fill="rgba(250, 204, 21, 0.22)"
                stroke="#facc15"
                strokeWidth="2"
              />
            </g>
          )}

          {/* 各怪獣専用のグラフィックを描画 */}
          <KaijuSpecificSvgDispatcher resolvedId={resolvedId} partProps={partProps} insectStyle={insectStyle} />

          {/* Stage 1（キッズ期）：頭上の可愛いキラキラ星 */}
          {!silhouette && evolutionStage === 1 && (
            <g fill="#fef08a" stroke="#f59e0b" strokeWidth="2">
              <circle cx="52" cy="48" r="6" />
              <circle cx="208" cy="48" r="6" />
              <circle cx="130" cy="22" r="7" fill="#4ade80" stroke="#ffffff" />
            </g>
          )}

          {/* Stage 3（究極キング期）：黄金のキングクラウン（王冠）＆覚醒スパーク */}
          {!silhouette && evolutionStage === 3 && (
            <g>
              <polygon
                points="92,42 100,12 116,28 130,6 144,28 160,12 168,42"
                fill="#facc15"
                stroke="#ffffff"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <rect
                x="92"
                y="38"
                width="76"
                height="9"
                rx="3"
                fill="#eab308"
                stroke="#ffffff"
                strokeWidth="2.5"
              />
              <circle cx="130" cy="30" r="5.5" fill="#ef4444" stroke="#ffffff" strokeWidth="1.8" />
              <circle cx="109" cy="33" r="4" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx="151" cy="33" r="4" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />

              <g stroke="#fef08a" strokeWidth="3.5" fill="#facc15">
                <polygon points="24,68 42,52 34,76 48,78 26,96 32,76" />
                <polygon points="236,68 218,52 226,76 212,78 234,96 228,76" />
                <circle cx="38" cy="185" r="5" />
                <circle cx="222" cy="185" r="5" />
              </g>
            </g>
          )}

          {/* 必殺技発動中の稲妻＆キラキラエフェクト */}
          {!silhouette && isAttacking && (
            <g stroke="#ffffff" strokeWidth="4" fill="#fef08a">
              <polygon points="35,45 50,20 62,48 42,60" />
              <polygon points="215,40 235,18 228,52 205,48" />
              <polygon points="25,195 48,180 40,212" />
              <polygon points="225,190 245,210 212,215" />
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
