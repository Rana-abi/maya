import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";
import Department from "../Components/Department/Department";
import Scholarships from "../Components/Department/Admission/Scholarships/Scholarships";
import ContactMap from "../Components/ContactForm/ContactForm";
import Footer from "../Components/Footer/Footer";

const Scholarship = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Department
        mainTitle="Scholarships"
        subTitle="Rewarding Merit and Supporting Potential — Making Quality Education More Accessible"
        imageSrc="/Department.jpg"
        altText="Scholarships"
      />
      <Scholarships />
      <ContactMap />
      <Footer />
    </div>
  );
};

export default Scholarship;
