import Whymbc from "./../Components/Department/Admission/Whymbc/Whymbc";
import Navbar from "./../Components/NavBar/Navbar";
import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Footer from "../Components/Footer/Footer";
import Department from "../Components/Department/Department";

const Whymaya = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Department
        mainTitle="Why Choose MAYA British College?"
        subTitle="A Legacy of Excellence, Global Perspectives, and Career-Focused Education"
        imageSrc="/Department.jpg"
        altText="Department of Cyber Security"
      />
      <Whymbc />
      <Footer />
    </div>
  );
};

export default Whymaya;
