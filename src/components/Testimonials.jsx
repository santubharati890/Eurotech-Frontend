import React, { useState } from "react";
import { FaStar, FaArrowLeft, FaArrowRight, FaUserCircle } from "react-icons/fa";

const testimonials = [
  {
    rating: 4,
    text: "Energia has been absolutely the best to work with. Their attention to detail and customer support was amazing!! They were fantastic through the entire purchase process. Had lots of questions and they were patient. When my system arrived, it was well packed.",
    name: "Swaraj Kumar Gupta",
    company: "Cytrus Group"
  },
  {
    rating: 5,
    text: "Weightrack provided excellent service and support. The installation was smooth and the system works flawlessly. Highly recommend!",
    name: "Anita Sharma",
    company: "LogiTrans"
  },
  {
    rating: 5,
    text: "Professional and reliable. The team was very helpful and responsive throughout the process.",
    name: "Rajesh Kumar",
    company: "BuildCorp"
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const nextTestimonial = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const { rating, text, name, company } = testimonials[current];

  return (
    <section
      className="bg-white py-16"
      style={{
        backgroundImage: "url('/testimonial-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-4 text-center">Client Chronicles: Tales of Triumph and Trust!</h2>
        <p className="text-center mb-10 max-w-3xl mx-auto">
          We offer Weighing Solutions, Weighing Instruments, Industrial Automation. We support our customers on their way to a more sustainable future.
        </p>
      </div>
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/2 rounded-lg overflow-hidden shadow-lg">
          <img src="/review.jpg" alt="Testimonial background" className="w-full h-full object-cover" />
        </div>
        <div className="md:w-1/2 bg-gray-100 p-8 rounded-lg shadow-lg relative">
          <div className="flex items-center mb-4 space-x-1 text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className={i < rating ? "fill-current" : "text-gray-300"} />
            ))}
          </div>
          <p className="text-gray-800 mb-6">{text}</p>
          <div className="flex items-center space-x-4">
            <FaUserCircle className="text-blue-500 text-4xl" />
            <div>
              <h3 className="font-semibold text-lg">{name}</h3>
              <p className="text-gray-600">{company}</p>
            </div>
          </div>
          <button
            onClick={prevTestimonial}
            className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-200 z-10"
            aria-label="Previous testimonial"
          >
            <FaArrowLeft />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-200 z-10"
            aria-label="Next testimonial"
          >
            <FaArrowRight />
          </button>
          <div className="absolute top-2 right-2 text-gray-300 text-4xl">“</div>
        </div>
      </div>
    </section>
  );
}
