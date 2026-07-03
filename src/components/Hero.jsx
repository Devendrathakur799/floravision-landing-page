import React from 'react';

export default function Hero() {
  return (
    <section id="home" className="w-full max-w-7xl mx-auto px-6 py-12 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      
      <div className="flex flex-col items-start gap-6">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
          Breath Nature <br />
          <span className="text-green-400">Into Your Space</span>
        </h1>
        <p className="text-gray-400 text-sm sm:text-base max-w-md leading-relaxed font-light">
          Transform your house into a vibrant ecosystem. Our curated plants are hand-selected to style up your home aesthetics while thoroughly purifying your interior air quality.
        </p>
        <div className="flex gap-4 items-center mt-2">
          <button className="bg-white text-black font-semibold px-7 py-3 rounded-full hover:bg-gray-200 transition-all active:scale-95 text-xs tracking-wider uppercase">
            EXPLORE NOW
          </button>
          <button className="border border-gray-600 text-white font-medium px-7 py-3 rounded-full hover:bg-white/5 transition-all active:scale-95 text-xs tracking-wider uppercase">
            LEARN MORE
          </button>
        </div>
      </div>

      <div className="relative w-full flex justify-center items-center">
        <div className="absolute w-80 h-80 bg-green-500/5 blur-[120px] rounded-full"></div>
        <div className="relative w-full max-w-md aspect-square bg-[#242D20]/20 border border-white/5 rounded-[3rem] p-10 flex justify-center items-center backdrop-blur-sm">
          <img 
            src="/images/plantain.jpg" 
            alt="Hero Natural Decoration Asset" 
            className="w-full h-full object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,0.7)] transform hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>
    </section>
  );
}