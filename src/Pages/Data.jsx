import MaintenanceAlert from "../Components/MaintenanceAlert/MaintenanceAlert";
import Navbar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";
import Bcis from "./../Components/Programs/Undergraduate/BCIS/Bcis";
import L4dc from "./../Components/Programs/Diploma/L4DC/L4dc";
import ContactMap from "../Components/ContactForm/ContactForm";


const Data = () => {
  return (
    <div>
      <MaintenanceAlert />
      <Navbar />
      <Bcis
        mainTitle="Short Course in Data Science"
        subTitle="Transform Data into Insight—Master the Basics of Analysis, Visualization, and Machine Learning"
        imageSrc="/Graduation.avif"
        altText="Short Course in Data Science"
      />

      <L4dc
        logoSrc="/ncclogo.png"
        logoAlt="UCLan Logo"
        description={
          <div>
            <h1 className="font-extrabold text-[#00609a]">
              Data Science
            </h1>
            <p>
              Understanding the theory behind Data Science and the methodologies that can be applied, will enable you to apply a forward-looking approach to past and current data and predict future outcomes.
            </p>
          </div>
        }
        brochureLink="/Short-Course-in-Data-Science-An-Introduction-Specification.pdf"
        brochureText="Introduction Unit Spec"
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
                <p>
                  Data science is the study of extracting meaningful insights from data. It is a forward-looking approach with the focus on analysing the past or current data and predicting the future outcomes with the aim of making informed decisions.
                </p><br />
                <br />
                <p>Regardless of industry or size, organisations that wish to remain competitive in the age of big data need to efficiently develop and implement data science capabilities.</p><br />
                <p>The Short Courses in Data Science have four levels:</p>
                <li className="pl-6 list-disc"><a href="/Short-Course-in-Data-Science-An-Introduction-Specification.pdf" className="underline text-[#00609a]" target="-blank">Short Course in Data Science: An Introduction</a></li>
                <li className="pl-6 list-disc"><a href="/Short-Course-in-Data-Science-Intermediate-Specification.pdf" className="underline text-[#00609a]" target="-blank">Short Course in Data Science: Intermediate</a></li>
                <li className="pl-6 list-disc"><a href="/Short-Course-in-Data-Science-Advanced-Specification.pdf" className="underline text-[#00609a]" target="-blank">Short Course in Data Science: Advanced</a></li>
                <li className="pl-6 list-disc"><a href="/Short-Course-in-Data-Science-Expert-Specification.pdf" className="underline text-[#00609a]" target="-blank">Short Course in Data Science: Expert</a></li>
              </div>
            ),
          },
          {
            title: "Topics",
            content: (
              <div>
                <p>The following topics will be covered:</p>
                <li className="pl-6 list-disc">Statistics</li>
                <li className="pl-6 list-disc">Coding</li>
                <li className="pl-6 list-disc">Modelling</li>
                <li className="pl-6 list-disc">Data Visualisation</li>
              </div>
            ),
          },
          {
            title: "Entry Requirements",
            content: (
              <div>
                <p>The Short Courses in Data Science has four levels with each covering topics in Statistics, Coding, Modelling and Data Visualization verticals. Entry requirements:</p> <br />
                <p className="text-[#00609a] font-semibold">Short Couse in Data Science: An Introduction </p>
                <p>Individuals who are just embarking on the data science journey either as a “STEM” (Science, Technology, Engineering, and Mathematics) fresh graduate or those looking to upskill into data science. Knowledge of either computer science, programming or strong mathematics background is essential.</p><br />
                <p className="text-[#00609a] font-semibold">Short Couse in Data Science: Intermediate </p>
                <p>The intermediate course is designed to provide individuals who have 2-3 years experience working in a data analytics or analysis discipline such as finance, business planning, marketing or sales who are looking to develop an understanding of data science. Basic practical knowledge of computer science, programming or strong mathematics background is a must. The individual must have attended and passed the Beginner Data Science course or other associated data science course.</p><br />
                <p className="text-[#00609a] font-semibold">Short Couse in Data Science: Advance </p>
                <p>Analytics practitioners who have more than 3 years of experience operating in a data analytics or analysis team looking to increase their knowledge in data science. They must have attended and passed the Intermediate Data Science course or other associated data science course.</p><br />
                <p className="text-[#00609a] font-semibold">Short Couse in Data Science: Expert  </p>
                <p>Data Science team leaders looking to step into senior management role. Must have attended the Short Course in Data Science: Advanced or other associated data science course.</p>
                
              </div>
            ),
          },
          {
            title: "Learning Framework",
            content: (
              <div>
                <p>Produced and delivered by specialists and practitioners in the industry, our data science short courses are for anyone looking to develop their knowledge or learn new skills in this domain.</p><br />
                <img src="/dd.png" alt="dd" />
              </div>
            ),
          },
          {
            title: "Learning Objectives",
            content: (
              <div>
                <p className="text-[#00609a] font-semibold">Short Course in Data Science: An Introduction</p>
                <li className="pl-6 list-disc">Understand computer instructions and data types</li>
                <li className="pl-6 list-disc">Know how to manage a digital project</li>
                <li className="pl-6 list-disc">Be able to structure, manipulate and represent data</li><br />
                <p className="text-[#00609a] font-semibold">Short Course in Data Science: Intermediate</p>
                <li className="pl-6 list-disc">Be able to describe the data science process and how its components interact</li>
                <li className="pl-6 list-disc">Understand database systems concepts, concepts associated with the relational model, use structured & unstructured data</li>
                <li className="pl-6 list-disc">Develop database system using SQL</li>
                <li className="pl-6 list-disc">Learn to apply different types of data related questions and analytics patterns</li><br />
                <p className="text-[#00609a] font-semibold">Short Course in Data Science: Advanced</p>
                <li className="pl-6 list-disc">Be able to extract, transform and load (ETL) data</li>
                <li className="pl-6 list-disc">Be able to explain ETL testing process and types of ELT testing</li>
                <li className="pl-6 list-disc">Be able to create the ETL test case in a given scenario</li>
                <li className="pl-6 list-disc">Setting up the data analytics team structures, roles and responsibilities</li>
                <li className="pl-6 list-disc">Be able to represent unstructured text documents with appropriate format</li>
                <li className="pl-6 list-disc">Be able classify text to classes or categories (Naïve Bayes, k Nearest Neighbour (kNN), Logistic Regression)</li>
                <li className="pl-6 list-disc">Be able to identify the clustering structure of mass text</li><br />
                <p className="text-[#00609a] font-semibold">Short Course in Data Science: Expert</p>
                <li className="pl-6 list-disc">Be able to explain ethical and privacy issues in data science conduct and apply ethical practices</li>
                <li className="pl-6 list-disc">Understand the life of a data scientist – identify problem, define question, define ideal dataset, obtain and analyse data, and distribute results</li>
                <li className="pl-6 list-disc">Setting up the data analytics team structures, roles and responsibilities</li>
              </div>
            ),
          },
        ]}
      />
      <ContactMap/>
      <Footer />
    </div>
  );
};

export default Data;
