import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Platformpage() {
  const images = ["platform1.jpg", "platform2.jpg"];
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
        {/* --- Top Image + Details --- */}
        <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Image Slider */}
          <div className="relative group w-full rounded-3xl overflow-hidden shadow-2xl h-[400px] md:w-[90%] mx-auto">
            <img
              key={currentIndex}
              src={images[currentIndex]}
              alt="Platform Scale"
              className="w-full h-full object-cover rounded-3xl transition-transform duration-700 ease-in-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent rounded-3xl"></div>

            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-lg font-semibold tracking-wide">ETP SERIES</h3>
              <p className="text-sm opacity-90">Platform Scale by Eurotech</p>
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

          {/* Right Details */}
          <div className="space-y-6 text-gray-800">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              PLATFORM SCALE <span className="text-teal-600">(ETP SERIES)</span>
            </h2>
            <h3 className="text-lg font-semibold text-gray-600">
              MAKE - EUROTECH
            </h3>

            {/* --- Main Features --- */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-100">
              <h4 className="text-xl font-semibold mb-3 text-teal-700">
                MAIN FEATURES
              </h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed">
                <li>Software calibration</li>
                <li>25mm LED display</li>
                <li>Built-in battery backup</li>
                <li>User selectable unit</li>
                <li>Mouse protection</li>
                <li>Overload protection</li>
                <li>AC/DC indication</li>
              </ul>
            </div>

            {/* --- Technical Specs --- */}
            <div className="bg-gradient-to-r from-teal-50 to-teal-100 rounded-2xl shadow p-6 border border-teal-200">
              <h4 className="text-xl font-semibold mb-3 text-teal-700">
                TECHNICAL SPECIFICATION
              </h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed">
                <li>7 Segment LED Display (6 Digit)</li>
                <li>Overload Capacity: Up to 150%</li>
                <li>Power Supply: 230V AC ±10%, 50Hz</li>
                <li>Temperature Range: 0°C to 50°C</li>
                <li>Battery Backup: Up to 24 Hours</li>
              </ul>
            </div>
          </div>
        </div>

        {/* --- Second Image + Unique Features --- */}
        <div className="container mx-auto px-6 lg:px-12 mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="relative group w-full rounded-3xl overflow-hidden shadow-2xl h-[400px] md:w-[90%] mx-auto">
            <img
              src={images[1]}
              alt="Unique Features Platform Scale"
              className="w-full h-full object-cover rounded-3xl transition-transform duration-700 ease-in-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent rounded-3xl"></div>

            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-lg font-semibold tracking-wide">ETP SERIES</h3>
              <p className="text-sm opacity-90">Platform Scale by Eurotech</p>
            </div>
          </div>

          {/* Right Unique Features */}
          <div className="space-y-6 text-gray-800">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              UNIQUE <span className="text-teal-600">FEATURES</span>
            </h2>
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-100">
              <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed">
                <li>Software calibration</li>
                <li>25mm LED display</li>
                <li>Built-in battery backup</li>
                <li>kg/Litre conversion</li>
                <li>User selectable unit</li>
                <li>Mouse protection</li>
                <li>Overload protection</li>
                <li>AC/DC indication</li>
              </ul>
            </div>
          </div>
        </div>

        {/* --- Specification Table --- */}
        <div className="mt-16 container mx-auto px-6 lg:px-6 overflow-x-auto rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">
            SPECIFICATION TABLE
          </h3>
          <table className="w-full border-collapse text-center text-sm md:text-base">
            <thead className="bg-gradient-to-r from-teal-600 to-teal-500 text-white uppercase tracking-wide">
              <tr>
                <th className="px-4 py-3">Model</th>
                <th className="px-4 py-3">Capacity</th>
                <th className="px-4 py-3">Division</th>
                <th className="px-4 py-3">Platform Size</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["ETP-100", "100 Kg", "10 g", ["500 × 500 mm"]],
                ["ETP-200", "200 Kg", "20 g", ["600 × 600 mm"]],
                ["ETP-300", "300 Kg", "50 g", ["600 × 600 mm"]],
                ["ETP-500", "500 Kg", "50 g", ["750 × 750 mm"]],
                ["ETP-1000", "1000 Kg", "100 g", ["1000 × 1000 mm"]],
                ["ETP-2000", "2000 Kg", "200 g", ["1200 × 1200 mm"]],
                ["ETP-3000", "3000 Kg", "500 g", ["1500 × 1000 mm"]],
                ["ETP-5000", "5000 Kg", "500 g", ["2500 × 1200 mm"]],
                ["ETP-10000", "10000 Kg", "1 Kg", ["3000 × 1500 mm"]],
              ].map((row, i) =>
                row[3].map((size, j) => (
                  <tr
                    key={`${i}-${j}`}
                    className="border-b border-gray-200 hover:bg-teal-50 transition-colors duration-300"
                  >
                    {j === 0 && (
                      <td
                        rowSpan={row[3].length}
                        className="border px-4 py-3 text-gray-700 font-medium"
                      >
                        {row[0]}
                      </td>
                    )}
                    {j === 0 && (
                      <td
                        rowSpan={row[3].length}
                        className="border px-4 py-3 text-gray-700"
                      >
                        {row[1]}
                      </td>
                    )}
                    {j === 0 && (
                      <td
                        rowSpan={row[3].length}
                        className="border px-4 py-3 text-gray-700"
                      >
                        {row[2]}
                      </td>
                    )}
                    <td className="border px-4 py-3 text-gray-700">{size}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <Footer />
    </>
  );
}
