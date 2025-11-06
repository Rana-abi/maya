import React from "react";
import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";
import Bcis from "./../Components/Programs/Undergraduate/BCIS/Bcis";
import L4dc from "./../Components/Programs/Diploma/L4DC/L4dc";
import ContactMap from "../Components/ContactForm/ContactForm";


const Cybersecurity = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Bcis
        mainTitle="Short Course in Cyber Security"
        subTitle="Essential Cyber Awareness and Practical Skills for Today’s Digital World"
        imageSrc="/Graduation.avif"
        altText="Short Course in Cyber Security"
      />

      <L4dc
        logoSrc="/ncclogo.png"
        logoAlt="UCLan Logo"
        description={
          <div>
            <h1 className="font-extrabold" style={{ color: "#00609a" }}>
              Cyber Security
            </h1>
            <p>
              Participants will gain knowledge of the fundamental principles,
              underlying theory and practical skills employed in securing
              information and networks.{" "}
            </p>
          </div>
        }
        brochureLink="/Cyber-Security-Short-Course-Specification.pdf"
        brochureText="Unit Specification"
        programmeSheetLink="/NCCEDU-Short-Course-in-Cyber-Security_A4-flyer_2019.pdf"
        programmeSheetText="Flyer"
        additionalLink="/NCCEDU-Short-Course-in-Cyber-Security-A4-Flyer-Infographic_5-Reasons_2020.pdf"
        additionalText="Infographic: 5 Reasons To Study Cyber Security"
        content=""
        aboutTitle=""
        dropdownContent={[
          {
            title: "Overview",
            content: (
              <div>
                <p>
                  The Short Course in Cyber Security will provide participants
                  with knowledge of the fundamental principles, underlying
                  theory and practical skills employed in securing information
                  and networks.
                </p>
                <br />
                <p>
                  It will allow learners to assess the security risks inherent
                  in computer networks and the technologies that can be employed
                  to counter such risks. It covers cryptographic algorithms,
                  including practical examples of breaking codes. As a practical
                  course that teaches the principles of network security and
                  cryptography. Learners will be able to acquire and demonstrate
                  their practical, work ready skills in this field.
                </p>
              </div>
            ),
          },
          {
            title: "Topics",
            content: (
              <div>
                <ul className="pl-5 list-disc">
                  <li>Cryptography Fundamentals</li>
                  <li>Public-Key Infrastructure</li>
                  <li>Web Security</li>
                  <li>Email Security</li>
                  <li>Data Protection</li>
                  <li>Vulnerability Assessment</li>
                  <li>Authentication</li>
                  <li>Access Control</li>
                  <li>Firewalls</li>
                  <li>VPN</li>
                  <li>Remote Access</li>
                  <li>Wireless Security</li>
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
                  <li>Good IT knowledge</li>
                  <li>Good understanding of English</li>
                </ul>
              </div>
            ),
          },
          {
            title: "Related National Occupation Standards",
            content: (
              <div>
                Manage IT/technology security management process, requirements
                and systems.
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

export default Cybersecurity;
