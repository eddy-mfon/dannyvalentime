import * as React from 'react';
const { useState } = React;
import { ReasonItem, StepProps } from '../types';
import { Plus, Minus, Star, ArrowRight, ArrowLeft } from 'lucide-react';
import { NeoButton } from './ui/NeoButton';
import { Tooltip } from './ui/Tooltip';

const REASONS: ReasonItem[] = [
  {
    id: '1',
    title: 'Your Laugh',
    description: 'It is literally the soundtrack to my best days. Contagious, loud, and absolutely perfect.',
    icon: '😂'
  },
  {
    id: '2',
    title: 'Your Style',
    description: 'The way you style your hair is mesmerizing, and let\'s be honest, you look absolutely dangerous in a black dress.',
    icon: '👗'
  },
  {
    id: '3',
    title: 'Our Late Nights',
    description: 'From our spicy 18+ chats to our peaceful evening walks in the Caf. These are my favorite times with you.',
    icon: '🌙'
  },
  {
    id: '4',
    title: 'Your Personality',
    description: 'I love the way you do not give a f*** what others say, yet you always try to do the best for your close ones like me.',
    icon: '💖'
  }
];

export const Reasons: React.FC<StepProps> = ({ onNext, onBack }) => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="min-h-screen flex flex-col justify-center py-20 bg-black text-white relative">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

      <div className="container mx-auto px-4 max-w-3xl relative z-10">
        <div className="text-center mb-12 opacity-0 animate-slide-in stagger-1">
          <h2 className="font-mega text-3xl md:text-6xl text-[#ff90e8] mb-4 drop-shadow-[4px_4px_0_rgba(255,255,255,0.2)]">
            THINGS I LOVE
          </h2>
          <p className="font-mono text-lg md:text-xl max-w-lg mx-auto mb-8 text-gray-300">
            Just a few of the million reasons why you are my favorite person.
          </p>
          <div className="h-2 w-full bg-white"></div>
        </div>

        <div className="space-y-6 mb-12">
          {REASONS.map((reason, index) => (
            <div
              key={reason.id}
              className={`
                border-4 border-white transition-all duration-300 opacity-0 animate-slide-in
                ${openId === reason.id ? 'bg-white text-black translate-x-2' : 'hover:border-[#b592fd] hover:translate-x-2'}
              `}
              style={{ animationDelay: `${(index + 2) * 100}ms` }}
            >
              <Tooltip content={openId === reason.id ? "Close Details" : "Read More"} position="top">
                <button
                  onClick={() => toggle(reason.id)}
                  className="w-full flex items-center justify-between p-4 md:p-6 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mega text-2xl md:text-3xl opacity-50">0{index + 1}</span>
                    <span className="font-bold text-lg md:text-2xl uppercase">{reason.title}</span>
                  </div>
                  {openId === reason.id ? <Minus className="w-6 h-6 md:w-8 md:h-8" /> : <Plus className="w-6 h-6 md:w-8 md:h-8" />}
                </button>
              </Tooltip>

              {openId === reason.id && (
                <div className="p-4 md:p-6 pt-0 border-t-4 border-black animate-slide-in">
                  <div className="flex gap-4 items-start">
                    <div className="text-4xl">{reason.icon}</div>
                    <p className="font-mono text-base md:text-lg leading-relaxed">{reason.description}</p>
                  </div>
                  <div className="mt-4 flex justify-end gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="fill-[#ff90e8] text-black w-5 h-5 md:w-6 md:h-6" />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center mt-8 opacity-0 animate-slide-in stagger-5">
          <Tooltip content="Go back to the start">
            <NeoButton onClick={onBack} variant="white" className="flex items-center gap-2">
              <ArrowLeft className="w-5 h-5" /> Back
            </NeoButton>
          </Tooltip>
          <Tooltip content="Next: The Gallery">
            <NeoButton onClick={onNext} variant="pink" className="flex items-center gap-2">
              Continue <ArrowRight className="w-5 h-5" />
            </NeoButton>
          </Tooltip>
        </div>
      </div>
    </section>
  );
};