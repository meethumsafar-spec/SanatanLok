import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className={`
        fixed bottom-[6rem] right-[2rem] z-[999]
        w-12 h-12
        rounded-full
        flex items-center justify-center
        text-white
        bg-gradient-to-br from-orange-500 to-orange-600
        shadow-lg shadow-orange-300/40
        border-2 border-white
        transition-all duration-300
        hover:scale-110
        hover:-translate-y-1
        active:scale-95
        ${
          visible
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-5 pointer-events-none"
        }
      `}
    >
      <FaArrowUp className="text-lg" />
    </button>
  );
}

export default BackToTop;