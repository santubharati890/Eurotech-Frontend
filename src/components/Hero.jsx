import React, { useState, useEffect } from "react";
import { motion } from "framer-motion"; // for scroll animations

export default function Hero() {
  const fullText = "Greetings & warm Welcome to\nM/S KUMAR SYSTEM";
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText(fullText.slice(0, index + 1));
      index++;
      if (index === fullText.length) {
        clearInterval(interval);
      }
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[105vh] overflow-hidden -mt-28">
      <video
        className="absolute inset-0 w-full h-full object-cover max-w-full"
        src="herovideo.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-start text-white text-left px-4 md:px-20 lg:px-20">
        <h1 className="text-3xl md:text-5xl lg:text-5xl font-bold text-yellow-200 whitespace-pre-line">
          {displayText}
          <span className="animate-pulse">|</span>
        </h1>
        <p className="mt-4 max-w-xl md:max-w-2xl text-sm md:text-base">
          manufacturer of Electronics Weighing Machines and Weighbridges both Static and Weigh-in-Motion.
          Our brand “EUROTECH” is a familiar name in the weighing field whether it is domestic, Lab or
          Industrial Sector.
          We provide world class products and finest service to our customers. That is the very reason within a
          very short span we left footprints in the length & breadth of the Country in every sectors and
          getting stronger in each passing days.
          Let’s get connect, we inspire and support each other for our mutual benefits!
        </p>

 <div className="mt-8 md:mt-12">
             <motion.button
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               className="relative inline-block px-6 md:px-10 py-3 md:py-4 font-bold text-base md:text-lg text-white rounded-full shadow-xl overflow-hidden group transition-all duration-500"
             >
               {/* Gradient background */}
               <span className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-800 to-red-900 transition-transform duration-500 ease-in-out group-hover:translate-x-full"></span>
               {/* Button text */}
               <span className="relative z-10">Explore More</span>
               {/* Border */}
               <span className="absolute inset-0 border-2 border-blue-900 rounded-full"></span>
             </motion.button>
           </div>



      </div>
    </section>
  );
}
