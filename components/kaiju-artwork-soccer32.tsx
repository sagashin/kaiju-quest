'use client';

import React from 'react';

export interface Soccer32SvgPartProps {
  primary: string;
  secondary: string;
  accent: string;
  eyeColor: string;
  outline: string;
  silhouette: boolean;
}

interface SoccerPlayerVisual {
  jersey: string;
  trim: string;
  shorts: string;
  skin: string;
  hair: string;
  hairStyle: 'short' | 'spiky' | 'long' | 'curly' | 'bald' | 'bandana' | 'braids' | 'mohawk' | 'mullet' | 'slick';
  number: string;
  numberColor: string;
  stripes?: string;
  aura: string;
  gkGloves?: boolean;
  celebration?: 'arms-up' | 'arms-wide' | 'kick';
}

function SoccerKaijuFigure({
  vis,
  partProps,
}: {
  vis: SoccerPlayerVisual;
  partProps: Soccer32SvgPartProps;
}) {
  const { primary, secondary, accent, outline, silhouette } = partProps;
  const jersey = silhouette ? primary : vis.jersey;
  const trim = silhouette ? secondary : vis.trim;
  const shorts = silhouette ? secondary : vis.shorts;
  const skin = silhouette ? primary : vis.skin;
  const hair = silhouette ? secondary : vis.hair;
  const aura = silhouette ? accent : vis.aura;

  return (
    <g stroke={outline} strokeWidth="3.5" strokeLinejoin="round">
      {/* 背面オーラ（必殺エネルギー） */}
      {!silhouette && (
        <circle cx="130" cy="134" r="76" fill={aura} opacity="0.24" stroke="none" />
      )}

      {/* 腕（ポーズバリエーション） */}
      {vis.celebration === 'arms-wide' ? (
        <>
          <path d="M92 126 L38 112 L42 132 L92 146 Z" fill={jersey} />
          <path d="M168 126 L222 112 L218 132 L168 146 Z" fill={jersey} />
          <circle cx="38" cy="122" r="10" fill={vis.gkGloves && !silhouette ? '#fde047' : skin} />
          <circle cx="222" cy="122" r="10" fill={vis.gkGloves && !silhouette ? '#fde047' : skin} />
        </>
      ) : vis.celebration === 'arms-up' ? (
        <>
          <path d="M92 126 L58 76 L76 68 L104 118 Z" fill={jersey} />
          <path d="M168 126 L202 76 L184 68 L156 118 Z" fill={jersey} />
          <circle cx="64" cy="70" r="10" fill={vis.gkGloves && !silhouette ? '#fde047' : skin} />
          <circle cx="196" cy="70" r="10" fill={vis.gkGloves && !silhouette ? '#fde047' : skin} />
        </>
      ) : (
        <>
          <path d="M92 126 L56 154 L66 170 L100 144 Z" fill={jersey} />
          <path d="M168 126 L204 148 L194 166 L160 144 Z" fill={jersey} />
          <circle cx="60" cy="162" r="10" fill={vis.gkGloves && !silhouette ? '#fde047' : skin} />
          <circle cx="200" cy="158" r="10" fill={vis.gkGloves && !silhouette ? '#fde047' : skin} />
        </>
      )}

      {/* 脚・ソックス・スパイク */}
      <rect x="98" y="182" width="22" height="36" rx="8" fill={skin} />
      <rect x="140" y="182" width="22" height="36" rx="8" fill={skin} />
      <rect x="98" y="198" width="22" height="18" rx="4" fill={trim} />
      <rect x="140" y="198" width="22" height="18" rx="4" fill={trim} />
      <ellipse cx="106" cy="222" rx="16" ry="9" fill="#0f172a" />
      <ellipse cx="154" cy="222" rx="16" ry="9" fill="#0f172a" />

      {/* ユニフォーム（パンツ＋シャツ） */}
      <path d="M90 168 L170 168 L166 196 L134 196 L130 184 L126 196 L94 196 Z" fill={shorts} />
      <path d="M90 116 L170 116 L168 172 L92 172 Z" fill={jersey} />
      {vis.stripes && !silhouette && (
        <g stroke="none" fill={vis.stripes} opacity="0.88">
          <rect x="108" y="117" width="10" height="54" />
          <rect x="142" y="117" width="10" height="54" />
        </g>
      )}
      {/* 襟ライン */}
      <polygon points="114,116 146,116 130,130" fill={trim} />

      {/* 背番号/胸番号 */}
      {!silhouette && (
        <text
          x="130"
          y="158"
          textAnchor="middle"
          fill={vis.numberColor}
          fontSize="24"
          fontWeight="900"
          fontFamily="sans-serif"
          stroke="#0f172a"
          strokeWidth="1.2"
        >
          {vis.number}
        </text>
      )}

      {/* 頭部 */}
      <circle cx="130" cy="82" r="30" fill={skin} />

      {/* 髪型バリエーション */}
      {vis.hairStyle === 'short' && (
        <path d="M100 78 Q104 46, 130 46 Q156 46, 160 78 Q144 64, 130 66 Q116 64, 100 78 Z" fill={hair} />
      )}
      {vis.hairStyle === 'slick' && (
        <path d="M100 76 Q106 42, 132 42 Q160 44, 162 76 L152 64 Q130 58, 108 66 Z" fill={hair} />
      )}
      {vis.hairStyle === 'spiky' && (
        <polygon points="98,74 96,50 112,56 122,36 134,52 148,38 154,58 164,52 160,76 144,64 116,64" fill={hair} />
      )}
      {vis.hairStyle === 'mohawk' && (
        <polygon points="118,56 126,28 134,28 142,56" fill={hair} />
      )}
      {vis.hairStyle === 'curly' && (
        <g fill={hair}>
          <circle cx="106" cy="64" r="14" />
          <circle cx="122" cy="52" r="14" />
          <circle cx="140" cy="52" r="14" />
          <circle cx="154" cy="64" r="14" />
        </g>
      )}
      {vis.hairStyle === 'long' && (
        <path d="M98 106 Q92 52, 130 44 Q168 52, 162 106 L150 96 Q146 66, 130 66 Q114 66, 110 96 Z" fill={hair} />
      )}
      {vis.hairStyle === 'mullet' && (
        <>
          <path d="M98 112 L110 80 L150 80 L162 112 Z" fill={hair} />
          <path d="M100 78 Q104 46, 130 46 Q156 46, 160 78 Q144 62, 116 62 Z" fill={hair} />
        </>
      )}
      {vis.hairStyle === 'bandana' && (
        <>
          <path d="M98 76 Q102 46, 130 46 Q158 46, 162 76 Z" fill={hair} />
          <rect x="98" y="64" width="64" height="10" rx="4" fill={trim} />
        </>
      )}
      {vis.hairStyle === 'braids' && (
        <g fill={hair}>
          <path d="M100 74 Q104 44, 130 44 Q156 44, 160 74 Z" />
          <rect x="94" y="70" width="10" height="32" rx="5" />
          <rect x="156" y="70" width="10" height="32" rx="5" />
        </g>
      )}
      {/* bald は頭頂光沢のみ */}
      {vis.hairStyle === 'bald' && !silhouette && (
        <ellipse cx="122" cy="60" rx="10" ry="4" fill="#ffffff" opacity="0.55" stroke="none" />
      )}

      {/* 顔パーツ（自信たっぷりの目とスマイル） */}
      {!silhouette && (
        <>
          <ellipse cx="119" cy="84" rx="4" ry="5" fill="#0f172a" stroke="none" />
          <ellipse cx="141" cy="84" rx="4" ry="5" fill="#0f172a" stroke="none" />
          <path d="M118 98 Q130 108, 142 98" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
        </>
      )}

      {/* 足元の光るサッカーボール */}
      <circle cx="192" cy="212" r="20" fill={silhouette ? primary : '#f8fafc'} />
      {!silhouette && (
        <>
          <polygon points="192,202 200,208 197,218 187,218 184,208" fill="#0f172a" stroke="none" />
          <circle cx="192" cy="212" r="20" fill="none" stroke={aura} strokeWidth="2.5" opacity="0.7" />
        </>
      )}
    </g>
  );
}

