import * as React from 'react';
const { useState } = React;
import { MemoryItem, StepProps } from '../types';
import { Camera, Play, ArrowRight, ArrowLeft, HardDrive, X, ZoomIn } from 'lucide-react';
import { NeoButton } from './ui/NeoButton';
import { Tooltip } from './ui/Tooltip';

// PLACEHOLDERS: Replace these URLs with your actual images of Danny/You
// ACTUAL ASSETS: Using the files moved to public folder
const MEMORIES: MemoryItem[] = [
  { id: '1', type: 'image', url: '/memory-1.jpg', caption: 'Sweet baby 18', rotation: -2 },
  { id: '2', type: 'image', url: '/memory-2.jpg', caption: 'Sexy Sunday vibes ❤️', rotation: 3 },
  { id: '3', type: 'video', url: '/memory-video.mp4', caption: 'She too fineeeee', rotation: -1 },
  { id: '4', type: 'image', url: '/memory-3.jpg', caption: 'See her face 😂', rotation: 4 },
  { id: '5', type: 'image', url: '/memory-4.jpg', caption: 'Clock itttttt', rotation: -3 },
  { id: '6', type: 'image', url: '/memory-5.jpg', caption: 'Isnt she just the cutest', rotation: 2 },
];

export const Gallery = ({ onNext, onBack }: StepProps) => {
  const [zoomedId, setZoomedId] = useState<string | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const activeMemory = MEMORIES.find(m => m.id === zoomedId);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!activeMemory) return;
    const { clientX, clientY, currentTarget } = e;
    const { width, height } = currentTarget.getBoundingClientRect();

    // Calculate rotation based on mouse position (max 15 degrees)
    const xPct = (clientX / width) - 0.5;
    const yPct = (clientY / height) - 0.5;

    setTilt({ x: xPct * 20, y: yPct * 20 });
  };

  const handleClose = () => {
    setZoomedId(null);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section className="min-h-screen flex flex-col justify-center py-10 md:py-20 bg-[#f0f0f0]">
      <div className="container mx-auto px-4">

        {/* Header Area with Storage Indicator */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 opacity-0 animate-slide-in stagger-1">
          <h2 className="font-mega text-3xl md:text-5xl text-center md:text-left leading-tight mb-6 md:mb-0">
            <span className="bg-[#b592fd] text-black border-4 border-black px-4 py-2 md:px-6 md:py-2 neo-shadow inline-block transform -rotate-1">
              MUSEUM OF DANNY
            </span>
          </h2>

          <div className="bg-white text-black border-4 border-black p-3 neo-shadow transform rotate-1 flex items-center gap-3">
            <HardDrive className="w-6 h-6" />
            <div>
              <div className="font-mega text-xs uppercase text-black">Memory Storage</div>
              <div className="w-32 h-3 bg-gray-200 border border-black mt-1">
                <div className="h-full bg-red-500 w-[98%] animate-pulse"></div>
              </div>
              <div className="font-mono text-[10px] text-right mt-1 text-black">98% Full of Cute Pics</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mb-16">
          {MEMORIES.map((item, index) => (
            <div
              key={item.id}
              role="button"
              aria-label={`View memory: ${item.caption}`}
              tabIndex={0}
              onClick={() => setZoomedId(item.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setZoomedId(item.id);
                }
              }}
              className={`
                relative group hover:z-10 transition-all duration-300 opacity-0 animate-slide-in cursor-zoom-in
              `}
              style={{
                transform: `rotate(${item.rotation}deg)`,
                animationDelay: `${(index + 2) * 150}ms`
              }}
            >
              <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300"></div>
              <div className="relative bg-white text-black border-4 border-black p-3 h-80 flex flex-col group-hover:-translate-y-2 group-hover:-translate-x-1 transition-transform duration-300">
                <div className="flex-grow bg-gray-200 border-2 border-black flex items-center justify-center overflow-hidden relative">
                  {item.type === 'image' ? (
                    <>
                      <img
                        src={item.url}
                        alt={item.caption}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <ZoomIn className="text-white w-12 h-12 drop-shadow-lg" />
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-black text-white relative group">
                      <video
                        src={item.url}
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                        muted
                        loop
                        onMouseOver={(e) => (e.currentTarget as HTMLVideoElement).play()}
                        onMouseOut={(e) => (e.currentTarget as HTMLVideoElement).pause()}
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <Play className="w-16 h-16 mb-2 drop-shadow-lg" />
                        <span className="font-bold text-xs uppercase bg-black px-2 py-1">Play Video</span>
                      </div>
                    </div>
                  )}

                  {/* Tape Effect */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-[#ff90e8]/80 border-l-2 border-r-2 border-white/50 transform -rotate-2"></div>
                </div>

                <Tooltip content={item.type === 'image' ? 'Click to Zoom' : item.caption}>
                  <div className="mt-4 flex items-center justify-between cursor-help text-black">
                    <span className="font-bold font-mono text-base md:text-lg truncate pr-2">{item.caption}</span>
                    <Camera className="w-5 h-5" />
                  </div>
                </Tooltip>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Overlay */}
        {activeMemory && (
          <div
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-slide-in overflow-hidden"
            onClick={handleClose}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          >
            {/* Parallax Background Pattern */}
            <div
              className="absolute inset-0 opacity-20 pointer-events-none transition-transform duration-100 ease-out"
              style={{
                backgroundImage: 'radial-gradient(#444 1px, transparent 1px)',
                backgroundSize: '40px 40px',
                transform: `translate(${tilt.x * -4}px, ${tilt.y * -4}px) scale(1.1)`
              }}
            ></div>

            <div
              className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center transition-transform duration-100 ease-out"
              onClick={(e) => e.stopPropagation()}
              style={{
                transform: `perspective(1000px) rotateY(${tilt.x}deg) rotateX(${-tilt.y}deg) scale(1.02)`
              }}
            >
              <button
                onClick={handleClose}
                className="absolute -top-12 right-0 text-white hover:text-[#ff90e8] transition-transform hover:rotate-90 duration-300 z-50"
                aria-label="Close zoom"
              >
                <X className="w-10 h-10" />
              </button>

              <div className="relative border-8 border-white shadow-2xl neo-shadow bg-black">
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 pointer-events-none z-10" />

                {activeMemory.type === 'image' ? (
                  <img
                    src={activeMemory.url}
                    alt={activeMemory.caption}
                    className="max-h-[75vh] w-auto object-contain bg-black relative z-0"
                  />
                ) : (
                  <video
                    src={activeMemory.url}
                    controls
                    autoPlay
                    className="max-h-[75vh] w-auto object-contain bg-black relative z-0"
                  />
                )}
              </div>

              <div
                className="mt-8 bg-white text-black px-8 py-4 border-4 border-black font-mega text-2xl transform -rotate-1 neo-shadow relative z-20"
                style={{
                  transform: `translateZ(50px) rotate(-1deg)` // Pop out the caption
                }}
              >
                {activeMemory.caption}
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center max-w-4xl mx-auto w-full opacity-0 animate-slide-in stagger-4">
          <Tooltip content="Back to Reasons">
            <NeoButton onClick={onBack} variant="white" className="flex items-center gap-2">
              <ArrowLeft className="w-5 h-5" /> Back
            </NeoButton>
          </Tooltip>
          <Tooltip content="Next: Poem Generator">
            <NeoButton onClick={onNext} variant="black" className="flex items-center gap-2">
              Next Room <ArrowRight className="w-5 h-5" />
            </NeoButton>
          </Tooltip>
        </div>
      </div>
    </section>
  );
};