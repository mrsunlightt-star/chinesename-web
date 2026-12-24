import type { CSSProperties } from 'react';
import styles from './NameRitual.module.css';

type ElementKey = 'wood' | 'fire' | 'earth' | 'metal' | 'water';

interface Palette {
  deep: string;
  mid: string;
  accent: string;
  light: string;
  glow: string;
  hair: string;
}

interface ElementSpec {
  key: ElementKey;
  char: string;
  x: number;
  y: number;
  scale: number;
  flip?: boolean;
  center?: boolean;
  tilt: number;
  beard: 'long' | 'short' | 'braided' | 'flowing' | 'wise';
  delay: number;
  palette: Palette;
}

const ELEMENTS: ElementSpec[] = [
  {
    key: 'fire',
    char: '火',
    x: 500,
    y: 208,
    scale: 0.78,
    center: true,
    tilt: 0,
    beard: 'short',
    delay: 0.12,
    palette: { deep: '#180807', mid: '#421712', accent: '#7d2a1c', light: '#d7a887', glow: '#ff7a4d', hair: '#6f675f' },
  },
  {
    key: 'wood',
    char: '木',
    x: 232,
    y: 286,
    scale: 0.86,
    tilt: -4,
    beard: 'long',
    delay: 0.04,
    palette: { deep: '#07110d', mid: '#143125', accent: '#2b5a41', light: '#9dc6ac', glow: '#56d99c', hair: '#261a11' },
  },
  {
    key: 'earth',
    char: '土',
    x: 768,
    y: 290,
    scale: 0.84,
    flip: true,
    tilt: 4,
    beard: 'braided',
    delay: 0.2,
    palette: { deep: '#150e05', mid: '#3b2c12', accent: '#6d5120', light: '#d5bd8d', glow: '#f5b94c', hair: '#1b120c' },
  },
  {
    key: 'water',
    char: '水',
    x: 246,
    y: 438,
    scale: 1.02,
    tilt: -2.5,
    beard: 'flowing',
    delay: 0.28,
    palette: { deep: '#050c18', mid: '#112740', accent: '#234d78', light: '#9abdd7', glow: '#66b6f2', hair: '#7e8e9a' },
  },
  {
    key: 'metal',
    char: '金',
    x: 754,
    y: 438,
    scale: 1.02,
    flip: true,
    tilt: 2.5,
    beard: 'wise',
    delay: 0.16,
    palette: { deep: '#0b1014', mid: '#27313a', accent: '#566672', light: '#c4d0d9', glow: '#c9def0', hair: '#b6bbbf' },
  },
];

const BEAMS: Array<{ key: ElementKey; d: string }> = [
  { key: 'fire', d: 'M 423 238 Q 448 290 486 354' },
  { key: 'fire', d: 'M 577 238 Q 552 290 514 354' },
  { key: 'wood', d: 'M 334 300 Q 398 314 480 360' },
  { key: 'earth', d: 'M 666 302 Q 602 316 520 360' },
  { key: 'water', d: 'M 360 448 Q 426 430 482 388' },
  { key: 'metal', d: 'M 640 448 Q 574 430 518 388' },
];

const TRIGRAMS = [7, 6, 5, 4, 3, 2, 1, 0];
const BAGUA_NAMES = ['乾', '兑', '离', '震', '巽', '坎', '艮', '坤'];
const BOOK_GLYPHS = Array.from('天地玄黄宇宙洪荒日月盈昃辰宿列张寒来暑往秋收冬藏');

const PAGE_LINES_LEFT = [0, 1, 2, 3, 4];

