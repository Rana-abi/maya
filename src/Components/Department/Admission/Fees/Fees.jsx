import React, { useState } from "react";
import { motion } from "framer-motion";

const Fees = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading completion
  setTimeout(() => setIsLoading(false), 100);

  const contentSections = [
    {
      title: "Understanding Our Fees",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            At MAYA British College, our fee structure is designed to be
            transparent and affordable, ensuring access to quality education.
            Fees cover tuition, access to learning resources, and campus
            facilities for programs like BSc (Hons) degrees and Level 4/5
            Diplomas in Computing. Detailed breakdowns are available in the fee
            structure document.
          </p>
        </div>
      ),
    },
    {
      title: "Scholarship Opportunities",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            We offer a range of scholarships based on academic merit, financial
            need, and extracurricular achievements. Scholarships reduce
            financial barriers for deserving students. Contact our Admission
            Team to explore eligibility and application processes.
          </p>
        </div>
      ),
    },
    {
      title: "Payment Options",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            MAYA British College provides flexible payment plans, including
            installment options, to ease financial planning. Payments can be
            made via bank transfer, online portals, or in-person at our campus.
            For personalized payment plans, reach out to the Admission Team for
            guidance.
          </p>
        </div>
      ),
    },
  ];

  return (
    <section className="bg-[#ffffff] py-6 sm:py-8 lg:py-12">
      <div className="mx-auto max-w-[95%] sm:max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          onAnimationComplete={() => setIsLoading(false)}
        >
          {isLoading && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div
                className="text-base sm:text-lg text-[#ffffff] animate-pulse"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
              >
                Loading...
              </div>
            </motion.div>
          )}

          {/* Main Content */}
          <motion.div
            className="border border-[#000000]/10 rounded-lg p-4 sm:p-6 md:p-8 bg-[#ffffff] shadow-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Content Sections */}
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
                Explore Our Fee Structure
              </h2>
              <div className="border border-[#00609a]/20 rounded-lg p-4 sm:p-6">
                {contentSections.map((item, index) => (
                  <motion.div
                    key={index}
                    className="mb-4 last:mb-0"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  >
                    <h3
                      className="text-sm sm:text-base font-semibold text-[#00609a] mb-2"
                      style={{
                        fontFamily:
                          "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                      }}
                    >
                      {item.title}
                    </h3>
                    {item.content}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* PDF Viewer */}
            <motion.div
              className="mb-4 sm:mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <h3
                className="text-base sm:text-lg md:text-xl font-semibold text-[#00609a] mb-3 sm:mb-4"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
              >
                Fee Structure Document
              </h3>
              <iframe
                src="/fees.pdf"
                width="100%"
                height="500px"
                allowFullScreen={true}
                frameBorder="0"
                title="Fee Structure PDF"
                className="rounded-lg"
              ></iframe>
              <p
                className="mt-2 text-sm sm:text-base text-[#000000]/80 text-center"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
              >
                For further details, contact the Admission Team.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Fees;
