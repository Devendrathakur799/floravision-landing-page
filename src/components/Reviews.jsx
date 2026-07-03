import React from 'react';

export default function Reviews() {
  // Exact high-fidelity data extracted from Figma layout in Screenshot (47).jpg
  const reviewData = [
    {
      name: "Shelly Russel",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
      text: "Just got my hands on some absolutely awesome plants, and I couldn't be happier!"
    },
    {
      name: "Lula Rolfson",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
      text: "Each one has its own unique charm and personality, and they've already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home."
    },
    {
      name: "Carol Huels",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150",
      text: "It's like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!"
    }
  ];

  return (
    // 'pt-32' ensures the exact deep breathable top gap from the hero/trending section above
    <section className="w-full max-w-[1602px] mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 flex flex-col items-center bg-transparent">
      
      {/* --- 1. FIGMA HEADER DESIGN (Balanced Capsule Heading) --- */}
      <div className="flex items-center justify-center gap-3 mb-20 select-none">
        <span className="text-amber-400/80 text-4xl font-serif font-light -translate-y-1">[</span>
        <h2 className="text-white text-3xl md:text-4xl font-normal tracking-wide text-center px-2">
          Customer Review
        </h2>
        <span className="text-amber-400/80 text-4xl font-serif font-light -translate-y-1">]</span>
      </div>

      {/* --- 2. 3-COLUMN UNIFORM RESPONSIVE GRID (Strictly 1602px Max Boundary) --- */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        {reviewData.map((review, index) => (
          <div 
            key={index}
            className="w-full p-8 lg:p-10 flex flex-col justify-start relative text-left"
            // Merging uniform 32px corners with your exact Figma linear gradient layout
            style={{
              borderRadius: '32px',
              border: '2px solid transparent',
              background: 'linear-gradient(#1D2619, #1D2619) padding-box, linear-gradient(147.93deg, rgba(255, 255, 255, 0.2) 6.68%, rgba(0, 0, 0, 0) 51.71%, rgba(255, 255, 255, 0.2) 93.27%) border-box',
            }}
          >
            {/* Profile Identity Block */}
            <div className="flex items-center gap-4 mb-5">
              <img 
                src={review.avatar} 
                alt={review.name} 
                className="w-14 h-14 rounded-full object-cover border border-white/10 shrink-0 shadow-md"
              />
              
              <div className="flex flex-col gap-0.5">
                <h3 className="text-white text-base md:text-lg font-semibold tracking-wide">
                  {review.name}
                </h3>
                {/* 5-Star Rating Metric */}
                <div className="flex gap-0.5 text-amber-400 text-xs tracking-wider">
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                </div>
              </div>
            </div>

            {/* Core Review Statement Description */}
            <p className="text-gray-300 text-sm font-light leading-relaxed tracking-wide opacity-90">
              {review.text}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
}