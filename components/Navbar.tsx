import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-primary/95 backdrop-blur-sm px-4 py-3 shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-white/20 text-white">
            <span className="material-symbols-outlined text-2xl">icecream</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white font-display">Nevaska</h2>
        </div>
        <div className="hidden md:flex flex-1 items-center justify-center gap-8">
          <a className="text-sm font-medium text-white/90 hover:text-white transition-colors" href="#">Início</a>
          <a className="text-sm font-medium text-white/90 hover:text-white transition-colors" href="#cardapio">Cardápio</a>
          <a className="text-sm font-medium text-white/90 hover:text-white transition-colors" href="#sobre">Sobre</a>
          <a className="text-sm font-medium text-white/90 hover:text-white transition-colors" href="#contato">Contato</a>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://wa.me/5531982388036"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-accent-red px-5 py-2 text-sm font-bold text-white transition-all hover:scale-105 hover:bg-red-600 active:scale-95 shadow-lg shadow-accent-red/20"
          >
            <span>Peça agora</span>
            <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;