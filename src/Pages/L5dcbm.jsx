import React from "react";
import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";
import Bcis from "../Components/Programs/Undergraduate/BCIS/Bcis";
import L4dc from "./../Components/Programs/Diploma/L4DC/L4dc";
import Footer from "../Components/Footer/Footer";
import ContactMap from "../Components/ContactForm/ContactForm";

const L5dcbm = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Bcis
        mainTitle="Level 5 Diploma in Computing with Business Management (L5DC BM)"
        subTitle="Advanced IT and Business Skills to Prepare for Final-Year Entry or the Modern Workforce"
        imageSrc="/Graduation.avif"
        altText="Level 5 Diploma in Computing (L5DC)"
      />
      <L4dc
        logoSrc="/ncclogo.png"
        logoAlt="UCLan Logo"
        description="The Level 5 Diploma in Computing (with Business Management) (L5DC BM) (previously the Level 5 Diploma in Business IT (L5DBIT)) makes up the second year of the NCC Education degree journey and builds upon the knowledge gained during the NCC Education Level 4 Diploma in Business Information Technology (L4DBIT)."
        brochureLink="/NCCEDU_L5DC-Unit-Specification-with-Specialisms-SUMMER-2021-onward-v03-1-1.pdf"
        brochureText="Legacy Specification"
        programmeSheetLink="/L5DC-2.0-Specification-Final-2024-1.pdf"
        programmeSheetText="Specification"
        additionalLink="/L5DC-BM_B2.0-Programme-Sheet-2024.pdf"
        additionalText="Programme Sheet"
        content={
          <div>
            <p>
              Students will be exposed to more advanced topics in a range of
              areas including information systems analysis, database development
              and the principles of business operations. Students will study a
              balance of academic and vocational subjects in order to provide
              the necessary knowledge and skills to play a significant role in
              IT and business organisations. On successful completion of the
              qualification, students will be able to complete the final year of
              a degree with the NCC Education Business Computing and Information
              Systems Top Up validated by the University of Central Lancashire
              (UCLan), the University of Greenwich Business Information
              Technology Top Up delivered at our Accredited Partner Centres, at
              one of the many universities that recognise NCC Education
              qualifications, or pursue a career in the IT industry.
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
                  Candidates must pass all four core units and two elective
                  units
                </p>
                <strong style={{ color: "#00609a" }}>Core Units:</strong>
                <ul className="pl-6 list-disc">
                  <li>Information Systems and Organisations</li>
                  <li>Principles of Business Operations</li>
                  <li>Business IT Project</li>
                  <li>IT Project Management</li>
                </ul>
                <br />
                <strong style={{ color: "#00609a" }}>Elective:</strong>
                <ul className="pl-6 list-disc">
                  <li>Artificial Intelligence</li>
                  <li>Back End Web Development</li>
                  <li>Data Analysis and Visualisation with Python</li>
                  <li>Introduction to Data Science and Big Data</li>
                  <li>Professional and Career Development in IT</li>
                </ul>
              </div>
            ),
          },
          {
            title: "Entry Requirements",
            content: (
              <div>
                <p>
                  For entry onto the NCC Education L5DC BM qualification
                  students must have at least one of the following:
                </p>
                <br />
                <li className="pl-10">
                  NCC Education Level 4 Diploma in Computing in Business
                  Management (L4DC BM) or an NCC Education Level 4 Diploma in
                  Computing (L4DC)
                </li>
                OR
                <li className="pl-10">
                  A local or international qualification which is deemed to be
                  of a similar level to the NCC Education L4DC BM qualification.
                  This must be agreed with NCC Education in advance
                </li>
                <br />
                <p>Direct Entry at Other Points</p>
                <br />
                <p>
                  Most students are expected to join the NCC Education Computing
                  journey at Level 4 or earlier.
                </p>
                <br />
                <p>
                  However, applications will be accepted for entry at any point
                  and will be accepted, by means of documented evidence, using
                  the following criteria:
                </p>
                <li className="pl-10">
                  The applicant’s general educational background is appropriate
                  for the level of entry.
                </li>
                <li className="pl-10">
                  The applicant’s knowledge of computing is both equivalent to,
                  and appropriate for, the level of entry.
                </li>
              </div>
            ),
          },
          {
            title: "Accreditation Status",
            content: (
              <div>
                <p>
                  NCC Education is accredited to award the Level 5 Diploma in
                  Computing (with Business Management) by Ofqual (Office of
                  Qualifications and Examinations Regulation) in England. Ofqual
                  Qualification reference number 600/3049/5.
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
                  BCIS or Computing top-up degrees:
                </p>
                <br />
                <p>
                  The BSc (Hons) Business Computing and Information Systems
                  top-up degree is delivered online by NCC Education and is
                  validated and awarded by the University of Central Lancashire
                  (UCLan)
                </p>
                <br />
                <p>
                  The BSc (Hons) Computing top-up degree is delivered at
                  selected NCC Education Accredited Partner Centres and is
                  awarded by the University of Greenwich
                </p>
                <br />
                <p>Or apply to Year 3 of a university degree programme.</p>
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

export default L5dcbm;
