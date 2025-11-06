import Image from "../Components/Aboutus/Image";
import Department from "../Components/Department/Department";
import Footer from "../Components/Footer/Footer";
import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";

const Gallery = () => {
  const imageSources = [
    "/PhotoofMayaCollege.webp",
    "/img2.jpg",
    "/img3.jpg",
    "/indra-sir.JPG",
    "/img6.jpg",
    "/img5.jpg",
    "/img4.jpg",
    "/welcome.jpg",
    "/img7.jpg",
    "/img8.jpg",
    "/img9.jpg",
  ];
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Department
        mainTitle="Gallery"
        subTitle="Experience the Spirit of MAYA — Campus Life, Events, and Academic Highlights Captured in Moments"
        imageSrc="https://www.nccedu.com/wp-content/themes/ncc/images/ncc-fallback-internal-hero.jpg"
        altText="Department of Cyber Security"
      />
      <div className="py-6 sm:py-8 lg:py-12 bg-gray-50">
        <div className="container grid grid-cols-1 gap-6 px-4 mx-auto sm:px-6 lg:px-8 sm:grid-cols-2 lg:grid-cols-3">
          {imageSources.map((src, index) => (
            <Image key={index} src={src} index={index} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Gallery;
