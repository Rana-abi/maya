import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";
import Bcis from "../Components/Programs/Undergraduate/BCIS/Bcis";
import L4dc from "./../Components/Programs/Diploma/L4DC/L4dc";
import Footer from "../Components/Footer/Footer";
import ContactMap from "../Components/ContactForm/ContactForm";

const L4dcbm = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Bcis
        mainTitle="Level 4 Diploma in Computing with Business Management (L4DC BM)"
        subTitle="Integrating IT Skills with Core Business Knowledge for a Competitive Career Edge"
        imageSrc="/Graduation.avif"
        altText="Level 5 Diploma in Computing (L5DC)"
      />
      <L4dc
        logoSrc="/ncclogo.png"
        logoAlt="UCLan Logo"
        description="The Level 4 Diploma in Computing (with Business Management) (L4DC BM)) (previously the Level 4 Diploma in Business Information Technology (L4DBIT)) makes up the first year of the NCC Education degree journey. The qualification is equivalent to the first year of an IT degree in the UK university system. "
        brochureLink="/PD_QUS_05-L4DC-BM-Qualification-Unit-Specification-V2.6-1.pdf"
        brochureText="Legacy Specification"
        programmeSheetLink="/L4DC-2.0-Specification-Document-Final_J2024.pdf"
        programmeSheetText="Specification"
        additionalLink="/L4DCBM_B2.0-APR-2024_r0751.pdf"
        additionalText="Programme Sheet"
        content={
          <div>
            <p>
              Students will be given the opportunity to develop essential
              thinking and study skills in IT and business through a balance of
              academic and vocational subjects. They will be able to contribute
              to the development of computer systems and networks, databases and
              websites in a business context, whilst also developing an
              awareness of business needs. The qualification will allow them to
              understand and enter the IT and business profession with the
              necessary knowledge expected within the industry and the ability
              to apply the skills to a range of IT-related functions. On
              successful completion of the qualification students will be able
              to embark on NCC Education’s <a href="/programs/l5dc-bm" className="text-[#00609a] underline">Level 5 Diploma in Computing with
              Business Management (L5DC BM)</a>, which is equivalent to the second
              year of a UK Bachelor’s degree, transfer to a university or pursue
              a career in the IT industry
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
                  Students must complete the 4 core units, 3 specialist units
                  and 1 elective unit{" "}
                </p>
                <strong style={{ color: "#00609a" }}>Four Core Units: </strong>
                <ul className="pl-6 list-disc">
                  <li>Computer Network</li>
                  <li>Computer Systems</li>
                  <li>Databases</li>
                  <li>Front End Web Development</li>
                </ul>
                <br />
                <strong style={{ color: "#00609a" }}>
                  Mandatory Specialist Units :
                </strong>
                <ul className="pl-6 list-disc">
                  <li>eBusiness</li>
                  <li>Essentials of Management</li>
                  <li>Understanding Business Organisations</li>
                </ul>
                <br />
                <strong style={{ color: "#00609a" }}>
                  Elective Units – Choose One :
                </strong>
                <ul className="pl-6 list-disc">
                  <li>Algorithms and Mathematical Concepts for Computing</li>
                  <li>
                    Designing and Developing Object-Oriented Computer Programmes
                  </li>
                  <li>Software Engineering</li>
                </ul>
              </div>
            ),
          },
          {
            title: "Entry Requirements",
            content: (
              <div>
                <strong style={{ color: "#00609a" }}>
                  For entry into the L4DC BM qualification, students
                  must have at least one of the following:
                </strong>
                <ul className="pl-5 list-disc">
                 <li>Minimum GPA of 1.5 in 12 standard Examination by NEB</li>
                  <li>Minimum 45% in CBSE board</li>
                  <li>2 subjects 'A' Level Pass</li>
                  <li>High GAP in their Study</li>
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
                  and Examinations Regulation) to award the Level 4 Diploma in
                  Computing (with Business Management) in England. Ofqual
                  Qualification reference number 600/0624/9.
                </p>
              </div>
            ),
          },
          {
            title: "Academic Progression",
            content: (
              <div>
                <p>
                  Students that complete the NCC Education Level 4 Diploma in
                  Computing (with Business Management) (L4DC BM) can
                </p>
                <br />
                <ul className="pl-5 list-disc">
                  <li>
                    Enrol onto either the NCC Education <a href="/programs/l5dc-bm " className="text-[#00609a] underline">Level 5 Diploma in
                    Computing (with Business Management) (L5DC BM)</a> or the NCC
                    Education <a href="/programs/l5dc-cs" className="text-[#00609a] underline">Level 5 Diploma in Computing (with Cyber Security)
                    (L5DC CS),</a> equivalent to Year 2 of a UK bachelor’s degree.
                  </li>
                  <li>Or apply to Year 2 of a university degree programme.</li>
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

export default L4dcbm;
