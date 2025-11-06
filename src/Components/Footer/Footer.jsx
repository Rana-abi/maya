import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaLinkedinIn,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-[#00609a] text-[#ffffff]">
      <div className="h-0.5 bg-gradient-to-r from-transparent via-[#ffffff]/30 to-transparent"></div>
      <div className="mx-auto max-w-[95%] sm:max-w-7xl px-2 sm:px-4 lg:px-6 py-8 sm:py-12">
        <div className="flex justify-center mb-6 sm:mb-8 group">
          <Link
            to="/"
            className="relative transition-transform duration-200 group-hover:scale-102"
          >
              <img
              src="/logo2.png"
              alt="MAYA British College Logo"
              className="relative object-contain h-24 sm:h-28 md:h-32"
              loading="lazy"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 mb-6 sm:gap-8 sm:mb-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-3 sm:space-y-4">
            <h3
              className="pb-2 text-base sm:text-lg font-semibold border-b border-[#ffffff]/20"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              Contact Us
            </h3>
            <p className="flex items-start text-xs sm:text-sm md:text-base">
              <svg
                className="w-4 sm:w-5 h-4 sm:h-5 mr-1.5 sm:mr-2 mt-0.5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                ></path>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                ></path>
              </svg>
              Kamal Pokhari, Opposite of Kamal Pokhari Apartment, G.P.O 44600,
              Kathmandu, Nepal
            </p>
            <p className="flex items-center text-xs sm:text-sm md:text-base">
              <svg
                className="w-4 sm:w-5 h-4 sm:h-5 mr-1.5 sm:mr-2 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                ></path>
              </svg>
              +977-9860-140-513, +977-9801901872
            </p>
            <p className="flex items-center text-xs sm:text-sm md:text-base">
              <svg
                className="w-4 sm:w-5 h-4 sm:h-5 mr-1.5 sm:mr-2 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                ></path>
              </svg>
              <a
                href="mailto:info@mayabritish.com"
                className="hover:underline focus:outline-none focus:ring-2 focus:ring-[#ffffff] focus:ring-offset-2 focus:ring-offset-[#00609a]"
                aria-label="Email MAYA British College"
              >
                info@mayabritish.com
              </a>
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <h3
              className="pb-2 text-base sm:text-lg font-semibold border-b border-[#ffffff]/20"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              Opening Hours
            </h3>
            <div className="flex justify-between pb-1 text-xs sm:text-sm md:text-base border-b border-[#ffffff]/10">
              <span className="text-[#ffffff]/80">Sunday - Friday</span>
              <span>7:00 AM - 5:00 PM</span>
            </div>
            <div className="flex justify-between text-xs sm:text-sm md:text-base">
              <span className="text-[#ffffff]/80">Saturday</span>
              <span>Closed</span>
            </div>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <h3
              className="pb-2 text-base sm:text-lg font-semibold border-b border-[#ffffff]/20"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              Our Location
            </h3>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.1695110107294!2d85.3240684770123!3d27.71205207617999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19499bb438c3%3A0x9a1d667662e574db!2sMaya%20College!5e0!3m2!1sen!2snp!4v1750757608362!5m2!1sen!2snp"
              width="100%"
              height="120"
              className="border border-[#ffffff]/20 rounded-md"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="MAYA British College Location"
            ></iframe>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between pt-4 sm:pt-6 text-xs sm:text-sm border-t border-[#ffffff]/20 md:flex-row">
          <div className="flex mb-4 space-x-3 sm:mb-0 sm:space-x-4">
            <a
              href="https://www.facebook.com/profile.php?id=61570093082372"
              className="transition-colors text-[#ffffff]/70 hover:text-[#ffffff] focus:outline-none focus:ring-2 focus:ring-[#ffffff] focus:ring-offset-2 focus:ring-offset-[#00609a]"
              aria-label="Visit MAYA British College on Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="https://www.instagram.com/mayabritishcollege/"
              className="transition-colors text-[#ffffff]/70 hover:text-[#ffffff] focus:outline-none focus:ring-2 focus:ring-[#ffffff] focus:ring-offset-2 focus:ring-offset-[#00609a]"
              aria-label="Visit MAYA British College on Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="https://wa.me/+9779709181202"
              className="transition-colors text-[#ffffff]/70 hover:text-[#ffffff] focus:outline-none focus:ring-2 focus:ring-[#ffffff] focus:ring-offset-2 focus:ring-offset-[#00609a]"
              aria-label="Contact MAYA British College on WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="https://www.linkedin.com/company/maya-british-education/posts/?feedView=all"
              className="transition-colors text-[#ffffff]/70 hover:text-[#ffffff] focus:outline-none focus:ring-2 focus:ring-[#ffffff] focus:ring-offset-2 focus:ring-offset-[#00609a]"
              aria-label="Visit MAYA British College on LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="mailto:edu.mayacollege@gmail.com"
              className="transition-colors text-[#ffffff]/70 hover:text-[#ffffff] focus:outline-none focus:ring-2 focus:ring-[#ffffff] focus:ring-offset-2 focus:ring-offset-[#00609a]"
              aria-label="Email MAYA British College"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaEnvelope className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </div>
          <p
            className="text-[#ffffff]/70"
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif" }}
          >
            © {new Date().getFullYear()} MAYA British College. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
