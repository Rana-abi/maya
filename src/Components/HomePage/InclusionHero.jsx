import { NavLink } from "react-router-dom";

const InclusionHero = () => {
  const handleVisitClick = () => {
    window.open("/VisitUs", "_self");
  };

  return (
    <div className="relative overflow-hidden bg-[#ffffff]">
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#00609a] to-transparent opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#00609a] to-transparent opacity-30"></div>
      <div className="mx-auto max-w-[95%] sm:max-w-7xl px-2 sm:px-4 lg:px-6 py-8 sm:py-12 lg:py-16">
        <div className="flex flex-col items-center gap-6 sm:gap-8 lg:flex-row lg:gap-12">
          <div className="w-full space-y-4 lg:w-1/2 sm:space-y-6">
            <h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#00609a] tracking-tight"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              We welcome everyone
            </h1>
            <p
              className="text-sm sm:text-base md:text-lg leading-relaxed text-[#000000]/80"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              True transformation in education happens when diverse values,
              experiences, and perspectives meet in open and respectful
              dialogue. That’s why, as an institution and as a community, we
              remain committed to fostering a more inclusive environment—on our
              campus and in the world around us.
            </p>

            <NavLink
              to="/VisitUs"
              onClick={handleVisitClick}
              className="inline-block px-4 sm:px-6 py-2 sm:py-2.5 text-sm sm:text-base font-semibold text-[#ffffff] transition duration-200 bg-[#00609a] rounded-md hover:bg-[#004a76] shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
              aria-label="Visit Us"
            >
              Visit Us
            </NavLink>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="overflow-hidden rounded-lg shadow-lg">
              <img
                src="/welcome.jpg"
                alt="Inclusive campus environment"
                className="object-cover w-full h-auto transition duration-300 transform hover:scale-102"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-1/4 right-0 w-12 sm:w-16 h-12 sm:h-16 rounded-full bg-[#00609a]/10 translate-y-[-50%]"></div>
      <div className="absolute bottom-1/3 left-0 w-16 sm:w-24 h-16 sm:h-24 rounded-full bg-[#00609a]/10 translate-y-[50%]"></div>
    </div>
  );
};

export default InclusionHero;
