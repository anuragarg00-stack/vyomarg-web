import type * as React from "react";

import { cn } from "@/lib/utils";

/*
 * Spot illustrations.
 *
 * Small flat pictures, one per idea, drawn on a 48×48 grid in the brand colours:
 *
 *   --spot-d  night-950   the main mass
 *   --spot-r  brand-500   one accent per picture
 *   --spot-p  mist-400    the second layer
 *   --spot-m  gold-400    a small highlight
 *   --spot-f  spark-500   a spark, on a few pictures only
 *   --spot-w  white           details cut into dark shapes
 *
 * Where one shape sits on another it gets a "cut": a thin outline in the colour
 * behind the picture (--spot-bg), so layers read like printed paper. The tones
 * are set in globals.css (`.spot`), so one drawing works on every tile.
 */

export type SpotIcon = (props: { className?: string }) => React.JSX.Element;

const D = "var(--spot-d)";
const R = "var(--spot-r)";
const P = "var(--spot-p)";
const M = "var(--spot-m)";
const F = "var(--spot-f)";
const W = "var(--spot-w)";
const B = "var(--spot-bg)";

/** Outline in the background colour, painted under the fill. */
const cut = { stroke: B, strokeWidth: 3, paintOrder: "stroke", strokeLinejoin: "round" } as const;

/** A drawn line in one of the tones. */
function ln(color: string, width = 3) {
  return { stroke: color, strokeWidth: width, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;
}

function Svg({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("spot", className)} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

/** A four-point sparkle centred on (x, y). */
function sparkle(x: number, y: number, r: number) {
  return `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`;
}

/** Short white text lines, the shorthand for "words on a page". */
function Lines({ x, y, widths, gap = 5, color = W, h = 2.5 }: { x: number; y: number; widths: number[]; gap?: number; color?: string; h?: number }) {
  return (
    <>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={h / 2} fill={color} />
      ))}
    </>
  );
}

function Check({ d, color = W, width = 3 }: { d: string; color?: string; width?: number }) {
  return <path d={d} {...ln(color, width)} />;
}

/* ------------------------------------------------------------------ people */

export const SpotTeam: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <circle cx="12" cy="17" r="5" fill={P} />
    <path d="M3 35c0-5.8 4-9.8 9-9.8s9 4 9 9.8z" fill={P} />
    <circle cx="36" cy="17" r="5" fill={R} />
    <path d="M27 35c0-5.8 4-9.8 9-9.8s9 4 9 9.8z" fill={R} />
    <circle cx="24" cy="20" r="6.5" fill={D} {...cut} />
    <path d="M11 42.5c0-7.6 5.8-13 13-13s13 5.4 13 13z" fill={D} {...cut} />
  </Svg>
);

/* -------------------------------------------------------------- time & pay */

export const SpotPin: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <ellipse cx="24" cy="40" rx="18" ry="5.5" fill={P} />
    <ellipse cx="24" cy="40" rx="10.5" ry="3" {...ln(D, 1.8)} strokeDasharray="2.6 3" />
    <path d="M24 40.5S11.5 29.5 11.5 18.5a12.5 12.5 0 0 1 25 0c0 11-12.5 22-12.5 22z" fill={R} {...cut} />
    <circle cx="24" cy="18.5" r="4.8" fill={W} />
  </Svg>
);

/* --------------------------------------------------------------- documents */

export const SpotChecklist: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <rect x="8" y="7.5" width="30" height="36" rx="4" fill={D} />
    <rect x="16" y="4" width="14" height="7.5" rx="2.6" fill={P} {...cut} />
    {[18.5, 26.5].map((y) => (
      <g key={y}>
        <Check d={`M12.5 ${y}l2.3 2.3 4-4.3`} color={M} width={2.4} />
        <rect x="22" y={y - 1.2} width="11" height="2.5" rx="1.25" fill={W} />
      </g>
    ))}
    <circle cx="15.2" cy="34.6" r="2.4" {...ln(P, 1.8)} />
    <rect x="22" y="33.4" width="7" height="2.5" rx="1.25" fill={W} />
    <circle cx="38" cy="38" r="6.5" fill={R} {...cut} />
    <path d="M35.2 38l2 2 3.6-4" {...ln(W, 2)} />
  </Svg>
);

