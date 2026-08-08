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

          <h2 className="mt-4 text-5xl font-black text-[var(--color-nav)]">
            Serving Society Through Meaningful Action
          </h2>

          <div className="flex justify-center mt-6">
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
        <div className="grid lg:grid-cols-2 gap-8">

          {initiatives.map((item, index) => (

            <div
              key={index}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition duration-500"
            >

              {/* Image */}
              <div className="relative overflow-hidden h-72">

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                {/* Icon */}
                <div className="absolute top-6 left-6 w-16 h-16 rounded-2xl bg-white text-[var(--color-primary)] flex items-center justify-center text-3xl shadow-xl">

                  {item.icon}

                </div>

                {/* Category */}
                <div className="absolute bottom-6 left-6">

                  <span className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-full text-sm font-semibold">

                    {item.title}

                  </span>

                </div>

              </div>

              {/* Content */}
              <div className="p-8">

                <h3 className="text-3xl font-bold text-[var(--color-nav)]">
                  {item.title}
                </h3>

                <p className="mt-5 text-gray-600 leading-8">
                  {item.desc}
                </p>

                <button
                  className="
                  mt-8
                  flex
                  items-center
                  gap-3
                  text-[var(--color-primary)]
                  font-semibold
                  transition-all
                  group-hover:gap-5
                "
                >
                  Learn More

                  <FaArrowRight className="transition-transform group-hover:translate-x-2" />

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}