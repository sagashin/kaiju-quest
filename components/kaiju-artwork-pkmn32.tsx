'use client';

import React from 'react';

export interface Pkmn32SvgPartProps {
  primary: string;
  secondary: string;
  accent: string;
  eyeColor: string;
  outline: string;
  silhouette: boolean;
}

/* ==========================================================================
   🔥 ほのお系 8体
   ========================================================================== */

/** バシャーモ */
function BlazikenSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const red = silhouette ? primary : '#dc2626';
  const cream = silhouette ? secondary : '#fef08a';
  const flame = silhouette ? accent : '#f97316';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {!silhouette && (
        <g stroke="none" fill={flame} opacity="0.85">
          <circle cx="42" cy="148" r="18" />
          <circle cx="218" cy="148" r="18" />
          <circle cx="42" cy="148" r="9" fill="#fef08a" />
          <circle cx="218" cy="148" r="9" fill="#fef08a" />
        </g>
      )}
      <path d="M98 164 L84 226 L118 226 L124 172 Z" fill={cream} />
      <path d="M162 164 L176 226 L142 226 L136 172 Z" fill={cream} />
      <path d="M100 108 L92 172 L168 172 L160 108 Z" fill={red} />
      <path d="M106 108 Q130 144, 154 108 L146 158 L114 158 Z" fill={cream} />
      <path d="M98 118 L52 146 L62 158 L104 134 Z" fill={red} />
      <path d="M162 118 L208 146 L198 158 L156 134 Z" fill={red} />
      <polygon points="104,76 74,26 118,52 130,18 142,52 186,26 156,76" fill={cream} />
      <ellipse cx="130" cy="86" rx="24" ry="22" fill={red} />
      <polygon points="118,90 142,90 130,104" fill="#eab308" />
      <circle cx="116" cy="82" r="4" fill="#38bdf8" />
      <circle cx="144" cy="82" r="4" fill="#38bdf8" />
    </g>
  );
}

/** ゴウカザル */
function InfernapeSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const orange = silhouette ? primary : '#ea580c';
  const white = silhouette ? secondary : '#f8fafc';
  const gold = silhouette ? accent : '#facc15';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M162 184 Q212 182, 224 128 Q206 134, 198 154 Q188 174, 162 174 Z" fill={orange} />
      <path d="M102 166 L94 226 L124 226 L126 174 Z" fill={white} />
      <path d="M158 166 L166 226 L136 226 L134 174 Z" fill={white} />
      <path d="M98 114 L94 170 L166 170 L162 114 Z" fill={white} />
      <path d="M94 114 L166 114 L152 138 L108 138 Z" fill={gold} />
      <path d="M96 122 L62 146 L72 158 L102 134 Z" fill={orange} />
      <path d="M164 122 L198 146 L188 158 L158 134 Z" fill={orange} />
      <path d="M108 66 Q104 26, 130 12 Q156 26, 152 66 Z" fill="#f97316" />
      <path d="M118 62 Q122 34, 130 24 Q138 34, 142 62 Z" fill={gold} stroke="none" />
      <ellipse cx="130" cy="88" rx="25" ry="23" fill={white} />
      <polygon points="104,76 130,86 156,76 146,66 114,66" fill="#dc2626" />
      <circle cx="118" cy="86" r="4" fill="#0f172a" />
      <circle cx="142" cy="86" r="4" fill="#0f172a" />
    </g>
  );
}

/** ウインディ */
function ArcanineSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const orange = silhouette ? primary : '#f97316';
  const mane = silhouette ? secondary : '#fef3c7';
  const stripe = silhouette ? accent : '#0f172a';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M168 176 Q220 162, 224 114 Q194 126, 174 156 Z" fill={mane} />
      <rect x="90" y="172" width="22" height="54" rx="8" fill={orange} />
      <rect x="148" y="172" width="22" height="54" rx="8" fill={orange} />
      <ellipse cx="130" cy="164" rx="48" ry="34" fill={orange} />
      {!silhouette && (
        <g fill={stripe} stroke="none">
          <rect x="96" y="148" width="12" height="24" rx="4" />
          <rect x="152" y="148" width="12" height="24" rx="4" />
        </g>
      )}
      <circle cx="130" cy="130" r="42" fill={mane} />
      <ellipse cx="130" cy="90" rx="28" ry="26" fill={orange} />
      <polygon points="102,76 86,44 118,62" fill={orange} />
      <polygon points="158,76 174,44 142,62" fill={orange} />
      <ellipse cx="130" cy="70" rx="18" ry="12" fill={mane} />
      <circle cx="118" cy="88" r="4.5" fill="#0f172a" />
      <circle cx="142" cy="88" r="4.5" fill="#0f172a" />
      <ellipse cx="130" cy="98" rx="6" ry="4" fill="#0f172a" />
    </g>
  );
}

