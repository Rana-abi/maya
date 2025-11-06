import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ContactMap = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactNo: "",
    message: "",
  });
  const [formError, setFormError] = useState({});
  const [status, setStatus] = useState("");
  const [disableFlag, setDisableFlag] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormError((prev) => ({ ...prev, [name]: "" }));
  };

  const validateHandler = () => {
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = "Name is required!";
    }
    if (!formData.email.trim()) {
      errors.email = "Email is required!";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address!";
    }
    if (!formData.contactNo.trim()) {
      errors.contactNo = "Contact number is required!";
    } else if (!/^\+?\d{7,15}$/.test(formData.contactNo.replace(/\s/g, ""))) {
      errors.contactNo = "Please enter a valid contact number (7-15 digits)!";
    }
    if (!formData.message.trim()) {
      errors.message = "Message is required!";
    }

    if (Object.keys(errors).length > 0) {
      setFormError(errors);
      setStatus("");
      setDisableFlag(false);
      return false;
    }
    setFormError({});
    return true;
  };

  const handleSubmit = async () => {
    setDisableFlag(true);
    setStatus("Hold on till Submitting...");

    const isValid = validateHandler();
    if (!isValid) {
      return false;
    }

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbybOCnMgNq3DadRAmgh42KEPACu8CI_u3rJA_lV2h8ralEzSCuWwHgYYOwVvu3lA4Hf9g/exec",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
          mode: "no-cors",
        }
      );

      setStatus("");
      setIsSuccessModalOpen(true);
      setFormData({
        name: "",
        email: "",
        contactNo: "",
        message: "",
      });
      setDisableFlag(false);
    } catch (error) {
      setStatus(`Error: ${error.message}`);
      console.error("Fetch error details:", error);
      setDisableFlag(false);
    }
  };

  const handleCloseModal = () => {
    setIsSuccessModalOpen(false);
  };

  return (
    <section className="bg-[#ffffff] py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-[95%] sm:max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Success Modal */}
        <AnimatePresence>
          {isSuccessModalOpen && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="relative bg-white rounded-lg shadow-xl p-4 sm:p-6 max-w-[90%] sm:max-w-md"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p
                  className="text-center text-sm sm:text-base text-[#00609a]"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                  }}
                >
                  <img src="/logo1.png" alt="MAYA LOGO" />
                  Thank you! Our college office will contact you soon.<br/>
                  धन्यवाद! हाम्रो कलेज कार्यालयले तपाईंलाई चाँडै सम्पर्क गर्नेछ।

                </p>
                <button
                  onClick={handleCloseModal}
                  className="absolute top-2 right-2 p-1 sm:p-2 bg-[#00609a] text-white rounded-full hover:bg-[#004a76] transition-colors"
                  aria-label="Close success modal"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="flex flex-col gap-6 lg:flex-row sm:gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="w-full lg:w-1/2 bg-[#ffffff] rounded-lg shadow-md p-4 sm:p-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.1695110107294!2d85.3240684770123!3d27.71205207617999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19499de438c3%3A0x9a1d667662e574db!2sMaya%20College!5e0!3m2!1sen!2snp!4v1750757608362!5m2!1sen!2snp"
              width="100%"
              height="400"
              className="border border-[#000000]/10 rounded-md"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Maya College Location"
            ></iframe>
            <motion.h2
              className="mt-4 text-xl sm:text-2xl font-bold text-center text-[#00609a]"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              Maya College Location
            </motion.h2>
          </motion.div>

          <motion.div
            className="w-full lg:w-1/2 bg-[#ffffff] rounded-lg shadow-md p-4 sm:p-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <motion.h2
              className="text-xl sm:text-2xl font-bold text-center text-[#00609a]"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              Any Queries?
            </motion.h2>
            <motion.p
              className="mb-4 sm:mb-6 text-sm sm:text-base text-[#000000]/80 text-center"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              Get in touch to find out more about this course.
            </motion.p>
            <form>
              <motion.div
                className="mb-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                <label
                  className="block mb-2 text-sm sm:text-base font-medium text-[#000000]/80"
                  htmlFor="name"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                  }}
                >
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 border border-[#000000]/20 rounded-md focus:border-[#00609a] focus:ring-2 focus:ring-[#00609a] focus:outline-none transition-colors duration-200"
                  placeholder="Enter your name"
                  aria-required="true"
                  aria-invalid={formError.name ? "true" : "false"}
                />
                {formError.name && (
                  <span
                    className="block mt-1 text-sm text-red-500"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    }}
                  >
                    {formError.name}
                  </span>
                )}
              </motion.div>

              <motion.div
                className="mb-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.6 }}
              >
                <label
                  className="block mb-2 text-sm sm:text-base font-medium text-[#000000]/80"
                  htmlFor="email"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                  }}
                >
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 border border-[#000000]/20 rounded-md focus:border-[#00609a] focus:ring-2 focus:ring-[#00609a] focus:outline-none transition-colors duration-200"
                  placeholder="Enter your email"
                  aria-required="true"
                  aria-invalid={formError.email ? "true" : "false"}
                />
                {formError.email && (
                  <span
                    className="block mt-1 text-sm text-red-500"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    }}
                  >
                    {formError.email}
                  </span>
                )}
              </motion.div>

              <motion.div
                className="mb-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.7 }}
              >
                <label
                  className="block mb-2 text-sm sm:text-base font-medium text-[#000000]/80"
                  htmlFor="contactNo"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                  }}
                >
                  Contact Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="contactNo"
                  name="contactNo"
                  value={formData.contactNo}
                  onChange={handleChange}
                  className="w-full p-3 border border-[#000000]/20 rounded-md focus:border-[#00609a] focus:ring-2 focus:ring-[#00609a] focus:outline-none transition-colors duration-200"
                  placeholder="Enter your contact number"
                  aria-required="true"
                  aria-invalid={formError.contactNo ? "true" : "false"}
                />
                {formError.contactNo && (
                  <span
                    className="block mt-1 text-sm text-red-500"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    }}
                  >
                    {formError.contactNo}
                  </span>
                )}
              </motion.div>

              <motion.div
                className="mb-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.8 }}
              >
                <label
                  className="block mb-2 text-sm sm:text-base font-medium text-[#000000]/80"
                  htmlFor="message"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                  }}
                >
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full p-3 border border-[#000000]/20 rounded-md focus:border-[#00609a] focus:ring-2 focus:ring-[#00609a] focus:outline-none transition-colors duration-200"
                  placeholder="Enter your message"
                  rows="4"
                  aria-required="true"
                  aria-invalid={formError.message ? "true" : "false"}
                />
                {formError.message && (
                  <span
                    className="block mt-1 text-sm text-red-500"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    }}
                  >
                    {formError.message}
                  </span>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.9 }}
              >
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={disableFlag}
                  className={`w-full p-3 text-sm sm:text-base text-[#ffffff] rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2 ${
                    disableFlag
                      ? "bg-[#00609a]/50 cursor-not-allowed"
                      : "bg-[#00609a] hover:bg-[#004a76]"
                  }`}
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                  }}
                  aria-label="Submit Contact Form"
                >
                  Submit
                </button>
              </motion.div>

              {status && (
                <motion.p
                  className={`mt-4 text-center text-sm sm:text-base ${
                    status.includes("Error") ? "text-red-600" : "text-green-600"
                  }`}
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 1 }}
                >
                  {status}
                </motion.p>
              )}
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactMap;