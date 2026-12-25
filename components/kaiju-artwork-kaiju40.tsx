'use client';

import React from 'react';

export interface Kaiju40SvgPartProps {
  primary: string;
  secondary: string;
  accent: string;
  eyeColor: string;
  outline: string;
  silhouette: boolean;
}

/* ==========================================================================
   🔥 ほのお系 10体
   ========================================================================== */

/** ラドン */
function RodanSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const red = silhouette ? primary : '#dc2626';
  const dark = silhouette ? secondary : '#7f1d1d';
  const gold = silhouette ? accent : '#facc15';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="104,132 18,74 34,138 96,158" fill={red} />
      <polygon points="156,132 242,74 226,138 164,158" fill={red} />
      <polygon points="104,154 68,214 114,202" fill={dark} />
      <polygon points="156,154 192,214 146,202" fill={dark} />
      <ellipse cx="130" cy="148" rx="34" ry="44" fill={dark} />
      <polygon points="108,82 96,42 130,68" fill={dark} />
      <polygon points="152,82 164,42 130,68" fill={dark} />
      <ellipse cx="130" cy="94" rx="26" ry="22" fill={red} />
      <polygon points="116,96 144,96 130,118" fill={gold} />
      <circle cx="118" cy="88" r="4" fill={gold} />
      <circle cx="142" cy="88" r="4" fill={gold} />
    </g>
  );
}

/** デストロイア */
function DestroyahSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const crimson = silhouette ? primary : '#991b1b';
  const dark = silhouette ? secondary : '#450a0a';
  const glow = silhouette ? accent : '#fde047';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="96,120 20,64 36,150 92,164" fill={crimson} />
      <polygon points="164,120 240,64 224,150 168,164" fill={crimson} />
      <ellipse cx="130" cy="166" rx="48" ry="48" fill={dark} />
      <polygon points="114,142 146,142 130,186" fill={glow} />
      <ellipse cx="102" cy="218" rx="18" ry="12" fill={dark} />
      <ellipse cx="158" cy="218" rx="18" ry="12" fill={dark} />
      <polygon points="130,22 120,68 140,68" fill={glow} />
      <polygon points="104,76 74,48 112,86" fill={crimson} />
      <polygon points="156,76 186,48 148,86" fill={crimson} />
      <ellipse cx="130" cy="94" rx="28" ry="24" fill={crimson} />
      <circle cx="118" cy="90" r="4.5" fill={glow} />
      <circle cx="142" cy="90" r="4.5" fill={glow} />
    </g>
  );
}

/** ガイガン */
function GiganSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const green = silhouette ? primary : '#065f46';
  const gold = silhouette ? secondary : '#facc15';
  const red = silhouette ? accent : '#ef4444';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="96,118 42,68 54,132 96,146" fill={gold} />
      <polygon points="164,118 218,68 206,132 164,146" fill={gold} />
      <path d="M90 124 L42 174 L68 182 L104 140 Z" fill="#94a3b8" />
      <path d="M170 124 L218 174 L192 182 L156 140 Z" fill="#94a3b8" />
      <ellipse cx="130" cy="166" rx="38" ry="48" fill={green} />
      {/* 胸の回転ノコギリ */}
      <rect x="120" y="132" width="20" height="58" rx="4" fill="#cbd5e1" />
      <polygon points="120,144 130,136 140,144 130,152" fill={red} />
      <polygon points="120,164 130,156 140,164 130,172" fill={red} />
      <ellipse cx="108" cy="220" rx="14" ry="10" fill={green} />
      <ellipse cx="152" cy="220" rx="14" ry="10" fill={green} />
      <ellipse cx="130" cy="92" rx="26" ry="24" fill={green} />
      {/* 赤いバイザー */}
      <rect x="108" y="82" width="44" height="10" rx="5" fill={red} />
      <polygon points="120,98 140,98 130,114" fill={gold} />
    </g>
  );
}

/** レッドキング */
function RedKingSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const gold = silhouette ? primary : '#eab308';
  const tan = silhouette ? secondary : '#a16207';
  const cream = silhouette ? accent : '#fef08a';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M162 184 Q224 196, 228 158 Q200 158, 174 172 Z" fill={gold} />
      <ellipse cx="100" cy="218" rx="18" ry="12" fill={gold} />
      <ellipse cx="160" cy="218" rx="18" ry="12" fill={gold} />
      <ellipse cx="130" cy="166" rx="50" ry="48" fill={gold} />
      <ellipse cx="130" cy="168" rx="34" ry="38" fill={cream} />
      <ellipse cx="76" cy="148" rx="16" ry="22" fill={tan} />
      <ellipse cx="184" cy="148" rx="16" ry="22" fill={tan} />
      {/* 小さな頭部とジャバラ首 */}
      <rect x="112" y="96" width="36" height="30" rx="8" fill={tan} />
      <ellipse cx="130" cy="84" rx="22" ry="18" fill={gold} />
      <circle cx="122" cy="82" r="3.5" fill="#0f172a" />
      <circle cx="138" cy="82" r="3.5" fill="#0f172a" />
    </g>
  );
}

/** ゴモラ */
function GomoraSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const brown = silhouette ? primary : '#b45309';
  const cream = silhouette ? secondary : '#fde68a';
  const dark = silhouette ? accent : '#78350f';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M162 184 Q232 200, 230 144 Q198 150, 172 172 Z" fill={brown} />
      <ellipse cx="102" cy="218" rx="18" ry="12" fill={brown} />
      <ellipse cx="158" cy="218" rx="18" ry="12" fill={brown} />
      <ellipse cx="130" cy="166" rx="46" ry="46" fill={brown} />
      <ellipse cx="130" cy="170" rx="30" ry="34" fill={cream} />
      {/* 三日月型の大きなツノ */}
      <path d="M108 78 Q66 56, 76 28 Q94 46, 118 68 Z" fill={cream} />
      <path d="M152 78 Q194 56, 184 28 Q166 46, 142 68 Z" fill={cream} />
      <ellipse cx="130" cy="96" rx="30" ry="24" fill={brown} />
      <polygon points="124,78 136,78 130,58" fill={dark} />
      <circle cx="118" cy="94" r="4" fill="#facc15" />
      <circle cx="142" cy="94" r="4" fill="#facc15" />
    </g>
  );
}

