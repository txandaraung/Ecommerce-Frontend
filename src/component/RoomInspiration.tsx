import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import image1 from "../assets/browse-1.png"
import image2 from "../assets/browse-2.png"
import image3 from "../assets/browse-3.png"

const slides = [
  {
    id: 1,
    title: "Inner Peace",
    subtitle: "Bed Room",
    image: image1,
  },
  {
    id: 2,
    title: "Minimalist Light",
    subtitle: "Dining",
    image: image2,
  },
  {
    id: 3,
    title: "Cozy Corner",
    subtitle: "Living",
    image: image3,
  },
];

const RoomInspiration = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () =>
    setCurrentIndex((prev) => (prev + 1) % slides.length);

  const prevSlide = () =>
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="bg-[#fef9f5] px-4 md:px-16 py-14">
      <div className="flex flex-col md:flex-row items-center gap-10">
        {/* Text Section */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            50+ Beautiful rooms <br /> inspiration
          </h2>
          <p className="text-gray-600 mb-6 max-w-sm">
            Our designer already made a lot of beautiful prototype of rooms that inspire you
          </p>
          <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-2 rounded font-medium transition">
            Explore More
          </button>
        </div>

        {/* Image Carousel Section */}
        <div className="flex-1 w-full relative overflow-hidden">
          <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
            {slides.map((slide) => (
              <div key={slide.id} className="min-w-full px-2">
                <div className="relative rounded overflow-hidden">
                  <img src={slide.image} alt={slide.title} className="w-full h-[400px] object-cover rounded" />
                  <div className="absolute bottom-6 left-6 bg-white/90 px-4 py-3 rounded shadow-md max-w-[75%]">
                    <p className="text-sm text-gray-500">0{slide.id} — {slide.subtitle}</p>
                    <h3 className="text-lg font-semibold">{slide.title}</h3>
                  </div>
                  <button
                    className="absolute bottom-6 right-6 bg-yellow-600 hover:bg-yellow-700 text-white p-2 rounded-full transition"
                    onClick={nextSlide}
                  >
                    <FaArrowRight />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel dots */}
          <div className="flex justify-center mt-4 gap-2">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full ${
                  i === currentIndex ? "bg-yellow-600" : "bg-gray-300"
                }`}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoomInspiration;
