import { motion } from "framer-motion";

const Department = ({
  mainTitle = "",
  subTitle = "",
  imageSrc = "",
  altText = "",
}) => {
  return (
    <section className="relative">
      <motion.div
        className="relative w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.img
          src={imageSrc}
          alt={altText}
          className="object-cover w-full h-[200px] sm:h-[250px] md:h-[300px] opacity-50"
          loading="lazy"
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.5 }}
          transition={{ duration: 1 }}
        />
        <div className="absolute inset-0 flex items-center bg-gradient-to-t from-[#00609a] to-transparent">
          <motion.div
            className="mx-auto max-w-[95%] sm:max-w-7xl px-4 sm:px-6 lg:px-8 text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h1
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#ffffff] leading-tight"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              {mainTitle}
            </h1>
            {subTitle && (
              <motion.h3
                className="mt-2 text-lg sm:text-xl md:text-2xl font-semibold text-[#ffffff] leading-relaxed"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {subTitle}
              </motion.h3>
            )}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Department;
