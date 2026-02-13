import * as React from 'react';
const { useEffect } = React;
import { Heart } from 'lucide-react';
import * as confettiModule from 'canvas-confetti';
const confetti = (confettiModule as any).default || confettiModule;

export const FinalPage: React.FC = () => {

  useEffect(() => {
    // Confetti explosion on mount
    const duration = 3000;
    const end = Date.now() + duration;

    const colors = ['#ff90e8', '#b592fd', '#ffffff'];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white text-center overflow-hidden relative">

      {/* Background Hearts */}
      <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Heart
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 100 + 20}px`,
              height: `${Math.random() * 100 + 20}px`,
              animationDelay: `${Math.random() * 5}s`,
              fill: ['#ff90e8', '#b592fd', '#fff'][Math.floor(Math.random() * 3)]
            }}
          />
        ))}
      </div>

      <div className="relative z-10 px-4">
        <div className="animate-bounce mb-8 inline-block opacity-0 animate-slide-in stagger-1">
          <Heart className="w-24 h-24 fill-[#ff90e8] text-[#ff90e8]" />
        </div>

        <h1 className="font-mega text-6xl md:text-9xl mb-6 leading-none text-[#ff90e8] opacity-0 animate-slide-in stagger-2">
          I LOVE YOU<br />SO MUCH
        </h1>

        <div className="bg-white text-black border-4 border-[#ff90e8] p-6 max-w-2xl mx-auto transform rotate-1 neo-shadow opacity-0 animate-slide-in stagger-3">
          <h2 className="font-gothic text-4xl mb-2">Danny</h2>
          <p className="font-mono text-xl uppercase font-bold">
            Thank you for being my valentine. <br />
            Every day with you is a gift.
          </p>
        </div>

        <div className="mt-12 font-mono text-sm text-gray-500 opacity-0 animate-slide-in stagger-4">
          End of digital experience. Real life love continues...
        </div>
      </div>
    </div>
  );
};