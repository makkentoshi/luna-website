"use client";

import { useEffect } from "react";

export default function AnimateOnScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            const delay = el.getAttribute("data-animate-delay");
            if (delay) el.style.transitionDelay = delay;
            el.classList.add("inview");
          } else {
            // keep elements visible after entering once
            // el.classList.remove('inview');
          }
        });
      },
      { threshold: 0.12 }
    );

    const els = Array.from(document.querySelectorAll("[data-animate]"));
    els.forEach((el) => {
      (el as HTMLElement).style.transition = "opacity 520ms cubic-bezier(.2,.9,.2,1), transform 520ms cubic-bezier(.2,.9,.2,1)";
      (el as HTMLElement).style.opacity = "0";
      (el as HTMLElement).style.transform = "translateY(18px)";
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