/* ------------------------------------------------------------- talent & culture */

export const SpotTarget: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <circle cx="21" cy="27" r="17" fill={P} />
    <circle cx="21" cy="27" r="11.5" fill={D} />
    <circle cx="21" cy="27" r="6.5" fill={W} />
    <circle cx="21" cy="27" r="3.2" fill={R} />
    <path d="M22 26L39 9" {...ln(B, 6)} />
    <path d="M22 26L39 9" {...ln(D, 2.8)} />
    <path d="M36 5.5v6.5h6.5" {...ln(M, 3.2)} />
  </Svg>
);

export const SpotTrend: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <rect x="4" y="9" width="36" height="31" rx="4" fill={P} />
    <path d="M9 33l8-8.5 6.5 5L35 17" {...ln(D, 3)} />
    <path d="M29 16.5h6.5V23" {...ln(D, 3)} />
    <circle cx="17" cy="24.5" r="2.6" fill={R} />
    <circle cx="23.5" cy="29.5" r="2.6" fill={R} />
    <path d={sparkle(41, 9, 5)} fill={M} {...cut} />
  </Svg>
);

export const SpotChart: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <rect x="4" y="9" width="36" height="32" rx="4" fill={P} />
    <rect x="10" y="26" width="6" height="9" rx="1.5" fill={D} />
    <rect x="19.5" y="20" width="6" height="15" rx="1.5" fill={D} />
    <rect x="29" y="14" width="6" height="21" rx="1.5" fill={R} />
    <rect x="8" y="35" width="29" height="2.6" rx="1.3" fill={D} />
    <circle cx="40" cy="10" r="6" fill={M} {...cut} />
    <path d="M40 13V7.3M37.6 9.6L40 7.2l2.4 2.4" {...ln(D, 2)} />
  </Svg>
);

export const SpotChat: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <path d="M24 5h14a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-.5v5l-5.5-5H24a6 6 0 0 1-6-6v-8a6 6 0 0 1 6-6z" fill={P} />
    <path d="M10 16h16a6 6 0 0 1 6 6v9a6 6 0 0 1-6 6H15l-6 5.5V37A6 6 0 0 1 4 31v-9a6 6 0 0 1 6-6z" fill={D} {...cut} />
    {[11.5, 18, 24.5].map((x) => (
      <circle key={x} cx={x} cy="26.5" r="2" fill={x === 24.5 ? M : W} />
    ))}
  </Svg>
);

export const SpotQuestion: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <path d="M24 4h14a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-.5v5l-5.5-5H24a6 6 0 0 1-6-6v-8a6 6 0 0 1 6-6z" fill={P} />
    <path d="M11 14h16a7 7 0 0 1 7 7v10a7 7 0 0 1-7 7H16l-6.5 5.5V37.6A7 7 0 0 1 4 31V21a7 7 0 0 1 7-7z" fill={R} {...cut} />
    <path d="M15.3 22.6a3.9 3.9 0 1 1 5.5 3.5c-1.1.5-1.7 1.3-1.7 2.5v.6" {...ln(W, 2.6)} />
    <circle cx="19.1" cy="33.4" r="1.7" fill={W} />
  </Svg>
);

export const SpotMail: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <rect x="4" y="16" width="40" height="27" rx="3.5" fill={R} />
    <rect x="10" y="6" width="28" height="24" rx="2" fill={W} />
    <Lines x={14} y={11} widths={[14, 20, 11]} color={D} />
    <path d="M4 21l20 12.5L44 21v18.5a3.5 3.5 0 0 1-3.5 3.5h-33A3.5 3.5 0 0 1 4 39.5z" fill={D} {...cut} />
    <path d={sparkle(41, 8, 4.5)} fill={M} />
  </Svg>
);

/* ------------------------------------------------------------------ platform */

