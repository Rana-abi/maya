// src/components/Image.jsx
import React from "react";
import { motion } from "framer-motion";

const Image = ({ src, index, alt = `Image ${index + 1}` }) => {
  return (
    <motion.div
      className="relative w-full max-w-xs mx-auto sm:max-w-sm md:max-w-md aspect-[3/2] bg-white/20 backdrop-blur-md rounded-xl shadow-xl overflow-hidden border border-gray-200/50 hover:border-blue-400 transition-all duration-300"
      initial={{ opacity: 0, y: 30, rotateX: -15 }} // Start slightly tilted and lifted
      animate={{ opacity: 1, y: 0, rotateX: 0 }} // Animate to flat position
      whileHover={{
        scale: 1.1, // Enlarge slightly
        rotateY: 20, // 3D tilt on Y-axis
        rotateX: 10, // 3D tilt on X-axis
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)", // Deeper shadow
        zIndex: 10, // Bring to front
      }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      style={{ perspective: "2000px" }} // Enhanced 3D perspective
      aria-label={alt}
    >
      <img
        src={src}
        alt={alt}
        className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
        loading="lazy"
        onError={(e) => (e.target.src = "https://via.placeholder.com/200x300")}
      />
      <motion.div
        className="absolute inset-0 flex items-end p-4 transition-opacity duration-300 opacity-0 bg-gradient-to-t from-black/50 to-transparent hover:opacity-100"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 0.8 }}
        whileHover={{ opacity: 1 }}
      ></motion.div>
    </motion.div>
  );
};

export default Image;
