import React from "react";

const Whymbc = () => {

  const testimonials = [
    {
      name: "Niscal Aryal",
      course: "BSc (Hons) Cyber Security & Networking",
      image: "/Nischal.jpg",
      testimonial: "MAYA College provided me with hands-on training and career guidance that landed me a job at a multinational company. The faculty's support was exceptional.",
      rating: 5
    },
    {
      name: "Abishek Shahi", 
      course: "Level 4 Diploma in Computing",
      image: "/Abishek.jpg",
      testimonial: "The student-focused environment helped me excel academically and transfer credits to a UK university. I'm grateful for the workshops and seminars.",
      rating: 5
    }
  ];

  const strengths = [
    "100% employment rate for all MAYA British College graduates.",
    "Student-focused learning environment tailored to individual needs.",
    "Fair and supportive evaluation methods designed for student success.",
    "Faculty with extensive experience delivering UK bachelor’s programs.",
    "Successful credit transfers to universities in the UK, Canada, Australia, Germany, USA, and beyond.",
    "Graduates employed at prestigious organizations, including government, multinational companies, and the United Nations.",
    "Comprehensive career advisory services to guide educational and professional goals.",
    "Regular seminars and workshops to support career development.",
    "The only institute in Nepal attracting students from Portugal, Australia, USA, Dubai, and Nepal.",
    "Students consistently achieve global and regional high achiever positions.",
    "Bachelor’s programs accredited by the British Computer Society (BCS).",
  ];

  return (
    <section className="bg-[#ffffff] py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-[95%] sm:max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="border border-[#000000]/10 rounded-lg p-4 sm:p-6 md:p-8 bg-[#ffffff] shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Introductory Message */}
          <motion.div
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h1
              className="text-lg sm:text-xl md:text-2xl font-semibold text-[#00609a] mb-4 text-center sm:text-left"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              Why Choose MAYA British College?
            </h1>
            <p
              className="text-sm sm:text-base md:text-lg text-[#000000]/80 leading-relaxed"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              MAYA British College stands out as a premier institution in Nepal,
              offering world-class education in computing, cybersecurity, and
              data science. Our commitment to excellence, global partnerships,
              and student success makes us the ideal choice for your academic
              and professional journey.
            </p>
          </motion.div>

          {/* Our Strengths */}
          <motion.div
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h2
              className="text-base sm:text-lg md:text-xl font-semibold text-[#00609a] mb-3 sm:mb-4"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              Our Strengths
            </h2>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
              {strengths.map((strength, itemIndex) => (
                <motion.li
                  key={itemIndex}
                  className="flex items-start text-sm sm:text-base text-[#000000]/80 leading-relaxed"
                  initial={{ opacity: "0", x: "10" }}
                  animate={{ opacity: "1", x: "0" }}
                  transition={{
                    duration: "0.4",
                    delay: 0.4 + itemIndex * 0.05,
                  }}
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  <span className="mr-2 text-base text-green-600 sm:text-lg">
                    ✔
                  </span>
                  {strength}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Student Testimonials */}
          <motion.div
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <h2
              className="text-base sm:text-lg md:text-xl font-semibold text-[#00609a] mb-6 text-center"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              What Our Students Say
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  className="bg-[#ffffff] border border-[#00609a]/20 rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.6 + index * 0.1,
                    type: "spring",
                    stiffness: 100 
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    transition: { duration: 0.2 }
                  }}
                >
                  {/* Header with avatar and name */}
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.image}
                      alt={`${testimonial.name} profile picture`}
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-[#00609a]/20 mr-4"
                      onError={(e) => {
                        e.target.src = "/default-avatar.png";
                      }}
                    />
                    <div>
                      <h3 
                        className="font-semibold text-[#00609a] text-base sm:text-lg"
                        style={{
                          fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                        }}
                      >
                        {testimonial.name}
                      </h3>
                      <p 
                        className="text-sm text-[#000000]/70"
                        style={{
                          fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                        }}
                      >
                        {testimonial.course}
                      </p>
                    </div>
                  </div>

                  {/* Rating stars */}
                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-lg text-yellow-400">★</span>
                    ))}
                  </div>

                  {/* Testimonial text */}
                  <blockquote 
                    className="text-sm sm:text-base text-[#000000]/80 leading-relaxed italic"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    "{testimonial.testimonial}"
                  </blockquote>

                  {/* Quote decoration */}
                  <div className="flex justify-end mt-3">
                    <span className="text-[#00609a]/30 text-4xl leading-none">"</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Whymbc;