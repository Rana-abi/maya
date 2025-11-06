import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";
import Bcis from "./../Components/Programs/Undergraduate/BCIS/Bcis";
import L4dc from "./../Components/Programs/Diploma/L4DC/L4dc";
import ContactMap from "../Components/ContactForm/ContactForm";


const ArtificialIntelligence = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Bcis
        mainTitle="Short Course in Artificial Intelligence"
        subTitle="Unlock the Future with AI—Learn the Fundamentals, Tools, and Real-World Applications"
        imageSrc="/Graduation.avif"
        altText="Short Course in Artificial Intelligence"
      />

      <L4dc
        logoSrc="/ncclogo.png"
        logoAlt="UCLan Logo"
        description={
          <div>
            <h1 className="font-extrabold text-[#00609a]">
              Artificial Intelligence
            </h1>
            <p>
              The Short Course in Artificial Intelligence (AI) is suitable for IT working professionals and graduates.
            </p>
          </div>
        }
        brochureLink="/Short-Course-in-Artificial-Intelligence-Specification-with-Cover-1.pdf"
        brochureText="AI Short Course Specification"
        programmeSheetLink="/Short-Course_AI_Flyer_A4-1.pdf"
        programmeSheetText="Artificial Intelligence Flyer"
        additionalLink=""
        additionalText=""
        content=""
        aboutTitle=""
        dropdownContent={[
          {
            title: "Overview",
            content: (
              <div>
                <p>
                  The Short Course in Artificial Intelligence (AI) short course will provide learners with the foundation and branches of Artificial Intelligence, such as search strategies, knowledge representation and reasoning techniques. This course will also introduce a range of well-known techniques and applications in artificial intelligence, such as fuzzy logic machine learning, expert systems, natural language processing, and intelligent agents.
                </p>
              </div>
            ),
          },
          {
            title: "Topics",
            content: (
              <div>
                <ul className="pl-5 list-disc">
                  <li>Introduction to AI</li>
                  <li>Problem Solving Using Search</li>
                  <li>Knowledge Representation</li>
                  <li>Uncertain Knowledge</li>
                  <li>Fuzzy Logic</li>
                  <li>Machine Learning</li>
                  <li>Neural Networks</li>
                  <li>Genetic Algorithms</li>
                  <li>Expert Systems</li>
                  <li>Natural Language Processing</li>
                  <li>Intelligent Agents</li>
                </ul>
              </div>
            ),
          },
          {
            title: "Entry Requirements",
            content: (
              <div>
                As a minimum, participants should have:
                <ul className="pl-5 list-disc">
                  <li>Good IT knowledge related to subject area</li>
                  <li>Good understanding of English</li>
                  <li>Knowledge of computer science, programming and mathematics/statistics.</li>
                </ul>
              </div>
            ),
          },
          {
            title: "Programming Tools Used",
            content: (
              <div>
                <img src="/Prog-languages-768x97.jpg" alt="Prog-languages-768x97" />
              </div>
            ),
          },
          {
            title: "Sample Materials",
            content: (
              <div>
                <a href="/AI-Short-Course-Sample-Material.pdf" className="pl-6 list-disc underline text-[#00609a]" target="_blank">Sample Materials  (Click to View)</a>
              </div>
            ),
          },
        ]}
      />
      <ContactMap/>
      <Footer />
    </div>
  );
};

export default ArtificialIntelligence;
