import React from "react";
import { motion } from "framer-motion";

// Error Boundary Component
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-[95%] sm:max-w-7xl px-4 sm:px-6 lg:px-8 py-12 text-center text-[#000000]/80">
          <h2
            className="text-lg sm:text-xl md:text-2xl font-semibold text-[#00609a] mb-4"
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif" }}
          >
            Something Went Wrong
          </h2>
          <p
            className="text-sm sm:text-base md:text-lg"
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif" }}
          >
            Please try refreshing the page or{" "}
            <a
              href="/contact"
              className="text-[#00609a] hover:underline focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
            >
              contact support
            </a>
            .
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

const FacultyStaff = () => {
  // Leadership Team Data
const leadership = [
  { name: "Indra Lal Balami", role: "Chairman", image: "/indra-sir.JPG" },
  { name: "Er. Dipraj Kayastha", role: "Executive Director", image: "/Deepraj-sir.jpg" },
  { name: "Dr. Niroj Pandey", role: "Technical Advisor", image: "/niroj-sir.jpeg" },
  { name: "Milan Shahi", role: "Administration Head", image: "/1750759749446.jpg" },
  { name: "Sudip Pathak", role: "IT Director", image: "/Sudip.jpg" },
  { name: "Pratik Neupane", role: "Creative Direction", image: "" },
  { name: "Aayusha Kharel", role: "Counsellor", image: "/aayusha.jpg" },
  { name: "Nerika Shrestha", role: "Front Desk Officer", image: "/nerika.jpg" },
  { name: "Abhay Pradhan", role: "Technical Support", image: "/abhay.jpg" },
  { name: "Dipson Adhikari", role: "Technical Support", image: "/dipson.jpg" },
  { name: "Sonu Gurung", role: "content creator", image: "/sonu.jpg" },
  { name: "Samikshya Basnet", role: "content creator", image: "/smaikshya.jpg" },
  { name: "Raju Pun", role: "Support Staff", image: "" },
];

 

  // Determine image based on gender or custom image
  const getImage = (name, customImage) => {
    const femaleNames = ["Aayusha Kharel", "Nerika Shrestha"];
    return customImage
      ? customImage
      : femaleNames.includes(name)
      ? "https://cdn.vectorstock.com/i/1000v/18/98/female-person-icon-profile-sign-vector-18991898.jpg"
      : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_lDmpy7Pt4ffAvlr3htBdW_Md-E37lnRQy9_NlQEMHflHD7kfYkeMKFnvltGQ6eIJe6k&usqp=CAU";
  };

  return (
    <ErrorBoundary>
      <section className="bg-[#ffffff] py-8 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-[95%] sm:max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Leadership Section */}
          <motion.div
            className="mb-8 sm:mb-12 border border-[#000000]/10 rounded-lg p-4 sm:p-6 md:p-8 bg-[#ffffff] shadow-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-lg sm:text-xl md:text-2xl font-semibold text-[#00609a] mb-4 sm:mb-6 text-center"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              Leadership Team
            </h2>
            {/* Highlight Chairman at the top */}
            {leadership
              .filter((member) => member.name === "Indra Lal Balami")
              .map((chairman, index) => (
                <motion.div
                  key={index}
                  className="p-6 mb-6 text-center rounded-lg bg-[#00609a]/5 shadow-lg hover:shadow-xl transition-shadow duration-300"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <img
                    src={getImage(chairman.name, chairman.image)}
                    alt={`${chairman.name} - ${chairman.role}`}
                    className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 mx-auto rounded-full object-cover mb-4 border-4 border-[#00609a]"
                    loading="lazy"
                    onError={(e) =>
                      (e.target.src = "https://via.placeholder.com/150")
                    }
                  />
                  <h3
                    className="text-base sm:text-lg md:text-xl font-semibold text-[#000000]/80"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    }}
                  >
                    {chairman.name}
                  </h3>
                  <p
                    className="text-sm sm:text-base text-[#000000]/60"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    }}
                  >
                    {chairman.role}
                  </p>
                </motion.div>
              ))}
            {/* Rest of the Leadership Team */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
              {leadership
                .filter((member) => member.name !== "Indra Lal Balami")
                .map((member, index) => (
                  <motion.div
                    key={index}
                    className="p-4 rounded-lg bg-[#00609a]/5 shadow-md hover:shadow-lg transition-shadow duration-300"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  >
                    <img
                      src={getImage(member.name, member.image)}
                      alt={`${member.name} - ${member.role}`}
                      className="w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-full object-cover mb-4 border-2 border-[#00609a]"
                      loading="lazy"
                      onError={(e) =>
                        (e.target.src = "https://via.placeholder.com/150")
                      }
                    />
                    <h3
                      className="text-sm sm:text-base md:text-lg font-semibold text-center text-[#000000]/80"
                      style={{
                        fontFamily:
                          "'Inter', 'Roboto', 'Helvetica', sans-serif",
                      }}
                    >
                      {member.name}
                    </h3>
                    <p
                      className="text-xs sm:text-sm text-center text-[#000000]/60"
                      style={{
                        fontFamily:
                          "'Inter', 'Roboto', 'Helvetica', sans-serif",
                      }}
                    >
                      {member.role}
                    </p>
                  </motion.div>
                ))}
            </div>
          </motion.div>

          
          
        </div>
      </section>
    </ErrorBoundary>
  );
};

export default FacultyStaff;
