import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";
import AdmissionOffice from "./../Components/Department/Administration/AdmissionOffice";
import Department from "../Components/Department/Department";

const Admissionoffice = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Department
        mainTitle="Office of Admissions"
        subTitle="Your Journey Begins Here — Guiding You from Application to Enrollment"
        imageSrc="/Department.jpg"
        altText="Department of Cyber Security"
      />
      <AdmissionOffice />
      <Footer />
    </div>
  );
};

export default Admissionoffice;
