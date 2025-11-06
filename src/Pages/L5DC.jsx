import MaintenanceAlert from "./../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "./../Components/NavBar/Navbar";
import Footer from "./../Components/Footer/Footer";
import Bcis from "../Components/Programs/Undergraduate/BCIS/Bcis";
import L4dc from "./../Components/Programs/Diploma/L4DC/L4dc";
import ContactMap from "../Components/ContactForm/ContactForm";


const L5DC = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Bcis
        mainTitle="Level 5 Diploma in Computing (L5DC)"
        subTitle="Advanced Knowledge in Computing to Prepare for Final-Year University Entry"
        imageSrc="/Graduation.avif"
        altText="Level 5 Diploma in Computing (L5DC)"
      />
      <L4dc
        logoSrc="/ncclogo.png"
        logoAlt="UCLan Logo"
        description="The NCC Education Level 5 Diploma in Computing (L5DC) is an Ofqual regulated qualification. The qualification (with specialisms) makes up the second year of the NCC Education degree journey and builds upon the knowledge gained during the NCC Education Level 4 Diploma in Computing (L4DC) or the NCC Education Level 4 Diploma in Computing with Business Management (L4DC BM), exposing students to greater detail and more advanced topics in a range of areas including database development, information systems analysis, network security and cryptography."
        brochureLink="/L5DC-Qualification-Specification-with-Specialisms-V3.5.pdf"
        brochureText="Legacy Specification"
        programmeSheetLink="/L5DC-2.0-Specification-Final-2024.pdf"
        programmeSheetText="Specification"
        additionalLink="/L5DC_B2.0-Programme-Sheet-2024_r06.pdf"
        additionalText="Programme Sheet"
        content={
          <div>
            <p>
              Students will study a balance of academic and vocational subjects
              in order to provide the necessary knowledge and skills to play a
              significant role in IT organisations. On successful completion of
              the qualification students will be able to complete the final year
              of a degree with the NCC Education{" "}
              <a
                href="/programs/business-computing"
                style={{ color: "#00609a" }}
              >
                <u>Business Computing and Information Systems</u>
              </a>{" "}
              Top Up validated by the University of Central Lancashire (UCLan),
              the University of Greenwich Computing Top-Up delivered at our
              Accredited Partner Centres, at one of the many universities that
              recognise NCC Education qualifications, or pursue a career in the
              IT industry. Only students who complete the Level 5 Diploma with
              Cyber Security (L5DC CS) specialism can then progress onto{" "}
              <a
                href="/programs/Bsc_cybersecurity"
                style={{ color: "#00609a" }}
              >
                <u>BSc (Hons) Cyber Security and Networking</u>
              </a>{" "}
              Top-Up Degree.{" "}
            </p>
          </div>
        }
        aboutTitle=""
        dropdownContent={[
          {
            title: "Units",
            content: (
              <div>
                <p>
                  Students must pass all four specialist units and two elective
                  units{" "}
                </p>
                <br />
                <strong style={{ color: "#00609a" }}>Specialist Units: </strong>
                <ul className="pl-5 list-disc">
                  <li>Networking Security and Cryptography </li>
                  <li>Computing Project </li>
                  <li>Agile Development </li>
                  <li>Mobile App Development </li>
                </ul>
                <strong style={{ color: "#00609a" }}>Elective Units: </strong>
                <ul className="pl-5 list-disc">
                  <li>Data Analysis and Visualisation with Python. </li>
                  <li>Artificial Intelligence</li>
                  <li>Back End Web Development</li>
                  <li>Introduction to Data Science and Big Data</li>
                  <li>IT Project Management</li>
                  <li>Professional and Career Development in IT</li>
                  <li>Analysis, Design and Implementation</li>
                </ul>
              </div>
            ),
          },
          {
            title: "Entry Requirements",
            content: (
              <div>
                <p>
                  For entry onto the NCC Education L5DC qualification students
                  must have at least one of the following:{" "}
                </p>
                <br />
                <ul className="pl-5 list-disc">
                  <li>NCC Education Level 4 Diploma in Computing (L4DC) </li>
                  <br />
                  <p>OR</p>
                  <br />
                  <li>
                    A local or international qualification which is deemed to be
                    of a similar level to the NCC Education L4DC qualification.
                    This must be agreed with NCC Education in advance
                  </li>
                  <br />
                  <p>
                    If a potential student whose first language is not English,
                    they will need to obtain a valid score of 5.5 or above in
                    the International English Language Testing System (IELTS)
                    examination or equivalent.{" "}
                  </p>
                </ul>
                <br />
                <strong style={{ color: "#00609a" }}>
                  Direct Entry at Other Points{" "}
                </strong>
                <ul className="pl-5 list-disc">
                  <p>
                    Many students are expected to join the NCC Education
                    Computing journey at Level 4 or earlier.{" "}
                  </p>
                  <p>
                    However, applications will be accepted for entry at any
                    point and will be accepted, by means of documented evidence,
                    using the following criteria:{" "}
                  </p>
                  <br />
                  <li>
                    The applicant’s general educational background is
                    appropriate for the level of entry.
                  </li>
                  <br />
                  <li>
                    The applicant’s knowledge of computing is both equivalent
                    to, and appropriate for, the level of entry.
                  </li>
                </ul>
              </div>
            ),
          },
          {
            title: "Accreditation Status",
            content: (
              <div>
                <p>
                  NCC Education is accredited to award the Level 5 Diploma in
                  Computing by Ofqual (Office of Qualifications and Examinations
                  Regulation) in England. Ofqual Qualification reference number
                  600/3055/0.
                </p>
              </div>
            ),
          },
          {
            title: "Academic Progression",
            content: (
              <div>
                <p>
                  Students that complete the NCC Education Level 5 Diploma in
                  Computing (L5DC) can enrol onto NCC Education’s final year
                  top-up degrees:
                </p>
                <br />
                <ul className="pl-5 list-disc">
                  <li>
                    The BSc (Hons) Business Computing and Information Systems
                    top-up degree is delivered online by NCC Education and is
                    validated and awarded by the University of Central
                    Lancashire (UCLan){" "}
                  </li>
                  <br />
                  <li>
                    The BSc (Hons) Computing top-up degree is delivered at
                    selected NCC Education Accredited Partner Centres and is
                    awarded by the University of Greenwich{" "}
                  </li>
                  <br />
                  <li>Or apply to Year 3 of a university degree programme.</li>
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

export default L5DC;
