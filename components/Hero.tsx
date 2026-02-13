import * as React from 'react';
const { useState } = React;
import { Heart, ArrowRight, Sparkles, ShieldCheck, User, Terminal, Music, Play, SkipForward, CloudSun, Hand, Thermometer } from 'lucide-react';
import { NeoButton } from './ui/NeoButton';
import { Tooltip } from './ui/Tooltip';
import { StepProps } from '../types';

export const Hero: React.FC<StepProps> = ({ onNext }) => {
    const [hugCount, setHugCount] = useState(0);
    const [vibeLevel, setVibeLevel] = useState(100);

    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center overflow-x-hidden bg-[#ff90e8] border-b-8 border-black">

            {/* Background Elements */}
            <div className="absolute top-24 left-4 md:left-10 w-32 h-32 border-4 border-black pattern-dots opacity-20 z-0"></div>
            <div className="absolute bottom-24 right-4 md:right-10 w-48 h-48 border-4 border-black pattern-grid opacity-20 z-0"></div>

            {/* Marquee */}
            <div className="absolute top-0 w-full bg-black text-white py-3 overflow-hidden border-b-4 border-black z-30">
                <div className="whitespace-nowrap animate-marquee font-bold text-sm md:text-xl uppercase tracking-widest">
                    Happy Valentine's Day Danny <span className="mx-4">♥</span>
                    My Favorite Person <span className="mx-4">♥</span>
                    Best Girlfriend <span className="mx-4">♥</span>
                    System Status: In Love <span className="mx-4">♥</span>
                    Loading Hugs... <span className="mx-4">♥</span>
                </div>
            </div>

            <div className="relative z-20 container mx-auto px-4 flex flex-col items-center justify-center min-h-screen pt-24 pb-12">

                {/* TOP BAR UI */}
                <div className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-center mb-8 gap-4 opacity-0 animate-slide-in stagger-1 font-mono text-xs md:text-sm font-bold">
                    <div className="flex gap-4">
                        <div className="bg-white text-black border-4 border-black p-2 neo-shadow transform -rotate-1">
                            USER: DANNY<br />
                            ROLE: GIRLFRIEND<br />
                            ID: #001
                        </div>
                        <div className="bg-black text-white border-4 border-white p-2 neo-shadow transform rotate-1 hidden md:block">
                            VOL: 100%<br />
                            DATE: 14.02.2025
                        </div>
                    </div>

                    {/* Music Player Widget */}
                    <div className="bg-white text-black border-4 border-black p-2 pr-4 neo-shadow flex items-center gap-3 transform rotate-1">
                        <div className="bg-[#a3e635] p-2 border-2 border-black">
                            <Music className="w-4 h-4" />
                        </div>
                        <div>
                            <div className="uppercase text-[10px] leading-tight text-gray-500">Now Playing</div>
                            <div className="uppercase leading-tight">My Heart.mp3</div>
                        </div>
                        <div className="flex gap-1 ml-2">
                            <button className="hover:scale-110 transition-transform"><Play className="w-4 h-4 fill-black" /></button>
                            <button className="hover:scale-110 transition-transform"><SkipForward className="w-4 h-4 fill-black" /></button>
                        </div>
                    </div>
                </div>

                {/* Title Card */}
                <div className="bg-white text-black border-8 border-black p-6 md:p-10 neo-shadow transform -rotate-1 mb-10 animate-float max-w-4xl w-full text-center hover:scale-[1.02] transition-transform duration-300 opacity-0 animate-slide-in stagger-1 relative z-10">
                    <div className="absolute -top-6 -left-6 bg-[#a3e635] text-black border-4 border-black p-2 font-bold uppercase transform -rotate-12 z-10 hidden md:block">
                        V-Day Edition
                    </div>

                    <div className="flex justify-center mb-4">
                        <Sparkles className="w-8 h-8 md:w-12 md:h-12 fill-[#ff90e8] text-black animate-spin-slow" />
                    </div>
                    <h1 className="font-mega text-5xl md:text-8xl mb-2 leading-none tracking-tighter text-black">
                        DANNY
                    </h1>
                    <div className="flex items-center justify-center gap-2 md:gap-4 flex-wrap">
                        <Heart className="w-6 h-6 md:w-10 md:h-10 fill-black animate-pulse" />
                        <h2 className="font-bold text-lg md:text-3xl uppercase bg-black text-white px-3 py-1 rotate-1">
                            MY VALENTINE
                        </h2>
                        <Heart className="w-6 h-6 md:w-10 md:h-10 fill-black animate-pulse" />
                    </div>
                </div>

                {/* DASHBOARD GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl mb-12">

                    {/* CARD 1: The D */}
                    <div className="flex justify-center items-center opacity-0 animate-slide-in stagger-2 row-span-2 lg:row-span-1">
                        <Tooltip content="D for Danny">
                            <div className="relative group cursor-pointer hover:-translate-y-2 transition-transform duration-300 w-full max-w-[200px]">
                                <div className="absolute inset-0 bg-black translate-x-3 translate-y-3"></div>
                                <div className="relative bg-[#b592fd] border-4 border-black aspect-square flex items-center justify-center overflow-hidden">
                                    <span className="font-gothic text-[8rem] leading-none select-none text-black">
                                        D
                                    </span>
                                </div>
                            </div>
                        </Tooltip>
                    </div>

                    {/* CARD 2: Danny Stats */}
                    <div className="bg-white text-black border-4 border-black p-4 neo-shadow-hover flex flex-col justify-between opacity-0 animate-slide-in stagger-2 col-span-1 lg:col-span-2">
                        <div className="flex items-center gap-3 mb-4 border-b-4 border-black pb-2">
                            <User className="w-6 h-6" />
                            <span className="font-mega uppercase">Danny Stats</span>
                        </div>
                        <div className="space-y-4 font-mono text-sm font-bold">
                            <div className="flex justify-between items-center">
                                <span>Cuteness</span>
                                <div className="w-32 md:w-48 h-4 bg-gray-200 border-2 border-black rounded-full overflow-hidden">
                                    <div className="h-full bg-[#ff90e8] w-full animate-pulse"></div>
                                </div>
                            </div>
                            <div className="flex justify-between items-center">
                                <span>Loving Eddy</span>
                                <div className="w-32 md:w-48 h-4 bg-gray-200 border-2 border-black rounded-full overflow-hidden">
                                    <div className="h-full bg-[#a3e635] w-[110%]"></div>
                                </div>
                            </div>
                            <div className="flex justify-between items-center">
                                <span>Patience</span>
                                <div className="w-32 md:w-48 h-4 bg-gray-200 border-2 border-black rounded-full overflow-hidden">
                                    <div className="h-full bg-[#b592fd] w-[95%]"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CARD 3: Status Certificate */}
                    <div className="bg-white text-black border-4 border-black p-4 neo-shadow-hover flex flex-col justify-center gap-4 opacity-0 animate-slide-in stagger-3 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-12 h-12 bg-gray-100 border-l-4 border-b-4 border-black -translate-y-6 translate-x-6 transform rotate-45"></div>

                        <div className="flex items-center gap-3">
                            <div className="bg-black text-white p-2 border-2 border-black">
                                <ShieldCheck className="w-6 h-6 text-[#ff90e8]" />
                            </div>
                            <div>
                                <div className="font-mega uppercase text-md leading-none mb-1 text-black">Official</div>
                                <div className="font-mono text-[10px] uppercase bg-[#ff90e8] text-black px-1 inline-block font-bold border border-black mb-1">
                                    Status: Dating
                                </div>
                                <div className="font-mono text-[10px] text-gray-600 leading-tight">
                                    Verified by: Eddy<br />
                                    Expires: Never
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CARD 4: Hug Counter */}
                    <div
                        onClick={() => setHugCount(c => c + 1)}
                        className="bg-[#a3e635] text-black border-4 border-black p-4 neo-shadow-hover cursor-pointer opacity-0 animate-slide-in stagger-3 flex flex-col items-center justify-center gap-2 active:scale-95 transition-transform select-none"
                    >
                        <div className="flex items-center gap-2 font-mega uppercase">
                            <Hand className="w-6 h-6" /> Send Hugs
                        </div>
                        <div className="text-4xl font-mono font-bold">{hugCount}</div>
                        <div className="text-[10px] font-mono">Click to increment</div>
                    </div>

                    {/* CARD 5: Love Forecast */}
                    <div className="bg-white text-black border-4 border-black p-4 neo-shadow-hover opacity-0 animate-slide-in stagger-4 lg:col-span-2 flex items-center gap-4">
                        <CloudSun className="w-12 h-12 text-[#ff90e8]" />
                        <div className="flex-1">
                            <div className="font-mega uppercase text-lg border-b-2 border-black mb-1">Forecast</div>
                            <div className="font-mono text-sm">Today: 100% chance of cuddles and zero chance of rain.</div>
                        </div>
                    </div>

                    {/* CARD 6: Vibe Check */}
                    <div className="bg-black text-white border-4 border-white p-4 neo-shadow opacity-0 animate-slide-in stagger-4 lg:col-span-1">
                        <div className="flex items-center gap-2 mb-2">
                            <Thermometer className="w-5 h-5 text-[#ff90e8]" />
                            <span className="font-mono font-bold uppercase text-xs">Vibe Check</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={vibeLevel}
                            onChange={(e) => setVibeLevel(Number(e.target.value))}
                            className="w-full h-4 rounded-full appearance-none cursor-pointer border-2 border-white"
                            style={{
                                background: `linear-gradient(to right, #ff90e8 0%, #ff90e8 ${vibeLevel}%, #333 ${vibeLevel}%, #333 100%)`
                            }}
                        />
                        <div className="text-right font-mono text-xs mt-1 text-[#ff90e8]">
                            {vibeLevel > 90 ? "IMMACULATE" : vibeLevel > 50 ? "CHILL" : "NEED SNACKS"}
                        </div>
                    </div>
                </div>

                {/* CTA Button */}
                <div className="opacity-0 animate-slide-in stagger-5 mb-8">
                    <Tooltip content="Click to start the experience!" position="top">
                        <NeoButton onClick={onNext} variant="white" className="flex items-center gap-2 text-lg md:text-xl group">
                            Unwrap Gift <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </NeoButton>
                    </Tooltip>
                </div>
            </div>
        </div>
    );
};