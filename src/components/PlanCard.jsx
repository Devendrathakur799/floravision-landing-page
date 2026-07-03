import React from 'react';

export default function PlanCard({ item }) {
  return (
    <div className="bg-[#242D20] border border-white/5 rounded-[2rem] p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] group">
      
      {/* Box layout placeholder container with matching inner accent background background color */}
      <div className="w-full aspect-[4/3] bg-[#1C2419] rounded-[1.5rem] overflow-hidden flex items-center justify-center p-6 mb-4 relative">
        <img 
          src={item.image} 
          alt={item.name} 
          className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]"
        />
      </div>

      {/* Meta Labels Text info */}
      <div className="flex-grow flex flex-col gap-2 px-1">
        <h3 className="text-white font-medium text-lg tracking-wide">{item.name}</h3>
        <p className="text-gray-400 text-xs leading-relaxed font-light line-clamp-3 min-h-[48px]">
          {item.description}
        </p>
      </div>

      {/* Footer Details action row item layout indicators */}
      <div className="flex justify-between items-center mt-5 pt-3 border-t border-white/5 px-1">
        <span className="text-white text-base font-semibold tracking-tight">{item.price}</span>
        
        <button 
          className="w-9 h-9 rounded-xl bg-transparent border border-white/20 flex items-center justify-center text-gray-300 hover:bg-white hover:text-black hover:border-white transition-all duration-200"
          aria-label={`Purchase item ${item.name}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
    </div>
  ); 
}