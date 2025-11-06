import { useState } from "react";
import { motion } from "framer-motion";

const Computing = ({
  title = "Computing Department at MAYA College",
  content = (
    <p className="text-sm sm:text-base text-[#000000]/80">
      The Computing Department at MAYA College, in partnership with NCC
      Education, offers a dynamic and innovative learning environment for
      students pursuing careers in technology. Through this collaboration, MAYA
      College provides access to internationally recognized qualifications, such
      as the Level 4 Diploma in Computing (L4DC), equivalent to the first year
      of a UK IT degree. This partnership ensures that students receive
      cutting-edge education in computing disciplines, including computer
      science, cybersecurity, and data science, preparing them for global
      opportunities in the tech industry. By combining NCC's rigorous academic
      standards with MAYA College's commitment to fostering creativity and
      technical excellence, the Computing Department equips students with the
      skills and knowledge needed to thrive in the ever-evolving field of
      technology.
    </p>
  ),
}) => {
  const [openStates, setOpenStates] = useState(Array(4).fill(false));

  const toggleDetails = (index) => {
    setOpenStates((prev) =>
      prev.map((state, i) => (i === index ? !state : state))
    );
  };

  const dropdownContent = [
    {
      title: "History",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            The history of computing is longer than the history of computing
            hardware and includes the history of methods intended for pen and
            paper (or for chalk and slate) with or without the aid of tables.
            Computing is intimately tied to the representation of numbers,
            though mathematical concepts necessary for computing existed before
            numeral systems. The earliest known tool for use in computation is
            the abacus, thought to have been invented in Babylon circa between
            2700 and 2300 BC. Abaci, of a more modern design, are still used as
            calculation tools today.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            The first recorded proposal for using digital electronics in
            computing was the 1931 paper "The Use of Thyratrons for High Speed
            Automatic Counting of Physical Phenomena" by C. E. Wynn-Williams.
            Claude Shannon's 1938 paper "A Symbolic Analysis of Relay and
            Switching Circuits" introduced the idea of using electronics for
            Boolean algebraic operations.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            The concept of a field-effect transistor was proposed by Julius
            Edgar Lilienfeld in 1925. John Bardeen and Walter Brattain, while
            working under William Shockley at Bell Labs, built the first working
            transistor, the point-contact transistor, in 1947. In 1953, the
            University of Manchester built the first transistorized computer,
            the Manchester Baby. However, early junction transistors were
            relatively bulky devices that were difficult to mass-produce,
            limiting them to specialized applications.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80">
            In 1957, Frosch and Derick manufactured the first silicon dioxide
            field effect transistors at Bell Labs, the first transistors with
            adjacent drain and source at the surface. Subsequently, a team
            demonstrated a working MOSFET at Bell Labs in 1960. The MOSFET made
            it possible to build high-density integrated circuits, leading to
            the computer revolution or microcomputer revolution.
          </p>
        </div>
      ),
    },
    {
      title: "Computer",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            A computer is a machine that manipulates data according to a set of
            instructions called a computer program. The program has an
            executable form that the computer can use directly to execute the
            instructions. The same program in its human-readable source code
            form enables a programmer to study and develop a sequence of steps
            known as an algorithm. Because the instructions can be carried out
            in different types of computers, a single set of source instructions
            converts to machine instructions according to the CPU type.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            The execution process carries out the instructions in a computer
            program. Instructions express the computations performed by the
            computer, triggering sequences of simple actions on the executing
            machine. Those actions produce effects according to the semantics of
            the instructions.
          </p>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Computer Hardware
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[1] ? 180 : 0 }}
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
              Computer hardware includes the physical components of a computer,
              such as the processor, memory, storage, and input/output devices.
            </div>
          </details>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Computer Software
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[1] ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                ▼
              </motion.span>
            </summary>
            <div className="p-4">
              <details className="mb-2">
                <summary className="flex items-center justify-between px-4 py-2 text-sm font-semibold text-[#00609a] bg-[#00609a]/5 rounded-md cursor-pointer hover:bg-[#00609a]/10 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
                  <span
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    }}
                  >
                    Application Software
                  </span>
                  <motion.span
                    className="text-xs"
                    animate={{ rotate: openStates[1] ? 180 : 0 }}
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
                  Application software is designed to perform specific tasks for
                  users, such as word processing, web browsing, or gaming.
                </div>
              </details>
              <details className="mb-2">
                <summary className="flex items-center justify-between px-4 py-2 text-sm font-semibold text-[#00609a] bg-[#00609a]/5 rounded-md cursor-pointer hover:bg-[#00609a]/10 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
                  <span
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    }}
                  >
                    System Software
                  </span>
                  <motion.span
                    className="text-xs"
                    animate={{ rotate: openStates[1] ? 180 : 0 }}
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
                  System software manages computer resources and provides a
                  platform for application software, including operating systems
                  and utilities.
                </div>
              </details>
            </div>
          </details>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Computer Network
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[1] ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                ▼
              </motion.span>
            </summary>
            <div className="p-4">
              <details className="mb-2">
                <summary className="flex items-center justify-between px-4 py-2 text-sm font-semibold text-[#00609a] bg-[#00609a]/5 rounded-md cursor-pointer hover:bg-[#00609a]/10 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
                  <span
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    }}
                  >
                    Internet
                  </span>
                  <motion.span
                    className="text-xs"
                    animate={{ rotate: openStates[1] ? 180 : 0 }}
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
                  The Internet is a global network of computers that enables
                  communication and data exchange across the world.
                </div>
              </details>
            </div>
          </details>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Computer Programming
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[1] ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                ▼
              </motion.span>
            </summary>
            <div className="p-4">
              <details className="mb-2">
                <summary className="flex items-center justify-between px-4 py-2 text-sm font-semibold text-[#00609a] bg-[#00609a]/5 rounded-md cursor-pointer hover:bg-[#00609a]/10 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
                  <span
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    }}
                  >
                    Computer Programmer
                  </span>
                  <motion.span
                    className="text-xs"
                    animate={{ rotate: openStates[1] ? 180 : 0 }}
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
                  A computer programmer writes and tests code to create software
                  applications and systems.
                </div>
              </details>
            </div>
          </details>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Computer Industry
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[1] ? 180 : 0 }}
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
              The computer industry encompasses companies and organizations
              involved in the design, manufacturing, and sale of computer
              hardware, software, and services.
            </div>
          </details>
        </div>
      ),
    },
    {
      title: "Sub-disciplines of Computing",
      content: (
        <div>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Computer Engineering
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[2] ? 180 : 0 }}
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
              Computer engineering focuses on the design and development of
              computer hardware and systems.
            </div>
          </details>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Software Engineering
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[2] ? 180 : 0 }}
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
              Software engineering involves a systematic, disciplined approach
              to the design, development, maintenance, and testing of software
              systems.
            </div>
          </details>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Computer Science
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[2] ? 180 : 0 }}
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
              Computer science studies the theoretical foundations of
              computation and information, including algorithms, data
              structures, and programming paradigms.
            </div>
          </details>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Cybersecurity
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[2] ? 180 : 0 }}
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
              Cybersecurity focuses on protecting computer systems and networks
              from unauthorized access, attacks, and data breaches.
            </div>
          </details>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Data Science
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[2] ? 180 : 0 }}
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
              Data science combines statistics, computer science, and domain
              expertise to extract insights from structured and unstructured
              data.
            </div>
          </details>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Information Systems
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[2] ? 180 : 0 }}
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
              Information systems focus on the integration of technology,
              people, and processes to manage and utilize data effectively
              within organizations.
            </div>
          </details>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Information Technology
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[2] ? 180 : 0 }}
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
              Information technology involves the use, management, and support
              of computing systems, including hardware, software, and networks.
            </div>
          </details>
        </div>
      ),
    },
    {
      title: "Research and Emerging Technologies",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Research in computing drives innovation and the development of new
            technologies that shape the future of the industry.
          </p>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Cloud Computing
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[3] ? 180 : 0 }}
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
              Cloud computing enables on-demand access to computing resources,
              such as storage and processing power, over the internet, offering
              scalability and flexibility.
            </div>
          </details>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Quantum Computing
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[3] ? 180 : 0 }}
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
              Quantum computing leverages quantum mechanics to perform
              computations at unprecedented speeds for specific problems,
              potentially revolutionizing fields like cryptography and
              optimization.
            </div>
          </details>
        </div>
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
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p
              className="mb-4 sm:mb-6 text-sm sm:text-base md:text-lg text-[#000000]/80 leading-relaxed"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              Computing is any goal-oriented activity requiring, benefiting
              from, or creating computing machinery. It includes the study and
              experimentation of algorithmic processes, and the development of
              both hardware and software. Computing has scientific, engineering,
              mathematical, technological, and social aspects. Major computing
              disciplines include computer engineering, computer science,
              cybersecurity, data science, information systems, information
              technology, and software engineering.
            </p>
            <div className="flex flex-col gap-4 mb-4 sm:flex-row sm:gap-6 sm:mb-6">
              <motion.img
                src="/ncclogo.png"
                alt="NCC Education Logo"
                className="object-contain h-16 sm:h-20"
                loading="lazy"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              />
              <motion.img
                src="/uclanlogo.png"
                alt="University of Central Lancashire (UCLan)"
                className="object-contain h-16 sm:h-20"
                loading="lazy"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              />
            </div>
            <p
              className="mb-4 sm:mb-6 text-sm sm:text-base md:text-lg text-[#000000]/80 leading-relaxed"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              The term computing is also synonymous with counting and
              calculating. In earlier times, it was used in reference to the
              action performed by mechanical computing machines, and before
              that, to human computers.
            </p>
          </motion.div>

          <motion.div
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <h2
              className="mb-3 sm:mb-4 text-lg sm:text-xl md:text-2xl font-semibold text-[#00609a]"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              {title}
            </h2>
            <div
              className="text-sm sm:text-base md:text-lg text-[#000000]/80 leading-relaxed"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              {content}
            </div>
          </motion.div>

          <motion.div
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div className="border border-[#00609a]/20 rounded-lg p-4 sm:p-6">
              {dropdownContent.map((item, index) => (
                <motion.details
                  key={index}
                  className="mb-2 group"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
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
        </motion.div>
      </div>
    </section>
  );
};

export default Computing;
