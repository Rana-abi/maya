import CourseCard from "./CourseCard";

const Diplomas = () => {
  const courses = [
 {
      id: 3,
      title:
        "Level 3 International Foundation Diploma for Higher Education Studies",
      provider: "NCC Education",
      description:
        "A preparatory program designed to equip students with the skills and knowledge needed for higher education, bridging the gap to undergraduate studies.",
      level: "Foundation Diploma",
      image: "/cybersecurity.png",
      link: "/programs/L3IFDHES",
    },
    {
      id: 4,
      title: "Level 3 Diploma in Computing",
      provider: "NCC Education",
      description:
        "The NCC Education Level 3 Diploma in Computing (L3DC) is an Ofqual-regulated qualification. It is a general qualification that introduces the field of computing and equips students to show key transferable study skills, mathematical competency, and an understanding of the essential concepts of IT and practical computing skills.",
      level: "Level 3",
      image: "/L4dc.png",
      link: "/programs/l3dc",
    },
    {
      id: 5,
      title: "Level 4 Diploma in Computing",
      provider: "NCC Education",
      description:
        "The NCC Education Level 4 Diploma in Computing (L4DC) is an Ofqual regulated qualification. The qualification makes up the first year of a Computing/IT degree pathway, equivalent to the first year of an IT degree in the UK university system.",
      level: "Level 4",
      image: "/L4dc.png",
      link: "/programs/l4dc",
    },
    {
      id: 6,
      title: "Level 4 Diploma in Computing with Business Management",
      provider: "NCC Education",
      description:
        "The Level 4 Diploma in Computing (with Business Management) (L4DC BM) makes up the first year of the NCC Education degree journey. The qualification is equivalent to the first year of an IT degree in the UK university system.",
      level: "Level 4",
      image: "/L4dc.png",
      link: "/programs/l4dc-bm",
    },
    {
      id: 7,
      title: "Level 5 Diploma in Computing",
      provider: "NCC Education",
      description:
        "The NCC Education Level 5 Diploma in Computing (L5DC) is an Ofqual regulated qualification. The qualification (with specialisms) makes up the second year of the NCC Education degree journey.",
      level: "Level 5",
      image: "/L5dc.jpg",
      link: "/programs/l5dc",
    },
    {
      id: 8,
      title: "Level 5 Diploma in Computing with Business Management",
      provider: "NCC Education",
      description:
        "The Level 5 Diploma in Computing (with Business Management) (L5DC BM) makes up the second year of the NCC Education degree journey and builds upon the knowledge gained during the NCC Education Level 4 Diploma in Business Information Technology (L4DBIT).",
      level: "Level 5",
      image: "/L5dc.jpg",
      link: "/programs/l5dc-bm",
    },
    {
      id: 9,
      title: "Level 5 Diploma in Computing with Cyber Security",
      provider: "NCC Education",
      description:
        "The Level 5 Diploma in Computing (with Cyber Security) (L5DC CS) makes up the second year of the NCC Education degree journey. This builds upon the knowledge gained during the Level 4 Diploma in Computing (L4DC).",
      level: "Level 5",
      image: "/L5dc.jpg",
      link: "/programs/l5dc-cs",
    }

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

export default Diplomas;