/** グレンアルマ */
function ArmarougeSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const red = silhouette ? primary : '#dc2626';
  const gold = silhouette ? secondary : '#facc15';
  const navy = silhouette ? accent : '#1e1b4b';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {!silhouette && (
        <g stroke="none" fill="#f97316" opacity="0.85">
          <circle cx="32" cy="140" r="20" />
          <circle cx="228" cy="140" r="20" />
          <circle cx="32" cy="140" r="10" fill={gold} />
          <circle cx="228" cy="140" r="10" fill={gold} />
        </g>
      )}
      <path d="M104 166 L94 226 L120 226 L124 174 Z" fill={navy} />
      <path d="M156 166 L166 226 L140 226 L136 174 Z" fill={navy} />
      <polygon points="94,166 106,114 154,114 166,166 130,178" fill={gold} />
      <circle cx="72" cy="134" r="26" fill={red} />
      <circle cx="188" cy="134" r="26" fill={red} />
      <rect x="38" y="128" width="30" height="22" rx="6" fill={navy} />
      <rect x="192" y="128" width="30" height="22" rx="6" fill={navy} />
      <path d="M114 68 Q110 26, 130 14 Q150 26, 146 68 Z" fill="#f97316" />
      <ellipse cx="130" cy="84" rx="23" ry="22" fill={navy} />
      <polygon points="104,76 130,88 156,76 146,64 114,64" fill={red} />
      <circle cx="118" cy="86" r="4" fill={gold} />
      <circle cx="142" cy="86" r="4" fill={gold} />
    </g>
  );
}

/** レシラム */
function ReshiramSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const white = silhouette ? primary : '#f8fafc';
  const blue = silhouette ? secondary : '#38bdf8';
  const fire = silhouette ? accent : '#f97316';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="96,120 14,52 24,118 86,154" fill={white} />
      <polygon points="164,120 246,52 236,118 174,154" fill={white} />
      <ellipse cx="130" cy="196" rx="26" ry="28" fill={fire} />
      <rect x="112" y="182" width="36" height="22" rx="6" fill="#cbd5e1" />
      <ellipse cx="130" cy="144" rx="34" ry="42" fill={white} />
      <path d="M114 108 L118 68 L142 68 L146 108 Z" fill={white} />
      <polygon points="108,68 130,28 152,68 140,86 120,86" fill={white} />
      <path d="M118 46 L94 26 L124 38 Z" fill={white} />
      <circle cx="118" cy="64" r="4.5" fill={blue} />
      <circle cx="142" cy="64" r="4.5" fill={blue} />
    </g>
  );
}

/** ソルガレオ */
function SolgaleoSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const white = silhouette ? primary : '#f8fafc';
  const gold = silhouette ? secondary : '#facc15';
  const galaxy = silhouette ? accent : '#1e1b4b';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="130,20 146,52 184,32 168,68 206,72 178,96 206,124 166,130 130,152 94,130 54,124 82,96 54,72 92,68 76,32 114,52" fill={gold} />
      <rect x="92" y="170" width="22" height="54" rx="8" fill={white} />
      <rect x="146" y="170" width="22" height="54" rx="8" fill={white} />
      <ellipse cx="130" cy="158" rx="44" ry="30" fill={white} />
      <circle cx="130" cy="92" r="34" fill={white} />
      <ellipse cx="130" cy="86" rx="22" ry="15" fill={galaxy} />
      {!silhouette && (
        <g fill="#facc15" stroke="none">
          <circle cx="122" cy="86" r="3.5" />
          <circle cx="138" cy="86" r="3.5" />
          <circle cx="130" cy="78" r="2" fill="#38bdf8" />
        </g>
      )}
    </g>
  );
}

/** ガオガエン */
function IncineroarSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const red = silhouette ? primary : '#dc2626';
  const black = silhouette ? secondary : '#0f172a';
  const belt = silhouette ? accent : '#f97316';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M98 164 L88 226 L122 226 L124 174 Z" fill={red} />
      <path d="M162 164 L172 226 L138 226 L136 174 Z" fill={red} />
      <polygon points="88,110 86,170 174,170 172,110" fill={red} />
      <ellipse cx="130" cy="158" rx="42" ry="14" fill={belt} />
      <circle cx="130" cy="158" r="10" fill="#facc15" />
      <path d="M88 116 L46 142 L58 164 L96 140 Z" fill={red} />
      <path d="M172 116 L214 142 L202 164 L164 140 Z" fill={red} />
      <polygon points="100,72 86,40 116,58" fill={black} />
      <polygon points="160,72 174,40 144,58" fill={black} />
      <ellipse cx="130" cy="88" rx="30" ry="26" fill={red} />
      <ellipse cx="130" cy="96" rx="22" ry="15" fill="#94a3b8" />
      <circle cx="118" cy="84" r="4" fill="#22c55e" />
      <circle cx="142" cy="84" r="4" fill="#22c55e" />
    </g>
  );
}

/** ウルガモス */
function VolcaronaSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const orange = silhouette ? primary : '#f97316';
  const white = silhouette ? secondary : '#f8fafc';
  const spot = silhouette ? accent : '#0f172a';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="116,118 28,44 22,96 96,136" fill={orange} />
      <polygon points="144,118 232,44 238,96 164,136" fill={orange} />
      <polygon points="112,138 24,114 38,162 104,158" fill={orange} />
      <polygon points="148,138 236,114 222,162 156,158" fill={orange} />
      <polygon points="118,158 46,178 66,214 114,180" fill={orange} />
      <polygon points="142,158 214,178 194,214 146,180" fill={orange} />
      {!silhouette && (
        <g fill={spot} stroke="none">
          <circle cx="58" cy="84" r="7" />
          <circle cx="202" cy="84" r="7" />
          <circle cx="60" cy="138" r="7" />
          <circle cx="200" cy="138" r="7" />
        </g>
      )}
      <ellipse cx="130" cy="156" rx="32" ry="44" fill={white} />
      <polygon points="104,76 88,46 116,66" fill="#dc2626" />
      <polygon points="156,76 172,46 144,66" fill="#dc2626" />
      <circle cx="130" cy="96" r="22" fill={white} />
      <circle cx="120" cy="94" r="5" fill="#38bdf8" />
      <circle cx="140" cy="94" r="5" fill="#38bdf8" />
    </g>
  );
}