export const SpotWorkflow: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <path d="M18 11.5h13.5a4.5 4.5 0 0 1 4.5 4.5v1.5M18 36.5h13.5a4.5 4.5 0 0 0 4.5-4.5v-1.5" {...ln(D, 3)} />
    <rect x="4" y="4.5" width="15" height="14" rx="3.5" fill={D} />
    <rect x="8" y="10.3" width="7" height="2.5" rx="1.25" fill={W} />
    <rect x="4" y="29.5" width="15" height="14" rx="3.5" fill={P} />
    <rect x="8" y="35.3" width="7" height="2.5" rx="1.25" fill={D} />
    <circle cx="36" cy="24" r="8" fill={R} {...cut} />
    <path d="M32.6 24l2.4 2.4 4.4-4.8" {...ln(W, 2.4)} />
  </Svg>
);

export const SpotPrivacy: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <path d="M24 3.5l17 6.4v12.3c0 10.4-7.3 18-17 21.8-9.7-3.8-17-11.4-17-21.8V9.9z" fill={P} />
    <circle cx="24" cy="18.5" r="5" fill={D} />
    <path d="M14.5 33.5c0-5.6 4.3-9.6 9.5-9.6s9.5 4 9.5 9.6c-2.6 2.8-5.8 4.9-9.5 6.4-3.7-1.5-6.9-3.6-9.5-6.4z" fill={D} />
    <circle cx="38" cy="36.5" r="6.5" fill={R} {...cut} />
    <path d="M35.2 36.5l2 2 3.6-4" {...ln(W, 2)} />
  </Svg>
);

export const SpotLaptop: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <rect x="8" y="8" width="32" height="23" rx="2.6" fill={D} />
    <rect x="11.5" y="11.5" width="25" height="16" rx="1.2" fill={P} />
    <rect x="14.5" y="14.5" width="8" height="8" rx="1.2" fill={R} />
    <Lines x={25} y={15} widths={[8, 6]} color={D} h={2.2} />
    <path d="M3.5 33h41l-1.8 5a2.4 2.4 0 0 1-2.3 1.6H7.6A2.4 2.4 0 0 1 5.3 38z" fill={D} {...cut} />
    <rect x="20" y="33" width="8" height="2" rx="1" fill={W} />
    <path d="M38 22.5l5.5 2.6-2.6 5.5-5.5-2.6z" fill={M} {...cut} />
  </Svg>
);

export const SpotBuildings: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <rect x="25" y="14" width="18" height="30" rx="2.2" fill={P} />
    {[29.5, 35.5].map((x) =>
      [19, 25, 31].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="3.4" height="3.4" rx=".8" fill={D} />),
    )}
    <rect x="6" y="4.5" width="21" height="39.5" rx="2.2" fill={D} {...cut} />
    {[10.5, 18.5].map((x) =>
      [9.5, 15.5, 21.5, 27.5].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="4.2" height="3.4" rx=".8" fill={W} />),
    )}
    <path d="M13.5 44v-6.5a3 3 0 0 1 6 0V44z" fill={R} />
    <path d={sparkle(38, 6.5, 4)} fill={M} />
  </Svg>
);

/* ------------------------------------------------- drawn for this product */

/** Searching the sky for the right company. */
export const SpotTelescope: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <path d="M22 28L13 44M22 28L31 44M22 28v15" {...ln(D, 3)} />
    <g transform="rotate(-27 22 24)">
      <rect x="1.5" y="20.5" width="8" height="7" rx="2" fill={P} />
      <rect x="7" y="18.5" width="24" height="11" rx="3" fill={D} {...cut} />
      <rect x="28" y="16" width="13" height="16" rx="3.4" fill={R} {...cut} />
      <rect x="14" y="18.5" width="3" height="11" fill={M} />
    </g>
    <circle cx="22" cy="28" r="3.4" fill={R} {...cut} />
    <path d={sparkle(41, 7.5, 5)} fill={M} />
    <path d={sparkle(10, 8, 3)} fill={F} />
  </Svg>
);

