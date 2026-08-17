import { motion } from 'framer-motion';
import type { MotionStyle } from 'framer-motion';
import type { CSSProperties } from 'react';

/**
 * Warli-inspired tribal art — hand-drawn SVG motifs.
 * Authentic Warli uses simple geometric forms: circles, triangles, squares
 * composed into humans, animals, trees, and the iconic Tarpa (circular dance).
 *
 * In this theme the Warli art is PROMINENT — drawn in warm cream on the
 * dark earthy background, acting as a key visual language, not faint texture.
 */

const stroke = '#F5E6CC';

/* round floats so SSR and client markup match exactly */
const r = (n: number) => Math.round(n * 1000) / 1000;

/* ── Atomic Warli figures ─────────────────────────────────────── */

function WarliHuman({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  const k = flip ? -1 : 1;
  return (
    <g
      stroke={stroke}
      strokeWidth={1.6}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform={`translate(${r(x)},${r(y)}) scale(${s})`}
    >
      {/* head */}
      <circle cx="0" cy="-11" r="3.5" fill={stroke} stroke="none" />
      {/* body */}
      <path d="M0 -7.5 L0 7" strokeWidth={1.8} />
      {/* arms — the signature Warli bent-arm pose */}
      <path d={`M0 -3.5 Q -7.5 ${k * -2} -12 ${k * 3.5}`} />
      <path d={`M0 -3.5 Q 7.5 ${k * -2} 12 ${k * 3.5}`} />
      {/* legs — wide stance */}
      <path d="M0 7 Q -4.5 12 -9 18" />
      <path d="M0 7 Q 4.5 12 9 18" />
    </g>
  );
}

function WarliTree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g stroke={stroke} strokeWidth={1.5} fill="none" strokeLinecap="round" transform={`translate(${r(x)},${r(y)}) scale(${s})`}>
      <path d="M0 0 L0 -38" strokeWidth={1.8} />
      <path d="M0 -15 Q -11 -19 -19 -28" />
      <path d="M0 -15 Q 11 -19 19 -28" />
      <path d="M0 -24 Q -8 -28 -14 -34" />
      <path d="M0 -24 Q 8 -28 14 -34" />
      <path d="M0 -32 Q -4 -36 -8 -40" />
      <path d="M0 -32 Q 4 -36 8 -40" />
      {/* leaves */}
      <ellipse cx="-19" cy="-28" rx="3" ry="2" fill={stroke} stroke="none" />
      <ellipse cx="19" cy="-28" rx="3" ry="2" fill={stroke} stroke="none" />
      <ellipse cx="-14" cy="-34" rx="2.5" ry="1.8" fill={stroke} stroke="none" />
      <ellipse cx="14" cy="-34" rx="2.5" ry="1.8" fill={stroke} stroke="none" />
      {/* two birds perched */}
      <path d="M-19 -31 q -2 -3 -4 -1 q 2 -1 4 1" fill={stroke} stroke="none" />
      <path d="M19 -31 q 2 -3 4 -1 q -2 -1 -4 1" fill={stroke} stroke="none" />
    </g>
  );
}