/* ==========================================================================
   💧 みず系 8体
   ========================================================================== */

/** アシレーヌ */
function PrimarinaSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const hair = silhouette ? primary : '#38bdf8';
  const body = silhouette ? secondary : '#f8fafc';
  const pink = silhouette ? accent : '#f472b6';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 尾びれと長い水色の髪 */}
      <path d="M98 188 Q68 214, 52 204 Q68 184, 96 176 Z" fill={hair} />
      <path d="M162 188 Q192 214, 208 204 Q192 184, 164 176 Z" fill={hair} />
      <path d="M104 82 Q70 116, 76 164 Q96 146, 112 114 Z" fill={hair} />
      <path d="M156 82 Q190 116, 184 164 Q164 146, 148 114 Z" fill={hair} />
      {/* 体とヒレのフリル */}
      <ellipse cx="130" cy="170" rx="34" ry="44" fill={body} />
      <path d="M92 152 Q130 170, 168 152 Q156 176, 130 174 Q104 176, 92 152 Z" fill={hair} />
      <circle cx="130" cy="158" r="7" fill={pink} />
      {/* 頭部・真珠のティアラ・目 */}
      <circle cx="130" cy="96" r="28" fill={body} />
      <polygon points="114,72 130,52 146,72" fill={pink} />
      <circle cx="130" cy="64" r="5" fill="#f8fafc" />
      <ellipse cx="120" cy="96" rx="4" ry="5" fill="#0ea5e9" />
      <ellipse cx="140" cy="96" rx="4" ry="5" fill="#0ea5e9" />
      <circle cx="130" cy="104" r="3" fill={pink} />
      {/* 歌う水のバルーン */}
      <circle cx="192" cy="94" r="20" fill="#7dd3fc" fillOpacity="0.55" />
    </g>
  );
}

/** ラプラス */
function LaprasSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const blue = silhouette ? primary : '#0ea5e9';
  const shell = silhouette ? secondary : '#64748b';
  const belly = silhouette ? accent : '#fef3c7';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <ellipse cx="144" cy="172" rx="64" ry="42" fill={shell} />
      <polygon points="116,136 124,116 134,134" fill={shell} />
      <polygon points="152,134 164,114 172,136" fill={shell} />
      <polygon points="180,148 202,138 192,162" fill={shell} />
      <ellipse cx="122" cy="196" rx="48" ry="22" fill={belly} />
      <path d="M76 200 Q44 218, 62 232 Q90 226, 98 206 Z" fill={blue} />
      <path d="M158 202 Q178 228, 198 222 Q188 202, 168 196 Z" fill={blue} />
      <path d="M84 186 Q72 118, 92 78 L112 86 Q102 128, 114 186 Z" fill={blue} />
      <ellipse cx="96" cy="76" rx="24" ry="20" fill={blue} />
      <polygon points="94,60 100,40 106,60" fill={belly} />
      <circle cx="88" cy="74" r="4" fill="#0f172a" />
    </g>
  );
}

/** シャワーズ */
function VaporeonSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const blue = silhouette ? primary : '#0284c7';
  const frill = silhouette ? secondary : '#f8fafc';
  const fin = silhouette ? accent : '#38bdf8';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M164 182 Q216 184, 226 146 L246 132 L236 164 L218 170 Q192 196, 162 192 Z" fill={blue} />
      <rect x="92" y="172" width="20" height="52" rx="8" fill={blue} />
      <rect x="148" y="172" width="20" height="52" rx="8" fill={blue} />
      <ellipse cx="130" cy="166" rx="40" ry="30" fill={blue} />
      <ellipse cx="130" cy="126" rx="40" ry="18" fill={frill} />
      <polygon points="104,76 68,54 88,96" fill={fin} />
      <polygon points="156,76 192,54 172,96" fill={fin} />
      <polygon points="122,64 130,34 138,64" fill={fin} />
      <circle cx="130" cy="90" r="28" fill={blue} />
      <circle cx="118" cy="88" r="4.5" fill="#0f172a" />
      <circle cx="142" cy="88" r="4.5" fill="#0f172a" />
    </g>
  );
}

/** オーダイル */
function FeraligatrSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const blue = silhouette ? primary : '#0284c7';
  const crest = silhouette ? secondary : '#dc2626';
  const belly = silhouette ? accent : '#fef08a';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="154,186 226,204 212,226 148,208" fill={blue} />
      <path d="M96 174 L84 226 L118 226 L122 182 Z" fill={blue} />
      <path d="M164 174 L176 226 L142 226 L138 182 Z" fill={blue} />
      <ellipse cx="130" cy="156" rx="48" ry="44" fill={blue} />
      <ellipse cx="130" cy="160" rx="30" ry="34" fill={belly} />
      <polygon points="122,42 130,18 138,42" fill={crest} />
      <path d="M92 126 L56 146 L68 164 L98 144 Z" fill={blue} />
      <path d="M168 126 L204 146 L192 164 L162 144 Z" fill={blue} />
      <ellipse cx="130" cy="86" rx="32" ry="26" fill={blue} />
      <polygon points="104,96 156,96 148,112 112,112" fill="#7f1d1d" />
      <polygon points="112,96 116,105 120,96" fill="#ffffff" />
      <polygon points="148,96 144,105 140,96" fill="#ffffff" />
      <circle cx="116" cy="76" r="4" fill="#ef4444" />
      <circle cx="144" cy="76" r="4" fill="#ef4444" />
    </g>
  );
}