/** ベムスター */
function BemstarSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const dark = silhouette ? primary : '#334155';
  const yellow = silhouette ? secondary : '#facc15';
  const red = silhouette ? accent : '#ef4444';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="94,126 30,86 44,162 94,168" fill={dark} />
      <polygon points="166,126 230,86 216,162 166,168" fill={dark} />
      <ellipse cx="130" cy="160" rx="48" ry="52" fill={dark} />
      {/* おなかの五角形の口 */}
      <polygon points="130,136 158,156 148,188 112,188 102,156" fill={red} />
      <polygon points="130,144 150,158 142,180 118,180 110,158" fill={yellow} />
      <ellipse cx="106" cy="218" rx="16" ry="11" fill={dark} />
      <ellipse cx="154" cy="218" rx="16" ry="11" fill={dark} />
      <ellipse cx="130" cy="92" rx="28" ry="22" fill={dark} />
      <polygon points="118,86 142,86 130,68" fill={yellow} />
      <circle cx="116" cy="94" r="4" fill={yellow} />
      <circle cx="144" cy="94" r="4" fill={yellow} />
    </g>
  );
}

/** パンドン */
function PandonSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const red = silhouette ? primary : '#dc2626';
  const orange = silhouette ? secondary : '#f97316';
  const gold = silhouette ? accent : '#fef08a';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <ellipse cx="130" cy="168" rx="46" ry="46" fill={red} />
      <ellipse cx="130" cy="172" rx="30" ry="34" fill={orange} />
      <ellipse cx="102" cy="218" rx="16" ry="12" fill={red} />
      <ellipse cx="158" cy="218" rx="16" ry="12" fill={red} />
      {/* 2つの頭 */}
      <path d="M110 132 L92 84" stroke={red} strokeWidth="22" strokeLinecap="round" />
      <path d="M150 132 L168 84" stroke={red} strokeWidth="22" strokeLinecap="round" />
      <ellipse cx="88" cy="78" rx="22" ry="18" fill={red} />
      <ellipse cx="172" cy="78" rx="22" ry="18" fill={red} />
      <polygon points="74,80 94,80 84,96" fill={gold} />
      <polygon points="166,80 186,80 176,96" fill={gold} />
      <circle cx="82" cy="72" r="4" fill={gold} />
      <circle cx="178" cy="72" r="4" fill={gold} />
    </g>
  );
}

/** タイラント */
function TyrantSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const teal = silhouette ? primary : '#0f766e';
  const purple = silhouette ? secondary : '#7e22ce';
  const red = silhouette ? accent : '#ef4444';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="94,120 34,90 48,158 94,162" fill={teal} />
      <polygon points="166,120 226,90 212,158 166,162" fill={teal} />
      <ellipse cx="130" cy="166" rx="48" ry="48" fill={teal} />
      {/* ベムスター腹 */}
      <polygon points="130,142 154,160 144,186 116,186 106,160" fill={red} />
      <ellipse cx="78" cy="148" rx="18" ry="16" fill={purple} />
      <ellipse cx="182" cy="148" rx="18" ry="16" fill="#facc15" />
      <ellipse cx="102" cy="218" rx="18" ry="12" fill={purple} />
      <ellipse cx="158" cy="218" rx="18" ry="12" fill={purple} />
      <polygon points="104,76 88,42 118,68" fill="#facc15" />
      <polygon points="156,76 172,42 142,68" fill="#facc15" />
      <ellipse cx="130" cy="94" rx="28" ry="22" fill={purple} />
      <circle cx="118" cy="90" r="4" fill="#facc15" />
      <circle cx="142" cy="90" r="4" fill="#facc15" />
    </g>
  );
}

/** マグマイフリート */
function MagmaIfritSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const magma = silhouette ? primary : '#ea580c';
  const rock = silhouette ? secondary : '#292524';
  const flame = silhouette ? accent : '#fde047';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="130,20 100,72 160,72" fill={flame} />
      <path d="M90 120 Q42 86, 56 144 Q74 162, 102 152 Z" fill={magma} />
      <path d="M170 120 Q218 86, 204 144 Q186 162, 158 152 Z" fill={magma} />
      <ellipse cx="130" cy="166" rx="46" ry="48" fill={rock} />
      <polygon points="130,126 154,166 130,200 106,166" fill={magma} />
      <ellipse cx="104" cy="218" rx="16" ry="12" fill={rock} />
      <ellipse cx="156" cy="218" rx="16" ry="12" fill={rock} />
      <ellipse cx="130" cy="92" rx="28" ry="24" fill={rock} />
      <polygon points="112,92 126,86 122,100" fill={flame} />
      <polygon points="148,92 134,86 138,100" fill={flame} />
    </g>
  );
}

