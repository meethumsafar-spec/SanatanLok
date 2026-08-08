import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    // ----------------------------
    // Lenis Smooth Scroll
    // ----------------------------
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // ----------------------------
    // Cursor Bubble
    // ----------------------------
    const bubble = document.createElement("div");

    bubble.className = "cursor-bubble";

    document.body.appendChild(bubble);

    let mouseX = 0;
    let mouseY = 0;

    let currentX = 0;
    let currentY = 0;

    const moveMouse = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", moveMouse);

    function animate() {
      currentX += (mouseX - currentX) * 0.15;
      currentY += (mouseY - currentY) * 0.15;

      bubble.style.transform = `translate(${currentX}px, ${currentY}px)`;

      requestAnimationFrame(animate);
    }

    animate();

    return () => {
      lenis.destroy();
      window.removeEventListener("mousemove", moveMouse);
      bubble.remove();
    };
  }, []);

  return null;
}