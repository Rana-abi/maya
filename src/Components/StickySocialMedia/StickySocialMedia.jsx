import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

const StickySocialMedia = () => {
  const socialLinks = [
    {
      name: "WhatsApp",
      icon: FaWhatsapp,
      href: "https://wa.me/+9779709181202",
      color: "#25D366",
      bgColor: "bg-green-500",
      hoverBgColor: "hover:bg-green-600",
    },
    {
      name: "Facebook",
      icon: FaFacebookF,
      href: "https://www.facebook.com/profile.php?id=61570093082372",
      color: "#1877F2",
      bgColor: "bg-blue-600",
      hoverBgColor: "hover:bg-blue-700",
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      href: "https://www.instagram.com/mayabritishcollege/",
      color: "#E4405F",
      bgColor: "bg-pink-500",
      hoverBgColor: "hover:bg-pink-600",
    },
  ];

  return (
    <>
      {/* Sticky Social Media - Left Sidebar (Both Desktop & Mobile) */}
      <div className="fixed left-2 sm:left-4 top-1/2 transform -translate-y-1/2 z-50">
        <div className="flex flex-col space-y-3 sm:space-y-4">
          {socialLinks.map((social, index) => (
            <motion.a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative ${social.bgColor} ${social.hoverBgColor} text-white p-2 sm:p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl`}
              whileHover={{ 
                scale: 1.1,
                rotate: 5,
                transition: { duration: 0.2 }
              }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                delay: index * 0.1,
                duration: 0.5,
                type: "spring",
                stiffness: 100
              }}
              aria-label={`Visit MAYA British College on ${social.name}`}
            >
              <social.icon className="w-4 h-4 sm:w-5 sm:h-5" />
              
              {/* Tooltip - Hidden on mobile to save space */}
              <div className="absolute left-full ml-2 sm:ml-3 px-2 sm:px-3 py-1.5 sm:py-2 bg-gray-900 text-white text-xs sm:text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap hidden sm:block">
                {social.name}
                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 rotate-45"></div>
              </div>
            </motion.a>
          ))}
        </div>
        
        {/* Decorative line - Hidden on mobile to save space */}
        <div className="absolute left-1/2 top-full mt-3 sm:mt-4 w-0.5 h-12 sm:h-16 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 transform -translate-x-1/2 hidden sm:block"></div>
      </div>
    </>
  );
};

export default StickySocialMedia;
