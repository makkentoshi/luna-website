"use client";

import React from 'react';
import Image from 'next/image';

const formats = [
  {
    id: 'shack',
    name: 'Surf Shack',
    description: 'Компактный формат 30–50 кв. м для пляжных зон и набережных. Фокус на прокате оборудования, быстрой подготовке к выходу в море и мерчандайзинге.',
    capex: 'от 12 млн ₽',
    roi: 'от 18 месяцев',
    ebitda: 'от 800 тыс. ₽',
    planIcon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c47a4454-aee1-42b0-a2fb-6efc829238ff-drinkit-ru/assets/svgs/68e7647cf2def17941d221cb_plan-4.svg'
  },
  {
    id: 'hub',
    name: 'Surf Hub',
    description: 'Городской серф-центр 100–150 кв. м с искусственной волной, зоной кроссфита и магазином экипировки. Место силы для сообщества вдали от океана.',
    capex: 'от 45 млн ₽',
    roi: 'от 30 месяцев',
    ebitda: 'от 2,5 млн ₽',
    planIcon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c47a4454-aee1-42b0-a2fb-6efc829238ff-drinkit-ru/assets/svgs/68e7647cf2def17941d221cc_Union-5.svg'
  },
  {
    id: 'resort',
    name: 'Surf Resort',
    description: 'Полноформатный комплекс с проживанием, несколькими зонами катания и рестораном. Максимальный спектр услуг для полного погружения в культуру.',
    capex: 'от 120 млн ₽',
    roi: 'от 48 месяцев',
    ebitda: 'от 8 млн ₽',
    planIcon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c47a4454-aee1-42b0-a2fb-6efc829238ff-drinkit-ru/assets/svgs/68e7647cf2def17941d221cb_plan-4.svg'
  }
];


export default function BusinessFormats() {
  const [activeFormat, setActiveFormat] = React.useState(formats[0]);

  return (
    <section className="relative w-full bg-[#334ED4] text-white overflow-hidden py-[100px]">
      {/* Blueprint Grid Background Pattern */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{ 
          backgroundImage: 'radial-gradient(circle, #FFFFFF 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }}
      />
      
      <div className="container relative z-10 px-5 mx-auto">
        <h2 className="text-center text-white mb-[40px] leading-[1.1] font-bold text-[clamp(40px,6vw,90px)]">
          Формат <br className="md:hidden" />под вашу цель
        </h2>

        {/* Format Selector Tabs */}
        <div className="flex justify-center mb-16">
          <div className="flex bg-white/20 backdrop-blur-md rounded-full p-1.5 overflow-x-auto no-scrollbar max-w-full">
            {formats.map((format) => (
              <button
                key={format.id}
                onClick={() => setActiveFormat(format)}
                className={`px-8 py-3 rounded-full text-[16px] font-medium transition-all duration-300 whitespace-nowrap ${
                  activeFormat.id === format.id 
                    ? 'bg-white text-[#334ED4]' 
                    : 'text-white hover:bg-white/10'
                }`}
              >
                {format.name}
              </button>
            ))}
            <div className="px-8 py-3 rounded-full text-[16px] font-medium text-white/50 cursor-default">БЦ</div>
            <div className="px-8 py-3 rounded-full text-[16px] font-medium text-white/50 cursor-default">ТЦ</div>
          </div>
        </div>

        {/* Blueprint Section */}
        <div className="flex flex-col items-center justify-center mb-20 min-h-[400px]">
          <div className="relative w-full max-w-[900px]">
            {/* Main Plan Image */}
            <div className="flex justify-center items-center transition-all duration-500 transform scale-100 hover:scale-[1.02]">
              <img 
                src={activeFormat.planIcon} 
                alt={`${activeFormat.name} plan`}
                className="w-full h-auto brightness-0 invert opacity-90"
              />
            </div>
          </div>
        </div>

        {/* CAPEX Data & Description */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start max-w-[1100px] mx-auto mt-12">
          <div className="md:col-span-5">
            <p className="text-[20px] leading-[1.5] text-white/90">
              {activeFormat.description}
            </p>
            <div className="mt-8">
              <a 
                href="#form" 
                className="inline-block bg-white text-[#334ED4] rounded-full px-10 py-4 text-[18px] font-semibold hover:bg-opacity-90 transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Получить бизнес модель
              </a>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-white/60 text-[14px] uppercase tracking-wider font-medium">CAPEX</span>
              <span className="text-[28px] md:text-[32px] font-bold">{activeFormat.capex}</span>
            </div>
            
            <div className="flex flex-col gap-2">
              <span className="text-white/60 text-[14px] uppercase tracking-wider font-medium">Окупаемость</span>
              <span className="text-[28px] md:text-[32px] font-bold">{activeFormat.roi}</span>
            </div>

            <div className="flex flex-col gap-2 col-span-2 md:col-span-1">
              <span className="text-white/60 text-[14px] uppercase tracking-wider font-medium">Средняя EBITDA</span>
              <span className="text-[28px] md:text-[32px] font-bold">{activeFormat.ebitda}</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Separator */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
    </section>
  );
}