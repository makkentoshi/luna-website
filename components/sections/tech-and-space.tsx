"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const techSlides = [
  {
    title: {
      accent: "WaveTech:",
      main: "искусственный интеллект океана"
    },
    description: "Мы используем передовые системы генерации волн и анализа движений серфера. Каждая волна просчитана до миллиметра для идеального обучения и прогресса.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80",
  },
  {
    title: {
      accent: "Цифровой",
      main: "океан"
    },
    description: "Наша платформа SurfOS автоматизирует бронирование слотов, прокат снаряжения и аналитику прогресса. Вы управляете бизнесом из любой точки мира, пока гости ловят волну.",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&q=80",
  },
  {
    title: {
      accent: "Дизайн",
      main: "стихии"
    },
    description: "Каждый серф-центр — это не просто бассейн, а продуманное пространство с атмосферой лучших мировых спотов. Комфортный отдых, качественный сервис и дух свободы.",
    image: "https://images.unsplash.com/photo-1537519646099-335112f03225?auto=format&fit=crop&q=80",
  }
];

export default function TechAndSpaceSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % techSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + techSlides.length) % techSlides.length);
  };

  return (
    <section data-animate className="bg-white py-20 px-5 md:px-0">
      <div className="container overflow-hidden">
        <div className="relative">
          {/* Slider Container */}
          <div 
            className="flex transition-transform duration-500 ease-in-out" 
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {techSlides.map((slide, index) => (
              <div 
                key={index} 
                className="w-full flex-shrink-0 grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch min-h-[500px]"
              >
                {/* Text Content */}
                <div className="flex flex-col justify-center bg-[#F2F5FF] rounded-[30px] p-10 md:p-16">
                  <h2 className="text-[40px] md:text-[60px] font-semibold leading-[1.1] mb-6 text-black">
                    <span className="text-pink-400 block">{slide.title.accent}</span>
                    {slide.title.main}
                  </h2>
                  <p className="text-[20px] md:text-[24px] text-[#5E626E] leading-relaxed max-w-[500px]">
                    {slide.description}
                  </p>
                </div>

                {/* Image Content */}
                <div className="relative rounded-[30px] overflow-hidden min-h-[400px]">
                  <Image 
                    src={slide.image} 
                    alt={slide.title.main}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                  
                  {/* Slider UI Controls Overlay - Only on Image for desktop or below image for mobile */}
                  <div className="absolute bottom-10 left-10 flex items-center bg-white/10 backdrop-blur-md rounded-full p-2 border border-white/20">
                    <div className="flex items-center space-x-4 px-6 py-2">
                      <span className="text-white text-xl font-bold">{currentSlide + 1}</span>
                      <span className="text-white/50 text-xl">/</span>
                      <span className="text-white/50 text-xl font-medium">{techSlides.length}</span>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={prevSlide}
                        className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-pink-400 transition-all hover:bg-pink-400 hover:text-white"
                        aria-label="Previous slide"
                      >
                        <ChevronLeft size={24} />
                      </button>
                      <button 
                        onClick={nextSlide}
                        className="w-12 h-12 rounded-full bg-pink-400 flex items-center justify-center text-white transition-all hover:bg-pink-300"
                        aria-label="Next slide"
                      >
                        <ChevronRight size={24} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}