/** ラグラージ */
function SwampertSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const blue = silhouette ? primary : '#2563eb';
  const fin = silhouette ? secondary : '#f97316';
  const cheek = silhouette ? accent : '#38bdf8';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M94 170 L82 226 L120 226 L124 180 Z" fill={blue} />
      <path d="M166 170 L178 226 L140 226 L136 180 Z" fill={blue} />
      <ellipse cx="130" cy="148" rx="54" ry="46" fill={blue} />
      <ellipse cx="130" cy="162" rx="34" ry="24" fill={cheek} />
      <path d="M84 122 L38 144 L52 178 L92 152 Z" fill={blue} />
      <path d="M176 122 L222 144 L208 178 L168 152 Z" fill={blue} />
      <circle cx="44" cy="160" r="16" fill={fin} />
      <circle cx="216" cy="160" r="16" fill={fin} />
      <polygon points="116,64 102,24 124,52" fill="#0f172a" />
      <polygon points="144,64 158,24 136,52" fill="#0f172a" />
      <ellipse cx="130" cy="90" rx="34" ry="24" fill={blue} />
      <circle cx="98" cy="94" r="9" fill={fin} />
      <circle cx="162" cy="94" r="9" fill={fin} />
      <circle cx="116" cy="84" r="4.5" fill="#facc15" />
      <circle cx="144" cy="84" r="4.5" fill="#facc15" />
    </g>
  );
}

/** ミロカロス */
function MiloticSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const cream = silhouette ? primary : '#fef3c7';
  const pink = silhouette ? secondary : '#ec4899';
  const cyan = silhouette ? accent : '#38bdf8';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M62 210 L24 196 L38 170 L76 188 Z" fill={pink} />
      <path d="M68 202 L48 164 L72 162 L84 194 Z" fill={cyan} />
      <path
        d="M72 200 C110 224, 186 196, 174 152 C164 120, 102 134, 118 82"
        fill="none"
        stroke={cream}
        strokeWidth="26"
        strokeLinecap="round"
      />
      <path d="M104 68 Q74 44, 66 84" fill="none" stroke={pink} strokeWidth="6" strokeLinecap="round" />
      <path d="M144 68 Q174 44, 182 84" fill="none" stroke={pink} strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="124" cy="78" rx="22" ry="18" fill={cream} />
      <circle cx="116" cy="76" r="4" fill="#ef4444" />
      <circle cx="132" cy="76" r="4" fill="#ef4444" />
    </g>
  );
}

/** フリーザー */
function ArticunoSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const cyan = silhouette ? primary : '#38bdf8';
  const darkBlue = silhouette ? secondary : '#1d4ed8';
  const belly = silhouette ? accent : '#f8fafc';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M126 176 Q104 226, 70 236 Q96 206, 118 172 Z" fill={darkBlue} />
      <polygon points="104,116 14,56 32,126 98,144" fill={cyan} />
      <polygon points="156,116 246,56 228,126 162,144" fill={cyan} />
      <ellipse cx="130" cy="144" rx="28" ry="38" fill={darkBlue} />
      <ellipse cx="130" cy="148" rx="18" ry="26" fill={belly} />
      <polygon points="118,62 110,24 128,44 138,20 144,62" fill={cyan} />
      <circle cx="130" cy="84" r="22" fill={darkBlue} />
      <polygon points="124,88 136,88 130,100" fill="#cbd5e1" />
      <circle cx="120" cy="82" r="3.5" fill="#ef4444" />
      <circle cx="140" cy="82" r="3.5" fill="#ef4444" />
    </g>
  );
}

/** セグレイブ */
function BaxcaliburSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const slate = silhouette ? primary : '#334155';
  const ice = silhouette ? secondary : '#38bdf8';
  const gold = silhouette ? accent : '#facc15';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 背中の巨大氷剣 */}
      <polygon points="130,90 198,26 174,126" fill={ice} />
      <path d="M92 172 L82 226 L116 226 L120 180 Z" fill={slate} />
      <path d="M168 172 L178 226 L144 226 L140 180 Z" fill={slate} />
      <ellipse cx="130" cy="156" rx="46" ry="44" fill={slate} />
      <ellipse cx="130" cy="160" rx="28" ry="32" fill="#94a3b8" />
      <path d="M90 124 L56 146 L68 164 L96 142 Z" fill={slate} />
      <path d="M170 124 L204 146 L192 164 L164 142 Z" fill={slate} />
      <ellipse cx="130" cy="86" rx="30" ry="24" fill={slate} />
      <rect x="122" y="54" width="16" height="16" fill={gold} />
      <circle cx="116" cy="82" r="4" fill="#ef4444" />
      <circle cx="144" cy="82" r="4" fill="#ef4444" />
    </g>
  );
}

/* ==========================================================================
   ⚡ かみなり系 8体
   ========================================================================== */

