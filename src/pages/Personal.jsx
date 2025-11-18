import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";

export default function PersonalScalePage() {
  const images = ["personalscale1.jpg", "personalscale2.jpg"];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => handleNext(), 3500);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % images.length);

  return (
    <>
      <Navbar />

      <section className="relative bg-gradient-to-b from-gray-50 via-white to-teal-50 py-16">
        <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Image Slider */}
          <div className="relative group w-full rounded-3xl overflow-hidden shadow-2xl h-[500px] md:w-[90%] mx-auto">
            <img
              key={currentIndex}
              src={images[currentIndex]}
              alt="Personal Scale"
              className="w-full h-full object-cover rounded-3xl transition-transform duration-700 ease-in-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent rounded-3xl"></div>

            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-lg font-semibold tracking-wide">PTPW SERIES</h3>
              <p className="text-sm opacity-90">Personal Scale by Eurotech</p>
            </div>

            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 rounded-full p-2 shadow-xl backdrop-blur-md transition transform hover:scale-105"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 rounded-full p-2 shadow-xl backdrop-blur-md transition transform hover:scale-105"
            >
              <ChevronRight size={24} />
            </button>

            <div className="absolute bottom-4 w-full flex justify-center gap-2">
              {images.map((_, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i === currentIndex ? "bg-white" : "bg-gray-400/50"
                  }`}
                ></div>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="space-y-6 text-gray-800">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              PERSONAL SCALE <span className="text-teal-600">(ETPW SERIES)</span>
            </h2>
            <h3 className="text-lg font-semibold text-gray-600">MAKE - EUROTECH</h3>

            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-100">
              <h4 className="text-xl font-semibold mb-3 text-teal-700">MAIN FEATURES</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed">
                <li>Compact and lightweight design</li>
                <li>High-precision digital measurement</li>
                <li>Automatic on/off and tare function</li>
                <li>Supports multiple units: kg, lb, st</li>
                <li>Tempered glass platform for durability</li>
                <li>Overload and low battery indication</li>
                <li>Backlit LCD display</li>
                <li>Battery-operated and energy-efficient</li>
                <li>Stylish design suitable for home use</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-teal-50 to-teal-100 rounded-2xl shadow p-6 border border-teal-200">
              <h4 className="text-xl font-semibold mb-3 text-teal-700">TECHNICAL SPECIFICATION</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed">
                <li>Type: Digital Personal Scale</li>
                <li>Maximum Capacity: 180 kg / 400 lb</li>
                <li>Readability: 100 g / 0.2 lb</li>
                <li>Platform Size: 300 × 300 mm</li>
                <li>Power Supply: 2 × AAA Batteries</li>
                <li>Data Output: None</li>
                <li>Operating Temp: 10°C to 40°C</li>
              </ul>
            </div>

           
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
