import { useRef, useState } from "react";
import { motion } from "framer-motion";

const Video = () => {
  const videoRef = useRef(null);
  const [videoError, setVideoError] = useState(false);
  const videoSrc = "/UCLAN.mp4";
  const fallbackImage = "/PhotoofUCLan.jpg";

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 4;
      videoRef.current.play().catch((error) => {
        console.log("Video play failed:", error);
        setVideoError(true);
      });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[86vh] max-h-[900px] bg-[#000000] overflow-hidden">
      {}
      {videoError ? (
        <img
          src={fallbackImage}
          alt="MAYA British College Campus"
          className="object-cover w-full h-full"
          loading="lazy"
        />
      ) : (
        <video
          ref={videoRef}
          className="object-cover w-full h-full"
          autoPlay
          loop
          muted
          playsInline
          onError={() => setVideoError(true)}
          onLoadedMetadata={handleLoadedMetadata}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}

      {}
      <motion.div
        className="absolute inset-0 flex items-center justify-start px-2 sm:px-4 lg:px-6 bg-[#000000]/40"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.div className="w-full max-w-[95%] sm:max-w-7xl mx-auto space-y-4 sm:space-y-6">
          <motion.div variants={itemVariants} className="mb-2 sm:mb-4">
            <motion.h1
              variants={itemVariants}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-[#ffffff]"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              Study British IT,
            </motion.h1>
            <motion.h2
              variants={itemVariants}
              className="mt-2 sm:mt-3 md:mt-4 text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-tight text-[#ffffff]"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              <span className="bg-[#00609a] px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 rounded-md inline-block shadow-md">
                Graduate in the UK
              </span>
            </motion.h2>
          </motion.div>

          <motion.ul variants={itemVariants} className="space-y-2 sm:space-y-3">
            <motion.li variants={itemVariants} className="flex items-start">
              <div className="flex-shrink-0 p-1 mt-1 mr-1.5 sm:mr-2 bg-[#ffffff] rounded-full">
                <svg
                  className="w-3 sm:w-4 h-3 sm:h-4 text-[#00609a]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <motion.p
                variants={itemVariants}
                className="text-xs sm:text-sm md:text-base lg:text-lg font-medium leading-relaxed text-[#ffffff]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                <span className="font-semibold">The most affordable</span> British Qualifications
              </motion.p>
            </motion.li>
            <motion.li variants={itemVariants} className="flex items-start">
              <div className="flex-shrink-0 p-1 mt-1 mr-1.5 sm:mr-2 bg-[#ffffff] rounded-full">
                <svg
                  className="w-3 sm:w-4 h-3 sm:h-4 text-[#00609a]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <motion.p
                variants={itemVariants}
                className="text-xs sm:text-sm md:text-base lg:text-lg font-medium leading-relaxed text-[#ffffff]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                <span className="font-semibold">
                  Internationally accredited
                </span>{" "}
                programs
              </motion.p>
            </motion.li>
            <motion.li variants={itemVariants} className="flex items-start">
              <div className="flex-shrink-0 p-1 mt-1 mr-1.5 sm:mr-2 bg-[#ffffff] rounded-full">
                <svg
                  className="w-3 sm:w-4 h-3 sm:h-4 text-[#00609a]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <motion.p
                variants={itemVariants}
                className="text-xs sm:text-sm md:text-base lg:text-lg font-medium leading-relaxed text-[#ffffff]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                <span className="font-semibold">Pathway</span> to
                UK/USA/Australia/Canada/Europe/Dubai 
              </motion.p>
            </motion.li>
          </motion.ul>
        </motion.div>
      </motion.div>

      <style jsx>{`
        @media (max-width: 639px) {
          .absolute {
            align-items: flex-end;
            padding-bottom: 1rem;
          }
        }
        @media (min-width: 640px) {
          .absolute {
            align-items: center;
          }
        }
      `}</style>
    </div>
  );
};

export default Video;