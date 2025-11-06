import React from "react";
import MaintenanceAlert from "./../Components/MaintenanceAlert/MaintenanceAlert";
import ContactMap from "../Components/ContactForm/ContactForm";
import Footer from "../Components/Footer/Footer";
import Department from "../Components/Department/Department";
import Navbar from "../Components/NavBar/Navbar";
import ShortCourses from "../Components/HomePage/ShortCourse";


const Shortcourse = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Department
        mainTitle="Short Courses at Maya British College"
        subTitle="Delivered by NCC Education – Globally Recognized British Qualifications for Future-Ready Skills"
        imageSrc="/l4dc1.jpg"
        altText="Short Courses at Maya British College"
      />
      <ShortCourses/>
      <ContactMap/>
      <Footer/>
    </div>
  );
};

export default Shortcourse;
