import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";
import Bcis from "../Components/Programs/Undergraduate/BCIS/Bcis";
import L4dc from "./../Components/Programs/Diploma/L4DC/L4dc";
import Footer from "../Components/Footer/Footer";
import ContactMap from "../Components/ContactForm/ContactForm";


const L3IFDHES = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Bcis
        mainTitle="Level 3 International Foundation Diploma for Higher Education Studies (L3IFDHES)"
        subTitle="Your Gateway to Global Higher Education — Build Academic, IT, and English Skills"
        imageSrc="/Graduation.avif"
        altText="Level 3 International Foundation Diploma for Higher Education Studies (L3IFDHES)"
      />
      <L4dc
        logoSrc="/ncclogo.png"
        logoAlt="UCLan Logo"
        description={
          <div>
            <h1 className="font-extrabold" style={{ color: "#00609a" }}>
              Pre-university bridging programme
            </h1>
            <p>
              The NCC Education Level 3 International Foundation Diploma for
              Higher Education Studies (L3IFDHES) is an Ofqual regulated
              qualification. It is a pre-university qualification developed by
              UK academics to help you progress successfully to undergraduate
              study.{" "}
            </p>
          </div>
        }
        brochureLink="/IFD_Brochure_2.2-AUG2024_GENERIC_FINAL2.pdf"
        brochureText="L3IFDHES Brochure"
        programmeSheetLink="/L3IFDHES_B2.2-AUG-2024-1.pdf"
        programmeSheetText="NEW Programme Sheet"
        additionalLink="/L3IFDHES-Specification-Document_Final_Sept24.pdf"
        additionalText="NEW Unit Specification"
        content={
          <div>
            <p>
              This pre-university bridging qualification is designed to provide
              an entry route to UK and international university courses, or
              progression onto the NCC Education Level 4 programmes.{" "}
            </p>
          </div>
        }
        aboutTitle=""
        dropdownContent={[
          {
            title: "Overview",
            content: (
              <div>
                <p>
                  The Level 3 International Foundation Diploma for Higher
                  Education Studies (L3IFDHES) is a pre-university qualification
                  that equips students with essential skills in English,
                  mathematics, research, and study techniques. This programme
                  prepares students for direct entry into the first year of an
                  undergraduate degree at internationally recognised
                  universities, covering various disciplines from law and
                  finance to engineering and art.
                </p>
              </div>
            ),
          },
          {
            title: "Units",
            content: (
              <div>
                <p>
                  To complete the qualification a student must study and pass
                  units to the total of 120 credits* based on IELTS score and
                  desired career pathway:
                </p>
                <br />
                <ol className="pl-5 list-decimal">
                  <li>4 core + 2 elective</li>
                  <li>3 core + 3 electives</li>
                  <li>4 core + 1 electives + 2 electives</li>
                  <li>3 core + 2 electives + 2 electives</li>
                </ol>
                <p>
                  <strong style={{ color: "#00609a" }}>
                    Core Units for Students with a score of 4.5≤ IELTS (or
                    equivalent) ≤ 5.5
                  </strong>
                </p>
                <ul className="pl-5 list-disc">
                  <li>Developing English Language Skills</li>
                  <li>English for Academic Purposes</li>
                  <li>Maths for University Study</li>
                  <li>Research and Study Skills for University Study</li>
                </ul>
                <p>
                  (*) These Core Units equate to 80 Units – Students need to
                  choose additional Electives to make up another 40 Units
                </p>
                <br />
                <p>
                  <strong style={{ color: "#00609a" }}>
                    Core Units for Students with IELTS (or equivalent) score of
                    ≥ 5.5
                  </strong>
                </p>
                <br />
                <ul className="pl-5 list-disc">
                  <li>Developing English Language Skills</li>
                  <li>English for Academic Purposes</li>
                  <li>Maths for University Study</li>
                  <li>Research and Study Skills for University Study</li>
                </ul>
                <p>
                  (*) These Core Units equate to 60 Units – Students need to
                  choose additional Electives to make up another 60 Units
                </p>
                <br />
                <p>
                  Choose Elective Units to follow your desired undergraduate
                  pathway:
                </p>
                <br />
                <strong style={{ color: "#00609a" }}>20 Credit Units</strong>
                <br />
                <ul className="pl-5 list-disc">
                  <li>Law for University Study</li>
                  <li>Introductory Accounting</li>
                  <li>Introductory Economics</li>
                  <li>Introduction to Programming with Python</li>
                  <li>International Business</li>
                  <li>Physics for University Study</li>
                  <li>Further Maths for University Study</li>
                  <li>Chemistry for University Study</li>
                  <li>Biology for University Study</li>
                  <li>Digital Art</li>
                  <li>Fine Art</li>
                  <li>Art & Design (General)</li>
                </ul>
                <strong style={{ color: "#00609a" }}>10 Credits Units</strong>
                <ul className="pl-5 list-disc">
                  <li>Introduction to Computer Science</li>
                  <li>Digital World</li>
                </ul>
              </div>
            ),
          },
          {
            title: "Entry Requirements",
            content: (
              <div>
                <strong style={{ color: "#00609a" }}>
                  Students must meet the following entry requirements:
                </strong>
                <ul className="pl-5 list-disc">
                 <li>SEE Graduate</li>
                 <li>A-Level / +2 Dropout</li>
                 <li>Significant Academic Gap</li>
                </ul>
              </div>
            ),
          },
          {
            title: "Academic Progression",
            content: (
              <div>
                <p>
                  Students that complete the NCC Education Level 3 International
                  Foundation Diploma for Higher Education Studies (L3IFDHES)
                  can:
                </p>
                <br />
                <ul className="pl-5 list-disc">
                  <li>
                    Apply to Year 1 of a university degree programme at over 100
                    universities, branch campuses, business schools and
                    professional bodies in 20+ countries
                  </li>
                  <li>
                    Or enrol onto the NCC Education Level 4 Diploma in Computing
                    (L4DC), Level 4 Diploma in Computing (with Business
                    Management) (L4DB BM) or Level 4 Diploma in Business (L4DB),
                    equivalent to Year 1 of a UK bachelor’s degree.
                  </li>
                </ul>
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

export default L3IFDHES;