/** A list under the lens. */
export const SpotSearch: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <rect x="4" y="5" width="30" height="35" rx="4" fill={P} />
    {[11.5, 19, 26.5].map((y, i) => (
      <g key={y}>
        <circle cx="10.5" cy={y + 1.2} r="2" fill={i === 1 ? F : D} />
        <rect x="15" y={y} width={i === 1 ? 10 : 14} height="2.5" rx="1.25" fill={D} />
      </g>
    ))}
    <path d="M36.5 36.5l7 7" {...ln(B, 9)} />
    <path d="M36.5 36.5l7 7" {...ln(R, 5)} />
    <circle cx="30.5" cy="30" r="9" fill={W} stroke={B} strokeWidth="8" />
    <circle cx="30.5" cy="30" r="9" fill={W} stroke={D} strokeWidth="3.6" />
    <path d="M26.6 30.2l2.7 2.7 5-5.4" {...ln(R, 2.6)} />
  </Svg>
);

/** A 0–100 dial, reading high. */
export const SpotGauge: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <path d="M7 34a17 17 0 0 1 34 0" fill="none" stroke={P} strokeWidth="7.5" strokeLinecap="round" />
    <path d="M7 34a17 17 0 0 1 25.5-14.7" fill="none" stroke={R} strokeWidth="7.5" strokeLinecap="round" />
    <path d="M24 34l9.5-12.5" {...ln(B, 7)} />
    <path d="M24 34l9.5-12.5" {...ln(D, 3.4)} />
    <circle cx="24" cy="34" r="5" fill={D} {...cut} />
    <circle cx="24" cy="34" r="1.7" fill={M} />
    <path d={sparkle(41.5, 8.5, 4.8)} fill={M} />
  </Svg>
);

/** Which way to go next: the recommended pitch. */
export const SpotCompass: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <rect x="20" y="2.5" width="8" height="7" rx="2" fill={M} />
    <circle cx="24" cy="26" r="18.5" fill={D} {...cut} />
    <circle cx="24" cy="26" r="13.5" fill={P} />
    <g transform="rotate(38 24 26)">
      <path d="M24 14l4.2 12h-8.4z" fill={F} />
      <path d="M24 38l4.2-12h-8.4z" fill={D} />
    </g>
    <circle cx="24" cy="26" r="2.2" fill={W} />
  </Svg>
);

/** The brand's own idea: a body, and the path around it. */
export const SpotOrbit: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <g transform="rotate(-20 24 25)">
      <ellipse cx="24" cy="25" rx="21" ry="7.5" {...ln(M, 3.2)} />
      <circle cx="24" cy="25" r="11.5" fill={D} {...cut} />
      <path d="M12.6 27.2A11.5 11.5 0 0 0 35.4 27.2Z" fill={R} />
      <path d="M3.2 26.6C5.4 30 14 32.5 24 32.5s18.6-2.5 20.8-5.9" {...ln(B, 6.5)} />
      <path d="M3.2 26.6C5.4 30 14 32.5 24 32.5s18.6-2.5 20.8-5.9" {...ln(M, 3.2)} />
    </g>
    <circle cx="40" cy="9.5" r="3.6" fill={F} />
    <circle cx="8.5" cy="39.5" r="2.4" fill={P} />
  </Svg>
);

/** Ready to go. */
export const SpotRocket: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <g transform="rotate(40 24 24)">
      <path d="M20 37c0 4 2 6.5 4 9 2-2.5 4-5 4-9z" fill={F} />
      <path d="M22 37c0 2.4 1 4 2 5.6 1-1.6 2-3.2 2-5.6z" fill={M} />
      <path d="M15.5 25L8 33.5V38l8-2.6zM32.5 25l7.5 8.5V38l-8-2.6z" fill={R} />
      <path d="M24 2c6 5 9 11.5 9 19 0 6-1.4 11.5-3.2 16.5H18.2C16.4 32.5 15 27 15 21 15 13.5 18 7 24 2z" fill={D} {...cut} />
      <circle cx="24" cy="18.5" r="4.6" fill={P} />
      <circle cx="24" cy="18.5" r="2" fill={W} />
    </g>
    <path d={sparkle(9, 11, 4)} fill={M} />
  </Svg>
);

