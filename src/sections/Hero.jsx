import { motion } from "framer-motion";
import { FiArrowRight, FiMessageCircle, FiShield } from "react-icons/fi";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import ProductImage from "../components/ProductImage";
import { getProductBySlug } from "../data/products";
import { whatsappLink } from "../data/site";

const heroSlides = [
  {
    visual: "evil-eye",
    productSlug: "drishti-halo-diamond-nazariya",
    eyebrow: "Protection. Love. Blessings.",
    title: "Little Wrists, Big Blessings.",
    copy:
      "Baby nazariya bracelets crafted to protect, cherish, and celebrate every tiny moment.",
  },
  {
    visual: "name",
    productSlug: "anaya-name-diamond-nazariya",
    eyebrow: "Made for naming ceremonies",
    title: "Their Name, Your Forever Keepsake.",
    copy:
      "Personalized baby jewellery with a cinematic gold glow and an emotional gifting soul.",
  },
  {
    visual: "bow",
    productSlug: "little-heart-blessing-nazariya",
    eyebrow: "Cute, soft, handcrafted",
    title: "Charm Stories for Tiny Firsts.",
    copy:
      "Pastel charm bracelets made premium for first birthdays, showers, and milestone gifts.",
  },
];

export default function Hero({ context }) {
  return (
    <section
      id="home"
      data-theme-section="hero"
      className="relative min-h-[100svh] overflow-hidden pt-[86px]"
    >
      <div className="absolute inset-0 soft-grid opacity-35" aria-hidden="true" />
      <div className="absolute left-[-8vw] top-[18vh] h-64 w-64 rounded-full bg-[#f4c1c8]/25 blur-3xl" aria-hidden="true" />
      <div className="absolute right-[-5vw] top-[20vh] h-80 w-80 rounded-full bg-[#e7bd70]/24 blur-3xl" aria-hidden="true" />

      <div className="luxury-container-wide relative z-10 grid min-h-[calc(100svh-86px)] items-center gap-10 py-12 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          className="max-w-3xl min-w-0"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-12 bg-[#b47a2a66]" />
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#8a5a1e]">
              Baby Protection Jewellery
            </p>
          </div>
          <h1 className="font-heading text-balance text-[clamp(4rem,10vw,9.6rem)] font-medium leading-[0.86] text-[#2d2016]">
            NAZAKAT <span className="font-accent italic text-[#bf7f88]">baby</span>
            <span className="block gold-text">nazariya</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#5f4939] sm:text-xl">
            Premium handcrafted bracelets for protection, milestones, naming ceremonies, rakhi gifts, and every little blessing.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className="premium-button dark"
              onClick={() => context.navigate("/shop")}
            >
              Shop Collection <FiArrowRight />
            </button>
            <button
              type="button"
              className="premium-button"
              onClick={() => context.goSection("promise")}
            >
              Explore Story <FiArrowRight />
            </button>
            <a className="premium-button" href={whatsappLink} target="_blank" rel="noreferrer">
              <FiMessageCircle /> Chat With Us
            </a>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-3 border-y border-[#b47a2a22] py-5">
            {[
              ["18K", "Gold Finish"],
              ["100%", "Baby-first"],
              ["Gift", "Ready"],
            ].map(([value, label]) => (
              <div key={label} className="border-r border-[#b47a2a22] px-3 last:border-r-0 first:pl-0">
                <p className="font-heading text-3xl text-[#2d2016]">{value}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8c5f35]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative min-h-[520px] min-w-0 overflow-hidden lg:min-h-[680px]"
        >
          <div className="absolute inset-0 border border-[#b47a2a1f] bg-[#fff7ea]/32 shadow-[0_40px_120px_rgba(92,53,21,.14)] backdrop-blur-sm" />
          <Swiper
            modules={[Autoplay, EffectFade, Pagination]}
            effect="fade"
            speed={1200}
            loop
            autoplay={{ delay: 3600, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="h-full min-h-[520px] w-full min-w-0 max-w-full lg:min-h-[680px]"
          >
            {heroSlides.map((slide) => (
              <SwiperSlide key={slide.title}>
                <div className="grid h-full min-h-[520px] place-items-center p-4 sm:p-8 lg:min-h-[680px]">
                  <div className="relative w-full max-w-3xl">
                    <ProductImage
                      product={getProductBySlug(slide.productSlug)}
                      src={getProductBySlug(slide.productSlug)?.image}
                      visual={slide.visual}
                      alt={slide.title}
                      priority
                      className="aspect-[1.2] min-h-[360px]"
                    />
                    <div className="absolute bottom-5 left-5 right-5 border border-[#b47a2a24] bg-[#fff9ef]/72 p-5 shadow-[0_18px_48px_rgba(72,43,18,.12)] backdrop-blur-xl sm:left-8 sm:right-auto sm:max-w-sm">
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b671e]">
                        {slide.eyebrow}
                      </p>
                      <h2 className="font-heading text-3xl leading-none text-[#2d2016]">
                        {slide.title}
                      </h2>
                      <p className="mt-3 text-sm leading-6 text-[#6f5948]">{slide.copy}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <motion.div
            className="absolute -left-4 top-12 hidden items-center gap-3 border border-[#b47a2a22] bg-[#fffaf2]/80 px-4 py-3 shadow-[0_20px_50px_rgba(92,53,21,.12)] backdrop-blur-xl sm:flex"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <FiShield className="text-[#9b671e]" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#6f5948]">
              Baby-safe finish
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
