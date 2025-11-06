import React from "react";
import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import DataScience from "../Components/Department/Academic/DataScience/DataScience";
import Navbar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";
import Department from "../Components/Department/Department";
import ContactMap from "../Components/ContactForm/ContactForm";

const Datascience = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Department
        mainTitle="Department of Data Science"
        subTitle="Empowering the Future with Data-Driven Intelligence and Innovation"
        imageSrc="/l4dc1.jpg"
        altText="Department of Data Science"
      />

      <DataScience />
      <ContactMap/>
      <Footer />
    </div>
  );
};

export default Datascience;
