import MaintenanceAlert from "./../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "./../Components/NavBar/Navbar";
import Course from "./../Components/Programs/Undergraduate/BCIS/Course";
import Footer from "./../Components/Footer/Footer";
import Bcis from "../Components/Programs/Undergraduate/BCIS/Bcis";
import ContactMap from "../Components/ContactForm/ContactForm";


const bscCybersecurity = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Bcis
        mainTitle="BSc (Hons) in Cybersecurity & Networking"
        subTitle="Build a Future-Proof Career in Cybersecurity, Network Infrastructure, and Digital Defense"
        imageSrc="/Graduation.avif"
        altText="BSc (Hons) in Cybersecurity & Networking"
      />

      <Course
        description={
          <>
            The BSc (Hons) Cyber Security and Networking degree is delivered
            online by NCC Education and is a natural progression from our Level
            5 Diploma in Computing with Cyber Security. This final year is
            awarded by the University of Central Lancashire (abbreviated UCLan).
            <br />
            <br />
            The programme aims to equip graduates with the knowledge, technical
            and interpersonal skills necessary for taking part in the design,
            implementation, management and security of modern computer systems.
          </>
        }
        brochureLink="/ULCan_Cyber-Security-Brochure-2023_r07.pdf"
        brochureText="BSc Cyber Security & Networking Brochure"
        programmeSheetLink="/BCIS_TOP-UP_UCLan_UPDATE2023_B2B_R02.pdf"
        programmeSheetText="Programme Sheet"
        videoSrc="https://www.nccedu.com/wp-content/uploads/2021/03/Winter-Graduation-2019-Highlights-Part-I.mp4?_=1"
        videoPoster="/uclanlogo.jpg"
        videoCaption="Video courtesy of the University of Central Lancashire (UCLan)"
        aboutTitle=""
        dropdownContent={[
          {
            title: "About the University of Central Lancashire",
            content: (
              <div>
                <img
                  src="/uclanlogo.png"
                  alt="UCLan Logo"
                  className="object-contain h-24 mb-4"
                />
                <p>
                  In 1828 The University of Central Lancashire was founded in
                  Preston, UK as the Institution for the Diffusion of Knowledge.
                </p>
                <br />
                <p>
                  Today UCLan is rated as one of the UK’s highest risers in the
                  National League Table and is one of the UK’s largest
                  universities, with a student and staff community approaching
                  38,000. Internationally the university has academic partners
                  in all regions of the globe.
                </p>
                <br />
                <p>
                  The University of Central Lancashire is rated in the top 3.7%
                  of universities in the world according to the Centre for World
                  University Rankings (CWUR).
                </p>
              </div>
            ),
          },
          {
            title: "Overview",
            content: (
              <div>
                <p>
                  The BSc (Hons) Cyber Security and Networking degree is
                  delivered online by NCC Education and is a natural progression
                  from our Level 5 Diploma in Computing with Cyber Security.
                  This final year is awarded by the University of Central
                  Lancashire (abbreviated UCLan).
                </p>
                <br />
                <p>
                  The programme aims to equip graduates with the knowledge,
                  technical and interpersonal skills necessary for taking part
                  in the design, implementation, management and security of
                  modern computer systems. It will enable them to work as
                  professionally-minded cyber security practitioners able to
                  meet the responsibilities and challenges demanded in the cyber
                  security industry.
                </p>
                <br />
                <p>
                  By working in partnership with CompTIA, graduates of this
                  programme will be offered the opportunity to achieve an
                  additional professional IT certificate in either Cyber
                  Security (CySA+) or Cloud Infrastructure (Cloud+).
                </p>
                <br />
                <p>
                  There are a number of advantages to a degree which is both
                  vocational and academic. This particular programme equips
                  students with technical computing skills that will enable them
                  to enter a number of varied senior roles in the following
                  areas:
                </p>
                <ul className="pl-5 list-disc">
                  <li>Security Analyst</li>
                  <li>Security Engineer</li>
                  <li>Security Consultant/Specialist</li>
                  <li>Database Administrator</li>
                  <li>Systems Analysis</li>
                  <li>Systems Analysis</li>
                </ul>
              </div>
            ),
          },
          {
            title: "Entry Requirement",
            content: (
              <div>
                <p>Enrol with one of the following qualifications:</p>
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
            title: "How Students Study",
            content:
              "Units comprise of weekly video lectures, tutorial exercises, discussion forums and live chat sessions with subject experts. Students will have the opportunity to interact with other students from around the world.",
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
            <p  className="font-bold text-[#00609a]">2 Year</p>
            <div className="flex flex-wrap gap-4">           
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
            </div><br /><br />
                        <p  className="font-bold text-[#00609a]">3 Year</p>
            <div className="flex flex-wrap gap-32">
              <div>
                <ul className="pl-6 list-disc">
                <li>Advanced Database Management Systems</li>
                <li>Corporate Communication Systems Management</li>
                <li>Cloud and Virtualisation Security</li>
                <li>Information Systems Project</li>
                <li>Cyber Security Management</li>
              </ul>
              </div>
              </div>
          </div>
        </div>
      ),
    },
          {
            title: "Immersive Labs",
            content:
              "NCC Education has partnered with Immersive Labs to offer students the opportunity to gain hands on experience in tackling cybersecurity challenges using a cloud-based platform. This will be utilised by the Module Leaders to offer a greater depth of understanding to cyber security challenges faced by organisations.",
          },
          {
            title: "Academic Resources and Time Management",
            content:
              "Units comprise access to weekly video lectures, tutorial exercises, discussion forums, and access to live chat sessions with subject experts. Students will have the opportunity to interact with other students from around the world.",
          },
          {
            title: "What’s Next?",
            content: (
              <div>
                <p>
                  With the relevant management experience, graduates of the
                  programme are also eligible for entry onto the Level 7 Diploma
                  in Business Management (L7DBM) awarded by NCC Education and
                  now available online or face to face. Upon successful
                  completion of the L7DBM, students are able to progress onto a
                  number of MSc qualifications. Alternatively, graduates can
                  continue their studies with the University of Central
                  Lancashire by entering onto a number of related MSc
                  programmes.
                </p>
              </div>
            ),
          },
        ]}
        applyLink="#apply"
        applyButtonText="Apply Now"
      />
      <ContactMap/>
      <Footer />
    </div>
  );
};

export default bscCybersecurity;
