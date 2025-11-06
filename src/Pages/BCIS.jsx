import React from "react";
import MaintenanceAlert from "./../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";
import Bcis from "../Components/Programs/Undergraduate/BCIS/Bcis";
import Course from "../Components/Programs/Undergraduate/BCIS/Course";
import ContactMap from "../Components/ContactForm/ContactForm";


const BCIS = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Bcis />
      <Course />
      <ContactMap/>
      <Footer />
    </div>
  );
};

export default BCIS;
