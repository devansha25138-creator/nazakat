import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import ProductImage from "./ProductImage";
import { formatPrice } from "../data/products";

export default function SearchOverlay({ open, onClose, context }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return context.products.slice(0, 6);
    return context.products
      .filter((product) => {
        const searchable = [
          product.name,
          product.description,
          product.collection,
          product.occasion,
          product.badge,
          ...product.tags,
        ]
          .join(" ")
          .toLowerCase();
        return searchable.includes(value);
      })
      .slice(0, 8);
  }, [query, context.products]);

  const openProduct = (slug) => {
    onClose();
    setQuery("");
    context.navigate(`/product/${slug}`);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[105] overflow-y-auto bg-[#2d2016]/48 p-4 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="mx-auto mt-[7vh] w-full max-w-4xl border border-[#d5aa5a44] bg-[#fff9ef]/94 p-4 shadow-[0_34px_110px_rgba(34,22,12,.28)] sm:p-7"
            initial={{ y: 28, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#9b671e]">
                  Search NAZAKAT
                </p>
                <h2 className="font-heading text-4xl text-[#2d2016] sm:text-5xl">
                  Find baby jewellery
                </h2>
              </div>
              <button type="button" className="icon-button" onClick={onClose} aria-label="Close search">
                <FiX />
              </button>
            </div>

            <label className="flex items-center gap-3 border border-[#b47a2a2b] bg-white/64 px-4 py-3 shadow-[0_18px_50px_rgba(105,65,25,.08)]">
              <FiSearch className="text-xl text-[#9b671e]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-12 w-full bg-transparent text-lg text-[#2d2016] outline-none placeholder:text-[#9c8572]"
                placeholder="Search nazariya, rakhi, diamond, naming ceremony..."
              />
            </label>

            <div className="mt-6 grid gap-3">
              {results.length > 0 ? (
                results.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    data-testid={`search-result-${product.slug}`}
                    onClick={() => openProduct(product.slug)}
                    className="group grid grid-cols-[92px_1fr_auto] items-center gap-4 border border-[#b47a2a18] bg-white/54 p-3 text-left transition hover:border-[#b47a2a4a] hover:bg-[#fff4e4]"
                  >
                    <div className="aspect-square overflow-hidden bg-[#f4dfc4]">
                      <ProductImage
                        product={product}
                        src={product.image}
                        alt={product.name}
                        className="h-full"
                      />
                    </div>
                    <div>
                      <p className="font-heading text-2xl leading-tight text-[#2d2016]">
                        {product.name}
                      </p>
                      <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-[#9b671e]">
                        {product.badge}
                      </p>
                    </div>
                    <span className="hidden font-heading text-2xl text-[#2d2016] sm:block">
                      {formatPrice(product.price)}
                    </span>
                  </button>
                ))
              ) : (
                <div className="border border-[#b47a2a1f] bg-white/48 p-8 text-center">
                  <p className="font-heading text-3xl text-[#2d2016]">No matching baby jewellery found.</p>
                  <p className="mt-2 text-sm text-[#6f5948]">
                    Try nazariya, diamond, rakhi, charm, gold, or naming ceremony.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
