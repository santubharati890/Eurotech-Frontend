import React, { useState, useEffect } from "react";
import { FaSearch, FaBars, FaTimes, FaInstagram, FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link } from 'react-router-dom'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [nestedOpen, setNestedOpen] = useState(null);
  const [deepOpen, setDeepOpen] = useState(null);
  const [scrolled, setScrolled] = useState(false);




  const [desktopBox, setDesktopBox] = useState(false);
  const [rotated, setRotated] = useState(false);


  const handleDesktopBox = () => {
    if (window.innerWidth >= 1280) {
      setDesktopBox(!desktopBox);
      setRotated(!rotated);
    }
  };

  const handleBoxClose = () => {
    setDesktopBox(false);
    setRotated(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 0.8;
      setScrolled(window.scrollY > heroHeight);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDropdown = (name) => {
    setDropdownOpen(dropdownOpen === name ? null : name);
    setNestedOpen(null); // Reset nested when main dropdown toggles
    setDeepOpen(null); // Reset deep nested as well
  };

  const toggleNested = (name) => {
    if (nestedOpen === name) {
      setNestedOpen(null);
      if (name === "Weight Bridge") {
        setDeepOpen(null);
      }
    } else {
      setNestedOpen(name);
      setDeepOpen(null); // Close deep when switching nested
    }
  };

  const toggleDeep = (name) => {
    setDeepOpen(deepOpen === name ? null : name);
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? "bg-white  shadow" : "bg-white"} sticky top-0 z-50 transition-all duration-300`}>
        <div className="container mx-auto flex justify-start items-center py-10 px-6 h-28">
          {/* Logo */}
          <div className="flex items-center space-x-4 ">
            <img src="/euro.jpg" alt="Logo" className="h-22 w-56" />
          </div>

          {/* Desktop Menu */}
          <ul
            className={`hidden lg:flex gap-6 ${scrolled ? "text-black" : "text-black"
              } font-medium text-lg items-center flex-1 justify-center h-28`}
          >
            {/* Home */}
            <li className="h-28 flex items-center hover:bg-red-500 transition duration-300 px-6">
              <Link
                to="/"
                className={`h-full w-full flex items-center justify-center ${scrolled ? "text-black" : "text-black"
                  }`}
              >
                Home
              </Link>

            </li>

            {/* About */}
            <li className="h-28 flex items-center hover:bg-red-500 transition duration-300 px-6">

              <Link to="/about" className={`h-full w-full flex items-center justify-center ${scrolled ? "text-black" : "text-black"}`}  >About Us</Link>
            </li>

            {/* Products Dropdown */}
            <li
              className="relative h-28 flex items-center hover:bg-red-500 transition duration-300 px-6"
              onMouseEnter={() => toggleDropdown("Products")}
              onMouseLeave={() => toggleDropdown(null)}
            >
              <button
                className={`flex items-center gap-1 w-full h-full justify-center ${scrolled ? "text-black" : "text-black"
                  }`}
              >
                Products <IoMdArrowDropdown className={`ml-1 inline-block transition-transform duration-300 ${dropdownOpen === "Products" ? "rotate-180" : ""}`} />
              </button>
              {dropdownOpen === "Products" && (
                <ul className="absolute top-full left-0 bg-white shadow rounded  py-2 w-max z-50">
                  {/* Weighting Scales with nested */}
                  <li className="relative"
                    onMouseEnter={() => setNestedOpen("Weighting Scales")}
                    onMouseLeave={() => setNestedOpen(null)}>
                    <button className="flex justify-between w-full px-6 py-2 text-gray-700 hover:bg-gray-100">
                      Weighing Scales <IoMdArrowDropdown className={`ml-1 transition-transform duration-300 ${nestedOpen === "Weighting Scales" ? "rotate-180" : ""}`} />
                    </button>
                    {nestedOpen === "Weighting Scales" && (
                      <ul className="absolute top-0 left-full bg-white shadow rounded py-2 w-max">
                        <li><Link to="/tabletop" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">Tabletop Scales</Link></li>
                        <li><Link to="/platform" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">Platform Scales</Link></li>
                        <li><Link to="/hanging" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">Hanging Scales</Link></li>
                        <li><Link to="/crane" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">Crane Scale</Link></li>
                        <li><Link to="/gold" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">Gold & Jewellery Scales</Link></li>
                        <li><Link to="/baby" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">Baby Scale</Link></li>
                        <li><Link to="/personal" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">Personal Scales</Link></li>
                        <li><Link to="/test" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">Test & Measurement</Link></li>
                      </ul>
                    )}
                  </li>

                  {/* Weight Bridge with nested */}
                  <li className="relative"
                    onMouseEnter={() => { setNestedOpen("Weight Bridge"); setDeepOpen(null); }}
                    onMouseLeave={() => { setNestedOpen(null); setDeepOpen(null); }}>
                    <button className="flex justify-between w-full px-6 py-2 text-gray-700 hover:bg-gray-100">
                      Weigh Bridge <IoMdArrowDropdown className={`ml-1 transition-transform duration-300 ${nestedOpen === "Weight Bridge" ? "rotate-180" : ""}`} />
                    </button>
                    {nestedOpen === "Weight Bridge" && (
                      <ul className="absolute top-0 left-full bg-white shadow rounded py-2 w-max">
                        {/* Static Weight Bridge with deep nested */}
                        <li className="relative"
                          onMouseEnter={() => setDeepOpen("static")}
                          onMouseLeave={() => setDeepOpen(null)}>
                          <button className="flex justify-between w-full px-6 py-1 text-gray-700 hover:bg-gray-100">
                            Static Weigh Bridge <IoMdArrowDropdown className={`ml-1 transition-transform duration-300 ${deepOpen === "static" ? "rotate-180" : ""}`} />
                          </button>
                          {deepOpen === "static" && (
                            <ul className="absolute top-0 left-full bg-white shadow rounded py-2 w-max">
                              <li><Link to="/pitless" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">Pitless Weighbridge</Link></li>
                              <li><Link to="/pitType" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">Pit Type Weighbridge</Link></li>
                              <li><Link to="/concrete" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">Concrete Weighbridge</Link></li>
                            </ul>
                          )}
                        </li>

                        {/* Weight in Motion with deep nested */}
                        <li className="relative"
                          onMouseEnter={() => setDeepOpen("wim")}
                          onMouseLeave={() => setDeepOpen(null)}>
                          <button className="flex justify-between w-full px-6 py-1 text-gray-700 hover:bg-gray-100">
                            Weigh in Motion <IoMdArrowDropdown className={`ml-1 transition-transform duration-300 ${deepOpen === "wim" ? "rotate-180" : ""}`} />
                          </button>
                          {deepOpen === "wim" && (
                            <ul className="absolute top-0 left-full bg-white shadow rounded py-2 w-max">
                              <li><Link to="/road" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">Road Weigh-in-Motion</Link></li>
                              <li><Link to="/rail" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">Rail Weigh-in-Motion</Link></li>
                            </ul>
                          )}
                        </li>
                      </ul>
                    )}
                  </li>

                  <li><Link to="/weightingSystems" className="block px-6 py-2 text-gray-700 hover:bg-gray-100">Weighing Systems</Link></li>
                  <li><Link to="/landCells" className="block px-6 py-2 text-gray-700 hover:bg-gray-100">Load Cells</Link></li>
                  <li><Link to="/weightingIndicator" className="block px-6 py-2 text-gray-700 hover:bg-gray-100">Weighing Indicator</Link></li>
                  <li><Link to="/analytical" className="block px-6 py-2 text-gray-700 hover:bg-gray-100">Analytical Balance</Link></li>
                </ul>
              )}
            </li>

            {/* Services Dropdown */}
            <li
              className="relative h-28 flex items-center hover:bg-red-500 transition duration-300 px-6"
              onMouseEnter={() => toggleDropdown("Services")}
              onMouseLeave={() => toggleDropdown(null)}
            >
              <button
                className={`flex items-center gap-1 w-full h-full justify-center ${scrolled ? "text-black" : "text-black"
                  }`}
              >
                Services <IoMdArrowDropdown className={`ml-1 inline-block transition-transform duration-300 ${dropdownOpen === "Services" ? "rotate-180" : ""}`} />
              </button>
              {dropdownOpen === "Services" && (
                <ul className="absolute top-full left-0 bg-white shadow rounded  py-2 w-max z-50">
                  <li><a href="#" className="block px-6 py-2 text-gray-700 hover:bg-gray-100">Service 1</a></li>
                  <li><a href="#" className="block px-6 py-2 text-gray-700 hover:bg-gray-100">Service 2</a></li>
                  <li><a href="#" className="block px-6 py-2 text-gray-700 hover:bg-gray-100">Service 3</a></li>
                </ul>
              )}
            </li>

            {/* Gallery Dropdown */}
            <li
              className="relative h-28 flex items-center hover:bg-red-500 transition duration-300 px-6"
              onMouseEnter={() => toggleDropdown("Gallery")}
              onMouseLeave={() => toggleDropdown(null)}
            >
              <button
                className={`flex items-center gap-1 w-full h-full justify-center ${scrolled ? "text-black" : "text-black"
                  }`}
              >
                Gallery <IoMdArrowDropdown className={`ml-1 inline-block transition-transform duration-300 ${dropdownOpen === "Gallery" ? "rotate-180" : ""}`} />
              </button>
              {dropdownOpen === "Gallery" && (
                <ul className="absolute top-full left-0 bg-white shadow rounded  py-2 w-max z-50">
              <li><Link to="/Galleryphoto" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">photos</Link></li>
               <li><Link to="/Galleryvideo" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">video</Link></li>

                </ul>
              )}
            </li>

            <li className="h-28 flex items-center hover:bg-red-500 transition duration-300 px-6">
              <Link
                to="/contact"
                className={`h-full w-full flex items-center justify-center ${scrolled ? "text-black" : "text-black"
                  }`}
              >
                Contact Us
              </Link>
            </li>
          </ul>


          <div>
            <button onClick={handleDesktopBox} className={`${scrolled ? "text-black" : "text-black"} hover:text-blue-600    hidden lg:block text-gray-700 transition-transform duration-300 ${rotated ? "rotate-90" : "rotate-0"} `}><FaBars size={24} /></button>
          </div>

          {desktopBox && (
            <div className="hidden lg:block fixed top-[8px] right-0 w-150 md:w-150 h-[1050px] bg-gray-900 shadow-lg z-40 animate-slideDown p-4">
              <div className="flex justify-between items-center px-4 py-3 border-b border-gray-700">
                <h2 className="text-lg font-semibold text-white"><div className="flex space-x-4 pt-1">
                  <a href="#" className="text-gray-300 hover:text-pink-500 transition duration-300">
                    <FaInstagram size={26} />
                  </a>
                  <a href="#" className="text-gray-300 hover:text-blue-500 transition duration-300">
                    <FaFacebook size={26} />
                  </a>
                  <a href="#" className="text-gray-300 hover:text-sky-400 transition duration-300">
                    <FaTwitter size={26} />
                  </a>
                  <a href="#" className="text-gray-300 hover:text-red-500 transition duration-300">
                    <FaYoutube size={26} />
                  </a>
                </div></h2>
                <button
                  onClick={handleBoxClose}
                  className="text-gray-300 hover:text-red-500 transition-transform duration-300"
                >
                  <FaTimes size={22} />
                </button>
              </div>

              <div className="flex flex-col items-start py-100 px-122 space-y-4 text-gray-200 font-medium">
                {/* Office Address */}
                <div>
                  <h3 className="text-lg font-semibold text-blue-400 mb-1">Office Address</h3>
                  <p>Euro tech Pvt. Ltd.</p>
                  <p>Chandaka Industrial Estate,Gayatree Vihar</p>
                  <p>Chandrasekharpur, Bhubaneswar-751024</p>
                  <p>odisha, India</p>
                </div>

                {/* Email */}
                <div>
                  <h3 className="text-lg font-semibold text-blue-400 mb-1">Email</h3>
                  <p>eurotech_rkj@yahoo.com</p>
                </div>

                {/* Phone */}
                <div>
                  <h3 className="text-lg font-semibold text-blue-400 mb-1">Phone</h3>
                  <p>+91 9861093655</p>
                  <p>+91 9861344599</p>
                </div>

                {/* Social Media Icons */}


                {/* Map */}
                <div>
                  <h3 className="text-lg font-semibold text-blue-400 mb-1">Location</h3>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3748.123!2d85.8245!3d20.2961!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a2b3c4d5e6f7%3A0x123456789abcdef!2sChandaka%20Industrial%20Estate%2C%20Gayatree%20Vihar%2C%20Chandrasekharpur%2C%20Bhubaneswar%2C%20Odisha%2C%20India!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin"
                    width="100%"
                    height="200"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>
          )}



          {/* ............................. */}



          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden ml-auto ${scrolled ? "text-black" : "text-black"} hover:text-blue-600`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <FaBars size={24} />
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-white shadow-lg w-full z-40">
            <ul className={`flex flex-col p-4 space-y-2 ${scrolled ? "text-black" : "text-gray"} font-medium`}>
              <li><Link to="/" className={`block py-2 ${scrolled ? "text-black" : "text-gray"} hover:text-blue-600`}>Home</Link></li>
              <li><Link to="/about" className={`block py-2 ${scrolled ? "text-black" : "text-gray"} hover:text-blue-600`}>About Us</Link></li>

              {/* Products Dropdown Mobile */}
              <li>
                <button
                  onClick={() => toggleDropdown("Products")}
                  className="flex justify-between w-full py-2 text-gray-700 hover:text-blue-600 items-center"
                >
                  Products <IoMdArrowDropdown className={`transition-transform duration-300 ${dropdownOpen === "Products" ? "rotate-180" : ""}`} />
                </button>
                {dropdownOpen === "Products" && (
                  <ul className="pl-4 mt-1 space-y-1 text-black">
                    {/* Weighting Scales nested */}
                    <li>
                      <button
                        onClick={() => toggleNested("Weighting Scales")}
                        className="flex justify-between w-full py-1 text-gray-700 hover:text-blue-600 items-center"
                      >
                        Weighting Scales <IoMdArrowDropdown className={`transition-transform duration-300 ${nestedOpen === "Weighting Scales" ? "rotate-180" : ""}`} />
                      </button>
                      {nestedOpen === "Weighting Scales" && (
                        <ul className="pl-4 mt-1 space-y-1">
                          <li><Link to="/tabletop" className="block py-1 text-gray-700 hover:bg-gray-100">Tabletop Scales</Link></li>
                          <li><Link to="/platform" className="block py-1 text-gray-700 hover:bg-gray-100">Platform Scales</Link></li>
                          <li><Link to="/hanging" className="block py-1 text-gray-700 hover:bg-gray-100">Hanging Scales</Link></li>
                          <li><Link to="/crane" className="block py-1 text-gray-700 hover:bg-gray-100">Crane Scale</Link></li>
                          <li><Link to="/gold" className="block py-1 text-gray-700 hover:bg-gray-100">Gold & Jewellery Scales</Link></li>
                          <li><Link to="/baby" className="block py-1 text-gray-700 hover:bg-gray-100">Baby Scale</Link></li>
                          <li><Link to="/personal" className="block py-1 text-gray-700 hover:bg-gray-100">Personal Scales</Link></li>
                          <li><Link to="/test" className="block py-1 text-gray-700 hover:bg-gray-100">Test & Measurement</Link></li>
                        </ul>
                      )}
                    </li>

                    {/* Weight Bridge nested */}
                    <li>
                      <button
                        onClick={() => toggleNested("Weight Bridge")}
                        className="flex justify-between w-full py-1 text-gray-700 hover:text-blue-600 items-center"
                      >
                        Weight Bridge <IoMdArrowDropdown className={`transition-transform duration-300 ${nestedOpen === "Weight Bridge" ? "rotate-180" : ""}`} />
                      </button>
                      {nestedOpen === "Weight Bridge" && (
                        <ul className="pl-4 mt-1 space-y-1 text-black">
                          {/* Static Weight Bridge deep nested */}
                          <li>
                            <button
                              onClick={() => toggleDeep("static")}
                              className="flex justify-between w-full py-1 text-gray-700 hover:text-blue-600 items-center"
                            >
                              Static Weight Bridge <IoMdArrowDropdown className={`transition-transform duration-300 ${deepOpen === "static" ? "rotate-180" : ""}`} />
                            </button>
                            {deepOpen === "static" && (
                              <ul className="pl-4 mt-1 space-y-1 text-black">
                                <li><Link to="/pitless" className="block py-1 text-gray-700 hover:bg-gray-100">Pitless Weighbridge</Link></li>
                                <li><Link to="/pitType" className="block py-1 text-gray-700 hover:bg-gray-100">Pit Type Weighbridge</Link></li>
                                <li><Link to="/concrete" className="block py-1 text-gray-700 hover:bg-gray-100">Concrete Weighbridge</Link></li>
                              </ul>
                            )}
                          </li>

                          {/* Weight in Motion deep nested */}
                          <li>
                            <button
                              onClick={() => toggleDeep("wim")}
                              className="flex justify-between w-full py-1 hover:text-blue-600 items-center"
                            >
                              Weight in Motion <IoMdArrowDropdown className={`transition-transform duration-300 ${deepOpen === "wim" ? "rotate-180" : ""}`} />
                            </button>
                            {deepOpen === "wim" && (
                              <ul className="pl-4 mt-1 space-y-1 text-black">
                                <li><Link to="/road" className="block py-1 text-gray-700 hover:bg-gray-100">Road Weigh-in-Motion</Link></li>
                                <li><Link to="/rail" className="block py-1 text-gray-700 hover:bg-gray-100">Rail Weigh-in-Motion</Link></li>
                              </ul>
                            )}
                          </li>
                        </ul>
                      )}
                    </li>

                    <li><Link to="/weightingSystems" className="block py-1 text-gray-700">Weighting Systems</Link></li>
                    <li><Link to="/landCells" className="block py-1 text-gray-700">Land Cells</Link></li>
                    <li><Link to="/weightingIndicator" className="block py-1 text-gray-700">Weighting Indicator</Link></li>
                    <li><Link to="/analytical" className="block py-1 text-gray-700">Analytical Balance</Link></li>
                  </ul>
                )}
              </li>

              {/* Services Dropdown Mobile */}
              <li>
                <button
                  onClick={() => toggleDropdown("Services")}
                  className={`flex justify-between w-full py-2 ${scrolled ? "text-black" : "text-gray"} hover:text-blue-600 items-center`}
                >
                  Services <IoMdArrowDropdown className={`transition-transform duration-300 ${dropdownOpen === "Services" ? "rotate-180" : ""}`} />
                </button>
                {dropdownOpen === "Services" && (
                  <ul className="pl-4 mt-1 space-y-1 text-black">
                    <li><Link to="#" className="block py-1 text-gray-700 hover:bg-gray-100">Service 1</Link></li>
                    <li><Link to="#" className="block py-1 text-gray-700 hover:bg-gray-100">Service 2</Link></li>
                    <li><Link to="#" className="block py-1 text-gray-700 hover:bg-gray-100">Service 3</Link></li>
                  </ul>
                )}
              </li>

              {/* Gallery Dropdown Mobile */}
              <li>
                <button
                  onClick={() => toggleDropdown("Gallery")}
                  className={`flex justify-between w-full py-2 ${scrolled ? "text-black" : "text-gray"} hover:text-blue-600 items-center`}
                >
                  Gallery <IoMdArrowDropdown className={`transition-transform duration-300 ${dropdownOpen === "Gallery" ? "rotate-180" : ""}`} />
                </button>
                {dropdownOpen === "Gallery" && (
                  <ul className="pl-4 mt-1 space-y-1 text-black">
              <li><Link to="/Galleryphoto" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">photos</Link></li>
               <li><Link to="/Galleryvideo" className="block px-6 py-1 text-gray-700 hover:bg-gray-100">video</Link></li>

                </ul>
                )}
              </li>

              <li><Link to="/contact" className={`block py-2 ${scrolled ? "text-black" : "text-gray"} hover:text-blue-600`}>Contact Us</Link></li>
            </ul>
          </div>
        )}
      </nav>
    </>
  );
}