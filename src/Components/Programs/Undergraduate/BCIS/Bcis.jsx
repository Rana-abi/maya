import { motion } from "framer-motion";

const Bcis = ({
  mainTitle = "BSc (Hons) Business, Computing & Information Systems",
  subTitle = "Specialization in Computing, Data Science & AI",
  imageSrc = "/Graduation.avif",
  altText = "BSc (Hons) Business, Computing & Information Systems",
}) => {
  return (
    <div className="relative w-full bg-[#000000]">
      <motion.div
        className="relative w-full h-[200px] sm:h-[250px] md:h-[300px] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <img
          src={imageSrc}
          alt={altText}
          className="object-cover w-full h-full opacity-40"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#00609a]/80 to-transparent" />
        <motion.div
          className="absolute inset-0 flex items-center justify-start"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="mx-auto max-w-[95%] sm:max-w-7xl px-2 sm:px-4 lg:px-6 text-left">
            <motion.h1
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-tight text-[#ffffff]"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              {mainTitle}
            </motion.h1>
            {subTitle && (
              <motion.h3
                className="mt-2 sm:mt-3 text-base sm:text-lg md:text-xl lg:text-2xl font-medium leading-relaxed text-[#ffffff]/90"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.4 }}
              >
                {subTitle}
              </motion.h3>
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Bcis;
