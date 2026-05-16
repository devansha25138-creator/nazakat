import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  FiHeart,
  FiMenu,
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiX,
} from "react-icons/fi";
import { navLinks } from "../data/site";

function BrandMark({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col items-center leading-none"
      aria-label="Go to NAZAKAT home"
    >
      <span className="font-heading gold-text text-[2rem] font-medium tracking-[0.24em] text-[#9b671e] sm:text-[2.55rem]">
        NAZAKAT
      </span>
      <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.28em] text-[#b9797f]">
        Baby Nazariya Jewellery
      </span>
    </button>
  );
}

export default function Navbar({ context, cartCount }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (link) => {
    setMobileOpen(false);
    if (link.type === "path") context.navigate(link.value);
    if (link.type === "section") context.goSection(link.value);
  };

  const navClass = scrolled
    ? "border-[#b47a2a24] bg-[#fff8ef]/74 shadow-[0_18px_50px_rgba(65,39,17,.08)] backdrop-blur-2xl"
    : "border-transparent bg-[#fff8ef]/24";

  return (
    <header className={`fixed left-0 right-0 top-0 z-[70] border-b transition-all duration-500 ${navClass}`}>
      <div className="luxury-container-wide grid h-[86px] grid-cols-[1fr_auto_1fr] items-center gap-4">
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation left">
          {navLinks.slice(0, 3).map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleNav(link)}
              className="group relative text-xs font-bold uppercase tracking-[0.16em] text-[#3e2a1c] transition hover:text-[#9b671e]"
            >
              {link.label}
              <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#b47a2a] transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        <div className="flex items-center lg:hidden">
          <button
            type="button"
            className="icon-button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <FiMenu />
          </button>
        </div>

        <BrandMark
          onClick={() => {
            setMobileOpen(false);
            context.navigate("/");
          }}
        />

        <div className="flex items-center justify-end gap-2">
          <nav className="mr-5 hidden items-center gap-7 lg:flex" aria-label="Primary navigation right">
            {navLinks.slice(3).map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleNav(link)}
                className="group relative text-xs font-bold uppercase tracking-[0.16em] text-[#3e2a1c] transition hover:text-[#9b671e]"
              >
                {link.label}
                <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#b47a2a] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="icon-button nav-desktop-icon"
            data-testid="desktop-search-button"
            onClick={() => context.setSearchOpen(true)}
            aria-label="Open product search"
          >
            <FiSearch />
          </button>
          <button
            type="button"
            className="icon-button nav-desktop-icon"
            onClick={() => context.navigate("/shop")}
            aria-label="Open wishlist"
          >
            <FiHeart />
          </button>
          <button
            type="button"
            className="icon-button nav-desktop-icon"
            onClick={() => context.goSection("footer")}
            aria-label="Open profile and support"
          >
            <FiUser />
          </button>
          <button
            type="button"
            className="icon-button relative"
            onClick={() => context.setCartOpen(true)}
            aria-label="Open cart"
          >
            <FiShoppingBag />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center bg-[#c98844] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
          <button
            type="button"
            className="icon-button nav-mobile-search"
            data-testid="mobile-search-button"
            onClick={() => context.setSearchOpen(true)}
            aria-label="Open product search on mobile"
          >
            <FiSearch />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              className="fixed inset-0 z-[80] bg-[#2d2016]/40 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            />
            <motion.aside
              className="fixed left-0 top-0 z-[90] h-screen w-[min(340px,88vw)] border-r border-[#b47a2a22] bg-[#fff8ef]/95 p-6 shadow-[24px_0_70px_rgba(46,29,14,.16)] backdrop-blur-xl lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mb-10 flex items-center justify-between">
                <span className="font-heading gold-text text-3xl tracking-[0.2em]">
                  NAZAKAT
                </span>
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <FiX />
                </button>
              </div>

              <div className="grid gap-3">
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => handleNav(link)}
                    className="border-b border-[#b47a2a1f] py-4 text-left font-heading text-3xl text-[#2d2016]"
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="premium-button dark mt-10 w-full"
                onClick={() => {
                  setMobileOpen(false);
                  context.setSearchOpen(true);
                }}
              >
                <FiSearch />
                Search Products
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