/** ピカチュウ */
function PikachuRealSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const yellow = silhouette ? primary : '#facc15';
  const brown = silhouette ? secondary : '#92400e';
  const cheek = silhouette ? accent : '#ef4444';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* ギザギザイナズマしっぽ */}
      <polygon points="154,186 196,154 186,140 226,98 200,82 176,128 186,142 152,172" fill={yellow} />
      <ellipse cx="106" cy="218" rx="14" ry="9" fill={yellow} />
      <ellipse cx="154" cy="218" rx="14" ry="9" fill={yellow} />
      <ellipse cx="130" cy="168" rx="38" ry="40" fill={yellow} />
      <ellipse cx="94" cy="154" rx="12" ry="9" fill={yellow} />
      <ellipse cx="166" cy="154" rx="12" ry="9" fill={yellow} />
      {/* ピンと立った黒い先端の長い耳 */}
      <polygon points="104,76 74,22 98,38 116,68" fill={yellow} />
      <polygon points="74,22 86,28 84,42" fill="#0f172a" />
      <polygon points="156,76 186,22 162,38 144,68" fill={yellow} />
      <polygon points="186,22 174,28 176,42" fill="#0f172a" />
      <circle cx="130" cy="96" r="34" fill={yellow} />
      <circle cx="114" cy="92" r="6" fill="#0f172a" />
      <circle cx="146" cy="92" r="6" fill="#0f172a" />
      {!silhouette && (
        <g stroke="none">
          <circle cx="112" cy="90" r="2" fill="#ffffff" />
          <circle cx="144" cy="90" r="2" fill="#ffffff" />
          <circle cx="104" cy="106" r="8" fill={cheek} />
          <circle cx="156" cy="106" r="8" fill={cheek} />
        </g>
      )}
      <path d="M120 108 Q125 114, 130 108 Q135 114, 140 108" fill="none" stroke={brown} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** ゼクロム */
function ZekromSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const black = silhouette ? primary : '#1e293b';
  const blue = silhouette ? secondary : '#38bdf8';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="96,120 14,52 24,118 86,154" fill={black} />
      <polygon points="164,120 246,52 236,118 174,154" fill={black} />
      <ellipse cx="130" cy="196" rx="28" ry="26" fill={blue} />
      <ellipse cx="130" cy="144" rx="36" ry="42" fill={black} />
      <path d="M114 108 L118 70 L142 70 L146 108 Z" fill={black} />
      <polygon points="108,70 130,28 152,70 140,88 120,88" fill={black} />
      <polygon points="124,42 130,14 136,42" fill={blue} />
      <circle cx="118" cy="66" r="4.5" fill="#ef4444" />
      <circle cx="142" cy="66" r="4.5" fill="#ef4444" />
    </g>
  );
}

/** サンダース */
function JolteonSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const yellow = silhouette ? primary : '#facc15';
  const collar = silhouette ? secondary : '#ffffff';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="94,166 56,144 68,176 52,190 88,188" fill={yellow} />
      <polygon points="166,166 204,144 192,176 208,190 172,188" fill={yellow} />
      <rect x="92" y="172" width="20" height="52" rx="7" fill={yellow} />
      <rect x="148" y="172" width="20" height="52" rx="7" fill={yellow} />
      <ellipse cx="130" cy="166" rx="40" ry="30" fill={yellow} />
      <polygon points="90,126 108,112 120,126 130,110 140,126 152,112 170,126 152,146 130,136 108,146" fill={collar} />
      <polygon points="106,74 72,22 114,58" fill={yellow} />
      <polygon points="154,74 188,22 146,58" fill={yellow} />
      <circle cx="130" cy="90" r="28" fill={yellow} />
      <circle cx="118" cy="88" r="4.5" fill="#0f172a" />
      <circle cx="142" cy="88" r="4.5" fill="#0f172a" />
    </g>
  );
}

/** サンダー */
function ZapdosSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const yellow = silhouette ? primary : '#facc15';
  const black = silhouette ? secondary : '#0f172a';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="116,120 14,54 44,98 16,118 58,134 26,158 106,152" fill={yellow} />
      <polygon points="144,120 246,54 216,98 244,118 202,134 234,158 154,152" fill={yellow} />
      <polygon points="118,124 38,80 56,118 106,142" fill={black} />
      <polygon points="142,124 222,80 204,118 154,142" fill={black} />
      <ellipse cx="130" cy="144" rx="30" ry="36" fill={yellow} />
      <polygon points="104,76 92,32 118,56 130,16 142,56 168,32 156,76" fill={yellow} />
      <circle cx="130" cy="88" r="24" fill={yellow} />
      <polygon points="122,92 138,92 130,114" fill="#f97316" />
      <circle cx="118" cy="84" r="4.5" fill="#0f172a" />
      <circle cx="142" cy="84" r="4.5" fill="#0f172a" />
    </g>
  );
}

/** ゼラオラ */
function ZeraoraSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const yellow = silhouette ? primary : '#facc15';
  const black = silhouette ? secondary : '#1e293b';
  const cyan = silhouette ? accent : '#38bdf8';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M164 178 Q216 160, 224 102 Q204 120, 174 156 Z" fill={yellow} />
      <path d="M98 164 L88 226 L118 226 L124 174 Z" fill={black} />
      <path d="M162 164 L172 226 L142 226 L136 174 Z" fill={black} />
      <polygon points="98,114 92,170 168,170 162,114" fill={yellow} />
      <polygon points="104,124 156,124 130,154" fill={black} />
      <path d="M96 122 L54 146 L66 164 L104 136 Z" fill={yellow} />
      <path d="M164 122 L206 146 L194 164 L156 136 Z" fill={yellow} />
      <circle cx="56" cy="156" r="10" fill={cyan} />
      <circle cx="204" cy="156" r="10" fill={cyan} />
      <polygon points="102,72 86,28 118,56" fill={yellow} />
      <polygon points="158,72 174,28 142,56" fill={yellow} />
      <ellipse cx="130" cy="88" rx="26" ry="24" fill={yellow} />
      <circle cx="118" cy="86" r="4" fill={cyan} />
      <circle cx="142" cy="86" r="4" fill={cyan} />
    </g>
  );
}

