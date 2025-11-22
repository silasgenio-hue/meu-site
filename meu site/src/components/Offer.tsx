import React from 'react';
import { Button } from './Button';
import { motion } from 'framer-motion';
import { Shield, Star, Gift, Lock } from 'lucide-react';
import { TestimonialProps, BonusProps } from '../types';

const testimonials: TestimonialProps[] = [
  {
    name: "Ricardo Souza",
    role: "Motorista de App",
    content: "Eu precisava apenas de R$500 pra fechar as contas. No primeiro mês fiz R$1.800 seguindo o módulo 2. Incrível!",
    avatarUrl: "https://picsum.photos/100/100?random=1"
  },
  {
    name: "Juliana Martins",
    role: "Estudante",
    content: "Conciliei com a faculdade tranquilamente. O método é muito prático e direto ao ponto. Recomendo demais.",
    avatarUrl: "https://picsum.photos/100/100?random=2"
  },
  {
    name: "Carlos Pereira",
    role: "Desempregado",
    content: "Estava desesperado sem emprego. Esse guia me deu um norte e hoje vivo 100% da internet.",
    avatarUrl: "https://picsum.photos/100/100?random=3"
  }
];

const bonuses: BonusProps[] = [
  {
    title: "Planilha de Gestão Financeira",
    description: "Organize cada centavo que entrar e saiba exatamente como reinvestir para lucrar mais.",
    valueLabel: "Bônus Exclusivo"
  },
  {
    title: "Comunidade VIP no Telegram",
    description: "Faça networking, tire dúvidas em tempo real e receba dicas diárias de especialistas.",
    valueLabel: "Networking"
  },
  {
    title: "Guia de Mindset Vencedor",
    description: "Áudios para reprogramar sua mente para o sucesso e evitar a procrastinação.",
    valueLabel: "Essencial"
  }
];

export const Offer: React.FC = () => {
  return (
    <>
      {/* Social Proof */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark-900 mb-4">Quem aplicou, aprovou</h2>
            <p className="text-gray-600">Junte-se a centenas de alunos satisfeitos.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, starI) => (
                    <Star key={starI} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6">"{t.content}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatarUrl} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-sm text-dark-900">{t.name}</h4>
                    <span className="text-xs text-gray-500">{t.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product & Offer */}
      <section id="checkout" className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-dark-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl overflow-hidden relative">
            {/* Background Blob */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-brand-600 rounded-full filter blur-3xl opacity-20"></div>
            
            <div className="relative z-10 text-center">
              <span className="uppercase tracking-widest text-brand-400 text-sm font-bold mb-2 block">Oferta Especial</span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">O Guia Definitivo da Renda Extra</h2>
              <p className="text-gray-300 mb-10 max-w-2xl mx-auto">
                Este não é apenas um eBook. É um manual prático, testado e validado para te tirar do zero e colocar dinheiro no seu bolso nas próximas semanas. Ideal para iniciantes.
              </p>

              {/* Bonuses List */}
              <div className="grid md:grid-cols-3 gap-4 mb-12 text-left">
                {bonuses.map((b, i) => (
                  <div key={i} className="bg-dark-800/50 p-4 rounded-xl border border-dark-700">
                    <div className="flex items-center gap-2 text-brand-400 mb-2">
                      <Gift className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase">{b.valueLabel}</span>
                    </div>
                    <h4 className="font-bold text-sm mb-1">{b.title}</h4>
                    <p className="text-xs text-gray-400">{b.description}</p>
                  </div>
                ))}
              </div>

              {/* CTA Area */}
              <div className="bg-white/5 rounded-2xl p-6 md:p-8 border border-white/10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                   <div className="text-center md:text-left">
                     <p className="text-gray-400 text-sm line-through mb-1">De R$ 197,00</p>
                     <p className="text-3xl font-bold text-white">Por apenas 12x de R$ 9,74</p>
                     <p className="text-sm text-brand-400 font-medium">ou R$ 97,00 à vista</p>
                   </div>
                   <div className="w-full md:w-auto">
                     <Button className="w-full shadow-brand-500/50 shadow-xl animate-pulse">
                       Quero acessar agora
                     </Button>
                   </div>
                </div>
                <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-400">
                   <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> Pagamento Seguro</span>
                   <span className="flex items-center gap-1"><Star className="w-3 h-3" /> Acesso Vitalício</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-50 rounded-full mb-6">
            <Shield className="w-10 h-10 text-brand-600" />
          </div>
          <h3 className="text-2xl font-bold text-dark-900 mb-4">Garantia Incondicional de 7 Dias</h3>
          <p className="text-gray-600 mb-6 leading-relaxed">
            O risco é todo nosso. Se você aplicar o método e achar que não valeu a pena, ou simplesmente não gostar da cor do eBook, nós devolvemos 100% do seu dinheiro. Sem perguntas, sem letras miúdas. Basta enviar um e-mail.
          </p>
        </div>
      </section>
    </>
  );
};