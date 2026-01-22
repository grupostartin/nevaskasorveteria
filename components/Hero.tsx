import React from 'react';
import { IMAGES } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative flex min-h-[650px] w-full flex-col items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-primary/70 mix-blend-multiply z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-primary/50 to-primary z-10"></div>
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat scale-105 animate-[slowZoom_20s_infinite_alternate]"
          aria-label="Close up of a delicious purple açaí bowl with strawberries and banana"
          style={{ backgroundImage: `url("${IMAGES.hero}")` }}
        >
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 flex max-w-4xl flex-col items-center gap-10 px-4 text-center reveal reveal-up">
        <div className="flex flex-col gap-6">
          <span className="mx-auto w-fit rounded-full bg-white/5 px-6 py-2 text-sm font-bold uppercase tracking-widest text-[#fbbf24] backdrop-blur-md border border-[#fbbf24]/30 font-display shadow-[0_0_20px_rgba(251,191,36,0.1)]">
            🏆 O #1 de Belo Horizonte
          </span>
          <h1 className="text-5xl font-black leading-[1.1] tracking-tight text-white md:text-7xl lg:text-8xl drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)] font-display">
            O Melhor Açaí <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-yellow via-white to-accent-yellow drop-shadow-[0_2px_10px_rgba(251,191,36,0.3)]">
              de BH na sua casa
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg font-medium text-white/90 md:text-2xl leading-relaxed font-body drop-shadow-md">
            Cremosidade inigualável e sabor autêntico. Ingredientes frescos, porções generosas e a entrega que você respeita.
          </p>
        </div>
        <div className="flex flex-col w-full items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="https://wa.me/5531982388036"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-14 min-w-[240px] items-center justify-center gap-3 rounded-full bg-accent-red px-8 text-base font-bold text-white shadow-lg shadow-accent-red/30 transition-all hover:bg-red-600 hover:scale-105 hover:shadow-xl"
          >
            <span className="material-symbols-outlined text-2xl">moped</span>
            <span>Peça pelo WhatsApp</span>
          </a>
          <button className="flex h-14 min-w-[200px] items-center justify-center gap-2 rounded-full bg-white/10 px-8 text-base font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20 border border-white/30">
            <span className="material-symbols-outlined">restaurant_menu</span>
            <span>Ver Cardápio</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;