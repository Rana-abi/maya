import CourseCard from "./CourseCard";

const ShortCourses = () => {
  const courses = [
     {
      id: 1,
      title: "Short Course in Cyber Security",
      provider: "NCC Education",
      description: "Essential Cyber Awareness and Practical Skills for Today’s Digital World",
      level: "Short Course",
      image: "/cybersecurity.png",
      link: "/programs/CyberSecurity",
    },
    {
      id: 2,
      title: "Short Course in Artificial Intelligence",
      provider: "NCC Education",
      description: "Unlock the Future with AI—Learn the Fundamentals, Tools, and Real-World Applications",
      level: "Short Course",
      image: "/PhotoforInformationSystem.jpg",
      link: "/programs/ArtificialIntelligence",
    },
    {
      id: 3,
      title: "Short Course in Data Science",
      provider: "NCC Education",
      description: "Transform Data into Insight—Master the Basics of Analysis, Visualization, and Machine Learning",
      level: "Short Course",
      image: "/PhotoforCyberSecurity.jpg",
      link: "/programs/Data%20Science",
    },
    {
      id: 4,
      title: "Full Stack Development with MERN Stack",
      provider: "MAYA British Education",
      description: "Build Powerful Web Applications Using MongoDB, Express, React, and Node.js",
      level: "Short Course",
      image: "/MERN-logo.png",
      link: "/programs/fullStackDevlopment",
    },
  ];



  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-[#ffffff]">
      <div className="mx-auto max-w-[95%] sm:max-w-7xl px-2 sm:px-4 lg:px-6">
        <div className="mb-6 text-center sm:mb-8">
          <h2
            className="mb-3 sm:mb-4 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#000000]"
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif" }}
          >
            Our <span className="text-[#00609a]">Diploma Courses</span>
          </h2>
          <p
            className="max-w-xl sm:max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-[#000000]/80"
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif" }}
          >
            Internationally recognized qualifications that open doors to global
            opportunities
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              provider={course.provider}
              description={course.description}
              level={course.level}
              image={course.image}
              link={course.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShortCourses;
