import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const animationStyles = {
  dropdown: {
    opacity: 0,
    y: -10,
    visibility: "hidden",
    transition: "all 0.2s ease-in-out",
  },
  dropdownVisible: {
    opacity: 1,
    visibility: "visible",
    y: "0",
  },
  nestedDropdown: {
    opacity: 0,
    x: -10,
    visibility: "hidden",
    transition: "all 0.2s ease-in-out",
  },
  nestedDropdownVisible: {
    opacity: 1,
    x: 0,
    visibility: "visible",
  },
};

const menuData = {
  programs: {
    title: "Programs",
    items: [
      {
        title: "Diploma",
        items: [
          {
            title: "Level 3 Diploma in Computing (L3DC)",
            link: "/programs/l3dc",
          },
          {
            title: "Level 4 Diploma in Computing (L4DC)",
            link: "/programs/l4dc",
          },
          {
            title:
              "Level 4 Diploma in Computing (with Business Management) (L4DC-BM)",
            link: "/programs/l4dc-bm",
          },
          {
            title: "Level 5 Diploma in Computing (L5DC)",
            link: "/programs/l5dc",
          },
          {
            title:
              "Level 5 Diploma in Computing (with Business Management) (L5DC BM)",
            link: "/programs/l5dc-bm",
          },
          {
            title:
              "Level 5 Diploma in Computing (with Cyber Security) (L5DC CS)",
            link: "/programs/l5dc-cs",
          },
        ],
      },
      {
        title: "Undergraduate",
        items: [
          {
            title: "BSc (Hons) Business Computing & Information Systems",
            link: "/programs/business-computing",
          },
          {
            title: "BSc (Hons) Cyber Security & Networking",
            link: "/programs/Bsc_cybersecurity",
          },
        ],
      },
      {
        title: "Foundation Diploma",
        items: [
          {
            title:
              "Level 3 International Foundation Diploma for Higher Education Studies",
            link: "/programs/L3IFDHES",
          },
        ],
      },
      {
        title: "Short Courses",
        items: [
          { title: "Cyber Security", link: "/programs/CyberSecurity" },
          { title: "Artificial Intelligence", link: "/programs/ArtificialIntelligence" },
          { title: "Data Science", link: "/programs/Data Science" },
          { title: "Full Stack Devlopment", link: "/programs/fullStackDevlopment" },
        ],
        
        
      },
    ],
  },
  departments: {
    title: "Departments",
    items: [
      {
        title: "Academic",
        items: [
          { title: "Computing", link: "/academic/computing" },
          { title: "Data Science", link: "/academic/data-science" },
          { title: "Cybersecurity", link: "/academic/cybersecurity" },
        ],
      },
      {
        title: "Administration",
        items: [
          { title: "Faculty & Staff", link: "/administration/faculty-staff" },
          { title: "Admission Office", link: "/administration/admissions" },
          {
            title: "Policies and Regulation",
            link: "/administration/policies",
          },
        ],
      },
      {
        title: "Admission",
        items: [
          { title: "Why MBC?", link: "/admission/why-mbc" },
          { title: "Scholarship", link: "/admission/scholarship" },
          { title: "Fees & Funding", link: "/admission/fees-funding" },
          { title: "Online Admission Form", link: "/apply" },
        ],
      },
    ],
  },
  aboutUs: {
    title: "About Us",
    items: [
      { title: "Gallery", link: "/about/gallary" },
      { title: "Message from Chairman", link: "/about/Chairman-message" },
      { title: "Message from CEO", link: "/about/CEO" },
      { title: "University UCLan", link: "/about/uclan" },
      { title: "NCC Education", link: "/about/ncc-education" },
      { title: "Credit Transfer to...", link: "/about/credit-transfer" },
    ],
  },
  quickLinks: [{ title: "Visit Us", icon: "calendar_today", link: "/VisitUs" }],
};

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [isSticky, setIsSticky] = useState(false);
  const mainTimeoutRef = useRef(null);
  const submenuTimeoutRef = useRef(null);
  const navbarRef = useRef(null);
  const dropdownRef = useRef(null);
  const aboveComponentHeight = useRef(0);

  useEffect(() => {
    const aboveComponents = document.querySelectorAll(".above-navbar");
    aboveComponentHeight.current = Array.from(aboveComponents).reduce(
      (total, el) => total + el.offsetHeight,
      0
    );
  }, []);

  const adjustNestedDropdownPosition = (element) => {
    if (!element) return {};
    const rect = element.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const isOffScreen = rect.right + 240 > viewportWidth;
    return isOffScreen
      ? { left: "auto", right: "100%", transformOrigin: "right top" }
      : { left: "100%", right: "auto", transformOrigin: "left top" };
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
    if (!mobileMenuOpen) {
      setActiveMenu(null);
      setActiveSubmenu(null);
    }
    document.body.style.overflow = mobileMenuOpen ? "auto" : "hidden";
  };

  useEffect(() => {
    const handleScroll = () => {
      const shouldBeSticky = window.scrollY > aboveComponentHeight.current;
      setIsSticky(shouldBeSticky);
    };

    const handleOutsideClick = (e) => {
      if (
        mobileMenuOpen &&
        navbarRef.current &&
        !navbarRef.current.contains(e.target)
      ) {
        setMobileMenuOpen(false);
        setActiveMenu(null);
        setActiveSubmenu(null);
        document.body.style.overflow = "auto";
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.body.style.overflow = "auto";
      if (mainTimeoutRef.current) clearTimeout(mainTimeoutRef.current);
      if (submenuTimeoutRef.current) clearTimeout(submenuTimeoutRef.current);
    };
  }, [mobileMenuOpen]);

  const handleMainMenuEnter = (menuKey) => {
    if (mainTimeoutRef.current) clearTimeout(mainTimeoutRef.current);
    if (submenuTimeoutRef.current) clearTimeout(submenuTimeoutRef.current);
    setActiveMenu(menuKey);
    setActiveSubmenu(null);
  };

  const handleMainMenuLeave = () => {
    mainTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
      setActiveSubmenu(null);
    }, 200);
  };

  const handleMainMenuClick = (menuKey) => {
    setActiveMenu(activeMenu === menuKey ? null : menuKey);
    setActiveSubmenu(null);
  };

  const handleSubmenuEnter = (submenuKey) => {
    if (submenuTimeoutRef.current) clearTimeout(submenuTimeoutRef.current);
    setActiveSubmenu(submenuKey);
  };

  const handleSubmenuLeave = () => {
    submenuTimeoutRef.current = setTimeout(() => {
      setActiveSubmenu(null);
    }, 200);
  };

  const closeAllMenus = () => {
    setActiveMenu(null);
    setActiveSubmenu(null);
    setMobileMenuOpen(false);
    document.body.style.overflow = "auto";
  };

  const renderDropdownItems = (items) => {
    return items.map((item, index) => (
      <motion.a
        key={index}
        href={item.link || "#"}
        className="block px-4 py-2 text-sm text-black hover:bg-[#00609a] hover:text-white rounded-md transition-colors duration-200"
        style={{
          fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
          fontWeight: 400,
          lineHeight: "1.5",
        }}
        onClick={closeAllMenus}
        initial={{ x: -10, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: -10, opacity: 0 }}
        transition={{ duration: 0.2 }}
        aria-label={item.title}
      >
        {item.title}
      </motion.a>
    ));
  };

  const renderDesktopDropdown = (menuKey) => {
    const menu = menuData[menuKey];
    const isOpen = activeMenu === menuKey;
    const isCardMenu = ["programs", "departments"].includes(menuKey);

    return (
      <div
        className="relative z-50 group"
        onMouseEnter={() => handleMainMenuEnter(menuKey)}
        onMouseLeave={handleMainMenuLeave}
        ref={isCardMenu ? dropdownRef : null}
      >
        <motion.button
          className="flex items-center px-2 sm:px-3 py-2 text-sm sm:text-base text-[#000000] transition-colors duration-200 rounded-md hover:bg-[#00609a] hover:text-[#ffffff] focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
          style={{
            fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
            fontWeight: 400,
            lineHeight: "1.5",
          }}
          onClick={() => handleMainMenuClick(menuKey)}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          {menu.title}
          {menu.items && (
            <motion.span
              className="ml-1 text-xs sm:text-sm"
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              ▼
            </motion.span>
          )}
        </motion.button>
        {menu.items && (
          <motion.div
            className={`absolute left-0 z-50 mt-2 bg-[#ffffff] border border-[#000000]/10 rounded-lg shadow-md ${
              isCardMenu
                ? "w-[16rem] sm:w-[18rem] p-4"
                : "w-[14rem] sm:w-[16rem] p-2"
            }`}
            style={{ fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif" }}
            initial="dropdown"
            animate={isOpen ? "dropdownVisible" : "dropdown"}
            variants={animationStyles}
            transition={{ duration: 0.2 }}
            role="menu"
          >
            <AnimatePresence>
              {isOpen &&
                (isCardMenu ? (
                  <div className="space-y-2">
                    {menu.items.map((section, idx) => {
                      const sectionKey = `${menuKey}-${idx}`;
                      const isSubmenuOpen = activeSubmenu === sectionKey;
                      return (
                        <div key={sectionKey} className="relative">
                          <button
                            className="flex items-center justify-between w-full px-3 py-2 text-sm text-[#000000] hover:bg-[#00609a] hover:text-[#ffffff] rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
                            style={{
                              fontFamily:
                                "'Inter', 'Roboto', 'Helvetica', sans-serif",
                              fontWeight: 400,
                              lineHeight: "1.5",
                            }}
                            onMouseEnter={() => handleSubmenuEnter(sectionKey)}
                            onClick={() => handleSubmenuEnter(sectionKey)}
                            aria-expanded={isSubmenuOpen}
                            aria-haspopup={!!section.items}
                          >
                            <span>{section.title}</span>
                            {section.items && (
                              <motion.span
                                className="text-xs"
                                animate={{ rotate: isSubmenuOpen ? 90 : 0 }}
                                transition={{ duration: 0.2 }}
                              >
                                ▶
                              </motion.span>
                            )}
                          </button>
                          {section.items && isSubmenuOpen && (
                            <motion.div
                              className="absolute top-0 z-50 w-[16rem] sm:w-[18rem] bg-[#ffffff] border border-[#000000]/10 rounded-lg shadow-md p-4"
                              style={{
                                ...adjustNestedDropdownPosition(
                                  dropdownRef.current
                                ),
                                fontFamily:
                                  "'Inter', 'Roboto', 'Helvetica', sans-serif",
                              }}
                              initial="nestedDropdown"
                              animate="nestedDropdownVisible"
                              variants={animationStyles}
                              transition={{ duration: 0.2 }}
                              onMouseEnter={() =>
                                handleSubmenuEnter(sectionKey)
                              }
                              onMouseLeave={handleSubmenuLeave}
                              role="menu"
                            >
                              <div className="space-y-1">
                                {renderDropdownItems(section.items)}
                              </div>
                            </motion.div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-1">
                    {renderDropdownItems(menu.items)}
                  </div>
                ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    );
  };

  const renderMobileDropdown = (menuKey) => {
    const menu = menuData[menuKey];
    const isOpen = activeMenu === menuKey;

    return (
      <div className="mb-3">
        <motion.button
          className="flex items-center justify-between w-full px-3 py-2 text-sm sm:text-base text-[#000000] transition-colors duration-200 rounded-md hover:bg-[#00609a] hover:text-[#ffffff] focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
          onClick={() => handleMainMenuClick(menuKey)}
          style={{
            fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
            fontWeight: 400,
            lineHeight: "1.5",
          }}
          whileTap={{ scale: 0.98 }}
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          <span>{menu.title}</span>
          {menu.items && (
            <motion.span
              className="text-xs sm:text-sm"
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              ▼
            </motion.span>
          )}
        </motion.button>
        {menu.items && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pl-4 mt-2">
              {menu.items.map((section, idx) => {
                const sectionKey = `${menuKey}-${idx}`;
                const isSubmenuOpen = activeSubmenu === sectionKey;
                return (
                  <div key={sectionKey} className="mb-2">
                    <button
                      className="flex items-center justify-between w-full px-3 py-1.5 text-sm text-[#000000] transition-colors duration-200 rounded-md hover:bg-[#00609a] hover:text-[#ffffff] focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
                      style={{
                        fontFamily:
                          "'Inter', 'Roboto', 'Helvetica', sans-serif",
                        fontWeight: 400,
                        lineHeight: "1.5",
                      }}
                      onClick={(e) => {
                        if (section.items) {
                          e.preventDefault();
                          handleSubmenuEnter(sectionKey);
                        } else {
                          window.location.href = section.link || "#";
                          closeAllMenus();
                        }
                      }}
                      aria-expanded={isSubmenuOpen}
                      aria-haspopup={!!section.items}
                    >
                      <span>{section.title}</span>
                      {section.items && (
                        <motion.span
                          className="text-xs"
                          animate={{ rotate: isSubmenuOpen ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          ▼
                        </motion.span>
                      )}
                    </button>
                    {section.items && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: isSubmenuOpen ? "auto" : 0,
                          opacity: isSubmenuOpen ? 1 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pl-4 mt-2">
                          {renderDropdownItems(section.items)}
                        </div>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    );
  };

  return (
    <div className="relative z-50" ref={navbarRef}>
      <nav
        className={`w-full bg-[#ffffff] shadow-md transition-all duration-300 ${
          isSticky ? "fixed top-0 left-0 right-0 shadow-lg" : "relative"
        }`}
      >
        <div className="mx-auto max-w-[95%] sm:max-w-7xl px-2 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between py-2 sm:py-3">
            <motion.a
              href="/"
              className="flex items-center space-x-2 sm:space-x-3"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              aria-label="MAYA British College Home"
            >
              <img
                src="/logo1.png"
                alt="MAYA British College Logo"
                className="object-contain w-12 h-auto sm:w-14"
                loading="lazy"
              />
              <div className="hidden sm:block">
                <h1
                  className="text-lg font-bold sm:text-xl"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    color: "#00609a",
                    lineHeight: "1.3",
                  }}
                >
                  MAYA <span className="font-medium">British College</span>
                </h1>
                {/* <p
                  className="text-xs sm:text-sm"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    color: "#000000",
                    lineHeight: "1.4",
                  }}
                >
                  Affiliated to University of Central Lancashire, UK
                </p> */}
              </div>
            </motion.a>

            <motion.button
              className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 flex flex-col items-center justify-center space-y-1 rounded-md bg-[#ffffff] hover:bg-[#00609a] hover:[&>span]:bg-[#ffffff] focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
              onClick={toggleMobileMenu}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <motion.span
                className="w-5 sm:w-6 h-[2px] bg-[#000000] rounded-full"
                animate={{
                  rotate: mobileMenuOpen ? 45 : 0,
                  y: mobileMenuOpen ? 5 : 0,
                }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="w-5 sm:w-6 h-[2px] bg-[#000000] rounded-full"
                animate={{ opacity: mobileMenuOpen ? 0 : 1 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="w-5 sm:w-6 h-[2px] bg-[#000000] rounded-full"
                animate={{
                  rotate: mobileMenuOpen ? -45 : 0,
                  y: mobileMenuOpen ? -5 : 0,
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>

            <div className="items-center hidden space-x-1 lg:flex xl:space-x-2">
              {renderDesktopDropdown("programs")}
              {renderDesktopDropdown("departments")}
              {renderDesktopDropdown("aboutUs")}
              {menuData.quickLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.link}
                  className="flex items-center px-2 sm:px-3 py-1.5 sm:py-2 text-sm sm:text-base text-[#ffffff] bg-[#00609a] rounded-md hover:bg-[#004a76] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
                  style={{
                    fontFamily: "'Inter', 'Roboto', 'Helvetica', sans-serif",
                    fontWeight: 400,
                    lineHeight: "1.5",
                  }}
                  onClick={closeAllMenus}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  aria-label={link.title}
                >
                  {link.icon && (
                    <span className="mr-1 text-sm sm:mr-2 material-icons sm:text-base">
                      {link.icon}
                    </span>
                  )}
                  {link.title}
                </motion.a>
              ))}
            </div>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                className="lg:hidden absolute left-0 right-0 top-full bg-[#ffffff] shadow-lg rounded-b-lg max-h-[80vh] overflow-y-auto"
                initial={{ opacity: 0, y: "-100%" }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: "-100%" }}
                transition={{ duration: 0.4 }}
                role="menu"
                aria-label="Mobile navigation menu"
              >
                <div className="px-3 py-4 sm:px-4 sm:py-6">
                  {renderMobileDropdown("programs")}
                  {renderMobileDropdown("departments")}
                  {renderMobileDropdown("aboutUs")}
                  <div className="mt-3 space-y-2 sm:mt-4">
                    {menuData.quickLinks.map((link, index) => (
                      <motion.a
                        key={index}
                        href={link.link}
                        className="flex items-center px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base text-[#ffffff] bg-[#00609a] rounded-md hover:bg-[#004a76] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00609a] focus:ring-offset-2"
                        style={{
                          fontFamily:
                            "'Inter', 'Roboto', 'Helvetica', sans-serif",
                          fontWeight: 400,
                          lineHeight: "1.5",
                        }}
                        onClick={closeAllMenus}
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.96 }}
                        aria-label={link.title}
                      >
                        {link.icon && (
                          <span className="mr-2 text-sm sm:mr-3 material-icons sm:text-base">
                            {link.icon}
                          </span>
                        )}
                        {link.title}
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
      <div className={isSticky ? "h-12 sm:h-16" : ""} />
    </div>
  );
};

export default Navbar;
