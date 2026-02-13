import * as React from 'react';
const { useState } = React;
import { NeoButton } from './ui/NeoButton';
import { Tooltip } from './ui/Tooltip';
import { Sparkles, Feather, ArrowRight, ArrowLeft, Heart, BookOpen, FileText } from 'lucide-react';
import { StepProps } from '../types';

const MY_POEMS = [
  {
    id: 1,
    title: "poem_01.txt",
    label: "Meeting in Caf",
    content: "In the Caf is where it started,\nTwo souls no longer parted.\nAmidst the noise and the food,\nYou changed my whole mood.\nA simple meeting, a glance so true,\nLed me straight to you."
  },
  {
    id: 2,
    title: "poem_02.txt",
    label: "My Chaos",
    content: "You are loud, you are wild,\nWith the playful heart of a child.\nBut when the world gets too loud,\nYou are my peace in the crowd.\nMy favorite chaos, my calm,\nYou are my soul's healing balm."
  },
  {
    id: 3,
    title: "poem_03.txt",
    label: "Forever",
    content: "Roses are red,\nViolets are blue,\nI am so obsessed,\nWith everything about you.\nHappy Valentine's Day,\nTo my one and only bae."
  },
  {
    id: 4,
    title: "poem_04.txt",
    label: "Your Laugh",
    content: "It starts as a giggle, then turns to a roar,\nA sound that I cherish, adore and more.\nIt cures all my bad days, it lifts up my soul,\nMaking you happy is my only goal."
  },
  {
    id: 5,
    title: "poem_05.txt",
    label: "Your Yapping",
    content: "You talk and talk, a steady stream,\nBut to me, it is like a dream.\nYour chat yapping sweets me to the core,\nI listen, wanting nothing more.\nYour voice is my favorite sound,\nIn your words, I am happily bound."
  },
  {
    id: 6,
    title: "poem_06.txt",
    label: "Goodnight",
    content: "When the stars come out to play,\nAnd we finish another day.\nI hold you close, I hold you tight,\nAnd whisper softly, 'Goodnight'.\nIn my dreams, it's you I see,\nYou are the only one for me."
  }
];

export const PoemGenerator: React.FC<StepProps> = ({ onNext, onBack }) => {
  const [selectedPoemId, setSelectedPoemId] = useState<number | null>(null);

  const selectedPoem = MY_POEMS.find(p => p.id === selectedPoemId);

  return (
    <section className="min-h-screen flex flex-col justify-center py-20 bg-[#a3e635] relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#b592fd] rounded-full border-4 border-black z-0 opacity-0 animate-slide-in stagger-1"></div>
      <div className="absolute top-1/2 -left-20 w-40 h-40 bg-[#ff90e8] rounded-full border-4 border-black z-0 opacity-0 animate-slide-in stagger-2"></div>

      {/* Background Grid Lines */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="container mx-auto px-4 max-w-5xl relative z-10 opacity-0 animate-slide-in stagger-2">

        <div className="flex flex-col md:flex-row gap-6">

          {/* LEFT PANEL: INVENTORY */}
          <div className="w-full md:w-1/3 bg-white text-black border-4 border-black p-4 neo-shadow flex flex-col h-fit">
            <div className="flex items-center gap-2 mb-4 border-b-4 border-black pb-2 bg-black text-white p-2">
              <BookOpen className="w-5 h-5" />
              <h2 className="font-mega text-lg uppercase">Poem_Files</h2>
            </div>

            <p className="font-mono text-xs mb-4 text-black">Select a file to decrypt message.</p>

            <div className="grid grid-cols-2 gap-3">
              {MY_POEMS.map((poem) => (
                <button
                  key={poem.id}
                  onClick={() => setSelectedPoemId(poem.id)}
                  className={`
                                aspect-square border-4 border-black p-2 flex flex-col items-center justify-center transition-all duration-200 group text-black
                                ${selectedPoemId === poem.id ? 'bg-[#ff90e8] translate-x-1 translate-y-1' : 'bg-white hover:bg-gray-100 hover:-translate-y-1'}
                            `}
                >
                  <FileText className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform text-black" />
                  <span className="font-mono text-[10px] font-bold truncate w-full text-center text-black">{poem.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT PANEL: READER */}
          <div className="w-full md:w-2/3 bg-black border-4 border-black p-2 neo-shadow transform rotate-1">
            <div className="bg-[#f0f0f0] text-black border-2 border-gray-700 h-full min-h-[450px] p-6 md:p-10 relative flex flex-col items-center justify-center">

              {/* Paper decorations */}
              <div className="absolute top-0 left-0 w-full h-8 bg-[#e5e5e5] border-b-2 border-gray-400 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500 border border-black"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500 border border-black"></div>
                <div className="w-3 h-3 rounded-full bg-green-500 border border-black"></div>
              </div>

              {!selectedPoem ? (
                <div className="text-center opacity-50 font-mono mt-8 text-black">
                  <div className="w-20 h-20 border-4 border-black border-dashed mx-auto mb-4 flex items-center justify-center rounded-full animate-spin-slow">
                    <Feather className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-xl uppercase mb-2">No File Selected</h3>
                  <p>Please select a file from the inventory.</p>
                </div>
              ) : (
                <div className="relative w-full animate-slide-in mt-8 text-black">
                  <div className="absolute -top-6 -right-6 bg-[#ff90e8] border-2 border-black p-3 rounded-full z-20 shadow-lg transform rotate-12">
                    <Sparkles className="w-6 h-6 fill-white text-black" />
                  </div>

                  <h3 className="font-mega text-2xl mb-2 underline decoration-[#b592fd] decoration-4 underline-offset-4 text-black">
                    {selectedPoem.label}
                  </h3>
                  <div className="font-mono text-xs text-gray-500 mb-6">File: {selectedPoem.title} | Size: 14kb</div>

                  <p className="font-mono text-lg md:text-xl leading-relaxed whitespace-pre-wrap font-bold text-gray-800">
                    {selectedPoem.content}
                  </p>

                  <div className="mt-8 flex justify-end">
                    <Heart className="w-8 h-8 fill-red-500 text-black animate-bounce" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-between items-center">
          <Tooltip content="Back to Gallery">
            <NeoButton onClick={onBack} variant="white" className="flex items-center gap-2">
              <ArrowLeft className="w-5 h-5" /> Back
            </NeoButton>
          </Tooltip>
          <Tooltip content="Next: Love Quiz">
            <NeoButton onClick={onNext} variant="pink" className="flex items-center gap-2">
              Continue <ArrowRight className="w-5 h-5" />
            </NeoButton>
          </Tooltip>
        </div>
      </div>
    </section>
  );
};