import MaintenanceAlert from "./../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "./../Components/NavBar/Navbar";
import Footer from "./../Components/Footer/Footer";
import Department from "../Components/Department/Department";
import FacultyStaff from "../Components/Department/Administration/FacultyStaff";

const FacultyAndStaff = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Department
        mainTitle="Our Faculty and Administrative Team"
        subTitle="Bringing Together Local Expertise and Global Academic Excellence"
        imageSrc="/Department.jpg"
        altText="Department of Cyber Security"
      />
      <FacultyStaff />
      <Footer />
    </div>
  );
};

export default FacultyAndStaff;
