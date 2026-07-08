import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";

const LINKS = [
  { label: "Aperçu", hint: "KPI & tendances" },
  { label: "Commandes", hint: "Flux et statuts" },
  { label: "Stocks", hint: "Sécurisation" },
  { label: "Facturation", hint: "PDF automatiques" },
] as const;

function LogoMark() {
  return (
    <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white/5">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 opacity-80"
        style={{
          background: "linear-gradient(135deg, rgba(230,0,35,0.65), rgba(255,111,0,0.45), rgba(64,224,208,0.55))",
        }}
        animate={{ rotate: [0, 6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <span className="relative z-10 text-sm font-black tracking-tight text-white">GV</span>
    </div>
  );
}

export default function AppHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const { scrollY } = useScroll();
  const backdrop = useTransform(scrollY, [0, 120], ["blur(0px)", "blur(10px)"]);
  const bg = useTransform(scrollY, [0, 120], ["rgba(5,7,13,0.10)", "rgba(5,7,13,0.55)"]);
  const border = useTransform(scrollY, [0, 120], ["rgba(255,255,255,0.08)", "rgba(255,255,255,0.14)"]);

  const quickActions = useMemo(
    () => [
      { label: "Nouvelle commande", sub: "mock" },
      { label: "Notifier un client", sub: "mock" },
      { label: "Générer PDF", sub: "mock" },
    ],
    []
  );

  return (
    <motion.header className="sticky top-0 z-30" style={{ backdropFilter: backdrop }}>
      <motion.div className="border-b" style={{ backgroundColor: bg as unknown as string, borderColor: border as unknown as string }}>
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <LogoMark />
            <div className="leading-tight">
              <p className="text-sm font-semibold text-white/90">Grossiste Viande</p>
              <p className="text-[11px] text-white/60">Interface de gestion intégrée — démo visuelle</p>
            </div>
          </div>

          <nav className="hidden items-center gap-2 lg:flex">
            {LINKS.map((l) => (
              <motion.button
                key={l.label}
                type="button"
                className="group relative rounded-2xl px-4 py-2 text-sm font-semibold text-white/80"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">{l.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl border border-white/10 bg-white/5 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 rounded-2xl border border-white/10 bg-black/60 px-3 py-2 text-[11px] text-white/70 shadow-xl backdrop-blur-md group-hover:block"
                >
                  {l.hint}
                </span>
              </motion.button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 lg:flex">
              {quickActions.map((a) => (
                <motion.button
                  key={a.label}
                  type="button"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/85"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {a.label}
                  <span className="ml-2 text-[11px] font-medium text-white/50">{a.sub}</span>
                </motion.button>
              ))}
            </div>

            <motion.button
              type="button"
              className="inline-flex items-center justify-center rounded-2xl border border-white/12 bg-white/5 px-3 py-2 text-sm font-semibold text-white/90 lg:hidden"
              whileTap={{ scale: 0.98 }}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label="Ouvrir le menu"
            >
              <span className="sr-only">Menu</span>
              <span className="block h-2.5 w-5">
                <span className="block h-0.5 w-5 rounded bg-white/80" />
                <span className="mt-1.5 block h-0.5 w-3 rounded bg-white/65" />
                <span className="mt-1.5 block h-0.5 w-4 rounded bg-white/50" />
              </span>
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
              className="lg:hidden"
            >
              <div className="mx-auto w-full max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-2">
                  {LINKS.map((l) => (
                    <motion.button
                      key={l.label}
                      type="button"
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left"
                      whileTap={{ scale: 0.98 }}
                    >
                      <p className="text-sm font-semibold text-white/90">{l.label}</p>
                      <p className="mt-1 text-[11px] text-white/60">{l.hint}</p>
                    </motion.button>
                  ))}
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2">
                  {quickActions.map((a) => (
                    <motion.button
                      key={a.label}
                      type="button"
                      className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-left"
                      whileTap={{ scale: 0.98 }}
                    >
                      <p className="text-sm font-semibold text-white/90">{a.label}</p>
                      <p className="mt-1 text-[11px] text-white/60">Action {a.sub} — transitions fluides</p>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.header>
  );
}

