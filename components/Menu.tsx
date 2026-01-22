import React from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';

const MenuCard: React.FC<{ item: MenuItem }> = ({ item }) => {
  return (
    <div className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl bg-primary-dark/40 border border-white/5 backdrop-blur-md shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/20 reveal reveal-up">
      <div className="aspect-square w-full overflow-hidden bg-primary/20 relative">
        <div
          className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
          role="img"
          aria-label={item.title}
          style={{ backgroundImage: `url("${item.image}")` }}
        ></div>
        {item.badge && (
          <div className={`absolute top-3 right-3 rounded-full ${item.badgeColor === 'red' ? 'bg-accent-red text-white' : 'bg-accent-yellow text-black'} px-3 py-1 text-xs font-bold shadow-md`}>
            {item.badge}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white font-display">{item.title}</h3>
          <span className="flex items-center text-accent-yellow">
            <span className="material-symbols-outlined text-[20px] fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="ml-1 text-xs font-bold text-white/80">{item.rating.toFixed(1)}</span>
          </span>
        </div>
        <p className="text-sm text-white/60 font-body">{item.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-bold text-accent-yellow">A partir de R$ {item.price.toFixed(2).replace('.', ',')}</span>
          <div className="rounded-full bg-white/10 p-2 text-white transition-colors group-hover:bg-accent-red group-hover:text-white">
            <span className="material-symbols-outlined block text-[20px]">add</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Menu: React.FC = () => {
  return (
    <div className="w-full bg-primary py-16 md:py-24" id="cardapio">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 flex flex-col items-center text-center reveal reveal-up">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl font-display">Nossos Sabores</h2>
          <div className="mt-2 h-1.5 w-24 rounded-full bg-accent-yellow shadow-lg shadow-accent-yellow/20"></div>
          <p className="mt-4 text-white/70 max-w-lg font-body text-lg">Escolha entre nossas opções deliciosas. Do tradicional ao gourmet, temos o sabor perfeito para você.</p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {MENU_ITEMS.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
        <div className="mt-16 flex justify-center reveal reveal-up">
          <a
            href="https://wa.me/5531982388036"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-[240px] cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full border-2 border-white/20 bg-white/5 h-14 px-8 text-white text-base font-bold transition-all hover:bg-white hover:text-primary hover:border-white shadow-lg"
          >
            <span>Ver cardápio completo</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Menu;