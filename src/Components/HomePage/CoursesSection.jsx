import CourseCard from "./CourseCard";

const CoursesSection = () => {
  const courses = [
      {
      id: 1,
      title: "BSc (Hons) Business Computing & Information Systems",
      provider: "University of Central Lancashire (UCLan)",
      description:
        "Combine business acumen with technical expertise. Learn to develop IT solutions that drive modern enterprises forward.",
      level: "Undergraduate",
      image: "/PhotoforInformationSystem.jpg",
      link: "/programs/business-computing",
    },
    {
      id: 2,
      title: "BSc (Hons) Cyber Security & Networking",
      provider: "University of Central Lancashire (UCLan)",
      description:
        "Master the art of protecting digital assets. Gain hands-on experience with cutting-edge security technologies.",
      level: "Undergraduate",
      image: "/PhotoforCyberSecurity.jpg",
      link: "/programs/Bsc_cybersecurity",
    },
        {
      id: 3,
      title:
        "Diploma Courses at Maya British College",
      provider: "NCC Education",
      description:
        "Earn a Prestigious British Qualification Through NCC Education, UK",
      level: "Diploma Courses",
      image: "/cybersecurity.png",
      link: "/Diplomas",
    },
    {
      id: 4,
      title: "Short Courses at Maya British College",
      provider: "NCC Education",
      description:
        "Delivered by NCC Education – Globally Recognized British Qualifications for Future-Ready Skills",
      level: "Short Courses",
      image: "/L4dc.png",
      link: "/ShortCourses",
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
            Our <span className="text-[#00609a]">Qualifications</span>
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

export default CoursesSection;