/** A maker: saw-tooth roof and a chimney. */
export const SpotFactory: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <circle cx="13.5" cy="6.5" r="3" fill={P} />
    <circle cx="19.5" cy="4.5" r="2.2" fill={P} />
    <rect x="7" y="10.5" width="7.5" height="18" rx="1.6" fill={R} />
    <path d="M4 42.5V26l12-7.5V26l12-7.5V26l12-7.5a2 2 0 0 1 3.5 1.6V42.5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 42.5z" fill={D} {...cut} />
    {[10, 20, 30].map((x) => (
      <rect key={x} x={x} y="31.5" width="6" height="5.5" rx="1.2" fill={x === 20 ? M : W} />
    ))}
  </Svg>
);

/** A dealer's shopfront. */
export const SpotStore: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <rect x="7" y="20" width="34" height="23.5" rx="2.6" fill={D} />
    <rect x="12" y="28" width="10" height="15.5" rx="1.6" fill={P} />
    <rect x="26" y="28" width="10.5" height="8.5" rx="1.6" fill={W} />
    <circle cx="19.6" cy="36.5" r="1.1" fill={D} />
    <path d="M8 6h32l4 13.5a5 5 0 0 1-10 0 5 5 0 0 1-10 0 5 5 0 0 1-10 0 5 5 0 0 1-10 0z" fill={R} {...cut} />
    <path d="M16.6 6h7.4v13.5a5 5 0 0 1-10 0zM31.4 6H40l4 13.5a5 5 0 0 1-10 0z" fill={W} />
    <circle cx="40" cy="40" r="5.6" fill={M} {...cut} />
    <path d="M37.7 40l1.7 1.7 3-3.4" {...ln(D, 1.9)} />
  </Svg>
);

/** A site that does not exist yet. */
export const SpotBrowser: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <rect x="4" y="7" width="38" height="32" rx="4" fill={D} />
    <path d="M4 11a4 4 0 0 1 4-4h30a4 4 0 0 1 4 4v4H4z" fill={R} />
    {[9, 13, 17].map((x) => (
      <circle key={x} cx={x} cy="11" r="1.3" fill={W} />
    ))}
    <rect x="9" y="20" width="28" height="14" rx="2" fill="none" stroke={P} strokeWidth="2" strokeDasharray="3 3" />
    <circle cx="37" cy="36" r="8" fill={M} {...cut} />
    <path d="M37 32.2v7.6M33.2 36h7.6" {...ln(D, 2.6)} />
  </Svg>
);

/* ------------------------------------------------------------ the agency */

/** Digital marketing: a megaphone. */
export const SpotMegaphone: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <rect x="9.5" y="26" width="7" height="14" rx="2.5" fill={P} transform="rotate(-12 13 33)" />
    <path d="M8 18.5h6.5L31 9.5v27l-16.5-9H8a3 3 0 0 1-3-3v-3a3 3 0 0 1 3-3z" fill={D} {...cut} />
    <rect x="29" y="7.5" width="5" height="31" rx="2.5" fill={R} {...cut} />
    <path d="M38 17.5c1.9 1.4 3 3.4 3 5.5s-1.1 4.1-3 5.5" {...ln(R, 3)} />
    <path d="M41.5 12.5c3.2 2.6 5 6.4 5 10.5s-1.8 7.9-5 10.5" {...ln(P, 3)} />
    <path d={sparkle(42, 41, 4.2)} fill={M} />
  </Svg>
);

/** Branding and creative: a palette. */
export const SpotPalette: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <path
      d="M23 5C11.6 5 3.5 12.8 3.5 23S11.4 42 21.5 42c3 0 4.6-1.6 4.6-3.8 0-2.5-2.2-3.4-2.2-5.7 0-2.1 1.7-3.6 3.8-3.6H33c5.6 0 9.8-3.6 9.8-9.4C42.8 11.4 34.3 5 23 5z"
      fill={P}
    />
    <circle cx="12.5" cy="21" r="3.6" fill={D} />
    <circle cx="20" cy="12.8" r="3.6" fill={R} />
    <circle cx="30.5" cy="13.5" r="3.6" fill={M} />
    <circle cx="13.5" cy="31" r="3.6" fill={F} />
    <path d="M30 43L44.5 28.5" {...ln(B, 8)} />
    <path d="M30 43L44.5 28.5" {...ln(D, 4)} />
    <path d="M41.6 31.4L44.5 28.5" {...ln(W, 4)} />
  </Svg>
);

