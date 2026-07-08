import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Mode = "aperçu" | "commandes" | "stocks" | "facturation";

type Product = {
  name: string;
  subtitle: string;
  badge: string;
  price: string;
  stock: string;
  image: string;
};

export default function ProductShowcase(props: { images: string[]; mode: Mode }) {
  const [query, setQuery] = useState("");
  const [pick, setPick] = useState(0);

  const products: Product[] = useMemo(
    () => [
      {
        name: "Bœuf premium",
        subtitle: "Entrecôte — origine UE",
        badge: "Signature",
        price: "29,90 €/kg",
        stock: "Stock: 120 kg",
        image: props.images[0],
      },
      {
        name: "Agneau sélection",
        subtitle: "Carré — découpe fine",
        badge: "Top rotation",
        price: "24,40 €/kg",
        stock: "Stock: 62 kg",
        image: props.images[1],
      },
      {
        name: "Volaille fraîche",
        subtitle: "Filets — calibrés",
        badge: "Régulier",
        price: "12,10 €/kg",
        stock: "Stock: 210 kg",
        image: props.images[2],
      },
    ],
    [props.images]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => `${p.name} ${p.subtitle} ${p.badge}`.toLowerCase().includes(q));
  }, [products, query]);

  const active = filtered[clamp(pick, 0, Math.max(0, filtered.length - 1))] ?? filtered[0] ?? products[0];

  const hint = useMemo(() => {
    if (props.mode === "stocks") return "Astuce: survolez pour voir la pression stock.";
    if (props.mode === "commandes") return "Astuce: cliquez une carte pour simuler l’ajout.";
    if (props.mode === "facturation") return "Astuce: “facture” se met en scène en bas de page.";
    return "Astuce: micro-interactions pour un effet premium.";
  }, [props.mode]);

  return (
    <div>
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPick(0);
            }}
            placeholder="Rechercher une référence…"
            className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm font-semibold text-white/85 placeholder:text-white/40 outline-none transition focus:border-white/20"
          />
          <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-white/45">⌘K</div>
        </div>
        <motion.button
          type="button"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/85"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
        >
          Filtrer
        </motion.button>
      </div>

      <p className="mt-3 text-xs text-white/55">{hint}</p>

      <div className="mt-4 grid grid-cols-1 gap-3">
        {filtered.slice(0, 3).map((p, idx) => {
          const isActive = active?.name === p.name;
          return (
            <motion.button
              key={p.name}
              type="button"
              onClick={() => setPick(idx)}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black/20 p-4 text-left"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.2 }}
              style={{
                boxShadow: isActive ? "0 0 0 1px rgba(255,255,255,0.18) inset" : undefined,
              }}
            >
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage: `linear-gradient(90deg, rgba(0,0,0,0.78), rgba(0,0,0,0.25)), url(${p.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  transform: "scale(1.06)",
                  filter: "saturate(1.05) contrast(1.05)",
                }}
              />
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-white/92">{p.name}</p>
                    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white/80">
                      {p.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-white/70">{p.subtitle}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-white/10 bg-black/35 px-3 py-1 text-xs font-semibold text-white/85">
                      {p.price}
                    </span>
                    <span className="rounded-full border border-white/10 bg-black/35 px-3 py-1 text-xs text-white/70">
                      {p.stock}
                    </span>
                  </div>
                </div>

                <span className="text-xs text-white/55 transition-colors duration-200 group-hover:text-white/80">
                  {isActive ? "Sélectionné" : "Ajouter"} →
                </span>
              </div>

              <motion.div
                aria-hidden="true"
                className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(230,0,35,0.12), rgba(255,111,0,0.08), rgba(64,224,208,0.10))",
                }}
              />
            </motion.button>
          );
        })}
      </div>

      <div className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-white/60">Sélection actuelle</p>
            <p className="mt-1 text-sm font-semibold text-white/90">{active?.name ?? "—"}</p>
          </div>
          <motion.button
            type="button"
            className="rounded-2xl border border-white/10 bg-black/20 px-4 py-2 text-sm font-semibold text-white/85"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            Personnaliser (mock)
          </motion.button>
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={active?.name ?? "none"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            className="mt-3 grid grid-cols-2 gap-3"
          >
            {[
              { k: "Origine", v: "Traçabilité active" },
              { k: "Conditionnement", v: "Sous-vide (mock)" },
              { k: "Découpe", v: "Standard + options" },
              { k: "Priorité", v: props.mode === "commandes" ? "Rush" : "Normale" },
            ].map((x) => (
              <div key={x.k} className="rounded-2xl border border-white/10 bg-black/20 p-3">
                <p className="text-xs text-white/60">{x.k}</p>
                <p className="mt-1 text-sm font-semibold text-white/85">{x.v}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