/** メガロン */
function MegalonSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const dark = silhouette ? primary : '#1e293b';
  const gold = silhouette ? secondary : '#f59e0b';
  const red = silhouette ? accent : '#ef4444';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 両手のドリル */}
      <polygon points="94,132 32,148 94,168" fill="#cbd5e1" />
      <polygon points="166,132 228,148 166,168" fill="#cbd5e1" />
      <ellipse cx="130" cy="168" rx="44" ry="46" fill={dark} />
      <ellipse cx="130" cy="170" rx="28" ry="34" fill={gold} />
      <ellipse cx="104" cy="218" rx="16" ry="12" fill={dark} />
      <ellipse cx="156" cy="218" rx="16" ry="12" fill={dark} />
      {/* 頭部の星型ツノ */}
      <polygon points="130,24 114,72 146,72" fill={gold} />
      <polygon points="104,76 74,44 114,88" fill={gold} />
      <polygon points="156,76 186,44 146,88" fill={gold} />
      <ellipse cx="130" cy="96" rx="28" ry="22" fill={dark} />
      <circle cx="118" cy="94" r="5" fill={red} />
      <circle cx="142" cy="94" r="5" fill={red} />
    </g>
  );
}

/* ==========================================================================
   💧 みず系 10体
   ========================================================================== */

/** エビラ */
function EbirahSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const red = silhouette ? primary : '#dc2626';
  const orange = silhouette ? secondary : '#ea580c';
  const yellow = silhouette ? accent : '#fef08a';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <ellipse cx="62" cy="128" rx="28" ry="22" fill={red} />
      <polygon points="36,120 18,108 38,136" fill={orange} />
      <ellipse cx="198" cy="128" rx="24" ry="18" fill={red} />
      <ellipse cx="130" cy="164" rx="44" ry="48" fill={red} />
      <path d="M96 154 H164 M98 176 H162 M104 198 H156" stroke={orange} strokeWidth="5" />
      <ellipse cx="130" cy="96" rx="30" ry="24" fill={red} />
      <line x1="114" y1="74" x2="90" y2="30" stroke={yellow} strokeWidth="3" />
      <line x1="146" y1="74" x2="170" y2="30" stroke={yellow} strokeWidth="3" />
      <circle cx="118" cy="92" r="4.5" fill={yellow} />
      <circle cx="142" cy="92" r="4.5" fill={yellow} />
    </g>
  );
}

/** チタノザウルス */
function TitanosaurusSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const red = silhouette ? primary : '#b91c1c';
  const blue = silhouette ? secondary : '#0284c7';
  const cream = silhouette ? accent : '#fef08a';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 大きな扇の尾びれ */}
      <path d="M162 184 Q226 196, 232 140 Q204 134, 174 166 Z" fill={blue} />
      <ellipse cx="130" cy="168" rx="42" ry="46" fill={red} />
      <ellipse cx="130" cy="172" rx="28" ry="34" fill={cream} />
      <ellipse cx="104" cy="218" rx="16" ry="12" fill={red} />
      <ellipse cx="156" cy="218" rx="16" ry="12" fill={red} />
      <rect x="116" y="88" width="28" height="44" rx="10" fill={red} />
      <polygon points="104,70 130,44 156,70" fill={blue} />
      <ellipse cx="130" cy="82" rx="24" ry="18" fill={red} />
      <circle cx="120" cy="80" r="4" fill={cream} />
      <circle cx="140" cy="80" r="4" fill={cream} />
    </g>
  );
}

/** バイラス */
function VirasSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const teal = silhouette ? primary : '#0891b2';
  const dark = silhouette ? secondary : '#164e63';
  const yellow = silhouette ? accent : '#fde047';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 槍のように尖った頭 */}
      <polygon points="130,18 96,108 164,108" fill={teal} />
      <polygon points="130,36 108,92 152,92" fill={dark} />
      <ellipse cx="130" cy="136" rx="40" ry="38" fill={teal} />
      <circle cx="116" cy="128" r="6" fill={yellow} />
      <circle cx="144" cy="128" r="6" fill={yellow} />
      {/* 触手 */}
      <path d="M98 166 Q68 206, 56 226" stroke={teal} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M118 170 Q106 210, 100 228" stroke={dark} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M142 170 Q154 210, 160 228" stroke={dark} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M162 166 Q192 206, 204 226" stroke={teal} strokeWidth="14" strokeLinecap="round" fill="none" />
    </g>
  );
}

/** ジグラ */
function ZigraSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const navy = silhouette ? primary : '#1e3a8a';
  const silver = silhouette ? secondary : '#cbd5e1';
  const red = silhouette ? accent : '#ef4444';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="94,126 24,102 48,166 96,162" fill={silver} />
      <polygon points="166,126 236,102 212,166 164,162" fill={silver} />
      <polygon points="130,28 112,86 148,86" fill={navy} />
      <ellipse cx="130" cy="158" rx="40" ry="52" fill={navy} />
      <ellipse cx="130" cy="166" rx="26" ry="38" fill={silver} />
      <ellipse cx="130" cy="96" rx="28" ry="24" fill={navy} />
      <circle cx="118" cy="94" r="5" fill={red} />
      <circle cx="142" cy="94" r="5" fill={red} />
    </g>
  );
}

/** タッコング */
function TakkongSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const orange = silhouette ? primary : '#ea580c';
  const yellow = silhouette ? secondary : '#fde047';
  const dark = silhouette ? accent : '#9a3412';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <circle cx="130" cy="144" r="66" fill={orange} />
      <circle cx="96" cy="128" r="10" fill={yellow} />
      <circle cx="164" cy="128" r="10" fill={yellow} />
      <circle cx="106" cy="176" r="12" fill={yellow} />
      <circle cx="154" cy="176" r="12" fill={yellow} />
      <ellipse cx="130" cy="146" rx="24" ry="18" fill={dark} />
      <circle cx="116" cy="108" r="7" fill={yellow} />
      <circle cx="144" cy="108" r="7" fill={yellow} />
      <ellipse cx="96" cy="212" rx="18" ry="12" fill={dark} />
      <ellipse cx="164" cy="212" rx="18" ry="12" fill={dark} />
    </g>
  );
}

