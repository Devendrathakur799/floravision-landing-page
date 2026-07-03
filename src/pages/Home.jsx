import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Trending from '../components/Trending';
import ProductGrid from '../components/ProductGrid';
import Reviews from '../components/Reviews';
import O2Section from '../components/o2Section';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="w-full min-h-screen bg-[#0d130e] text-white flex flex-col items-center">
      {/* Fixed Navbar wrapper to ensure it spans perfectly */}
      <div className="w-full max-w-7xl px-4 md:px-8">
        <Navbar />
      </div>

      {/* Main Container jo content ko center mein locked rakhega (Figma jaisa) */}
      <main className="w-full max-w-7xl px-4 md:px-8 flex flex-col gap-20 my-10">
        
        {/* HOME SECTION */}
        <section id="home" className="w-full scroll-mt-24">
          <Hero />
        </section>

        {/* TRENDING SECTION */}
        <section id="trending" className="w-full scroll-mt-24">
          <Trending />
        </section>

        {/* TOP SELLING PRODUCTS SECTION */}
        <section id="products" className="w-full scroll-mt-24">
          <ProductGrid />
        </section>

        {/* REVIEWS SECTION */}
        <section className="w-full">
          <Reviews />
        </section>

        {/* O2 SPECIAL SECTION */}
        <section className="w-full">
          <O2Section />
        </section>
      </main>

      {/* CONTACT / FOOTER SECTION */}
      <section id="contact" className="w-full bg-[#090d0a] border-t border-emerald-950/40 mt-auto">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-12">

          <section id="contact" className="w-full mt-auto">
        <Footer />
      </section>
        </div>
      </section>
    </div>
  );
};

export default Home;