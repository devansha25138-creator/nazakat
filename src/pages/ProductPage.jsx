import { useEffect, useMemo, useState } from "react";
import { FiArrowLeft, FiHeart, FiShoppingBag, FiStar } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import ProductImage from "../components/ProductImage";
import SectionHeading from "../components/SectionHeading";
import { formatPrice, getProductBySlug } from "../data/products";
import { collections, themePresets, whatsappLink } from "../data/site";
import Footer from "../sections/Footer";

export default function ProductPage({ context }) {
  const product = getProductBySlug(context.route.slug);
  const [preview, setPreview] = useState(product?.visual || "evil-eye");

  useEffect(() => {
    if (!product) return;
    setPreview(product.visual);
    window.dispatchEvent(
      new CustomEvent("nazakat-theme", {
        detail: { theme: product.theme || "ivory" },
      }),
    );
  }, [product]);

  const related = useMemo(() => {
    if (!product) return [];
    return context.products
      .filter((item) => item.collection === product.collection && item.id !== product.id)
      .concat(context.products.filter((item) => item.collection !== product.collection))
      .slice(0, 4);
  }, [context.products, product]);

  if (!product) {
    return (
      <section className="grid min-h-screen place-items-center px-4 pt-[120px]">
        <div className="glass-panel max-w-xl p-8 text-center">
          <h1 className="font-heading text-5xl text-[#2d2016]">This piece is unavailable.</h1>
          <p className="mt-4 text-[#6f5948]">
            The baby jewellery page you opened does not exist in this collection.
          </p>
          <button type="button" className="premium-button dark mt-7" onClick={() => context.navigate("/shop")}>
            Return to Shop
          </button>
        </div>
      </section>
    );
  }

  const collection = collections.find((item) => item.slug === product.collection);
  const previewOptions = Array.from(
    new Set([product.visual, collection?.visual, "evil-eye", "heart", "crown"].filter(Boolean)),
  ).slice(0, 4);
  const wished = context.wishlist.includes(product.id);
  const themeKey = product.theme || "ivory";
  const theme = themePresets[themeKey];

  return (
    <>
      <section
        data-theme-section={themeKey}
        className="relative min-h-screen overflow-hidden pt-[116px]"
        style={{ background: theme.bg }}
      >
        <div className="luxury-container-wide grid items-center gap-10 pb-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <button
              type="button"
              className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8c5f35] transition hover:text-[#2d2016]"
              onClick={() => context.navigate("/shop")}
            >
              <FiArrowLeft /> Back to Baby Collection
            </button>

            <div className="relative border border-[#b47a2a22] bg-[#fffaf2]/32 shadow-[0_40px_120px_rgba(89,51,20,.13)] backdrop-blur-sm">
              <ProductImage
                product={product}
                src={preview === product.visual ? product.image : undefined}
                visual={preview}
                alt={product.name}
                priority
                className="aspect-[1.18]"
                imageClassName={product.imageFit === "contain" ? "object-contain p-10" : "object-cover"}
              />
            </div>

            <div className="mt-4 grid grid-cols-4 gap-3">
              {previewOptions.map((visual) => (
                <button
                  key={visual}
                  type="button"
                  onClick={() => setPreview(visual)}
                  className={`aspect-square overflow-hidden border transition ${
                    preview === visual
                      ? "border-[#9b671e] bg-[#fff4df]"
                      : "border-[#b47a2a22] bg-[#fffaf2]/48 hover:border-[#b47a2a66]"
                  }`}
                  aria-label={`Preview ${visual}`}
                >
                  <ProductImage
                    product={visual === product.visual ? product : undefined}
                    src={visual === product.visual ? product.image : undefined}
                    visual={visual}
                    alt={`${product.name} preview`}
                    className="h-full"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="glass-panel p-6 sm:p-8 lg:p-10">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#9b671e]">
              {product.badge} / Baby Jewellery
            </p>
            <h1 className="font-heading text-balance text-[clamp(3.5rem,7vw,7.7rem)] font-medium leading-[0.88] text-[#2d2016]">
              {product.name}
            </h1>
            <div className="mt-6 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.16em] text-[#9b671e]">
              <span className="flex gap-1 text-[#c69039]">
                {Array.from({ length: 5 }, (_, index) => (
                  <FiStar key={index} className="fill-current" />
                ))}
              </span>
              {product.rating} / {product.reviews} reviews
            </div>
            <p className="mt-7 text-lg leading-8 text-[#5f4939]">{product.description}</p>

            <div className="mt-8 flex flex-wrap items-end gap-4">
              <div>
                <p className="font-heading text-5xl text-[#2d2016]">{formatPrice(product.price)}</p>
                <p className="mt-1 text-sm text-[#9f8a7b] line-through">{formatPrice(product.oldPrice)}</p>
              </div>
              <span className="border border-[#b47a2a2b] bg-white/48 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8c5f35]">
                Gift packaging included
              </span>
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-[1fr_auto]">
              <button
                type="button"
                className="premium-button dark"
                onClick={() => context.addToCart(product)}
              >
                <FiShoppingBag /> Add to Cart
              </button>
              <button
                type="button"
                className={`premium-button ${wished ? "border-[#bd6e78] text-[#bd6e78]" : ""}`}
                onClick={() => context.toggleWishlist(product)}
              >
                <FiHeart className={wished ? "fill-current" : ""} /> Wishlist
              </button>
            </div>

            <a
              href={`${whatsappLink}?text=${encodeURIComponent(`Hello NAZAKAT, I need help with ${product.name}.`)}`}
              target="_blank"
              rel="noreferrer"
              className="premium-button mt-3 w-full"
            >
              Ask About This Baby Bracelet
            </a>

            <div className="mt-9 grid gap-4 border-t border-[#b47a2a22] pt-7 sm:grid-cols-3">
              {["Baby-safe finish", "Adjustable fit", "Premium gifting"].map((item) => (
                <div key={item}>
                  <p className="font-heading text-2xl text-[#2d2016]">{item}</p>
                  <p className="mt-2 text-sm leading-6 text-[#6f5948]">
                    Crafted with comfort, polish, and ceremony-ready details.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-theme-section="ivory" className="section-pad">
        <div className="luxury-container">
          <SectionHeading
            eyebrow="You may also love"
            title="More baby blessings in gold."
            copy="Related nazariya bracelets and gift-ready baby jewellery from the NAZAKAT edit."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {related.map((item, index) => (
              <ProductCard key={item.id} product={item} context={context} index={index} />
            ))}
          </div>
        </div>
      </section>

      <Footer context={context} />
    </>
  );
}
