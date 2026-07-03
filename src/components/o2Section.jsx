import React from 'react';

export default function O2Section() {
  return (
    <section className="w-full flex flex-col items-center justify-center py-16 px-4 sm:px-8 lg:px-12 select-none">
      
      {/* --- Section Title Wrapper (Forced Center Aligned) --- */}
      <div className="w-full flex justify-center mb-14">
        <div className="relative px-8 py-2.5 border border-white/10 rounded-full bg-[#1b2316]/30 backdrop-blur-sm">
          <span className="text-white text-base md:text-lg font-medium tracking-wide block text-center">
            Our Best o2
          </span>
        </div>
      </div>

      {/* --- Main Card Layout Container (Strict Width & Centered) --- */}
      <div className="w-full max-w-[1678px] bg-[#1D2619] border border-white/[0.04] rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 relative mx-auto shadow-[0_40px_80px_rgba(0,0,0,0.4)]">
        
        {/* Soft Radial Ambient Glow effect behind image */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/[0.03] blur-[120px] rounded-full pointer-events-none"></div>

        {/* --- Left Column: Plant Showcase Module --- */}
        <div className="w-full lg:w-1/2 flex justify-center items-center relative z-10">
          <img 
            src="/images/aglaonema.jpg" 
            alt="Figma Premium O2 Plant Pot" 
            className="w-full max-w-[420px] md:max-w-[480px] object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)] transform hover:scale-[1.02] transition-transform duration-500 ease-out"
          />
        </div>

        {/* --- Right Column: Content Description Panel --- */}
        <div className="w-full lg:w-1/2 flex flex-col items-start justify-center text-left z-10 lg:pl-6">
          
          {/* Casing and typography exactly matching Figma UI layout */}
          <h3 className="text-white text-2xl md:text-3xl lg:text-[2.25rem] font-bold leading-[1.25] tracking-wide mb-6 max-w-xl">
            We Have Small And Best O2 Plants Collection&rsquo;s
          </h3>
          
          {/* Typography blocks with clean paragraph tracking */}
          <div className="flex flex-col gap-5 text-gray-300 text-sm md:text-base font-light leading-relaxed max-w-xl mb-10 opacity-90">
            <p>
              Oxygen-producing plants, often referred to as &quot;O2 plants,&quot; are those that release oxygen into the atmosphere through the process of photosynthesis.
            </p>
            <p>
              Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.
            </p>
          </div>

          {/* --- Bottom Action Bar: Explore CTA Button + Custom Slider Nav --- */}
          <div className="w-full max-w-xl flex items-center justify-between mt-2 pt-2">
            {/* Minimalist Pill Shape Outline Button */}
            <button className="border border-white/60 text-white text-sm font-normal px-8 py-2.5 rounded-full hover:bg-white hover:text-black hover:border-white transition-all duration-300 tracking-wide active:scale-95">
              Explore
            </button>

            {/* Premium Figma Numeric Slider Buttons Control panel */}
            <div className="flex items-center gap-4 text-white/80 text-sm font-light">
              <button aria-label="Previous slide" className="hover:text-emerald-400 transition-colors px-1 cursor-pointer">
                &lt;
              </button>
              <span className="tracking-widest text-xs font-mono select-none">01/04</span>
              <button aria-label="Next slide" className="hover:text-emerald-400 transition-colors px-1 cursor-pointer">
                &gt;
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* --- Footer Pagination Bullets (Centered Exactly Under Card Box) --- */}
      <div className="w-full flex justify-center items-center gap-2.5 mt-8">
        <span className="w-2 h-2 rounded-full bg-white opacity-100 transition-all"></span>
        <span className="w-2 h-2 rounded-full bg-white opacity-30 transition-all"></span>
        <span className="w-2 h-2 rounded-full bg-white opacity-30 transition-all"></span>
      </div>

    </section>
  );
}