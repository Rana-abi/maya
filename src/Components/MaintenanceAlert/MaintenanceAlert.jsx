const MaintenanceAlert = () => {
  const announcementText =
    "📢 Admissions Now Open — Apply Today! 🎓 Secure up to 100% Scholarship and transform your aspirations into remarkable accomplishments with Maya British College. Experience an assured internship opportunity and an effortless pathway to world-class education. Launch your career through cutting-edge, globally relevant IT programmes : ✅ Computing ✅ Data Science & Artificial Intelligence ✅ Cyber Security & Networking 📍 Yeti Marg, Kamal Pokhari, Kathmandu📞 9860140513 | 980190872 ";

  return (
    <div
      className="w-full bg-[#00609a] text-[#ffffff] py-2 sm:py-3 overflow-hidden"
      style={{
        fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
        fontSize: "14px",
        lineHeight: "1.5",
        fontWeight: "400",
      }}
    >
      <div
        className="inline-block px-4 whitespace-nowrap animate-marquee sm:px-6"
        style={{
          animationDuration: "50s",
          paddingLeft: "100%",
          fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
          fontSize: "14px",
          fontWeight: "500",
        }}
        role="marquee"
        aria-live="polite"
        aria-label="Announcement ticker"
      >
        {announcementText}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-marquee {
          animation: marquee linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        @media (min-width: 640px) {
          div[style*="fontSize: '14px'"] {
            font-size: 16px;
          }
        }
        @media (min-width: 1024px) {
          div[style*="fontSize: '14px'"] {
            font-size: 18px;
          }
        }
      `}</style>
    </div>
  );
};

export default MaintenanceAlert;
