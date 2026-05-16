import { useEffect, useMemo, useState } from "react";

const parseRoute = () => {
  const path = window.location.pathname;

  if (path.startsWith("/product/")) {
    return { name: "product", slug: path.replace("/product/", "") };
  }

  if (path.startsWith("/collection/")) {
    return { name: "collection", slug: path.replace("/collection/", "") };
  }

  if (path.startsWith("/occasion/")) {
    return { name: "occasion", slug: path.replace("/occasion/", "") };
  }

  if (path === "/shop") {
    return { name: "shop", slug: "all" };
  }

  return { name: "home", slug: null };
};

export function useRoute() {
  const [route, setRoute] = useState(parseRoute);

  useEffect(() => {
    const handlePop = () => setRoute(parseRoute());
    window.addEventListener("popstate", handlePop);
    return () => window.removeEventListener("popstate", handlePop);
  }, []);

  return useMemo(() => {
    const scrollToId = (id) => {
      const target = document.getElementById(id);
      if (!target) return;
      const offset = id === "home" ? 0 : 86;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.lenis?.scrollTo(top, { duration: 1.2 });
      if (!window.lenis) window.scrollTo({ top, behavior: "smooth" });
    };

    const navigate = (path, scrollId) => {
      window.history.pushState({}, "", path);
      setRoute(parseRoute());

      requestAnimationFrame(() => {
        if (scrollId) {
          setTimeout(() => scrollToId(scrollId), 60);
        } else {
          window.lenis?.scrollTo(0, { immediate: true });
          if (!window.lenis) window.scrollTo({ top: 0 });
        }
      });
    };

    const goSection = (id) => {
      if (route.name !== "home") {
        navigate("/", id);
        return;
      }
      scrollToId(id);
    };

    return { route, navigate, goSection };
  }, [route]);
}
