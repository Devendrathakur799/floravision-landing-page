import React from 'react';

export default function Navbar({ activeTab, setActiveTab }) {
  return (
    <header className="w-full max-w-[1602px] mx-auto px-6 md:px-10 py-6 bg-transparent sticky top-0 z-50 backdrop-blur-md md:backdrop-blur-none">
      <div className="w-full flex justify-between items-center">
        
        {/* Logo Identity */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-white select-none cursor-pointer group"
        >
          <span className="text-2xl transform group-hover:rotate-12 transition-transform duration-300">🪴</span>
          <span className="font-sans tracking-wide">FloraVision.</span>
        </div>

        {/* --- CENTER LINKS: Added 'More' right before 'Contact' --- */}
        <nav className="hidden md:flex items-center gap-10 text-[13px] font-medium tracking-widest uppercase cursor-pointer select-none">
          
          {/* Home Link */}
          <span 
            onClick={() => setActiveTab('home')}
            className={`transition-all duration-300 relative py-1 ${
              activeTab === 'home' 
                ? 'text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Home
          </span>
          
          {/* Plants Type (Scrolls or drops down) */}
          <span 
            onClick={() => setActiveTab('home')}
            className="text-gray-400 hover:text-white flex items-center gap-1.5 transition-colors"
          >
            <span>Plants Type</span>
            <svg className="w-3 h-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
            </svg>
          </span>

          {/* More Option (Added exactly before Contact) */}
          <span 
            onClick={() => setActiveTab('more')}
            className={`transition-all duration-300 relative py-1 ${
              activeTab === 'more' 
                ? 'text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            More
          </span>
          
          {/* Contact Link */}
          <span 
            onClick={() => setActiveTab('contact')}
            className={`transition-all duration-300 relative py-1 ${
              activeTab === 'contact' 
                ? 'text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Contact
          </span>
        </nav>

        {/* Right Vector Icons Panel */}
        <div className="flex items-center gap-7 text-white">
          <button className="hover:scale-110 hover:text-green-400 transition-all focus:outline-none">
            <svg className="w-[22px] h-[22px]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button className="hover:scale-110 hover:text-green-400 transition-all focus:outline-none">
            <svg className="w-[22px] h-[22px]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </button>
          <button className="hover:scale-110 hover:text-green-400 transition-all focus:outline-none">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>

      </div>
    </header>
  );
}