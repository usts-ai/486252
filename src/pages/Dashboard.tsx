import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import AnimatedBackground from "../components/AnimatedBackground";
import AppHeader from "../components/AppHeader";
import AppFooter from "../components/AppFooter";
import KpiCard from "../components/KpiCard";
import MiniAreaChart from "../components/MiniAreaChart";
import OrderTimeline from "../components/OrderTimeline";
import ProductShowcase from "../components/ProductShowcase";
import SegmentedTabs from "../components/SegmentedTabs";
import StatPills from "../components/StatPills";

type TabKey = "aperçu" | "commandes" | "stocks" | "facturation";

const PALETTE = {
  ink: "#0B1220",
  surface: "#0F1A2E",
  border: "rgba(255,255,255,0.10)",
  text: "rgba(255,255,255,0.92)",
  muted: "rgba(255,255,255,0.72)",
  brand: "#E60023",
  accent: "#40E0D0",
  good: "#4CAF50",
  warn: "#FF6F00",
  bad: "#FF5252",
};

const UNSPLASH = {
  hero: "https://images.unsplash.com/photo-1604908554027-3d0171f21c2a?auto=format&fit=crop&w=2400&q=80",
  meat1: "https://images.unsplash.com/photo-1604908177522-93735283cd8b?auto=format&fit=crop&w=2400&q=80",
  meat2: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=2400&q=80",
  meat3: "https://images.unsplash.com/photo-1606755962773-0c0f52c4f8a1?auto=format&fit=crop&w=2400&q=80",
};

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export default function Dashboard() {
  const [tab, setTab] = useState<TabKey>("aperçu");

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const sx = useSpring(pointerX, { stiffness: 220, damping: 28, mass: 0.6 });
  const sy = useSpring(pointerY, { stiffness: 220, damping: 28, mass: 0.6 });

  const glowX = useTransform(sx, (v) => `${v}px`);
  const glowY = useTransform(sy, (v) => `${v}px`);

  const kpi = useMemo(
    () => [
      {
        title: "Commandes en cours",
        value: "42",
        delta: "+8% vs hier",
        tone: "good" as const,
        series: [12, 18, 16, 24, 22, 28, 31, 29, 36, 42],
      },
      {
        title: "Chiffre d’affaires (semaine)",
        value: "128 450 €",
        delta: "+3,4% tendance",
        tone: "brand" as const,
        series: [66, 70, 72, 69, 74, 78, 82, 88, 94, 98],
      },
      {
        title: "Stock critique",
        value: "6 références",
        delta: "à sécuriser aujourd’hui",
        tone: "warn" as const,
        series: [30, 22, 19, 16, 18, 14, 12, 11, 9, 6],
      },
      {
        title: "Factures prêtes",
        value: "19",
        delta: "PDF générés",
        tone: "accent" as const,
        series: [2, 6, 4, 9, 7, 12, 10, 14, 16, 19],
      },
    ],
    []
  );

  const timeline = useMemo(
    () => [
      {
        id: "CMD-2049",
        client: "Boucherie du Centre",
        status: "Préparation",
        eta: "Aujourd’hui, 16:20",
        tags: ["Rush", "Livraison froide"],
      },
      {
        id: "CMD-2051",
        client: "Resto Les Halles",
        status: "En route",
        eta: "Aujourd’hui, 12:40",
        tags: ["Chrono", "Traçabilité"],
      },
      {
        id: "CMD-2053",
        client: "Traiteur Maison N.",
        status: "Validation stock",
        eta: "Dans 25 min",
        tags: ["Découpe", "Qualité"],
      },
      {
        id: "CMD-2056",
        client: "Marché Saint-Martin",
        status: "En attente",
        eta: "Demain, 08:15",
        tags: ["Réassort", "Palette"],
      },
    ],
    []
  );

  const sales = useMemo(
    () => [
      { name: "Lun", v: 18 },
      { name: "Mar", v: 22 },
      { name: "Mer", v: 19 },
      { name: "Jeu", v: 26 },
      { name: "Ven", v: 28 },
      { name: "Sam", v: 24 },
      { name: "Dim", v: 30 },
    ],
    []
  );

  const [containerEl, setContainerEl] = useState<HTMLDivElement | null>(null);

  return (
    <div
      ref={setContainerEl}
      className="min-h-screen"
      style={{
        background: `radial-gradient(1200px 700px at 10% 10%, rgba(230,0,35,0.18), transparent 60%),
radial-gradient(900px 600px at 80% 20%, rgba(64,224,208,0.15), transparent 60%),
radial-gradient(700px 500px at 40% 90%, rgba(255,111,0,0.12), transparent 60%),
linear-gradient(180deg, ${PALETTE.ink}, #05070D 75%)`,
        color: PALETTE.text,
      }}
      onPointerMove={(e) => {
        const rect = containerEl?.getBoundingClientRect();
        if (!rect) return;
        const x = clamp(e.clientX - rect.left, 0, rect.width);
        const y = clamp(e.clientY - rect.top, 0, rect.height);
        pointerX.set(x);
        pointerY.set(y);
      }}
    >
      <AnimatedBackground />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          x: glowX,
          y: glowY,
          background:
            "radial-gradient(circle at 30% 30%, rgba(64,224,208,0.16), rgba(230,0,35,0.10) 45%, transparent 70%)",
        }}
      />

      <div className="relative z-10">
        <AppHeader />

        <main className="mx-auto w-full max-w-7xl px-4 pb-12 pt-4 sm:px-6 sm:pb-16 lg:px-8">
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
            <motion.div
              className="lg:col-span-8"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div
                className="relative overflow-hidden rounded-3xl border p-5 sm:p-7"
                style={{ borderColor: PALETTE.border, background: "rgba(15,26,46,0.55)" }}
              >
                <div className="absolute inset-0 opacity-70">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.78)), url(${UNSPLASH.hero})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      transform: "scale(1.08)",
                      filter: "saturate(1.05) contrast(1.05)",
                    }}
                  />
                </div>

                <div className="relative">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide backdrop-blur"
                      style={{ borderColor: "rgba(255,255,255,0.20)", background: "rgba(0,0,0,0.25)" }}
                    >
                      NÉGOCE & LOGISTIQUE — MODE DÉMO
                    </span>
                    <span className="text-xs" style={{ color: PALETTE.muted }}>
                      Mise à jour simulée il y a 14 secondes
                    </span>
                  </div>

                  <motion.h1
                    className="mt-4 text-balance text-3xl font-semibold leading-tight sm:text-4xl"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.65, ease: [0.2, 0.8, 0.2, 1] }}
                  >
                    Tableau de bord — Grossiste viande, mais{" "}
                    <span
                      className="bg-clip-text text-transparent"
                      style={{ backgroundImage: "linear-gradient(90deg, #E60023, #FF6F00, #40E0D0)" }}
                    >
                      ludique et ultra fluide
                    </span>
                  </motion.h1>

                  <motion.p
                    className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base"
                    style={{ color: "rgba(255,255,255,0.82)" }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.65, ease: [0.2, 0.8, 0.2, 1] }}
                  >
                    Prise de commande, validation des stocks, suivi temps réel, génération de factures PDF — le tout
                    présenté comme une expérience premium, animée, et mobile-first.
                  </motion.p>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <SegmentedTabs<TabKey>
                      value={tab}
                      onChange={setTab}
                      options={[
                        { key: "aperçu", label: "Aperçu" },
                        { key: "commandes", label: "Commandes" },
                        { key: "stocks", label: "Stocks" },
                        { key: "facturation", label: "Facturation" },
                      ]}
                    />

                    <div className="flex items-center gap-2">
                      <motion.button
                        type="button"
                        className="group relative overflow-hidden rounded-2xl px-4 py-2 text-sm font-semibold"
                        style={{ background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.18)" }}
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="relative z-10">Lancer une prise de commande</span>
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          style={{
                            background:
                              "linear-gradient(90deg, rgba(230,0,35,0.45), rgba(255,111,0,0.35), rgba(64,224,208,0.35))",
                          }}
                        />
                      </motion.button>
                      <motion.button
                        type="button"
                        className="rounded-2xl px-4 py-2 text-sm font-semibold"
                        style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.14)" }}
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Générer une facture (mock)
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.aside
              className="lg:col-span-4"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div
                className="relative overflow-hidden rounded-3xl border p-5 sm:p-6"
                style={{ borderColor: PALETTE.border, background: "rgba(15,26,46,0.55)" }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold">Pulse opérationnel</p>
                    <p className="mt-1 text-xs" style={{ color: PALETTE.muted }}>
                      Indicateurs dynamiques simulés
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex h-2.5 w-2.5 rounded-full"
                      style={{ background: PALETTE.good, boxShadow: "0 0 0 6px rgba(76,175,80,0.18)" }}
                    />
                    <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.80)" }}>
                      Stable
                    </span>
                  </div>
                </div>

                <div className="mt-5">
                  <MiniAreaChart
                    ariaLabel="Courbe de ventes simulées"
                    points={sales.map((s) => s.v)}
                    stroke="rgba(64,224,208,0.95)"
                    fill="rgba(64,224,208,0.16)"
                    height={120}
                  />
                  <div className="mt-3 flex items-center justify-between text-xs" style={{ color: PALETTE.muted }}>
                    <span>Ventes (7j)</span>
                    <span>+12,1% amplitude</span>
                  </div>
                </div>

                <div className="mt-5">
                  <StatPills
                    items={[
                      { label: "Notifications", value: "8", tone: "accent" },
                      { label: "Livraisons", value: "5", tone: "good" },
                      { label: "Anomalies", value: "1", tone: "warn" },
                    ]}
                  />
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div
                    className="rounded-2xl border p-3"
                    style={{ borderColor: "rgba(255,255,255,0.12)", background: "rgba(0,0,0,0.18)" }}
                  >
                    <p className="text-xs" style={{ color: PALETTE.muted }}>
                      Qualité (score)
                    </p>
                    <p className="mt-1 text-lg font-semibold">98</p>
                    <p className="mt-1 text-[11px]" style={{ color: "rgba(255,255,255,0.70)" }}>
                      Traçabilité active
                    </p>
                  </div>
                  <div
                    className="rounded-2xl border p-3"
                    style={{ borderColor: "rgba(255,255,255,0.12)", background: "rgba(0,0,0,0.18)" }}
                  >
                    <p className="text-xs" style={{ color: PALETTE.muted }}>
                      Temps moyen
                    </p>
                    <p className="mt-1 text-lg font-semibold">7m 12s</p>
                    <p className="mt-1 text-[11px]" style={{ color: "rgba(255,255,255,0.70)" }}>
                      Devis → commande
                    </p>
                  </div>
                </div>
              </div>
            </motion.aside>
          </section>

          <section className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {kpi.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20% 0px -10% 0px" }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <KpiCard
                  title={item.title}
                  value={item.value}
                  delta={item.delta}
                  tone={item.tone}
                  series={item.series}
                />
              </motion.div>
            ))}
          </section>

          <section className="mt-5 grid grid-cols-1 gap-4 lg:mt-6 lg:grid-cols-12 lg:gap-6">
            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20% 0px -10% 0px" }}
              transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div
                className="rounded-3xl border p-5 sm:p-6"
                style={{ borderColor: PALETTE.border, background: "rgba(15,26,46,0.55)" }}
              >
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold">Flux des commandes</p>
                    <p className="mt-1 text-xs" style={{ color: PALETTE.muted }}>
                      Transitions fluides et statuts dynamiques
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span
                      className="inline-flex items-center gap-2 rounded-full border px-3 py-1"
                      style={{ borderColor: "rgba(255,255,255,0.12)", background: "rgba(0,0,0,0.18)" }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: PALETTE.brand }} />
                      <span style={{ color: "rgba(255,255,255,0.80)" }}>Temps réel (mock)</span>
                    </span>
                  </div>
                </div>

                <div className="mt-5">
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={tab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                    >
                      <OrderTimeline items={timeline} emphasis={tab === "commandes"} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="lg:col-span-5"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20% 0px -10% 0px" }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div
                className="relative overflow-hidden rounded-3xl border p-5 sm:p-6"
                style={{ borderColor: PALETTE.border, background: "rgba(15,26,46,0.55)" }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold">Vitrine produits (mock)</p>
                    <p className="mt-1 text-xs" style={{ color: PALETTE.muted }}>
                      Recherche visuelle, survols, et micro-interactions
                    </p>
                  </div>
                  <span
                    className="rounded-full border px-3 py-1 text-xs"
                    style={{ borderColor: "rgba(255,255,255,0.12)", background: "rgba(0,0,0,0.18)" }}
                  >
                    12 références
                  </span>
                </div>

                <div className="mt-5">
                  <ProductShowcase
                    images={[UNSPLASH.meat1, UNSPLASH.meat2, UNSPLASH.meat3]}
                    mode={tab}
                  />
                </div>
              </div>
            </motion.div>
          </section>

          <section className="mt-5 lg:mt-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20% 0px -10% 0px" }}
              transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div
                className="rounded-3xl border p-5 sm:p-7"
                style={{ borderColor: PALETTE.border, background: "rgba(15,26,46,0.55)" }}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold">Scène “facture” immersive</p>
                    <p className="mt-1 text-xs" style={{ color: PALETTE.muted }}>
                      Tout est mocké, l’objectif est l’effet “WAOUH”
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <motion.button
                      type="button"
                      className="rounded-2xl px-4 py-2 text-sm font-semibold"
                      style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.14)" }}
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Prévisualiser PDF (mock)
                    </motion.button>
                    <motion.button
                      type="button"
                      className="rounded-2xl px-4 py-2 text-sm font-semibold"
                      style={{ background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.18)" }}
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Envoyer au client (mock)
                    </motion.button>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
                  <div className="lg:col-span-7">
                    <div
                      className="relative overflow-hidden rounded-3xl border p-5 sm:p-6"
                      style={{ borderColor: "rgba(255,255,255,0.12)", background: "rgba(0,0,0,0.18)" }}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold">Commande CMD-2053</p>
                          <p className="mt-1 text-xs" style={{ color: PALETTE.muted }}>
                            Client régulier — Traiteur Maison N.
                          </p>
                        </div>
                        <span
                          className="rounded-full border px-3 py-1 text-xs"
                          style={{
                            borderColor: "rgba(255,255,255,0.12)",
                            background: "rgba(255,111,0,0.14)",
                            color: "rgba(255,255,255,0.88)",
                          }}
                        >
                          Validation stock
                        </span>
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {[
                          { k: "Bœuf premium (entrecôte)", v: "18 kg" },
                          { k: "Agneau (carré)", v: "9 kg" },
                          { k: "Volaille (filets)", v: "22 kg" },
                          { k: "Charcuterie (assort.)", v: "14 kg" },
                        ].map((line) => (
                          <div
                            key={line.k}
                            className="rounded-2xl border p-3"
                            style={{ borderColor: "rgba(255,255,255,0.10)", background: "rgba(255,255,255,0.06)" }}
                          >
                            <p className="text-xs" style={{ color: "rgba(255,255,255,0.74)" }}>
                              {line.k}
                            </p>
                            <p className="mt-1 text-base font-semibold">{line.v}</p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5">
                        <p className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.78)" }}>
                          Progression simulée
                        </p>
                        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            className="h-full rounded-full"
                            style={{
                              background:
                                "linear-gradient(90deg, rgba(230,0,35,0.85), rgba(255,111,0,0.8), rgba(64,224,208,0.85))",
                            }}
                            initial={{ width: "18%" }}
                            whileInView={{ width: tab === "facturation" ? "92%" : "68%" }}
                            viewport={{ once: false }}
                            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
                          />
                        </div>
                        <div className="mt-2 flex items-center justify-between text-[11px]" style={{ color: PALETTE.muted }}>
                          <span>Découpe</span>
                          <span>Contrôle qualité</span>
                          <span>Facturation</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div
                      className="relative overflow-hidden rounded-3xl border p-5 sm:p-6"
                      style={{ borderColor: "rgba(255,255,255,0.12)", background: "rgba(0,0,0,0.18)" }}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold">Aperçu facture</p>
                          <p className="mt-1 text-xs" style={{ color: PALETTE.muted }}>
                            PDF auto — mise en forme premium
                          </p>
                        </div>
                        <span
                          className="rounded-full border px-3 py-1 text-xs"
                          style={{
                            borderColor: "rgba(255,255,255,0.12)",
                            background: "rgba(76,175,80,0.14)",
                            color: "rgba(255,255,255,0.88)",
                          }}
                        >
                          Prêt
                        </span>
                      </div>

                      <div className="mt-5 rounded-3xl border bg-white/5 p-4" style={{ borderColor: "rgba(255,255,255,0.10)" }}>
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-semibold" style={{ color: "rgba(255,255,255,0.82)" }}>
                            FACTURE #F-9072
                          </p>
                          <p className="text-[11px]" style={{ color: PALETTE.muted }}>
                            Échéance: 15 jours
                          </p>
                        </div>
                        <div className="mt-3 space-y-2">
                          {[
                            { k: "Sous-total", v: "3 924,00 €" },
                            { k: "Froid & logistique", v: "78,00 €" },
                            { k: "TVA", v: "800,40 €" },
                          ].map((row) => (
                            <div key={row.k} className="flex items-center justify-between text-xs">
                              <span style={{ color: PALETTE.muted }}>{row.k}</span>
                              <span className="font-medium" style={{ color: "rgba(255,255,255,0.84)" }}>
                                {row.v}
                              </span>
                            </div>
                          ))}
                          <div className="h-px bg-white/10" />
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-semibold">Total</span>
                            <span className="font-semibold">4 802,40 €</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-3">
                        <div
                          className="rounded-2xl border p-3"
                          style={{
                            borderColor: "rgba(255,255,255,0.10)",
                            background: "linear-gradient(135deg, rgba(230,0,35,0.22), rgba(0,0,0,0.18))",
                          }}
                        >
                          <p className="text-xs" style={{ color: PALETTE.muted }}>
                            Paiement
                          </p>
                          <p className="mt-1 text-sm font-semibold">Carte (mock)</p>
                        </div>
                        <div
                          className="rounded-2xl border p-3"
                          style={{
                            borderColor: "rgba(255,255,255,0.10)",
                            background: "linear-gradient(135deg, rgba(64,224,208,0.18), rgba(0,0,0,0.18))",
                          }}
                        >
                          <p className="text-xs" style={{ color: PALETTE.muted }}>
                            Expédition
                          </p>
                          <p className="mt-1 text-sm font-semibold">Chrono (mock)</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>
        </main>

        <AppFooter />
      </div>
    </div>
  );
}

