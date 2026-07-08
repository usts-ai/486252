import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Item = {
  id: string;
  client: string;
  status: string;
  eta: string;
  tags: string[];
};

function tone(status: string) {
  const s = status.toLowerCase();
  if (s.includes("route")) return { dot: "rgba(64,224,208,0.95)", bg: "rgba(64,224,208,0.14)" };
  if (s.includes("prépa")) return { dot: "rgba(230,0,35,0.95)", bg: "rgba(230,0,35,0.14)" };
  if (s.includes("validation")) return { dot: "rgba(255,111,0,0.95)", bg: "rgba(255,111,0,0.14)" };
  return { dot: "rgba(255,255,255,0.70)", bg: "rgba(255,255,255,0.08)" };
}

export default function OrderTimeline(props: { items: Item[]; emphasis?: boolean }) {
  const [active, setActive] = useState<string>(props.items[0]?.id ?? "");

  const activeItem = useMemo(() => props.items.find((i) => i.id === active) ?? props.items[0], [props.items, active]);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="space-y-3">
          {props.items.map((i, idx) => {
            const t = tone(i.status);
            const isActive = i.id === active;
            return (
              <motion.button
                key={i.id}
                type="button"
                onClick={() => setActive(i.id)}
                className="group w-full rounded-3xl border px-4 py-4 text-left backdrop-blur"
                style={{
                  borderColor: isActive ? "rgba(255,255,255,0.20)" : "rgba(255,255,255,0.10)",
                  background: isActive ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.18)",
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.2, 0.8, 0.2, 1] }}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white/90">{i.id}</span>
                      <span className="text-xs text-white/60">{i.client}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span
                        className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
                        style={{ borderColor: "rgba(255,255,255,0.12)", background: t.bg, color: "rgba(255,255,255,0.88)" }}
                      >
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: t.dot }} />
                        {i.status}
                      </span>
                      <span className="text-xs text-white/55">ETA: {i.eta}</span>
                    </div>
                  </div>

                  <span className="text-xs text-white/45 transition-colors duration-200 group-hover:text-white/70">
                    {isActive ? "Sélectionné" : "Ouvrir"} →
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="rounded-3xl border border-white/10 bg-black/20 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white/90">Détails instantanés</p>
              <p className="mt-1 text-xs text-white/60">Aucun backend: tout est simulé</p>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
              {props.emphasis ? "Mode focus" : "Mode aperçu"}
            </span>
          </div>

          <AnimatePresence mode="popLayout">
            <motion.div
              key={activeItem?.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
              className="mt-5 space-y-4"
            >
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-white/60">Client</p>
                <p className="mt-1 text-sm font-semibold text-white/90">{activeItem?.client}</p>
                <p className="mt-1 text-[11px] text-white/55">
                  Notifications simulées: “Votre commande est en cours de traitement.”
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-white/60">Actions rapides</p>
                <div className="mt-3 grid grid-cols-1 gap-2">
                  {[
                    "Valider les stocks (mock)",
                    "Déclencher une notification (mock)",
                    "Générer la facture PDF (mock)",
                  ].map((a) => (
                    <motion.button
                      key={a}
                      type="button"
                      className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-left text-sm font-semibold text-white/85"
                      whileHover={{ x: 2 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      {a}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-white/60">Étiquettes</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(activeItem?.tags ?? []).map((t) => (
                    <span key={t} className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/70">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

