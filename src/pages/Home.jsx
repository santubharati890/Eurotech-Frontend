import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero"
import About from "../components/About"
import Products from "../components/Products"
import WhyUs from "../components/WhyUs"
import Testimonials from "../components/Testimonials"
import Clients from "../components/Clients"
import Gallery from "../components/Gallery"
import Footer from "../components/Footer"
import EnquiryForm from "../components/EnquiryForm"

function Home() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <WhyUs />
      <Testimonials />
      <Clients />
      <Gallery />
      <Footer />
      {showPopup && <EnquiryForm onClose={closePopup} />}
    </div>
  );
}

export default Home;
