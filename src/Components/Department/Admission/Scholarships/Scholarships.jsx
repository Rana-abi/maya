import React from "react";
import { motion } from "framer-motion";

// Error Boundary Component
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught an error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="mx-auto max-w-[95%] sm:max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-center text-[#000000]/80"
          style={{ fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif"' }}
        >
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#00609a] mb-4">
            Something Went Wrong
          </h2>
          <p className="text-sm sm:text-base md:text-lg">
            Please try refreshing the page or{" "}
            <a
              href="/contact"
              className="text-[#00609a] hover:underline focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
            >
              contact support
            </a>
            .
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

const Scholarships = () => {
  const [openStates, setOpenStates] = React.useState(Array(3).fill(false));

  const toggleDetails = (index) => {
    setOpenStates((prev) =>
      prev.map((state, i) => (i === index ? !state : state))
    );
  };

  const contentSections = [
    {
      title: "Scholarship Overview",
      content: (
        <div className="space-y-4">
          <p className="text-sm sm:text-base text-[#000000]/80">
            MAYA British College is committed to recognizing and rewarding
            academic excellence through a variety of scholarship opportunities.
            Scholarships are awarded based on performance in the
            college-conducted Scholarship Exam, designed to assess candidates'
            potential and dedication. This exam is a key step for students
            aspiring to reduce their tuition costs and pursue their educational
            goals with us.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80">
            The Scholarship Exam is open throughout the year, aligning with each
            intake, allowing flexibility for candidates to apply at their
            convenience. Additionally, students who have completed NEB or
            A-Level with an outstanding CGPA between 3.7 and 4.0 are eligible
            for significant scholarships, reflecting our dedication to
            supporting high achievers.
          </p>
        </div>
      ),
    },
    {
      title: "Scholarship Tiers",
      content: (
        <div className="space-y-4">
          <p className="text-sm sm:text-base text-[#000000]/80">
            The following scholarship tiers are available based on the
            Scholarship Exam results, with a limited number of awards per
            category:
          </p>
          <table className="w-full mt-4 border-collapse">
            <thead>
              <tr className="bg-[#00609a] text-[#ffffff]">
                <th className="p-2 sm:p-3 text-sm sm:text-base font-semibold border border-[#00609a]/20">
                  Scholarship Percentage
                </th>
                <th className="p-2 sm:p-3 text-sm sm:text-base font-semibold border border-[#00609a]/20">
                  Number of Recipients
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                { percentage: "100%", recipients: 5 },
                { percentage: "90%", recipients: 5 },
                { percentage: "80%", recipients: 5 },
                { percentage: "70%", recipients: 5 },
              ].map((row, index) => (
                <tr
                  key={index}
                  className={index % 2 === 0 ? "bg-[#ffffff]" : "bg-[#f7fafc]"}
                >
                  <td className="p-2 sm:p-3 text-sm sm:text-base text-[#000000]/80 text-center border border-[#00609a]/20">
                    {row.percentage}
                  </td>
                  <td className="p-2 sm:p-3 text-sm sm:text-base text-[#000000]/80 text-center border border-[#00609a]/20">
                    {row.recipients}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm sm:text-base text-[#000000]/80">
            These scholarships are competitive and awarded to the top performers
            in the exam, ensuring a fair and merit-based selection process.
          </p>
        </div>
      ),
    },
    {
      title: "Eligibility and Application",
      content: (
        <div className="space-y-4">
          <p className="text-sm sm:text-base text-[#000000]/80">
            To apply for a scholarship, candidates must register for and attend
            the Scholarship Exam conducted by MAYA British College. The exam
            dates are scheduled throughout the year to accommodate various
            intakes, and interested students are encouraged to consult with the
            college administration for the next available session.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80">
            Special consideration is given to students who have excelled in
            their NEB or A-Level examinations, achieving a CGPA of 3.7 to 4.0.
            These high achievers can receive substantial scholarships, subject
            to review by the college’s scholarship committee. For further
            details or to schedule an exam, please{" "}
            <a
              href="/administration/admissions"
              className="text-[#00609a] hover:underline focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
            >
              contact our admissions office
            </a>
            .
          </p>
        </div>
      ),
    },
  ];

  return (
    <ErrorBoundary>
      <section className="bg-[#ffffff] py-8 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-[95%] sm:max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="border border-[#000000]/10 rounded-lg p-4 sm:p-6 md:p-8 bg-[#ffffff] shadow-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* MAYA Logo */}
            <motion.div
              className="flex justify-start mb-4 sm:mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <img
                src="/uclanlogo.png"
                alt="University of Central Lancashire (UCLan) Logo"
                className="max-w-[150px] sm:max-w-[200px] h-16 sm:h-auto object-contain"
                loading="lazy"
                onError={(e) =>
                  (e.target.src = "https://via.placeholder.com/150")
                }
              />
            </motion.div>

            {/* Introduction Section */}
            <motion.div
              className="mb-4 sm:mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2
                className="text-base sm:text-lg md:text-xl font-semibold text-[#00609a] mb-3 sm:mb-4"
                style={{
                  fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif"',
                }}
              >
                Welcome to Our Scholarship Program
              </h2>
              <div className="border border-[#00609a]/20 rounded-lg p-4 sm:p-6">
                <p
                  className="text-sm sm:text-base text-[#000000]/80 leading-relaxed"
                  style={{
                    fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif"',
                  }}
                >
                  At MAYA British College, we believe in empowering students by
                  providing financial support to help them achieve their
                  academic dreams. Our scholarship program is designed to reward
                  merit, encourage excellence, and open doors to quality
                  education for deserving candidates. Whether through
                  competitive exams or exceptional academic records, we are
                  dedicated to making education accessible and affordable.
                </p>
              </div>
            </motion.div>

            {/* Scholarship Information */}
            <motion.div
              className="mb-4 sm:mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2
                className="text-base sm:text-lg md:text-xl font-semibold text-[#00609a] mb-3 sm:mb-4"
                style={{
                  fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif"',
                }}
              >
                Scholarship Information
              </h2>
              <div className="border border-[#00609a]/20 rounded-lg p-4 sm:p-6">
                {contentSections.map((item, index) => (
                  <motion.details
                    key={index}
                    className="mb-2 group"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    onToggle={() => toggleDetails(index)}
                  >
                    <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
                      <span
                        style={{
                          fontFamily:
                            '"Inter", "Roboto", "Helvetica", sans-serif"',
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
                          '"Inter", "Roboto", "Helvetica", sans-serif"',
                      }}
                    >
                      {item.content}
                    </div>
                  </motion.details>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </ErrorBoundary>
  );
};

export default Scholarships;
