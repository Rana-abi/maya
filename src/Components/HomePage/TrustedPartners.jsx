import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const partners = [
  {
    id: 1,
    name: "NCC Education, UK",
    logo: "/ncclogo.png",
    headline: "Awarding Great British Qualifications",
    description:
      "NCC Education is a leading UK awarding body offering internationally recognized qualifications and quality education worldwide.",
    color: "from-[#00609a] to-[#004a76]",
    link: "https://www.nccedu.com",
  },
  {
    id: 2,
    name: "University of Central Lancashire, UK",
    logo: "/uclanlogo.png",
    headline: "Global Education Excellence",
    description:
      "UCLan delivers world-class education and research across 180 countries with outstanding graduate employability.",
    color: "from-[#00609a] to-[#004a76]",
    link: "https://www.uclan.ac.uk",
  },
  {
    id: 3,
    name: "Maya Animation",
    logo: "/animation.png",
    headline: "Creative Digital Innovation",
    description:
      "Pushing boundaries in animation and digital media with award-winning creative solutions.",
    color: "from-[#00609a] to-[#004a76]",
    link: "https://www.maya-animation.com.np/",
  },
  {
    id: 4,
    name: "Southern Cross University, Australia",
    logo: "/SCU-300x300.png",
    headline: "A dynamic university with a vibrant and innovative research program",
    description:
      "Industry-focused programs in computer science, software engineering and cybersecurity that combine hands-on labs, cloud and AI projects, and industry partnerships to prepare graduates for careers in technology.",
    color: "from-[#00609a] to-[#004a76]",
    link: "https://www.scu.edu.au/",
  },
  {
    id: 5,
    name: "Treeleaf Technologies Pvt. Ltd.",
    logo: "/treeleaf.png",
    headline: "Innovative Tech Development",
    description:
      "Treeleaf Technologies provides cutting-edge software solutions and IT services tailored to modern business needs.",
    color: "from-[#00609a] to-[#004a76]",
    link: "https://treeleaf.ai/",
  },
  {
    id: 6,
    name: "IT Minds",
    logo: "/ITMinds-dark-logo.png",
    headline: "Empowering IT Excellence",
    description:
      "IT Minds offers specialized training and consultancy to build skilled IT professionals and robust systems.",
    color: "from-[#00609a] to-[#004a76]",
    link: "https://itminds.net/",
  },
  {
    id: 7,
    name: "UWE Bristol, UK",
    logo: "/uwebristollogo.png",
    headline: "Industry-Focused Education",
    description:
      "UWE Bristol is a progressive UK university known for its practical, career-oriented programs and research.",
    color: "from-[#00609a] to-[#004a76]",
    link: "https://www.uwe.ac.uk/",
  },
  {
    id: 8,
    name: "University of Greenwich, UK",
    logo: "/greenwich.png",
    headline: "Academic Excellence Worldwide",
    description:
      "University of Greenwich offers globally recognized degrees with a focus on innovation and inclusivity.",
    color: "from-[#00609a] to-[#004a76]",
    link: "https://www.gre.ac.uk",
  },
  {
    id: 9,
    name: "University of West Alabama, USA",
    logo: "/uwalogo.png",
    headline: "Diverse Academic Opportunities",
    description:
      "University of West Alabama provides quality education with a commitment to student success and community impact.",
    color: "from-[#00609a] to-[#004a76]",
    link: "https://www.uwa.edu",
  },
  {
    id: 10,
    name: "CBU Christian Brothers University, USA",
    logo: "/cbulogo.jpg",
    headline: "Academic Rigor & Career Readiness",
    description:
      "CBU combines rigorous academics with ethical values, fostering well-rounded professionals in a supportive environment.",
    color: "from-[#00609a] to-[#004a76]",
    link: "https://www.cbu.edu",
  },
];

