import { useEffect, useState } from "react";
import {
  FaHandsHelping,
  FaUsers,
  FaCalendarAlt,
  FaHeart,
} from "react-icons/fa";
import { GiTempleGate } from "react-icons/gi";

const slides = [
  {
    title: "Serving Humanity Through Sanatan Values",
    items: [
      { icon: <FaHandsHelping />, text: "Seva With Compassion" },
      { icon: <FaUsers />, text: "15,000+ Volunteers" },
      { icon: <FaCalendarAlt />, text: "100+ Events" },
    ],
  },
  {
    title: "Preserving India's Spiritual Heritage",
    items: [
      { icon: <GiTempleGate />, text: "Sanatan Dharma" },
      { icon: <FaHeart />, text: "Social Welfare" },
      { icon: <FaUsers />, text: "Nationwide Community" },
    ],
  },
  {
    title: "Together We Build A Better Tomorrow",
    items: [
      { icon: <FaHeart />, text: "Gau Seva" },
      { icon: <FaHandsHelping />, text: "Food Distribution" },
      { icon: <FaCalendarAlt />, text: "Daily Activities" },
    ],
  },
];

export default function HeaderInfoSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hidden lg:flex w-[450px] h-20 overflow-hidden relative">
      <div
        className="absolute left-0 top-0 w-full transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateY(-${active * 80}px)`,
        }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className="h-20 flex flex-col items-center justify-center"
          >
            <h2 className="text-lg font-bold text-[var(--color-nav)]">
              {slide.title}
            </h2>

            <div className="flex items-center gap-5 mt-2 text-sm text-gray-600">
              {slide.items.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-[var(--color-primary)] text-base">
                    {item.icon}
                  </span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}