/** AI and automation: a chip with a spark in it. */
export const SpotChip: SpotIcon = ({ className }) => (
  <Svg className={className}>
    {[17, 24, 31].map((v) => (
      <g key={v}>
        <path d={`M${v} 5v6M${v} 37v6M5 ${v}h6M37 ${v}h6`} {...ln(P, 3)} />
      </g>
    ))}
    <rect x="10" y="10" width="28" height="28" rx="6" fill={D} />
    <rect x="15.5" y="15.5" width="17" height="17" rx="3.5" fill={R} />
    <path d={sparkle(24, 24, 6.2)} fill={W} />
    <path d={sparkle(41, 8, 5)} fill={M} {...cut} />
  </Svg>
);

/** Real estate: a house. */
export const SpotHouse: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <path d="M9 21.5v18a2.5 2.5 0 0 0 2.5 2.5h23a2.5 2.5 0 0 0 2.5-2.5v-18L23 9z" fill={P} />
    <path d="M4.5 23L23 7.5 41.5 23" {...ln(D, 4)} />
    <rect x="18.5" y="28" width="9" height="14" rx="1.5" fill={D} />
    <rect x="12.5" y="24" width="6" height="6" rx="1.2" fill={W} />
    <path d="M31 4.5v8" {...ln(D, 4)} />
    <circle cx="38" cy="36" r="7.5" fill={R} {...cut} />
    <circle cx="38" cy="34.6" r="2.4" fill={W} />
    <path d="M38 37v4.5" {...ln(W, 2.2)} />
  </Svg>
);

/** Healthcare clinics: a cross and a heartbeat. */
export const SpotClinic: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <rect x="4" y="10" width="31" height="32" rx="5" fill={P} />
    <path d="M8.5 28h6l3-6.5 4.5 12 3.5-7.5h6" {...ln(D, 2.8)} />
    <circle cx="35.5" cy="13" r="9" fill={R} {...cut} />
    <path d="M35.5 8.5v9M31 13h9" {...ln(W, 3)} />
    <path d={sparkle(40, 38, 4.5)} fill={M} />
  </Svg>
);

/** Booking a call: a calendar with a time. */
export const SpotCalendar: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <rect x="4" y="9" width="34" height="32" rx="4" fill={P} />
    <path d="M4 13a4 4 0 0 1 4-4h26a4 4 0 0 1 4 4v5H4z" fill={D} />
    <path d="M12 5.5v7M30 5.5v7" {...ln(D, 3)} />
    {[
      [9, 23],
      [16, 23],
      [23, 23],
      [9, 30],
      [16, 30],
    ].map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x} y={y} width="4.5" height="4" rx="1.2" fill={D} />
    ))}
    <rect x="23" y="29.5" width="6.5" height="5" rx="1.4" fill={R} />
    <circle cx="37" cy="36" r="8" fill={M} {...cut} />
    <path d="M37 32v4.4l2.8 2" {...ln(D, 2.4)} />
  </Svg>
);

/** Ads that waste money: a falling line and coins. */
export const SpotCoins: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <rect x="4" y="6" width="30" height="27" rx="4" fill={P} />
    <path d="M9 12.5l7 7.5 5-4 7.5 8.5" {...ln(D, 3)} />
    <path d="M28.8 18.5v6.2h-6.2" {...ln(D, 3)} />
    <path d="M25 33.5v6c0 2 4.5 3.6 10 3.6s10-1.6 10-3.6v-6" fill={M} {...cut} />
    <path d="M25 37c0 2 4.5 3.6 10 3.6S45 39 45 37" {...ln(D, 1.6)} />
    <ellipse cx="35" cy="33.5" rx="10" ry="3.6" fill={M} stroke={D} strokeWidth="1.6" />
    <circle cx="9" cy="40" r="2.6" fill={F} />
  </Svg>
);

