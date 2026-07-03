import React from 'react';

export default function Contact() {
  return (
    <div className="w-full max-w-[1602px] mx-auto px-6 md:px-10 py-16 flex flex-col items-center text-left animate-fadeIn">
      
      {/* Title Segment with Figma Gold Brackets */}
      <div className="flex items-center justify-center gap-3 mb-16 select-none">
        <span className="text-[#D4AF37] text-4xl font-serif font-light -translate-y-1">[</span>
        <h2 className="text-white text-3xl md:text-4xl font-normal tracking-wide text-center px-2">
          Get In Touch
        </h2>
        <span className="text-[#D4AF37] text-4xl font-serif font-light -translate-y-1">]</span>
      </div>

      {/* Two Column Contact Interface Grid */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-start mt-4">
        
        {/* Left Side Meta Details */}
        <div className="flex flex-col gap-8">
          <h3 className="text-white text-2xl font-semibold tracking-wide font-sans">
            Let's build something green together.
          </h3>
          <p className="text-gray-400 text-sm font-light leading-relaxed max-w-sm">
            Have questions about our premium indoor setups or looking for custom landscape curation? Drop a message, our team will reach back within 24 hours.
          </p>
          
          <div className="flex flex-col gap-4 text-sm text-gray-300 font-light mt-4">
            <div className="flex items-center gap-3">
              <span className="text-xl">📍</span>
              <span>1202 Green Terrace, Flora Core, India</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xl">✉️</span>
              <span>support@floravision.com</span>
            </div>
          </div>
        </div>

        {/* Right Side Form (Styled precisely matching your core UI) */}
        <form 
          onSubmit={(e) => e.preventDefault()} 
          className="w-full p-8 md:p-10 flex flex-col gap-6"
          style={{
            borderRadius: '32px',
            border: '2px solid transparent',
            background: 'linear-gradient(#192216, #192216) padding-box, linear-gradient(147.93deg, rgba(255, 255, 255, 0.2) 6.68%, rgba(0, 0, 0, 0) 51.71%, rgba(255, 255, 255, 0.2) 93.27%) border-box',
          }}
        >
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Full Name</label>
            <input 
              type="text" 
              placeholder="John Doe" 
              className="bg-transparent w-full px-4 py-3 border border-white/20 text-sm text-white focus:outline-none focus:border-white/50 transition-colors rounded-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Email Address</label>
            <input 
              type="email" 
              placeholder="john@example.com" 
              className="bg-transparent w-full px-4 py-3 border border-white/20 text-sm text-white focus:outline-none focus:border-white/50 transition-colors rounded-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Your Message</label>
            <textarea 
              rows="4"
              placeholder="Tell us about your project or plant requirements..." 
              className="bg-transparent w-full px-4 py-3 border border-white/20 text-sm text-white focus:outline-none focus:border-white/50 transition-colors rounded-none resize-none"
            />
          </div>

          <button className="w-full bg-white text-black font-bold text-xs uppercase py-4 tracking-widest hover:bg-gray-200 transition-all mt-2 rounded-none">
            SEND MESSAGE
          </button>
        </form>

      </div>
    </div>
  );
}