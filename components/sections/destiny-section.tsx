"use client";

import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Moon, Star, Waves, Sparkles } from 'lucide-react';

/**
 * DestinySection (Natal Chart) Component
 * A mystical and glam section highlighting Luna's destiny in surfing.
 */
const DestinySection: React.FC = () => {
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

  return (
    <motion.section 
      ref={ref}
      id="destiny" 
      className="relative w-full overflow-hidden bg-pink-50 py-[120px]"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="container mx-auto px-5">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-20">
          
          {/* Left Text Content */}
          <div className="z-10 w-full lg:w-1/2 space-y-12">
            <div className="space-y-6">
              <div className="inline-block bg-white text-pink-500 px-6 py-2 rounded-full text-sm font-black tracking-widest uppercase shadow-sm">
              АСТРОНОМИЧЕСКИЙ АНАЛИЗ ВСЕЛЕННОЙ 🪐
              </div>
              <h2 className="text-pink-950 text-[55px] md:text-[90px] font-black italic leading-[0.85] tracking-tighter">
                НАТАЛЬНАЯ <br />
                КАРТА <span className="text-pink-400 not-italic">КРИЧИТ:</span> <br />
                <span className="text-pink-600">«ВСТАВАЙ НА ДОСКУ»</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-10 rounded-[50px] border border-pink-100 flex flex-col gap-6 shadow-xl shadow-pink-200/20 hover:scale-105 transition-transform duration-500">
                <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-400 shadow-inner">
                  <Moon size={32} />
                </div>
                <div>
                  <div className="text-pink-400 text-xs font-black uppercase tracking-[0.3em] mb-2">Имя</div>
                  <div className="text-pink-950 text-4xl font-black italic">ЛУНА</div>
                </div>
              </div>

              <div className="bg-white p-10 rounded-[50px] border border-pink-100 flex flex-col gap-6 shadow-xl shadow-pink-200/20 hover:scale-105 transition-transform duration-500">
                <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-400 shadow-inner">
                  <Star size={32} />
                </div>
                <div>
                  <div className="text-pink-400 text-xs font-black uppercase tracking-[0.3em] mb-2">Дата Активации</div>
                  <div className="text-pink-950 text-4xl font-black italic">16 ОКТЯБРЯ 🌊</div>
                </div>
              </div>
            </div>

            <div className="p-10 bg-white/50 backdrop-blur-md rounded-[40px] border border-white">
               <p className="text-pink-900/80 text-2xl md:text-3xl font-bold leading-relaxed italic">
                Ей не нужно «учиться серфингу». <br />
                Ей нужно просто <span className="text-pink-600 underline decoration-pink-200 underline-offset-8">«вспомнить»</span>, как это делается. 🎀
              </p>
            </div>
          </div>

          {/* Right Visual Area (Mystical Chart) */}
          <div className="relative w-full lg:w-1/2 flex items-center justify-center py-20">
            <div className="relative w-full max-w-[600px] aspect-square flex items-center justify-center">
              {/* Animated Background Glow */}
              <div className="absolute inset-0 bg-pink-200/30 rounded-full blur-[100px] animate-pulse" />
              
              {/* Spinning Rings */}
              <div className="absolute inset-0 border-[1px] border-pink-200/50 rounded-full animate-[spin_30s_linear_infinite]" />
              <div className="absolute inset-10 border-[1px] border-pink-300/30 rounded-full animate-[spin_25s_linear_infinite_reverse]" />
              <div className="absolute inset-20 border-[1px] border-pink-400/20 rounded-full animate-[spin_20s_linear_infinite]" />
              
              {/* Zodiac Markers (Decorative) */}
              {[...Array(12)].map((_, i) => (
                <div 
                  key={i} 
                  className="absolute w-2 h-2 bg-pink-400 rounded-full"
                  style={{ 
                    transform: `rotate(${i * 30}deg) translateY(-280px)`,
                    opacity: 0.3
                  }}
                />
              ))}
              
              {/* Center Content - Floating Orb */}
              <div className="relative z-10 w-[300px] h-[300px] bg-white shadow-[0_0_100px_rgba(244,114,182,0.4)] rounded-full border border-pink-100 flex flex-col items-center justify-center text-center p-8 group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white via-pink-50 to-pink-100 opacity-50" />
                
                <div className="relative z-10 space-y-4">
                  <div className="relative inline-block">
                    <Waves className="text-pink-400 mx-auto group-hover:scale-125 transition-transform duration-700" size={64} />
                    <Sparkles className="absolute -top-4 -right-4 text-pink-300 animate-sparkle" size={24} />
                  </div>
                  <div className="text-pink-950 text-5xl font-black italic tracking-tighter">LUNA</div>
                  <div className="bg-pink-400 text-white px-6 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-lg shadow-pink-200">
                    ЛУЧШИЙ СЕРФЕР ПЛАНЕТЫ
                  </div>
                </div>
              </div>

              {/* Orbital Items */}
              <div className="absolute top-1/4 left-0 text-pink-400 animate-bounce">✨</div>
              <div className="absolute bottom-1/4 right-0 text-pink-400 animate-sparkle delay-500">💫</div>
              <div className="absolute top-10 right-1/4 text-pink-300 text-4xl">🐚</div>
            </div>
          </div>

        </div>
      </div>
    </motion.section>
  );
};

export default DestinySection;