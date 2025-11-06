import { motion } from "framer-motion";

const About = () => {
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
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const imageVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
    hover: {
      scale: 1.05,
      zIndex: 10,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <section className="py-8 sm:py-12 lg:py-16 overflow-hidden bg-[#ffffff]">
      <div className="mx-auto max-w-[95%] sm:max-w-7xl px-2 sm:px-4 lg:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16"
        >
          <motion.div
            variants={itemVariants}
            className="space-y-4 sm:space-y-6"
          >
            <motion.h2
              variants={itemVariants}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-[#000000]"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              <motion.span
                initial={{ color: "#00609a" }}
                whileInView={{
                  color: ["#00609a", "#004a76", "#00609a"],
                  transition: { duration: 3, repeat: Infinity },
                }}
                className="inline-block"
              >
                Progress
              </motion.span>{" "}
              With
              <br />
              <span className="text-[#00609a]">MAYA British College</span>
            </motion.h2>

            <motion.div
              variants={itemVariants}
              className="h-1 w-16 sm:w-20 bg-gradient-to-r from-[#00609a] to-[#004a76] origin-left"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            />

            <motion.div
              variants={itemVariants}
              className="space-y-4 sm:space-y-6"
            >
              <p
                className="text-sm sm:text-base md:text-lg leading-relaxed text-[#000000]/80 border-l-4 border-[#00609a] pl-3 sm:pl-4 italic"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                MAYA British College is dedicated to transforming higher
                education in Nepal by providing internationally recognized and
                industry relevant qualification.
              </p>

              <p
                className="text-sm sm:text-base md:text-lg leading-relaxed text-[#000000]/80"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                In academic partnership with the University of Central
                Lancashire (UCLan), UK, MAYA British College is redefining the
                academic landscape with a bold vision—bridging the gap between
                academic learning and real-world industry demands.
              </p>

              <p
                className="text-sm sm:text-base md:text-lg leading-relaxed text-[#000000]/80"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                The college's commitment to academic excellence is reflected in
                its inclusive, affordable approach that delivers international
                standards while embracing core local values.
              </p>
            </motion.div>
          </motion.div>

          <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
            <motion.div
              variants={imageVariants}
              whileHover="hover"
              className="relative h-48 overflow-hidden rounded-lg shadow-lg sm:h-64 md:h-72 lg:h-80 xl:h-96 group"
            >
              <img
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                src="/PhotoofMayaCollege.webp"
                alt="MAYA British College Campus"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              <span
                className="absolute text-sm sm:text-base md:text-lg font-medium text-[#ffffff] bottom-3 sm:bottom-4 left-3 sm:left-4 text-shadow"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                MAYA Campus
              </span>
              <div className="absolute inset-0 border-2 sm:border-4 border-transparent group-hover:border-[#00609a]/50 transition-all duration-300 pointer-events-none"></div>
            </motion.div>

            <motion.div
              variants={imageVariants}
              whileHover="hover"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="relative h-48 mt-6 overflow-hidden rounded-lg shadow-lg sm:h-64 md:h-72 lg:h-80 xl:h-96 sm:mt-8 lg:mt-12 group"
            >
              <img
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                src="/PhotoofUCLan.jpg"
                alt="University of Central Lancashire"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              <span
                className="absolute text-sm sm:text-base md:text-lg font-medium text-[#ffffff] bottom-3 sm:bottom-4 left-3 sm:left-4 text-shadow"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                UCLan UK
              </span>
              <div className="absolute inset-0 border-2 sm:border-4 border-transparent group-hover:border-[#00609a]/50 transition-all duration-300 pointer-events-none"></div>
            </motion.div>

            {}
            <div className="absolute -z-10 -right-6 sm:-right-10 -top-6 sm:-top-10 w-24 sm:w-32 h-24 sm:h-32 rounded-full bg-[#00609a]/10 blur-xl animate-pulse"></div>
            <div className="absolute -z-10 -left-6 sm:-left-10 -bottom-6 sm:-bottom-10 w-32 sm:w-40 h-32 sm:h-40 rounded-full bg-[#00609a]/10 blur-xl animate-pulse"></div>

            {}
            <div className="absolute top-0 left-0 w-12 sm:w-16 h-12 sm:h-16 border-t-2 sm:border-t-4 border-l-2 sm:border-l-4 border-[#00609a] opacity-30"></div>
            <div className="absolute bottom-0 right-0 w-12 sm:w-16 h-12 sm:h-16 border-b-2 sm:border-b-4 border-r-2 sm:border-r-4 border-[#00609a] opacity-30"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
