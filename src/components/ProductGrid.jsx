import React from 'react';
import { topSellingPlants } from '../data/plant';

const ProductGrid = () => {
  return (
    <div className="w-full flex flex-col items-center gap-10">
      {/* Section Title */}
      <h2 className="text-2xl md:text-3xl font-semibold tracking-wide text-center">
        Our Top Selling Plants
      </h2>

      {/* 3-Column Responsive Grid */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {topSellingPlants.map((plant) => (
          <div 
            key={plant.id} 
            className="bg-[#141b15] rounded-[2rem] p-6 flex flex-col items-center text-center justify-between border border-emerald-950/20 hover:border-emerald-500/20 transition-all duration-300 group"
          >
            {/* Plant Image Container */}
            <div className="w-full h-56 flex items-center justify-center mb-4 overflow-hidden rounded-2xl">
              <img 
                src={plant.image} 
                alt={plant.name} 
                className="h-full object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content */}
            <div className="w-full flex flex-col items-center gap-2">
              <h3 className="text-lg font-medium text-white">{plant.name}</h3>
              <p className="text-xs text-gray-400 line-clamp-3 px-2 leading-relaxed">
                {plant.description}
              </p>
              
              {/* Price & Action */}
              <div className="w-full flex items-center justify-between mt-4 pt-4 border-t border-emerald-950/40 px-2">
                <span className="text-sm font-semibold text-emerald-400">{plant.price}</span>
                <button className="bg-[#1d271e] hover:bg-emerald-600 p-2 rounded-xl transition-colors text-white text-xs">
                  🛍️ Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;