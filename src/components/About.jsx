import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 md:px-12 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT — Circular Animated Badge */}
        <motion.div
          className="relative flex justify-center items-center"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="relative w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-[22rem] xl:h-[22rem] max-w-full flex justify-center items-center">

            {/* Rotating Circular Text */}
            <svg
              viewBox="0 0 200 200"
              className="w-full h-full absolute text-gray-700 tracking-widest animate-[spin_25s_linear_infinite]"
            >
              <defs>
                <path
                  id="circlePath"
                  d="
                    M 100, 100
                    m -90, 0
                    a 90,90 0 1,1 180,0
                    a 90,90 0 1,1 -180,0
                  "
                />
              </defs>

              <text
                fontSize="8"
                fill="rgba(99, 75, 75, 1)"
                textLength="800"
                lengthAdjust="spacing"
              >
                <textPath href="#circlePath" startOffset="0%">
                  ** Industrious Design & Engineering ** High Quality Manufacturing ** Reliable & Cost Effective Services **
                </textPath>
              </text>
            </svg>

            {/* Center Badge */}
            <div className="absolute flex flex-col justify-center items-center text-center">
              <h2 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold text-red-800 font-serif drop-shadow-lg">
                22
              </h2>

              <p className="text-xl md:text-2xl lg:text-3xl italic text-gray-800 font-semibold tracking-wide">
                Years of
              </p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT — About Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-800 via-blue-700 to-red-900 mb-10 leading-tight">
            About Us
          </h2>

          <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
            Kumar System is an{" "}
            <span className="text-blue-500 font-semibold bg-blue-100/30 px-1 rounded">
              ISO 9001:2015 & CE certified
            </span>{" "}
            Bhubaneswar-based company specializing in the manufacturing of{" "}
            <span className="text-blue-500 font-semibold bg-blue-100/30 px-1 rounded">
              Static Weighbridges
            </span>{" "}
            and{" "}
            <span className="text-blue-500 font-semibold bg-blue-100/30 px-1 rounded">
              Weigh-in-motion Weighbridges
            </span>
            . We also offer high-quality Domestic Scales, Lab Scales, and Hanger Scales.
          </p>

          <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
            Starting as a trading company in 2004, we realized the importance of
            becoming a{" "}
            <span className="text-blue-500 font-semibold bg-blue-100/30 px-1 rounded">
              manufacturer
            </span>{" "}
            to better serve our customers. By 2008, we began production and have
            since grown into a nationally recognized enterprise with global reach.
          </p>

          <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
            Our products are engineered for extreme environments and can be fully
            customized for{" "}
            <span className="text-blue-500 font-semibold bg-blue-100/30 px-1 rounded">
              special applications
            </span>
            . All products are certified by the Legal Metrology Department and follow{" "}
            <span className="text-blue-500 font-semibold bg-blue-100/30 px-1 rounded">
              OIML standards
            </span>
            .
          </p>

          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            At Kumar System, our core focus is{" "}
            <span className="text-blue-500 font-semibold bg-blue-100/30 px-1 rounded">
              automation, quality & perfection
            </span>
            — delivering world-class products and building long-term customer relationships.
          </p>

          {/* Button */}
          <div className="mt-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative inline-block px-10 py-4 font-bold text-lg text-black rounded-full shadow-xl overflow-hidden group transition-all duration-500"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-red-600 via-blue-800 to-red-900 group-hover:translate-x-full transition-transform duration-500"></span>
              <span className="relative z-10">Explore More</span>
              <span className="absolute inset-0 border-2 border-blue-900 rounded-full"></span>
            </motion.button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
