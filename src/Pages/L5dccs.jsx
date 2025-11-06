import React from "react";
import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";
import Bcis from "../Components/Programs/Undergraduate/BCIS/Bcis";
import L4dc from "./../Components/Programs/Diploma/L4DC/L4dc";
import Footer from "../Components/Footer/Footer";
import ContactMap from "../Components/ContactForm/ContactForm";

const L5dccs = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Bcis
        mainTitle="Level 5 Diploma in Computing with Cyber Security (L5DC CS)"
        subTitle="Develop Advanced Computing Expertise with a Focus on Cyber Threats, Defense, and Digital Security"
        imageSrc="/Graduation.avif"
        altText="Level 5 Diploma in Computing (L5DC)"
      />
      <L4dc
        logoSrc="/ncclogo.png"
        logoAlt="UCLan Logo"
        description="The Level 5 Diploma in Computing (with Cyber Security (L5DC CS) (previously Level 5 Diploma in Cyber Security (L5DCS)) makes up the second year of the NCC Education degree journey. This builds upon the knowledge gained during the Level 4 Diploma in Computing (L4DC). "
        brochureLink="/NCCEDU_L5DC-Unit-Specification-with-Specialisms-SUMMER-2021-onward-v03-1.pdf"
        brochureText="Legacy Specification"
        programmeSheetLink="/L5DC-2.0-Specification-Final-2024-2.pdf"
        programmeSheetText="Specification"
        additionalLink="/L5DC-CS_B2.0-Programme-Sheet-2024.pdf"
        additionalText="Programme Sheet"
        content={
          <div>
            <p>
              This qualification is designed to develop the specialist skills
              necessary to protect and secure data systems from ever-increasing
              threats in today’s evolving digital society. A balance of academic
              and vocational learning will provide students with the necessary
              knowledge and skills essential in many cyber-security job roles.
              Upon successful completion of the qualification, students will be
              able to go on to directly pursue a career in cyber security or
              complete the final year of a degree at one of the many
              universities which recognise NCC Education qualifications.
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
                  Students are required to complete six units comprising of Four
                  Specialist units and Two elective units:
                </p>
                <strong style={{ color: "#00609a" }}>
                  Specialist Units Mandatory:
                </strong>
                <ul className="pl-6 list-disc">
                  <li>Business IT Project </li>
                  <li>Computer Forensics and Incident Investigation </li>
                  <li>Ethical Hacking and Information Security Assessments </li>
                  <li>Network Security Threats and Defence Mechanisms </li>
                </ul>
                <br />
                <strong style={{ color: "#00609a" }}>
                  Elective Units (Choose 2){" "}
                </strong>
                <ul className="pl-6 list-disc">
                  <li>Analysis, Designs and Implementation</li>
                  <li>Artificial Intelligence</li>
                  <li>IT Project Management</li>
                  <li>Professional and Career Development in IT </li>
                </ul>
              </div>
            ),
          },
          {
            title: "The EC-Council",
            content: (
              <div>
                <p>
                  The International Council of E-Commerce Consultants, also
                  known as EC-Council, is the world’s largest cyber security
                  technical certification body. Operating in 145 countries
                  globally, they are the owner and developer of the world-famous
                  Certified Ethical Hacker (CEH), Computer Hacking Forensics
                  Investigator (C|HFI), Certified Security Analyst (ECSA),
                  Licence Penetration Testing (Practical) programmes, among
                  others. They have trained and certified over 200,000
                  information security professionals globally that have
                  influenced the cyber security mindset of countless
                  organisations worldwide.
                </p>
                <img
                  src="/EC-COUNCIL-logo-400x171-1.jpg"
                  alt="EC-Council-logo"
                  className="object-contain mb-6 ml-6 h-26"
                />
              </div>
            ),
          },
          {
            title: "Entry Requirements",
            content: (
              <div>
                <p>
                  For entry onto the NCC Education L5DC CS course, students must
                  have at least one of the following:{" "}
                </p>
                <li className="pl-6">
                  NCC Education Level 4 Diploma in Computing (L4DC) or the Level
                  4 Diploma in Computing (with Business Management) (L4DC BM).{" "}
                </li>
                OR
                <li className="pl-6">
                  A local or international qualification, which is deemed to be
                  of a similar level to the NCC Education Level 4 Diploma in
                  Computing (L4DC) or the Level 4 Diploma in Computing (with
                  Business Management) (L4DC BM) qualifications. This must be
                  agreed with NCC Education in advance.{" "}
                </li>
                <br />
                <p>
                  If a potential student’s first language is not English, they
                  must also reach the English Language requirements of either:{" "}
                </p>
                <li className="pl-6">
                  International English Language Testing System (IELTS) minimum
                  score of 5.5 or above
                </li>
              </div>
            ),
          },
          {
            title: "Academic Progression",
            content: (
              <div>
                <p>
                  Students that complete the NCC Education Level 5 Diploma in
                  Computing (with Cyber Security) (L5DC CS) can enrol onto NCC
                  Education’s final year Cyber Security and Networking degree:
                </p>
                <br />
                <li className="pl-6">
                  The BSc (Hons) Cyber Security and Networking degree is
                  validated and awarded by the University of Central Lancashire
                  (UCLan){" "}
                </li>
                OR
                <li className="pl-6">
                  apply to Year 3 of a university degree programme
                </li>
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

export default L5dccs;
