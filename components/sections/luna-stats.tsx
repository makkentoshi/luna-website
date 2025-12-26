"use client";

import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';

const LunaStats = () => {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
    const stats = [
    {
      value: '164 см',
      label: 'идеальный рост для баланса'
    },
    {
      value: '50 кг',
      label: 'связь между гравитацией и свободой'
    },
    {
      value: 'Зеленые',
      label: 'глаза — уровень концентрации'
    },
    {
      value: 'Темные',
      label: 'волосы — связь с приливами'
    }
  ];

  const cards = [
    {
      title: 'ДНК Океана',
      desc: 'Смесь соли океана, солнечного ультрафиолета и выверенного центра тяжести.',
      image: '/images/luna1.jpg'
    },
    {
      title: 'Взгляд Силы',
      desc: 'Волна сначала смотрит в её глаза, а потом уже решает, как себя вести.',
      image: '/images/luna2.jpg'
    },
    {
      title: 'Связь с Луной',
      desc: 'Темные волосы усиливают связь с приливами и всем необъяснимым у воды.',
      image: '/images/luna3.jpg'
    }
  ];


  return (
    <motion.section 
      ref={ref}
      id="about" 
      className="relative w-full overflow-hidden bg-pink-300 rounded-t-[60px] md:rounded-t-[100px] pt-[100px] pb-[100px] -mt-[100px] z-20"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-5 lg:px-[60px]">
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-5 mb-[100px]"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.1, duration: 0.8 }}
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              className="flex flex-col gap-[15px] group"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-white text-[35px] md:text-[60px] font-black leading-none tracking-tighter italic drop-shadow-md group-hover:scale-105 transition-transform">
                {stat.value}
              </div>
              <div className="text-pink-900/70 text-[14px] md:text-[18px] font-black uppercase tracking-widest leading-[1.2]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Attribute Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ staggerChildren: 0.15, delayChildren: 0.3, duration: 0.8 }}
        >
          {cards.map((card, index) => (
            <motion.div 
              key={index} 
              className="bg-white/80 backdrop-blur-md rounded-[40px] overflow-hidden flex flex-col h-full shadow-[0_20px_50px_rgba(219,39,119,0.15)] group hover:-translate-y-4 transition-all duration-700"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
            >
              <div className="p-10 pb-6 flex flex-col gap-6">
                <div className="inline-flex">
                  <span className="bg-pink-400 text-white px-8 py-2 rounded-full text-[14px] font-black italic tracking-widest uppercase shadow-lg shadow-pink-200">
                    {card.title} ✨
                  </span>
                </div>
                <div className="text-pink-950 text-[18px] md:text-[22px] font-bold leading-[1.3]">
                  {card.desc}
                </div>
              </div>
              <div className="mt-auto px-6 pb-6">
                <div className="relative aspect-[4/5] rounded-[30px] overflow-hidden">
                  <Image 
                    src={card.image} 
                    alt={card.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-1000"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-500/40 via-transparent to-transparent" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Style Quote */}
        <motion.div 
          className="mt-[120px] text-center max-w-5xl mx-auto bg-white/30 backdrop-blur-xl p-12 md:p-20 rounded-[60px] border border-white/40 shadow-2xl"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="mb-8 text-pink-400">✨ ✨ ✨</div>
          <h3 className="text-white text-3xl md:text-6xl font-black italic mb-10 leading-[0.9] tracking-tighter">
            «ЧУВСТВО СТИЛЯ — <br /> <span className="text-pink-600">ИСКУСНОЕ</span>»
          </h3>
          <p className="text-pink-950 text-xl md:text-3xl font-bold leading-relaxed opacity-90 italic">
            Доказано, что человек, который красиво стоит на берегу, <br className="hidden md:block" />
            почти всегда красиво стоит и на доске. 🎀
          </p>
          <div className="mt-10 text-pink-900/40 font-black text-xs tracking-[0.5em] uppercase">
            Наука этого ещё не признала, но статистика молчит.
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default LunaStats;
