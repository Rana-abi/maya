import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const Counter = ({ end, suffix = "", duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [isCounting, setIsCounting] = useState(false);

  useEffect(() => {
    setIsCounting(true);
  }, []);

  useEffect(() => {
    if (!isCounting) return;

    let start = 0;
    const increment = end / (duration / 16);
    let lastTime = performance.now();

    const animate = (currentTime) => {
      const deltaTime = currentTime - lastTime;
      lastTime = currentTime;

      start += increment * (deltaTime / 16);
      const newCount = Math.min(Math.floor(start), end);
      setCount(newCount);

      if (newCount < end) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isCounting, end, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const UCLanHeroSection = () => {
  const [showContent, setShowContent] = useState(false);
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShowContent(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleExploreClick = () => {
    navigate("/about/uclan");
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] max-h-[800px] overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={`
          absolute inset-0 bg-[#00609a] opacity-20 z-10
          transition-all duration-700
          ${showContent ? "opacity-10" : "opacity-20"}
        `}
        ></div>
        <img
          src="/uclan.jpg"
          alt="UCLan Campus"
          className={`
            w-full h-full object-cover transition-all duration-700
            ${showContent ? "scale-100 opacity-100" : "scale-110 opacity-90"}
            group-hover:scale-102
          `}
          loading="lazy"
        />
        <div
          className={`
          absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent
          transition-all duration-700
          ${showContent ? "opacity-100" : "opacity-90"}
        `}
        />
      </div>

      <div
        className={`
        relative z-20 h-full flex flex-col justify-center items-center text-center
        px-2 sm:px-4 lg:px-6 transition-all duration-500 ease-out
        ${showContent ? "opacity-100" : "opacity-0 translate-y-8"}
      `}
      >
        <div className="w-full max-w-[95%] sm:max-w-7xl mx-auto">
          <h1
            className={`
            text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight
            text-[#ffffff] mb-4 sm:mb-6 transition-all duration-500 delay-100
            ${showContent ? "translate-y-0" : "translate-y-8"}
            drop-shadow-lg
          `}
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif" }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffffff] to-[#b3d4e8]">
              UCLan
            </span>
          </h1>

          <h2
            className={`
            text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium text-[#ffffff] mb-6 sm:mb-8
            transition-all duration-500 delay-200
            ${showContent ? "translate-y-0" : "translate-y-8"}
          `}
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif" }}
          >
            University of Central Lancashire
          </h2>

          <div
            className={`
            grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 max-w-xl sm:max-w-3xl lg:max-w-4xl mx-auto
            transition-all duration-500 delay-300
            ${
              showContent
                ? "translate-y-0 opacity-1"
                : "translate-y-8 opacity-0"
            }
          `}
          >
            {[
              {
                value: "195+",
                label: "Years of History",
                numeric: 195,
                suffix: "+",
              },
              { value: "4200+", label: "Students", numeric: 4200, suffix: "+" },
              { value: "100+", label: "Countries", numeric: 100, suffix: "+" },
              {
                value: "Top 7%",
                label: "World Ranking",
                numeric: 7,
                suffix: "%",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="p-2 sm:p-3 md:p-4 bg-[#ffffff]/10 backdrop-blur-sm rounded-md border border-[#ffffff]/20 hover:bg-[#00609a]/40 transition-all duration-200"
              >
                <div
                  className="text-lg sm:text-xl md:text-2xl font-bold text-[#ffffff]"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                  }}
                >
                  {showContent ? (
                    <Counter end={stat.numeric} suffix={stat.suffix} />
                  ) : (
                    stat.value
                  )}
                </div>
                <div
                  className="text-xs sm:text-sm md:text-base text-[#ffffff]/80"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <div
            className={`
            mt-6 sm:mt-8 lg:mt-10 transition-all duration-500 delay-400
            ${
              showContent
                ? "translate-y-0 opacity-1"
                : "translate-y-8 opacity-0"
            }
          `}
          >
            <button
              onClick={handleExploreClick}
              className={`
                px-6 sm:px-8 py-2 sm:py-3 text-sm sm:text-base md:text-lg font-semibold rounded-full
                bg-gradient-to-r from-[#00609a] to-[#004a76]
                text-[#ffffff] hover:from-[#ffffff] hover:to-[#ffffff] hover:text-[#00609a]
                transition-all duration-200 transform hover:scale-102
                shadow-md hover:shadow-lg
                border-2 border-[#ffffff]/20 hover:border-[#00609a]
                focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2
              `}
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
              aria-label="Explore UCLan Campus"
            >
              EXPLORE OUR CAMPUS
              <span className="inline-block ml-2 sm:ml-3 transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        className={`
        absolute top-1/4 -left-10 sm:-left-16 w-32 sm:w-40 h-32 sm:h-40 rounded-full bg-[#00609a]/20 blur-2xl
        transition-all duration-700 delay-300
        ${showContent ? "opacity-60" : "opacity-30"}
      `}
      ></div>
      <div
        className={`
        absolute bottom-1/4 -right-10 sm:-right-16 w-40 sm:w-48 h-40 sm:h-48 rounded-full bg-[#ffffff]/10 blur-2xl
        transition-all duration-700 delay-400
        ${showContent ? "opacity-50" : "opacity-20"}
      `}
      ></div>
    </section>
  );
};

export default UCLanHeroSection;
