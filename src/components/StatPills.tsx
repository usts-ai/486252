import React from "react";
import { motion } from "framer-motion";

type Tone = "accent" | "good" | "warn";

const TONE: Record<Tone, { bg: string; border: string }> = {
  accent: { bg: "rgba(64,224,208,0.14)", border: "rgba(64,224,208,0.22)" },
  good: { bg: "rgba(76,175,80,0.14)", border: "rgba(76,175,80,0.22)" },
  warn: { bg: "rgba(255,111,0,0.14)", border: "rgba(255,111,0,0.22)" },
};

export default function StatPills(props: { items: { label: string; value: string; tone: Tone }[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {props.items.map((i) => {
        const t = TONE[i.tone];
        return (
          <motion.div
            key={i.label}
            className="inline-flex items-center gap-2 rounded-full border px-3 py-2"
            style={{ background: t.bg, borderColor: t.border }}
            whileHover={{ y: -1 }}
            transition={{ duration: 0.2 }}
          >
            <span className="text-xs font-semibold text-white/85">{i.label}</span>
            <span className="rounded-full bg-black/20 px-2 py-0.5 text-xs font-semibold text-white/90">{i.value}</span>
          </motion.div>
        );
      })}
    </div>
  );
}