const SOCCER_VISUALS: Record<string, SoccerPlayerVisual> = {
  // 🔥 ほのお 8体
  'fire-soccer-cr7': {
    jersey: '#dc2626', trim: '#16a34a', shorts: '#15803d', skin: '#f1c27d', hair: '#1e293b',
    hairStyle: 'slick', number: '7', numberColor: '#facc15', aura: '#ef4444', celebration: 'arms-wide',
  },
  'fire-soccer-pele': {
    jersey: '#facc15', trim: '#16a34a', shorts: '#1d4ed8', skin: '#8d5524', hair: '#0f172a',
    hairStyle: 'short', number: '10', numberColor: '#16a34a', aura: '#f59e0b', celebration: 'arms-up',
  },
  'fire-soccer-zico': {
    jersey: '#dc2626', trim: '#f8fafc', shorts: '#f8fafc', skin: '#f1c27d', hair: '#451a03',
    hairStyle: 'short', number: '10', numberColor: '#fef08a', stripes: '#0f172a', aura: '#ef4444', celebration: 'kick',
  },
  'fire-soccer-zidane': {
    jersey: '#1d4ed8', trim: '#dc2626', shorts: '#f8fafc', skin: '#f1c27d', hair: '#1e293b',
    hairStyle: 'bald', number: '10', numberColor: '#ffffff', aura: '#f97316', celebration: 'arms-wide',
  },
  'fire-soccer-salah': {
    jersey: '#b91c1c', trim: '#facc15', shorts: '#991b1b', skin: '#c68642', hair: '#0f172a',
    hairStyle: 'curly', number: '11', numberColor: '#ffffff', aura: '#ef4444', celebration: 'arms-wide',
  },
  'fire-soccer-kane': {
    jersey: '#f8fafc', trim: '#1e3a8a', shorts: '#1e3a8a', skin: '#fde2c4', hair: '#b45309',
    hairStyle: 'slick', number: '9', numberColor: '#1e3a8a', aura: '#ef4444', celebration: 'arms-up',
  },
  'fire-soccer-kubo': {
    jersey: '#2563eb', trim: '#f8fafc', shorts: '#1e3a8a', skin: '#f3d2b3', hair: '#0f172a',
    hairStyle: 'short', number: '14', numberColor: '#facc15', stripes: '#f8fafc', aura: '#f97316', celebration: 'kick',
  },
  'fire-soccer-kazu': {
    jersey: '#dc2626', trim: '#facc15', shorts: '#1d4ed8', skin: '#f1c27d', hair: '#1e293b',
    hairStyle: 'slick', number: '11', numberColor: '#ffffff', aura: '#ef4444', celebration: 'arms-up',
  },

  // 💧 みず 8体
  'water-soccer-messi': {
    jersey: '#38bdf8', trim: '#f8fafc', shorts: '#0f172a', skin: '#f3d2b3', hair: '#3b2f2f',
    hairStyle: 'short', number: '10', numberColor: '#0f172a', stripes: '#f8fafc', aura: '#38bdf8', celebration: 'arms-up',
  },
  'water-soccer-maradona': {
    jersey: '#0ea5e9', trim: '#f8fafc', shorts: '#0f172a', skin: '#e0ac69', hair: '#0f172a',
    hairStyle: 'curly', number: '10', numberColor: '#facc15', stripes: '#f8fafc', aura: '#0284c7', celebration: 'arms-up',
  },
  'water-soccer-nakata': {
    jersey: '#1d4ed8', trim: '#dc2626', shorts: '#f8fafc', skin: '#f1c27d', hair: '#a16207',
    hairStyle: 'spiky', number: '7', numberColor: '#ffffff', aura: '#38bdf8', celebration: 'kick',
  },
  'water-soccer-nakamura': {
    jersey: '#0284c7', trim: '#f8fafc', shorts: '#1e3a8a', skin: '#f3d2b3', hair: '#1e293b',
    hairStyle: 'short', number: '10', numberColor: '#facc15', aura: '#06b6d4', celebration: 'kick',
  },
  'water-soccer-mitoma': {
    jersey: '#1d4ed8', trim: '#f8fafc', shorts: '#1d4ed8', skin: '#f3d2b3', hair: '#0f172a',
    hairStyle: 'short', number: '7', numberColor: '#ffffff', stripes: '#f8fafc', aura: '#38bdf8', celebration: 'kick',
  },
  'water-soccer-iniesta': {
    jersey: '#1e3a8a', trim: '#dc2626', shorts: '#1e3a8a', skin: '#fde2c4', hair: '#451a03',
    hairStyle: 'short', number: '8', numberColor: '#facc15', stripes: '#dc2626', aura: '#0284c7', celebration: 'kick',
  },
  'water-soccer-modric': {
    jersey: '#f8fafc', trim: '#dc2626', shorts: '#f8fafc', skin: '#fde2c4', hair: '#eab308',
    hairStyle: 'bandana', number: '10', numberColor: '#1e3a8a', stripes: '#dc2626', aura: '#0ea5e9', celebration: 'arms-wide',
  },
  'water-soccer-endo': {
    jersey: '#1d4ed8', trim: '#ef4444', shorts: '#0f172a', skin: '#f1c27d', hair: '#0f172a',
    hairStyle: 'short', number: '6', numberColor: '#ffffff', aura: '#0284c7', celebration: 'arms-wide',
  },

  // ⚡ かみなり 8体
  'thunder-soccer-mbappe': {
    jersey: '#1e3a8a', trim: '#dc2626', shorts: '#f8fafc', skin: '#8d5524', hair: '#0f172a',
    hairStyle: 'short', number: '10', numberColor: '#facc15', aura: '#facc15', celebration: 'arms-wide',
  },
  'thunder-soccer-haaland': {
    jersey: '#38bdf8', trim: '#f8fafc', shorts: '#f8fafc', skin: '#fde2c4', hair: '#fde047',
    hairStyle: 'long', number: '9', numberColor: '#1e3a8a', aura: '#38bdf8', celebration: 'arms-up',
  },
  'thunder-soccer-ronaldinho': {
    jersey: '#1e3a8a', trim: '#facc15', shorts: '#1e3a8a', skin: '#c68642', hair: '#0f172a',
    hairStyle: 'bandana', number: '10', numberColor: '#facc15', stripes: '#dc2626', aura: '#facc15', celebration: 'arms-wide',
  },
  'thunder-soccer-neymar': {
    jersey: '#facc15', trim: '#16a34a', shorts: '#1d4ed8', skin: '#c68642', hair: '#1e293b',
    hairStyle: 'mohawk', number: '10', numberColor: '#16a34a', aura: '#fde047', celebration: 'kick',
  },
  'thunder-soccer-cruyff': {
    jersey: '#f97316', trim: '#0f172a', shorts: '#0f172a', skin: '#fde2c4', hair: '#78350f',
    hairStyle: 'mullet', number: '14', numberColor: '#0f172a', aura: '#f97316', celebration: 'kick',
  },
  'thunder-soccer-honda': {
    jersey: '#1e40af', trim: '#facc15', shorts: '#1e3a8a', skin: '#f3d2b3', hair: '#fde047',
    hairStyle: 'spiky', number: '4', numberColor: '#ffffff', aura: '#facc15', celebration: 'arms-wide',
  },
  'thunder-soccer-son': {
    jersey: '#f8fafc', trim: '#1e3a8a', shorts: '#1e3a8a', skin: '#f3d2b3', hair: '#0f172a',
    hairStyle: 'slick', number: '7', numberColor: '#1e3a8a', aura: '#fde047', celebration: 'arms-up',
  },
  'thunder-soccer-yamal': {
    jersey: '#1d4ed8', trim: '#facc15', shorts: '#dc2626', skin: '#c68642', hair: '#0f172a',
    hairStyle: 'curly', number: '19', numberColor: '#facc15', stripes: '#dc2626', aura: '#facc15', celebration: 'arms-wide',
  },

  // 🌿 しぜん 8体
  'nature-soccer-beckham': {
    jersey: '#dc2626', trim: '#f8fafc', shorts: '#f8fafc', skin: '#fde2c4', hair: '#eab308',
    hairStyle: 'mohawk', number: '7', numberColor: '#ffffff', aura: '#22c55e', celebration: 'kick',
  },
  'nature-soccer-r9': {
    jersey: '#facc15', trim: '#16a34a', shorts: '#1d4ed8', skin: '#a16207', hair: '#0f172a',
    hairStyle: 'bald', number: '9', numberColor: '#15803d', aura: '#16a34a', celebration: 'arms-wide',
  },
  'nature-soccer-buffon': {
    jersey: '#15803d', trim: '#facc15', shorts: '#0f172a', skin: '#f1c27d', hair: '#1e293b',
    hairStyle: 'slick', number: '1', numberColor: '#fef08a', aura: '#22c55e', gkGloves: true, celebration: 'arms-up',
  },
  'nature-soccer-beckenbauer': {
    jersey: '#f8fafc', trim: '#0f172a', shorts: '#0f172a', skin: '#fde2c4', hair: '#78350f',
    hairStyle: 'short', number: '5', numberColor: '#0f172a', aura: '#16a34a', celebration: 'arms-wide',
  },
  'nature-soccer-kagawa': {
    jersey: '#facc15', trim: '#0f172a', shorts: '#0f172a', skin: '#f3d2b3', hair: '#1e293b',
    hairStyle: 'spiky', number: '10', numberColor: '#0f172a', aura: '#22c55e', celebration: 'kick',
  },
  'nature-soccer-doan': {
    jersey: '#1d4ed8', trim: '#22c55e', shorts: '#1e3a8a', skin: '#f1c27d', hair: '#0f172a',
    hairStyle: 'short', number: '8', numberColor: '#ffffff', aura: '#22c55e', celebration: 'arms-up',
  },
  'nature-soccer-vinicius': {
    jersey: '#f8fafc', trim: '#facc15', shorts: '#f8fafc', skin: '#8d5524', hair: '#0f172a',
    hairStyle: 'braids', number: '7', numberColor: '#0f172a', aura: '#22c55e', celebration: 'arms-wide',
  },
  'nature-soccer-bellingham': {
    jersey: '#f8fafc', trim: '#1e3a8a', shorts: '#f8fafc', skin: '#c68642', hair: '#0f172a',
    hairStyle: 'short', number: '5', numberColor: '#0f172a', aura: '#4ade80', celebration: 'arms-wide',
  },
};

export function renderSoccer32ExtendedSvg(
  resolvedId: string,
  partProps: Soccer32SvgPartProps
): React.ReactNode | null {
  const vis = SOCCER_VISUALS[resolvedId];
  if (!vis) return null;
  return <SoccerKaijuFigure vis={vis} partProps={partProps} />;
}
