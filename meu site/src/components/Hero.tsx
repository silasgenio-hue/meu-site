import React from 'react';
import { Button } from './Button';
import { motion } from 'framer-motion';
import { CheckCircle2, TrendingUp } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-dark-900 text-white overflow-hidden pt-12 pb-20 lg:pt-24 lg:pb-32">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://picsum.photos/1920/1080?grayscale" 
          alt="Background Office" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-900/90 to-dark-900"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-brand-600/20 border border-brand-500/30 text-brand-400 px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
          >
            <TrendingUp className="w-4 h-4" />
            Método Validado 2024
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight"
          >
            Como ganhar até <span className="text-brand-500">3 mil reais</span> antes do final do mês usando métodos simples.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Sem esquemas duvidosos e sem precisar aparecer. Descubra o plano exato que pessoas comuns estão usando para gerar renda extra em tempo recorde, apenas com um celular e internet.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button onClick={() => document.getElementById('checkout')?.scrollIntoView({ behavior: 'smooth' })}>
              Quero acessar agora
            </Button>
            <p className="mt-4 text-sm text-gray-500 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-500" />
              Acesso imediato após a compra
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};