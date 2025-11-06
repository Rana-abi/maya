import React from "react";
import MaintenanceAlert from "./../Components/MaintenanceAlert/MaintenanceAlert";
import ContactMap from "../Components/ContactForm/ContactForm";
import Footer from "../Components/Footer/Footer";
import Department from "../Components/Department/Department";
import Navbar from "../Components/NavBar/Navbar";
import Diplomas from "../Components/HomePage/Diplomas";

const Diploma = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Department
        mainTitle="Diploma Courses at Maya British College"
        subTitle="Earn a Prestigious British Qualification Through NCC Education, UK"
        imageSrc="/l4dc1.jpg"
        altText="Diploma Courses at Maya British College"
      />
      <Diplomas/>
      <ContactMap/>
      <Footer/>
    </div>
  );
};

export default Diploma;
