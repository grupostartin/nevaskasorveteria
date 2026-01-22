import React, { useEffect, useState } from 'react';

const SplashScreen: React.FC = () => {
    const [isVisible, setIsVisible] = useState(true);
    const [shouldRender, setShouldRender] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, 2500);

        const removeTimer = setTimeout(() => {
            setShouldRender(false);
        }, 3000);

        return () => {
            clearTimeout(timer);
            clearTimeout(removeTimer);
        };
    }, []);

    if (!shouldRender) return null;

    return (
        <div
            className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-primary transition-all duration-700 ease-in-out ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
        >
            <div className="flex flex-col items-center gap-6 text-center px-4">
                <div className="relative">
                    {/* Animated Logo Container */}
                    <div className="flex size-24 items-center justify-center rounded-3xl bg-white/20 backdrop-blur-md animate-bounce">
                        <span className="material-symbols-outlined text-6xl text-white">icecream</span>
                    </div>
                    {/* Subtle Glow Effect */}
                    <div className="absolute inset-0 bg-white/10 blur-3xl rounded-full -z-10 animate-pulse"></div>
                </div>

                <div className="flex flex-col gap-2 overflow-hidden">
                    <h1 className="text-4xl font-black text-white font-display tracking-tight drop-shadow-lg animate-[slideUp_0.8s_ease-out]">
                        Nevaska
                    </h1>
                    <p className="text-white/80 text-lg font-medium font-body animate-[fadeIn_1.2s_ease-in]">
                        Explosão de sabor, dose de energia.
                    </p>
                </div>

                {/* Premium Progress Bar */}
                <div className="mt-8 w-48 h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white animate-[loading_2s_ease-in-out_infinite] origin-left"></div>
                </div>
            </div>

            <style>{`
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes loading {
          0% { transform: scaleX(0); }
          50% { transform: scaleX(0.5); }
          100% { transform: scaleX(1); }
        }
      `}</style>
        </div>
    );
};

export default SplashScreen;