/** クラーケン */
function KrakenSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const blue = silhouette ? primary : '#1d4ed8';
  const purple = silhouette ? secondary : '#6d28d9';
  const cyan = silhouette ? accent : '#67e8f9';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M90 156 Q44 176, 36 220" stroke={purple} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M108 166 Q80 202, 74 230" stroke={blue} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M152 166 Q180 202, 186 230" stroke={blue} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M170 156 Q216 176, 224 220" stroke={purple} strokeWidth="14" strokeLinecap="round" fill="none" />
      <ellipse cx="130" cy="104" rx="52" ry="58" fill={blue} />
      <polygon points="84,84 130,42 176,84" fill={purple} />
      <circle cx="110" cy="126" r="9" fill={cyan} />
      <circle cx="150" cy="126" r="9" fill={cyan} />
      <circle cx="110" cy="126" r="4" fill="#0f172a" />
      <circle cx="150" cy="126" r="4" fill="#0f172a" />
    </g>
  );
}

/** リヴァイアサン */
function LeviathanSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const blue = silhouette ? primary : '#0284c7';
  const cyan = silhouette ? secondary : '#38bdf8';
  const gold = silhouette ? accent : '#facc15';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M72 204 Q130 238, 198 188 Q218 148, 182 118" stroke={blue} strokeWidth="28" strokeLinecap="round" fill="none" />
      <ellipse cx="130" cy="166" rx="44" ry="38" fill={cyan} />
      <polygon points="94,76 62,36 112,68" fill={gold} />
      <polygon points="166,76 198,36 148,68" fill={gold} />
      <ellipse cx="130" cy="94" rx="34" ry="26" fill={blue} />
      <circle cx="116" cy="90" r="5" fill={gold} />
      <circle cx="144" cy="90" r="5" fill={gold} />
    </g>
  );
}

/** メガロドン */
function MegalodonSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const slate = silhouette ? primary : '#334155';
  const white = silhouette ? secondary : '#f8fafc';
  const blue = silhouette ? accent : '#0ea5e9';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="130,34 106,96 154,96" fill={slate} />
      <polygon points="88,150 28,176 82,188" fill={slate} />
      <polygon points="172,150 232,176 178,188" fill={slate} />
      <ellipse cx="130" cy="144" rx="56" ry="52" fill={slate} />
      <ellipse cx="130" cy="164" rx="42" ry="30" fill={white} />
      <path d="M98 148 Q130 162, 162 148" fill="none" stroke="#0f172a" strokeWidth="6" />
      <polygon points="108,148 114,158 120,148" fill="#ffffff" stroke="none" />
      <polygon points="124,150 130,160 136,150" fill="#ffffff" stroke="none" />
      <polygon points="140,148 146,158 152,148" fill="#ffffff" stroke="none" />
      <circle cx="106" cy="118" r="5" fill={blue} />
      <circle cx="154" cy="118" r="5" fill={blue} />
    </g>
  );
}

/** ネッシー */
function NessieSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const green = silhouette ? primary : '#0d9488';
  const light = silhouette ? secondary : '#5eead4';
  const blue = silhouette ? accent : '#0284c7';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <ellipse cx="130" cy="196" rx="76" ry="18" fill={blue} opacity="0.5" stroke="none" />
      <ellipse cx="136" cy="176" rx="58" ry="34" fill={green} />
      <ellipse cx="136" cy="184" rx="42" ry="20" fill={light} />
      <path d="M94 156 Q80 100, 108 66" stroke={green} strokeWidth="26" strokeLinecap="round" fill="none" />
      <ellipse cx="114" cy="64" rx="22" ry="16" fill={green} />
      <circle cx="122" cy="60" r="4" fill="#fef08a" />
      <ellipse cx="86" cy="192" rx="20" ry="10" fill={light} />
      <ellipse cx="176" cy="192" rx="20" ry="10" fill={light} />
    </g>
  );
}

/** グレイシアメカ */
function GlacierMechSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const silver = silhouette ? primary : '#cbd5e1';
  const ice = silhouette ? secondary : '#38bdf8';
  const blue = silhouette ? accent : '#0369a1';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="88,118 46,66 72,138" fill={ice} />
      <polygon points="172,118 214,66 188,138" fill={ice} />
      <rect x="86" y="122" width="88" height="78" rx="12" fill={silver} />
      <polygon points="130,136 154,160 130,184 106,160" fill={ice} />
      <rect x="92" y="200" width="28" height="28" rx="6" fill={blue} />
      <rect x="140" y="200" width="28" height="28" rx="6" fill={blue} />
      <rect x="102" y="72" width="56" height="44" rx="10" fill={silver} />
      <rect x="110" y="86" width="40" height="12" rx="4" fill={ice} />
    </g>
  );
}

/* ==========================================================================
   ⚡ かみなり系 10体
   ========================================================================== */

/** キングジョー */
function KingJoeSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const gold = silhouette ? primary : '#eab308';
  const dark = silhouette ? secondary : '#334155';
  const glow = silhouette ? accent : '#38bdf8';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <rect x="64" y="122" width="26" height="62" rx="10" fill={gold} />
      <rect x="170" y="122" width="26" height="62" rx="10" fill={gold} />
      <rect x="86" y="118" width="88" height="74" rx="14" fill={gold} />
      <rect x="102" y="134" width="56" height="40" rx="6" fill={dark} />
      <circle cx="118" cy="154" r="6" fill={glow} />
      <circle cx="142" cy="154" r="6" fill={glow} />
      <rect x="96" y="192" width="28" height="36" rx="8" fill={gold} />
      <rect x="136" y="192" width="28" height="36" rx="8" fill={gold} />
      <rect x="100" y="64" width="60" height="48" rx="14" fill={gold} />
      {/* 頭頂のアンテナ */}
      <line x1="112" y1="64" x2="104" y2="34" stroke={dark} strokeWidth="5" strokeLinecap="round" />
      <line x1="148" y1="64" x2="156" y2="34" stroke={dark} strokeWidth="5" strokeLinecap="round" />
      <circle cx="130" cy="88" r="10" fill="#fef08a" />
    </g>
  );
}

