import { motion } from "framer-motion";

const Course = ({
  logoSrc = "/uclanlogo.png",
  logoAlt = "UCLan Logo",
  title = "Graduate from the University of Central Lancashire (UCLan)",
  description = "The BSc (Hons) Business Computing and Information Systems Degree is delivered online by NCC Education and is validated and awarded by the University of Central Lancashire (UCLan). This programme is designed to equip students with the skills needed for a successful career in the IT industry.",
  brochureLink = "/BSCI_Brochure.pdf",
  brochureText = "BCIS Brochure ",
  programmeSheetLink = "/BCIS_TOP-UP_UCLan_UPDATE2023_B2B_R02.pdf",
  programmeSheetText = "Programme Sheet",
  videoSrc = "https://www.nccedu.com/wp-content/uploads/2021/03/Winter-Graduation-2019-Highlights-Part-I.mp4?_=1",
  videoPoster = "/uclanlogo.jpg",
  videoCaption = "Video courtesy of the University of Central Lancashire (UCLan)",
  aboutTitle = "",
  dropdownContent = [
    {
      title: "About the University of Central Lancashire",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Founded in 1828 in Preston, UK, as the Institution for the Diffusion
            of Knowledge, UCLan has grown into one of the UK’s largest
            universities, with a thriving community of nearly 38,000 students
            and staff. Recognized as one of the UK’s fastest-rising universities
            in national rankings, UCLan also holds a strong global presence,
            with academic partnerships worldwide.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            According to the Centre for World University Rankings (CWUR), UCLan
            ranks in the top 3.7% of universities globally, reflecting its
            commitment to excellence in education and research.
          </p>
          <img
            src="/uclanlogo.png"
            alt="UCLan"
            className="object-contain h-16 mt-2 ml-0 sm:h-20"
            loading="lazy"
          />
        </div>
      ),
    },
    {
      title: "Programme Overview",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            The BSc (Hons) Business Computing and Information Systems Degree is
            delivered online by NCC Education, validated and awarded by the
            University of Central Lancashire (abbreviated UCLan).
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            This programme equips students with a blend of technical IT skills
            and business expertise which prepares them for careers in senior
            management roles. The programme modules are designed to provide
            students with the fundamental skills and knowledge required by
            employers in the IT sector.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            The final year online programme is a natural progression from our
            Level 5 Diploma in Computing or Level 5 Diploma in Business IT,
            currently offered by NCC Education as part of the degree journey.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Upon successful completion of the degree, students are invited to
            attend their graduation ceremony at Preston Guild Hall in the UK.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-2">
            Graduates can pursue careers in:
          </p>
          <ul className="pl-5 list-disc text-sm sm:text-base text-[#000000]/80 mb-4">
            <li>IT Management/Consultancy</li>
            <li>Software Engineering</li>
            <li>Networking</li>
            <li>Data Management</li>
            <li>Cyber Security</li>
            <li>Information Systems Management</li>
          </ul>
        </div>
      ),
    },
    {
      title: "Entry Requirements",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-2">
            Students worldwide with the following qualifications are welcome to
            enrol today:
          </p>
          <ul className="pl-5 list-disc text-sm sm:text-base text-[#000000]/80">
            <li>Minimum GPA of 1.5 in 12 standard Examination by NEB</li>
            <li>Minimum 45% in CBSE board</li>
            <li>2 subjects 'A' Level Pass</li>
            <li>High GAP in their Study</li>
          </ul>
        </div>
      ),
    },
    {
      title: "Qualification Structure",
      content: (
        <div>
          <div>
            <p  className="font-bold text-[#00609a]">1 Year</p>
            <div className="flex flex-wrap gap-32">
              <div>
                <ul className="pl-6 list-disc">
                <li>Computer System</li>
                <li>Computer Network</li>
                <li>Databases</li>
                <li>Designing and Developing OOCP</li>
                <li>Front End Web Devlopment</li>
              </ul>
              </div>
              <div>
                <i className="font-bold">Mandatory Specialist Units</i>
                <ul className="pl-6 list-disc">
                <li>Algorithms and Mathematical Concepts for Computing</li>
                <li>Object Oriented System Analysis and Design</li>
                <li>Software Engineering</li>
                </ul>
              </div>
            </div>
            <br /><br />
            <p  className="font-bold text-[#00609a]">2 Year(Choose one Specialist Units)</p>
            <div className="flex flex-wrap gap-4">
              <div>
                <i className="font-bold">Specialist Units(Computing)</i>
                 <ul className="pl-6 list-disc">
                <li>Networking Security & Cryptography</li>
                <li>Computing Projects</li>
                <li>Agile Devlopment</li>
                <li>Mobile App Devlopment</li>
                </ul>
                <i className="font-bold">Elective Units(Computing)</i>
                <ul className="pl-6 list-disc">
                <li>Artificial Intelligence</li>
                <li>Back End Devlopment</li>
                </ul>
              </div>
              
              <div>
                <i className="font-bold">Specialist Units(CyberSecurity)</i>
                 <ul className="pl-6 list-disc">
                <li>Business IT Projects</li>
                <li>Computer Forensics & Incident Investigation</li>
                <li>Ethical Hacking and Information Security Assessments </li>
                <li>Network Security Threats and Defence Mechanisms </li>
                </ul>
                <i className="font-bold">Elective Units(CyberSecurity)</i>
                <ul className="pl-6 list-disc">
                <li>Artificial Intelligence</li>
                <li>IT Project Management </li>
                <li>Analysis, Designs and Implementation </li>
                <li>Professional and Career Development in IT </li>
                </ul>
              </div>
              <div>
                <i className="font-bold">Specialist Units(Data Science)</i>
                 <ul className="pl-6 list-disc">
                <li>Artificial Intelligence</li>
                <li>Business IT Project</li>
                <li>Data Analysis and Visualisation with Python</li>
                <li>Introduction to Data Science and Big Data</li>
                </ul>
                <i className="font-bold">Elective Units(CyberSecurity)</i>
                <ul className="pl-6 list-disc">
                <li>Agile Development</li>
                <li>Analysis, Designs and Implementation</li>
                <li>IT Project Management</li>
                <li>Professional and Career Development in IT</li>
                </ul>
              </div>
            </div><br /><br />
                        <p  className="font-bold text-[#00609a]">3 Year</p>
            <div className="flex flex-wrap gap-32">
              <div>
                <ul className="pl-6 list-disc">
                <li>Advanced Database Management Systems</li>
                <li>Corporate Communication Systems Management</li>
                <li>eBusiness</li>
                <li>Information Systems Project</li>
                <li>Managing Information Systems Projects</li>
              </ul>
              </div>
              </div>
          </div>
        </div>
      ),
    },
    {
      title: "Assessment",
      content: (
        <p className="text-sm sm:text-base text-[#000000]/80">
          Assessment through coursework assignments.
        </p>
      ),
    },
    {
      title: "Academic Resources and Time Management",
      content: (
        <p className="text-sm sm:text-base text-[#000000]/80">
          Units comprise access to weekly video lectures, tutorial exercises,
          discussion forums, and access to live chat sessions with subject
          experts. Students will have the opportunity to interact with other
          students from around the world.
        </p>
      ),
    },
    {
      title: "Academic Progression",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            On completion of the BSc (Hons) Business Computing and Information
            Systems, graduates are eligible to apply for postgraduate and
            master’s degree study at institutions across the world.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80">
            NCC Education has recognition with over 70 universities in the UK,
            Ireland, Canada, USA, and Australia, for students who want to
            complete their degree overseas at an international university
            campus. These provide university progression routes enabling
            students to further their study and career choices.
          </p>
        </div>
      ),
    },
    {
      title: "Enrollment Dates",
      content: (
        <p className="text-sm sm:text-base text-[#000000]/80">
          January, March, June, September & November
        </p>
      ),
    },
  ],
  applyLink = "/apply",
  applyButtonText = "Apply Now",
}) => (
  <section className="bg-[#ffffff] py-6 sm:py-8 lg:py-12">
    <div className="mx-auto max-w-[95%] sm:max-w-7xl px-2 sm:px-4 lg:px-6">
      <motion.div
        className="border border-[#000000]/10 rounded-lg p-4 sm:p-6 md:p-8 bg-[#ffffff] shadow-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.img
          src={logoSrc}
          alt={logoAlt}
          className="object-contain h-16 mb-4 sm:h-20 sm:mb-6"
          loading="lazy"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        />
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h1
            className="mb-3 sm:mb-4 text-2xl sm:text-3xl md:text-4xl font-bold text-[#00609a]"
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif" }}
          >
            {title}
          </h1>
          <p
            className="mb-4 sm:mb-6 text-sm sm:text-base md:text-lg text-[#000000]/80 leading-relaxed"
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif" }}
          >
            {description}
          </p>
        </motion.div>

        <motion.div
          className="mb-4 sm:mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3
            className="mb-2 sm:mb-3 text-base sm:text-lg md:text-xl font-semibold text-[#00609a]"
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif" }}
          >
            Downloads
          </h3>
          <div className="flex flex-col space-y-3 sm:flex-row sm:space-x-4 sm:space-y-0">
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
          </div>
        </motion.div>

        <motion.div
          className="mb-4 sm:mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h3
            className="mb-2 sm:mb-3 text-base sm:text-lg md:text-xl font-semibold text-[#00609a]"
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif" }}
          >
            Video
          </h3>
          <video
            controls
            className="w-full max-w-md rounded-md"
            poster={videoPoster}
            aria-label="UCLan Graduation Highlights Video"
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <p
            className="mt-2 text-xs sm:text-sm text-[#00609a]"
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif" }}
          >
            {videoCaption}
          </p>
        </motion.div>

        <motion.div
          className="mb-4 sm:mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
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
                transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
              >
                <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200">
                  <span
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    }}
                  >
                    {item.title}
                  </span>
                  <motion.span
                    className="text-xs sm:text-sm"
                    animate={{ rotate: 0 }}
                    transition={{ duration: 0.2 }}
                    group-open={{ rotate: 180 }}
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
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <a
            href={applyLink}
            className="inline-flex items-center px-4 py-2 text-sm sm:text-base text-[#ffffff] bg-[#00609a] rounded-md hover:bg-[#004a76] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif" }}
            aria-label="Apply Now for BSc (Hons) Business Computing and Information Systems"
          >
            {applyButtonText}
            <span className="ml-2">→</span>
          </a>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

export default Course;