const TrustedPartners = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoSlideRef = useRef(null);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % partners.length);
    resetAutoSlide();
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + partners.length) % partners.length);
    resetAutoSlide();
  };

  const resetAutoSlide = () => {
    if (autoSlideRef.current) {
      clearInterval(autoSlideRef.current);
    }
    if (!isHovered) {
      autoSlideRef.current = setInterval(nextSlide, 4000);
    }
  };

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  useEffect(() => {
    if (!isHovered) {
      autoSlideRef.current = setInterval(nextSlide, 5000);
    }
    return () => {
      if (autoSlideRef.current) {
        clearInterval(autoSlideRef.current);
      }
    };
  }, [isHovered]);

  const currentPartner = partners[currentIndex];

  return (
    <div className="relative overflow-hidden bg-[#ffffff]">
      <div className="relative w-full h-[40vh] sm:h-[50vh] md:h-[60vh] overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#00609a] to-[#004a76]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 bg-[url('/Graduation.avif')] bg-cover bg-center opacity-20" />
        </motion.div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full mx-auto max-w-[95%] sm:max-w-7xl px-2 sm:px-4 lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div
              className="inline-flex items-center px-3 sm:px-4 py-1 sm:py-2 mb-4 sm:mb-6 text-xs sm:text-sm font-semibold tracking-wide text-[#ffffff] uppercase rounded-md bg-[#ffffff]/20 backdrop-blur-sm shadow-md"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 mr-1.5 sm:mr-2 bg-[#ffffff] rounded-full animate-pulse"></span>
              Strategic Alliances
            </div>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-[#ffffff]"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              Our{" "}
              <span className="text-transparent bg-gradient-to-r from-[#ffffff] to-[#b3d4e8] bg-clip-text">
                Trusted Partners
              </span>
            </h2>
            <motion.div
              className="w-16 sm:w-20 h-0.5 mx-auto mt-4 sm:mt-6 rounded-full bg-gradient-to-r from-[#ffffff] to-[#b3d4e8]"
              initial={{ width: 0 }}
              animate={{ width: "4rem" }}
              transition={{ duration: 0.6, delay: 0.3 }}
            />
          </motion.div>
        </div>
      </div>

      <div className="relative mx-auto max-w-[95%] sm:max-w-7xl px-2 sm:px-4 lg:px-6 -mt-12 sm:-mt-16 md:-mt-20">
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <button
            onClick={prevSlide}
            className="absolute z-20 hidden p-2 sm:p-3 text-[#ffffff] transition-all -translate-y-1/2 rounded-full sm:block bg-[#000000]/20 backdrop-blur-sm left-2 sm:left-4 top-1/2 hover:bg-[#00609a] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
            aria-label="Previous partner"
          >
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <div className="relative overflow-hidden rounded-lg shadow-lg">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="relative"
              >
                <div className="relative bg-[#ffffff]">
                  <div className="p-4 sm:p-6 md:p-8 lg:p-10">
                    <div className="flex flex-col items-center lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-12">
                      <motion.div
                        className="order-1 mb-6 sm:mb-8 lg:order-1 lg:mb-0"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                      >
                        <div className="relative p-1 rounded-lg bg-gradient-to-br from-[#00609a] to-[#004a76]">
                          <div className="relative p-4 sm:p-6 bg-[#ffffff] rounded-md shadow-sm">
                            <img
                              src={currentPartner.logo}
                              alt={`${currentPartner.name} logo`}
                              className="object-contain w-full h-20 mx-auto sm:h-24 md:h-28 lg:h-32 xl:h-36"
                              loading="lazy"
                            />
                          </div>
                        </div>
                      </motion.div>

                      <motion.div
                        className="order-2 space-y-4 sm:space-y-6 lg:order-2"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                      >
                        <div
                          className={`inline-flex items-center px-3 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-semibold text-[#ffffff] bg-gradient-to-r ${currentPartner.color} rounded-md shadow-md`}
                          style={{
                            fontFamily:
                              "'Inter', 'Roboto', 'Helvetica', sans-serif",
                          }}
                        >
                          {currentPartner.headline}
                        </div>

                        <h3
                          className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-tight text-[#000000]"
                          style={{
                            fontFamily:
                              "'Inter', 'Roboto', 'Helvetica', sans-serif",
                          }}
                        >
                          {currentPartner.name}
                        </h3>

                        <p
                          className="max-w-lg text-sm sm:text-base md:text-lg leading-relaxed text-[#000000]/80"
                          style={{
                            fontFamily:
                              "'Inter', 'Roboto', 'Helvetica', sans-serif",
                          }}
                        >
                          {currentPartner.description}
                        </p>

                        <a
                          href={currentPartner.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block"
                        >
                          <motion.button
                            className={`mt-4 sm:mt-6 px-4 sm:px-6 py-2 sm:py-2.5 text-sm sm:text-base font-semibold text-[#ffffff] bg-gradient-to-r ${currentPartner.color} rounded-md shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-102 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2`}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                              fontFamily:
                                "'Inter', 'Roboto', 'Helvetica', sans-serif",
                            }}
                            aria-label={`Learn more about ${currentPartner.name}`}
                          >
                            Learn More
                            <svg
                              className="inline w-3 sm:w-4 h-3 sm:h-4 ml-1.5 sm:ml-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                              />
                            </svg>
                          </motion.button>
                        </a>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={nextSlide}
            className="absolute z-20 hidden p-2 sm:p-3 text-[#ffffff] transition-all -translate-y-1/2 rounded-full sm:block bg-[#000000]/20 backdrop-blur-sm right-2 sm:right-4 top-1/2 hover:bg-[#00609a] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
            aria-label="Next partner"
          >
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        <div className="relative z-10 flex flex-col items-center mt-6 sm:mt-8">
          <div className="flex justify-center space-x-2 sm:space-x-3">
            {partners.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`relative overflow-hidden rounded-full transition-all duration-200 ${
                  index === currentIndex
                    ? "w-6 sm:w-8 h-1.5 sm:h-2 bg-gradient-to-r from-[#00609a] to-[#004a76]"
                    : "w-1.5 sm:w-2 h-1.5 sm:h-2 bg-gray-300 hover:bg-gray-400"
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label={`Go to partner ${index + 1}`}
              >
                {index === currentIndex && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-[#ffffff]/30"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          <motion.div
            className="flex items-center space-x-1.5 sm:space-x-2 text-xs sm:text-sm text-[#000000]/80 sm:hidden mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif" }}
          >
            <svg
              className="w-3 h-3 sm:w-4 sm:h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16l-4-4m0 0l4-4m-4 4h18"
              />
            </svg>
            <span>Swipe to explore</span>
            <svg
              className="w-3 h-3 sm:w-4 sm:h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-[#ffffff] to-transparent" />
    </div>
  );
};

export default TrustedPartners;
