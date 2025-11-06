import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";
import PoliciesRegulations from "../Components/Department/Administration/PoliciesRegulations";
import Footer from "../Components/Footer/Footer";
import Department from "../Components/Department/Department";

const PoliciesandRegulations = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Department
        mainTitle="Policies and Regulations"
        subTitle="Upholding Standards, Ensuring Integrity, and Fostering a Responsible Academic Environment"
        imageSrc="/Department.jpg"
        altText="Department of Cyber Security"
      />
      <PoliciesRegulations />
      <Footer />
    </div>
  );
};

export default PoliciesandRegulations;
