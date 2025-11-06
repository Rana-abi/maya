import { useState } from "react";
import { motion } from "framer-motion";

const AdmissionOffice = () => {
  const [openStates, setOpenStates] = useState(Array(4).fill(false));

  const toggleDetails = (index) => {
    setOpenStates((prev) =>
      prev.map((state, i) => (i === index ? !state : state))
    );
  };

  const faqs = [
    {
      question:
        "What are the eligibility criteria for the Level 4 Diploma in Computing?",
      answer: (
        <p className="text-sm sm:text-base text-[#000000]/80">
          Applicants must have completed high school (10+2 or equivalent) with a
          minimum of 50% marks. International students need equivalent
          qualifications and proof of English proficiency (e.g., IELTS 5.5 or
          equivalent).
        </p>
      ),
    },
    {
      question: "How long does the application process take?",
      answer: (
        <p className="text-sm sm:text-base text-[#000000]/80">
          The application review process typically takes 5–7 business days after
          all required documents are submitted. You will be notified via email
          regarding your admission status.
        </p>
      ),
    },
    {
      question: "Are scholarships available?",
      answer: (
        <p className="text-sm sm:text-base text-[#000000]/80">
          Yes, MAYA College offers merit-based and need-based scholarships.
          Contact our admissions team for details on eligibility and application
          procedures.
        </p>
      ),
    },
    {
      question: "Can international students apply?",
      answer: (
        <p className="text-sm sm:text-base text-[#000000]/80">
          Absolutely! We welcome international students. Additional requirements
          include a valid student visa and proof of English proficiency. Our
          admissions team can assist with the visa process.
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
              Welcome to MAYA College Admissions
            </h1>
            <p
              className="text-sm sm:text-base md:text-lg text-[#000000]/80 leading-relaxed"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              At MAYA College, we are committed to guiding you through your
              journey to academic and professional success. Our admissions team
              is here to help you explore our innovative programs in computing,
              cybersecurity, and data science, ensuring a seamless application
              process. Join our vibrant community and unlock your potential in
              the ever-evolving tech industry.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col gap-4 mb-4 sm:flex-row sm:gap-6 sm:mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <img
              src="/ncclogo.png"
              alt="NCC Education Logo"
              className="max-w-[150px] sm:max-w-[200px] h-16 sm:h-20 object-contain"
              loading="lazy"
              onError={(e) =>
                (e.target.src = "https://via.placeholder.com/150")
              }
            />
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

          <motion.div
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2
              className="text-base sm:text-lg md:text-xl font-semibold text-[#00609a] mb-3 sm:mb-4"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              Contact Information
            </h2>
            <p
              className="text-sm sm:text-base text-[#000000]/80 leading-relaxed"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              <strong>Location:</strong> Kamalpokhari, Yeti Marg, Kathmandu,
              Nepal
              <br />
              <strong>Phone:</strong>{" "}
              <a
                href="tel:+9779803664090"
                className="text-[#00609a] hover:underline focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
              >
                980-3664090
              </a>{" "}
              /{" "}
              <a
                href="tel:+9779860140513"
                className="text-[#00609a] hover:underline focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
              >
                9860140513
              </a>
              <br />
              <strong>Office Hours:</strong> Sunday–Friday, 9:00 AM to 5:00 PM
            </p>
          </motion.div>

          <motion.div
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <h2
              className="text-base sm:text-lg md:text-xl font-semibold text-[#00609a] mb-3 sm:mb-4"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              Meet Our Admission Team
            </h2>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
              <img
                src="/1750759749446.jpg"
                alt="Milan Shahi - Admission Counselor"
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-2 border-[#00609a]"
                loading="lazy"
                onError={(e) =>
                  (e.target.src = "https://via.placeholder.com/150")
                }
              />
              <div>
                <p
                  className="text-sm sm:text-base md:text-lg font-semibold text-[#000000]/80"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  Milan Shahi
                </p>
                <p
                  className="text-sm sm:text-base text-[#000000]/80"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  Administration/Admission Counselor
                </p>
                <p
                  className="text-sm sm:text-base text-[#000000]/80 leading-relaxed"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  Milan brings years of experience in guiding students through
                  the admissions process, offering personalized support to
                  ensure a smooth transition to MAYA College.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <h2
              className="text-base sm:text-lg md:text-xl font-semibold text-[#00609a] mb-3 sm:mb-4"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              Why Choose MAYA College?
            </h2>
            <ul
              className="pl-5 text-sm sm:text-base text-[#000000]/80 list-disc leading-relaxed"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              <li>
                Internationally recognized qualifications in partnership with
                NCC Education.
              </li>
              <li>
                State-of-the-art facilities and hands-on learning opportunities.
              </li>
              <li>
                Expert faculty with industry experience in computing and
                cybersecurity.
              </li>
              <li>Strong career support with job placement assistance.</li>
              <li>Vibrant campus life in the heart of Kathmandu.</li>
            </ul>
          </motion.div>

          <motion.div
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <h2
              className="text-base sm:text-lg md:text-xl font-semibold text-[#00609a] mb-3 sm:mb-4"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              Programs Offered
            </h2>
            <ul
              className="pl-5 text-sm sm:text-base text-[#000000]/80 list-disc leading-relaxed"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              <li>
                <a
                  href="/programs/bsc-business-computing"
                  className="text-[#00609a] hover:underline focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
                >
                  BSc (Hons) Business Computing & Information System
                  (Specialization in Computing, Cyber Security & AI)
                </a>
              </li>
              <li>
                <a
                  href="/programs/bsc-cyber-security"
                  className="text-[#00609a] hover:underline focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
                >
                  BSc (Hons) Cyber Security & Networking
                </a>
              </li>
              <li>
                <a
                  href="/programs/level-4-diploma"
                  className="text-[#00609a] hover:underline focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
                >
                  Level 4 Diploma in Computing
                </a>
              </li>
              <li>
                <a
                  href="/programs/level-5-diploma"
                  className="text-[#00609a] hover:underline focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
                >
                  Level 5 Diploma in Computing
                </a>
              </li>
              <li>
                <a
                  href="/programs/short-courses-cyber-security"
                  className="text-[#00609a] hover:underline focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
                >
                  Short Courses on Cyber Security
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <h2
              className="text-base sm:text-lg md:text-xl font-semibold text-[#00609a] mb-3 sm:mb-4"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              How to Apply
            </h2>
            <ul
              className="pl-5 text-sm sm:text-base text-[#000000]/80 list-decimal leading-relaxed"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              <li>Complete the online application form on our website.</li>
              <li>
                Submit required documents, including academic transcripts and
                proof of identity.
              </li>
              <li>Pay the application fee (if applicable).</li>
              <li>
                Attend an interview or assessment, if required for your program.
              </li>
              <li>
                Receive your admission decision and follow enrollment
                instructions.
              </li>
            </ul>
            <a
              href="/apply"
              className="inline-block mt-4 px-6 py-2 bg-[#00609a] text-[#ffffff] text-sm sm:text-base font-semibold rounded-md hover:bg-[#005080] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              Apply Now
            </a>
          </motion.div>

          <motion.div
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <h2
              className="text-base sm:text-lg md:text-xl font-semibold text-[#00609a] mb-3 sm:mb-4"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              FAQs
            </h2>
            <div className="border border-[#00609a]/20 rounded-lg p-4 sm:p-6">
              {faqs.map((item, index) => (
                <motion.details
                  key={index}
                  className="mb-2 group"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 1.0 + index * 0.1 }}
                  onToggle={() => toggleDetails(index)}
                >
                  <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
                    <span
                      style={{
                        fontFamily:
                          "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                      }}
                    >
                      {item.question}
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
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    {item.answer}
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

export default AdmissionOffice;
