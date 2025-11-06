import { useState } from "react";
import { motion } from "framer-motion";

const Course = ({
  logoSrc = "",
  logoAlt = "",
  description = "",
  brochureLink = "",
  brochureText = "",
  programmeSheetLink = "",
  programmeSheetText = "",
  additionalLink = "",
  additionalText = "",
  content = (
    <div>
      <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
        Students will be given the opportunity to develop essential thinking and
        study skills, not only within the computing domain, but also within the
        context of business through a balance of academic and vocational
        subjects.
      </p>
      <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
        The qualification will allow them to understand and enter the computing
        profession with the necessary knowledge expected within the industry and
        the ability to apply the skills to a range of IT-related functions.
      </p>
      <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
        On successful completion of the qualification students will be able to
        embark on{" "}
        <a
          href="/programs/l5dc"
          className="text-[#00609a] underline hover:text-[#004a76]"
        >
          NCC Education’s Level 5 Diploma in Computing (L5DC)
        </a>
        , which is equivalent to the second year of a UK Bachelor’s degree,
        transfer to a university or pursue a career in the IT industry.
      </p>
      <p className="text-sm sm:text-base text-[#000000]/80">
        Approved by the Institute for Apprenticeships and Technical Education
        (IFATE) in England as a Higher Technical Qualification (HTQ).
      </p>
    </div>
  ),
  aboutTitle = "",
  dropdownContent = [
    {
      title: "Units",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Students must complete the 5 core units and the 3 specialist units
          </p>
          <p className="text-sm sm:text-base font-semibold text-[#00609a] mb-2">
            Five Core Units
          </p>
          <ul className="pl-5 list-disc text-sm sm:text-base text-[#000000]/80 mb-4">
            <li>Algorithms and Mathematical Concepts for Computing</li>
            <li>Computer Networks</li>
            <li>Computer Systems</li>
            <li>Databases</li>
            <li>Front End Web Development</li>
          </ul>
          <p className="text-sm sm:text-base font-semibold text-[#00609a] mb-2">
            Mandatory Specialist Units
          </p>
          <ul className="pl-5 list-disc text-sm sm:text-base text-[#000000]/80">
            <li>Object Oriented System Analysis and Design</li>
            <li>Software Engineering</li>
            <li>
              Designing and Developing Object-Oriented Computer Programmes
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "Entry Requirements",
      content: (
        <div>
          <ul className="pl-5 list-disc text-sm sm:text-base text-[#000000]/80 mb-4">
            <li>Minimum GPA of 1.5 in 12 standard Examination by NEB</li>
            <li>Minimum 45% in CBSE board</li>
            <li>2 subjects 'A' Level Pass</li>
            <li>High GAP in their Study</li>
          </ul>
        </div>
      ),
    },
    {
      title: "Accreditation Status",
      content: (
        <p className="text-sm sm:text-base text-[#000000]/80">
          NCC Education is regulated by Ofqual (Office of Qualifications and
          Examinations Regulation) to award the Level 4 Diploma in Computing in
          England. Ofqual Qualification reference number 600/0406/X.
        </p>
      ),
    },
    {
      title: "Academic Progression",
      content: (
        <p className="text-sm sm:text-base text-[#000000]/80">
          The qualification allows students entry to either the NCC Education{" "}
          <a
            href="/programs/l5dc"
            className="text-[#00609a] underline hover:text-[#004a76]"
          >
            Level 5 Diploma in Computing
          </a>
          , (which is equivalent to the second year of a UK Bachelor’s degree),
          or the second year of many UK university degree courses, or enables
          you to pursue a career in the IT industry.
        </p>
      ),
    },
  ],
  applyLink = "/apply",
  applyButtonText = "Apply Now",
}) => {
  const [openStates, setOpenStates] = useState(
    dropdownContent.map(() => false)
  );

  const toggleDetails = (index) => {
    setOpenStates((prev) =>
      prev.map((state, i) => (i === index ? !state : state))
    );
  };

  return (
    <section className="bg-[#ffffff] py-6 sm:py-8 lg:py-12">
      <div className="mx-auto max-w-[95%] sm:max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="border border-[#000000]/10 rounded-lg p-4 sm:p-6 md:p-8 bg-[#ffffff] shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {logoSrc && logoAlt && (
            <motion.img
              src={logoSrc}
              alt={logoAlt}
              className="object-contain h-16 mb-4 sm:h-20 sm:mb-6"
              loading="lazy"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            />
          )}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p
              className="mb-4 sm:mb-6 text-sm sm:text-base md:text-lg text-[#000000]/80 leading-relaxed"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              {description}
            </p>
            <div
              className="mb-6 sm:mb-8 text-sm sm:text-base md:text-lg text-[#000000]/80 leading-relaxed"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              {content}
            </div>
          </motion.div>

          {(brochureLink && brochureText) ||
          (programmeSheetLink && programmeSheetText) ||
          (additionalLink && additionalText) ? (
            <motion.div
              className="mb-4 sm:mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3
                className="mb-2 sm:mb-3 text-base sm:text-lg md:text-xl font-semibold text-[#00609a]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Downloads
              </h3>
              <div className="flex flex-col space-y-3 sm:flex-row sm:space-x-4 sm:space-y-0">
                {brochureLink && brochureText && (
                  <a
                    href={brochureLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-sm sm:text-base text-[#ffffff] bg-[#00609a] rounded-md hover:bg-[#004a76] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    }}
                    aria-label={`Download ${brochureText}`}
                  >
                    {brochureText}
                  </a>
                )}
                {programmeSheetLink && programmeSheetText && (
                  <a
                    href={programmeSheetLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-sm sm:text-base text-[#ffffff] bg-[#00609a] rounded-md hover:bg-[#004a76] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    }}
                    aria-label={`Download ${programmeSheetText}`}
                  >
                    {programmeSheetText}
                  </a>
                )}
                {additionalLink && additionalText && (
                  <a
                    href={additionalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-sm sm:text-base text-[#ffffff] bg-[#00609a] rounded-md hover:bg-[#004a76] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    }}
                    aria-label={`Download ${additionalText}`}
                  >
                    {additionalText}
                  </a>
                )}
              </div>
            </motion.div>
          ) : null}

          <motion.div
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {aboutTitle && (
              <h2
                className="mb-3 sm:mb-4 text-lg sm:text-xl md:text-2xl font-semibold text-[#00609a]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                {aboutTitle}
              </h2>
            )}
            <div className="border border-[#00609a]/20 rounded-lg p-4 sm:p-6">
              {dropdownContent.map((item, index) => (
                <motion.details
                  key={index}
                  className="mb-2 group"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  onToggle={() => toggleDetails(index)}
                >
                  <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
                    <span
                      style={{
                        fontFamily:
                          "'Inter', 'Roboto', 'Helvetica', sans-serif",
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
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    }}
                  >
                    {item.content}
                  </div>
                </motion.details>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <a
              href={applyLink}
              className="inline-flex items-center px-4 py-2 text-sm sm:text-base text-[#ffffff] bg-[#00609a] rounded-md hover:bg-[#004a76] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
              aria-label="Apply Now for NCC Education Level 4 Diploma in Computing"
            >
              {applyButtonText}
              <span className="ml-2">→</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Course;