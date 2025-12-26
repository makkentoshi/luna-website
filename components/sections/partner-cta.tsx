import React from 'react';
import Image from 'next/image';

/**
 * PartnerCTA Component
 * 
 * Clones the blue contact form section with minimalist input fields and a large "Submit" button,
 * including the oversized white branding logo at the bottom.
 * 
 * Theme: light (specifically follows the blue-saturated Drinkit aesthetic).
 */
const PartnerCTA = () => {
  return (
    <section 
      id="form"
      data-animate
      className="relative flex flex-col items-center overflow-hidden bg-pink-400 pt-[80px]"
      style={{ minHeight: 'auto' }}
    >
      <div className="container relative z-10">
        {/* Header Text */}
        <div className="mb-[60px] text-center">
            <h2 className="text-white text-[32px] md:text-[40px] font-semibold leading-[1.2] mb-4">
              Если у вас есть вопросы, предложения
              <br />
              или что-либо еще — обращаться к нам по
              <br />
              адресу: 
              <a 
                href="mailto:surf@ocean-it.com" 
                className="hover:opacity-80 transition-opacity"
              >
                {' '}surf@ocean-it.com
              </a>
            </h2>
          </div>

          {/* Minimalist Form */}
          <form className="max-w-[1000px] mx-auto w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              {/* Left Column */}
              <div className="flex flex-col space-y-10">
                <div className="relative border-b border-white/40 focus-within:border-white transition-colors pb-2">
                  <input
                    type="text"
                    placeholder="Как вас зовут?"
                    className="w-full bg-transparent text-white text-[20px] placeholder:text-white/60 focus:outline-none py-1"
                  />
                </div>
                <div className="relative border-b border-white/40 focus-within:border-white transition-colors pb-2">
                  <input
                    type="tel"
                    placeholder="+7"
                    className="w-full bg-transparent text-white text-[20px] placeholder:text-white/60 focus:outline-none py-1"
                  />
                </div>
                <div className="relative border-b border-white/40 focus-within:border-white transition-colors pb-2">
                  <input
                    type="email"
                    placeholder="Почта"
                    className="w-full bg-transparent text-white text-[20px] placeholder:text-white/60 focus:outline-none py-1"
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="flex flex-col space-y-10">
                <div className="relative border-b border-white/40 focus-within:border-white transition-colors pb-2">
                  <select className="w-full bg-transparent text-white text-[20px] focus:outline-none py-1 appearance-none cursor-pointer">
                    <option value="" className="text-black">В каком городе хотите открыть серф-центр?</option>
                    <option value="moscow" className="text-black">Сочи</option>
                    <option value="spb" className="text-black">Санкт-Петербург</option>
                    <option value="vlad" className="text-black">Владивосток</option>
                  </select>
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L6 6L11 1" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
                <div className="relative border-b border-white/40 focus-within:border-white transition-colors pb-2">
                  <select className="w-full bg-transparent text-white text-[20px] focus:outline-none py-1 appearance-none cursor-pointer">
                    <option value="" className="text-black">Формат, который вам интересен</option>
                    <option value="shack" className="text-black">Surf Shack</option>
                    <option value="hub" className="text-black">Surf Hub</option>
                    <option value="resort" className="text-black">Surf Resort</option>
                  </select>
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L6 6L11 1" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
                <div className="relative border-b border-white/40 focus-within:border-white transition-colors pb-2">
                  <input
                    type="text"
                    placeholder="Откуда вы узнали об Ocean'it?"
                    className="w-full bg-transparent text-white text-[20px] placeholder:text-white/60 focus:outline-none py-1"
                  />
                </div>
              </div>
            </div>

            {/* Large Submit Button */}
            <div className="mt-16 mb-20 flex justify-center">
              <button
                type="submit"
                className="bg-[#1D2026] text-white px-14 py-5 rounded-[50px] text-[24px] font-semibold hover:bg-black transition-colors min-w-[300px]"
              >
                Оседлать волну
              </button>
            </div>
          </form>
        </div>

        {/* Oversized Branding Logo Section (Footer integration) */}
        <div className="w-full px-4 md:px-10 pb-8 mt-auto select-none pointer-events-none flex items-end justify-center">
          <div className="relative w-full max-w-[1700px] flex items-center justify-center translate-y-[10%]">
            <h1 className="text-white text-[15vw] leading-[0.8] font-black tracking-tighter uppercase mb-[-0.05em] italic">
              OCEAN'IT
            </h1>
          </div>
        </div>

      
      {/* Decorative vectors from structure */}
      <div className="absolute bottom-0 left-0 w-full h-[30%] bg-gradient-to-t from-white/5 to-transparent pointer-events-none z-0" />
    </section>
  );
};

export default PartnerCTA;