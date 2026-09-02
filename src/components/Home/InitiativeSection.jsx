import {
  FaArrowRight,
  FaGraduationCap,
  FaHeartbeat,
  FaLeaf,
  FaHandsHelping,
} from "react-icons/fa";

import EducationImg from "../../assets/initiatives/education.jpg";
import HealthImg from "../../assets/initiatives/health.jpg";
import EnvironmentImg from "../../assets/initiatives/environment.jpg";
import GauSevaImg from "../../assets/initiatives/gauseva.avif";

const initiatives = [
  {
    image: EducationImg,
    icon: <FaGraduationCap />,
    title: "Education",
    desc: "Providing educational assistance, scholarships and learning opportunities to empower future generations.",
  },
  {
    image: HealthImg,
    icon: <FaHeartbeat />,
    title: "Healthcare",
    desc: "Medical camps, blood donation drives and healthcare awareness programs for underserved communities.",
  },
  {
    image: GauSevaImg,
    icon: <FaHandsHelping />,
    title: "Gau Seva",
    desc: "Dedicated to the protection, care and welfare of cows while promoting traditional values.",
  },
  {
    image: EnvironmentImg,
    icon: <FaLeaf />,
    title: "Environment",
    desc: "Tree plantation, cleanliness drives and environmental awareness for a greener tomorrow.",
  },
];

export default function InitiativeSection() {
  return (
    <section className="py-24 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}
        <div className="text-center mb-16">

          <span className="inline-block text-sm uppercase tracking-[4px] text-[var(--color-primary)] font-semibold">
            OUR INITIATIVES
          </span>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--color-nav)]">
            Serving Society Through<br className="hidden sm:block" />
            Meaningful Action
          </h2>

          <div className="flex justify-center items-center mt-6">
            <div className="w-16 h-[2px] bg-gray-400"></div>

            <div className="w-20 h-[5px] rounded-full bg-[var(--color-primary)]"></div>

            <div className="w-16 h-[2px] bg-gray-400"></div>
          </div>

          <p className="max-w-3xl mx-auto mt-8 text-gray-600 leading-8 text-lg">
            Every initiative reflects our commitment to selfless service,
            compassion and the timeless values of Sanatan Dharma.
          </p>

        </div>

        {/* Grid */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {initiatives.map((item, index) => (

            <div
              key={index}
              className="group overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition-all duration-500"
            >

              {/* Image */}
              <div className="relative overflow-hidden h-52">

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"></div>

                {/* Icon */}
                <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-white text-[var(--color-primary)] flex items-center justify-center text-2xl shadow-lg">
                  {item.icon}
                </div>

                {/* Category */}
                <div className="absolute bottom-4 left-4">

                  <span className="bg-[var(--color-primary)] text-white px-3 py-1.5 rounded-full text-xs font-bold">
                    {item.title}
                  </span>

                </div>

              </div>

              {/* Content */}
              <div className="p-5">

                <h3 className="text-xl font-bold text-[var(--color-nav)]">
                  {item.title}
                </h3>

                <p className="mt-3 text-gray-600 leading-6 text-sm line-clamp-3">
                  {item.desc}
                </p>

                <button
                  type="button"
                  className="
            mt-5
            flex
            items-center
            gap-2
            text-[var(--color-primary)]
            text-sm
            font-bold
            transition-all
            duration-300
            group-hover:gap-3
          "
                >
                  Learn More

                  <FaArrowRight
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}