function WarliBird({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  const k = flip ? -1 : 1;
  return (
    <g stroke={stroke} strokeWidth={1.5} fill="none" strokeLinecap="round" transform={`translate(${r(x)},${r(y)}) scale(${s * k}, ${s})`}>
      <path d="M0 0 Q -12 -5 -18 3" />
      <path d="M0 0 Q 12 -5 18 3" />
      <circle cx="0" cy="-1.5" r="2.2" fill={stroke} stroke="none" />
      <path d="M0 1.5 L -2.5 6 M0 1.5 L2.5 6" />
    </g>
  );
}

function WarliPeacock({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g stroke={stroke} strokeWidth={1.4} fill="none" strokeLinecap="round" transform={`translate(${r(x)},${r(y)}) scale(${s})`}>
      <circle cx="0" cy="-9" r="2.8" fill={stroke} stroke="none" />
      <path d="M0 -7 L0 5" />
      <path d="M0 5 L-4.5 11 M0 5 L4.5 11" />
      <path d="M0 -4 L -11 -2" />
      {/* fan tail */}
      <path d="M0 -4 Q 16 -11 20 3 Q 11 0 7 7" />
      <path d="M0 -4 Q 13 -7 16 7 Q 9 2 7 9" />
      <circle cx="18" cy="-3" r="1.6" fill={stroke} stroke="none" />
      <circle cx="14" cy="3" r="1.4" fill={stroke} stroke="none" />
    </g>
  );
}

function WarliHut({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g stroke={stroke} strokeWidth={1.5} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${r(x)},${r(y)}) scale(${s})`}>
      <path d="M-15 9 L-15 -4 L0 -15 L15 -4 L15 9 Z" />
      <path d="M-15 -4 L15 -4" />
      <path d="M-5 9 L-5 -2 L5 -2 L5 9" />
      <path d="M0 -15 L0 -22" />
      <path d="M0 -22 L-4 -19 M0 -22 L4 -19" />
    </g>
  );
}

function WarliSun({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g stroke={stroke} strokeWidth={1.4} fill="none" strokeLinecap="round" transform={`translate(${r(x)},${r(y)}) scale(${s})`}>
      <circle cx="0" cy="0" r="9" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={r(Math.cos(a) * 11)} y1={r(Math.sin(a) * 11)} x2={r(Math.cos(a) * 17)} y2={r(Math.sin(a) * 17)} />;
      })}
    </g>
  );
}

function WarliCow({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g stroke={stroke} strokeWidth={1.4} fill="none" strokeLinecap="round" transform={`translate(${r(x)},${r(y)}) scale(${s})`}>
      {/* body */}
      <path d="M-10 0 Q -10 -6 -4 -6 L 6 -6 Q 12 -6 12 0 L 12 4 L -10 4 Z" />
      {/* head */}
      <circle cx="-13" cy="-3" r="3" fill={stroke} stroke="none" />
      {/* horns */}
      <path d="M-15 -6 L-18 -10 M-11 -6 L-8 -10" />
      {/* legs */}
      <path d="M-7 4 L-7 10 M-2 4 L-2 10 M4 4 L4 10 M9 4 L9 10" />
      {/* tail */}
      <path d="M12 -2 Q 16 -2 16 4" />
    </g>
  );
}

function WarliFishScale({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g stroke={stroke} strokeWidth={1.2} fill="none" transform={`translate(${r(x)},${r(y)}) scale(${s})`}>
      <path d="M-11 0 A 11 11 0 0 1 11 0" />
      <path d="M-7 0 A 7 7 0 0 1 7 0" />
    </g>
  );
}

/* ── Composite scenes ────────────────────────────────────────── */

/* Circular Tarpa dance — the icon of Warli */
export function WarliTarpa({ size = 320, className = '', style }: { size?: number; className?: string; style?: CSSProperties }) {
  const cx = size / 2;
  const cy = size / 2;
  const rad = size / 2 - 16;
  const dancers = 12;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} style={style} aria-hidden="true">
      <circle cx={cx} cy={cy} r={rad} stroke={stroke} strokeWidth="1.2" fill="none" opacity="0.55" />
      <circle cx={cx} cy={cy} r={rad * 0.62} stroke={stroke} strokeWidth="1" fill="none" opacity="0.45" />
      <circle cx={cx} cy={cy} r={rad * 0.3} stroke={stroke} strokeWidth="0.8" fill="none" opacity="0.3" />
      {/* central musician with tarpa (horn) */}
      <g transform={`translate(${r(cx)}, ${r(cy)})`}>
        <circle cx="0" cy="-7" r="3.5" fill={stroke} stroke="none" />
        <path d="M0 -4 L0 9" stroke={stroke} strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M0 -1.5 Q -7 0 -11 5" stroke={stroke} strokeWidth="1.5" fill="none" />
        <path d="M0 -1.5 Q 7 0 11 5" stroke={stroke} strokeWidth="1.5" fill="none" />
        <path d="M0 9 L-4.5 15 M0 9 L4.5 15" stroke={stroke} strokeWidth="1.5" fill="none" />
        {/* tarpa horn */}
        <path d="M11 5 Q 18 3 20 10 Q 16 9 13 7" stroke={stroke} strokeWidth="1.3" fill="none" />
      </g>
      {Array.from({ length: dancers }).map((_, i) => {
        const a = (i / dancers) * Math.PI * 2 - Math.PI / 2;
        const x = r(cx + Math.cos(a) * rad);
        const y = r(cy + Math.sin(a) * rad);
        return <WarliHuman key={i} x={x} y={y} s={0.95} flip={i % 2 === 0} />;
      })}
      {Array.from({ length: dancers / 2 + 2 }).map((_, i) => {
        const a = (i / (dancers / 2 + 2)) * Math.PI * 2 - Math.PI / 2 + 0.2;
        const x = r(cx + Math.cos(a) * rad * 0.62);
        const y = r(cy + Math.sin(a) * rad * 0.62);
        return <WarliHuman key={`b-${i}`} x={x} y={y} s={0.65} flip={i % 2 === 1} />;
      })}
    </svg>
  );
}

/* Village scene — sun, huts, trees, people, animals */
export function WarliVillage({ width = 480, height = 220, className = '', style }: { width?: number; height?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} style={style} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {/* ground line with texture */}
      <line x1="0" y1={height - 28} x2={width} y2={height - 28} stroke={stroke} strokeWidth="1.2" opacity="0.5" />
      {Array.from({ length: Math.floor(width / 30) }).map((_, i) => (
        <line key={i} x1={i * 30 + 5} y1={height - 28} x2={i * 30 + 12} y2={height - 23} stroke={stroke} strokeWidth="0.8" opacity="0.4" />
      ))}
      <WarliSun x={width - 54} y={52} s={1.3} />
      <WarliTree x={58} y={height - 28} s={1.4} />
      <WarliTree x={width - 72} y={height - 28} s={1.2} />
      <WarliHut x={152} y={height - 28} s={1.3} />
      <WarliHut x={300} y={height - 28} s={1.05} />
      <WarliHuman x={214} y={height - 28} s={1.15} />
      <WarliHuman x={244} y={height - 28} s={1.05} flip />
      <WarliHuman x={364} y={height - 28} s={0.95} />
      <WarliCow x={118} y={height - 20} s={1.2} />
      <WarliPeacock x={392} y={height - 28} s={1.4} />
      <WarliBird x={width - 138} y={64} s={1} />
      <WarliBird x={width - 96} y={94} s={0.8} flip />
      <WarliFishScale x={200} y={42} s={1.1} />
      <WarliFishScale x={244} y={42} s={1.1} />
      <WarliFishScale x={288} y={42} s={1.1} />
    </svg>
  );
}

/* Horizontal border / divider pattern */
export function WarliBorder({ width = 1200, height = 60, className = '', style }: { width?: number; height?: number; className?: string; style?: CSSProperties }) {
  const segs = Math.floor(width / 72);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} style={style} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <line x1="0" y1={height / 2} x2={width} y2={height / 2} stroke={stroke} strokeWidth="1.2" opacity="0.55" />
      {Array.from({ length: segs }).map((_, i) => {
        const x = (i + 0.5) * (width / segs);
        return (
          <g key={i}>
            {/* alternating triangle + diamond + human rhythm */}
            <polygon
              points={`${x},${height / 2 + 9} ${x - 9},${height / 2} ${x + 9},${height / 2}`}
              stroke={stroke}
              strokeWidth="1.2"
              fill="none"
            />
            {i % 3 === 1 && (
              <polygon
                points={`${x},${height / 2 - 6} ${x + 6},${height / 2} ${x},${height / 2 + 6} ${x - 6},${height / 2}`}
                stroke={stroke}
                strokeWidth="1"
                fill="none"
              />
            )}
            {i % 3 === 2 && <circle cx={x} cy={height / 2} r="2" fill={stroke} stroke="none" />}
          </g>
        );
      })}
    </svg>
  );
}

/* Single tree (for corners / accents) */
export function WarliTreeStandalone({ size = 160, className = '', style }: { size?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 120 170" width={size} height={size * (170 / 120)} className={className} style={style} aria-hidden="true">
      <WarliTree x={60} y={158} s={3.6} />
    </svg>
  );
}

/* Corner cluster motif */
export function WarliCluster({ size = 200, className = '', style }: { size?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={style} aria-hidden="true">
      <circle cx="100" cy="100" r="92" stroke={stroke} strokeWidth="1" fill="none" opacity="0.4" />
      <circle cx="100" cy="100" r="64" stroke={stroke} strokeWidth="0.8" fill="none" opacity="0.3" />
      <WarliTree x={36} y={172} s={1.7} />
      <WarliTree x={172} y={172} s={1.4} />
      <WarliPeacock x={152} y={62} s={1.5} />
      <WarliBird x={42} y={52} s={1.1} />
      <WarliBird x={62} y={80} s={0.85} flip />
      <WarliHuman x={100} y={152} s={1.3} />
      <WarliHuman x={84} y={152} s={1.1} flip />
      <WarliHuman x={116} y={152} s={1.1} />
      <WarliSun x={100} y={40} s={1} />
    </svg>
  );
}

/* Animated Tarpa that rotates slowly */
export function WarliTarpaAnimated({ size = 320, className = '', style, duration = 140 }: { size?: number; className?: string; style?: CSSProperties; duration?: number }) {
  return (
    <motion.div
      className={className}
      style={style as MotionStyle}
      animate={{ rotate: 360 }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
    >
      <WarliTarpa size={size} />
    </motion.div>
  );
}

/* Procession — a row of walking Warli figures (for section separators) */
export function WarliProcession({ width = 800, height = 80, className = '', style }: { width?: number; height?: number; className?: string; style?: CSSProperties }) {
  const count = Math.floor(width / 70);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} style={style} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <line x1="0" y1={height - 14} x2={width} y2={height - 14} stroke={stroke} strokeWidth="1" opacity="0.4" />
      {Array.from({ length: count }).map((_, i) => (
        <WarliHuman key={i} x={i * 70 + 35} y={height - 16} s={1.3} flip={i % 2 === 0} />
      ))}
    </svg>
  );
}
