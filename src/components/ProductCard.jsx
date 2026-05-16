import { motion } from "framer-motion";
import { FiHeart, FiShoppingBag, FiStar } from "react-icons/fi";
import { formatPrice } from "../data/products";
import ProductImage from "./ProductImage";

export default function ProductCard({ product, context, index = 0 }) {
  const wished = context.wishlist.includes(product.id);

  return (
    <motion.article
      className="product-card group overflow-hidden"
      initial={{ y: 36, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: Math.min(index * 0.06, 0.28), ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        type="button"
        onClick={() => context.navigate(`/product/${product.slug}`)}
        className="product-visual-wrap relative block aspect-[1.05] w-full overflow-hidden text-left"
        aria-label={`Open ${product.name}`}
      >
        <div className="absolute left-4 top-4 z-10 border border-[#b47a2a33] bg-[#fff9ee]/82 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#8c5b1f] backdrop-blur">
          {product.badge}
        </div>
        <ProductImage
          product={product}
          src={product.image}
          alt={product.name}
          className="h-full"
          imageClassName={product.imageFit === "contain" ? "object-contain p-8" : "object-cover"}
        />
      </button>

      <div className="p-5 sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={() => context.navigate(`/product/${product.slug}`)}
              className="text-left font-heading text-[1.55rem] font-medium leading-tight text-[#2d2016] transition hover:text-[#9b671e]"
            >
              {product.name}
            </button>
            <div className="mt-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#9b671e]">
              <FiStar className="fill-[#c69039] text-[#c69039]" />
              {product.rating} <span className="text-[#8d7666]">({product.reviews})</span>
            </div>
          </div>
          <button
            type="button"
            className={`icon-button shrink-0 ${wished ? "bg-[#fff2f3] text-[#bd6e78]" : ""}`}
            onClick={() => context.toggleWishlist(product)}
            aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          >
            <FiHeart className={wished ? "fill-current" : ""} />
          </button>
        </div>

        <p className="mb-5 line-clamp-2 min-h-[3.5rem] text-sm leading-7 text-[#6f5948]">
          {product.description}
        </p>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-heading text-2xl font-medium text-[#2d2016]">
              {formatPrice(product.price)}
            </p>
            <p className="text-xs text-[#9f8a7b] line-through">
              {formatPrice(product.oldPrice)}
            </p>
          </div>
          <button
            type="button"
            className="premium-button dark min-w-[132px]"
            onClick={() => context.addToCart(product)}
          >
            <FiShoppingBag />
            Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}
