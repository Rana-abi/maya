import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";
import Department from "../Components/Department/Department";
import MessageFromCEO from "../Components/Aboutus/MessageFromceo";
import ContactMap from "../Components/ContactForm/ContactForm";

const MsgfromCeo = () => {
  const ceoContent = {
    header: "Message from the Chief Executive Officer",
    logoSrc: "/logo1.png",
    logoAlt: "MAYA College Logo",
    introMessage: [
      "The greatest challenge in education today is preparing students for a rapidly advancing and competitive world. Choosing the right program at the right institution is a crucial decision-one that should offer both academic excellence and a supportive environment",
      "I am pleased to invite you in MAYA British College (MBC), an institution recognized nationally and internationally for its commitment to quality education and graduate employability. At MBC, we take pride in the fact that our graduates continue to find meaningful career opportunities",
      "Our dedicated faculty and management are always ready to support students in developing the skills and knowledge needed to succeed, With access to excellent teaching, practical training, and full student support services, your time at MBC will be both enriching and transformative",
      "Welcome to MBC-- start your British IT journey today !",
    ],
    chairman: {
      name: "Dipraj Kayastha",
      title: "CEO/Exucutive Director",
      imageSrc: "/Deepraj-sir.jpg",
    },
    visionContent: [
      {
        question: "What is the Vision of MAYA British College?",
        answer: (
          <div>
            <p>
              "To be a leading institution in delivering internationally
              recognized, industry-relevant education that empowers students to
              thrive in a global digital future."
            </p>
            <ul className="pl-6 list-disc">
              <li>Providing British-standard academic excellence</li>
              <li>Fostering innovative thinking and practical skills</li>
              <li>
                Creating a supportive, inclusive, and career-focused environment
              </li>
              <li>
                Preparing graduates who are ethically grounded, globally
                competent, and ready to lead in technology and business sectors
              </li>
            </ul>
          </div>
        ),
      },
    ],
  };

  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Department
        mainTitle="Message from the CEO"
        subTitle="Driving Innovation, Academic Excellence, and Student-Centered Growth"
        imageSrc="/Department.jpg"
        altText="Department of Cyber Security"
      />
      <MessageFromCEO content={ceoContent} />
      <ContactMap/>
      <Footer />
    </div>
  );
};

export default MsgfromCeo;
