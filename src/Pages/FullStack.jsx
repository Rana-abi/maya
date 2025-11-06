import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";
import Bcis from "./../Components/Programs/Undergraduate/BCIS/Bcis";
import L4dc from "./../Components/Programs/Diploma/L4DC/L4dc";
import ContactMap from "../Components/ContactForm/ContactForm";

const FullStack = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Bcis
        mainTitle="Full Stack Development with MERN Stack"
        subTitle="Build Powerful Web Applications Using MongoDB, Express, React, and Node.js"
        imageSrc="/Graduation.avif"
        altText="Full Stack Development with MERN Stack"
      />

      <L4dc
        logoSrc="/logo1.png"
        logoAlt="MAYA lOGO"
        description={
          <div>
            <h1 className="font-extrabold text-[#00609a]">
              Full Stack Development with MERN Stack
            </h1>
            <p>
              Offered by Maya College, this short course is designed to equip
              you with hands-on skills in building dynamic and responsive web
              applications using the MERN stack—MongoDB, Express.js, React.js,
              and Node.js. Whether you're a beginner or looking to advance your
              career in web development, this course provides practical
              experience and real-world projects to help you become job-ready.
            </p>
          </div>
        }
        brochureLink=""
        brochureText=""
        programmeSheetLink=""
        programmeSheetText=""
        additionalLink=""
        additionalText=""
        content=""
        aboutTitle=""
        dropdownContent={[
          {
            title: "Overview",
            content: (
              <div>
                <img
                  src="/MERN-logo.png"
                  alt="MERN_Stack"
                  className="w-56"
                />
                <br />
                <p>
                  The{" "}
                  <b className="text-[#00609a]">
                    Full Stack Development with MERN Stack
                  </b>{" "}
                  course at <b className="text-[#00609a]">Maya College</b>{" "}
                  offers a comprehensive introduction to one of the most
                  in-demand tech stacks in the web development industry. This
                  course covers both front-end and back-end development, guiding
                  students through the complete process of designing, building,
                  and deploying fully functional web applications.
                </p>{" "}
                <br />
                <p>
                  Students will learn how to work with MongoDB for databases,
                  Express.js and Node.js for server-side development, and
                  React.js for creating dynamic user interfaces. The course
                  emphasizes hands-on learning through real-world projects,
                  version control with Git, and deploying applications to cloud
                  platforms.
                </p>{" "}
                <br />
                <p>
                  Whether you're a beginner or an aspiring developer looking to
                  enhance your skills, this course provides the technical
                  foundation and practical experience needed to pursue a
                  successful career in full stack web development.
                </p>
              </div>
            ),
          },
          {
            title: "Topics",
            content: (
              <div>
                <p className="text-[#00609a] font-semibold">
                  1. Introduction to Full Stack Web Development
                </p>
                <li className="pl-6 list-disc">
                  What is Full Stack Development?
                </li>
                <li className="pl-6 list-disc">
                  Overview of Front-end, Back-end, and Databases
                </li>
                <li className="pl-6 list-disc">
                  Introduction to the MERN Stack
                </li>
                <li className="pl-6 list-disc">
                  Tools & Environment Setup (VS Code, Node.js, Git, MongoDB,
                  etc.)
                </li>
                <br />
                <p className="text-[#00609a] font-semibold">
                  2. HTML, CSS, and JavaScript Essentials
                </p>
                <li className="pl-6 list-disc">
                  HTML5 Structure and Semantic Tags
                </li>
                <li className="pl-6 list-disc">CSS3 Styling, Flexbox & Grid</li>
                <li className="pl-6 list-disc">
                  Responsive Web Design with Media Queries
                </li>
                <li className="pl-6 list-disc">
                  JavaScript ES6+ (Variables, Functions, Arrays, Objects)
                </li>
                <li className="pl-6 list-disc">DOM Manipulation and Events</li>
                <li className="pl-6 list-disc">Fetch API and JSON Basics</li>
                <br />
                <p className="text-[#00609a] font-semibold">
                  3. React.js (Front-End Development)
                </p>
                <li className="pl-6 list-disc">
                  Introduction to React and Component Architecture
                </li>
                <li className="pl-6 list-disc">JSX and Virtual DOM</li>
                <li className="pl-6 list-disc">State and Props</li>
                <li className="pl-6 list-disc">
                  Functional vs Class Components
                </li>
                <li className="pl-6 list-disc">React Router for Navigation</li>
                <li className="pl-6 list-disc">
                  Forms and Controlled Components
                </li>
                <li className="pl-6 list-disc">
                  API Calls in React (using Axios/fetch)
                </li>
                <li className="pl-6 list-disc">
                  React Hooks (useState, useEffect, etc.)
                </li>
                <br />
                <p className="text-[#00609a] font-semibold">
                  4. Node.js and Express.js (Back-End Development)
                </p>
                <li className="pl-6 list-disc">
                  Introduction to Node.js and npm
                </li>
                <li className="pl-6 list-disc">Setting up an Express Server</li>
                <li className="pl-6 list-disc">
                  RESTful API Design Principles
                </li>
                <li className="pl-6 list-disc">
                  Routing and Middleware in Express
                </li>
                <li className="pl-6 list-disc">
                  Handling HTTP Requests & Responses
                </li>
                <li className="pl-6 list-disc">
                  Connecting Node.js to MongoDB
                </li>
                <br />
                <p className="text-[#00609a] font-semibold">
                  5. MongoDB and Mongoose (Database Layer)
                </p>
                <li className="pl-6 list-disc">
                  Introduction to NoSQL and MongoDB
                </li>
                <li className="pl-6 list-disc">
                  Data Modeling and Document Structure
                </li>
                <li className="pl-6 list-disc">
                  CRUD Operations (Create, Read, Update, Delete)
                </li>
                <li className="pl-6 list-disc">
                  Using Mongoose for Schema and Models
                </li>
                <li className="pl-6 list-disc">
                  Connecting MongoDB with Express.js
                </li>
                <br />
                <p className="text-[#00609a] font-semibold">
                  6. Full Stack Integration
                </p>
                <li className="pl-6 list-disc">
                  Connecting Front-end and Back-end
                </li>
                <li className="pl-6 list-disc">
                  Fetching and Displaying Data in React
                </li>
                <li className="pl-6 list-disc">
                  Handling Forms and Authentication
                </li>
                <li className="pl-6 list-disc">
                  CRUD Operations from React to MongoDB
                </li>
                <li className="pl-6 list-disc">
                  Using Postman for API Testing
                </li>
                <br />
                <p className="text-[#00609a] font-semibold">
                  7. User Authentication and Authorization
                </p>
                <li className="pl-6 list-disc">
                  Introduction to Authentication Concepts
                </li>
                <li className="pl-6 list-disc">
                  Implementing Login & Register Functionality
                </li>
                <li className="pl-6 list-disc">Password Hashing with bcrypt</li>
                <li className="pl-6 list-disc">
                  Token-Based Authentication with JWT
                </li>
                <li className="pl-6 list-disc">
                  Protecting Routes and Access Control
                </li>
                <br />
                <p className="text-[#00609a] font-semibold">
                  8. Git, GitHub, and Deployment
                </p>
                <li className="pl-6 list-disc">Version Control Basics</li>
                <li className="pl-6 list-disc">Working with Git & GitHub</li>
                <li className="pl-6 list-disc">Branching and Merging</li>
                <li className="pl-6 list-disc">
                  Hosting with Vercel/Netlify (Front-End)
                </li>
                <li className="pl-6 list-disc">
                  Deploying Backend with Render/Heroku
                </li>
                <li className="pl-6 list-disc">
                  Environment Variables & Production Build
                </li>
                <br />
                <p className="text-[#00609a] font-semibold">
                  9. Final Project and Portfolio Development
                </p>
                <li className="pl-6 list-disc">
                  Plan, Design, and Build a Full Stack Project
                </li>
                <li className="pl-6 list-disc">
                  Code Review and Feedback Sessions
                </li>
                <li className="pl-6 list-disc">
                  Hosting and Showcasing the Final App
                </li>
                <li className="pl-6 list-disc">
                  Preparing Your Developer Portfolio
                </li>
              </div>
            ),
          },
          {
            title: "Entry Requirements",
            content: (
              <div>
                As a minimum, participants should have:
                <ul className="pl-5 list-disc">
                  <li>Good IT knowledge related to subject area</li>
                  <li>Good understanding of English</li>
                </ul>
              </div>
            ),
          },
        ]}
      />
      <ContactMap />
      <Footer />
    </div>
  );
};

export default FullStack;
