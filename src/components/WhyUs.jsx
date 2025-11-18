import React from "react";

export default function WhyUs() {
  const reasons = [
    { title: "R & D", desc: "Continuous innovation with a dedicated research & development team." },
    { title: "Committed Team", desc: "Professional & experienced staff ensuring best-in-class service." },
    { title: "24x7 Support", desc: "Round-the-clock support to ensure smooth operations for clients." },
    { title: "Competitive Price", desc: "Affordable solutions without compromising quality." }
  ];

  return (
    <section className="py-12 md:py-16 bg-[#F9f4EE]">
      <div className="container mx-auto px-4 md:px-12 text-center">
        
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          Here's Why Us
        </h2>

        {/* NOTE: changed md:flex-row → lg:flex-row */}
        <div className="mt-8 md:mt-10 flex flex-col lg:flex-row gap-6 md:gap-8 items-center">

          {/* Image */}
          <div className="w-full lg:w-1/2">
            <img
              src="/fff.webp"
              alt="Why choose us"
              className="w-full h-auto rounded-xl shadow-lg max-w-full"
            />
          </div>

          {/* Cards */}
          <div className="w-full lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {reasons.map((r, i) => (
              <div
                key={i}
                className="bg-white p-6 md:p-12 rounded-xl shadow transition-all duration-300 group hover:shadow-lg 
                hover:bg-gradient-to-br hover:from-[#8d4040f9] hover:to-[#5472a3ff]"
              >
                <h3 className="text-lg md:text-xl font-semibold text-gray-700 group-hover:text-white">
                  {r.title}
                </h3>
                <p className="mt-2 md:mt-3 text-sm md:text-base text-gray-600 group-hover:text-white">
                  {r.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
