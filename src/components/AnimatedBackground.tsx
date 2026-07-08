import React from "react";
import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute -left-24 top-16 h-[360px] w-[360px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(230,0,35,0.22), rgba(230,0,35,0.08) 45%, transparent 70%)",
        }}
        animate={{ y: [0, 22, 0], x: [0, 16, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-28 top-24 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(64,224,208,0.18), rgba(64,224,208,0.08) 45%, transparent 70%)",
        }}
        animate={{ y: [0, -18, 0], x: [0, -14, 0], rotate: [0, -7, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-1/3 top-[55%] h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(255,111,0,0.14), rgba(255,111,0,0.06) 45%, transparent 70%)",
        }}
        animate={{ y: [0, 26, 0], x: [0, -18, 0], rotate: [0, 9, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 opacity-[0.16]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.10) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage: "radial-gradient(60% 60% at 50% 20%, black, transparent 80%)",
            WebkitMaskImage: "radial-gradient(60% 60% at 50% 20%, black, transparent 80%)",
          }}
        />
      </div>
    </div>
  );
}

