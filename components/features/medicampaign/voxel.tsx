"use client";

/*
 * Piezas voxel (estilo bloques) en SVG: cada caja dibuja frente, techo y costado con tonos distintos,
 * así se ve en volumen sin librerías 3D.
 */

export function shade(hex: string, amt: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.max(0, Math.min(255, Math.round(v + (amt > 0 ? (255 - v) * amt : v * amt))));
  const r = ch((n >> 16) & 255);
  const g = ch((n >> 8) & 255);
  const b = ch(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

/** Caja en pseudo-isométrico: frente en (x, y) de w × h, con profundidad d hacia arriba a la derecha. */
export function Box({ x, y, w, h, d = 6, c, className }: { x: number; y: number; w: number; h: number; d?: number; c: string; className?: string }) {
  return (
    <g className={className}>
      <polygon points={`${x},${y} ${x + d},${y - d} ${x + w + d},${y - d} ${x + w},${y}`} fill={shade(c, 0.22)} />
      <polygon points={`${x + w},${y} ${x + w + d},${y - d} ${x + w + d},${y + h - d} ${x + w},${y + h}`} fill={shade(c, -0.28)} />
      <rect x={x} y={y} width={w} height={h} fill={c} />
    </g>
  );
}
