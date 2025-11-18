import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function Gallery() {
  const images = [
    { src: "/gal1.jpg", title: "Factory View", desc: "Our state-of-the-art manufacturing facility." },
    { src: "/gal2.jpg", title: "Production Line", desc: "Efficient and precise production lines." },
    { src: "/gal3.jpg", title: "Onsite Installation", desc: "Professional installation at client site." },
    { src: "/gal4.jpg", title: "Quality Testing", desc: "Stringent quality checks and assurance." },
    { src: "/gal5.jpg", title: "Expert Team", desc: "Highly skilled professionals ensuring precision." },
    { src: "/gal6.jpg", title: "Expert Team", desc: "Highly skilled professionals ensuring precision." },
    { src: "/gal8.jpg", title: "Expert Team", desc: "Highly skilled professionals ensuring precision." },
    { src: "/gal9.jpg", title: "Expert Team", desc: "Highly skilled professionals ensuring precision." },
    { src: "/gal10.jpg", title: "Expert Team", desc: "Highly skilled professionals ensuring precision." },
    { src: "/gal11.jpg", title: "Expert Team", desc: "Highly skilled professionals ensuring precision." },
    { src: "/gal12.jpg", title: "Expert Team", desc: "Highly skilled professionals ensuring precision." },
    { src: "/gal13.jpg", title: "Expert Team", desc: "Highly skilled professionals ensuring precision." },
    { src: "/gal14.jpg", title: "Expert Team", desc: "Highly skilled professionals ensuring precision." },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-red-900 mb-12">Gallery</h2>

        {/* Swiper with 3 visible slides */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={20}
          slidesPerView={3}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 1 },     // mobile
            768: { slidesPerView: 2 },   // tablet
            1024: { slidesPerView: 3 },  // desktop
          }}
        >
          {images.map((img, i) => (
            <SwiperSlide key={i}>
              <div className="relative w-full h-80 rounded-xl overflow-hidden shadow-lg group">
                {/* Image */}
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay sliding from left */}
                <div className="absolute top-0 left-0 w-full h-full bg-black/70 flex flex-col justify-center items-start p-6 -translate-x-full group-hover:translate-x-0 transition-transform duration-500">
                  <h3 className="text-2xl font-bold text-white mb-2">{img.title}</h3>
                  <p className="text-gray-200">{img.desc}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