/** カプ・コケコ */
function TapuKokoSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const orange = silhouette ? primary : '#f97316';
  const black = silhouette ? secondary : '#0f172a';
  const yellow = silhouette ? accent : '#facc15';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="94,116 32,88 32,162 94,158" fill={orange} />
      <polygon points="166,116 228,88 228,162 166,158" fill={orange} />
      <circle cx="58" cy="126" r="10" fill="#38bdf8" />
      <circle cx="202" cy="126" r="10" fill="#38bdf8" />
      <path d="M104 126 L130 218 L156 126 Z" fill={black} />
      <polygon points="108,76 102,22 124,48 130,14 136,48 158,22 152,76" fill={yellow} />
      <circle cx="130" cy="90" r="24" fill={black} />
      <circle cx="120" cy="88" r="4.5" fill={yellow} />
      <circle cx="140" cy="88" r="4.5" fill={yellow} />
    </g>
  );
}

/** ストリンダー */
function ToxtricitySvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const purple = silhouette ? primary : '#a855f7';
  const yellow = silhouette ? secondary : '#facc15';
  const black = silhouette ? accent : '#0f172a';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M98 164 L90 226 L120 226 L124 174 Z" fill={purple} />
      <path d="M162 164 L170 226 L140 226 L136 174 Z" fill={purple} />
      <path d="M96 116 L90 170 L170 170 L164 116 Z" fill={purple} />
      <polygon points="116,120 144,120 140,164 120,164" fill={yellow} />
      <path d="M96 126 L56 146 L68 160 L104 138 Z" fill={purple} />
      <path d="M164 126 L204 146 L192 160 L156 138 Z" fill={purple} />
      <polygon points="118,64 102,24 126,48 134,16 142,48 158,28 144,64" fill={yellow} />
      <ellipse cx="130" cy="88" rx="26" ry="23" fill={purple} />
      <circle cx="118" cy="86" r="4.5" fill={black} />
      <circle cx="142" cy="86" r="4.5" fill={black} />
    </g>
  );
}

/** ムゲンダイナ */
function EternatusSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const indigo = silhouette ? primary : '#312e81';
  const pink = silhouette ? secondary : '#ec4899';
  const red = silhouette ? accent : '#ef4444';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="94,116 14,42 34,118 86,144" fill={indigo} />
      <polygon points="166,116 246,42 226,118 174,144" fill={indigo} />
      <polygon points="94,152 24,186 58,214 106,174" fill={pink} />
      <polygon points="166,152 236,186 202,214 154,174" fill={pink} />
      <ellipse cx="130" cy="144" rx="34" ry="44" fill={indigo} />
      <circle cx="130" cy="144" r="18" fill={red} />
      <polygon points="104,76 76,22 118,48 130,14 142,48 184,22 156,76" fill={pink} />
      <ellipse cx="130" cy="84" rx="24" ry="22" fill={indigo} />
      <circle cx="118" cy="82" r="4" fill={red} />
      <circle cx="142" cy="82" r="4" fill={red} />
    </g>
  );
}

/* ==========================================================================
   🌿 しぜん系 8体
   ========================================================================== */

/** ジュカイン */
function SceptileSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const green = silhouette ? primary : '#16a34a';
  const red = silhouette ? secondary : '#dc2626';
  const yellow = silhouette ? accent : '#facc15';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 巨大な針葉樹の尻尾 */}
      <polygon points="154,182 234,118 242,162 214,202 158,198" fill={green} />
      <path d="M98 164 L88 226 L120 226 L124 174 Z" fill={green} />
      <path d="M162 164 L172 226 L140 226 L136 174 Z" fill={green} />
      <ellipse cx="130" cy="148" rx="38" ry="42" fill={green} />
      <ellipse cx="130" cy="150" rx="22" ry="30" fill={red} />
      <polygon points="94,122 36,144 48,162 96,138" fill={green} />
      <polygon points="166,122 224,144 212,162 164,138" fill={green} />
      <polygon points="108,68 86,28 124,50 156,28 148,68" fill={green} />
      <ellipse cx="130" cy="86" rx="26" ry="22" fill={green} />
      <circle cx="118" cy="84" r="4.5" fill={yellow} />
      <circle cx="142" cy="84" r="4.5" fill={yellow} />
    </g>
  );
}

/** ジュナイパー */
function DecidueyeSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const green = silhouette ? primary : '#15803d';
  const white = silhouette ? secondary : '#f8fafc';
  const orange = silhouette ? accent : '#ea580c';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="98,116 32,74 34,148 96,162" fill={green} />
      <polygon points="162,116 228,74 226,148 164,162" fill={green} />
      <ellipse cx="130" cy="156" rx="34" ry="44" fill={white} />
      <path d="M94 94 Q96 42, 130 42 Q164 42, 166 94 L152 122 L108 122 Z" fill={green} />
      <ellipse cx="130" cy="92" rx="22" ry="18" fill={white} />
      <circle cx="120" cy="90" r="5" fill={orange} />
      <circle cx="140" cy="90" r="5" fill={orange} />
      <polygon points="126,96 134,96 130,104" fill="#facc15" />
    </g>
  );
}

