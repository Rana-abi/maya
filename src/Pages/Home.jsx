import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../Components/NavBar/Navbar";
import Vedio from "../Components/HomePage/Vedio";
import About from "../Components/HomePage/About";
import UCLanHeroSection from "../Components/HomePage/UCLanHeroSection";
import CoursesSection from "../Components/HomePage/CoursesSection";
import InclusionHero from "../Components/HomePage/InclusionHero";
import Footer from "../Components/Footer/Footer";
import TrustedPartners from "../Components/HomePage/TrustedPartners";
import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";

const Popup = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center mt-12 bg-black/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className="relative bg-white rounded-lg shadow-xl p-4 sm:p-6 max-w-[90%] sm:max-w-lg md:max-w-xl lg:max-w-2xl"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <img
            src="/popup.jpg"
            alt="BCIS Popup"
            className="w-full h-auto max-h-[65vh] object-contain rounded-md"
            loading="lazy"
          />

          <button
            onClick={onClose}
            className="absolute top-2 right-2 p-1 sm:p-2 bg-[#00609a] text-white rounded-full hover:bg-[#004c7a] transition-colors"
            aria-label="Close popup"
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const Home = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem("hasSeenPopup");

    if (!hasSeenPopup) {
      setIsPopupOpen(true);
      sessionStorage.setItem("hasSeenPopup", "true");
    }
  }, []);

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  return (
    <div>
      {/* <Popup isOpen={isPopupOpen} onClose={handleClosePopup} /> */}

      <MaintenanceAlert />
      <Navbar />
      <Vedio />
      <About />
      <CoursesSection />
      <UCLanHeroSection />
      <InclusionHero />
      <TrustedPartners />
      <Footer />
    </div>
  );
};

export default Home;
