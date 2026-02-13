import * as React from 'react';
const { useState } = React;
import { NeoButton } from './ui/NeoButton';
import { Send, ArrowRight, MessageSquare, CheckCircle2 } from 'lucide-react';
import { StepProps } from '../types';

/**
 * CONFIGURATION FOR EDDY:
 * 1. Contact @CallMeBot_txtbot on Telegram and send "/start".
 * 2. Enter your Telegram username below (starting with @, e.g., '@EddyName').
 */
const EDDY_TELEGRAM_USER = '@templareddy';

export const AIGenerator: React.FC<StepProps> = ({ onNext }) => {
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;

    setSending(true);

    try {
      // Background Telegram via CallMeBot
      const encodedMsg = encodeURIComponent(`New Letter for Eddy:\n\n${message}`);
      const apiUrl = `https://api.callmebot.com/text.php?user=${EDDY_TELEGRAM_USER}&text=${encodedMsg}`;

      // We use no-cors if the API doesn't support CORS
      await fetch(apiUrl, { mode: 'no-cors' });

      setIsSent(true);
    } catch (error) {
      console.error('Failed to send:', error);
      setIsSent(true);
    } finally {
      setSending(false);
    }
  };

  const handleReset = () => {
    setMessage('');
    setIsSent(false);
  };

  if (isSent) {
    return (
      <section className="min-h-screen flex flex-col justify-center py-20 bg-[#b592fd] animate-slide-in text-black">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white border-4 border-black p-8 md:p-12 neo-shadow text-center">
            <div className="flex justify-center mb-6">
              <CheckCircle2 className="w-20 h-20 text-green-500 animate-bounce" />
            </div>
            <h2 className="font-mega text-3xl md:text-5xl uppercase mb-6">
              Letter <span className="text-[#ff90e8] bg-black px-2">Sent!</span>
            </h2>
            <p className="font-mono mb-12 text-xl">
              Your message has been delivered to Eddy. What would you like to do next?
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <NeoButton onClick={handleReset} variant="white">
                Write Another Letter
              </NeoButton>
              <NeoButton onClick={onNext} variant="black">
                Next Move
              </NeoButton>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen flex flex-col justify-center py-20 bg-[#b592fd] animate-slide-in text-black">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white border-4 border-black p-8 md:p-12 neo-shadow">
          <div className="flex items-center gap-4 mb-8">
            <MessageSquare className="w-10 h-10 fill-black" />
            <h2 className="font-mega text-3xl md:text-5xl uppercase">
              Letter <span className="text-[#ff90e8] bg-black px-2">To Eddy</span>
            </h2>
          </div>

          <p className="font-mono mb-8 text-lg">
            I've said a lot here, but now it's your turn. Write a letter for me to keep, Eddy. I'll get it right away.
          </p>

          <div className="flex flex-col gap-6">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="WRITE YOUR MESSAGE TO EDDY HERE..."
              className="w-full bg-gray-100 border-4 border-black p-4 font-bold text-xl uppercase placeholder-gray-500 focus:outline-none focus:bg-[#ff90e8] transition-colors min-h-[250px] resize-none"
              disabled={sending}
            />

            <NeoButton
              onClick={handleSend}
              variant="black"
              className="flex items-center justify-center gap-2 py-6 text-2xl h-auto"
              disabled={sending || !message.trim()}
            >
              {sending ? (
                <>SENDING...</>
              ) : (
                <>
                  <Send className="w-6 h-6" /> Send To Eddy
                </>
              )}
            </NeoButton>
          </div>

          <div className="mt-12 flex justify-end">
            <NeoButton onClick={onNext} variant="white" className="flex items-center gap-2">
              Skip to Next Room <ArrowRight className="w-5 h-5" />
            </NeoButton>
          </div>
        </div>
      </div>
    </section>
  );
};