/** オーガポン */
function OgerponSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const green = silhouette ? primary : '#22c55e';
  const orange = silhouette ? secondary : '#f97316';
  const gold = silhouette ? accent : '#fde047';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 葉っぱのマントと体 */}
      <path d="M88 122 L54 206 L112 204 Z" fill={green} />
      <path d="M172 122 L206 206 L148 204 Z" fill={green} />
      <ellipse cx="130" cy="168" rx="28" ry="42" fill="#15803d" />
      <ellipse cx="114" cy="218" rx="12" ry="10" fill="#166534" />
      <ellipse cx="146" cy="218" rx="12" ry="10" fill="#166534" />
      {/* ツタこんぼう */}
      <path d="M168 156 L210 102 L220 112 L176 164 Z" fill="#16a34a" />
      <circle cx="212" cy="106" r="10" fill={gold} />
      {/* みどりのおめん */}
      <ellipse cx="130" cy="92" rx="34" ry="30" fill={green} />
      <polygon points="104,70 92,42 118,60" fill={orange} />
      <polygon points="156,70 168,42 142,60" fill={orange} />
      <ellipse cx="130" cy="64" rx="12" ry="8" fill={gold} />
      <ellipse cx="116" cy="92" rx="6" ry="5" fill={gold} />
      <ellipse cx="144" cy="92" rx="6" ry="5" fill={gold} />
      <circle cx="116" cy="92" r="2.5" fill="#0f172a" />
      <circle cx="144" cy="92" r="2.5" fill="#0f172a" />
      <path d="M120 106 Q130 114, 140 106" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** カイリュー */
function DragoniteSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const orange = silhouette ? primary : '#f97316';
  const belly = silhouette ? secondary : '#fef08a';
  const wing = silhouette ? accent : '#14b8a6';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="94,118 32,74 44,126 92,146" fill={wing} />
      <polygon points="166,118 228,74 216,126 168,146" fill={wing} />
      <path d="M158 182 Q212 192, 222 156 Q192 154, 166 172 Z" fill={orange} />
      <ellipse cx="104" cy="218" rx="16" ry="12" fill={orange} />
      <ellipse cx="156" cy="218" rx="16" ry="12" fill={orange} />
      <ellipse cx="130" cy="158" rx="48" ry="48" fill={orange} />
      <ellipse cx="130" cy="162" rx="30" ry="38" fill={belly} />
      <path d="M114 66 Q106 38, 92 42" fill="none" stroke={orange} strokeWidth="4" strokeLinecap="round" />
      <path d="M146 66 Q154 38, 168 42" fill="none" stroke={orange} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="130" cy="88" rx="30" ry="26" fill={orange} />
      <circle cx="118" cy="84" r="5" fill="#0f172a" />
      <circle cx="142" cy="84" r="5" fill="#0f172a" />
      <path d="M118 100 Q130 108, 142 100" fill="none" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" />
    </g>
  );
}

/** カビゴン */
function SnorlaxSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const teal = silhouette ? primary : '#0f766e';
  const cream = silhouette ? secondary : '#fef3c7';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <ellipse cx="96" cy="218" rx="20" ry="14" fill={cream} />
      <ellipse cx="164" cy="218" rx="20" ry="14" fill={cream} />
      <ellipse cx="130" cy="158" rx="64" ry="54" fill={teal} />
      <ellipse cx="130" cy="164" rx="46" ry="38" fill={cream} />
      <ellipse cx="64" cy="148" rx="18" ry="12" fill={teal} />
      <ellipse cx="196" cy="148" rx="18" ry="12" fill={teal} />
      <polygon points="104,72 90,42 118,58" fill={teal} />
      <polygon points="156,72 170,42 142,58" fill={teal} />
      <ellipse cx="130" cy="92" rx="34" ry="28" fill={teal} />
      <ellipse cx="130" cy="96" rx="24" ry="18" fill={cream} />
      <line x1="112" y1="90" x2="124" y2="90" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="136" y1="90" x2="148" y2="90" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
      <polygon points="120,104 123,98 126,104" fill="#ffffff" />
      <polygon points="140,104 137,98 134,104" fill="#ffffff" />
    </g>
  );
}

/** サーナイト */
function GardevoirSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const white = silhouette ? primary : '#f8fafc';
  const green = silhouette ? secondary : '#22c55e';
  const pink = silhouette ? accent : '#ec4899';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="116,120 72,226 188,226 144,120" fill={white} />
      <polygon points="124,132 136,132 130,152" fill={pink} />
      <path d="M112 124 L66 148 L74 158 L116 134 Z" fill={white} />
      <path d="M148 124 L194 148 L186 158 L144 134 Z" fill={white} />
      <circle cx="130" cy="84" r="24" fill={white} />
      <path d="M104 78 Q130 42, 156 78 L146 96 L114 96 Z" fill={green} />
      <circle cx="120" cy="86" r="4" fill={pink} />
      <circle cx="140" cy="86" r="4" fill={pink} />
    </g>
  );
}

