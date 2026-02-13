import * as React from 'react';
const { useState } = React;
import { StepProps } from '../types';
import { NeoButton } from './ui/NeoButton';
import { Tooltip } from './ui/Tooltip';
import { Ticket, ArrowRight, Check, ArrowLeft, Star, Heart, Coffee, Gift } from 'lucide-react';

const COUPONS = [
    { id: '1', title: 'EDDY DAY PASS', desc: 'Eddy outside with you for a whole day', sub: 'Exclusive Access', color: 'bg-[#ff90e8]', icon: <Heart className="w-12 h-12" /> },
    { id: '2', title: 'FOOD PACK', desc: 'Your Food and Drink delivery pack', sub: 'Yummy', color: 'bg-[#b592fd]', icon: <Coffee className="w-12 h-12" /> },
    { id: '3', title: 'GOLD TICKET', desc: 'Free ticket to anything', sub: 'Anywhere / Anytime', color: 'bg-[#a3e635]', icon: <Ticket className="w-12 h-12" /> },
    { id: '4', title: 'YES CARD', desc: 'Yes to anything (Chai)', sub: 'Use Wisely', color: 'bg-[#60a5fa]', icon: <Gift className="w-12 h-12" /> },
];

export const DateCoupons: React.FC<StepProps> = ({ onNext, onBack }) => {
    const [selected, setSelected] = useState<string | null>(null);

    return (
        <section className="min-h-screen flex flex-col justify-center py-20 bg-black relative overflow-x-hidden">
            {/* Background decor */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

            <div className="container mx-auto px-4 max-w-6xl z-10">
                <div className="text-center mb-12">
                    <h2 className="font-mega text-4xl md:text-7xl text-white mb-4 opacity-0 animate-slide-in stagger-1 text-stroke-white">
                        SELECT A PRIZE
                    </h2>
                    <p className="text-center font-mono text-xl text-gray-400 mb-12 max-w-2xl mx-auto opacity-0 animate-slide-in stagger-2">
                        You earned it. Choose your reward.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {COUPONS.map((coupon, index) => (
                        <div
                            key={coupon.id}
                            onClick={() => setSelected(coupon.id)}
                            className={`
                        relative h-72 cursor-pointer transition-all duration-300 group opacity-0 animate-slide-in
                        ${selected === coupon.id ? 'transform -translate-y-4 scale-105 z-20' : 'hover:-translate-y-2 hover:opacity-100 opacity-90'}
                    `}
                            style={{ animationDelay: `${(index + 1) * 150}ms` }}
                        >
                            {/* Ticket Body */}
                            <div className={`h-full w-full ${coupon.color} border-4 border-black p-4 flex flex-col items-center justify-between relative overflow-hidden neo-shadow`}>

                                {/* Decorative dashed border inside */}
                                <div className="absolute inset-2 border-2 border-dashed border-black opacity-30 pointer-events-none"></div>

                                {/* Top Notch */}
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-black rounded-full z-10"></div>
                                {/* Bottom Notch */}
                                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-black rounded-full z-10"></div>

                                <div className="text-center w-full z-10 pt-4">
                                    <div className="font-mono font-bold text-xs uppercase tracking-widest border-b-2 border-black pb-1 mb-2 inline-block">WINNER</div>
                                    <h3 className="font-mega text-2xl leading-none mb-1 text-black break-words">{coupon.title}</h3>
                                </div>

                                <div className="flex items-center justify-center">
                                    {selected === coupon.id ? (
                                        <div className="bg-black text-white p-2 rounded-full animate-bounce">
                                            <Check className="w-8 h-8" />
                                        </div>
                                    ) : (
                                        <div className="text-black opacity-20 group-hover:scale-110 transition-transform duration-300">
                                            {coupon.icon}
                                        </div>
                                    )}
                                </div>

                                <div className="text-center z-10 pb-2 w-full">
                                    <p className="font-bold text-sm md:text-md text-black leading-tight mb-2">{coupon.desc}</p>
                                    <p className="font-mono text-[10px] uppercase text-black opacity-75 bg-white/50 inline-block px-2">{coupon.sub}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-between items-center max-w-4xl mx-auto opacity-0 animate-slide-in stagger-5 bg-white border-4 border-black p-4 neo-shadow">
                    <Tooltip content="Back to Quiz">
                        <NeoButton onClick={onBack} variant="white" className="flex items-center gap-2">
                            <ArrowLeft className="w-5 h-5" /> Back
                        </NeoButton>
                    </Tooltip>

                    <div className="font-mono text-xs hidden md:block">
                        {selected ? "PRIZE SELECTED" : "PLEASE SELECT A PRIZE"}
                    </div>

                    <Tooltip content={selected ? "Redeem your prize!" : "Please select a prize first"}>
                        <NeoButton
                            onClick={onNext}
                            variant="black"
                            className="flex items-center gap-2"
                            disabled={!selected}
                            style={{ opacity: selected ? 1 : 0.5, cursor: selected ? 'pointer' : 'not-allowed' }}
                        >
                            Redeem <ArrowRight className="w-5 h-5" />
                        </NeoButton>
                    </Tooltip>
                </div>
            </div>
        </section>
    );
};