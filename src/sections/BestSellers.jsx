import { useMemo, useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import { collections } from "../data/site";

const filters = [
  { label: "All", value: "all" },
  { label: "Nazariya", value: "nazariya-bracelets" },
  { label: "Evil Eye", value: "evil-eye-collection" },
  { label: "Diamond", value: "diamond-nazariya" },
  { label: "Charms", value: "cute-charm-bracelets" },
  { label: "Gold", value: "premium-gold-collection" },
];

export default function BestSellers({ context }) {
  const [filter, setFilter] = useState("all");
  const filteredProducts = useMemo(
    () =>
      filter === "all"
        ? context.products.slice(0, 8)
        : context.products.filter((product) => product.collection === filter),
    [context.products, filter],
  );

  return (
    <section id="shop" data-theme-section="ivory" className="section-pad relative">
      <div className="luxury-container">
        <SectionHeading
          eyebrow="Best sellers"
          title="Tiny heirlooms, loved instantly."
          copy="A curated edit of premium baby nazariya bracelets, evil-eye protection jewellery, gold pieces, and milestone gifts."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setFilter(item.value)}
              className={`border px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] transition ${
                filter === item.value
                  ? "border-[#9b671e] bg-[#9b671e] text-white shadow-[0_16px_44px_rgba(132,85,25,.18)]"
                  : "border-[#b47a2a24] bg-[#fffaf2]/58 text-[#6f5948] hover:border-[#b47a2a66] hover:text-[#9b671e]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} context={context} index={index} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            className="premium-button"
            onClick={() => context.navigate("/shop")}
          >
            View Complete Baby Collection <FiArrowRight />
          </button>
        </div>

        <div className="mt-20 grid gap-4 border-y border-[#b47a2a24] py-8 md:grid-cols-4">
          {collections.slice(0, 4).map((collection) => (
            <button
              key={collection.slug}
              type="button"
              onClick={() => context.navigate(`/collection/${collection.slug}`)}
              className="group text-left"
            >
              <span className="block text-[10px] font-bold uppercase tracking-[0.24em] text-[#9b671e]">
                Shop
              </span>
              <span className="mt-2 block font-heading text-3xl leading-none text-[#2d2016] transition group-hover:text-[#9b671e]">
                {collection.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
