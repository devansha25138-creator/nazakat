import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import ProductImage from "../components/ProductImage";
import { products } from "../data/products";
import { promises, serviceHighlights } from "../data/site";

export default function PromiseSection() {
  return (
    <section id="promise" data-theme-section="story" className="section-pad relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#b47a2a55] to-transparent" />
      <div className="luxury-container-wide grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative gsap-reveal">
          <div className="absolute inset-6 border border-[#b47a2a20] bg-white/18 shadow-[0_36px_100px_rgba(83,49,21,.12)] backdrop-blur-sm" />
          <ProductImage
            product={products[9]}
            src={products[9]?.image}
            visual="crown"
            alt="Premium handcrafted baby jewellery"
            className="aspect-[1.12]"
          />
        </div>

        <div>
          <SectionHeading
            align="left"
            eyebrow="Our promise"
            title="Handcrafted for tiny wrists and lifelong emotion."
            copy="NAZAKAT is built around protection, tenderness, and premium Indian gifting rituals. Each piece is designed to feel delicate on a baby wrist while carrying the richness of a family keepsake."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {promises.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  className="glass-panel p-5"
                  initial={{ y: 28, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Icon className="mb-4 text-2xl text-[#9b671e]" />
                  <h3 className="font-heading text-3xl text-[#2d2016]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#6f5948]">{item.copy}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      <div className="luxury-container mt-16 grid gap-3 border border-[#b47a2a18] bg-[#fffaf2]/46 p-4 backdrop-blur-sm md:grid-cols-4">
        {serviceHighlights.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-center gap-4 border-b border-[#b47a2a1f] p-4 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
            >
              <Icon className="shrink-0 text-2xl text-[#9b671e]" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2d2016]">
                  {item.title}
                </p>
                <p className="mt-1 text-sm text-[#6f5948]">{item.copy}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
