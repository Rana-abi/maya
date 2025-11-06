import { useState } from "react";
import { motion } from "framer-motion";

const CyberSecurity = ({
  title = "Cybersecurity at MAYA College",
  content = (
    <p className="text-sm sm:text-base text-[#000000]/80">
      The Cybersecurity program at MAYA College, in partnership with NCC
      Education, prepares students to safeguard digital systems against evolving
      threats. Through comprehensive training in network security, ethical
      hacking, and incident response, students develop the expertise to protect
      organizations from cyberattacks. The program combines theoretical
      knowledge with practical skills, equipping graduates for high-demand roles
      in the global cybersecurity industry.
    </p>
  ),
}) => {
  const [openStates, setOpenStates] = useState(Array(4).fill(false));

  const toggleDetails = (index) => {
    setOpenStates((prev) =>
      prev.map((state, i) => (i === index ? !state : state))
    );
  };

  const dropdownContent = [
    {
      title: "History",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            The field of cybersecurity emerged in the 1970s as computer systems
            became interconnected. Early efforts focused on protecting mainframe
            computers from unauthorized access. The first known computer virus,
            the Creeper, appeared in 1971, prompting the development of
            antivirus software like Reaper.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80">
            In the 1980s, the rise of personal computers and the internet led to
            new threats, such as worms and malware. The Morris Worm of 1988
            highlighted the need for robust network security. By the 1990s,
            firewalls and encryption became standard tools. The 21st century saw
            a surge in sophisticated cyberattacks, including ransomware and
            state-sponsored hacking, driving the growth of cybersecurity as a
            critical discipline.
          </p>
        </div>
      ),
    },
    {
      title: "Core Concepts",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Cybersecurity protects computer systems, networks, and data from
            unauthorized access, attacks, and damage. It encompasses
            technologies, processes, and practices designed to ensure
            confidentiality, integrity, and availability (CIA triad) of
            information.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Key areas include threat detection, risk assessment, and incident
            response. Cybersecurity professionals use tools like intrusion
            detection systems, encryption algorithms, and security information
            and event management (SIEM) platforms to mitigate risks.
          </p>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Network Security
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[1] ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                ▼
              </motion.span>
            </summary>
            <div
              className="p-4 text-sm sm:text-base text-[#000000]/80"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              Network security involves securing communication channels and
              infrastructure, using firewalls, VPNs, and intrusion prevention
              systems to prevent unauthorized access.
            </div>
          </details>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Application Security
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[1] ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                ▼
              </motion.span>
            </summary>
            <div
              className="p-4 text-sm sm:text-base text-[#000000]/80"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              Application security focuses on protecting software from
              vulnerabilities through secure coding practices, penetration
              testing, and regular updates.
            </div>
          </details>
        </div>
      ),
    },
    {
      title: "Threat Landscape",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            The cybersecurity threat landscape is dynamic, with attackers
            exploiting vulnerabilities in software, hardware, and human
            behavior. Common threats include phishing, ransomware, distributed
            denial-of-service (DDoS) attacks, and advanced persistent threats
            (APTs).
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Phishing attacks trick users into revealing sensitive information,
            while ransomware encrypts data and demands payment for access. DDoS
            attacks overwhelm systems to disrupt services, and APTs involve
            prolonged, targeted intrusions. Cybersecurity professionals must
            stay ahead of these evolving threats.
          </p>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Social Engineering
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[2] ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                ▼
              </motion.span>
            </summary>
            <div
              className="p-4 text-sm sm:text-base text-[#000000]/80"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              Social engineering manipulates individuals into divulging
              confidential information or performing actions that compromise
              security, often through pretexting or baiting.
            </div>
          </details>
        </div>
      ),
    },
    {
      title: "Emerging Trends",
      content: (
        <div>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            Cybersecurity is evolving with advancements in technology and new
            attack vectors. Artificial intelligence (AI) and machine learning
            are used to detect anomalies and predict threats, while zero-trust
            architectures assume no user or device is inherently trustworthy.
          </p>
          <p className="text-sm sm:text-base text-[#000000]/80 mb-4">
            The rise of Internet of Things (IoT) devices and 5G networks
            introduces new vulnerabilities, requiring robust security
            frameworks. Quantum computing poses a future challenge to
            encryption, prompting research into post-quantum cryptography.
          </p>
          <details className="mb-2">
            <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
              <span
                style={{
                  fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                }}
              >
                Ethical Hacking
              </span>
              <motion.span
                className="text-xs sm:text-sm"
                animate={{ rotate: openStates[3] ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                ▼
              </motion.span>
            </summary>
            <div
              className="p-4 text-sm sm:text-base text-[#000000]/80"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              Ethical hacking involves authorized testing of systems to identify
              vulnerabilities, helping organizations strengthen their defenses.
            </div>
          </details>
        </div>
      ),
    },
  ];

  return (
    <section className="bg-[#ffffff] py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-[95%] sm:max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="border border-[#000000]/10 rounded-lg p-4 sm:p-6 md:p-8 bg-[#ffffff] shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p
              className="mb-4 sm:mb-6 text-sm sm:text-base md:text-lg text-[#000000]/80 leading-relaxed"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              Cybersecurity is a critical field dedicated to protecting computer
              systems, networks, and data from unauthorized access,
              cyberattacks, and breaches. It combines technologies, processes,
              and practices to safeguard the confidentiality, integrity, and
              availability of information in an increasingly interconnected
              world.
            </p>
            <div className="flex flex-col gap-4 mb-4 sm:flex-row sm:gap-6 sm:mb-6">
              <motion.img
                src="/ncclogo.png"
                alt="NCC Education Logo"
                className="object-contain h-16 sm:h-20"
                loading="lazy"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              />
              <motion.img
                src="/uclanlogo.png"
                alt="MAYA College Logo"
                className="object-contain h-16 sm:h-20"
                loading="lazy"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              />
            </div>
            <p
              className="mb-4 sm:mb-6 text-sm sm:text-base md:text-lg text-[#000000]/80 leading-relaxed"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              As cyber threats evolve, cybersecurity professionals play a vital
              role in defending against attacks like ransomware, phishing, and
              state-sponsored hacking. The field draws on disciplines such as
              computer science, cryptography, and risk management to address
              vulnerabilities and ensure robust protection across digital
              infrastructures.
            </p>
          </motion.div>

          <motion.div
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <h2
              className="mb-3 sm:mb-4 text-lg sm:text-xl md:text-2xl font-semibold text-[#00609a]"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              {title}
            </h2>
            <div
              className="text-sm sm:text-base md:text-lg text-[#000000]/80 leading-relaxed"
              style={{
                fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
              }}
            >
              {content}
            </div>
          </motion.div>

          <motion.div
            className="mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div className="border border-[#00609a]/20 rounded-lg p-4 sm:p-6">
              {dropdownContent.map((item, index) => (
                <motion.details
                  key={index}
                  className="mb-2 group"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                  onToggle={() => toggleDetails(index)}
                >
                  <summary className="flex items-center justify-between px-4 py-2 text-sm sm:text-base font-semibold text-[#00609a] bg-[#00609a]/10 rounded-md cursor-pointer hover:bg-[#00609a]/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2">
                    <span
                      style={{
                        fontFamily:
                          "'Inter', 'Roboto', 'Helvetica', sans-serif",
                      }}
                    >
                      {item.title}
                    </span>
                    <motion.span
                      className="text-xs sm:text-sm"
                      animate={{ rotate: openStates[index] ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      ▼
                    </motion.span>
                  </summary>
                  <div
                    className="p-4 text-sm sm:text-base text-[#000000]/80"
                    style={{
                      fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    }}
                  >
                    {item.content}
                  </div>
                </motion.details>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CyberSecurity;
