import React from 'react';

export default function Footer() {
  return (
    // Outer Container: Spans full width of the screen with a subtle top border line
    <footer className="w-full bg-[#090d0a] text-white pt-20 pb-12 border-t border-white/[0.04] block clear-both">
      
      {/* Inner Wrapper: Strictly constrained to 1602px to match Navbar and Reviews grid */}
      <div className="w-full max-w-[1602px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start gap-12 md:gap-8">
        
        {/* --- 1. LEFT COLUMN: Brand Identity --- */}
        <div className="w-full md:w-[30%] flex flex-col gap-5 text-left">
          <div className="flex items-center gap-2 text-xl font-bold tracking-tight text-white select-none">
            <span className="text-2xl">🪴</span>
            <span>FloraVision.</span>
          </div>
          
          <p className="text-gray-400 text-sm font-light leading-relaxed max-w-xs opacity-90">
            "From lush indoor greens to vibrant outdoor blooms, our plants are crafted to thrive and elevate your living environment."
          </p>
          
          {/* Social Links Layout */}
          <div className="flex items-center gap-6 text-xs font-semibold tracking-widest text-gray-400 mt-2">
            <a href="#fb" className="hover:text-green-400 transition-colors duration-200">FB</a>
            <a href="#tw" className="hover:text-green-400 transition-colors duration-200">TW</a>
            <a href="#li" className="hover:text-green-400 transition-colors duration-200">LI</a>
          </div>
        </div>

        {/* --- 2. CENTER COLUMN: Quick Routes --- */}
        <div className="w-full md:w-[25%] flex flex-col md:items-center text-left">
          <div className="w-full max-w-[180px] flex flex-col gap-5">
            <h4 className="text-white font-semibold text-base tracking-wide">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-gray-400 font-light">
              <li>
                <a href="#home" className="hover:text-green-400 underline decoration-white/10 underline-offset-4 transition-colors">Home</a>
              </li>
              <li>
                <a href="#types" className="hover:text-green-400 underline decoration-white/10 underline-offset-4 transition-colors">
                  Plants Type
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-green-400 underline decoration-white/10 underline-offset-4 transition-colors">Contact</a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-green-400 underline decoration-white/10 underline-offset-4 transition-colors">Privacy</a>
              </li>
            </ul>
          </div>
        </div>

        {/* --- 3. RIGHT COLUMN: Crisp Subscribe Module --- */}
        <div className="w-full md:w-[35%] flex flex-col md:items-end text-left">
          <div className="w-full max-w-md flex flex-col gap-5">
            <h4 className="text-white font-semibold text-base tracking-wide">For Every Update.</h4>
            
            {/* Input Form Box Container Styled Crisp */}
            <div className="flex items-center w-full border border-white/30 bg-transparent rounded-none focus-within:border-white transition-colors">
              <input 
                type="email" 
                placeholder="Enter Email" 
                className="bg-transparent w-full px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none rounded-none"
              />
              <button className="bg-white text-black font-bold text-xs uppercase px-6 py-4 tracking-wider hover:bg-gray-200 transition-colors duration-200 shrink-0 rounded-none">
                SUBSCRIBE
              </button>
            </div>

            {/* Baseline Copyright Tag Line */}
            <p className="text-xs text-gray-500 font-light mt-4 md:text-right w-full">
              FloraVision © all right reserve
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}