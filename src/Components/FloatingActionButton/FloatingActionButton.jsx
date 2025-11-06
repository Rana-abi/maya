import { motion } from "framer-motion";
import { FaPlus, FaTimes, FaGraduationCap, FaPhone, FaEnvelope } from "react-icons/fa";

const FloatingActionButton = () => {
  const actions = [
    {
      icon: FaGraduationCap,
      label: "Apply Now",
      href: "/apply",
      color: "bg-gradient-to-r from-blue-600 to-blue-700",
      hoverColor: "hover:from-blue-700 hover:to-blue-800",
    },
    {
      icon: FaPhone,
      label: "Call Us",
      href: "tel:+9779860140513",
      color: "bg-gradient-to-r from-green-600 to-green-700",
      hoverColor: "hover:from-green-700 hover:to-green-800",
    },
    {
      icon: FaEnvelope,
      label: "Email",
      href: "mailto:edu.mayacollege@gmail.com",
      color: "bg-gradient-to-r from-purple-600 to-purple-700",
      hoverColor: "hover:from-purple-700 hover:to-purple-800",
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.div
        className="relative"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      >
        {/* Action Buttons */}
        <motion.div
          className="absolute bottom-16 right-0 space-y-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {actions.map((action, index) => (
            <motion.a
              key={action.label}
              href={action.href}
              className={`group flex items-center space-x-3 ${action.color} ${action.hoverColor} text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
              whileHover={{ x: -5 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
            >
              <action.icon className="w-5 h-5" />
              <span className="text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {action.label}
              </span>
            </motion.a>
          ))}
        </motion.div>

        {/* Main FAB Button */}
        <motion.button
          className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-full shadow-strong hover:shadow-2xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/50"
          whileHover={{ scale: 1.1, rotate: 180 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.3 }}
          aria-label="Quick Actions"
        >
          <motion.div
            className="flex items-center justify-center w-full h-full"
            animate={{ rotate: 0 }}
            transition={{ duration: 0.3 }}
          >
            <FaPlus className="w-6 h-6" />
          </motion.div>
        </motion.button>
      </motion.div>
    </div>
  );
};

export default FloatingActionButton;
