import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";
import Department from "../Components/Department/Department";
import MessageFromCEO from "../Components/Aboutus/MessageFromceo";
import ContactMap from "../Components/ContactForm/ContactForm";

const MessageFromchairman = () => {
  const ceoContent = {
    header: "Message from the Chairman",
    logoSrc: "/logo1.png",
    logoAlt: "MAYA College Logo",
    introMessage: [
      "Internationalization and globalization are reshaping education and the world of work, while technology accelerates these changes. The global economy now demands entrepreneurial skills, job flexibility, and continuous learning. Educational institutions must equip students with global knowledge, practical skills, leadership, and strong work ethics.",
      "MAYA British College (MBC) is committed to providing quality education that prepares students for both national development and global engagement. With a strong focus on academic excellence, flexible study options, and graduate employability, MBC offers a supportive learning environment and vibrant student life. In a short time, MBC has earned national and international recognition, and its graduates enjoy high success rates in further studies and quality employment.",
    ],
    chairman: {
      name: "Indra Lal Balami",
      title: "Chairman",
      imageSrc: "/indra-sir.JPG",
    },
    visionContent: [
      {
        question: "What is the Vision of MAYA British College?",
        answer: (
          <div>
            <p>
              MAYA British College envisions becoming a global leader in
              technology education, fostering innovation, leadership, and
              ethical responsibility. We aim to empower students to drive
              national development in Nepal while excelling in the international
              tech industry through cutting-edge programs and partnerships with
              over 20 industry leaders worldwide.
            </p>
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
        mainTitle="Message from the Chairman"
        subTitle="Visionary Leadership Committed to Building a Stronger Educational Future"
        imageSrc="https://png.pngtree.com/thumb_back/fh260/back_pic/00/05/12/275625ebc17dad2.jpg"
        altText="Message from the Chairman"
      />
      <MessageFromCEO content={ceoContent} />
      <ContactMap/>
      <Footer />
    </div>
  );
};

export default MessageFromchairman;
