import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import ProductImage from "../components/ProductImage";
import { collections, themePresets } from "../data/site";

export default function CollectionsExperience({ context }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCollection = collections[activeIndex];
  const theme = themePresets[activeCollection.theme];

  const featuredProduct = useMemo(
    () =>
      context.products.find((product) => product.collection === activeCollection.slug) ||
      context.products[activeIndex % context.products.length],
    [activeCollection.slug, activeIndex, context.products],
  );

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("nazakat-theme", {
        detail: { theme: activeCollection.theme },
      }),
    );
  }, [activeCollection.theme]);

  return (
    <section
      id="collections"
      data-theme-section={activeCollection.theme}
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24"
      style={{ background: theme.bg }}
    >
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-[10vw] top-[12%] h-60 w-60 rounded-full blur-3xl"
          style={{ backgroundColor: theme.glow }}
        />
        <div className="absolute right-[8vw] top-[12%] font-heading text-[18vw] leading-none text-white/20">
          {String(activeIndex + 1).padStart(2, "0")}
        </div>
      </div>

      <div className="luxury-container-wide relative z-10">
        <div className="mb-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-12 bg-[#b47a2a66]" />
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#7c5120]">
                Collection atelier
              </p>
            </div>
            <h2 className="font-heading text-balance text-[clamp(2.8rem,6vw,6.8rem)] font-medium leading-[0.9] text-[#2d2016]">
              Curated for every little blessing.
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 lg:max-w-xl lg:flex-wrap lg:justify-end lg:overflow-visible">
            {collections.map((collection, index) => (
              <button
                key={collection.slug}
                type="button"
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                className={`shrink-0 border px-4 py-3 text-xs font-bold uppercase tracking-[0.13em] transition ${
                  activeIndex === index
                    ? "border-[#8d5e21] bg-[#8d5e21] text-white shadow-[0_18px_46px_rgba(120,73,24,.2)]"
                    : "border-[#b47a2a2b] bg-white/38 text-[#6f5948] hover:border-[#b47a2a66] hover:bg-white/58"
                }`}
              >
                {collection.title.replace(" Collection", "")}
              </button>
            ))}
          </div>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCollection.slug}
              className="relative min-h-[420px] overflow-hidden border border-[#b47a2a24] bg-white/28 shadow-[0_34px_110px_rgba(80,45,19,.12)]"
              initial={{ opacity: 0, x: -24, filter: "blur(10px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: 24, filter: "blur(10px)" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProductImage
                product={featuredProduct}
                src={featuredProduct?.image}
                visual={activeCollection.visual}
                alt={activeCollection.title}
                className="h-full min-h-[420px]"
                imageClassName={featuredProduct?.imageFit === "contain" ? "object-contain p-10" : "object-cover"}
              />
            </motion.div>
          </AnimatePresence>

          <div className="glass-panel flex flex-col justify-between p-6 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCollection.slug}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#9b671e]">
                  {activeCollection.eyebrow}
                </p>
                <h3 className="font-heading text-balance text-[clamp(3rem,6vw,6.4rem)] font-medium leading-[0.9] text-[#2d2016]">
                  {activeCollection.title}
                </h3>
                <p className="mt-6 max-w-xl text-lg leading-8 text-[#604b3c]">
                  {activeCollection.copy}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                className="premium-button dark"
                onClick={() => context.navigate(`/collection/${activeCollection.slug}`)}
              >
                Explore Collection <FiArrowRight />
              </button>
              <button
                type="button"
                className="premium-button"
                onClick={() => context.setSearchOpen(true)}
              >
                Search This Style
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
