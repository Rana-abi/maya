import React from "react";
import { motion } from "framer-motion";

const MessageFromCEO = ({ content }) => {
  return (
    <motion.div
      className="max-w-[100%] sm:max-w-5xl mx-auto py-4 sm:py-6 lg:py-8 px-2 sm:px-4 lg:px-6 bg-white bg-opacity-90 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="p-3 transition-all duration-300 bg-white border rounded-lg shadow-md sm:p-4 lg:p-6 border-gray-300/50 bg-opacity-95 hover:bg-opacity-100"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {/* Introductory Header */}
        <motion.div
          className="mb-3 sm:mb-4 lg:mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h1
            className="mb-4 text-2xl font-bold text-[#00609a] tracking-wide hover:text-opacity-90 transition-colors duration-200"
            style={{
              fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
            }}
          >
            {content.header}
          </h1>
        </motion.div>

        {/* Logo */}
        <motion.div
          className="flex justify-start mb-3 ml-3 sm:mb-4 lg:mb-6 sm:ml-4 lg:ml-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <img
            src={content.logoSrc}
            alt={content.logoAlt}
            className="object-contain h-16 transition-transform duration-300 sm:h-36"
            loading="lazy"
            onError={(e) => (e.target.src = "https://via.placeholder.com/150")}
          />
        </motion.div>

        {/* CEO Message and Image */}
        <motion.div
          className="mb-3 sm:mb-4 lg:mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="flex flex-col items-start gap-6 md:flex-row">
            <div className="flex-1">
              {content.introMessage.map((paragraph, index) => (
                <p
                  key={index}
                  className="mb-4 text-lg text-[#000000]/80 leading-relaxed hover:text-opacity-90 transition-colors duration-200"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  {paragraph}
                </p>
              ))}
              <p
                className="text-lg font-semibold text-[#000000]/80 hover:text-opacity-90 transition-colors duration-200"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
              >
                {content.chairman.name}
                <br />
                {content.chairman.title}
              </p>
            </div>
            <motion.img
              src={content.chairman.imageSrc}
              alt={content.chairman.name}
              className="object-cover w-48 h-48 transition-all duration-300 rounded-full shadow-md md:w-64 md:h-64 hover:shadow-lg"
              loading="lazy"
              onError={(e) =>
                (e.target.src = "https://via.placeholder.com/150")
              }
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
            />
          </div>
        </motion.div>

        {/* Our Vision */}
        <motion.div
          className="mb-3 sm:mb-4 lg:mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h2
            className="mb-4 text-xl font-semibold text-[#00609a] tracking-wide hover:text-opacity-90 transition-colors duration-200"
            style={{
              fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
            }}
          >
            Our Vision
          </h2>
          <div className="border border-[#00609a]/50 p-3 sm:p-4 lg:p-6 rounded-lg bg-gray-50 hover:bg-gray-100 transition-all duration-300">
            {content.visionContent.map((item, index) => (
              <details
                key={index}
                className="mb-2"
                aria-label={`Vision detail: ${item.question}`}
              >
                <summary
                  className="px-4 py-2 text-lg font-semibold text-[#00609a] transition-colors bg-gray-100 rounded cursor-pointer hover:bg-gray-200 hover:text-opacity-90 transition-all duration-200"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  {item.question}
                </summary>
                <div className="p-3 transition-all duration-200 bg-white rounded-md shadow-sm sm:p-4 lg:p-6 hover:shadow-md">
                  <div
                    className="text-[#000000]/80 leading-relaxed hover:text-opacity-90 transition-colors duration-200"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    {item.answer}
                  </div>
                </div>
              </details>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default MessageFromCEO;
