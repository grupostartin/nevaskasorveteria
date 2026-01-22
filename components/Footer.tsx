import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background-dark text-white pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-16 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg">
                <span className="material-symbols-outlined text-2xl">icecream</span>
              </div>
              <h3 className="text-2xl font-bold font-display tracking-tight text-white">Nevaska</h3>
            </div>
            <p className="text-sm text-white/60 leading-relaxed font-body">
              Levando refrescância e sabor para os dias quentes de BH. O verdadeiro açaí, do jeito que você ama.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6 font-display text-white">Links Rápidos</h4>
            <ul className="flex flex-col gap-3 text-sm text-white/60 font-body">
              <li><a className="hover:text-accent-yellow transition-colors" href="#">Início</a></li>
              <li><a className="hover:text-accent-yellow transition-colors" href="#">Cardápio Digital</a></li>
              <li><a className="hover:text-accent-yellow transition-colors" href="#">Sobre Nós</a></li>
              <li><a className="hover:text-accent-yellow transition-colors" href="#">Contato</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6 font-display text-white">Contato</h4>
            <ul className="flex flex-col gap-4 text-sm text-white/60 font-body">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-accent-yellow text-[20px]">call</span>
                (31) 98238-8036
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-accent-yellow text-[20px]">mail</span>
                contato@nevaska.com.br
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-accent-yellow text-[20px] mt-0.5">location_on</span>
                <span>Av. Afonso Pena, 1234<br />Centro, Belo Horizonte - MG</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6 font-display text-white">Horário</h4>
            <ul className="flex flex-col gap-3 text-sm text-white/60 font-body">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Seg - Sex:</span>
                <span className="text-white font-bold">10:00 - 22:00</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Sáb - Dom:</span>
                <span className="text-white font-bold">12:00 - 23:00</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500 font-body">© 2024 Nevaska Sorveteria. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <a className="text-gray-400 hover:text-white transition-colors" href="#">
              <span className="sr-only">Instagram</span>
              <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465 1.067-.047 1.407-.06 4.123-.06h.08zm-1.634 5.392a5.5 5.5 0 100 11 5.5 5.5 0 000-11zm0 2.2a3.3 3.3 0 110 6.6 3.3 3.3 0 010-6.6zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" fillRule="evenodd"></path></svg>
            </a>
            <a className="text-gray-400 hover:text-white transition-colors" href="#">
              <span className="sr-only">Facebook</span>
              <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" fillRule="evenodd"></path></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;