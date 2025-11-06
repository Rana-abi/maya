import React from "react";
import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";
import Department from "../Components/Department/Department";
import Computing from "../Components/Department/Academic/Computing/Computing";
import ContactMap from "../Components/ContactForm/ContactForm";

const Computin = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Department
        mainTitle="Department of Computing and Technology"
        subTitle="Innovate, Create, Transform"
        imageSrc="/l4dc1.jpg"
        altText="Department of Computing and Technology"
      />
      <Computing />
      <ContactMap/>
      <Footer />
    </div>
  );
};

export default Computin;