/** エースキラー */
function AceKillerSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const gold = silhouette ? primary : '#f59e0b';
  const red = silhouette ? secondary : '#dc2626';
  const silver = silhouette ? accent : '#f8fafc';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="88,124 44,108 72,158" fill={gold} />
      <polygon points="172,124 216,108 188,158" fill={gold} />
      <polygon points="94,120 166,120 156,196 104,196" fill={gold} />
      <polygon points="130,132 146,160 130,186 114,160" fill={red} />
      <rect x="100" y="196" width="24" height="32" rx="6" fill={gold} />
      <rect x="136" y="196" width="24" height="32" rx="6" fill={gold} />
      <ellipse cx="130" cy="86" rx="26" ry="26" fill={gold} />
      <polygon points="114,62 130,26 146,62" fill={silver} />
      <rect x="112" y="80" width="36" height="10" rx="4" fill={red} />
    </g>
  );
}

/** ネロンガ */
function NerongaSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const green = silhouette ? primary : '#65a30d';
  const yellow = silhouette ? secondary : '#fde047';
  const dark = silhouette ? accent : '#365314';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <ellipse cx="130" cy="168" rx="48" ry="44" fill={green} />
      <ellipse cx="102" cy="218" rx="18" ry="12" fill={dark} />
      <ellipse cx="158" cy="218" rx="18" ry="12" fill={dark} />
      {/* 2本の放電ツノ */}
      <path d="M104 82 L68 38 L112 72 Z" fill={yellow} />
      <path d="M156 82 L192 38 L148 72 Z" fill={yellow} />
      <polygon points="130,36 120,76 140,76" fill={yellow} />
      <ellipse cx="130" cy="96" rx="30" ry="24" fill={green} />
      <circle cx="116" cy="94" r="5" fill={yellow} />
      <circle cx="144" cy="94" r="5" fill={yellow} />
    </g>
  );
}

/** ベムラー */
function BemularSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const blue = silhouette ? primary : '#0284c7';
  const dark = silhouette ? secondary : '#1e3a8a';
  const yellow = silhouette ? accent : '#facc15';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M162 184 Q224 202, 224 148 Q196 154, 174 174 Z" fill={dark} />
      <ellipse cx="130" cy="166" rx="46" ry="48" fill={blue} />
      <polygon points="118,128 130,104 142,128" fill={yellow} />
      <ellipse cx="102" cy="218" rx="18" ry="12" fill={dark} />
      <ellipse cx="158" cy="218" rx="18" ry="12" fill={dark} />
      <ellipse cx="130" cy="92" rx="28" ry="24" fill={blue} />
      <circle cx="118" cy="88" r="5" fill={yellow} />
      <circle cx="142" cy="88" r="5" fill={yellow} />
    </g>
  );
}

/** メトロン星人 */
function MetronSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const red = silhouette ? primary : '#dc2626';
  const blue = silhouette ? secondary : '#2563eb';
  const yellow = silhouette ? accent : '#facc15';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <ellipse cx="130" cy="166" rx="40" ry="50" fill={red} />
      <path d="M98 148 L162 168 M96 178 L164 158" stroke={blue} strokeWidth="8" />
      <ellipse cx="106" cy="220" rx="14" ry="10" fill={blue} />
      <ellipse cx="154" cy="220" rx="14" ry="10" fill={blue} />
      {/* 独特の大きなトサカ頭 */}
      <ellipse cx="130" cy="82" rx="34" ry="38" fill={red} />
      <polygon points="130,34 114,76 146,76" fill={blue} />
      <circle cx="116" cy="88" r="7" fill={yellow} />
      <circle cx="144" cy="88" r="7" fill={yellow} />
    </g>
  );
}

/** ヒッポリト星人 */
function HipporitSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const orange = silhouette ? primary : '#ea580c';
  const brown = silhouette ? secondary : '#78350f';
  const yellow = silhouette ? accent : '#fde047';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <ellipse cx="130" cy="166" rx="46" ry="48" fill={brown} />
      <ellipse cx="130" cy="166" rx="28" ry="34" fill={orange} />
      <ellipse cx="102" cy="218" rx="16" ry="12" fill={brown} />
      <ellipse cx="158" cy="218" rx="16" ry="12" fill={brown} />
      <ellipse cx="130" cy="92" rx="32" ry="28" fill={orange} />
      {/* 長いラッパ状の鼻先 */}
      <polygon points="118,98 142,98 136,128 124,128" fill={yellow} />
      <circle cx="114" cy="84" r="6" fill={yellow} />
      <circle cx="146" cy="84" r="6" fill={yellow} />
    </g>
  );
}

/** ガッツ星人 */
function GutsSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const red = silhouette ? primary : '#ef4444';
  const black = silhouette ? secondary : '#1e293b';
  const yellow = silhouette ? accent : '#facc15';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <ellipse cx="130" cy="166" rx="40" ry="48" fill={black} />
      <polygon points="102,136 158,136 146,184 114,184" fill={red} />
      <ellipse cx="104" cy="220" rx="15" ry="11" fill={black} />
      <ellipse cx="156" cy="220" rx="15" ry="11" fill={black} />
      {/* 大きなクチバシ頭 */}
      <ellipse cx="130" cy="86" rx="36" ry="30" fill={red} />
      <polygon points="114,92 146,92 130,116" fill={black} />
      <circle cx="112" cy="82" r="7" fill={yellow} />
      <circle cx="148" cy="82" r="7" fill={yellow} />
    </g>
  );
}

