import { useEffect, useMemo, useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import ProductImage from "../components/ProductImage";
import SectionHeading from "../components/SectionHeading";
import {
  getProductsByCollection,
  getProductsByOccasion,
} from "../data/products";
import { collections, occasions, themePresets } from "../data/site";
import Footer from "../sections/Footer";

export default function CollectionPage({ context, type }) {
  const isOccasion = type === "occasion";
  const source = isOccasion
    ? occasions.find((item) => item.slug === context.route.slug)
    : collections.find((item) => item.slug === context.route.slug);
  const isShop = context.route.name === "shop";
  const [activeFilter, setActiveFilter] = useState(isShop ? "all" : context.route.slug);

  useEffect(() => {
    setActiveFilter(isShop ? "all" : context.route.slug);
    const theme = isOccasion ? "milestone" : source?.theme || "ivory";
    window.dispatchEvent(new CustomEvent("nazakat-theme", { detail: { theme } }));
  }, [context.route.slug, isShop, isOccasion, source?.theme]);

  const products = useMemo(() => {
    if (isOccasion) return getProductsByOccasion(context.route.slug);
    return getProductsByCollection(activeFilter);
  }, [activeFilter, context.route.slug, isOccasion]);
  const heroProduct = products[0] || context.products[0];

  const heroTitle = isShop ? "Complete Baby Jewellery Collection" : source?.title || "Baby Jewellery";
  const heroCopy = isShop
    ? "Explore premium baby nazariya bracelets, evil-eye protection jewellery, cute charm pieces, milestone gifts, rakhi gifts, and naming ceremony jewellery."
    : source?.copy;
  const themeKey = isOccasion ? "milestone" : source?.theme || "ivory";
  const theme = themePresets[themeKey];

  return (
    <>
      <section
        data-theme-section={themeKey}
        className="relative overflow-hidden pt-[116px]"
        style={{ background: theme.bg }}
      >
        <div className="luxury-container-wide grid min-h-[72vh] items-center gap-10 pb-20 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <button
              type="button"
              className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8c5f35] transition hover:text-[#2d2016]"
              onClick={() => context.navigate("/")}
            >
              <FiArrowLeft /> Back Home
            </button>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.26em] text-[#9b671e]">
              {isOccasion ? "Occasion Edit" : "NAZAKAT Collection"}
            </p>
            <h1 className="font-heading text-balance text-[clamp(3.5rem,8vw,8.6rem)] font-medium leading-[0.88] text-[#2d2016]">
              {heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5f4939]">{heroCopy}</p>
            <button
              type="button"
              className="premium-button dark mt-8"
              onClick={() => context.setSearchOpen(true)}
            >
              Search Baby Jewellery
            </button>
          </div>
          <div className="relative">
            <div className="absolute inset-8 border border-[#b47a2a22] bg-white/20 shadow-[0_40px_120px_rgba(89,51,20,.12)] backdrop-blur-sm" />
            <ProductImage
              product={heroProduct}
              src={heroProduct?.image}
              visual={isShop ? "evil-eye" : source?.visual || "crown"}
              alt={heroTitle}
              priority
              className="aspect-[1.18]"
            />
          </div>
        </div>
      </section>

      <section data-theme-section="ivory" className="section-pad">
        <div className="luxury-container">
          <SectionHeading
            eyebrow={isOccasion ? "Curated gifts" : "Shop pieces"}
            title={isOccasion ? "Made for this little moment." : "Baby jewellery, beautifully filtered."}
            copy={
              isOccasion
                ? "A focused selection of baby-safe, gift-ready bracelets for this occasion."
                : "Use the collection filters to move between protection bracelets, charms, diamonds, bangles, and premium gold pieces."
            }
          />

          {!isOccasion && (
            <div className="mt-10 flex flex-wrap justify-center gap-2">
              {[{ title: "All", slug: "all" }, ...collections].map((collection) => (
                <button
                  key={collection.slug}
                  type="button"
                  onClick={() => setActiveFilter(collection.slug)}
                  className={`border px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] transition ${
                    activeFilter === collection.slug
                      ? "border-[#9b671e] bg-[#9b671e] text-white"
                      : "border-[#b47a2a24] bg-[#fffaf2]/58 text-[#6f5948] hover:border-[#b47a2a66] hover:text-[#9b671e]"
                  }`}
                >
                  {collection.title}
                </button>
              ))}
            </div>
          )}

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {products.length > 0 ? (
              products.map((product, index) => (
                <ProductCard key={product.id} product={product} context={context} index={index} />
              ))
            ) : (
              <div className="col-span-full border border-[#b47a2a1f] bg-white/52 p-10 text-center">
                <h3 className="font-heading text-4xl text-[#2d2016]">
                  This edit is being curated.
                </h3>
                <p className="mt-3 text-[#6f5948]">
                  Search the full baby jewellery collection or chat with us on WhatsApp.
                </p>
                <button
                  type="button"
                  className="premium-button dark mt-7"
                  onClick={() => context.setSearchOpen(true)}
                >
                  Search Products
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer context={context} />
    </>
  );
}