/** ザマゼンタ */
function ZamazentaSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const red = silhouette ? primary : '#dc2626';
  const gold = silhouette ? secondary : '#facc15';
  const navy = silhouette ? accent : '#1e3a8a';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <rect x="92" y="172" width="20" height="52" rx="7" fill={red} />
      <rect x="148" y="172" width="20" height="52" rx="7" fill={red} />
      <ellipse cx="130" cy="166" rx="44" ry="30" fill={red} />
      {/* 巨大な黄金の盾 */}
      <polygon points="74,98 130,82 186,98 176,162 130,182 84,162" fill={gold} />
      <polygon points="94,108 130,96 166,108 158,150 130,164 102,150" fill={navy} />
      <circle cx="130" cy="86" r="24" fill={red} />
      <polygon points="104,72 86,44 118,62" fill={red} />
      <polygon points="156,72 174,44 142,62" fill={red} />
      <circle cx="118" cy="84" r="4.5" fill={gold} />
      <circle cx="142" cy="84" r="4.5" fill={gold} />
    </g>
  );
}

/** ジガルデ */
function ZygardeSvg({ primary, secondary, accent, outline, silhouette }: Pkmn32SvgPartProps) {
  const black = silhouette ? primary : '#0f172a';
  const green = silhouette ? secondary : '#22c55e';
  const gold = silhouette ? accent : '#facc15';
  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      <polygon points="94,104 20,40 36,118 86,144" fill={black} />
      <polygon points="166,104 240,40 224,118 174,144" fill={black} />
      <path d="M96 164 L88 226 L120 226 L124 174 Z" fill={black} />
      <path d="M164 164 L172 226 L140 226 L136 174 Z" fill={black} />
      <polygon points="92,110 88,172 172,172 168,110" fill={black} />
      {/* 胸のZコア */}
      <polygon points="108,122 152,122 122,158 152,158" fill="none" stroke={gold} strokeWidth="6" strokeLinecap="round" />
      <circle cx="130" cy="140" r="10" fill={green} />
      <ellipse cx="130" cy="80" rx="22" ry="22" fill={black} />
      <circle cx="120" cy="78" r="4" fill={green} />
      <circle cx="140" cy="78" r="4" fill={green} />
    </g>
  );
}

/** ポケモン32体ディスパッチャー */
export function renderPokemon32ExtendedSvg(
  resolvedId: string,
  partProps: Pkmn32SvgPartProps
): React.ReactNode | null {
  switch (resolvedId) {
    // 🔥 ほのお
    case 'fire-pkmn-blaziken':
      return <BlazikenSvg {...partProps} />;
    case 'fire-pkmn-infernape':
      return <InfernapeSvg {...partProps} />;
    case 'fire-pkmn-arcanine':
      return <ArcanineSvg {...partProps} />;
    case 'fire-pkmn-armarouge':
      return <ArmarougeSvg {...partProps} />;
    case 'fire-pkmn-reshiram':
      return <ReshiramSvg {...partProps} />;
    case 'fire-pkmn-solgaleo':
      return <SolgaleoSvg {...partProps} />;
    case 'fire-pkmn-incineroar':
      return <IncineroarSvg {...partProps} />;
    case 'fire-pkmn-volcarona':
      return <VolcaronaSvg {...partProps} />;

    // 💧 みず
    case 'water-pkmn-primarina':
      return <PrimarinaSvg {...partProps} />;
    case 'water-pkmn-lapras':
      return <LaprasSvg {...partProps} />;
    case 'water-pkmn-vaporeon':
      return <VaporeonSvg {...partProps} />;
    case 'water-pkmn-feraligatr':
      return <FeraligatrSvg {...partProps} />;
    case 'water-pkmn-swampert':
      return <SwampertSvg {...partProps} />;
    case 'water-pkmn-milotic':
      return <MiloticSvg {...partProps} />;
    case 'water-pkmn-articuno':
      return <ArticunoSvg {...partProps} />;
    case 'water-pkmn-baxcalibur':
      return <BaxcaliburSvg {...partProps} />;

    // ⚡ かみなり
    case 'thunder-pkmn-pikachu-real':
      return <PikachuRealSvg {...partProps} />;
    case 'thunder-pkmn-zekrom':
      return <ZekromSvg {...partProps} />;
    case 'thunder-pkmn-jolteon':
      return <JolteonSvg {...partProps} />;
    case 'thunder-pkmn-zapdos':
      return <ZapdosSvg {...partProps} />;
    case 'thunder-pkmn-zeraora':
      return <ZeraoraSvg {...partProps} />;
    case 'thunder-pkmn-tapukoko':
      return <TapuKokoSvg {...partProps} />;
    case 'thunder-pkmn-toxtricity':
      return <ToxtricitySvg {...partProps} />;
    case 'thunder-pkmn-eternatus':
      return <EternatusSvg {...partProps} />;

    // 🌿 しぜん
    case 'nature-pkmn-sceptile':
      return <SceptileSvg {...partProps} />;
    case 'nature-pkmn-decidueye':
      return <DecidueyeSvg {...partProps} />;
    case 'nature-pkmn-ogerpon':
      return <OgerponSvg {...partProps} />;
    case 'nature-pkmn-dragonite':
      return <DragoniteSvg {...partProps} />;
    case 'nature-pkmn-snorlax':
      return <SnorlaxSvg {...partProps} />;
    case 'nature-pkmn-gardevoir':
      return <GardevoirSvg {...partProps} />;
    case 'nature-pkmn-zamazenta':
      return <ZamazentaSvg {...partProps} />;
    case 'nature-pkmn-zygarde':
      return <ZygardeSvg {...partProps} />;

    default:
      return null;
  }
}
