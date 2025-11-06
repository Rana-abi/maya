import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Home from "./Pages/Home";
import FacultyAndStaff from "./Pages/FacultyAndStaff";
import NotFound from "./Pages/notFound";
import BCIS from "./Pages/BCIS";
import Cybersecurity from "./Pages/Cybersecurity";
import L5DC from "./Pages/L5DC";
import L4DC from "./Pages/L4DC";
import BscCyber from "./Pages/BscCybersecurity";
import Whymaya from "./Pages/Whymaya";
import FeesFunding from "./Pages/Feesfunding";
import Computin from "./Pages/Computin";
import Datascience from "./Pages/Datascience";
import Cybersec from "./Pages/Cybersec";
import Admissionoffice from "./Pages/Admissionoffice";
import Aboutuclan from "./Pages/Aboutuclan";
import NccEducation from "./Pages/NccEducation";
import Credittransfer from "./Pages/Credittransfer";
import PoliciesandRegulations from "./Pages/PoliciesandRegulations";
import L3IFDHES from "./Pages/L3IFDHES";
import Visitus from "./Pages/Visitus";
import Applynow from "./Pages/Applynow";
import L3DC from "./Pages/L3DC";
import L4dcbm from "./Pages/L4dcbm";
import L5dcbm from "./Pages/L5dcbm";
import L5dccs from "./Pages/L5dccs";
import Scholarship from "./Pages/Scholarship";
import Gallery from "./Pages/Gallery";
import MessageFromchairman from "./Pages/MessageFromchairman";
import MessageFromceo from "./Pages/MessageFromceo";
import ArtificialIntelligence from "./Pages/ArtificialIntelligence";
import Data from "./Pages/Data";
import FullStack from "./Pages/FullStack";
import Diploma from "./Pages/Diploma";
import Shortcourse from "./Pages/Shortcourse";
import StickySocialMedia from "./Components/StickySocialMedia/StickySocialMedia";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <ScrollToTop />
        <StickySocialMedia />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programs/business-computing" element={<BCIS />} />
          <Route path="/programs/Bsc_cybersecurity" element={<BscCyber />} />
          <Route path="/programs/CyberSecurity" element={<Cybersecurity />} />
          <Route path="/programs/l3dc" element={<L3DC />} />
          <Route path="/programs/l4dc" element={<L4DC />} />
          <Route path="/programs/l4dc-bm" element={<L4dcbm />} />
          <Route path="/programs/l5dc-bm" element={<L5dcbm />} />
          <Route path="/programs/l5dc" element={<L5DC />} />
          <Route path="/programs/l5dc-cs" element={<L5dccs />} />
          <Route path="/academic/computing" element={<Computin />} />
          <Route path="/academic/data-science" element={<Datascience />} />
          <Route path="/academic/cybersecurity" element={<Cybersec />} />
          <Route path="/programs/L3IFDHES" element={<L3IFDHES />} />
          <Route path="/programs/ArtificialIntelligence" element={<ArtificialIntelligence />} />
          <Route path="/programs/Data Science" element={<Data />} />
          <Route path="/programs/fullStackDevlopment" element={<FullStack />} />
          <Route path="/administration/admissions" element={<Admissionoffice />} />
          <Route path="/about/gallary" element={<Gallery />} />
          <Route path="/about/CEO" element={<MessageFromceo />} />
          <Route path="/about/Chairman-message" element={<MessageFromchairman />} />
          <Route path="/about/uclan" element={<Aboutuclan />} />
          <Route path="/about/ncc-education" element={<NccEducation />} />
          <Route path="/about/credit-transfer" element={<Credittransfer />} />
          <Route path="/admission/why-mbc" element={<Whymaya />} />
          <Route path="/admission/fees-funding" element={<FeesFunding />} />
          <Route path="/admission/scholarship" element={<Scholarship />} />
          <Route path="/administration/policies" element={<PoliciesandRegulations />} />
          <Route path="/VisitUs" element={<Visitus />} />
          <Route path="/apply" element={<Applynow />} />
          <Route path="/administration/faculty-staff" element={<FacultyAndStaff />} />
          <Route path="/Diplomas" element={<Diploma />} />
          <Route path="/ShortCourses" element={<Shortcourse />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;