function RitualDefs() {
  return (
    <defs>
      <radialGradient id="rit-book-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffd27a" stopOpacity="0.9" />
        <stop offset="42%" stopColor="#f2a23f" stopOpacity="0.42" />
        <stop offset="100%" stopColor="#f2a23f" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="rit-skin" cx="50%" cy="80%" r="76%">
        <stop offset="0%" stopColor="#efc096" />
        <stop offset="46%" stopColor="#b07b54" />
        <stop offset="80%" stopColor="#5e3b27" />
        <stop offset="100%" stopColor="#26150e" />
      </radialGradient>
      <linearGradient id="rit-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f7de9f" />
        <stop offset="48%" stopColor="#c39843" />
        <stop offset="100%" stopColor="#6e501f" />
      </linearGradient>
      <linearGradient id="rit-cover" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#591612" />
        <stop offset="100%" stopColor="#210907" />
      </linearGradient>
      <linearGradient id="rit-page-left" x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0%" stopColor="#a88b5f" />
        <stop offset="58%" stopColor="#e4cfa4" />
        <stop offset="100%" stopColor="#fff3d2" />
      </linearGradient>
      <linearGradient id="rit-page-right" x1="1" y1="0" x2="0" y2="0.4">
        <stop offset="0%" stopColor="#af9164" />
        <stop offset="58%" stopColor="#ead7ae" />
        <stop offset="100%" stopColor="#fff7df" />
      </linearGradient>
      <linearGradient id="rit-vessel" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#5b321d" />
        <stop offset="34%" stopColor="#b37b45" />
        <stop offset="62%" stopColor="#7a4a28" />
        <stop offset="100%" stopColor="#472617" />
      </linearGradient>
      <linearGradient id="rit-vessel-lip" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#8d5a30" />
        <stop offset="45%" stopColor="#e5b974" />
        <stop offset="100%" stopColor="#8f572d" />
      </linearGradient>
      <filter id="rit-soft" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="8" />
      </filter>
      <radialGradient id="rit-flame" cx="50%" cy="72%" r="62%">
        <stop offset="0%" stopColor="#fff6d5" />
        <stop offset="38%" stopColor="#ffc16a" />
        <stop offset="78%" stopColor="#e85d25" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#c73216" stopOpacity="0" />
      </radialGradient>
      {ELEMENTS.map(el => (
        <g key={el.key}>
          <linearGradient id={`rit-cloak-${el.key}`} x1="0.1" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor={el.palette.mid} stopOpacity="0.82" />
            <stop offset="46%" stopColor={el.palette.deep} />
            <stop offset="100%" stopColor="#030202" />
          </linearGradient>
          <linearGradient id={`rit-robe-${el.key}`} x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor={el.palette.mid} stopOpacity="0.88" />
            <stop offset="46%" stopColor={el.palette.deep} />
            <stop offset="100%" stopColor="#050303" />
          </linearGradient>
          <linearGradient id={`rit-sleeve-${el.key}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={el.palette.mid} stopOpacity="0.9" />
            <stop offset="100%" stopColor={el.palette.deep} />
          </linearGradient>
          <linearGradient id={`rit-hair-${el.key}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={el.palette.hair} />
            <stop offset="55%" stopColor={el.palette.hair} stopOpacity="0.82" />
            <stop offset="100%" stopColor="#15100c" stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id={`rit-aura-${el.key}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={el.palette.glow} stopOpacity="0.38" />
            <stop offset="48%" stopColor={el.palette.mid} stopOpacity="0.16" />
            <stop offset="100%" stopColor={el.palette.deep} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`rit-orb-${el.key}`} cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="26%" stopColor={el.palette.light} stopOpacity="0.95" />
            <stop offset="58%" stopColor={el.palette.glow} stopOpacity="0.65" />
            <stop offset="100%" stopColor={el.palette.glow} stopOpacity="0" />
          </radialGradient>
        </g>
      ))}
    </defs>
  );
}

function CastingArm({ el }: { el: ElementSpec }) {
  const p = el.palette;
  return (
    <g
      className={styles.castingArm}
      style={{ '--arm-delay': `${el.delay}s` } as CSSProperties}
    >
      <path
        d="M 28 32 C 48 24 68 20 84 8 C 96 13 100 30 94 46 C 86 58 68 64 50 62 C 40 61 32 54 28 46 Z"
        fill={`url(#rit-sleeve-${el.key})`}
      />
      <path
        d="M 42 56 C 52 70 68 75 82 66 C 74 68 66 64 60 56 Z"
        fill={p.deep}
        opacity="0.9"
      />
      <path
        d="M 26 41 C 46 34 64 28 82 16 M 44 53 C 58 51 72 43 82 32"
        stroke={p.light}
        strokeOpacity="0.24"
        strokeWidth="1.2"
        fill="none"
      />
      <ellipse
        cx="86"
        cy="14"
        rx="8"
        ry="11"
        transform="rotate(35 86 14)"
        fill="#080504"
        stroke={p.light}
        strokeOpacity="0.35"
      />
      <path
        d="M 86 10 C 92 2 102 2 107 8 C 112 14 109 23 101 26 C 94 28 87 23 84 17 Z"
        fill="url(#rit-skin)"
      />
      <path
        d="M 102 8 C 108 6 114 9 115 13 M 105 14 C 111 14 116 18 115 22 M 101 20 C 107 22 111 26 109 30 M 94 5 C 98 0 104 0 108 3"
        stroke="#c99771"
        strokeWidth="1.7"
        fill="none"
        strokeLinecap="round"
      />
      <circle className={styles.orb} cx="108" cy="-4" r="11" fill={`url(#rit-orb-${el.key})`} />
      <circle cx="106.5" cy="-7" r="2.2" fill="#ffffff" opacity="0.85" />
    </g>
  );
}

function Beard({ el }: { el: ElementSpec }) {
  const { beard, palette } = el;
  if (beard === 'long') {
    return (
      <g>
        <path
          d="M -16 -39 C -21 -27 -20 -8 -10 9 C -7 15 -2 24 0 31 C 2 24 7 15 10 9 C 20 -8 21 -27 16 -39 C 9 -32 -9 -32 -16 -39 Z"
          fill={`url(#rit-hair-${el.key})`}
        />
        <path
          d="M -8 -21 C -9 -6 -4 8 0 20 C 4 8 9 -6 8 -21"
          fill="none"
          stroke={palette.light}
          strokeOpacity="0.35"
          strokeWidth="1.1"
        />
      </g>
    );
  }
  if (beard === 'braided') {
    return (
      <g>
        <path
          d="M -17 -39 C -21 -29 -18 -16 -11 -6 C -6 2 -2 10 0 20 C 2 10 6 2 11 -6 C 18 -16 21 -29 17 -39 C 9 -32 -9 -32 -17 -39 Z"
          fill={`url(#rit-hair-${el.key})`}
        />
        <path
          d="M -5 4 C -3 10 -1 15 0 22 C 1 15 3 10 5 4"
          fill="none"
          stroke={palette.light}
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        <circle cx="0" cy="13" r="1.8" fill={palette.glow} />
        <circle cx="0" cy="22" r="1.5" fill={palette.light} />
      </g>
    );
  }
  if (beard === 'flowing') {
    return (
      <g>
        <path
          d="M -16 -39 C -22 -24 -20 -4 -12 14 C -7 26 -4 38 0 48 C 3 36 8 25 13 13 C 20 -5 22 -25 16 -39 C 9 -32 -9 -32 -16 -39 Z"
          fill={`url(#rit-hair-${el.key})`}
        />
        <path
          d="M -9 -20 C -10 0 -4 22 0 41 C 4 22 10 0 9 -20 M -3 -12 C -3 4 0 20 0 33"
          fill="none"
          stroke={palette.light}
          strokeOpacity="0.4"
          strokeWidth="1.1"
        />
      </g>
    );
  }
  if (beard === 'wise') {
    return (
      <g>
        <path
          d="M -16 -40 C -20 -31 -19 -19 -12 -8 C -6 1 -2 10 0 21 C 2 10 6 1 12 -8 C 19 -19 20 -31 16 -40 C 9 -33 -9 -33 -16 -40 Z"
          fill={`url(#rit-hair-${el.key})`}
        />
        <path
          d="M -12 -28 C -18 -24 -22 -17 -24 -9 M 12 -28 C 18 -24 22 -17 24 -9"
          fill="none"
          stroke={palette.hair}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M -6 -22 C -6 -8 -2 5 0 15 C 2 5 6 -8 6 -22"
          fill="none"
          stroke={palette.light}
          strokeOpacity="0.35"
          strokeWidth="1"
        />
      </g>
    );
  }
  return (
    <g>
      <path
        d="M -16 -39 C -19 -31 -18 -21 -12 -13 C -7 -6 -2 1 0 8 C 2 1 7 -6 12 -13 C 18 -21 19 -31 16 -39 C 9 -32 -9 -32 -16 -39 Z"
        fill={`url(#rit-hair-${el.key})`}
      />
      <path
        d="M -8 -25 C -8 -16 -4 -8 0 -2 C 4 -8 8 -16 8 -25"
        fill="none"
        stroke={palette.light}
        strokeOpacity="0.45"
        strokeWidth="1"
      />
    </g>
  );
}

function Sorcerer({ el }: { el: ElementSpec }) {
  const p = el.palette;
  const vars = {
    '--delay': `${el.delay}s`,
    '--arm-delay': `${el.delay}s`,
  } as CSSProperties;

  return (
    <g transform={`translate(${el.x} ${el.y}) scale(${el.flip ? -el.scale : el.scale} ${el.scale}) rotate(${el.tilt} 0 40)`}>
      <g className={styles.sorcerer} style={vars}>
        <ellipse cx="0" cy="108" rx="82" ry="16" fill="#8b5a2b" opacity="0.24" filter="url(#rit-soft)" />
        <ellipse
          className={styles.aura}
          cx="0"
          cy="32"
          rx="98"
          ry="98"
          fill={`url(#rit-aura-${el.key})`}
        />

        {/* Seated robe silhouette: torso + cross-legged base */}
        <path
          d="M -34 -18 C -50 -4 -55 14 -54 34 C -70 46 -82 66 -82 92 C -76 109 -42 118 0 118 C 42 118 76 109 82 92 C 82 66 70 46 54 34 C 55 14 50 -4 34 -18 Z"
          fill={`url(#rit-cloak-${el.key})`}
        />
        <path
          d="M -42 8 C -28 -4 -14 -6 0 -4 C 14 -6 28 -4 42 8 L 34 34 C 20 26 10 24 0 26 C -10 24 -20 26 -34 34 Z"
          fill={p.deep}
          opacity="0.86"
        />

        {/* Cowl */}
        <path
          d="M -35 -33 C -36 -70 -20 -99 0 -105 C 20 -99 36 -70 35 -33 C 35 -8 24 8 0 15 C -24 8 -35 -8 -35 -33 Z"
          fill={`url(#rit-cloak-${el.key})`}
          stroke={p.light}
          strokeOpacity="0.16"
          strokeWidth="1.2"
        />

        {/* Inner hood shadow */}
        <path
          d="M -31 -34 C -32 -67 -18 -91 0 -97 C 18 -91 32 -67 31 -34 C 31 -8 21 8 0 14 C -21 8 -31 -8 -31 -34 Z"
          fill="#060302"
        />
        <path
          d="M -31 -33 C -32 -65 -18 -88 0 -95 C 18 -88 32 -65 31 -33"
          fill="none"
          stroke={p.light}
          strokeOpacity="0.18"
          strokeWidth="2"
        />
        <path
          d="M -29 -31 C -29 -62 -16 -85 0 -91 C 16 -85 29 -62 29 -31"
          fill="none"
          stroke="url(#rit-gold)"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <path
          d="M -35 -46 C -26 -62 -23 -79 -12 -96 M 35 -46 C 26 -62 23 -79 12 -96 M -46 -6 C -37 -11 -33 -21 -33 -29 M 46 -6 C 37 -11 33 -21 33 -29"
          fill="none"
          stroke={p.light}
          strokeOpacity="0.11"
          strokeWidth="1.3"
        />

        {/* Neck & collar */}
        <path d="M -20 14 L 0 42 L 20 14 L 27 28 L 0 56 L -27 28 Z" fill={p.deep} />
        <path d="M -18 17 L 0 40 L 18 17" stroke={p.light} strokeOpacity="0.5" strokeWidth="1.4" fill="none" />
        <path d="M -13 20 C -7 27 -3 32 0 37 C 3 32 7 27 13 20" stroke="#d4af37" strokeOpacity="0.32" strokeWidth="1" fill="none" />

        {/* Face */}
        <g className={styles.face}>
          <path
            d="M -15.5 -66 C -16.5 -81 -8 -90 0 -90 C 8 -90 16.5 -81 15.5 -66 C 16 -51 11 -34 0 -27 C -11 -34 -16 -51 -15.5 -66 Z"
            fill="url(#rit-skin)"
          />
          <path
            d="M 1 -89 C 10 -87 16 -79 15.5 -66 C 16 -51 11 -34 0 -27 C 6 -40 8.5 -55 7.5 -69 C 6.5 -79 4 -85 1 -89 Z"
            fill="#000000"
            opacity="0.34"
          />
          <path
            d="M -16 -68 C -14 -83 -6 -90 0 -90 C 8 -90 15 -82 16 -68 C 8 -77 -8 -77 -16 -68 Z"
            fill="#1a0b07"
            opacity="0.55"
          />
          <path
            d="M -16 -73 C -10 -80 10 -80 16 -73 C 16 -65 10 -61 0 -61 C -10 -61 -16 -65 -16 -73 Z"
            fill="#090403"
            opacity="0.36"
          />
          <path
            d="M -12 -55 C -9 -52 -8 -46 -10 -41 M 12 -55 C 9 -52 8 -46 10 -41"
            stroke="#f4d5b6"
            strokeOpacity="0.28"
            strokeWidth="1.3"
            fill="none"
            strokeLinecap="round"
          />
          <ellipse cx="-7.4" cy="-60.2" rx="5.8" ry="3.8" fill="#2b150d" opacity="0.34" />
          <ellipse cx="7.4" cy="-60.2" rx="5.8" ry="3.8" fill="#2b150d" opacity="0.34" />
          <path d="M -13.5 -64.6 C -10 -67.4 -5.5 -67.2 -2 -64.8" stroke="#24150e" strokeWidth="2.1" fill="none" strokeLinecap="round" />
          <path d="M 13.5 -64.6 C 10 -67.4 5.5 -67.2 2 -64.8" stroke="#24150e" strokeWidth="2.1" fill="none" strokeLinecap="round" />
          <path d="M -11.2 -59.8 Q -7.2 -62.4 -3.4 -59.8 Q -7.2 -57.4 -11.2 -59.8 Z" fill="#cdb89f" />
          <path d="M 3.4 -59.8 Q 7.2 -62.4 11.2 -59.8 Q 7.2 -57.4 3.4 -59.8 Z" fill="#cdb89f" />
          <circle cx="-7.1" cy="-59.8" r="1.7" fill="#3a2416" />
          <circle cx="7.1" cy="-59.8" r="1.7" fill="#3a2416" />
          <circle cx="-7.1" cy="-59.8" r="0.75" fill="#120906" />
          <circle cx="7.1" cy="-59.8" r="0.75" fill="#120906" />
          <circle cx="-7.6" cy="-60.4" r="0.5" fill={p.glow} opacity="0.9" />
          <circle cx="6.6" cy="-60.4" r="0.5" fill={p.glow} opacity="0.9" />
          <path
            d="M -11.3 -60 Q -7.2 -62.8 -3.3 -60 M 3.3 -60 Q 7.2 -62.8 11.3 -60"
            stroke="#2c1a12"
            strokeWidth="0.9"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M -10.5 -56.8 Q -7.2 -55.8 -4 -56.8 M 4 -56.8 Q 7.2 -55.8 10.5 -56.8"
            stroke="#5e3f2c"
            strokeOpacity="0.45"
            strokeWidth="0.7"
            fill="none"
          />
          <path
            d="M 0.4 -62 C 0.2 -56 0.8 -51 2.8 -47.6 C 1.3 -45.8 -1.3 -45.8 -2.8 -47 C -1.6 -47.8 -0.8 -49 -0.8 -51.5"
            fill="none"
            stroke="#6b4a34"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path d="M -2.2 -46.8 Q 0 -45.6 2.2 -46.8" stroke="#4a2c1d" strokeWidth="1" fill="none" strokeLinecap="round" />
          <path
            d="M -13.8 -52 C -13.2 -45 -11.4 -39 -8.6 -34 M 13.8 -52 C 13.2 -45 11.4 -39 8.6 -34"
            stroke="#6e4a33"
            strokeOpacity="0.42"
            strokeWidth="0.9"
            fill="none"
          />
          <path
            d="M -7 -41.5 Q -8.5 -37 -7.5 -33 M 7 -41.5 Q 8.5 -37 7.5 -33"
            stroke="#6e4a33"
            strokeOpacity="0.38"
            strokeWidth="0.75"
            fill="none"
          />
          <path d="M -5.2 -36.4 Q 0 -38.4 5.2 -36.4" stroke="#4b241b" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <path d="M -3.5 -34.4 Q 0 -33.2 3.5 -34.4" stroke="#b98067" strokeOpacity="0.5" strokeWidth="0.8" fill="none" />
          <path
            d="M 14.5 -62 C 15.5 -50 11 -36 2 -28 C 7 -39 10 -52 9.5 -65 Z"
            fill={p.glow}
            opacity="0.2"
          />
          <ellipse cx="6.5" cy="-47" rx="4" ry="2.2" fill={p.glow} opacity="0.1" />
        </g>

        <Beard el={el} />

        {/* Hood rim light */}
        <path
          d="M 0 -108 C 16 -99 34 -73 46 -47 C 61 -27 63 4 48 28"
          stroke={p.glow}
          strokeOpacity="0.38"
          strokeWidth="1.8"
          fill="none"
        />
        <path
          d="M -24 -72 C -10 -83 10 -83 24 -72"
          stroke="url(#rit-gold)"
          strokeOpacity="0.45"
          strokeWidth="1.6"
          fill="none"
        />
        <circle cx="0" cy="-82" r="2.5" fill={p.glow} />
        <circle cx="0" cy="-82" r="4.4" fill="none" stroke="url(#rit-gold)" strokeOpacity="0.55" />
        <path
          d="M 34 -36 C 35 -69 20 -97 0 -104 C 20 -99 37 -70 36 -33 C 36 -9 26 8 0 15"
          fill="none"
          stroke={p.glow}
          strokeOpacity="0.24"
          strokeWidth="5"
          filter="url(#rit-soft)"
        />
        {el.key === 'metal' && (
          <path d="M 0 -91 A 8.5 8.5 0 1 0 0 -73 A 6.6 6.6 0 1 1 0 -91 Z" fill={p.light} opacity="0.62" />
        )}
        {el.key === 'fire' && (
          <path d="M -9 -89 C -5 -100 0 -108 0 -108 C 0 -108 5 -100 9 -89 C 4 -94 -4 -94 -9 -89 Z" fill={p.glow} opacity="0.55" />
        )}
        {el.key === 'earth' && (
          <path d="M -16 -87 L -10 -96 L 0 -90 L 10 -96 L 16 -87" stroke={p.light} strokeOpacity="0.55" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
        )}
        {el.key === 'wood' && (
          <path d="M -18 -76 C -26 -84 -20 -94 -12 -92 M 18 -76 C 26 -84 20 -94 12 -92" stroke={p.light} strokeOpacity="0.45" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        )}
        {el.key === 'water' && (
          <path d="M 0 -94 C 4 -88 6 -84 0 -80 C -6 -84 -4 -88 0 -94 Z" fill={p.light} opacity="0.62" />
        )}

        {/* Shoulder mantle & inner collar */}
        <path
          d="M -52 28 C -38 8 -19 -1 0 -3 L 0 16 C -13 17 -26 25 -36 41 C -43 37 -49 33 -52 28 Z"
          fill={`url(#rit-sleeve-${el.key})`}
          stroke="url(#rit-gold)"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <path
          d="M 52 28 C 38 8 19 -1 0 -3 L 0 16 C 13 17 26 25 36 41 C 43 37 49 33 52 28 Z"
          fill={`url(#rit-sleeve-${el.key})`}
          stroke="url(#rit-gold)"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <path
          d="M -45 28 C -32 15 -17 8 -3 6 M 45 28 C 32 15 17 8 3 6"
          stroke="url(#rit-gold)"
          strokeOpacity="0.24"
          strokeWidth="1.1"
          fill="none"
        />
        <path
          d="M 52 28 C 38 8 19 -1 0 -3"
          fill="none"
          stroke={p.glow}
          strokeOpacity="0.32"
          strokeWidth="1.6"
        />
        <path
          d="M -22 14 L 0 52 L 22 14 L 16 12 L 0 40 L -16 12 Z"
          fill={p.deep}
          stroke="url(#rit-gold)"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path
          d="M -11 16 L 0 34 L 11 16"
          stroke={p.light}
          strokeOpacity="0.42"
          strokeWidth="1.1"
          fill="none"
        />
        {/* Waist sash */}
        <path
          d="M -48 58 C -26 66 26 66 48 58 L 44 72 C 20 80 -20 80 -44 72 Z"
          fill={p.accent ?? p.deep}
          stroke="url(#rit-gold)"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
        <path
          d="M -46 62 C -20 70 20 70 46 62"
          stroke="url(#rit-gold)"
          strokeOpacity="0.32"
          strokeWidth="1"
          fill="none"
        />
        {/* Lower robe folds & knee shadows */}
        <path
          d="M -54 72 C -46 86 -30 96 -12 102 M 54 72 C 46 86 30 96 12 102 M -30 74 C -28 88 -22 100 -14 108 M 30 74 C 28 88 22 100 14 108 M 0 74 C 0 88 0 100 0 110"
          fill="none"
          stroke="#000000"
          strokeOpacity="0.28"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M -78 92 C -66 80 -48 78 -34 88 M 78 92 C 66 80 48 78 34 88"
          fill="none"
          stroke={p.light}
          strokeOpacity="0.18"
          strokeWidth="1.4"
        />
        <path
          d="M -82 92 C -74 110 -40 118 0 118 C 40 118 74 110 82 92"
          stroke="url(#rit-gold)"
          strokeOpacity="0.42"
          strokeWidth="1.6"
          fill="none"
        />
        <path
          d="M -80 99 C -58 114 58 114 80 99"
          stroke={p.light}
          strokeOpacity="0.14"
          strokeWidth="0.9"
          fill="none"
        />
        {el.key === 'earth' && (
          <g fill={p.light} opacity="0.62">
            {[-14, -7, 0, 7, 14].map((bx, i) => (
              <circle key={i} cx={bx} cy={49 + Math.abs(bx) * 0.18} r="2.1" />
            ))}
          </g>
        )}

        {/* Element emblem */}
        <g transform="translate(0 66)">
          <circle r="12.5" fill="#0d0907" stroke="url(#rit-gold)" strokeWidth="1.6" />
          <circle r="9" fill="none" stroke={p.glow} strokeOpacity="0.45" strokeWidth="0.8" />
          <text
            y="4.5"
            textAnchor="middle"
            fontSize="12"
            fontFamily="var(--font-kaiti-ui), serif"
            fill="url(#rit-gold)"
          >
            {el.char}
          </text>
        </g>

        {/* Resting sleeve & hand */}
        {!el.center && (
          <g>
            <path
              d="M -46 34 C -58 52 -48 76 -24 84 C -12 88 2 82 10 74 C 6 66 -6 62 -18 64 C -26 56 -30 46 -32 36 Z"
              fill={`url(#rit-sleeve-${el.key})`}
            />
            <path
              d="M -22 70 C -12 66 -2 68 4 74 C 4 80 -2 85 -11 84 C -17 83 -22 77 -22 70 Z"
              fill="url(#rit-skin)"
            />
            <path
              d="M 2 74 C 8 73 12 76 12 80 M -2 80 C 3 81 6 84 5 87 M -21 78 C -15 74 -10 71 -6 72"
              stroke="#c99771"
              strokeWidth="1.3"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M -34 48 C -40 60 -34 76 -20 82"
              stroke={p.light}
              strokeOpacity="0.24"
              strokeWidth="1.1"
              fill="none"
            />
          </g>
        )}

        {/* Casting arm(s) */}
        <CastingArm el={el} />
        {el.center && (
          <g transform="scale(-1 1)">
            <CastingArm el={el} />
          </g>
        )}

        {/* Elemental motes */}
        {[
          [-70, -68, 2],
          [54, -92, 1.5],
          [-92, 22, 1.3],
          [82, -28, 2.1],
        ].map(([cx, cy, r], i) => (
          <circle
            key={i}
            className={styles.mote}
            cx={cx}
            cy={cy}
            r={r}
            fill={p.glow}
            style={{ '--mote-delay': `${i * 0.6 + el.delay}s` } as CSSProperties}
          />
        ))}
      </g>
    </g>
  );
}

function SigilRing() {
  return (
    <g transform="translate(500 438) scale(1 0.42)">
      <g className={styles.sigilRing}>
        <circle r="322" fill="none" stroke="#b6852e" strokeOpacity="0.68" strokeWidth="2" strokeDasharray="3 9" />
        <circle r="294" fill="none" stroke="#d05237" strokeOpacity="0.46" strokeWidth="1.2" />
        <circle r="242" fill="none" stroke="#b6852e" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="26 13" />
        <circle r="176" fill="none" stroke="#d05237" strokeOpacity="0.36" strokeWidth="1" />
        <rect x="-124" y="-124" width="248" height="248" fill="none" stroke="#b6852e" strokeOpacity="0.4" strokeWidth="1" />
        <rect x="-124" y="-124" width="248" height="248" fill="none" stroke="#b6852e" strokeOpacity="0.28" strokeWidth="1" transform="rotate(45)" />
        {BAGUA_NAMES.map((name, index) => (
          <text
            key={name}
            transform={`rotate(${index * 45}) translate(0 -307)`}
            textAnchor="middle"
            fontSize="10"
            fontFamily="var(--font-kaiti-ui), serif"
            fill="#9b6a2a"
            opacity="0.78"
          >
            {name}
          </text>
        ))}
        {TRIGRAMS.map((pattern, idx) => (
          <g key={idx} transform={`rotate(${idx * 45}) translate(0 -268)`}>
            {[0, 1, 2].map(line => {
              const solid = (pattern >> (2 - line)) & 1;
              const y = -8 + line * 8;
              return solid ? (
                <rect key={line} x="-15" y={y} width="30" height="3.2" rx="1.4" fill="#b07a2b" opacity="0.78" />
              ) : (
                <g key={line}>
                  <rect x="-15" y={y} width="12.5" height="3.2" rx="1.4" fill="#b07a2b" opacity="0.78" />
                  <rect x="2.5" y={y} width="12.5" height="3.2" rx="1.4" fill="#b07a2b" opacity="0.78" />
                </g>
              );
            })}
          </g>
        ))}
      </g>
    </g>
  );
}

function Book({ className }: { className?: string }) {
  return (
    <g className={className} transform="translate(500 376)">
      <ellipse className={styles.bookGlow} cx="0" cy="12" rx="168" ry="86" fill="url(#rit-book-glow)" />
      <g className={styles.bookFloat}>
        <g className={styles.bookOpen}>
          {/* Page block thickness */}
          <path
            d="M -86 5 C -58 -7 -29 -3 0 14 C 29 -3 58 -7 86 5 L 79 56 C 52 44 26 48 0 63 C -26 48 -52 44 -79 56 Z"
            fill="#6d5332"
            stroke="#2a170b"
            strokeWidth="1"
          />
          {/* Leather cover */}
          <path
            d="M -94 1 C -62 -13 -31 -8 0 9 C 31 -8 62 -13 94 1 L 86 59 C 55 45 28 49 0 65 C -28 49 -55 45 -86 59 Z"
            fill="url(#rit-cover)"
            stroke="url(#rit-gold)"
            strokeOpacity="0.62"
            strokeWidth="1.6"
          />
          <path
            d="M -88 5 C -58 -7 -29 -2 0 15 C 29 -2 58 -7 88 5 L 81 54 C 53 42 26 46 0 61 C -26 46 -53 42 -81 54 Z"
            fill="none"
            stroke="#e2bd71"
            strokeOpacity="0.28"
            strokeWidth="0.9"
          />
          {/* Offset page edges */}
          <path
            d="M 0 5 C -29 -8 -60 -8 -85 3 M 0 5 C 29 -8 60 -8 85 3 M 0 8 C -29 -5 -58 -5 -83 5 M 0 8 C 29 -5 58 -5 83 5"
            fill="none"
            stroke="#b08f58"
            strokeOpacity="0.5"
            strokeWidth="0.8"
          />
          {/* Left pages */}
          <path
            d="M 0 2 C -28 -12 -59 -12 -84 0 L -78 45 C -52 34 -25 36 0 48 Z"
            fill="url(#rit-page-left)"
            stroke="#b08f58"
            strokeWidth="0.9"
          />
          <path
            d="M -4 -3 C -30 -15 -57 -14 -78 -5 L -72 34 C -49 25 -24 27 -2 38 Z"
            fill="#f5e6c4"
            opacity="0.28"
          />
          {/* Right pages */}
          <path
            d="M 0 2 C 28 -12 59 -12 84 0 L 78 45 C 52 34 25 36 0 48 Z"
            fill="url(#rit-page-right)"
            stroke="#b08f58"
            strokeWidth="0.9"
          />
          <path
            d="M 4 -3 C 30 -15 57 -14 78 -5 L 72 34 C 49 25 24 27 2 38 Z"
            fill="#fff3d4"
            opacity="0.28"
          />
          {/* Gilded page edges */}
          <path
            d="M 0 2 C -28 -12 -59 -12 -84 0 M 0 2 C 28 -12 59 -12 84 0"
            fill="none"
            stroke="url(#rit-gold)"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          {/* Handwritten columns */}
          {BOOK_GLYPHS.slice(0, 16).map((glyph, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            return (
              <text
                key={`l-${i}`}
                x={-66 + col * 14 + row * 1.1}
                y={11 + row * 8 + col * 0.55}
                fontSize="5.4"
                textAnchor="middle"
                fontFamily="var(--font-kaiti-ui), serif"
                fill="#4d2c18"
                opacity="0.48"
              >
                {glyph}
              </text>
            );
          })}
          {BOOK_GLYPHS.slice(16, 32).map((glyph, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            return (
              <text
                key={`r-${i}`}
                x={66 - col * 14 - row * 1.1}
                y={11 + row * 8 + col * 0.55}
                fontSize="5.4"
                textAnchor="middle"
                fontFamily="var(--font-kaiti-ui), serif"
                fill="#4d2c18"
                opacity="0.48"
              >
                {glyph}
              </text>
            );
          })}
          {/* Faint ruled columns */}
          {PAGE_LINES_LEFT.map(i => (
            <path
              key={i}
              d={`M ${-72 + i * 15} 8 C ${-68 + i * 15} 18 ${-68 + i * 15} 28 ${-64 + i * 15} 38 M ${72 - i * 15} 8 C ${68 - i * 15} 18 ${68 - i * 15} 28 ${64 - i * 15} 38`}
              fill="none"
              stroke="#7d5b31"
              strokeOpacity="0.16"
              strokeWidth="0.5"
            />
          ))}
          {/* Spine & ribbon */}
          <path d="M 0 3 C -1.5 18 -1.5 34 0 49" stroke="#2b0c09" strokeWidth="3.4" fill="none" opacity="0.7" />
          <path d="M -2.5 3 C -4 18 -4 33 -2 47" stroke="#fff7df" strokeOpacity="0.32" strokeWidth="0.9" fill="none" />
          <path d="M -6 46 C -12 60 -5 73 3 82 L 11 64 Z" fill="#a61d18" opacity="0.95" />
          <path d="M -6 46 C -10 56 -8 66 -2 74" stroke="#e77e62" strokeOpacity="0.45" strokeWidth="0.8" fill="none" />
          <path
            d="M 0 3 C -30 -9 -61 -9 -86 1 M 0 3 C 30 -9 61 -9 86 1"
            fill="none"
            stroke="#fff1c7"
            strokeOpacity="0.4"
            strokeWidth="1.1"
          />
          {/* Glowing sigil on the pages */}
          <g opacity="0.55">
            <circle cx="0" cy="24" r="14" fill="none" stroke="#ffcf86" strokeWidth="0.8" />
            <path d="M 0 10 L 4 24 L 0 38 L -4 24 Z" fill="none" stroke="#ffcf86" strokeWidth="0.7" />
          </g>
        </g>
      </g>
    </g>
  );
}

export default function RitualScene() {
  return (
    <svg
      className={styles.sceneSvg}
      viewBox="0 0 1000 620"
      role="presentation"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <RitualDefs />

      {/* Backdrop */}
      {/* Floor & sigil */}
      <ellipse cx="500" cy="458" rx="432" ry="172" fill="none" stroke="#b57d3c" strokeOpacity="0.22" strokeWidth="1.4" />
      <ellipse cx="500" cy="458" rx="452" ry="182" fill="none" stroke="#b57d3c" strokeOpacity="0.13" strokeWidth="1" />
      <SigilRing />

      {/* Distant embers */}
      {[
        [120, 220, 1.8],
        [188, 430, 1.4],
        [310, 150, 1.6],
        [402, 108, 1.1],
        [614, 92, 1.5],
        [708, 164, 1.2],
        [856, 280, 1.7],
        [884, 472, 1.3],
        [786, 540, 1.1],
        [452, 566, 1.3],
      ].map(([cx, cy, r], i) => (
        <circle
          key={i}
          className={styles.ember}
          cx={cx}
          cy={cy}
          r={r}
          fill={i % 2 ? '#d98b2f' : '#d4523c'}
          style={{ '--ember-delay': `${i * 0.42}s` } as CSSProperties}
        />
      ))}

      {/* Back to front figures */}
      {ELEMENTS.map(el => (
        <Sorcerer key={el.key} el={el} />
      ))}

      {/* Energy beams converging on the book */}
      <g className={styles.beams}>
        {BEAMS.map((beam, idx) => {
          const palette = ELEMENTS.find(e => e.key === beam.key)!.palette;
          return (
            <path
              key={idx}
              className={styles.beam}
              d={beam.d}
              fill="none"
              stroke={palette.accent}
              strokeWidth="3"
              strokeLinecap="round"
              style={{ '--beam-delay': `${idx * 0.08}s` } as CSSProperties}
            />
          );
        })}
      </g>

      {/* Altar & floating tome */}
      <g transform="translate(500 470)">
        <ellipse cx="0" cy="48" rx="126" ry="24" fill="#c79a56" opacity="0.16" filter="url(#rit-soft)" />
        <ellipse cx="0" cy="24" rx="96" ry="18" fill="none" stroke="#c7923f" strokeOpacity="0.32" strokeWidth="1.4" />
        <ellipse cx="0" cy="24" rx="70" ry="12" fill="none" stroke="#c7923f" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 6" />
      </g>
      <Book />

      {/* Foreground braziers */}
      {[132, 868].map((x, i) => (
        <g key={x} transform={`translate(${x} 552)`}>
          <ellipse cx="0" cy="27" rx="40" ry="9" fill="#7a4a23" opacity="0.17" />
          <path d="M -36 2 L 36 2 L 27 24 L -27 24 Z" fill="url(#rit-vessel)" stroke="#d8aa62" strokeOpacity="0.55" />
          <ellipse cx="0" cy="2" rx="36" ry="11" fill="url(#rit-vessel-lip)" stroke="#e8c98e" strokeOpacity="0.6" />
          <path d="M -28 22 Q 0 32 28 22" fill="none" stroke="#e4b672" strokeOpacity="0.32" />
          <circle cx="0" cy="-13" r="44" fill="url(#rit-book-glow)" opacity="0.34" />
          <g className={styles.brazierFlame} style={{ '--flame-delay': `${i * 0.28}s` } as CSSProperties}>
            <path
              d="M -20 -1 C -16 -11 -21 -19 -13 -31 C -12 -21 -6 -18 -5 -8 C -2 -13 0 -18 1 -24 C 7 -14 16 -9 13 0 C 5 6 -10 6 -20 -1 Z"
              fill="url(#rit-flame)"
            />
            <path
              d="M -6 -3 C -4 -9 -2 -13 0 -18 C 2 -13 5 -9 6 -3 C 3 1 -3 1 -6 -3 Z"
              fill="#fff4cd"
              opacity="0.78"
            />
          </g>
        </g>
      ))}

    </svg>
  );
}
