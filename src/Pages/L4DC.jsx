import MaintenanceAlert from "./../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "./../Components/NavBar/Navbar";
import Footer from "./../Components/Footer/Footer";
import Bcis from "../Components/Programs/Undergraduate/BCIS/Bcis";
import L4dc from "./../Components/Programs/Diploma/L4DC/L4dc";
import ContactMap from "../Components/ContactForm/ContactForm";

const L4DC = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Bcis
        mainTitle="Level 4 Diploma in Computing (L4DC)"
        subTitle="Core IT and Computing Skills to Launch Your Academic and Professional Journey"
        imageSrc="/Graduation.avif"
        altText="Level 4 Diploma in Computing (L4DC)g"
      />
      <L4dc
        logoSrc="/ncclogo.png"
        logoAlt="NCC Education Logo"
        description="The NCC Education Level 4 Diploma in Computing (L4DC) is an Ofqual regulated qualification. The qualification makes up the first year of a Computing/ IT degree pathway. The qualification is equivalent to the first year of an IT degree in the UK university system."
        brochureLink="/L4DC-Qualification-Specification-with-Specialisms-V3.4.pdf"
        brochureText="Legacy Specification"
        programmeSheetLink="/L4DC-2.0-Specification-Document-Final_J2024.pdf"
        programmeSheetText="Specification"
        additionalLink="/L3DC_B2.0-Programme-Sheet-2024-1.pdf"
        additionalText="Programme Sheet"
      />
      <ContactMap />
      <Footer />
    </div>
  );
};

export default L4DC;
