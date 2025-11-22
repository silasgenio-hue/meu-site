import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-900 text-gray-400 py-12 border-t border-gray-800">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white mb-2">Mestre da Renda Extra</h3>
          <p className="text-sm max-w-md mx-auto">Transformando a vida financeira de brasileiros comuns através do digital.</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm">
          <a href="#" className="hover:text-brand-500 transition-colors">Termos de Uso</a>
          <a href="#" className="hover:text-brand-500 transition-colors">Política de Privacidade</a>
          <a href="#" className="hover:text-brand-500 transition-colors">Suporte</a>
        </div>

        <div className="text-xs text-gray-600">
          <p className="mb-2">Contato: suporte@mestredarendaextra.com.br</p>
          <p>&copy; {new Date().getFullYear()} Mestre da Renda Extra. Todos os direitos reservados.</p>
          <p className="mt-4 max-w-2xl mx-auto opacity-50">
            Este site não faz parte do site do Facebook ou Facebook Inc. Além disso, este site NÃO é endossado pelo Facebook de nenhuma maneira. FACEBOOK é uma marca comercial da FACEBOOK, Inc. Os resultados podem variar de pessoa para pessoa.
          </p>
        </div>
      </div>
    </footer>
  );
};