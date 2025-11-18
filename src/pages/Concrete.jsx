import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";

export default function ConcreteScalePage() {
  const images = ["concretescale1.jpg", "concretescale2.jpg"];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => handleNext(), 3500);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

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
              alt="Concrete Scale"
              className="w-full h-full object-cover rounded-3xl transition-transform duration-700 ease-in-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent rounded-3xl"></div>

            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-lg font-semibold tracking-wide">ETW SERIES</h3>
              <p className="text-sm opacity-90">Concrete Weigh Bridge by Eurotech</p>
            </div>

            {/* Controls */}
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

            {/* Dots */}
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
              CONCRETE WEIGH BRIDGE <span className="text-teal-600">(ETW SERIES)</span>
            </h2>
            <h3 className="text-lg font-semibold text-gray-600">MAKE - EUROTECH</h3>

            {/* Main Features */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-100">
              <h4 className="text-xl font-semibold mb-3 text-teal-700">MAIN FEATURES</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed">
                <li>High-precision digital load cell system</li>
                <li>Designed for batching and concrete plant use</li>
                <li>Robust steel frame for heavy loads</li>
                <li>Easy integration with batching software</li>
                <li>Weatherproof and corrosion-resistant coating</li>
                <li>Microcontroller-based weighing indicator</li>
                <li>Supports RS232, USB, and Ethernet interfaces</li>
                <li>Auto calibration and zero tracking function</li>
                <li>Low maintenance and long-lasting durability</li>
                <li>Compatible with computer & printer integration</li>
              </ul>
            </div>

            {/* Technical Specification */}
            <div className="bg-gradient-to-r from-teal-50 to-teal-100 rounded-2xl shadow p-6 border border-teal-200">
              <h4 className="text-xl font-semibold mb-3 text-teal-700">TECHNICAL SPECIFICATION</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed">
                <li>Type: Surface Mounted Installation</li>
                <li>Platform Material: Heavy Duty Mild Steel</li>
                <li>Load Cell: IP68 Rated Alloy Steel / SS</li>
                <li>Power Supply: 230V AC ±10%, 50Hz</li>
                <li>Battery Backup: 24 Hours (Rechargeable)</li>
                <li>Accuracy: ±0.1% of full scale</li>
                <li>Operating Temp: -10°C to +50°C</li>
              </ul>
            </div>

            {/* Brochure Download */}
            <div className="pt-4">
              <button className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-full font-medium shadow-md transition transform hover:-translate-y-1 hover:shadow-lg">
                <Download size={20} /> Download Brochure
              </button>
            </div>
          </div>
        </div>

        {/* Specification Table */}
        <div className="mt-16 container mx-auto px-6 lg:px-12 overflow-x-auto rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">
            SPECIFICATION TABLE
          </h3>
          <table className="w-full border-collapse text-center text-sm md:text-base">
            <thead className="bg-gradient-to-r from-teal-600 to-teal-500 text-white uppercase tracking-wide">
              <tr>
                <th className="px-4 py-3">Model</th>
                <th className="px-4 py-3">Capacity</th>
                <th className="px-4 py-3">Platform Size (L × W)</th>
                <th className="px-4 py-3">No. of Load Cells</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["CWS-5T", "5 Ton", "3m × 3m", "4"],
                ["CWS-10T", "10 Ton", "4m × 3m", "4"],
                ["CWS-15T", "15 Ton", "5m × 3m", "6"],
                ["CWS-20T", "20 Ton", "6m × 3m", "6"],
                ["CWS-25T", "25 Ton", "7m × 3m", "6"],
              ].map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-200 hover:bg-teal-50 transition-colors duration-300"
                >
                  <td className="border px-4 py-3 text-gray-700">{row[0]}</td>
                  <td className="border px-4 py-3 text-gray-700">{row[1]}</td>
                  <td className="border px-4 py-3 text-gray-700">{row[2]}</td>
                  <td className="border px-4 py-3 text-gray-700">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Footer />
    </>
  );
}
