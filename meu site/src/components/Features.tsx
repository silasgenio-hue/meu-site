import React from 'react';
import { motion } from 'framer-motion';
import { 
  Clock, 
  DollarSign, 
  Smartphone, 
  ShieldCheck, 
  Zap, 
  Briefcase,
  BookOpen
} from 'lucide-react';

const benefits = [
  { icon: <Clock className="w-6 h-6" />, title: "Horários Flexíveis", desc: "Você define quando trabalhar. 1 a 2 horas por dia são suficientes." },
  { icon: <Smartphone className="w-6 h-6" />, title: "Apenas Celular", desc: "Não precisa de computador potente. Tudo pode ser feito pelo smartphone." },
  { icon: <DollarSign className="w-6 h-6" />, title: "Baixo Investimento", desc: "Comece com zero ou pouquíssimo investimento inicial." },
  { icon: <Zap className="w-6 h-6" />, title: "Retorno Rápido", desc: "Estratégias focadas em gerar caixa rápido, muitas vezes na primeira semana." },
  { icon: <ShieldCheck className="w-6 h-6" />, title: "Método Seguro", desc: "Técnicas 100% legais e éticas, validadas pelo mercado." },
  { icon: <Briefcase className="w-6 h-6" />, title: "Seja seu Chefe", desc: "Diga adeus às ordens e construa seu próprio caminho." },
];

const curriculum = [
  "Fundamentos da Renda Extra Digital",
  "Como se cadastrar nas principais plataformas (passo a passo)",
  "Estratégia 'Caixa Rápido' para 7 dias",
  "Copywriting básico para vendas automáticas",
  "Gestão financeira: como multiplicar seus ganhos",
  "Ferramentas gratuitas que aceleram o processo",
  "Como evitar golpes comuns na internet",
  "Plano de escala: de renda extra para renda principal"
];

export const Features: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Benefits Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
              Por que este método é para você?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Não importa se você é iniciante ou já tentou de tudo. Nós simplificamos o processo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-lg flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-dark-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-20 bg-dark-900 text-white">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
               <img 
                  src="https://picsum.photos/600/800" 
                  alt="Conteúdo do curso" 
                  className="rounded-2xl shadow-2xl opacity-90 hover:opacity-100 transition-opacity"
               />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-brand-400">
                O que você vai aprender
              </h2>
              <p className="text-gray-300 mb-8">
                Um treinamento direto ao ponto, sem enrolação. Veja o que preparamos para você dominar o jogo:
              </p>
              <div className="space-y-4">
                {curriculum.map((topic, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <div className="mt-1 p-1 bg-brand-600 rounded-full">
                      <BookOpen className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-gray-200 font-medium">{topic}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};