/** ノヴァアストラ */
function AstraNovaSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const indigo = silhouette ? primary : '#4338ca';
  const cyan = silhouette ? secondary : '#22d3ee';
  const gold = silhouette ? accent : '#fde047';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="94,116 20,62 42,148 96,156" fill={cyan} />
      <polygon points="166,116 240,62 218,148 164,156" fill={cyan} />
      <ellipse cx="130" cy="162" rx="40" ry="48" fill={indigo} />
      <polygon points="130,124 142,148 166,152 146,168 152,192 130,178 108,192 114,168 94,152 118,148" fill={gold} />
      <ellipse cx="130" cy="90" rx="26" ry="22" fill={indigo} />
      <circle cx="118" cy="86" r="4.5" fill={gold} />
      <circle cx="142" cy="86" r="4.5" fill={gold} />
    </g>
  );
}

/** サンダーバード */
function ThunderBirdSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const yellow = silhouette ? primary : '#facc15';
  const blue = silhouette ? secondary : '#1d4ed8';
  const white = silhouette ? accent : '#f8fafc';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="100,124 16,66 44,148 98,154" fill={yellow} />
      <polygon points="160,124 244,66 216,148 162,154" fill={yellow} />
      <polygon points="102,164 68,224 130,204 192,224 158,164" fill={blue} />
      <ellipse cx="130" cy="150" rx="34" ry="42" fill={blue} />
      <ellipse cx="130" cy="152" rx="20" ry="28" fill={white} />
      <ellipse cx="130" cy="92" rx="24" ry="22" fill={blue} />
      <polygon points="116,96 144,96 130,118" fill={yellow} />
      <circle cx="120" cy="86" r="4" fill={yellow} />
      <circle cx="140" cy="86" r="4" fill={yellow} />
    </g>
  );
}

/** ギガオーム */
function GigaOhmSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const slate = silhouette ? primary : '#334155';
  const gold = silhouette ? secondary : '#facc15';
  const cyan = silhouette ? accent : '#38bdf8';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 背面の高圧コイル */}
      <rect x="64" y="64" width="18" height="72" rx="6" fill={cyan} />
      <rect x="178" y="64" width="18" height="72" rx="6" fill={cyan} />
      <circle cx="73" cy="58" r="12" fill={gold} />
      <circle cx="187" cy="58" r="12" fill={gold} />
      <rect x="86" y="122" width="88" height="76" rx="12" fill={slate} />
      <polygon points="136,134 114,162 130,162 122,188 148,156 132,156" fill={gold} />
      <rect x="94" y="198" width="28" height="30" rx="6" fill={slate} />
      <rect x="138" y="198" width="28" height="30" rx="6" fill={slate} />
      <rect x="102" y="72" width="56" height="44" rx="10" fill={slate} />
      <rect x="110" y="86" width="40" height="12" rx="4" fill={gold} />
    </g>
  );
}

/* ==========================================================================
   🌿 しぜん系 10体
   ========================================================================== */

/** ビオランテ */
function BiollanteSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const green = silhouette ? primary : '#15803d';
  const pink = silhouette ? secondary : '#ec4899';
  const core = silhouette ? accent : '#f97316';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M90 144 Q42 124, 34 176" stroke={green} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M170 144 Q218 124, 226 176" stroke={green} strokeWidth="14" strokeLinecap="round" fill="none" />
      {/* 巨大なバラの花びら */}
      <circle cx="130" cy="148" r="62" fill={green} />
      <circle cx="130" cy="148" r="38" fill={pink} />
      <circle cx="130" cy="148" r="18" fill={core} />
      <ellipse cx="130" cy="84" rx="28" ry="22" fill={green} />
      <circle cx="118" cy="80" r="4" fill="#fde047" />
      <circle cx="142" cy="80" r="4" fill="#fde047" />
    </g>
  );
}

/** アンギラス */
function AnguirusSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const brown = silhouette ? primary : '#92400e';
  const spike = silhouette ? secondary : '#fef3c7';
  const tan = silhouette ? accent : '#d97706';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <ellipse cx="130" cy="166" rx="58" ry="44" fill={brown} />
      {/* トゲだらけの甲羅 */}
      <polygon points="88,136 74,104 106,126" fill={spike} />
      <polygon points="116,124 114,88 134,122" fill={spike} />
      <polygon points="144,124 156,88 164,126" fill={spike} />
      <polygon points="168,140 194,116 178,154" fill={spike} />
      <ellipse cx="102" cy="212" rx="18" ry="12" fill={tan} />
      <ellipse cx="158" cy="212" rx="18" ry="12" fill={tan} />
      <ellipse cx="130" cy="154" rx="28" ry="22" fill={tan} />
      <circle cx="118" cy="150" r="4" fill="#0f172a" />
      <circle cx="142" cy="150" r="4" fill="#0f172a" />
    </g>
  );
}

/** バラゴン */
function BaragonSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const brown = silhouette ? primary : '#b45309';
  const cream = silhouette ? secondary : '#fde68a';
  const glow = silhouette ? accent : '#fef08a';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <ellipse cx="130" cy="168" rx="46" ry="44" fill={brown} />
      <ellipse cx="130" cy="172" rx="30" ry="30" fill={cream} />
      <ellipse cx="102" cy="216" rx="16" ry="12" fill={brown} />
      <ellipse cx="158" cy="216" rx="16" ry="12" fill={brown} />
      {/* 大きな耳 */}
      <ellipse cx="88" cy="86" rx="18" ry="30" transform="rotate(-24 88 86)" fill={brown} />
      <ellipse cx="172" cy="86" rx="18" ry="30" transform="rotate(24 172 86)" fill={brown} />
      <ellipse cx="130" cy="98" rx="28" ry="24" fill={brown} />
      <polygon points="122,76 130,44 138,76" fill={glow} />
      <circle cx="118" cy="96" r="4.5" fill="#0f172a" />
      <circle cx="142" cy="96" r="4.5" fill="#0f172a" />
    </g>
  );
}

