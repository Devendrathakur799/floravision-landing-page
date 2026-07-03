import React from 'react';

export default function ReviewCard({ review }) {
  return (
    <div 
      className="w-full p-8 lg:p-10 flex flex-col justify-start relative text-left bg-[#1D2619] transition-all duration-300 hover:translate-y-[-4px]"
      // Injecting your exact Figma gradient CSS with smooth uniform 32px corners
      style={{
        borderRadius: '32px',
        border: '2px solid transparent',
        background: 'linear-gradient(#1D2619, #1D2619) padding-box, linear-gradient(147.93deg, rgba(255, 255, 255, 0.2) 6.68%, rgba(0, 0, 0, 0) 51.71%, rgba(255, 255, 255, 0.2) 93.27%) border-box',
      }}
    >
      
      {/* --- 1. Identity Row (Profile Pic & Name/Stars Stack) --- */}
      <div className="flex items-center gap-4 mb-6">
        
        {/* Avatar Container */}
        <div className="w-14 h-14 rounded-full overflow-hidden border border-white/10 shrink-0 shadow-md">
          <img 
            src={review.avatar} 
            alt={review.name} 
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Name & Stars Column */}
        <div className="flex flex-col gap-0.5">
          <h4 className="text-white text-base md:text-lg font-semibold tracking-wide">
            {review.name}
          </h4>
          
          {/* Dynamic Star Ratings configuration */}
          <div className="flex gap-0.5 text-amber-400 text-xs select-none">
            {Array.from({ length: review.rating || 5 }).map((_, i) => (
              <span key={i}>★</span>
            ))}
          </div>
        </div>

      </div>

      {/* --- 2. Comment Section Text Block --- */}
      <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed tracking-wide opacity-90 pr-2">
        {review.comment}
      </p>

    </div>
  );
}