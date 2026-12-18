"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !('IntersectionObserver' in window)) {
      node.classList.add("visible"); return;
    }
    // Keep initial HTML readable without JS; animate offscreen content only.
    if (node.getBoundingClientRect().top < window.innerHeight) {
      node.classList.add("visible"); return;
    }
    node.dataset.revealPending = "true";
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { node.classList.add("visible"); observer.disconnect(); }
    }, { threshold: .12 });
    observer.observe(node);
    return () => { observer.disconnect(); delete node.dataset.revealPending; };
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}
