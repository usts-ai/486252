import React from "react";
import { motion } from "framer-motion";

const COLS = [
  {
    title: "Produit",
    links: ["Prise de commande", "Validation des stocks", "Suivi temps réel", "Facturation PDF (mock)"],
  },
  {
    title: "Entreprise",
    links: ["À propos", "Carrières", "Qualité & traçabilité", "Partenaires logistiques"],
  },
  {
    title: "Support",
    links: ["Centre d’aide", "Guide de démarrage", "Sécurité", "Statut (mock)"],
  },
] as const;

const SOCIALS = ["LinkedIn", "X", "YouTube", "Instagram"] as const;

export default function AppFooter() {
  return (
    <footer className="relative z-10">
      <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold text-white/90">Grossiste Viande — Interface intégrée</p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/70">
                Prototype visuel: navigation fluide, micro-interactions, et scénarios mockés pour une expérience premium.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {SOCIALS.map((s) => (
                  <motion.button
                    key={s}
                    type="button"
                    className="group rounded-2xl border border-white/10 bg-black/20 px-4 py-2 text-sm font-semibold text-white/80"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="relative">
                      {s}
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1 left-0 h-px w-0 bg-white/60 transition-all duration-300 group-hover:w-full"
                      />
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {COLS.map((c) => (
                  <div key={c.title}>
                    <p className="text-sm font-semibold text-white/85">{c.title}</p>
                    <div className="mt-3 space-y-2">
                      {c.links.map((l) => (
                        <motion.button
                          key={l}
                          type="button"
                          className="group flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/0 px-3 py-2 text-left text-sm text-white/70"
                          whileHover={{ x: 2 }}
                          whileTap={{ scale: 0.99 }}
                        >
                          <span>{l}</span>
                          <span className="text-xs text-white/40 transition-colors duration-200 group-hover:text-white/65">
                            →
                          </span>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-white/55">© {new Date().getFullYear()} Grossiste Viande — Démo frontend (sans backend)</p>
            <div className="flex flex-wrap gap-2">
              {["Mentions légales", "Confidentialité", "Cookies"].map((l) => (
                <motion.button
                  key={l}
                  type="button"
                  className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-xs font-semibold text-white/70"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {l}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

