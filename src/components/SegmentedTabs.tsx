import React from "react";
import { motion } from "framer-motion";

export default function SegmentedTabs<T extends string>(props: {
  value: T;
  onChange: (v: T) => void;
  options: { key: T; label: string }[];
}) {
  return (
    <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
      <div className="relative inline-flex w-full rounded-2xl border border-white/12 bg-black/25 p-1 sm:w-auto">
        {props.options.map((o) => {
          const active = o.key === props.value;
          return (
            <button
              key={o.key}
              type="button"
              onClick={() => props.onChange(o.key)}
              className="relative flex-1 rounded-2xl px-3 py-2 text-sm font-semibold sm:flex-none"
              style={{ color: active ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.70)" }}
            >
              {active && (
                <motion.span
                  layoutId="seg"
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(230,0,35,0.35), rgba(255,111,0,0.22), rgba(64,224,208,0.26))",
                    border: "1px solid rgba(255,255,255,0.14)",
                  }}
                  transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                />
              )}
              <span className="relative z-10">{o.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

