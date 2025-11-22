import React from 'react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Offer } from './components/Offer';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.1], [100, 0]);

  return (
    <div className="min-h-screen font-sans antialiased selection:bg-brand-200 selection:text-brand-900">
      
      <Hero />
      <Features />
      <Offer />
      <FAQ />
      <Footer />

      {/* Floating Sticky CTA for Mobile/Desktop when scrolled */}
      <motion.div 
        style={{ opacity, y }}
        className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50 md:hidden"
      >
        <button 
          onClick={() => document.getElementById('checkout')?.scrollIntoView({ behavior: 'smooth' })}
          className="w-full bg-brand-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          Quero garantir minha vaga <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>

    </div>
  );
};

export default App;