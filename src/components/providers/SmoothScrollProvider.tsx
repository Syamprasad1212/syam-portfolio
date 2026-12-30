"use client";

import React, { createContext, useContext, useEffect, useRef, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollToSection: (id: string, updateHistory?: boolean) => void;
  scrollToY: (y: number) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToSection: () => {},
  scrollToY: () => {},
});

const NAVBAR_OFFSET = -72;

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      lenisRef.current = null;
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    const onReducedChange = () => {
      if (reducedMotion.matches) {
        gsap.ticker.remove(onTick);
        lenis.destroy();
        lenisRef.current = null;
      }
    };
    reducedMotion.addEventListener("change", onReducedChange);

    return () => {
      reducedMotion.removeEventListener("change", onReducedChange);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToElement = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: NAVBAR_OFFSET,
        duration: 0.95,
      });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY + NAVBAR_OFFSET;
      window.scrollTo({ top, behavior: "auto" });
    }
  }, []);

  const scrollToSection = useCallback(
    (id: string, updateHistory = true) => {
      if (pathname !== "/") {
        router.push(`/#${id}`);
        return;
      }

      if (updateHistory && window.location.hash !== `#${id}`) {
        window.history.pushState(null, "", `/#${id}`);
      }
      scrollToElement(id);
    },
    [pathname, router, scrollToElement]
  );

  const scrollToY = useCallback((y: number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(y, { duration: 0.75 });
    } else {
      window.scrollTo({
        top: y,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    }
  }, []);

  // Handle initial hash & browser back/forward navigation
  useEffect(() => {
    if (pathname !== "/") return;

    const handleHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        setTimeout(() => scrollToElement(hash), 60);
      }
    };

    if (window.location.hash) {
      handleHash();
    }

    window.addEventListener("hashchange", handleHash);
    window.addEventListener("popstate", handleHash);
    return () => {
      window.removeEventListener("hashchange", handleHash);
      window.removeEventListener("popstate", handleHash);
    };
  }, [pathname, scrollToElement]);

  return (
    <SmoothScrollContext.Provider value={{ scrollToSection, scrollToY }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
