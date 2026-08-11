import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    // ==========================================
    // LENIS SMOOTH SCROLL
    // ==========================================
    const lenis = new Lenis({
      duration: 0,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      allowNestedScroll: true,
    });

    let animationFrame;

    function raf(time) {
      lenis.raf(time);
      animationFrame = requestAnimationFrame(raf);
    }

    animationFrame = requestAnimationFrame(raf);

    // ==========================================
    // CURSOR BUBBLE
    // ==========================================
    const bubble = document.createElement("div");

    bubble.className = "cursor-bubble";

    document.body.appendChild(bubble);

    const moveMouse = (e) => {
      bubble.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    };

    window.addEventListener("mousemove", moveMouse);

    // ==========================================
    // CLEANUP
    // ==========================================
    return () => {
      lenis.destroy();

      cancelAnimationFrame(animationFrame);

      window.removeEventListener("mousemove", moveMouse);

      bubble.remove();
    };
  }, []);

  return null;
}