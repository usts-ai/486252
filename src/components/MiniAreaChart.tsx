import React, { useMemo } from "react";
import { motion } from "framer-motion";

function buildPath(points: number[], w: number, h: number, pad = 10) {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = Math.max(1, max - min);

  const step = (w - pad * 2) / Math.max(1, points.length - 1);
  const coords = points.map((p, i) => {
    const x = pad + i * step;
    const t = (p - min) / range;
    const y = pad + (1 - t) * (h - pad * 2);
    return { x, y };
  });

  const d = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(2)} ${c.y.toFixed(2)}`)
    .join(" ");

  const a = `${d} L ${(pad + (points.length - 1) * step).toFixed(2)} ${(h - pad).toFixed(2)} L ${pad.toFixed(
    2
  )} ${(h - pad).toFixed(2)} Z`;
  return { line: d, area: a };
}

export default function MiniAreaChart(props: {
  points: number[];
  height?: number;
  stroke?: string;
  fill?: string;
  ariaLabel?: string;
}) {
  const h = props.height ?? 96;
  const w = 520;

  const path = useMemo(() => buildPath(props.points, w, h, 12), [props.points, w, h]);

  return (
    <svg
      role="img"
      aria-label={props.ariaLabel ?? "Graphique"}
      viewBox={`0 0 ${w} ${h}`}
      className="h-auto w-full"
    >
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="rgba(230,0,35,0.9)" />
          <stop offset="0.55" stopColor="rgba(255,111,0,0.85)" />
          <stop offset="1" stopColor="rgba(64,224,208,0.9)" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path d={path.area} fill={props.fill ?? "rgba(255,255,255,0.08)"} />

      <motion.path
        d={path.line}
        fill="none"
        stroke={props.stroke ?? "url(#g)"}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        filter="url(#glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      />

      <g opacity="0.35">
        {props.points.map((p, i) => {
          const x = 12 + (i * (w - 24)) / Math.max(1, props.points.length - 1);
          return <line key={i} x1={x} x2={x} y1={10} y2={h - 10} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />;
        })}
      </g>
    </svg>
  );
}

