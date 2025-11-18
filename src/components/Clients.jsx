import React from "react";

export default function Clients() {
  const clients = [
        "/client_logo.jpg",
    "/client_logo1.jpg",
    "/client_logo3.jpg",
    "/client_logo4.jpg",
    "/client_logo5.jpg",
    "/client_logo6.jpg",
    "/client_logo7.jpg",
    "/client_logo8.jpg",
    "/client_logo9.jpg",
    "/client_logo10.jpg",
    "/client_logo11.jpg",
    "/client_logo12.jpg",
    "/client_logo13.jpg",
    "/client_logo14.jpg",
    "/client_logo15.jpg",
    "/client_logo16.jpg",
    "/client_logo17.jpg",
    "/client_logo18.jpg",
    "/client_logo19.jpg",

  ];

  return (
    <section id="clients" className="py-12 sm:py-16 bg-[#09294bf5] overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">
          Our Trusted Clients
        </h2>

        {/* Scrolling wrapper */}
        <div className="mt-10 overflow-hidden relative">
          <div className="flex items-center gap-6 sm:gap-8 md:gap-10 animate-scroll whitespace-nowrap">
            {clients.map((logo, i) => (
              <div
                key={i}
                className="bg-white w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 
                rounded-full flex items-center justify-center shadow-md flex-shrink-0 border border-gray-200 overflow-hidden"
              >
                <img
                  src={logo}
                  alt="Client Logo"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
          width: max-content;
        }

        @media (max-width: 640px) {
          .animate-scroll {
            animation-duration: 60s;
          }
        }
      `}</style>
    </section>
  );
}
