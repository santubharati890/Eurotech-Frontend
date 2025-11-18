import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";

export default function GoldscalePage() {
  const images = ["gold1.jpg", "gold2.jpg"];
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
          {/* Left Image Slider */}
          <div className="relative group w-full rounded-3xl overflow-hidden shadow-2xl h-[500px] md:w-[90%] mx-auto">
            <img
              key={currentIndex}
              src={images[currentIndex]}
              alt="Gold Scale"
              className="w-full h-full object-cover rounded-3xl transition-transform duration-700 ease-in-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent rounded-3xl"></div>

            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-lg font-semibold tracking-wide">ETTH SERIES</h3>
              <p className="text-sm opacity-90">Gold Scale by Eurotech</p>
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
              GOLD SCALE <span className="text-teal-600">(ETTH SERIES)</span>
            </h2>
            <h3 className="text-lg font-semibold text-gray-600">MAKE - EUROTECH</h3>

            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-100">
              <h4 className="text-xl font-semibold mb-3 text-teal-700">MAIN FEATURES</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed">
                <li>High Precision Load Cell Technology</li>
                <li>Bright Red / Green LED Display</li>
                <li>Compact & Elegant Stainless-Steel Design</li>
                <li>Fast Response Time with Auto Zero Tracking</li>
                <li>Piece Counting and Carat Conversion</li>
                <li>Overload and Low Battery Indication</li>
                <li>Rechargeable Battery Backup (up to 24 hrs)</li>
                <li>Selectable Weighing Units: g, ct, oz, etc.</li>
                <li>Easy Calibration Function</li>
                <li>Ideal for Jewelry & Laboratory Applications</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-teal-50 to-teal-100 rounded-2xl shadow p-6 border border-teal-200">
              <h4 className="text-xl font-semibold mb-3 text-teal-700">TECHNICAL SPECIFICATION</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed">
                <li>Display: 7 Segment Bright LED (6 Digit)</li>
                <li>Power Supply: 230V AC ±10%, 50Hz</li>
                <li>Accuracy: ±0.001g (Depending on Model)</li>
                <li>Temperature Range: 10°C to 45°C</li>
                <li>Battery Backup: Up to 24 Hours</li>
              </ul>
            </div>

            
          </div>
        </div>

        {/* Bottom Table */}
        <div className="mt-16 container mx-auto px-6 lg:px-12 overflow-x-auto rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">SPECIFICATION TABLE</h3>
          <table className="w-full border-collapse text-center text-sm md:text-base">
            <thead className="bg-gradient-to-r from-teal-600 to-teal-500 text-white uppercase tracking-wide">
              <tr>
                <th className="px-4 py-3">Model</th>
                <th className="px-4 py-3">Capacity</th>
                <th className="px-4 py-3">Division</th>
                <th className="px-4 py-3">Pan Size</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["ETTH-200", "200 g", "0.01 g", "110 × 110 mm"],
                ["ETTH-300", "300 g", "0.01 g", "110 × 110 mm"],
                ["ETTH-600", "600 g", "0.01 g", "110 × 110 mm"],
                ["ETTH-1000", "1000 g", "0.01 g", "110 × 110 mm"],
                ["ETTH-2000", "2000 g", "0.01 g", "110 × 110 mm"],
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
