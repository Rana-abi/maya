import { useNavigate } from "react-router-dom";

const CourseCard = ({ title, provider, description, level, image, link }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (link) {
      navigate(link);
    }
  };

  return (
    <div className="relative h-full group">
      <div className="flex flex-col h-full overflow-hidden transition-all duration-300 bg-[#ffffff] border border-gray-200 shadow-md rounded-lg hover:shadow-lg hover:-translate-y-1 transform-gpu">
        <div className="relative h-20 overflow-hidden bg-gray-100 sm:h-24 md:h-28 lg:h-36">
          {image ? (
            <>
              <img
                src={image}
                alt={title}
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </>
          ) : (
            <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-[#00609a] to-[#004a76]">
              <span className="text-3xl sm:text-4xl font-bold text-[#ffffff] opacity-80">
                {level.charAt(0)}
              </span>
            </div>
          )}
          <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3">
            <span
              className="px-2 py-0.5 sm:px-3 sm:py-1 text-xs sm:text-sm font-semibold text-[#ffffff] rounded-full bg-[#00609a]"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              {level}
            </span>
          </div>
        </div>

        <div className="flex flex-col flex-1 p-3 sm:p-4 md:p-5">
          <div className="flex-1">
            <h3
              className="mb-1 sm:mb-2 text-base sm:text-lg md:text-xl font-bold text-[#000000] line-clamp-2"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              {title}
            </h3>
            <p
              className="mb-2 sm:mb-3 text-xs sm:text-sm font-medium text-[#00609a]"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              Awarded by {provider}
            </p>
            <p
              className="mb-3 sm:mb-4 text-xs sm:text-sm md:text-base text-[#000000]/80 line-clamp-3"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              {description}
            </p>
          </div>

          <button
            onClick={handleClick}
            className="flex items-center justify-center w-full px-3 py-1.5 sm:px-4 sm:py-2 md:py-2.5 text-sm sm:text-base font-semibold text-[#ffffff] transition-all duration-200 rounded-md bg-[#00609a] hover:bg-[#004a76] active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif" }}
            aria-label={`View details for ${title}`}
          >
            View Details
            <svg
              className="w-3 h-3 sm:w-4 sm:h-4 ml-1.5 sm:ml-2 transition-transform group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
