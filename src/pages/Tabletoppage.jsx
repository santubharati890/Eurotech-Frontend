import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";

export default function Tabletoppage() {
  const images = ["tabletop1.jpg", "tabletop2.jpg"];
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

      {/* ---- Hero Section ---- */}
      <section className="relative bg-gradient-to-b from-gray-50 via-white to-teal-50 py-16">
        <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* ---- Left Image Section ---- */}
          <div className="relative group w-full rounded-3xl overflow-hidden shadow-2xl">
            <img
              key={currentIndex}
              src={images[currentIndex]}
              alt="Table Top Balance"
              className="w-full h-[480px] object-cover rounded-3xl transition-all duration-700 ease-in-out group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent rounded-3xl"></div>

            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-lg font-semibold tracking-wider">ETT SERIES</h3>
              <p className="text-sm opacity-90">Table Top Balance by Eurotech</p>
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

          {/* ---- Right Description ---- */}
          <div className="space-y-6 text-gray-800">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              TABLE TOP BALANCE <span className="text-teal-600">(ETT SERIES)</span>
            </h2>
            <h3 className="text-lg font-semibold text-gray-600">MAKE - EUROTECH</h3>

            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-100">
              <h4 className="text-xl font-semibold mb-3 text-teal-700">MAIN FEATURES</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed">
                <li>Precision Load Cell</li>
                <li>Bright LED Display</li>
                <li>Advanced Microprocessor</li>
                <li>Auto Zero Tracking</li>
                <li>Full Tare Function</li>
                <li>Gram / Litre / Piece Counting Function</li>
                <li>Overload Indication</li>
                <li>Speed Selection</li>
                <li>Easy Calibration Procedure</li>
                <li>Durability</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-teal-50 to-teal-100 rounded-2xl shadow p-6 border border-teal-200">
              <h4 className="text-xl font-semibold mb-3 text-teal-700">TECHNICAL SPECIFICATION</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed">
                <li>7 Segment 6 Digit Display</li>
                <li>Overload Capacity up to 150%</li>
                <li>Power: 230 Volt / 50Hz</li>
                <li>Temperature Range: 0˚C to 50˚C</li>
                <li>20 Hours Battery Backup</li>
              </ul>
            </div>

            
          </div>
        </div>

        {/* ---- Bottom Specification Table ---- */}
        <div className="mt-16 container mx-auto px-6 lg:px-12">
          <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">SPECIFICATION TABLE</h3>
          <div className="overflow-x-auto rounded-2xl shadow-lg">
            <table className="w-full border-collapse text-center text-sm md:text-base">
              <thead className="bg-gradient-to-r from-teal-600 to-teal-500 text-white uppercase tracking-wide">
                <tr>
                  <th className="px-4 py-3">Model</th>
                  <th className="px-4 py-3">Capacity</th>
                  <th className="px-4 py-3">Accuracy</th>
                  <th className="px-4 py-3">Pan Size</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["ETT 5Kg", "5 Kg", "1 g", "250 × 280 mm"],
                  ["ETT 10Kg", "10 Kg", "1 g", "250 × 280 mm"],
                  ["ETT 15Kg", "15 Kg", "1 g", "250 × 280 mm"],
                  ["ETT 20Kg", "10/20Kg", "2/5 g", "250 × 280 mm"],
                  ["ETT 30Kg", "15/30 Kg", "2/5 g", "250 × 280 mm"],
                ].map((row, i) => (
                  <tr key={i} className="border-b border-gray-200 hover:bg-teal-50 transition-colors duration-300">
                    {row.map((cell, j) => (
                      <td key={j} className="px-4 py-3 text-gray-700">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
