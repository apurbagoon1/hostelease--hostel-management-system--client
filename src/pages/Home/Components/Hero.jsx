import React, { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Slider1 from "../../../assets/Slider-1.jpg"
import Slider2 from "../../../assets/Slider-2.jpg"
import Slider3 from "../../../assets/Slider-3.jpg"

const slides = [
  { id: 1, image: Slider1 },
  { id: 2, image: Slider2 },
  { id: 3, image: Slider3 },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent((current + 1) % slides.length);
  };

  return (
    <section className="relative h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          style={{
            backgroundImage: `url(${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
      ))}

      <div className="absolute inset-0 z-20"></div>

      <div className="relative z-30 flex flex-col items-center justify-center h-full text-center px-6">
        <h1 className="text-4xl md:text-6xl font-forum text-[var(--gold-crayola)] mb-4 drop-shadow-lg">
          Experience Premium Service
        </h1>
        <p className="text-gray-300 text-sm md:text-lg max-w-xl mb-8">
          Discover luxury hostel rooms and exquisite meals. Make every stay unforgettable at HostelEase.
        </p>
        
        <div className="flex w-full max-w-sm md:max-w-lg mb-6">
          <input
            type="text"
            placeholder="Search meals or rooms..."
            className="flex-1 px-4 py-2 text-white placeholder:text-gray-400 border border-gray-400 focus:outline-none focus:border-[var(--gold-crayola)]"
          />
          <button className="bg-[var(--gold-crayola)] text-[var(--smoky-black-1)] px-6 py-2 font-medium tracking-wider text-sm uppercase hover:brightness-110 transition cursor-pointer">
            Search
          </button>
        </div>
      </div>

      <button
        className="absolute top-1/2 left-2 md:left-6 transform -translate-y-1/2 z-30 text-[var(--gold-crayola)] hover:scale-125 opacity-50 hover:opacity-100 transition text-lg md:text-2xl cursor-pointer"
        onClick={prevSlide}
      >
        <FaChevronLeft />
      </button>
      <button
        className="absolute top-1/2 right-2 md:right-6 transform -translate-y-1/2 z-30 text-[var(--gold-crayola)] hover:scale-125 opacity-50 hover:opacity-100 transition text-lg md:text-2xl cursor-pointer"
        onClick={nextSlide}
      >
        <FaChevronRight />
      </button>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-30">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-2 h-2 rounded-full transition ${
              current === idx
                ? "bg-[var(--gold-crayola)] scale-125"
                : "bg-[var(--white-alpha-20)] hover:bg-[var(--gold-crayola)]"
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default Hero;
