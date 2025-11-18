import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

export default function Products() {
  const products = [
    {
      title: "Weighing Solutions",
      desc: "High-precision weighbridge & weighing machines for industrial needs.",
      img: "/prd1.jpg",
    },
    {
      title: "Load Cells",
      desc: "Durable & accurate load cells ensuring reliability across industries.",
      img: "/prd2.jpg",
    },
    {
      title: "Instruments",
      desc: "Cutting-edge indicators and measurement instruments with accuracy.",
      img: "/prd3.jpg",
    },
    {
      title: "Industrial Software",
      desc: "Smart software for automated data logging and analysis.",
      img: "/prd4.jpg",
    },
    {
      title: "Smart Accessories",
      desc: "Premium accessories for efficient weighing solutions.",
      img: "/prd5.jpg",
    },{
      title: "Smart Accessories",
      desc: "Premium accessories for efficient weighing solutions.",
      img: "/prd6.jpg",
    },{
      title: "Smart Accessories",
      desc: "Premium accessories for efficient weighing solutions.",
      img: "/prd7.jpg",
    },{
      title: "Smart Accessories",
      desc: "Premium accessories for efficient weighing solutions.",
      img: "/prd8.jpg",
    },{
      title: "Smart Accessories",
      desc: "Premium accessories for efficient weighing solutions.",
      img: "/prd9.jpg",
    },{
      title: "Smart Accessories",
      desc: "Premium accessories for efficient weighing solutions.",
      img: "/prd10.jpg",
    },{
      title: "Smart Accessories",
      desc: "Premium accessories for efficient weighing solutions.",
      img: "/prd11.jpg",
    },{
      title: "Smart Accessories",
      desc: "Premium accessories for efficient weighing solutions.",
      img: "/prd12.jpg",
    },{
      title: "Smart Accessories",
      desc: "Premium accessories for efficient weighing solutions.",
      img: "/prd13.jpg",
    },{
      title: "Smart Accessories",
      desc: "Premium accessories for efficient weighing solutions.",
      img: "/prd14.jpg",
    },
  ];

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-12 text-center">
        <h2 className="text-4xl font-bold text-red-900 mb-12">
          Explore Our Best Products
        </h2>

        <Swiper
          modules={[Autoplay, EffectCoverflow, Pagination]}
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={3}
          loop={true}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          coverflowEffect={{
            rotate: 30,
            stretch: 0,
            depth: 200,
            modifier: 1,
            slideShadows: true,
          }}
          spaceBetween={20}
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {products.map((p, i) => (
            <SwiperSlide key={i}>
              <div className="relative bg-white  rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 group">
                
                {/* Image */}
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-96 object-cover transition-transform duration-700 group-hover:scale-110 max-w-full"
                />

                {/* Overlay Text Sliding from bottom */}
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-red-900 to-transparent p-6 flex flex-col justify-end translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-bold text-white mb-2">{p.title}</h3>
                  <p className="text-gray-200 mb-4">{p.desc}</p>
                  <button className="px-6 py-2 rounded-full bg-white text-red-900 font-semibold shadow-lg hover:scale-105 transition-transform duration-300">
                    View More →
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
