import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";
import Fees from "./../Components/Department/Admission/Fees/Fees";
import Department from "../Components/Department/Department";
import ContactMap from "../Components/ContactForm/ContactForm";

const FeesFunding = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Department
        mainTitle="Fees and Funding?"
        subTitle=""
        imageSrc="/Department.jpg"
        altText="Department of Cyber Security"
      />
      <Fees />
      <ContactMap/>
      <Footer />
    </div>
  );
};

export default FeesFunding;
