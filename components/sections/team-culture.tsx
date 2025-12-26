"use client";

"use client";

import React from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const teamMembers = [
  {
    name: 'Алексей Потапов',
    role: 'Шеф-инструктор (PRO)',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80'
  },
  {
    name: 'Марина Соколова',
    role: 'Менеджер спотов',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80'
  },
  {
    name: 'Иван Кузнецов',
    role: 'Инженер WaveTech',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80'
  },
  {
    name: 'Анна Новикова',
    role: 'Бизнес-девелопер',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80'
  }
];

const TeamCulture = () => {
  return (
    <section data-animate className="bg-[#F2F5FF] py-[100px] overflow-hidden">
      <div className="container mx-auto px-5">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-[50px] md:text-[60px] font-semibold text-black text-center leading-[1.1] mb-12 max-w-[800px]">
            Команда Ocean'it
          </h2>
        </div>

        <div className="relative">
          <div className="flex gap-5 overflow-x-auto no-scrollbar pb-10">
            {teamMembers.map((member, index) => (
              <div 
                key={index} 
                className="flex-shrink-0 w-[300px] md:w-[450px] group cursor-pointer"
              >
                <div className="relative aspect-[4/5] rounded-[30px] overflow-hidden mb-6 bg-muted">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100 transition-opacity" />
                  <div className="absolute bottom-10 left-10 right-10">
                    <h3 className="text-white text-[32px] font-semibold leading-tight mb-2">
                      {member.name}
                    </h3>
                    <p className="text-white/80 text-[18px]">
                      {member.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-8 gap-4">
            <div className="bg-white rounded-full p-2 flex items-center shadow-sm border border-[#E9EEFF]">
              <button className="w-[50px] h-[50px] rounded-full flex items-center justify-center transition-all hover:bg-[#F2F5FF]">
                <ChevronLeft className="w-6 h-6 text-pink-400" />
              </button>
              <div className="w-[2px] h-6 bg-[#E9EEFF] mx-1" />
              <button className="w-[50px] h-[50px] rounded-full bg-pink-400 flex items-center justify-center transition-all hover:bg-pink-300">
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-24 bg-pink-400 rounded-[30px] p-10 md:p-20 relative overflow-hidden text-white">
          <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-[40px] md:text-[60px] font-bold leading-tight mb-8">
                Люди — <br /> самый ценный актив
              </h2>
              <div className="space-y-6">
                <p className="text-[20px] leading-relaxed text-white/90">
                  Наше главное преимущество — люди. Не только продукт и технологии, а команды, которые по-настоящему горят своим делом.
                </p>
                <p className="text-[20px] leading-relaxed text-white/90">
                  Мы ценим открытость: делимся опытом, результатами и лучшими решениями. Источник нашей силы — в поддержке и доверии.
                </p>
              </div>

              <div className="mt-12 flex gap-4">
                <div className="bg-white rounded-full p-1 flex items-center">
                  <button className="w-12 h-12 rounded-full flex items-center justify-center text-pink-400">
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button className="w-12 h-12 rounded-full bg-pink-400 flex items-center justify-center text-white">
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[30px] overflow-hidden aspect-[4/5] bg-white/10 glass-nav">
                 <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c47a4454-aee1-42b0-a2fb-6efc829238ff-drinkit-ru/assets/images/690ca40bd5222b03153e0768_138A1804_201-27.webp"
                    alt="Instructors Team"
                    fill
                    className="object-cover"
                  />
              </div>
              {/* Floating logo/badge as seen in design */}
              <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-24 h-24 bg-pink-400 rounded-full border-[8px] border-pink-400 flex items-center justify-center z-20">
                <div className="w-full h-full text-white">
                   <svg viewBox="0 0 100 100" fill="currentColor">
                    <path d="M50 15C30.67 15 15 30.67 15 50s15.67 35 35 35 35-15.67 35-35-15.67-35-35-35zm0 10c13.81 0 25 11.19 25 25S63.81 75 50 75 25 63.81 25 50s11.19-25 25-25z" />
                   </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default TeamCulture;