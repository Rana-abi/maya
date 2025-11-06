import React from "react";
import MaintenanceAlert from "./../Components/MaintenanceAlert/MaintenanceAlert";
import Footer from "./../Components/Footer/Footer";
import Navbar from "../Components/NavBar/Navbar";
import Bcis from "../Components/Programs/Undergraduate/BCIS/Bcis";
import L4dc from "./../Components/Programs/Diploma/L4DC/L4dc";
import ContactMap from "../Components/ContactForm/ContactForm";


const L3DC = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Bcis
        mainTitle="Level 3 Diploma in Computing (L3DC)"
        subTitle="Foundation Skills in Computing to Prepare for Higher Education and IT Careers"
        imageSrc="/Graduation.avif"
        altText="Level 5 Diploma in Computing (L5DC)"
      />
      <L4dc
        logoSrc="/ncclogo.png"
        logoAlt="UCLan Logo"
        description="The NCC Education Level 3 Diploma in Computing (L3DC) is an Ofqual-regulated qualfication. It is a general qualification that introduces the field of computing and equips students to show key transferable study skills, mathematical competency, and an understanding of the essential concepts of IT and practical computing skills. "
        brochureLink="/PD_QUS_03-L3DC-Qualification-Unit-Specification-V2.5-2.pdf"
        brochureText="Legacy Specification"
        programmeSheetLink="/L3DC-Specification-Document-2024-Final-1.pdf"
        programmeSheetText="New Specification"
        additionalLink="/L3DC_B2.0-Programme-Sheet-2024-1.pdf"
        additionalText="Programme Sheet"
        content={
          <div>
            <p>
              In addition, successful candidates will fulfil the main entry
              requirements for the NCC Education{" "}
              <a href="/programs/l4dc" style={{ color: "#00609a" }}>
                <u>Level 4 Diploma in Computing (L4DC)</u>
              </a>{" "}
              or{" "}
              <a href="/programs/l4dc-bm" style={{ color: "#00609a" }}>
                <u>
                  {" "}
                  Level 4 Diploma in Computing with Business Management (L4DB
                  BM)
                </u>
              </a>
              , as well as opening up opportunities to access a range of higher
              education courses or employment. Examples of higher education
              opportunities include, but are not limited to, progressing to
              university degrees in:
            </p>
            <ul className="pl-10 list-disc">
              <li>Software Engineering</li>
              <li>Computer Science</li>
              <li>Computer Networking Systems</li>
              <li>Digital Media Technology</li>
              <li>Computer Forensics and Security</li>
            </ul>
            <p>Examples of employment opportunities include roles such as:</p>
            <ul className="pl-10 list-disc">
              <li>IT Helpdesk Professional</li>
              <li>Data Entry Clerk</li>
              <li>IT Support Technician and Computer Service</li>
              <li>Repair Technician</li>
            </ul>
            <br />
            <p>
              {" "}
              The Level 3 Diploma in Computing syllabus and assessment is
              suitable for students aged 16-19 as well as adult learners.
            </p>
          </div>
        }
        aboutTitle=""
        dropdownContent={[
          {
            title: "Units",
            content: (
              <div>
                <ul className="pl-6 list-disc">
                  <li>Study and Presentation Skills </li>
                  <li>Digital World </li>
                  <li>Introduction to Computer Science </li>
                  <li>Introduction to Programming with Python </li>
                  <li>Mathematical Skills for Computing </li>
                </ul>
              </div>
            ),
          },
          {
            title: "Entry Requirements",
            content: (
              <div>
                <p>
                  For entry onto the NCC Education L3DC qualification, Students
                  must meet the following entry requirements:
                </p>
                <ul className="pl-6 list-disc">
                  <li>SEE Graduate</li>
                  <li>A-Level / +2 Dropout</li>
                  <li>Significant Academic Gap</li>
                </ul>
              </div>
            ),
          },
          {
            title: "Accreditation Status",
            content: (
              <div>
                <p>
                  NCC Education is regulated by Ofqual (Office of Qualifications
                  and Examinations Regulation) to award the Level 3 Diploma in
                  Computing in England. Ofqual Qualification reference number
                  600/6416/X.
                </p>
              </div>
            ),
          },
          {
            title: "Academic Progression",
            content: (
              <div>
                <p>
                  Students that complete the Level 3 Diploma in Computing (L3DC)
                  can:
                </p>
                <br />
                <ul className="pl-5 list-disc">
                  <li>
                    Enrol onto the NCC Education{" "}
                    <a href="/programs/l4dc" style={{ color: "#00609a" }}>
                      <u>Level 4 Diploma in Computing (L4DC)</u>
                    </a>
                    , equivalent to Year 1 of a UK bachelor’s degree{" "}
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

export default L3DC;
