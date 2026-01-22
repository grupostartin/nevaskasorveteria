import React from 'react';
import { REVIEWS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <div className="w-full bg-primary-dark py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-white md:text-4xl font-display reveal reveal-up">O que dizem nossos clientes</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <div
              key={review.id}
              className={`flex flex-col rounded-2xl bg-primary p-8 border border-white/5 shadow-xl transition-all hover:scale-[1.02] reveal ${index === 0 ? 'reveal-left' : index === 2 ? 'reveal-right' : 'reveal-up'}`}
            >
              <div className="mb-4 flex text-accent-yellow">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-xl"
                    style={{
                      fontVariationSettings: i < Math.floor(review.stars) ? "'FILL' 1" : i < review.stars ? "'FILL' 0.5" : "'FILL' 0"
                    }}
                  >
                    {i < Math.floor(review.stars) ? 'star' : (i < review.stars ? 'star_half' : 'star')}
                  </span>
                ))}
              </div>
              <p className="mb-8 flex-1 text-base leading-relaxed text-white/80 font-body italic">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                <div
                  className="size-12 rounded-full border-2 border-accent-yellow bg-gray-200 bg-cover bg-center"
                  role="img"
                  aria-label={`Photo of ${review.author}`}
                  style={{ backgroundImage: `url("${review.image}")` }}
                ></div>
                <div>
                  <p className="text-base font-bold text-white font-display">{review.author}</p>
                  <p className="text-sm text-white/50 font-body">{review.type}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;