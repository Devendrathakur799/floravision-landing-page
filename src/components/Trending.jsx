import React from 'react';
import PlanCard from './PlanCard';
import { trendingPlants } from '../data/plant';

export default function Trending() {
  return (
    <section id="trending" className="w-full max-w-7xl mx-auto px-6 py-16">
      <div className="w-full flex flex-col items-center mb-12">
        <h2 className="text-white text-2xl sm:text-3xl font-medium tracking-wide relative pb-2">
          Trending Plants
          <span className="absolute bottom-0 left-1/4 right-1/4 h-[2px] bg-green-500/30 rounded-full"></span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {trendingPlants.map((plant) => (
          <PlanCard key={plant.id} item={plant} />
        ))}
      </div>
    </section>
  );
}