/** キングコング */
function KingKongSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const fur = silhouette ? primary : '#451a03';
  const skin = silhouette ? secondary : '#78350f';
  const tan = silhouette ? accent : '#d6d3d1';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <ellipse cx="74" cy="154" rx="24" ry="36" fill={fur} />
      <ellipse cx="186" cy="154" rx="24" ry="36" fill={fur} />
      <ellipse cx="130" cy="164" rx="52" ry="50" fill={fur} />
      <ellipse cx="130" cy="166" rx="34" ry="34" fill={skin} />
      <ellipse cx="102" cy="218" rx="18" ry="12" fill={fur} />
      <ellipse cx="158" cy="218" rx="18" ry="12" fill={fur} />
      <ellipse cx="130" cy="92" rx="32" ry="28" fill={fur} />
      <ellipse cx="130" cy="98" rx="22" ry="16" fill={tan} />
      <circle cx="120" cy="90" r="4.5" fill="#0f172a" />
      <circle cx="140" cy="90" r="4.5" fill="#0f172a" />
    </g>
  );
}

/** ピグモン */
function PigmonSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const red = silhouette ? primary : '#ef4444';
  const dark = silhouette ? secondary : '#991b1b';
  const yellow = silhouette ? accent : '#fef08a';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <ellipse cx="130" cy="168" rx="44" ry="48" fill={red} />
      <path d="M98 152 Q72 158, 66 138" stroke={dark} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M162 152 Q188 158, 194 138" stroke={dark} strokeWidth="14" strokeLinecap="round" fill="none" />
      <ellipse cx="106" cy="218" rx="15" ry="11" fill={dark} />
      <ellipse cx="154" cy="218" rx="15" ry="11" fill={dark} />
      <circle cx="130" cy="96" r="32" fill={red} />
      <circle cx="118" cy="90" r="6" fill={yellow} />
      <circle cx="142" cy="90" r="6" fill={yellow} />
      <circle cx="118" cy="90" r="2.5" fill="#0f172a" />
      <circle cx="142" cy="90" r="2.5" fill="#0f172a" />
      <path d="M118 108 Q130 118, 142 108" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** カネゴン */
function KanegonSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const gold = silhouette ? primary : '#eab308';
  const brown = silhouette ? secondary : '#a16207';
  const coin = silhouette ? accent : '#fef08a';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <ellipse cx="130" cy="166" rx="46" ry="48" fill={gold} />
      <circle cx="130" cy="166" r="18" fill={coin} />
      <ellipse cx="104" cy="218" rx="16" ry="12" fill={brown} />
      <ellipse cx="156" cy="218" rx="16" ry="12" fill={brown} />
      {/* 大きなガマグチの口 */}
      <ellipse cx="130" cy="100" rx="38" ry="26" fill={gold} />
      <path d="M98 102 Q130 118, 162 102" fill="none" stroke={brown} strokeWidth="5" />
      {/* 飛び出た目 */}
      <line x1="112" y1="78" x2="104" y2="48" stroke={gold} strokeWidth="10" strokeLinecap="round" />
      <line x1="148" y1="78" x2="156" y2="48" stroke={gold} strokeWidth="10" strokeLinecap="round" />
      <circle cx="104" cy="48" r="10" fill={coin} />
      <circle cx="156" cy="48" r="10" fill={coin} />
      <circle cx="104" cy="48" r="4" fill="#0f172a" />
      <circle cx="156" cy="48" r="4" fill="#0f172a" />
    </g>
  );
}

/** ブースカ */
function BooskaSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const orange = silhouette ? primary : '#f97316';
  const cream = silhouette ? secondary : '#fef3c7';
  const yellow = silhouette ? accent : '#facc15';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <ellipse cx="130" cy="168" rx="48" ry="48" fill={orange} />
      <ellipse cx="130" cy="172" rx="32" ry="34" fill={cream} />
      <ellipse cx="104" cy="218" rx="16" ry="12" fill={orange} />
      <ellipse cx="156" cy="218" rx="16" ry="12" fill={orange} />
      <circle cx="130" cy="96" r="34" fill={orange} />
      {/* 頭の冠トサカ */}
      <polygon points="130,36 122,64 138,64" fill={yellow} />
      <circle cx="116" cy="92" r="5" fill="#0f172a" />
      <circle cx="144" cy="92" r="5" fill="#0f172a" />
      <path d="M116 108 Q130 120, 144 108" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** ギャオス */
function GyaosSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const red = silhouette ? primary : '#991b1b';
  const dark = silhouette ? secondary : '#1f2937';
  const yellow = silhouette ? accent : '#fde047';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="104,126 16,66 36,154 96,162" fill={dark} />
      <polygon points="156,126 244,66 224,154 164,162" fill={dark} />
      <ellipse cx="130" cy="162" rx="34" ry="44" fill={red} />
      {/* 独特の三角形の頭 */}
      <polygon points="82,76 178,76 130,118" fill={red} />
      <polygon points="114,84 126,88 118,96" fill={yellow} />
      <polygon points="146,84 134,88 142,96" fill={yellow} />
    </g>
  );
}

