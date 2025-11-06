import React from 'react';
import { Viewer, Worker } from '@react-pdf-viewer/core';
import '@react-pdf-viewer/core/lib/styles/index.css';

const CreditTransfer = () => {
  return (
    <div className="flex flex-col items-center min-h-screen py-8 bg-gray-100">
      {/* PDF Viewer Section */}
      <div className="w-[80%] max-w-7xl">
        <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
          <Viewer
            fileUrl="/public/fees.pdf"
            defaultScale={1.0}
            className="w-full h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-[90vh] shadow-lg rounded-lg border border-[#00609a]"
          />
        </Worker>
      </div>

      {/* External Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />
    </div>
  );
};

export default CreditTransfer;