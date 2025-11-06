import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const PoliciesRegulations = () => {
  const [years, setYears] = useState(0);
  const [courses, setCourses] = useState(0);
  const [partners, setPartners] = useState(0);
  const [openStates, setOpenStates] = useState(Array(6).fill(false));

  const toggleDetails = (index) => {
    setOpenStates((prev) =>
      prev.map((state, i) => (i === index ? !state : state))
    );
  };

  // Number counting animation
  useEffect(() => {
    const animateCount = (setFunction, target, duration) => {
      let start = 0;
      const increment = target / (duration / 50);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setFunction(target);
          clearInterval(timer);
        } else {
          setFunction(Math.ceil(start));
        }
      }, 50);
      return () => clearInterval(timer); // Cleanup on unmount
    };

    animateCount(setYears, 6, 2000); // Years of Excellence: 6
    animateCount(setCourses, 10, 3000); // Courses Offered: 10
    animateCount(setPartners, 20, 4000); // Industry Partners: 20
  }, []);

  const policies = [
    {
      title: "Admission Policy",
      content: (
        <p className="text-sm sm:text-base text-[#000000]/80">
          MAYA College follows a merit-based and inclusive admission policy.
          Applicants must meet the academic requirements specified for each
          program, including a minimum of 50% in high school (10+2 or
          equivalent) for diploma programs or equivalent qualifications for
          degree programs. International students are required to submit proof
          of English proficiency (e.g., IELTS 5.5 or equivalent). All
          applications are reviewed fairly, and admissions decisions are
          communicated within 5–7 business days after submission of required
          documents.
        </p>
      ),
    },
    {
      title: "Attendance Policy",
      content: (
        <p className="text-sm sm:text-base text-[#000000]/80">
          Students are required to maintain a minimum of 80% attendance in all
          classes to be eligible for examinations and certifications. Absences
          due to medical or other valid reasons must be supported by
          documentation and approved by the academic office. Regular attendance
          ensures active participation in our hands-on learning environment and
          compliance with NCC Education standards.
        </p>
      ),
    },
    {
      title: "Code of Conduct",
      content: (
        <p className="text-sm sm:text-base text-[#000000]/80">
          MAYA College expects all students to adhere to a code of conduct that
          promotes respect, integrity, and professionalism. This includes
          maintaining academic honesty, respecting peers and faculty, and
          adhering to campus rules. Violations, such as plagiarism or disruptive
          behavior, may result in disciplinary action, including warnings,
          suspension, or expulsion, depending on the severity.
        </p>
      ),
    },
    {
      title: "Anti-Ragging Policy",
      content: (
        <p className="text-sm sm:text-base text-[#000000]/80">
          MAYA College has a strict zero-tolerance policy against ragging. Any
          form of bullying, harassment, or intimidation, whether physical,
          verbal, or psychological, is prohibited. Complaints are investigated
          promptly, and offenders face disciplinary action, including possible
          expulsion and legal consequences, as per Nepal’s anti-ragging laws.
        </p>
      ),
    },
    {
      title: "Grievance Redressal Policy",
      content: (
        <p className="text-sm sm:text-base text-[#000000]/80">
          The Grievance Redressal Committee at MAYA College addresses student
          concerns regarding academics, administration, or campus life. Students
          can submit grievances in writing to the committee, which ensures a
          fair and confidential review process. Resolutions are provided within
          10 business days, and students have the right to appeal decisions.
        </p>
      ),
    },
    {
      title: "Examination Policy",
      content: (
        <p className="text-sm sm:text-base text-[#000000]/80">
          Examinations are conducted in accordance with NCC Education
          guidelines. Students must meet attendance requirements and complete
          all coursework to be eligible. Cheating or malpractice during exams
          results in immediate disqualification and potential suspension.
          Results are published within four weeks, and students can request a
          review of their grades through the academic office.
        </p>
      ),
    },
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
          {/* Welcome Message */}
          <motion.div
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h1
              className="text-lg sm:text-xl md:text-2xl font-semibold text-[#00609a] mb-4 text-center sm:text-left"
              style={{
                fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif"',
              }}
            >
              Policies and Regulations at MAYA College
            </h1>
            <p
              className="text-sm sm:text-base md:text-lg text-[#000000]/80 leading-relaxed"
              style={{
                fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif"',
              }}
            >
              Established in 2019, MAYA British College is committed to
              fostering a disciplined and inclusive academic environment. In
              partnership with over 20 industry leaders in Nepal and
              internationally, we ensure our policies uphold the highest
              standards of education and professionalism. Our regulations are
              designed to support student success while maintaining fairness,
              transparency, and integrity across all programs.
            </p>
          </motion.div>

          {/* Logo */}
          <motion.div
            className="flex justify-start mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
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

          {/* Statistics Section */}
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
              Our Achievements
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
              <motion.div
                className="border border-[#00609a]/20 p-4 rounded-lg bg-[#00609a]/5 text-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                <p
                  className="text-xl sm:text-2xl md:text-3xl font-bold text-[#00609a]"
                  style={{
                    fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif"',
                  }}
                >
                  {`${years}+`}
                </p>
                <p
                  className="text-sm sm:text-base text-[#000000]/80"
                  style={{
                    fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif"',
                  }}
                >
                  Years of Excellence
                </p>
              </motion.div>
              <motion.div
                className="border border-[#00609a]/20 p-4 rounded-lg bg-[#00609a]/5 text-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.6 }}
              >
                <p
                  className="text-xl sm:text-2xl md:text-3xl font-bold text-[#00609a]"
                  style={{
                    fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif"',
                  }}
                >
                  {courses}
                </p>
                <p
                  className="text-sm sm:text-base text-[#000000]/80"
                  style={{
                    fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif"',
                  }}
                >
                  Courses Offered
                </p>
              </motion.div>
              <motion.div
                className="border border-[#00609a]/20 p-4 rounded-lg bg-[#00609a]/5 text-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.7 }}
              >
                <p
                  className="text-xl sm:text-2xl md:text-3xl font-bold text-[#00609a]"
                  style={{
                    fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif"',
                  }}
                >
                  {`${partners}+`}
                </p>
                <p
                  className="text-sm sm:text-base text-[#000000]/80"
                  style={{
                    fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif"',
                  }}
                >
                  Industry Partners
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Key Policies and Regulations */}
          <motion.div
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <h2
              className="text-base sm:text-lg md:text-xl font-semibold text-[#00609a] mb-3 sm:mb-4"
              style={{
                fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif"',
              }}
            >
              Key Policies and Regulations
            </h2>
            <div className="border border-[#00609a]/20 rounded-lg p-4 sm:p-6">
              {policies.map((item, index) => (
                <motion.details
                  key={index}
                  className="mb-2 group"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.9 + index * 0.1 }}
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
                      fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif"',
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
  );
};

export default PoliciesRegulations;
