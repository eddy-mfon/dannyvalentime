import * as React from 'react';
const { useState } = React;
import { StepProps } from '../types';
import { NeoButton } from './ui/NeoButton';
import { ArrowRight, ArrowLeft, Brain, CheckCircle, XCircle, Trophy } from 'lucide-react';

const QUIZ_DATA = [
    {
        question: "What thing made you talk to me for the first time?",
        options: ["Your looks", "POS", "Boredom", "Fate"],
        correct: 1 // POS
    },
    {
        question: "What do you think Eddy is most insecure off?",
        options: ["Money", "Talking", "Height", "Looks"],
        correct: 2 // Height
    },
    {
        question: "What do you think Eddy loves most about you?",
        options: ["Everything", "Body", "Face", "Style"],
        correct: 0 // Everything
    },
    {
        question: "What is Eddy's actual age?",
        options: ["18", "21", "15", "You will never know"],
        correct: 3 // You will never know
    }
];

export const LoveQuiz: React.FC<StepProps> = ({ onNext, onBack }) => {
    const [currentQ, setCurrentQ] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);

    const handleAnswer = (index: number) => {
        if (isAnswered) return;
        setSelectedOption(index);
        setIsAnswered(true);

        if (index === QUIZ_DATA[currentQ].correct) {
            setScore(score + 1);
        }

        // Reduced delay time for snappier experience
        setTimeout(() => {
            if (currentQ < QUIZ_DATA.length - 1) {
                setCurrentQ(currentQ + 1);
                setSelectedOption(null);
                setIsAnswered(false);
            } else {
                setShowResult(true);
            }
        }, 500);
    };

    return (
        <section className="min-h-screen flex flex-col justify-center py-20 bg-[#f0f0f0] relative overflow-hidden">
            {/* Background Patterns */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

            <div className="container mx-auto px-4 max-w-2xl relative z-10">
                <div className="text-center mb-8 opacity-0 animate-slide-in stagger-1">
                    <div className="inline-flex items-center gap-2 bg-black text-[#a3e635] px-4 py-2 font-mono text-sm border-2 border-black transform -rotate-1 mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
                        <Brain className="w-4 h-4" /> RELATIONSHIP QUIZ v2.0
                    </div>
                </div>

                {!showResult ? (
                    <div className="bg-white border-4 border-black p-6 md:p-10 neo-shadow opacity-0 animate-slide-in stagger-2 relative transition-all duration-300">
                        {/* Progress Bar */}
                        <div className="absolute top-0 left-0 h-2 bg-gray-200 w-full">
                            <div
                                className="h-full bg-[#ff90e8] transition-all duration-300 ease-out border-r-2 border-black"
                                style={{ width: `${((currentQ + 1) / QUIZ_DATA.length) * 100}%` }}
                            ></div>
                        </div>

                        <h2 className="font-mega text-2xl md:text-3xl mb-8 mt-4 leading-tight text-black min-h-[80px] flex items-center">
                            {QUIZ_DATA[currentQ].question}
                        </h2>

                        <div className="grid grid-cols-1 gap-4">
                            {QUIZ_DATA[currentQ].options.map((option, index) => {
                                let btnStyle = "bg-white hover:bg-gray-50 text-black";
                                let icon = null;

                                if (isAnswered) {
                                    if (index === QUIZ_DATA[currentQ].correct) {
                                        btnStyle = "bg-[#a3e635] text-black border-black scale-[1.02]"; // Green for correct
                                        icon = <CheckCircle className="w-6 h-6 animate-bounce" />;
                                    } else if (selectedOption === index) {
                                        btnStyle = "bg-red-500 text-white border-black"; // Red for wrong
                                        icon = <XCircle className="w-6 h-6 animate-pulse" />;
                                    } else {
                                        btnStyle = "bg-gray-100 text-gray-400 border-gray-300 opacity-50"; // Fade others
                                    }
                                }

                                return (
                                    <button
                                        key={index}
                                        onClick={() => handleAnswer(index)}
                                        disabled={isAnswered}
                                        className={`
                                            w-full p-4 border-4 border-black font-mono font-bold text-lg text-left flex justify-between items-center transition-all duration-200
                                            ${btnStyle}
                                            ${!isAnswered && 'hover:translate-x-1 hover:-translate-y-1 hover:neo-shadow-hover active:scale-[0.98]'}
                                        `}
                                    >
                                        <span>{option}</span>
                                        {icon}
                                    </button>
                                );
                            })}
                        </div>
                        <div className="mt-6 flex justify-between items-center font-mono text-xs text-gray-500">
                            <span>Topic: Us</span>
                            <span>Question {currentQ + 1} / {QUIZ_DATA.length}</span>
                        </div>
                    </div>
                ) : (
                    <div className="bg-[#b592fd] border-4 border-black p-8 text-center neo-shadow animate-slide-in relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 pattern-grid pointer-events-none"></div>
                        <Trophy className="w-20 h-20 mx-auto mb-6 text-black animate-bounce drop-shadow-[4px_4px_0_rgba(255,255,255,0.5)]" />

                        <h2 className="font-mega text-4xl md:text-5xl mb-4 text-black uppercase">Quiz Complete!</h2>

                        <div className="bg-black text-white inline-block px-6 py-2 font-mono text-xl mb-6 font-bold transform -rotate-2 border-2 border-white">
                            Score: {score} / {QUIZ_DATA.length}
                        </div>

                        <p className="font-mono mb-8 text-black text-lg max-w-md mx-auto leading-relaxed">
                            {score === QUIZ_DATA.length
                                ? "WOW! You know me better than I know myself. Are you reading my mind? ❤️"
                                : score >= QUIZ_DATA.length / 2
                                    ? "Not bad! You know the important stuff. I still love you! 😘"
                                    : "Oops! We might need more late night talks... but you're still cute! 😉"}
                        </p>

                        <NeoButton onClick={onNext} variant="black" className="text-lg px-8 py-4">
                            Claim Prize <ArrowRight className="w-6 h-6 inline ml-2" />
                        </NeoButton>
                    </div>
                )}

                {!showResult && (
                    <div className="mt-8 flex justify-start">
                        <NeoButton onClick={onBack} variant="white" className="flex items-center gap-2">
                            <ArrowLeft className="w-5 h-5" /> Back
                        </NeoButton>
                    </div>
                )}
            </div>
        </section>
    );
};