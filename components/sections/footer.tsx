import React from 'react';

/**
 * Footer component for Luna's Surf Review.
 * Features a bold pink background and minimalist glam style.
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-white overflow-hidden pt-20">
      <div className="container mx-auto px-5 py-20 relative">
        <div className="flex flex-col items-center text-center gap-12">
          
          <div className="relative">
            <div className="text-[12vw] font-black italic tracking-tighter leading-none text-pink-300 opacity-20 absolute -top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none">
              LUNA SURF
            </div>
            <div className="text-5xl md:text-8xl font-black italic tracking-tighter text-pink-500 relative z-10">
              LUNA ✨
            </div>
          </div>

          <p className="max-w-2xl text-2xl md:text-4xl font-black italic text-pink-950/40 leading-tight">
            «ЕЙ НЕ НУЖНО УЧИТЬСЯ СЕРФИНГУ. <br />
            ЕЙ НУЖНО ПРОСТО ВСПОМНИТЬ, <br />
            КАК ЭТО ДЕЛАЕТСЯ.»
          </p>

          <div className="w-full h-px bg-pink-100 mt-12" />

          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-8 text-pink-400 font-black text-xs tracking-[0.3em] uppercase">
            <div>© {currentYear} LUNA PERSONAL REVIEW</div>
            <div className="flex gap-10">
              <a href="https://www.instagram.com/luna.reyy?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="hover:text-pink-600 transition-colors">Instagram</a>
              <a href="https://www.tiktok.com/@loon_y?_r=1&_t=ZM-92XxOOCjArr" target="_blank" rel="noopener noreferrer" className="hover:text-pink-600 transition-colors">TikTok</a>
              <a href="#" className="hover:text-pink-600 transition-colors">Surf Journal</a>
            </div>
            <div className="italic">DESIGNED FOR DESTINY 🎀</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
