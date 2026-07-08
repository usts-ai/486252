import React, { useMemo } from "react";
import { motion } from "framer-motion";
import MiniAreaChart from "./MiniAreaChart";

type Tone = "good" | "brand" | "warn" | "accent";

const TONES: Record<Tone, { stroke: string; fill: string; chipBg: string; chipBorder: string }> = {
  good: {
    stroke: "rgba(76,175,80,0.95)",
    fill: "rgba(76,175,80,0.14)",
    chipBg: "rgba(76,175,80,0.14)",
    chipBorder: "rgba(76,175,80,0.22)",
  },
  brand: {
    stroke: "rgba(230,0,35,0.95)",
    fill: "rgba(230,0,35,0.14)",
    chipBg: "rgba(230,0,35,0.14)",
    chipBorder: "rgba(230,0,35,0.22)",
  },
  warn: {
    stroke: "rgba(255,111,0,0.95)",
    fill: "rgba(255,111,0,0.14)",
    chipBg: "rgba(255,111,0,0.14)",
    chipBorder: "rgba(255,111,0,0.22)",
  },
  accent: {
    stroke: "rgba(64,224,208,0.95)",
    fill: "rgba(64,224,208,0.14)",
    chipBg: "rgba(64,224,208,0.14)",
    chipBorder: "rgba(64,224,208,0.22)",
  },
};

function TiltGlow() {
  return (
    <motion.div
      aria-hidden="true"
      className="absolute -right-20 -top-24 h-56 w-56 rounded-full blur-3xl"
      style={{
        background:
          "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.12), rgba(255,255,255,0.06) 45%, transparent 70%)",
      }}
      animate={{ y: [0, 10, 0], x: [0, -8, 0], rotate: [0, 10, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export default function KpiCard(props: {
  title: string;
  value: string;
  delta: string;
  tone: Tone;
  series: number[];
}) {
  const t = TONES[props.tone];
  const seed = useMemo(() => Math.round(Math.random() * 1000), []);

  return (
    <motion.div
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur"
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <TiltGlow />
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm font-semibold text-white/85">{props.title}</p>
          <span
            className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold"
            style={{ background: t.chipBg, borderColor: t.chipBorder, color: "rgba(255,255,255,0.86)" }}
          >
            {props.delta}
          </span>
        </div>

        <div className="mt-3 flex items-end justify-between gap-3">
          <p className="text-2xl font-semibold tracking-tight text-white/95 sm:text-3xl">{props.value}</p>
          <div className="h-11 w-28 opacity-90 transition-opacity duration-200 group-hover:opacity-100 sm:w-32">
            <MiniAreaChart
              ariaLabel={`Mini graphique ${seed}`}
              points={props.series}
              height={44}
              stroke={t.stroke}
              fill={t.fill}
            />
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(135deg, rgba(230,0,35,0.10), rgba(255,111,0,0.06), rgba(64,224,208,0.08))",
        }}
      />
    </motion.div>
  );
}

