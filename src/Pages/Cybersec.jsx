import Navbar from "../Components/NavBar/Navbar";
import CyberSecurity from "../Components/Department/Academic/CyberSecurity/CyberSecurity";
import Footer from "../Components/Footer/Footer";
import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Department from "../Components/Department/Department";
import ContactMap from "../Components/ContactForm/ContactForm";

const Cybersec = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Department
        mainTitle="Department of Cyber Security"
        subTitle="Safeguarding the Digital World through Knowledge, Skills, and Innovation"
        imageSrc="/l4dc1.jpg"
        altText="Department of Cyber Security"
      />
      <CyberSecurity />
      <ContactMap/>
      <Footer />
    </div>
  );
};

export default Cybersec;
