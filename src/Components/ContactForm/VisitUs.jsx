
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const VisitUs = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    preferredContactMethod: [],
    interests: [],
    connectionMethod: "",
    preferredDate: "",
    preferredTimeSlot: [],
    message: "",
    howHeard: [],
  });
  const [formError, setFormError] = useState(null);
  const [status, setStatus] = useState("");
  const [disableFlag, setDisableFlag] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => {
        const updatedArray = checked
          ? [...prev[name], value]
          : prev[name].filter((item) => item !== value);
        return { ...prev, [name]: updatedArray };
      });
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const validateHandler = () => {
    const errors = {};
    if (!formData.fullName) errors.fullName = "Full Name is required!";
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Valid Email Address is required!";
    }
    if (
      !formData.phoneNumber ||
      !/^\+?\d{10,15}$/.test(formData.phoneNumber)
    ) {
      errors.phoneNumber = "Valid Phone Number is required!";
    }
    if (formData.preferredContactMethod.length === 0)
      errors.preferredContactMethod =
        "At least one contact method is required!";
    if (formData.interests.length === 0)
      errors.interests = "At least one interest is required!";
    if (!formData.connectionMethod)
      errors.connectionMethod = "Connection method is required!";
    if (!formData.preferredDate)
      errors.preferredDate = "Preferred date is required!";
    if (formData.preferredTimeSlot.length === 0)
      errors.preferredTimeSlot = "At least one time slot Driftwood!";
    if (formData.howHeard.length === 0)
      errors.howHeard = "Please select how you heard about us!";

    if (Object.keys(errors).length > 0) {
      setFormError(errors);
      setStatus("");
      setDisableFlag(false);
      return false;
    }
    setFormError(null);
    return true;
  };

  const handleSubmit = async () => {
    setDisableFlag(true);
    setStatus("Submitting...");

    const isValid = validateHandler();
    if (!isValid) return false;

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbx76_qZABLdRKOvq4qAIYvTadjOJ4N-U9q-YdWFtfLwDTQTn-M8Ij1qhz_wuxmINR06vw/exec",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
          mode: "no-cors",
        }
      );

      setIsSuccessModalOpen(true);
      setStatus("");
      setFormData({
        fullName: "",
        email: "",
        phoneNumber: "",
        preferredContactMethod: [],
        interests: [],
        connectionMethod: "",
        preferredDate: "",
        preferredTimeSlot: [],
        message: "",
        howHeard: [],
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
    <>
      <style>
        {`
          @media (max-width: 640px) {
            .form-container {
              padding: 1rem;
            }
            .modal-content {
              max-height: 80vh;
              overflow-y: auto;
            }
            .checkbox-group {
              gap: 0.5rem;
            }
          }
          @media (min-width: 641px) and (max-width: 1024px) {
            .form-container {
              padding: 1.5rem;
            }
          }
        `}
      </style>
      <section className="bg-[#ffffff] py-6 sm:py-8 lg:py-12">
        <div className="mx-auto max-w-[95%] sm:max-w-3xl lg:max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="bg-[#ffffff] p-4 sm:p-6 md:p-8 rounded-lg shadow-md form-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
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
                    className="relative bg-white rounded-lg shadow-xl p-4 sm:p-6 w-full max-w-[90%] sm:max-w-lg modal-content"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p
                      className="text-center text-sm sm:text-base text-[#00609a]"
                      style={{
                        fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                      }}
                    >
                      <img
                        src="/logo1.png"
                        alt="Maya College"
                        className="w-24 mx-auto mb-4 sm:w-32"
                      />
                      Thank you for your interest in MAYA College! माया कलेजमा तपाईंको
                      चासोको लागि धन्यवाद! <br />
                      Your request has been successfully received! Our team will
                      contact you soon to arrange your visit or consultation. <br />
                      तपाईंको अनुरोध सफलतापूर्वक प्राप्त भएको छ। हाम्रो टोलीले तपाईंलाई
                      चाँडै सम्पर्क गर्नेछ।
                    </p>
                    <button
                      onClick={handleCloseModal}
                      className="absolute top-2 right-2 p-1.5 sm:p-2 bg-[#00609a] text-white rounded-full hover:bg-[#004a76] transition-colors"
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

            <motion.h2
              className="text-lg sm:text-xl md:text-2xl font-semibold text-[#00609a] mb-4 sm:mb-6 text-center"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Visit Us
            </motion.h2>
            <form>
              <motion.div
                className="mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <label
                  className="block mb-1 sm:mb-2 text-sm sm:text-base font-medium text-[#000000]/80"
                  htmlFor="fullName"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  Full Name <span className="text-[#ff0000]">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full p-2 sm:p-3 text-sm sm:text-base border border-[#000000]/20 rounded-md focus:border-[#00609a] focus:ring-2 focus:ring-[#00609a] focus:outline-none transition-colors duration-200"
                  placeholder="Enter your full name"
                  aria-required="true"
                />
                {formError?.fullName && (
                  <span
                    className="block mt-1 text-xs sm:text-sm text-[#ff0000]"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    {formError.fullName}
                  </span>
                )}
              </motion.div>

              <motion.div
                className="mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <label
                  className="block mb-1 sm:mb-2 text-sm sm:text-base font-medium text-[#000000]/80"
                  htmlFor="email"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  Email Address <span className="text-[#ff0000]">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-2 sm:p-3 text-sm sm:text-base border border-[#000000]/20 rounded-md focus:border-[#00609a] focus:ring-2 focus:ring-[#00609a] focus:outline-none transition-colors duration-200"
                  placeholder="Enter your email"
                  aria-required="true"
                />
                {formError?.email && (
                  <span
                    className="block mt-1 text-xs sm:text-sm text-[#ff0000]"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    {formError.email}
                  </span>
                )}
              </motion.div>

              <motion.div
                className="mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <label
                  className="block mb-1 sm:mb-2 text-sm sm:text-base font-medium text-[#000000]/80"
                  htmlFor="phoneNumber"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  Phone Number <span className="text-[#ff0000]">*</span>
                </label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="w-full p-2 sm:p-3 text-sm sm:text-base border border-[#000000]/20 rounded-md focus:border-[#00609a] focus:ring-2 focus:ring-[#00609a] focus:outline-none transition-colors duration-200"
                  placeholder="Enter your phone number"
                  aria-required="true"
                />
                {formError?.phoneNumber && (
                  <span
                    className="block mt-1 text-xs sm:text-sm text-[#ff0000]"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    {formError.phoneNumber}
                  </span>
                )}
              </motion.div>

              <motion.div
                className="mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <label
                  className="block mb-1 sm:mb-2 text-sm sm:text-base font-medium text-[#000000]/80"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  Preferred Contact Method{" "}
                  <span className="text-[#ff0000]">*</span>
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 checkbox-group">
                  {[
                    "Phone Call",
                    "Email",
                    "WhatsApp",
                    "Viber",
                    "SMS",
                    "Other",
                  ].map((method) => (
                    <div key={method} className="flex items-center mb-2">
                      <input
                        type="checkbox"
                        name="preferredContactMethod"
                        value={method}
                        checked={formData.preferredContactMethod.includes(method)}
                        onChange={handleChange}
                        className="mr-2 h-4 w-4 text-[#00609a] border-[#000000]/20 rounded focus:ring-[#00609a]"
                        aria-label={`Select ${method}`}
                      />
                      <label
                        className="text-sm sm:text-base text-[#000000]/80"
                        style={{
                          fontFamily:
                            "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                        }}
                      >
                        {method}
                      </label>
                    </div>
                  ))}
                </div>
                {formError?.preferredContactMethod && (
                  <span
                    className="block mt-1 text-xs sm:text-sm text-[#ff0000]"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    {formError.preferredContactMethod}
                  </span>
                )}
              </motion.div>

              <motion.div
                className="mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <label
                  className="block mb-1 sm:mb-2 text-sm sm:text-base font-medium text-[#000000]/80"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  What are you interested in?{" "}
                  <span className="text-[#ff0000]">*</span>
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    "BSc (Hons) in Business Computing & Information Systems (BCIS)",
                    "BSc (Hons) in Cybersecurity & Networking",
                    "Level 3 Diploma in Computing",
                    "Level 4 Diploma in Computing",
                    "Level 4 Diploma in Computing with Business Management",
                    "Level 5 Diploma in Computing",
                    "Level 5 Diploma in Computing with Business Management",
                    "Level 5 Diploma in Computing with Cyber Security",
                    "Level 3 International Foundation Diploma for Higher Education Studies (L3IFDHES)",
                    "Short Course in Cyber Security",
                    "Short Course in Artificial Intelligence",
                    "Short Course in Data Science",
                    "Full Stack Development with MERN Stack",
                  ].map((interest) => (
                    <div key={interest} className="flex items-center mb-2">
                      <input
                        type="checkbox"
                        name="interests"
                        value={interest}
                        checked={formData.interests.includes(interest)}
                        onChange={handleChange}
                        className="mr-2 h-4 w-4 text-[#00609a] border-[#000000]/20 rounded focus:ring-[#00609a]"
                        aria-label={`Select ${interest}`}
                      />
                      <label
                        className="text-sm sm:text-base text-[#000000]/80"
                        style={{
                          fontFamily:
                            "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                        }}
                      >
                        {interest}
                      </label>
                    </div>
                  ))}
                </div>
                {formError?.interests && (
                  <span
                    className="block mt-1 text-xs sm:text-sm text-[#ff0000]"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    {formError.interests}
                  </span>
                )}
              </motion.div>

              <motion.div
                className="mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                <label
                  className="block mb-1 sm:mb-2 text-sm sm:text-base font-medium text-[#000000]/80"
                  htmlFor="connectionMethod"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  How would you like to connect with us?{" "}
                  <span className="text-[#ff0000]">*</span>
                </label>
                <select
                  id="connectionMethod"
                  name="connectionMethod"
                  value={formData.connectionMethod}
                  onChange={handleChange}
                  className="w-full p-2 sm:p-3 text-sm sm:text-base border border-[#000000]/20 rounded-md focus:border-[#00609a] focus:ring-2 focus:ring-[#00609a] focus:outline-none transition-colors duration-200"
                  aria-required="true"
                >
                  <option value="">Select an option</option>
                  <option value="Schedule a Campus Visit">
                    Schedule a Campus Visit
                  </option>
                  <option value="Request Online Counselling">
                    Request Online Counselling
                  </option>
                  <option value="Request Phone Callback">
                    Request Phone Callback
                  </option>
                  <option value="General Information Only">
                    General Information Only
                  </option>
                </select>
                {formError?.connectionMethod && (
                  <span
                    className="block mt-1 text-xs sm:text-sm text-[#ff0000]"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    {formError.connectionMethod}
                  </span>
                )}
              </motion.div>

              <motion.div
                className="mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <label
                  className="block mb-1 sm:mb-2 text-sm sm:text-base font-medium text-[#000000]/80"
                  htmlFor="preferredDate"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  Preferred Date for Visit / Call / Counselling{" "}
                  <span className="text-[#ff0000]">*</span>
                </label>
                <input
                  type="date"
                  id="preferredDate"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  className="w-full p-2 sm:p-3 text-sm sm:text-base border border-[#000000]/20 rounded-md focus:border-[#00609a] focus:ring-2 focus:ring-[#00609a] focus:outline-none transition-colors duration-200"
                  aria-required="true"
                />
                {formError?.preferredDate && (
                  <span
                    className="block mt-1 text-xs sm:text-sm text-[#ff0000]"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    {formError.preferredDate}
                  </span>
                )}
              </motion.div>

              <motion.div
                className="mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 }}
              >
                <label
                  className="block mb-1 sm:mb-2 text-sm sm:text-base font-medium text-[#000000]/80"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  Preferred Time Slot <span className="text-[#ff0000]">*</span>
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 checkbox-group">
                  {[
                    "Morning (9 AM – 12 PM)",
                    "Afternoon (12 PM – 3 PM)",
                    "Evening (3 PM – 6 PM)",
                  ].map((slot) => (
                    <div key={slot} className="flex items-center mb-2">
                      <input
                        type="checkbox"
                        name="preferredTimeSlot"
                        value={slot}
                        checked={formData.preferredTimeSlot.includes(slot)}
                        onChange={handleChange}
                        className="mr-2 h-4 w-4 text-[#00609a] border-[#000000]/20 rounded focus:ring-[#00609a]"
                        aria-label={`Select ${slot}`}
                      />
                      <label
                        className="text-sm sm:text-base text-[#000000]/80"
                        style={{
                          fontFamily:
                            "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                        }}
                      >
                        {slot}
                      </label>
                    </div>
                  ))}
                </div>
                {formError?.preferredTimeSlot && (
                  <span
                    className="block mt-1 text-xs sm:text-sm text-[#ff0000]"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    {formError.preferredTimeSlot}
                  </span>
                )}
              </motion.div>

              <motion.div
                className="mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.0 }}
              >
                <label
                  className="block mb-1 sm:mb-2 text-sm sm:text-base font-medium text-[#000000]/80"
                  htmlFor="message"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  Your Message / Questions (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full p-2 sm:p-3 text-sm sm:text-base border border-[#000000]/20 rounded-md focus:border-[#00609a] focus:ring-2 focus:ring-[#00609a] focus:outline-none transition-colors duration-200"
                  placeholder="Enter your message or questions"
                  rows="4"
                  aria-label="Your message or questions"
                />
              </motion.div>

              <motion.div
                className="mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.1 }}
              >
                <label
                  className="block mb-1 sm:mb-2 text-sm sm:text-base font-medium text-[#000000]/80"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                  }}
                >
                  How did you hear about Maya British College?{" "}
                  <span className="text-[#ff0000]">*</span>
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 checkbox-group">
                  {[
                    "Google / Website",
                    "Facebook / Instagram",
                    "Friend / Family",
                    "School / College",
                    "Event / Seminar",
                    "Other",
                  ].map((source) => (
                    <div key={source} className="flex items-center mb-2">
                      <input
                        type="checkbox"
                        name="howHeard"
                        value={source}
                        checked={formData.howHeard.includes(source)}
                        onChange={handleChange}
                        className="mr-2 h-4 w-4 text-[#00609a] border-[#000000]/20 rounded focus:ring-[#00609a]"
                        aria-label={`Select ${source}`}
                      />
                      <label
                        className="text-sm sm:text-base text-[#000000]/80"
                        style={{
                          fontFamily:
                            "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                        }}
                      >
                        {source}
                      </label>
                    </div>
                  ))}
                </div>
                {formError?.howHeard && (
                  <span
                    className="block mt-1 text-xs sm:text-sm text-[#ff0000]"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    {formError.howHeard}
                  </span>
                )}
              </motion.div>

              <motion.button
                type="button"
                onClick={handleSubmit}
                disabled={disableFlag}
                className={`w-full p-2 sm:p-3 text-sm sm:text-base text-[#ffffff] rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2 ${
                  disableFlag
                    ? "bg-[#00609a]/10 cursor-not-allowed"
                    : "bg-[#00609a] hover:bg-[#004a76]"
                }`}
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
                whileHover={!disableFlag ? { scale: 1.02 } : {}}
                whileTap={!disableFlag ? { scale: 0.98 } : {}}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.2 }}
                aria-label="Submit form"
              >
                {disableFlag ? "Submitting..." : "Submit"}
              </motion.button>
            </form>

            {status && status.includes("Error") && (
              <motion.p
                className="mt-4 text-center text-xs sm:text-sm text-[#ff0000]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                {status}
              </motion.p>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default VisitUs;
