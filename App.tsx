import * as React from 'react';
const { useState } = React;
import { Hero } from './components/Hero';
import { Gallery } from './components/Gallery';
import { PoemGenerator } from './components/PoemGenerator';
import { Reasons } from './components/Reasons';
import { DateCoupons } from './components/DateCoupons';
import { LoveQuiz } from './components/BucketList';
import { AIGenerator } from './components/AIGenerator';
import { FinalPage } from './components/FinalPage';

const App: React.FC = () => {
  const [step, setStep] = useState(0);

  const nextStep = () => {
    setStep((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevStep = () => {
    setStep((prev) => Math.max(0, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalSteps = 8;
  const progress = ((step + 1) / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-[#f0f0f0] flex flex-col">
      {/* Progress Bar */}
      {step < totalSteps - 1 && (
        <div className="fixed top-0 left-0 w-full h-3 bg-black z-50">
          <div
            className="h-full bg-[#ff90e8] transition-all duration-500 ease-out border-r-4 border-white"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}

      {/* Wizard Content */}
      <main className="flex-grow">
        {step === 0 && <Hero onNext={nextStep} />}
        {step === 1 && <Reasons onNext={nextStep} onBack={prevStep} />}
        {step === 2 && <Gallery onNext={nextStep} onBack={prevStep} />}
        {step === 3 && <PoemGenerator onNext={nextStep} onBack={prevStep} />}
        {step === 4 && <LoveQuiz onNext={nextStep} onBack={prevStep} />}
        {step === 5 && <DateCoupons onNext={nextStep} onBack={prevStep} />}
        {step === 6 && <AIGenerator onNext={nextStep} onBack={prevStep} />}
        {step === 7 && <FinalPage />}
      </main>
    </div>
  );
};

export default App;