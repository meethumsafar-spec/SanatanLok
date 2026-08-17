// Spam.jsx

const Spam = () => {
  const messages = [
    "🙏 सेवा ही सबसे बड़ा धर्म है",
    "🌿 सनातन संस्कृति • सेवा • संस्कार",
    "🐄 गौ सेवा से समाज सेवा तक",
    "❤️ आइए, मिलकर मानवता की सेवा करें",
    "📚 शिक्षा • 🏥 स्वास्थ्य • 🐄 गौ सेवा • 🤝 समाज कल्याण",
  ];

  return (
    <div className="w-full overflow-hidden bg-[#0c4b2f] text-white">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {[...messages, ...messages].map((message, index) => (
          <span
            key={index}
            className="mx-8 py-2 text-sm font-medium tracking-wide"
          >
            {message}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 25s linear infinite;
          will-change: transform;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default Spam;