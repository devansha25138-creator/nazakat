import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useGsapReveal } from "./animations/useGsapReveal";
import CartDrawer from "./components/CartDrawer";
import CustomCursor from "./components/CustomCursor";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import SearchOverlay from "./components/SearchOverlay";
import ThemeBackdrop from "./components/ThemeBackdrop";
import WhatsAppButton from "./components/WhatsAppButton";
import { products } from "./data/products";
import { themePresets } from "./data/site";
import { useLenis } from "./hooks/useLenis";
import { useRoute } from "./hooks/useRoute";
import CollectionPage from "./pages/CollectionPage";
import ProductPage from "./pages/ProductPage";
import Home from "./pages/Home";

export default function App() {
  useLenis();
  const { route, navigate, goSection } = useRoute();
  const [theme, setTheme] = useState(themePresets.hero);
  const [loading, setLoading] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState("");

  useGsapReveal(route.name + route.slug);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1250);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handler = (event) => {
      const preset = themePresets[event.detail?.theme] || themePresets.hero;
      setTheme(preset);
    };

    window.addEventListener("nazakat-theme", handler);
    return () => window.removeEventListener("nazakat-theme", handler);
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("[data-theme-section]"));
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const preset = themePresets[visible.target.dataset.themeSection];
          if (preset) setTheme(preset);
        }
      },
      { threshold: [0.25, 0.45, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [route]);

  const notify = useCallback((message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 1800);
  }, []);

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((current) => {
        const exists = current.includes(product.id);
        notify(exists ? "Removed from wishlist" : "Saved to wishlist");
        return exists
          ? current.filter((id) => id !== product.id)
          : [...current, product.id];
      });
    },
    [notify],
  );

  const addToCart = useCallback(
    (product) => {
      setCart((current) => {
        const existing = current.find((item) => item.id === product.id);
        if (existing) {
          return current.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
          );
        }
        return [...current, { ...product, qty: 1 }];
      });
      notify("Added to cart");
    },
    [notify],
  );

  const updateQty = useCallback((id, qty) => {
    setCart((current) =>
      qty <= 0
        ? current.filter((item) => item.id !== id)
        : current.map((item) => (item.id === id ? { ...item, qty } : item)),
    );
  }, []);

  const context = useMemo(
    () => ({
      route,
      navigate,
      goSection,
      products,
      cart,
      wishlist,
      addToCart,
      toggleWishlist,
      setCartOpen,
      setSearchOpen,
      updateQty,
    }),
    [route, navigate, goSection, cart, wishlist, addToCart, toggleWishlist, updateQty],
  );

  const page = useMemo(() => {
    if (route.name === "product") return <ProductPage context={context} />;
    if (route.name === "collection" || route.name === "shop") {
      return <CollectionPage context={context} type="collection" />;
    }
    if (route.name === "occasion") {
      return <CollectionPage context={context} type="occasion" />;
    }
    return <Home context={context} />;
  }, [route, context]);

  return (
    <>
      <ThemeBackdrop theme={theme} />
      <ScrollProgress />
      <CustomCursor />
      {loading ? <Loader /> : null}

      <Navbar context={context} cartCount={cart.reduce((sum, item) => sum + item.qty, 0)} />

      <main>{page}</main>

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        context={context}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        context={context}
      />

      <WhatsAppButton />

      <AnimatePresence>
        {toast && (
          <div className="fixed left-1/2 top-24 z-[100] -translate-x-1/2 border border-[#b47a2a33] bg-[#fff9ee]/90 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#7d501a] shadow-[0_20px_60px_rgba(72,43,18,.16)] backdrop-blur-xl">
            {toast}
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
