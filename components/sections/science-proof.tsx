"use client";

import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Brain, Scale, Droplets } from 'lucide-react';

/**
 * ScienceProof Component
 * 
 * Scientific (almost) facts about why Luna is a natural surfing pro.
 * Redesigned with a glam aesthetic.
 */

const ScienceProof: React.FC = () => {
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

  const points = [
    {
      title: "ШЕСТОЕ ЧУВСТВО",
      icon: <Brain className="text-pink-600" size={32} />,
      stat: "в 3-5 раз",
      desc: "Люди с развитой проприоцепцией обучаются серфингу быстрее. У Луны этот показатель зашкаливает на клеточном уровне.",
      bg: "bg-pink-50"
    },
    {
      title: "Контроль Доски",
      icon: <Scale className="text-pink-600" size={32} />,
      stat: "160-170 см",
      desc: "Рост в этом диапазоне считается оптимальным для молниеносного контроля центра тяжести и маневренности.",
      bg: "bg-white"
    },
    {
      title: "Точность Реакции",
      icon: <Sparkles className="text-pink-600" size={32} />,
      stat: "50 кг",
      desc: "При такой массе доска реагирует точнее, а волна прощает больше ошибок, создавая эффект левитации над водой.",
      bg: "bg-pink-50"
    },
    {
      title: "Дофаминовый Отклик",
      icon: <Droplets className="text-pink-600" size={32} />,
      stat: "Max Speed",
      desc: "Если человек искренне любит воду, мозг вырабатывает дофамин быстрее — а значит, обучение проходит эффективнее и красивее.",
      bg: "bg-white"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 }
    }
  };

  return (
    <motion.section 
      ref={ref}
      id="science" 
      className="bg-white py-[120px] overflow-hidden relative"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-100/50 rounded-full blur-[120px] -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pink-100/50 rounded-full blur-[120px] -ml-64 -mb-64" />

      <div className="container mx-auto px-5 relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-4xl mb-[80px]"
        >
          <motion.div variants={itemVariants} className="inline-block bg-pink-100 text-pink-600 px-6 py-2 rounded-full text-sm font-black tracking-widest uppercase mb-6">
            Научные доказательства 🧬
          </motion.div>
          <motion.h2 variants={itemVariants} className="text-pink-950 text-[50px] md:text-[80px] leading-[0.85] font-black italic mb-8 tracking-tighter">
            УЧЁНЫЕ ДОКАЗАЛИ <br />
            <span className="text-pink-400 font-normal serif italic underline decoration-pink-200">(ЛАДНО, ПОЧТИ)✨</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-pink-900/60 text-xl md:text-3xl font-bold leading-tight max-w-2xl italic">
            Все пункты идеального серфера сходятся в одной точке. <br />
            И эта точка — Луна.
          </motion.p>
        </motion.div>

        {/* Grid for Science Points */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {points.map((point, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className={`${point.bg} border border-pink-100 rounded-[50px] p-10 flex flex-col gap-8 shadow-[0_10px_30px_rgba(244,114,182,0.05)] hover:shadow-[0_30px_60px_rgba(244,114,182,0.15)] hover:-translate-y-3 transition-all duration-700 group relative overflow-hidden`}
            >
              <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-20 transition-opacity">
                 {point.icon}
              </div>
              
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-lg shadow-pink-100 group-hover:rotate-12 transition-transform duration-500">
                {point.icon}
              </div>
              
              <div className="space-y-3">
                <div className="text-pink-400 text-xs font-black uppercase tracking-[0.3em]">{point.title}</div>
                <div className="text-pink-950 text-4xl font-black italic leading-none tracking-tighter">{point.stat}</div>
              </div>

              <p className="text-pink-900/70 text-lg leading-relaxed font-bold italic">
                {point.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Closing Thought */}
        <motion.div 
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-24 p-12 md:p-24 bg-pink-400 rounded-[80px] text-center relative overflow-hidden shadow-2xl shadow-pink-200"
        >
          <div className="absolute top-10 right-10 text-white/20 animate-bounce">✨</div>
          <div className="absolute bottom-10 left-10 text-white/20 animate-sparkle">💫</div>
          
          <p className="text-white text-2xl md:text-5xl font-black italic max-w-4xl mx-auto leading-[1.1] tracking-tighter drop-shadow-lg">
            Луна — это тот редкий случай, когда теория встречается с практикой, 
            астрология — с биомеханикой, а волна — с судьбой. 🎀
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ScienceProof;