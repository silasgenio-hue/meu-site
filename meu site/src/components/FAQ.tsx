import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FaqItemProps } from '../types';

const faqData: FaqItemProps[] = [
  {
    question: "Preciso ter experiência anterior?",
    answer: "Não! O método foi desenhado especificamente para iniciantes. Ensinamos desde o básico até as estratégias mais avançadas."
  },
  {
    question: "Quanto tempo preciso dedicar por dia?",
    answer: "Recomendamos entre 1 a 2 horas por dia. Você pode fazer isso no seu tempo livre, à noite ou nos finais de semana."
  },
  {
    question: "Preciso de um computador?",
    answer: "Não é obrigatório. 90% das estratégias podem ser aplicadas utilizando apenas um smartphone com acesso à internet."
  },
  {
    question: "Em quanto tempo vejo resultados?",
    answer: "Isso varia de pessoa para pessoa, mas temos alunos que recuperam o investimento já na primeira semana aplicando o módulo 'Caixa Rápido'."
  },
  {
    question: "Como recebo o acesso?",
    answer: "Imediatamente após a confirmação do pagamento, você receberá um e-mail com seu login e senha para nossa área de membros exclusiva."
  },
  {
    question: "O pagamento é seguro?",
    answer: "Sim, utilizamos a maior plataforma de pagamentos do Brasil, com criptografia de ponta para proteger seus dados."
  }
];

export const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-dark-900 mb-4">Perguntas Frequentes</h2>
          <p className="text-gray-600">Tire suas dúvidas antes de começar.</p>
        </div>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <button
                onClick={() => toggleIndex(index)}
                className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
              >
                <span className="font-semibold text-dark-900">{item.question}</span>
                {activeIndex === index ? (
                  <Minus className="w-5 h-5 text-brand-600 flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-5 pt-0 text-gray-600 border-t border-gray-100 leading-relaxed">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};