/** バトラ */
function BattraSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const black = silhouette ? primary : '#0f172a';
  const red = silhouette ? secondary : '#dc2626';
  const gold = silhouette ? accent : '#facc15';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="114,124 22,60 36,158 114,154" fill={black} />
      <polygon points="146,124 238,60 224,158 146,154" fill={black} />
      <polygon points="94,116 42,82 54,132" fill={red} stroke="none" />
      <polygon points="166,116 218,82 206,132" fill={red} stroke="none" />
      <ellipse cx="130" cy="144" rx="24" ry="44" fill={black} />
      <polygon points="130,52 120,94 140,94" fill={gold} />
      <circle cx="118" cy="100" r="6" fill={red} />
      <circle cx="142" cy="100" r="6" fill={red} />
    </g>
  );
}

/** ユグドラトレント */
function YggdrasilSvg({ primary, secondary, accent, outline, silhouette }: Kaiju40SvgPartProps) {
  const bark = silhouette ? primary : '#78350f';
  const leaf = silhouette ? secondary : '#16a34a';
  const glow = silhouette ? accent : '#fde047';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 頭上の大樹冠 */}
      <circle cx="130" cy="64" r="46" fill={leaf} />
      <circle cx="90" cy="82" r="28" fill="#15803d" />
      <circle cx="170" cy="82" r="28" fill="#15803d" />
      <rect x="92" y="102" width="76" height="96" rx="14" fill={bark} />
      <rect x="64" y="122" width="28" height="62" rx="10" fill={bark} />
      <rect x="168" y="122" width="28" height="62" rx="10" fill={bark} />
      <rect x="96" y="198" width="28" height="30" rx="8" fill={bark} />
      <rect x="136" y="198" width="28" height="30" rx="8" fill={bark} />
      <circle cx="114" cy="134" r="6" fill={glow} />
      <circle cx="146" cy="134" r="6" fill={glow} />
    </g>
  );
}

/* ==========================================================================
   Dispatcher
   ========================================================================== */

export function renderKaiju40ExtendedSvg(
  resolvedId: string,
  partProps: Kaiju40SvgPartProps
): React.ReactNode | null {
  switch (resolvedId) {
    // 🔥 ほのお 10
    case 'fire-kaiju-rodan':
      return <RodanSvg {...partProps} />;
    case 'fire-kaiju-destroyah':
      return <DestroyahSvg {...partProps} />;
    case 'fire-kaiju-gigan':
      return <GiganSvg {...partProps} />;
    case 'fire-kaiju-redking':
      return <RedKingSvg {...partProps} />;
    case 'fire-kaiju-gomora':
      return <GomoraSvg {...partProps} />;
    case 'fire-kaiju-bemstar':
      return <BemstarSvg {...partProps} />;
    case 'fire-kaiju-pandon':
      return <PandonSvg {...partProps} />;
    case 'fire-kaiju-tyrant':
      return <TyrantSvg {...partProps} />;
    case 'fire-kaiju-ifrit':
      return <MagmaIfritSvg {...partProps} />;
    case 'fire-kaiju-megalon':
      return <MegalonSvg {...partProps} />;

    // 💧 みず 10
    case 'water-kaiju-ebirah':
      return <EbirahSvg {...partProps} />;
    case 'water-kaiju-titanosaurus':
      return <TitanosaurusSvg {...partProps} />;
    case 'water-kaiju-viras':
      return <VirasSvg {...partProps} />;
    case 'water-kaiju-zigra':
      return <ZigraSvg {...partProps} />;
    case 'water-kaiju-takkong':
      return <TakkongSvg {...partProps} />;
    case 'water-kaiju-kraken':
      return <KrakenSvg {...partProps} />;
    case 'water-kaiju-leviathan':
      return <LeviathanSvg {...partProps} />;
    case 'water-kaiju-megalodon':
      return <MegalodonSvg {...partProps} />;
    case 'water-kaiju-nessie':
      return <NessieSvg {...partProps} />;
    case 'water-kaiju-glaciermech':
      return <GlacierMechSvg {...partProps} />;

    // ⚡ かみなり 10
    case 'thunder-kaiju-kingjoe':
      return <KingJoeSvg {...partProps} />;
    case 'thunder-kaiju-acekiller':
      return <AceKillerSvg {...partProps} />;
    case 'thunder-kaiju-neronga':
      return <NerongaSvg {...partProps} />;
    case 'thunder-kaiju-bemular':
      return <BemularSvg {...partProps} />;
    case 'thunder-kaiju-metron':
      return <MetronSvg {...partProps} />;
    case 'thunder-kaiju-hipporit':
      return <HipporitSvg {...partProps} />;
    case 'thunder-kaiju-guts':
      return <GutsSvg {...partProps} />;
    case 'thunder-kaiju-astranova':
      return <AstraNovaSvg {...partProps} />;
    case 'thunder-kaiju-thunderbird':
      return <ThunderBirdSvg {...partProps} />;
    case 'thunder-kaiju-gigaohm':
      return <GigaOhmSvg {...partProps} />;

    // 🌿 しぜん 10
    case 'nature-kaiju-biollante':
      return <BiollanteSvg {...partProps} />;
    case 'nature-kaiju-anguirus':
      return <AnguirusSvg {...partProps} />;
    case 'nature-kaiju-baragon':
      return <BaragonSvg {...partProps} />;
    case 'nature-kaiju-kingkong':
      return <KingKongSvg {...partProps} />;
    case 'nature-kaiju-pigmon':
      return <PigmonSvg {...partProps} />;
    case 'nature-kaiju-kanegon':
      return <KanegonSvg {...partProps} />;
    case 'nature-kaiju-booska':
      return <BooskaSvg {...partProps} />;
    case 'nature-kaiju-gyaos':
      return <GyaosSvg {...partProps} />;
    case 'nature-kaiju-battra':
      return <BattraSvg {...partProps} />;
    case 'nature-kaiju-yggdrasil':
      return <YggdrasilSvg {...partProps} />;

    default:
      return null;
  }
}
