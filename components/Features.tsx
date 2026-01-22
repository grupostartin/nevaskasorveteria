import React from 'react';

const Features: React.FC = () => {
  return (
    <div className="w-full bg-primary-dark/50 py-10 border-b border-white/5 reveal reveal-up">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-12 px-6 text-center md:justify-between">
        <div className="flex items-center gap-4 transition-transform hover:scale-105 reveal reveal-left">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-white/10 text-white shadow-inner">
            <span className="material-symbols-outlined text-3xl">bolt</span>
          </div>
          <div className="text-left">
            <p className="text-base font-bold text-white font-display">Entrega Rápida</p>
            <p className="text-sm text-white/60 font-body">Em toda região de BH</p>
          </div>
        </div>
        <div className="flex items-center gap-4 transition-transform hover:scale-105 reveal reveal-up">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-white/10 text-white shadow-inner">
            <span className="material-symbols-outlined text-3xl">eco</span>
          </div>
          <div className="text-left">
            <p className="text-base font-bold text-white font-display">100% Natural</p>
            <p className="text-sm text-white/60 font-body">Sem xarope artificial</p>
          </div>
        </div>
        <div className="flex items-center gap-4 transition-transform hover:scale-105 reveal reveal-right">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-white/10 text-white shadow-inner">
            <span className="material-symbols-outlined text-3xl">favorite</span>
          </div>
          <div className="text-left">
            <p className="text-base font-bold text-white font-display">Feito com Amor</p>
            <p className="text-sm text-white/60 font-body">Qualidade garantida</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;