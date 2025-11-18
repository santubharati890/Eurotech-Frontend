import React from "react";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

function Aboutus() {
  return (
    <>
      <Navbar />

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="py-8 bg-gradient-to-r from-blue-50 via-white to-blue-300"
      >
        <div
          className="
            container mx-auto px-6 md:px-12
            grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2
            gap-12 md:gap-16 lg:gap-24 items-center
          "
        >
          {/* IMAGE — On top in Tablet */}
          <motion.div
            className="flex justify-center items-center order-1 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <img
              src="/about.jpg"
              alt="About Kumar System"
              className="
                rounded-2xl
                shadow-[0_15px_45px_rgba(0,0,0,0.9)]
                hover:shadow-[0_10px_45px_rgba(0,0,0,0.5)]
                transition-shadow duration-300 ease-in-out
                w-full sm:w-[95%] md:w-[100%] lg:w-full xl:w-full max-w-full
                h-60 sm:h-72 md:h-80 lg:h-[24rem] xl:h-[26rem]
              "
            />
          </motion.div>

          {/* ABOUT TEXT — Moves below image in Tablet */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="pl-4 md:pl-8 order-2 lg:order-2"
          >
            <h2 className="text-2xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-800 via-blue-600 to-red-900 mb-10 leading-tight">
              About Us
            </h2>

            <p className="font-sans text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed md:leading-loose tracking-wide mb-6">
              Kumar System is an{" "}
              <span className="text-blue-400 font-bold bg-blue-100/30 px-1 rounded">
                ISO 9001:2015 & CE certified
              </span>{" "}
              Bhubaneswar, Odisha based company specializing in manufacturing{" "}
              <span className="text-blue-400 font-bold bg-blue-100/30 px-1 rounded">
                Static Weighbridges
              </span>{" "}
              and{" "}
              <span className="text-blue-400 font-bold bg-blue-100/30 px-1 rounded">
                Weigh-in-motion Weighbridges
              </span>.
            </p>

            <p className="font-sans text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed md:leading-loose tracking-wide mb-6">
              Founded in 2004, we transformed from a trading firm to a full-scale{" "}
              <span className="text-blue-400 font-bold bg-blue-100/30 px-1 rounded">
                manufacturing unit
              </span>{" "}
              in 2008 and now serve clients across India.
            </p>

            <p className="font-sans text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed md:leading-loose tracking-wide mb-6">
              All products are approved by the Legal Metrology Department and follow{" "}
              <span className="text-blue-400 font-bold bg-blue-100/30 px-1 rounded">
                OIML standards
              </span>
              .
            </p>

            <p className="font-sans text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed md:leading-loose tracking-wide">
              We emphasize{" "}
              <span className="text-blue-400 font-bold bg-blue-100/30 px-1 rounded">
                automation, quality, and perfection
              </span>{" "}
              — building long-term client relationships.
            </p>

            {/* BUTTON */}
            <div className="mt-12 mb-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative inline-block px-10 py-4 font-bold text-lg text-white rounded-full shadow-xl overflow-hidden group transition-all duration-500"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-red-600 via-blue-800 to-red-900 transition-transform duration-500 ease-in-out group-hover:translate-x-full"></span>
                <span className="relative z-10 text-black">Explore More</span>
                <span className="absolute inset-0 border-2 border-blue-900 rounded-full"></span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ROTATING CIRCLE + MISSION & VISION — Same tablet fix */}
      <section id="about" className="py-12 bg-gradient-to-b from-gray-60 to-white">
        <div
          className="
          container mx-auto px-6 md:px-12 
          grid 
          grid-cols-1 md:grid-cols-1 lg:grid-cols-2
          gap-12 md:gap-16 items-center
        "
        >
          {/* ROTATING CIRCLE — Moves to top in Tablet */}
          <motion.div
            className="relative flex justify-center items-center order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 max-w-full flex justify-center items-center">
              
              <svg
                viewBox="0 0 200 200"
                className="w-full h-full absolute text-gray-600 font-medium tracking-wide animate-[spin_25s_linear_infinite]"
              >
                <defs>
                  <path
                    id="circlePath"
                    d="M 100, 100
                    m -90, 0
                    a 90,90 0 1,1 180,0
                    a 90,90 0 1,1 -180,0"
                  />
                </defs>
                <text
                  fontSize="10"
                  fill="rgba(99, 75, 75, 1)"
                  textLength="800"
                  lengthAdjust="spacing"
                >
                  <textPath href="#circlePath" startOffset="0%">
                    ** Industrious Design & Engineering ** High Quality Manufacturing ** Reliable
                    & Cost Effective Support Services **
                  </textPath>
                </text>
              </svg>

              <div className="absolute flex flex-col justify-center items-center text-center">
                <h2 className="text-6xl md:text-8xl lg:text-9xl xl:text-[10rem] font-extrabold text-red-800 font-serif tracking-tight drop-shadow-md">
                  22
                </h2>
                <p className="text-2xl md:text-3xl italic text-gray-800 font-semibold font-serif tracking-wider drop-shadow-sm">
                  Years of
                </p>
              </div>
            </div>
          </motion.div>

          {/* MISSION + VISION — Comes below in tablet */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="space-y-8 md:space-y-10 order-2 lg:order-1"
          >
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-red-700 to-blue-900 mb-4 md:mb-6">
                Our Mission
              </h2>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed font-serif tracking-wide">
                Our mission is to deliver world-class weighing systems and automation
                solutions that ensure accuracy, reliability, and long-term durability.
              </p>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-700 via-blue-700 to-red-900 mb-4 md:mb-6">
                Our Vision
              </h2>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed font-serif tracking-wide">
                Our vision is to become India’s most trusted and globally recognized
                provider of advanced weighing technology.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Aboutus;
