import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { image } from "framer-motion/client";

const ApplyNow = () => {
  const [formData, setFormData] = useState({
    email: "",
    studentName: "",
    contactNumber: "",
    fathersName: "",
    mothersName: "",
    presentAddress: "",
    permanentAddress: "",
    guardianContactNumber: "",
    academicPapers: [],
    studentPhoto: null,
    transactionInfo: "",
    transactionDocument: null,
  });
  const [formError, setFormError] = useState(null);
  const [status, setStatus] = useState("");
  const [disableFlag, setDisableFlag] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [previewUrls, setPreviewUrls] = useState({
    academicPapers: [],
    studentPhoto: [],
    transactionDocument: [],
  });
  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      previewUrls.academicPapers.forEach((url) => URL.revokeObjectURL(url));
      previewUrls.studentPhoto.forEach((url) => URL.revokeObjectURL(url));
      previewUrls.transactionDocument.forEach((url) =>
        URL.revokeObjectURL(url)
      );
    };
  }, [previewUrls]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      const maxSize = 5 * 1024 * 1024;
      const oversizedFiles = Array.from(files).filter(
        (file) => file.size > maxSize
      );
      if (oversizedFiles.length > 0) {
        setFormError((prev) => ({
          ...prev,
          [name]: "Each file must be under 5MB!",
        }));
        return;
      }
      if (
        name === "academicPapers" &&
        files.length + formData.academicPapers.length > 5
      ) {
        setFormError((prev) => ({
          ...prev,
          [name]: "Maximum 5 files allowed!",
        }));
        return;
      }
      const newFiles = name === "academicPapers" ? Array.from(files) : files[0];
      setFormData((prev) => ({
        ...prev,
        [name]:
          name === "academicPapers"
            ? [...prev.academicPapers, ...newFiles]
            : newFiles,
      }));
      const urls = Array.from(files).map((file) => URL.createObjectURL(file));
      setPreviewUrls((prev) => ({
        ...prev,
        [name]:
          name === "academicPapers" ? [...prev.academicPapers, ...urls] : urls,
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    const maxSize = 5 * 1024 * 1024;
    const oversizedFiles = files.filter((file) => file.size > maxSize);
    if (oversizedFiles.length > 0) {
      setFormError((prev) => ({
        ...prev,
        academicPapers: "Each file must be under 5MB!",
      }));
      return;
    }
    if (files.length + formData.academicPapers.length > 5) {
      setFormError((prev) => ({
        ...prev,
        academicPapers: "Maximum 5 files allowed!",
      }));
      return;
    }
    setFormData((prev) => ({
      ...prev,
      academicPapers: [...prev.academicPapers, ...files],
    }));
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviewUrls((prev) => ({
      ...prev,
      academicPapers: [...prev.academicPapers, ...urls],
    }));
  };

  const handleDragOver = (e) => e.preventDefault();

  const removeFile = (index) => {
    setFormData((prev) => ({
      ...prev,
      academicPapers: prev.academicPapers.filter((_, i) => i !== index),
    }));
    setPreviewUrls((prev) => ({
      ...prev,
      academicPapers: prev.academicPapers.filter((_, i) => i !== index),
    }));
    setFormError((prev) => ({ ...prev, academicPapers: null }));
  };

  const handleCloseModal = () => {
    setIsSuccessModalOpen(false);
  };

  const validateHandler = () => {
    const errors = {};
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Valid email is required!";
    }
    if (!formData.studentName) errors.studentName = "Student Name is required!";
    if (
      !formData.contactNumber ||
      !/^\+?\d{10,15}$/.test(formData.contactNumber)
    ) {
      errors.contactNumber = "Valid contact number is required!";
    }
    if (!formData.fathersName)
      errors.fathersName = "Father's Name is required!";
    if (!formData.mothersName)
      errors.mothersName = "Mother's Name is required!";
    if (!formData.presentAddress)
      errors.presentAddress = "Present Address is required!";
    if (!formData.permanentAddress)
      errors.permanentAddress = "Permanent Address is required!";
    if (
      !formData.guardianContactNumber ||
      !/^\+?\d{10,15}$/.test(formData.guardianContactNumber)
    ) {
      errors.guardianContactNumber =
        "Valid guardian contact number is required!";
    }
    if (!formData.academicPapers.length)
      errors.academicPapers = "At least 1 academic paper file is required!";
    if (formData.academicPapers.length > 5)
      errors.academicPapers = "Maximum 5 files allowed!";
    if (!formData.studentPhoto)
      errors.studentPhoto = "Student Photo file is required!";
    if (!formData.transactionInfo)
      errors.transactionInfo = "Transaction Information is required!";
    if (!formData.transactionDocument)
      errors.transactionDocument = "Transaction Document file is required!";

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
    setStatus("Hold on till Submitting...");

    const isValid = validateHandler();
    if (!isValid) return false;

    try {
      const academicPapersBase64 = await Promise.all(
        formData.academicPapers.map(
          (file) =>
            new Promise((resolve, reject) => {
              const reader = new FileReader();
              reader.onloadend = () => resolve(reader.result);
              reader.onerror = () =>
                reject(new Error(`Failed to read file: ${file.name}`));
              reader.readAsDataURL(file);
            })
        )
      );

      const studentPhotoBase64 = formData.studentPhoto
        ? await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.onerror = () =>
              reject(new Error("Failed to read student photo"));
            reader.readAsDataURL(formData.studentPhoto);
          })
        : null;

      const transactionDocumentBase64 = formData.transactionDocument
        ? await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.onerror = () =>
              reject(new Error("Failed to read transaction document"));
            reader.readAsDataURL(formData.transactionDocument);
          })
        : null;

      const payload = {
        email: formData.email,
        studentName: formData.studentName,
        contactNumber: formData.contactNumber,
        fathersName: formData.fathersName,
        mothersName: formData.mothersName,
        presentAddress: formData.presentAddress,
        permanentAddress: formData.permanentAddress,
        guardianContactNumber: formData.guardianContactNumber,
        academicPapers: academicPapersBase64,
        studentPhoto: studentPhotoBase64,
        transactionInfo: formData.transactionInfo,
        transactionDocument: transactionDocumentBase64,
      };

      const totalSize =
        academicPapersBase64.reduce((sum, data) => sum + data.length, 0) +
        (studentPhotoBase64?.length || 0) +
        (transactionDocumentBase64?.length || 0);
      if (totalSize > 5 * 1024 * 1024) {
        throw new Error("Total file size exceeds 5MB limit");
      }

      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbzeF4yhSTgRfYlLNMOyYw_CYWqjSZ2BXLt6cy8SECsVXcj-8d_92m7dV_euaqEhSLhhgw/exec",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          mode: "no-cors",
          body: JSON.stringify(payload),
        }
      );

      setStatus("");
      setIsSuccessModalOpen(true);
      setFormData({
        email: "",
        studentName: "",
        contactNumber: "",
        fathersName: "",
        mothersName: "",
        presentAddress: "",
        permanentAddress: "",
        guardianContactNumber: "",
        academicPapers: [],
        studentPhoto: null,
        transactionInfo: "",
        transactionDocument: null,
      });
      setPreviewUrls({
        academicPapers: [],
        studentPhoto: [],
        transactionDocument: [],
      });
      setDisableFlag(false);
    } catch (error) {
      setStatus(`Error: ${error.message}`);
      setDisableFlag(false);
    }
  };

  const currentDate = new Date()
    .toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
    .concat(
      " ",
      new Date().toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Kathmandu",
      })
    );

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
            .logo-container {
              flex-direction: column;
              align-items: center;
              text-align: center;
            }
            .image-preview {
              height: 100px;
            }
            .drag-drop-area {
              padding: 1.5rem;
            }
          }
          @media (min-width: 641px) and (max-width: 1024px) {
            .form-container {
              padding: 1.5rem;
            }
            .image-preview {
              height: 120px;
            }
          }
        `}
      </style>
      <motion.div
        className="max-w-4xl p-4 mx-auto bg-center bg-cover rounded-lg shadow-lg sm:p-6 md:p-8 form-container"
        style={{
          backgroundImage: "url('/nepali kagaj.jpg')",
          backgroundColor: "rgba(255, 255, 255, 0.95)",
        }}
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
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                  }}
                >
                  <img
                    src="/logo1.png"
                    alt="maya college"
                    className="w-24 mx-auto mb-4 sm:w-32"
                  />
                  Thank you for your application to MAYA College! माया कलेजमा
                  तपाईंको आवेदनको लागि धन्यवाद! <br />
                  Your application has been successfully received! Our admissions
                  team will review your application details and contact you soon.{" "}
                  <br />
                  तपाईंको आवेदन सफलतापूर्ण प्राप्त भएको छ। हाम्रो भर्ना टोलीले
                  तपाईंको विवरण समीक्षा गर्नेछ र चाँडै सम्पर्क गर्नेछ।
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

        <motion.div
          className="flex flex-col items-center justify-between p-4 mb-6 bg-white border-b-2 border-gray-200 sm:flex-row sm:p-6 sm:mb-8 logo-container"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex flex-col items-center mb-4 sm:flex-row sm:mb-0">
            <img
              src="/logo1.png"
              alt="Maya College Logo"
              className="object-contain w-16 h-12 mr-0 sm:w-20 sm:mr-4 sm:h-14"
              loading="lazy"
              onError={(e) => (e.target.src = "https://via.placeholder.com/150")}
            />
            <div className="text-center sm:text-left">
              <h1
                className="text-lg sm:text-xl font-bold text-[#00609a]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
              >
                MAYA <span className="font-medium">College</span>
              </h1>
              <p
                className="text-xs sm:text-sm text-[#000000]/80"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
              >
                Affiliated to University of Central Lancashire, UK
              </p>
            </div>
          </div>
          <p
            className="text-xs sm:text-sm text-[#000000]/80"
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'" }}
          >
            {currentDate}
          </p>
        </motion.div>

        <motion.h2
          className="mb-4 sm:mb-6 text-xl sm:text-2xl font-bold text-center text-[#00609a]"
          style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          Admission Form
        </motion.h2>
        <motion.p
          className="mb-4 sm:mb-6 text-xs sm:text-sm text-center text-[#000000]/80"
          style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Join <span className="font-semibold text-[#00609a]">MAYA College</span>,
          a premier institution offering world-class education in Business
          Computing, Cybersecurity, and more. Apply now to start your journey with
          us!
        </motion.p>

        <motion.form
          className="p-4 bg-white rounded-md shadow-md sm:p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            <div className="mb-4">
              <label
                className="block mb-2 text-sm sm:text-base font-medium text-[#00609a]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
                htmlFor="email"
              >
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-md focus:border-[#00609a] focus:ring-[#00609a]"
                placeholder="Enter your email address"
                aria-label="Email address"
              />
              {formError?.email && (
                <span className="block mt-1 text-xs text-red-500 sm:text-sm">
                  {formError.email}
                </span>
              )}
            </div>

            <div className="mb-4">
              <label
                className="block mb-2 text-sm sm:text-base font-medium text-[#00609a]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
                htmlFor="studentName"
              >
                Student Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="studentName"
                id="studentName"
                value={formData.studentName}
                onChange={handleChange}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-md focus:ring-[#00609a]"
                placeholder="Enter your full name"
                aria-label="Student name"
              />
              {formError?.studentName && (
                <span className="block mt-1 text-xs text-red-500 sm:text-sm">
                  {formError.studentName}
                </span>
              )}
            </div>

            <div className="mb-4">
              <label
                className="block mb-2 text-sm sm:text-base font-medium text-[#00609a]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
                htmlFor="contactNumber"
              >
                Contact Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="contactNumber"
                id="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-md focus:ring-[#00609a]"
                placeholder="Enter your contact number"
                aria-label="Contact number"
              />
              {formError?.contactNumber && (
                <span className="block mt-1 text-xs text-red-500 sm:text-sm">
                  {formError.contactNumber}
                </span>
              )}
            </div>

            <div className="mb-4">
              <label
                className="block mb-2 text-sm sm:text-base font-medium text-[#00609a]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
                htmlFor="fathersName"
              >
                Father's Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="fathersName"
                id="fathersName"
                value={formData.fathersName}
                onChange={handleChange}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-md focus:ring-[#00609a]"
                placeholder="Enter your father's name"
                aria-label="Father's name"
              />
              {formError?.fathersName && (
                <span className="block mt-1 text-xs text-red-500 sm:text-sm">
                  {formError.fathersName}
                </span>
              )}
            </div>

            <div className="mb-4">
              <label
                className="block mb-2 text-sm sm:text-base font-medium text-[#00609a]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
                htmlFor="mothersName"
              >
                Mother's Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="mothersName"
                id="mothersName"
                value={formData.mothersName}
                onChange={handleChange}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-md focus:ring-[#00609a]"
                placeholder="Enter your mother's name"
                aria-label="Mother's name"
              />
              {formError?.mothersName && (
                <span className="block mt-1 text-xs text-red-500 sm:text-sm">
                  {formError.mothersName}
                </span>
              )}
            </div>

            <div className="mb-4">
              <label
                className="block mb-2 text-sm sm:text-base font-medium text-[#00609a]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
                htmlFor="presentAddress"
              >
                Present Address <span className="text-red-500">*</span>
              </label>
              <textarea
                id="presentAddress"
                name="presentAddress"
                value={formData.presentAddress}
                onChange={handleChange}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-md focus:ring-[#00609a]"
                placeholder="Enter your present address"
                rows="3"
                aria-label="Present address"
              />
              {formError?.presentAddress && (
                <span className="block mt-1 text-xs text-red-500 sm:text-sm">
                  {formError.presentAddress}
                </span>
              )}
            </div>

            <div className="mb-4">
              <label
                className="block mb-2 text-sm sm:text-base font-medium text-[#00609a]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
                htmlFor="permanentAddress"
              >
                Permanent Address <span className="text-red-500">*</span>
              </label>
              <textarea
                name="permanentAddress"
                id="permanentAddress"
                value={formData.permanentAddress}
                onChange={handleChange}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-md focus:ring-[#00609a]"
                placeholder="Enter your permanent address"
                rows="3"
                aria-label="Permanent address"
              />
              {formError?.permanentAddress && (
                <span className="block mt-1 text-xs text-red-500 sm:text-sm">
                  {formError.permanentAddress}
                </span>
              )}
            </div>

            <div className="mb-4">
              <label
                className="block mb-2 text-sm sm:text-base font-medium text-[#00609a]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
                htmlFor="guardianContactNumber"
              >
                Guardian Contact Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="guardianContactNumber"
                id="guardianContactNumber"
                value={formData.guardianContactNumber}
                onChange={handleChange}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-md focus:ring-[#00609a]"
                placeholder="Enter guardian's contact number"
                aria-label="Guardian contact number"
              />
              {formError?.guardianContactNumber && (
                <span className="block mt-1 text-xs text-red-500 sm:text-sm">
                  {formError.guardianContactNumber}
                </span>
              )}
            </div>

            <div className="col-span-1 mb-6 sm:col-span-2">
              <label
                className="block mb-2 text-sm sm:text-base font-medium text-[#00609a]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
                htmlFor="academicPapers"
              >
                Academic Papers (SEE, +2, A-level, Bachelor, etc.){" "}
                <span className="text-red-500">*</span>
              </label>
              <div
                className="relative w-full p-4 border-2 border-gray-300 border-dashed rounded-md sm:p-6 bg-gray-50 hover:bg-gray-100 drag-drop-area"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={() => fileInputRef.current.click()}
              >
                <input
                  type="file"
                  name="academicPapers"
                  id="academicPapers"
                  multiple
                  onChange={handleChange}
                  accept="image/*"
                  ref={fileInputRef}
                  className="hidden"
                  aria-label="Upload academic papers"
                />
                <div className="text-center text-[#000000]/80">
                  <svg
                    className="w-10 h-10 mx-auto mb-2 text-gray-400 sm:w-12 sm:h-12"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M7 16a4 4 0 01-4-4V7a4 4 0 014-4h4m-5 4h.01M17 16a4 4 0 01-4 4m4-4h.01M12 12H3"
                    />
                  </svg>
                  <p
                    className="text-xs sm:text-sm"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    Drag & drop your files here or click to browse.
                  </p>
                  <p
                    className="text-xs text-gray-400"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    Max 5 images, up to 5MB each.
                  </p>
                </div>
              </div>
              {formData.academicPapers.length > 0 && (
                <div className="mt-4">
                  <p
                    className="mb-2 text-sm font-medium text-[#00609a]"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    Uploaded Files ({formData.academicPapers.length}/5):
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 sm:gap-4">
                    {previewUrls.academicPapers.map((previewUrl, index) => (
                      <div
                        key={index}
                        className="relative overflow-hidden border border-gray-200 rounded-lg shadow-sm group"
                      >
                        <img
                          src={previewUrl}
                          alt={`Preview ${index + 1}`}
                          className="object-cover w-full h-24 sm:h-32 image-preview group-hover:opacity-80"
                        />
                        <button
                          className="absolute hidden p-1 text-white bg-red-500 rounded-full top-2 right-2 group-hover:block"
                          onClick={() => removeFile(index)}
                          title="Remove file"
                          aria-label={`Remove ${formData.academicPapers[index].name}`}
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
                              strokeWidth="2"
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </button>
                        <p className="px-2 py-1 text-xs text-[#000000]/80 truncate">
                          {formData.academicPapers[index].name}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {formError?.academicPapers && (
                <span className="block mt-1 text-xs text-red-500 sm:text-sm">
                  {formError.academicPapers}
                </span>
              )}
            </div>

            <div className="mb-4">
              <label
                className="block mb-2 text-sm sm:text-base font-medium text-[#00609a]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
                htmlFor="studentPhoto"
              >
                Student Photo (Passport size){" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                name="studentPhoto"
                id="studentPhoto"
                onChange={handleChange}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-md focus:ring-[#00609a]"
                accept="image/*"
                aria-label="Upload student photo"
              />
              {formData.studentPhoto && (
                <div className="mt-2">
                  <p
                    className="mb-1 text-sm font-semibold text-[#00609a]"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    Uploaded File:
                  </p>
                  {previewUrls.studentPhoto.map((previewUrl, index) => (
                    <div
                      key={index}
                      className="flex items-center text-[#000000]/80"
                    >
                      <img
                        src={previewUrl}
                        alt={`Image Preview ${index + 1}`}
                        className="object-cover w-16 h-16 mr-2 rounded sm:w-20 sm:h-20"
                      />
                      <span className="text-xs sm:text-sm">
                        {formData.studentPhoto.name}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {formError?.studentPhoto && (
                <span className="block mt-1 text-xs text-red-500 sm:text-sm">
                  {formError.studentPhoto}
                </span>
              )}
            </div>

            <div className="mb-4">
              <label
                className="block mb-2 text-sm sm:text-base font-medium text-[#00609a]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
                htmlFor="transactionInfo"
              >
                Transaction Information (Bkash ID or Bank Slip No.){" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="transactionInfo"
                id="transactionInfo"
                value={formData.transactionInfo}
                onChange={handleChange}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-md focus:ring-[#00609a]"
                placeholder="Enter transaction ID or slip number"
                aria-label="Transaction information"
              />
              {formError?.transactionInfo && (
                <span className="block mt-1 text-xs text-red-500 sm:text-sm">
                  {formError.transactionInfo}
                </span>
              )}
            </div>

            <div className="mb-4">
              <label
                className="block mb-2 text-sm sm:text-base font-medium text-[#00609a]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
                htmlFor="transactionDocument"
              >
                Transaction Document (Screenshot or Photo){" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                name="transactionDocument"
                id="transactionDocument"
                onChange={handleChange}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-md focus:ring-[#00609a]"
                accept="image/*"
                aria-label="Upload transaction document"
              />
              {formData.transactionDocument && (
                <div className="mt-2">
                  <p
                    className="mb-1 text-sm font-semibold text-[#00609a]"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                    }}
                  >
                    Uploaded File:
                  </p>
                  {previewUrls.transactionDocument.map((previewUrl, index) => (
                    <div
                      key={index}
                      className="flex items-center text-[#000000]/80"
                    >
                      <img
                        src={previewUrl}
                        alt={`Image Preview ${index + 1}`}
                        className="object-cover w-16 h-16 mr-2 rounded sm:w-20 sm:h-20"
                      />
                      <span className="text-xs sm:text-sm">
                        {formData.transactionDocument.name}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {formError?.transactionDocument && (
                <span className="block mt-1 text-xs text-red-500 sm:text-sm">
                  {formError.transactionDocument}
                </span>
              )}
            </div>

            <motion.div
              className="col-span-1 p-4 mb-6 bg-white rounded-md shadow-sm sm:p-6 sm:col-span-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <h3
                className="text-base sm:text-lg font-semibold text-[#00609a]"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
              >
                Payment Details
              </h3>
              <p
                className="text-xs sm:text-sm text-[#000000]/80"
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
                }}
              >
                Account Number: NP1234567890123456
              </p>
              <img
                src="/QRcode.jpg"
                alt="Bank QR Code"
                className="w-auto h-auto mt-2 max-w-[200px] sm:max-w-[300px]"
                loading="lazy"
                onError={(e) =>
                  (e.target.src = "https://via.placeholder.com/150")
                }
              />
            </motion.div>

            <motion.button
              type="button"
              onClick={handleSubmit}
              disabled={disableFlag}
              className={`w-full p-3 sm:p-4 rounded-md text-white font-semibold transition-colors col-span-1 sm:col-span-2 ${
                disableFlag
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#00609a] hover:bg-[#005080]"
              }`}
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
              aria-label="Submit application"
              whileHover={{ scale: disableFlag ? 1 : 1.05 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              {disableFlag ? "Processing..." : "Submit Application"}
            </motion.button>
          </div>
        </motion.form>

        <motion.div
          className="flex justify-end mt-4 sm:mt-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <div className="text-center sm:text-right">
            <p
              className="text-xs sm:text-sm text-[#000000]/80"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              Contact: +977-1-5551234
            </p>
            <p
              className="text-xs sm:text-sm text-[#000000]/80"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'",
              }}
            >
              123 Main Street, Kathmandu, Nepal
            </p>
          </div>
        </motion.div>

        {status && status !== "success" && (
          <motion.p
            className={`mt-4 text-center text-xs sm:text-sm ${
              status.includes("Error") ? "text-red-600" : "text-green-600"
            }`}
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif'" }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            {status}
          </motion.p>
        )}
      </motion.div>
    </>
  );
};

export default ApplyNow;