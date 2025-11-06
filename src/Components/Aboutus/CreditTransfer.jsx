import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const CreditTransfer = () => {
  const [stats, setStats] = useState({
    universityPartners: 0,
    countries: 0,
    studentsServed: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const targetStats = {
      universityPartners: 70,
      countries: 50,
      studentsServed: 100000,
    };
    const duration = 4000;
    let startTime;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      setStats({
        universityPartners: Math.floor(
          progress * targetStats.universityPartners
        ),
        countries: Math.floor(progress * targetStats.countries),
        studentsServed: Math.floor(progress * targetStats.studentsServed),
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsLoading(false);
      }
    };

    requestAnimationFrame(animate);

    return () => setIsLoading(false);
  }, []);

  const contentSections = [
    {
      title: "What is Credit Transfer?",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Credit transfer allows students to carry academic credits earned at
            MAYA British College to other institutions, enabling seamless
            progression to undergraduate or postgraduate programs at partner
            universities. Students can transfer credits in any year of their
            studies or, upon completing their course at MAYA British College,
            attend convocation at partner universities like the University of
            Central Lancashire (UCLan) or the University of Greenwich.
          </p>
        </div>
      ),
    },
    {
      title: "Benefits of Credit Transfer",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            With access to over 70 university partners across 50+ countries,
            credit transfer offers flexibility and global opportunities.
            Students can save time and costs by transferring credits to complete
            degrees abroad, gain international exposure, and enhance career
            prospects with globally recognized qualifications. MAYA British
            College’s programs, accredited by NCC Education and UCLan, ensure
            credits are widely accepted.
          </p>
        </div>
      ),
    },
    {
      title: "How It Works",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Students enrolled in programs like the Level 4/5 Diploma in
            Computing or BSc (Hons) degrees at MAYA British College can apply
            for credit transfer to partner universities. Credits are evaluated
            based on program equivalence, and students may transfer to years 1,
            2, or 3 of a degree or attend convocation after course completion.
            Contact our academic advisors to start the process and explore
            pathways to top universities in the UK, Canada, USA, Australia, and
            beyond.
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

          <motion.div
            className="relative w-full h-[200px] sm:h-[250px] md:h-[300px] overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/flag.jpg"
              alt="Credit Transfer Pathway"
              className="object-cover w-full h-full opacity-40"
              loading="lazy"
              onError={(e) =>
                (e.target.src = "https://via.placeholder.com/680x510")
              }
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
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                >
                  Credit Transfer at MAYA British College
                </motion.h1>
                <motion.p
                  className="mt-2 sm:mt-3 text-base sm:text-lg md:text-xl lg:text-2xl font-medium leading-relaxed text-[#ffffff]/90"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                >
                  Unlock Global Academic Opportunities
                </motion.p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="border border-[#000000]/10 rounded-lg p-4 sm:p-6 md:p-8 bg-[#ffffff] shadow-md mt-6 sm:mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <motion.div
              className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-2 md:grid-cols-3 sm:mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              {[
                {
                  value: stats.universityPartners,
                  label: "University Partners",
                  suffix: "+",
                },
                { value: stats.countries, label: "Countries", suffix: "+" },
                {
                  value: stats.studentsServed,
                  label: "Students Served",
                  suffix: "+",
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  className="p-4 rounded-lg shadow-md bg-[#00609a]/10 hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
                  tabIndex={0}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 + idx * 0.1 }}
                >
                  <p className="text-xl sm:text-2xl font-semibold text-[#00609a]">
                    {item.value}
                    {item.suffix || ""}
                  </p>
                  <p className="text-sm sm:text-base text-[#000000]/80">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="mb-4 sm:mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
            >
              <h2
                className="text-base sm:text-lg md:text-xl font-semibold text-[#00609a] mb-3 sm:mb-4"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
              >
                Explore Credit Transfer Opportunities
              </h2>
              <div className="border border-[#00609a]/20 rounded-lg p-4 sm:p-6">
                {contentSections.map((item, index) => (
                  <motion.div
                    key={index}
                    className="mb-4 last:mb-0"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 1.1 + index * 0.1 }}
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

            <motion.div
              className="mb-4 sm:mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.4 }}
            >
              <h3
                className="text-base sm:text-lg md:text-xl font-semibold text-[#00609a] mb-3 sm:mb-4"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
              >
                Credit Transfer Guide
              </h3>
              <iframe
                src="/credittransfer.pdf"
                width="100%"
                height="500px"
                allowFullScreen={true}
                frameBorder="0"
                title="Credit Transfer Guide PDF"
                className="rounded-lg"
              ></iframe>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CreditTransfer;