/** Sales training and the fractional head: a handshake made of two arcs. */
export const SpotHandshake: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <path d="M3 17l9-4 9 4-8 13-10-4z" fill={P} />
    <path d="M45 17l-9-4-9 4 8 13 10-4z" fill={D} />
    <path d="M14 26.5l7.5-8.5 6 3.5 6.5-3 2.5 6-9.5 10.5a3 3 0 0 1-4.3.2L14 26.5z" fill={R} {...cut} />
    <path d="M20.5 30.5l4 4M24 27.5l4 4" {...ln(W, 2)} />
    <path d={sparkle(24, 8, 4.6)} fill={M} />
  </Svg>
);

/* --------------------------------------------------------- restored */

export const SpotBook: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <path d="M3.5 13v25a2 2 0 0 0 2 2H20a4 4 0 0 1 4 2.5 4 4 0 0 1 4-2.5h14.5a2 2 0 0 0 2-2V13z" fill={D} />
    <path d="M7 9h11c3.3 0 6 2 6 4.5v24.5c0-1.7-2.7-3-6-3H7z" fill={P} />
    <path d="M41 9H30c-3.3 0-6 2-6 4.5v24.5c0-1.7 2.7-3 6-3h11z" fill={W} />
    <Lines x={10} y={15} widths={[10, 8, 10]} color={D} h={2.2} />
    <Lines x={28.5} y={21} widths={[9, 7]} color={D} h={2.2} />
    <path d="M34 9v10.5l2.8-2.2 2.8 2.2V9z" fill={R} />
  </Svg>
);

export const SpotGrowth: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <rect x="3.5" y="31" width="12" height="13" rx="2" fill={P} />
    <rect x="18" y="23" width="12" height="21" rx="2" fill={R} />
    <rect x="32.5" y="14.5" width="12" height="29.5" rx="2" fill={D} />
    <path d="M36 14.5V3.5" {...ln(D, 2)} />
    <path d="M36 3.8h8.5l-2.6 3.2 2.6 3.2H36z" fill={M} />
    <path d={sparkle(9.5, 21, 3.6)} fill={M} />
  </Svg>
);

export const SpotRecruit: SpotIcon = ({ className }) => (
  <Svg className={className}>
    <rect x="4" y="7" width="19" height="25" rx="3" fill={P} transform="rotate(-7 13 19)" />
    <Lines x={8} y={13} widths={[9, 6]} color={D} gap={5} h={2.2} />
    <circle cx="27" cy="17" r="6.5" fill={D} {...cut} />
    <path d="M15 42c0-7.2 5.4-12.5 12-12.5S39 34.8 39 42z" fill={D} {...cut} />
    <circle cx="37.5" cy="34.5" r="7" fill={R} {...cut} />
    <path d="M37.5 31.3v6.4M34.3 34.5h6.4" {...ln(W, 2.2)} />
  </Svg>
);

/* ------------------------------------------------------------------- tiles */

const TILE_TONE = {
  mist: "bg-mist-100 [--spot-tile:var(--color-mist-100)]",
  gold: "bg-gold-100 [--spot-tile:var(--color-gold-100)]",
  blush: "bg-blush-100 [--spot-tile:var(--color-blush-100)]",
  white: "bg-white [--spot-tile:var(--color-white)]",
} as const;

export type SpotTone = keyof typeof TILE_TONE;

const TILE_SIZE = {
  xs: "size-8 rounded-lg p-1",
  sm: "size-10 rounded-xl p-1.5",
  md: "size-12 rounded-2xl p-1.5",
  lg: "size-16 rounded-2xl p-2",
  xl: "size-20 rounded-3xl p-2.5",
} as const;

/**
 * A spot on its soft tile, the way illustrations appear in menus, cards and
 * lists. The tile colour is also the "cut" colour, so overlaps stay crisp.
 */
export function SpotTile({
  icon: Icon,
  size = "md",
  tone = "mist",
  className,
}: {
  icon: SpotIcon;
  size?: keyof typeof TILE_SIZE;
  tone?: SpotTone;
  className?: string;
}) {
  return (
    <span aria-hidden className={cn("grid shrink-0 place-items-center", TILE_SIZE[size], TILE_TONE[tone], className)}>
      <Icon className="size-full" />
    </span>
  );
}
