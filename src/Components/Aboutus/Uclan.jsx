import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          className="p-8 text-center text-[#000000]/80"
          style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'" }}
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#00609a] mb-4">
            Something went wrong.
          </h2>
          <p className="mb-4 text-sm sm:text-base">
            Please try refreshing the page.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 text-sm sm:text-base text-[#ffffff] bg-[#00609a] rounded-md hover:bg-[#004a76] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
            style={{
              fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
            }}
          >
            Refresh Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const Uclan = () => {
  const [stats, setStats] = useState({
    yearsHistory: 0,
    students: 0,
    countries: 0,
    worldRanking: 0,
    professors: 0,
    researchStaff: 0,
    researchStudents: 0,
    offshoreStudents: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [openStates, setOpenStates] = useState([
    false,
    false,
    false,
    false,
    false,
    false,
  ]);

  const toggleDetails = (index) => {
    setOpenStates((prev) =>
      prev.map((state, i) => (i === index ? !state : state))
    );
  };

  useEffect(() => {
    const targetStats = {
      yearsHistory: 190,
      students: 38000,
      countries: 100,
      worldRanking: 3.7,
      professors: 98,
      researchStaff: 600,
      researchStudents: 763,
      offshoreStudents: 3000,
    };
    const duration = 4000;
    let startTime;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      setStats({
        yearsHistory: Math.floor(progress * targetStats.yearsHistory),
        students: Math.floor(progress * targetStats.students),
        countries: Math.floor(progress * targetStats.countries),
        worldRanking: Number((progress * targetStats.worldRanking).toFixed(1)),
        professors: Math.floor(progress * targetStats.professors),
        researchStaff: Math.floor(progress * targetStats.researchStaff),
        researchStudents: Math.floor(progress * targetStats.researchStudents),
        offshoreStudents: Math.floor(progress * targetStats.offshoreStudents),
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
      title: "About University of Lancashire",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Founded in 1828 as The Institution for the Diffusion of Useful
            Knowledge, the University of Lancashire (formerly UCLan) is a
            leading public university in Preston, Lancashire, England. It gained
            university status in 1992 and is now the 19th largest in the UK,
            with over {stats.students} students from more than {stats.countries}{" "}
            countries. Ranked in the top 3.7% globally (Center for World
            University Rankings 2022-23), it is renowned for its innovative
            education and strong industry ties with companies like British
            Aerospace and Cisco Systems.
          </p>
        </div>
      ),
    },
    {
      title: "Academic Programs",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            The University of Lancashire offers over 400 undergraduate and 200
            postgraduate programs across 20 academic schools, including
            Engineering, Computing, and Business. At MAYA British College, we
            deliver two UCLan-accredited programs:
          </p>
          <ul className="pl-5 list-disc text-sm sm:text-base text-[#000000]/80 mb-4">
            <li>
              <a
                href="/bcis"
                className="text-[#00609a] font-semibold hover:text-[#004a76] transition-colors"
              >
                BSc (Hons) Business Computing & Information System
              </a>{" "}
              – Focuses on computing, cybersecurity, and AI, preparing students
              for tech-driven careers.
            </li>
            <li>
              <a
                href="/cyber-security"
                className="text-[#00609a] font-semibold hover:text-[#004a76] transition-colors"
              >
                BSc (Hons) Cyber Security & Networking
              </a>{" "}
              – Equips students with skills to combat cyber threats and secure
              networks.
            </li>
          </ul>
          <p className="text-sm sm:text-base text-[#000000]/80">
            These programs combine UCLan’s rigorous standards with MBC’s
            practical, industry-aligned teaching in Kathmandu.
          </p>
        </div>
      ),
    },
    {
      title: "Research and Innovation",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80">
            With {stats.professors} professors, over {stats.researchStaff}{" "}
            research staff, and {stats.researchStudents} research students, the
            University of Lancashire is a hub for innovation. Research spans
            nanotechnology, health informatics, and sustainable energy. MBC
            students benefit from access to UCLan’s digital resources and
            research opportunities, enhancing their learning with cutting-edge
            insights.
          </p>
        </div>
      ),
    },
    {
      title: "Student Life",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80">
            The University of Lancashire offers a vibrant student life with over
            100 clubs and societies, world-class facilities like the Sir Tom
            Finney Sports Centre, and a supportive campus in Preston. MBC
            students experience a similar community-focused environment in
            Kathmandu, with access to UCLan’s online resources and international
            student networks.
          </p>
        </div>
      ),
    },
    {
      title: "Global Impact",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80">
            The University of Lancashire enrolls over {stats.offshoreStudents}{" "}
            offshore students across countries like China, Greece, and India,
            with partnerships at 125 institutions worldwide. The MBC-UCLan
            partnership extends this global reach to Nepal, offering
            UK-accredited degrees and pathways to study at UCLan’s UK or Cyprus
            campuses, fostering global career opportunities.
          </p>
        </div>
      ),
    },
    {
      title: "MBC-UCLan Partnership",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80">
            Since 2019, MAYA British College has partnered with the University
            of Lancashire to deliver world-class education in Nepal. This
            collaboration combines MBC’s industry-focused approach with UCLan’s
            190+ years of academic excellence, offering programs like BSc (Hons)
            Business Computing & Information System and BSc (Hons) Cyber
            Security & Networking. Students gain globally recognized degrees,
            access to UCLan’s resources, and pathways to international study and
            careers.
          </p>
        </div>
      ),
    },
  ];

  return (
    <ErrorBoundary>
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
                src="/uclan.webp"
                alt="University of Lancashire Campus"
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
                  <motion.img
                    src="/uclanlogo.png"
                    alt="UCLan Logo"
                    className="object-contain h-12 mb-4 sm:h-16"
                    loading="lazy"
                    onError={(e) =>
                      (e.target.src = "https://via.placeholder.com/150")
                    }
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  />
                  <motion.h1
                    className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-tight text-[#ffffff]"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                  >
                    University of Lancashire & MAYA British College
                  </motion.h1>
                  <motion.p
                    className="mt-2 sm:mt-3 text-base sm:text-lg md:text-xl lg:text-2xl font-medium leading-relaxed text-[#ffffff]/90"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                  >
                    A Global Partnership for Excellence in Education
                  </motion.p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="border border-[#000000]/10 rounded-lg p-4 sm:p-6 md:p-8 bg-[#ffffff] shadow-md mt-6 sm:mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <motion.div
                className="mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                <img
                  src="/logo1.png"
                  alt="MAYA College Logo"
                  className="object-contain h-16 sm:h-20"
                  loading="lazy"
                  onError={(e) =>
                    (e.target.src = "https://via.placeholder.com/150")
                  }
                />
              </motion.div>

              <motion.div
                className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-2 md:grid-cols-4 sm:mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                {[
                  {
                    value: stats.yearsHistory,
                    label: "Years of History",
                    suffix: "+",
                  },
                  { value: stats.students, label: "Students", suffix: "+" },
                  { value: stats.countries, label: "Countries", suffix: "+" },
                  {
                    value: stats.worldRanking,
                    label: "World Ranking",
                    prefix: "Top ",
                    suffix: "%",
                  },
                  { value: stats.professors, label: "Professors" },
                  { value: stats.researchStaff, label: "Research Staff" },
                  { value: stats.researchStudents, label: "Research Students" },
                  {
                    value: stats.offshoreStudents,
                    label: "Offshore Students",
                    suffix: "+",
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    className="p-4 rounded-lg shadow-md bg-[#00609a]/10 hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
                    tabIndex={0}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.9 + idx * 0.1 }}
                  >
                    <p className="text-xl sm:text-2xl font-semibold text-[#00609a]">
                      {item.prefix || ""}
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
                transition={{ duration: 0.5, delay: 1.8 }}
              >
                <img
                  src="/PhotoofMayaCollege.webp"
                  alt="MAYA British College Campus"
                  className="w-full h-auto max-h-[600px] object-cover rounded-lg"
                  loading="lazy"
                  onError={(e) =>
                    (e.target.src = "https://via.placeholder.com/300")
                  }
                />
              </motion.div>

              <motion.div
                className="mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.9 }}
              >
                <h2
                  className="text-base sm:text-lg md:text-xl font-semibold text-[#00609a] mb-3 sm:mb-4"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  Our Partnership with University of Lancashire
                </h2>
                <div className="border border-[#00609a]/20 rounded-lg p-4 sm:p-6">
                  {contentSections.map((item, index) => (
                    <motion.details
                      key={index}
                      className="mb-2 group"
                      aria-label={`Section: ${item.title}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 2.0 + index * 0.1 }}
                      onToggle={() => toggleDetails(index)}
                    >
                      <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
                        <span
                          style={{
                            fontFamily:
                              "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                          }}
                        >
                          {item.title}
                        </span>
                        <motion.span
                          className="text-xs sm:text-sm"
                          animate={{ rotate: openStates[index] ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          ▼
                        </motion.span>
                      </summary>
                      <div
                        className="p-4 text-sm sm:text-base text-[#000000]/80"
                        style={{
                          fontFamily:
                            "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                        }}
                      >
                        {item.content}
                      </div>
                    </motion.details>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 2.6 }}
              >
                <a
                  href="https://www.lancashire.ac.uk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 text-sm sm:text-base text-[#ffffff] bg-[#00609a] rounded-md hover:bg-[#004a76] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                  aria-label="Discover more about University of Lancashire"
                >
                  Discover More
                  <span className="ml-2">→</span>
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </ErrorBoundary>
  );
};

export default Uclan;
