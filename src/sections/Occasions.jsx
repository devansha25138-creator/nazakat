import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import ProductImage from "../components/ProductImage";
import SectionHeading from "../components/SectionHeading";
import { occasions } from "../data/site";

export default function Occasions({ context }) {
  return (
    <section id="occasions" data-theme-section="milestone" className="section-pad relative">
      <div className="luxury-container">
        <SectionHeading
          eyebrow="Shop by occasion"
          title="Gift the moment, not just the jewellery."
          copy="Designed for ceremonies, first birthdays, baby showers, rakhi rituals, and the first milestones families keep close."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {occasions.map((occasion, index) => (
            <motion.button
              key={occasion.slug}
              type="button"
              onClick={() => context.navigate(`/occasion/${occasion.slug}`)}
              className="group product-card overflow-hidden text-left md:even:translate-y-8 xl:even:translate-y-0"
              initial={{ y: 34, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="aspect-[0.92] overflow-hidden bg-[#f8ead9]">
                <ProductImage
                  product={context.products.find((product) => product.occasion === occasion.slug)}
                  src={context.products.find((product) => product.occasion === occasion.slug)?.image}
                  visual={occasion.visual}
                  alt={occasion.title}
                  className="h-full"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-3xl leading-none text-[#2d2016]">
                  {occasion.title}
                </h3>
                <p className="mt-3 min-h-[5.25rem] text-sm leading-7 text-[#6f5948]">
                  {occasion.copy}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#9b671e]">
                  Explore <FiArrowRight />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
