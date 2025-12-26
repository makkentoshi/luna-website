import React from 'react';

/**
 * Hero component for Luna's Surf Review.
 * Features a full-screen background video with a pink glam overlay, 
 * bold high-impact typography, and a dreamy aesthetic.
 */
const Hero = () => {
  return (
    <section className="relative w-full h-[100vh] overflow-hidden flex flex-col items-center justify-center">
      {/* Background Video Holder */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&q=80"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-girl-walking-with-surfboard-on-beach-at-sunset-13145-large.mp4"
            type="video/mp4"
          />
        </video>
        {/* Pink Glam Overlay */}
        <div 
          className="absolute inset-0 z-10" 
          style={{ background: 'rgba(244, 114, 182, 0.4)', backdropFilter: 'blur(1px)' }}
        />
        <div 
          className="absolute inset-0 z-10" 
          style={{ background: 'linear-gradient(180deg, rgba(219, 39, 119, 0.4) 0%, rgba(255, 255, 255, 0) 50%, rgba(244, 114, 182, 0.6) 100%)' }}
        />
      </div>

      {/* Navigation Header */}
      <div className="absolute top-0 left-0 w-full flex items-center justify-between px-8 md:px-[60px] py-10 z-[30]">
        <div className="flex items-center">
          <div className="text-white font-black text-3xl md:text-4xl tracking-tighter italic drop-shadow-[0_4px_4px_rgba(219,39,119,0.5)]">LUNA ✨</div>
        </div>
        <div className="hidden md:flex gap-10 text-white font-bold text-lg uppercase tracking-widest">
          <a href="#about" className="hover:text-pink-200 transition-all hover:scale-105">Параметры</a>
          <a href="#science" className="hover:text-pink-200 transition-all hover:scale-105">Наука</a>
          <a href="#destiny" className="hover:text-pink-200 transition-all hover:scale-105">Судьба</a>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-5 max-w-[1200px] w-full">
        <div className="mb-8 inline-block bg-white/30 backdrop-blur-xl px-8 py-3 rounded-full border border-white/40 text-white font-black tracking-[0.2em] text-xs md:text-sm uppercase shadow-2xl animate-pulse">
          ЭКСКЛЮЗИВНЫЙ ОБЗОР 🎀
        </div>
        
        <h1 
          className="text-white text-[45px] md:text-[80px] lg:text-[110px] font-black leading-[0.85] mb-[40px] tracking-tighter drop-shadow-[0_10px_10px_rgba(219,39,119,0.6)]"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          МОЖНО ЛИ <br />
          СТАТЬ ПРО <br />
          ЗА ОДНО <br />
          ЗАНЯТИЕ? ✨
        </h1>
        
        <div className="flex flex-col items-center gap-8 max-w-3xl">
          <p className="text-white text-xl md:text-4xl font-bold italic drop-shadow-lg leading-tight">
            Короткий ответ — нет. <br />
            Длинный ответ — да, <span className="text-pink-100">но только если ты Луна.</span>
          </p>
        </div>

        {/* Floating Emojis/Sparkles */}
        <div className="absolute -left-[10%] top-[10%] text-white text-6xl animate-bounce opacity-40">✨</div>
        <div className="absolute -right-[5%] top-[40%] text-white text-5xl animate-sparkle opacity-40">💖</div>
        <div className="absolute left-[20%] -bottom-[20%] text-white text-7xl animate-pulse opacity-40 delay-500">🌊</div>
      </div>

      {/* Decorative transition */}
      <div className="absolute bottom-0 left-0 w-full h-[200px] bg-gradient-to-t from-pink-300 to-transparent z-10" />
    </section>
  );
};

export default Hero;
