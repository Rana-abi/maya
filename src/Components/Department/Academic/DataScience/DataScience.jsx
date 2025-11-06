import { useState } from "react";
import { motion } from "framer-motion";

const DataScience = ({
  title = "Data Science at MAYA College",
  content = (
    <p className="text-sm sm:text-base text-[#000000]/80">
      The Data Science program at MAYA College, in partnership with NCC
      Education, equips students with the skills to extract insights from
      complex datasets. Through rigorous training in statistics, machine
      learning, and data visualization, students learn to tackle real-world
      problems in domains like natural sciences, information technology, and
      medicine. The program emphasizes both theoretical foundations and
      practical applications, preparing graduates for careers as data scientists
      in a data-driven world.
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
            In 1962, John Tukey described a field he called "data analysis",
            which resembles modern data science. In 1974, Peter Naur proposed
            "data science" as an alternative name to computer science. In 1985,
            C. F. Jeff Wu used the term as an alternative for statistics during
            a lecture at the Chinese Academy of Sciences. By 1992, a statistics
            symposium at the University of Montpellier II recognized data
            science as a new discipline combining statistics, data analysis, and
            computing.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80">
            In 1996, the International Federation of Classification Societies
            featured data science as a topic. In 1997, C. F. Jeff Wu suggested
            renaming statistics to data science to shed inaccurate stereotypes.
            In 1998, Hayashi Chikio defined data science as an interdisciplinary
            concept with three aspects: data design, collection, and analysis.
            In 2012, Thomas H. Davenport and DJ Patil declared "Data Scientist:
            The Sexiest Job of the 21st Century", cementing its modern
            popularity.
          </p>
        </div>
      ),
    },
    {
      title: "Foundations",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Data science is an interdisciplinary field focused on extracting
            knowledge from large datasets to solve problems across domains like
            natural sciences, IT, and medicine. It involves data preparation,
            problem formulation, analysis, and summarization, drawing on skills
            from computer science, mathematics, data visualization, graphic
            design, communication, and business.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Vasant Dhar notes that data science handles both quantitative and
            qualitative data (e.g., images, text, sensors) and emphasizes
            prediction and action, unlike statistics' focus on description.
            David Donoho describes data science as an applied field rooted in
            statistics, while Andrew Gelman views statistics as non-essential to
            it. The professional title "data scientist" was coined by DJ Patil
            and Jeff Hammerbacher in 2008.
          </p>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Data Scientist Role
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
              A data scientist combines programming code with statistical
              knowledge to summarize data and build predictive models.
            </div>
          </details>
        </div>
      ),
    },
    {
      title: "Data Science vs. Data Analysis",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Data analysis works with structured datasets to answer specific
            questions, involving tasks like data cleaning and visualization to
            test hypotheses using statistical methods. Data analysts focus on
            drawing conclusions from data.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80">
            Data science deals with larger, often unstructured datasets (e.g.,
            text, images), using advanced computational methods and machine
            learning to build predictive models. It incorporates statistical
            analysis, data preprocessing, and supervised learning, aiming for
            broader insights and actionable outcomes.
          </p>
        </div>
      ),
    },
    {
      title: "Technologies and Ethics",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Cloud computing provides access to vast computational power and
            storage, enabling data scientists to handle big data and perform
            complex analytical tasks. Distributed computing frameworks process
            large datasets in parallel, reducing processing times.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80">
            Data science raises ethical concerns, including privacy violations
            and bias perpetuation. Machine learning models can amplify biases in
            training data, leading to discriminatory outcomes. Ethical data
            science requires careful handling of personal and sensitive
            information to minimize negative societal impacts.
          </p>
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
              Data science is an interdisciplinary academic field that uses
              statistics, scientific computing, scientific methods, processing,
              scientific visualization, algorithms, and systems to extract or
              extrapolate knowledge from potentially noisy, structured, or
              unstructured data. It integrates domain knowledge from application
              domains like natural sciences, information technology, and
              medicine.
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
              Data science unifies statistics, data analysis, informatics, and
              related methods to understand and analyze real-world phenomena. It
              draws techniques from mathematics, statistics, computer science,
              information science, and domain knowledge, distinguishing it from
              computer science and information science. Turing Award winner Jim
              Gray called it the "fourth paradigm" of science, driven by the
              data deluge and information technology.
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

export default DataScience;
