import { AnimatePresence, motion } from "framer-motion";
import { FiMinus, FiPlus, FiShoppingBag, FiTrash2, FiX } from "react-icons/fi";
import { formatPrice } from "../data/products";
import { whatsappLink } from "../data/site";
import ProductImage from "./ProductImage";

export default function CartDrawer({ open, onClose, context }) {
  const subtotal = context.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const message = encodeURIComponent(
    context.cart.length
      ? `Hello NAZAKAT, I would like to order: ${context.cart
          .map((item) => `${item.name} x ${item.qty}`)
          .join(", ")}.`
      : "Hello NAZAKAT, I need help choosing baby nazariya jewellery.",
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-label="Close cart overlay"
          />
          <motion.aside
            className="drawer-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="sticky top-0 z-10 border-b border-[#b47a2a1f] bg-[#fff8ef]/88 p-5 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b671e]">
                    Your Selection
                  </p>
                  <h2 className="font-heading text-4xl text-[#2d2016]">Gift Cart</h2>
                </div>
                <button type="button" className="icon-button" onClick={onClose} aria-label="Close cart">
                  <FiX />
                </button>
              </div>
            </div>

            <div className="p-5">
              {context.cart.length ? (
                <div className="grid gap-4">
                  {context.cart.map((item) => (
                    <article
                      key={item.id}
                      className="grid grid-cols-[94px_1fr] gap-4 border border-[#b47a2a1c] bg-white/52 p-3"
                    >
                      <div className="aspect-square overflow-hidden bg-[#f4dfc4]">
                        <ProductImage product={item} src={item.image} alt={item.name} className="h-full" />
                      </div>
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-heading text-2xl leading-tight text-[#2d2016]">
                              {item.name}
                            </h3>
                            <p className="mt-1 text-sm font-bold text-[#9b671e]">
                              {formatPrice(item.price)}
                            </p>
                          </div>
                          <button
                            type="button"
                            className="text-[#9b671e] transition hover:text-[#2d2016]"
                            onClick={() => context.updateQty(item.id, 0)}
                            aria-label={`Remove ${item.name}`}
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                        <div className="mt-4 inline-flex items-center border border-[#b47a2a24] bg-[#fff9ef]/70">
                          <button
                            type="button"
                            className="grid h-9 w-9 place-items-center"
                            onClick={() => context.updateQty(item.id, item.qty - 1)}
                            aria-label={`Decrease ${item.name} quantity`}
                          >
                            <FiMinus />
                          </button>
                          <span className="grid h-9 w-10 place-items-center text-sm font-bold">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            className="grid h-9 w-9 place-items-center"
                            onClick={() => context.updateQty(item.id, item.qty + 1)}
                            aria-label={`Increase ${item.name} quantity`}
                          >
                            <FiPlus />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mt-10 border border-[#b47a2a1f] bg-white/50 p-8 text-center">
                  <FiShoppingBag className="mx-auto mb-4 text-3xl text-[#9b671e]" />
                  <p className="font-heading text-3xl text-[#2d2016]">Your cart is waiting for a blessing.</p>
                  <p className="mt-2 text-sm leading-7 text-[#6f5948]">
                    Add a baby nazariya bracelet or open WhatsApp for gifting help.
                  </p>
                  <button
                    type="button"
                    className="premium-button dark mt-6"
                    onClick={() => {
                      onClose();
                      context.navigate("/shop");
                    }}
                  >
                    Shop Collection
                  </button>
                </div>
              )}
            </div>

            <div className="sticky bottom-0 border-t border-[#b47a2a1f] bg-[#fff8ef]/92 p-5 backdrop-blur-xl">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-bold uppercase tracking-[0.16em] text-[#6f5948]">
                  Subtotal
                </span>
                <span className="font-heading text-3xl text-[#2d2016]">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <a
                href={`${whatsappLink}?text=${message}`}
                target="_blank"
                rel="noreferrer"
                className="premium-button dark w-full"
              >
                Checkout on WhatsApp
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
