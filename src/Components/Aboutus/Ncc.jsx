import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Error Boundary Component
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

const Ncc = () => {
  // State for animated stats
  const [stats, setStats] = useState({
    partnerCenters: 0,
    countries: 0,
    yearsHistory: 0,
    universityPartners: 0,
    studentsServed: 0,
    internationalOffices: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [openStates, setOpenStates] = useState([
    false,
    false,
    false,
    false,
    false,
    false,
    false,
  ]);

  // Toggle open/closed state for details
  const toggleDetails = (index) => {
    setOpenStates((prev) =>
      prev.map((state, i) => (i === index ? !state : state))
    );
  };

  // Animate stats
  useEffect(() => {
    const targetStats = {
      partnerCenters: 200,
      countries: 50,
      yearsHistory: 59,
      universityPartners: 70,
      studentsServed: 100000,
      internationalOffices: 5,
    };
    const duration = 4000;
    let startTime;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      setStats({
        partnerCenters: Math.floor(progress * targetStats.partnerCenters),
        countries: Math.floor(progress * targetStats.countries),
        yearsHistory: Math.floor(progress * targetStats.yearsHistory),
        universityPartners: Math.floor(
          progress * targetStats.universityPartners
        ),
        studentsServed: Math.floor(progress * targetStats.studentsServed),
        internationalOffices: Math.floor(
          progress * targetStats.internationalOffices
        ),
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
      title: "About NCC Education",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            NCC Education Ltd. is a leading private provider and awarding body
            of English education, dedicated to delivering internationally
            recognized British qualifications. Founded as part of the National
            Computing Centre in 1966, NCC Education has grown into a global
            education leader, offering students the opportunity to earn
            high-quality credentials through its network of over 200 Accredited
            Partner Centres in more than 50 countries.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Regulated by Ofqual and accredited by The Qualifications and
            Curriculum Authority (QCA), NCC Education ensures rigorous quality
            standards. Recognized by the UK’s Department for Business,
            Innovation and Skills (DBIS), its qualifications are valued by
            universities, employers, and professional bodies worldwide,
            providing pathways to academic and career success.
          </p>
        </div>
      ),
    },
    {
      title: "Our History",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            NCC Education was established in 1966 as an IT initiative by the
            British Government under the National Computing Centre. Beginning
            with IT qualifications in 1976, it expanded its portfolio in 1997 to
            include Business programs and foundation courses. Since 2002, NCC
            Education has offered Information Communication Technology (ICT)
            programs tailored for schools, broadening its educational impact.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Over the past 59 years, NCC Education has evolved into a global
            awarding body, incorporated in 1997 to certify British
            qualifications. Its commitment to quality education has led to a
            robust network of international offices in Manchester, Beijing,
            Kuala Lumpur, Singapore, and Cape Town, supported by academic
            managers worldwide.
          </p>
        </div>
      ),
    },
    {
      title: "NCC Education Today",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Today, NCC Education operates a network of over 200 partner centers
            across 50 countries, serving an estimated 100000 students globally.
            With international offices in the UK (Manchester), China (Beijing),
            Malaysia (Kuala Lumpur), Singapore, and South Africa (Cape Town),
            NCC Education delivers flexible learning options through classroom,
            online, and blended formats.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            As an Ofqual-regulated body, NCC Education maintains high standards
            through stringent quality assurance processes. Its qualifications,
            listed on the Regulated Qualifications Framework (RQF), are designed
            with input from leading British academics and industry experts,
            ensuring relevance to global employers and higher education
            institutions.
          </p>
        </div>
      ),
    },
    {
      title: "University Partnerships",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            NCC Education collaborates with over 70 universities worldwide,
            including strong partnerships with the University of Central
            Lancashire (UCLan) and the University of Greenwich. These
            partnerships enable students to progress to years one, two, or three
            of specific degree programs or pursue top-up degrees in fields like
            Business Computing, Cyber Security, and Business Management.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            At MAYA British College, NCC Education offers the following
            programs:
          </p>
          <ul className="pl-5 list-disc text-sm sm:text-base text-[#000000]/80 mb-4">
            <li>
              <a
                href="/level-4-computing"
                className="text-[#00609a] font-semibold hover:text-[#004a76] transition-colors"
              >
                Level 4 Diploma in Computing
              </a>{" "}
              – Equivalent to the first year of a UK degree, focusing on core
              computing skills.
            </li>
            <li>
              <a
                href="/level-5-computing"
                className="text-[#00609a] font-semibold hover:text-[#004a76] transition-colors"
              >
                Level 5 Diploma in Computing
              </a>{" "}
              – Equivalent to the second year of a UK degree, with advanced
              computing and IT skills.
            </li>
            <li>
              <a
                href="/short-course-cyber-security"
                className="text-[#00609a] font-semibold hover:text-[#004a76] transition-colors"
              >
                Short Course in Cyber Security
              </a>{" "}
              – A specialized program to develop skills in protecting digital
              systems.
            </li>
            <li>
              <a
                href="/level-3-foundation"
                className="text-[#00609a] font-semibold hover:text-[#004a76] transition-colors"
              >
                Level 3 International Foundation Diploma for Higher Education
                Studies
              </a>{" "}
              – Prepares students for undergraduate studies with pathways to
              over 70 universities.
            </li>
          </ul>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Additionally, the Level 7 Diploma in Business Management provides
            fast-track entry to MBA programs at Cardiff Metropolitan University
            and the University of Plymouth. Students benefit from direct
            pathways to undergraduate and postgraduate studies in the UK,
            Canada, USA, Australia, and beyond.
          </p>
        </div>
      ),
    },
    {
      title: "Global Partner Centers",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            NCC Education’s network of over 200 Accredited Partner Centres spans
            more than 50 countries, delivering consistent, high-quality
            education. Examples include the National College of Information
            Technology (NACIT) in Malawi, The Millennium Universal College
            (TMUC) in Faisalabad, Pakistan, Compass International Academy in
            Bangladesh, Nettur Technical Training Foundation (NTTF) in India,
            and Colombo Institute of Graduate Studies in Sri Lanka.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            These centers offer NCC’s qualifications through classroom teaching,
            online learning, or blended models, supported by comprehensive
            academic and marketing resources. Each center undergoes rigorous
            accreditation and annual monitoring to ensure alignment with NCC’s
            quality standards, providing students with trusted pathways to
            global education and careers.
          </p>
        </div>
      ),
    },
    {
      title: "Our Services",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            NCC Education offers a diverse portfolio of qualifications and
            services, including:
          </p>
          <ul className="pl-5 list-disc text-sm sm:text-base text-[#000000]/80 mb-4">
            <li>
              Business and Computing Qualifications: From Level 2 to Level 6,
              covering diplomas in Business, Computing, Cyber Security, and
              Business Information Technology, equivalent to UK degree years.
            </li>
            <li>
              Top-Up Degrees: Online and center-delivered programs like BSc
              (Hons) Business Computing and Information Systems and Cyber
              Security & Networking (UCLan), and BSc (Hons) Computing
              (Greenwich).
            </li>
            <li>
              International Foundation Diploma: Prepares students for
              undergraduate studies with pathways to over 70 universities.
            </li>
            <li>
              Postgraduate Programs: Level 7 Diploma in Business Management,
              enabling MBA top-ups at Plymouth and Cardiff Metropolitan.
            </li>
            <li>
              Primary Education: Digi Explorers, a computing program for young
              learners.
            </li>
            <li>
              Teacher Training: Award in Teaching & Training, upskilling
              educators with modern techniques.
            </li>
            <li>
              Flexible Learning: Online, classroom, and blended delivery options
              to suit diverse learners.
            </li>
            <li>
              Quality Assurance: Ofqual-regulated assessments, including global
              examinations, local exams, and assignments, ensuring credibility.
            </li>
            <li>
              Support Services: Academic, marketing, and customer support for
              partner centers, plus CPD-accredited professional development
              courses.
            </li>
          </ul>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            These services empower students to pursue careers as Business
            Analysts, Software Developers, Cybersecurity Analysts, and more,
            while providing partner centers with the tools to deliver
            world-class education.
          </p>
        </div>
      ),
    },
    {
      title: "MBC-NCC Partnership",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Since 2019, MAYA British College (MBC) has been an Accredited
            Partner Centre of NCC Education, delivering British qualifications
            in Nepal. This partnership enables MBC to offer four key programs
            through NCC’s framework:
          </p>
          <ul className="pl-5 list-disc text-sm sm:text-base text-[#000000]/80 mb-4">
            <li>
              <a
                href="/level-4-computing"
                className="text-[#00609a] font-semibold hover:text-[#004a76] transition-colors"
              >
                Level 4 Diploma in Computing
              </a>{" "}
              – Builds foundational skills in programming, networking, and
              systems design.
            </li>
            <li>
              <a
                href="/level-5-computing"
                className="text-[#00609a] font-semibold hover:text-[#004a76] transition-colors"
              >
                Level 5 Diploma in Computing
              </a>{" "}
              – Advances expertise in software development, database systems,
              and IT project management.
            </li>
            <li>
              <a
                href="/short-course-cyber-security"
                className="text-[#00609a] font-semibold hover:text-[#004a76] transition-colors"
              >
                Short Course in Cyber Security
              </a>{" "}
              – Equips students with practical skills to secure digital
              environments.
            </li>
            <li>
              <a
                href="/level-3-foundation"
                className="text-[#00609a] font-semibold hover:text-[#004a76] transition-colors"
              >
                Level 3 International Foundation Diploma for Higher Education
                Studies
              </a>{" "}
              – Prepares students for university entry with a focus on academic
              and English skills.
            </li>
          </ul>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            These programs combine NCC’s rigorous standards with MBC’s
            industry-focused, student-centered approach in Kathmandu. Students
            benefit from NCC’s global pathways, including credit transfers to
            over 70 universities in the UK, Canada, USA, and Australia, and
            access to NCC’s online resources. With a 100% employment rate for
            graduates, MBC’s collaboration with NCC Education ensures students
            are equipped for careers in tech and business, supported by
            partnerships with over 20 industry leaders in Nepal and
            internationally.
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

            {/* Hero Section */}
            <motion.div
              className="relative w-full h-[200px] sm:h-[250px] md:h-[300px] overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="/ncclogo.png"
                alt="NCC Education Campus"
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
                    src="/ncclogo.png"
                    alt="NCC Education Logo"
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
                    NCC Education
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
                    Empowering Global Learners with British Qualifications Since
                    1966
                  </motion.p>
                </div>
              </motion.div>
            </motion.div>

            {/* Main Content */}
            <motion.div
              className="border border-[#000000]/10 rounded-lg p-4 sm:p-6 md:p-8 bg-[#ffffff] shadow-md mt-6 sm:mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {/* MAYA Logo */}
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

              {/* Stats */}
              <motion.div
                className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-2 md:grid-cols-3 sm:mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                {[
                  {
                    value: stats.partnerCenters,
                    label: "Partner Centers",
                    suffix: "+",
                  },
                  { value: stats.countries, label: "Countries", suffix: "+" },
                  { value: stats.yearsHistory, label: "Years of History" },
                  {
                    value: stats.universityPartners,
                    label: "University Partners",
                    suffix: "+",
                  },
                  {
                    value: stats.studentsServed,
                    label: "Students Served",
                    suffix: "+",
                  },
                  {
                    value: stats.internationalOffices,
                    label: "International Offices",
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

              {/* Additional Image */}
              <motion.div
                className="mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.6 }}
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

              {/* Content Sections */}
              <motion.div
                className="mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.7 }}
              >
                <h2
                  className="text-base sm:text-lg md:text-xl font-semibold text-[#00609a] mb-3 sm:mb-4"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  Our Partnership with NCC Education
                </h2>
                <div className="border border-[#00609a]/20 rounded-lg p-4 sm:p-6">
                  {contentSections.map((item, index) => (
                    <motion.details
                      key={index}
                      className="mb-2 group"
                      aria-label={`Section: ${item.title}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 1.8 + index * 0.1 }}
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

              {/* Discover More Button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 2.5 }}
              >
                <a
                  href="https://www.nccedu.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 text-sm sm:text-base text-[#ffffff] bg-[#00609a] rounded-md hover:bg-[#004a76] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                  aria-label="Discover more about NCC Education"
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

export default Ncc;
